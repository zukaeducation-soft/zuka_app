// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-cn-materia.js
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
        'Paso a paso: cada estado y sus partículas': ['materia-frascos-estado'],
        'Paso a paso: cambio físico o químico': ['materia-vela-balanza'],
        'El tramo plano': ['materia-curva-calor'],
        'Densidad': ['materia-flota-capas'],
        'Más difícil: evaporar no es hervir': ['materia-olla-altura'],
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
        'Paso a paso: pareja o con partes': ['materia-lupa-mezcla'],
        'Busca la diferencia': ['materia-embudo-llave'],
        'Paso a paso: cada método y su propiedad': ['materia-destila-vapor'],
        'El orden y la masa': ['materia-filtro-pasa'],
        'Más difícil: separar en varios pasos': ['materia-cadena-separa'],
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
        'Paso a paso: el nombre de cada vaso': ['materia-vaso-saturado'],
        'Paso a paso: rapidez o capacidad': ['materia-agita-calienta'],
        'Gases y semejantes': ['materia-gas-reves'],
        'Más difícil: leer la curva y enfriar': ['materia-curva-solub'],
        'Paso a paso: cambia la cantidad de agua': ['materia-enfria-cristal', 'completa-solucion'],
        'Errores sobre disoluciones': ['caza-error'],
      },
      cierre: 'El máximo que cabe depende del agua y la temperatura; agitar solo apura; en frío cabe más gas.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-medir.js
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
        'Paso a paso: restar para saber el largo': ['medir-regla-rota'],
        'Paso a paso: ¿esa medida tiene sentido?': ['medir-unidad-sensata'],
        'Paso a paso: subir dividiendo': ['medir-punto-corre', 'medir-podio-unidades'],
        'Paso a paso: convertir antes de repartir': ['medir-rollo-pedazos', 'completa-solucion'],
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
        'Paso a paso: sumar las pesas': ['medir-balanza-pesas'],
        'Paso a paso: leer la probeta': ['medir-dos-probetas'],
        'Paso a paso: restar para saber el volumen': ['medir-piedra-sube'],
        'Paso a paso: contar cubitos por capas': ['medir-caja-capas'],
        'Paso a paso: dos lugares, una persona': ['medir-roca-viaja', 'completa-solucion'],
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
        'Paso a paso: poner un punto': ['medir-punto-corrido', 'medir-cruce-lineas'],
        'Paso a paso: leer entre líneas': ['medir-lluvia-barras'],
        'Paso a paso: contar la historia': ['medir-tanque-historia'],
        'Paso a paso: cuánto sube por hora': ['medir-globo-doble', 'completa-solucion'],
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
        'Paso a paso: completar una tabla': ['medir-directa-recta'],
        'Paso a paso: primero una unidad': ['medir-resorte-pesas'],
        'Paso a paso: el trabajo total': ['medir-llaves-piscina', 'medir-curva-inversa'],
        'Paso a paso: una caída al cuadrado': ['medir-patio-pintura'],
        'Paso a paso: cuántas veces creció': ['completa-solucion'],
        'Errores al reconocer relaciones': ['caza-error'],
      },
      cierre: 'Duplica una y mira la otra: doble es directa, mitad es inversa y cuatro veces es al cuadrado. Calcula según el tipo.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-movimiento.js
// Lecciones muy detalladas del mundo «icf-cn-movimiento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Movimiento y Fuerzas», para quien casi no sabe nada: cada palabra, unidad y cuenta se explica antes de usarse,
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
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 38, alto = paso - 6;
    let h = '';
    filas.forEach(([k, s, f], i) => {
      const y = 8 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8) + K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + K.t(170, y + alto / 2 + 4, s, 's'));
    });
    return h;
  };

  // ======================================================================= 1 · posición, velocidad y aceleración
  {
    // Las tres cuentas.
    const cuentas = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 184, 'm: metro · s: segundo', 's ta'));
      h += K.f(v.b, K.t(58, 36, 'restar', 's tm') + K.t(200, 36, '19 m − 7 m = 12 m', 'tg'));
      h += K.f(v.c, K.t(58, 90, 'multiplicar', 's tm') + K.t(200, 90, '3 veces 4 m = 12 m', 'ta'));
      h += K.f(v.d, K.t(58, 144, 'dividir', 's tm') + K.t(200, 144, '32 m ÷ 8 = 4 m', 'to'));
      return h + K.f(v.e, K.t(170, 206, 'cambiar, juntar y repartir', 's tg'));
    };
    // Velocidad y aceleración en un bus.
    const velAc = (v, K) => {
      let h = K.t(170, 20, 'velocidad: metros cada segundo, m/s', 's ta');
      h += K.f(v.a, K.t(170, 40, 'también km/h: kilómetros cada hora', 's tg'));
      h += K.f(v.b, K.r(20, 50, 300, 28, 'ff', 8) + K.t(170, 69, 'aceleración: cambio de velocidad', 's'));
      [[62, 'antes', '4 m/s', 'c'], [170, '1 s después', '6 m/s', 'c'], [278, 'al frenar', '3 m/s', 'd']].forEach(([x, r, s, k], i) => {
        h += K.f(k === 'c' ? v.c - i : v.d, VV.carro(x, 130, { w: 54, tono: i === 2 ? 'ff' : 'fa' }) + K.t(x, 150, r, 's tm') + K.t(x, 170, s, ''));
      });
      h += K.l(14, 130, 326, 130, 'lm');
      return h + K.f(v.e, K.t(170, 196, '¿avanza, o cambia su rapidez?', 's to'));
    };
    // Dos patinadoras.
    const patines = (v, K) => {
      let h = '';
      [0, 1, 2, 3].forEach(i => { h += K.t(100 + i * 68, 18, `${i} s`, 's tm'); });
      const fila = (y, nom, datos, saltos, f, g, tono) => {
        let s = K.t(34, y + 19, nom, 's');
        datos.forEach((d, i) => { s += K.r(72 + i * 68, y, 56, 28, 'fc d', 6) + K.f(f, K.r(72 + i * 68, y, 56, 28, tono, 6) + K.t(100 + i * 68, y + 19, `${d} m`, 's')); });
        saltos.forEach((d, i) => { s += K.f(g, K.t(134 + i * 68, y + 46, `+${d}`, 's tg')); });
        return s;
      };
      h += fila(28, 'Pili', [0, 12, 20, 24], [12, 8, 4], v.a, v.a, 'fa');
      h += fila(90, 'Queta', [0, 5, 10, 15], [5, 5, 5], v.b, v.b, 'fg');
      h += K.f(v.c, K.t(170, 160, 'Pili: cada salto baja 4 m', 's tg'));
      h += K.f(v.d, K.t(170, 182, 'media: Pili 8 m/s · Queta 5 m/s', 's ta'));
      return h + K.f(v.e, K.t(170, 206, 'mira la media y cada segundo', 's to'));
    };
    // Distancia, velocidad y tiempo.
    const dvt = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'distancia = velocidad × tiempo', 's tm') + K.t(170, 47, '4 m/s × 7 s = 28 m', 'ta'));
      h += K.f(v.c, K.t(170, 81, 'tiempo = distancia ÷ velocidad', 's tm') + K.t(170, 101, '45 m ÷ 9 m/s = 5 s', 'tg'));
      h += K.f(v.d, K.t(170, 135, 'velocidad = distancia ÷ tiempo', 's tm') + K.t(170, 155, '84 km ÷ 1.5 h = 56 km/h', 'to'));
      h += K.f(v.b * (1 - v.c), K.t(170, 92, '¿cuántas veces cabe?', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'km con horas: km/h; m con s: m/s', 's ta'));
    };
    // Un robot sobre una regla.
    const robot = (v, K) => {
      const X = c => 30 + c * 18;
      let h = K.l(X(0), 100, X(15.6), 100, 'lm') + [0, 3, 6, 9, 12, 15].map(c => K.l(X(c), 95, X(c), 105, 'lm') + K.t(X(c), 124, c, 's tm')).join('') + K.t(316, 142, 'cm', 's tm');
      [0, 3, 6, 9].forEach((c, i) => { h += K.f(v.a, K.c(X(c), 100, 8, 'fa') + K.t(X(c), 78, `${i} s`, 's')); });
      h += K.f(v.b, K.c(X(6), 100, 10, 'fG') + K.t(X(6), 56, '6 cm', 's tg'));
      h += K.f(v.c, K.c(X(12), 100, 8, 'fo') + K.t(X(12), 78, '4 s', 's to') + K.ar(X(9), 40, X(12), 40, 'lo') + K.t(X(12), 28, 'si sigue igual: +3', 's to'));
      h += K.f(v.d, K.t(170, 164, '«si sigue igual»: una condición', 's ta'));
      return h + K.f(v.e, K.t(170, 188, '¿de qué color es? no se puede saber', 's tf'));
    };
    // Tres gráficas de posición, una a la vez.
    const grafica = (v, K) => {
      const g = VV.ejes(56, 160, 200, 118, { xmax: 3, ymax: 30, xp: 1, yp: 10, xl: 'segundos', yl: 'posición (m)' });
      const P = (a, b) => [g.px(a), g.py(b)], op = k => Math.max(0, 1 - Math.abs(v.p - k));
      let h = g.h;
      h += K.f(op(1), K.pl([P(0, 0), P(3, 30)], 'la gr') + K.pl([P(0, 14), P(3, 23)], 'lg gr') + K.c(...P(2, 20), 6, 'fo') + K.t(264, g.py(30) + 4, 'Lola', 's ta', 'start') + K.t(264, g.py(23) + 4, 'Beto', 's tg', 'start'));
      h += K.f(op(1) * v.n, K.t(298, 110, 'Lola: más', 's ta') + K.t(298, 126, 'inclinada', 's ta'));
      h += K.f(op(2), K.pl([P(0, 15), P(3, 15)], 'lg gr') + K.t(298, g.py(15) + 4, 'quieto', 's tg'));
      h += K.f(op(3), K.pl([P(0, 25), P(3, 4)], 'lf gr') + K.t(298, 118, 'regresa', 's tf'));
      return h + K.f(v.e, K.t(170, 218, 'signo: sentido; número: rapidez', 's to'));
    };
    // Una aceleración en dos pasos.
    const acelera = (v, K) => {
      let h = '';
      [6, 12, 18, 24, 30].forEach((s, i) => {
        const x = 14 + i * 64, punta = i === 0 || i === 4, f = punta ? v.a : v.e;
        h += K.t(x + 28, 20, `${i} s`, 's tm') + K.r(x, 30, 56, 36, 'fc d', 8) + K.f(f, K.r(x, 30, 56, 36, punta ? 'fa' : 'fo', 8) + K.t(x + 28, 53, s, ''));
      });
      h += K.t(170, 86, 'velocidad en m/s', 's tm');
      h += K.f(v.b, K.t(170, 116, 'cambio: 30 − 6 = 24 m/s', 'tg'));
      h += K.f(v.c, K.t(170, 144, 'en 4 s: 24 ÷ 4 = 6', 'ta'));
      h += K.f(v.d, K.t(170, 176, '6 m/s²: gana 6 m/s cada segundo', 's to'));
      return h + K.f(v.e, K.t(170, 200, 'comprobado: sube de 6 en 6', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-1', {
      antes: [
        ['Desde cero: restar, multiplicar y repartir',
          xpMira('dibujo', 'Para describir un viaje bastan **metros**, **segundos** y tres cuentas: **restar**, **multiplicar** y **dividir**.', { dib: cuentas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
            ['Metro, m: más o menos un paso largo. Segundo, s: lo que dura un latido.', { a: 1 }],
            ['Restar dice cuánto cambió algo: de 7 m a 19 m se avanzaron 12 m.', { b: 1 }, '$19 - 7 = 12$'],
            ['Multiplicar junta partes iguales: tres tramos de 4 m son 12 m.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Dividir reparte en partes iguales: 32 m en 8 tramos dan 4 m cada uno.', { d: 1 }, '$32 \\div 8 = 4$'],
            ['Con esas tres cuentas se resuelve todo lo que sigue.', { e: 1 }],
          ], 'Restar: cuánto cambió. Multiplicar: juntar partes iguales. Dividir: repartir.'),
          xpHaz('casillas', 'Pon el resultado de cada cuenta.', { filas: [{ tex: 'de $5$ m a $26$ m', r: '21 m' }, { tex: '$6$ tramos de $7$ m', r: '42 m' }, { tex: '$40$ m en $5$ partes', r: '8 m' }], fichas: ['21 m', '42 m', '8 m', '31 m', '13 m', '35 m'], pista: 'Decide en cada fila si hay que ver un cambio, juntar o repartir.' }, '$26 - 5 = 21$, $6 \\times 7 = 42$ y $40 \\div 5 = 8$.')],
      ],
      luego: {
        'Más rápido o más lento': [['Paso a paso: velocidad o aceleración',
          xpMira('dibujo', '**Velocidad** y **aceleración** suenan parecido y no son lo mismo. Mira un bus segundo a segundo.', { dib: velAc, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Velocidad: cuánto cambia la posición en cada segundo. Se mide en m/s.', {}],
            ['El velocímetro usa km/h, kilómetros cada hora: también es velocidad.', { a: 1 }],
            ['Aceleración: cuánto cambia la velocidad en cada segundo.', { b: 1 }],
            ['Un bus va a 4 m/s y un segundo después a 6: ganó 2 m/s.', { c: 2 }],
            ['Frenar también es acelerar: si baja a 3 m/s, su velocidad cambió.', { d: 1 }],
            ['Pregunta: ¿hablan de avanzar, o de ganar o perder rapidez?', { e: 1 }],
          ], 'Velocidad: qué tan rápido va. Aceleración: cómo va cambiando esa rapidez.'),
          xpHaz('dibujo', 'Un tren va a **8 m/s** y gana **3 m/s** cada segundo. Pon su velocidad a los **4 s**.', { dib: (v, K) => { let h = K.l(20, 84, 320, 84, 'lm') + VV.carro(170, 84, { w: 70 }) + K.t(170, 24, 'al comienzo: 8 m/s', 's tm') + K.t(170, 44, 'cada segundo: 3 m/s más', 's tg'); return h + K.t(170, 118, `a los 4 s: ${R(v.v)} m/s`, 'b ta'); }, v: { v: 8 }, metas: { v: 20 }, alto: 190,
            manijas: [{ k: 'v', min: 0, max: 32, paso: 1, et: 'velocidad a los 4 s (m/s)' }], pista: 'Suma la ganancia una vez por cada segundo que pasa.' }, '$8 + 4 \\times 3 = 20$ m/s.')]],
        'Media y signo': [
          ['Paso a paso: comparar dos movimientos',
            xpMira('dibujo', 'Dos patinadoras anotan **dónde van** cada segundo. Para compararlas se **resta** cada posición con la anterior.', { dib: patines, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Arriba de cada columna está el segundo en que se miró.', {}],
              ['Pili: 0, 12, 20 y 24 m. Avanza 12, luego 8 y luego 4.', { a: 1 }],
              ['Queta: 0, 5, 10 y 15 m. Avanza 5 en cada segundo: velocidad constante.', { b: 1 }],
              ['Pili avanza cada segundo 4 m menos que en el anterior: va frenando.', { c: 1 }],
              ['La media es todo entre todo: Pili, 24 entre 3; Queta, 15 entre 3.', { d: 1 }, '$24 \\div 3 = 8$ y $15 \\div 3 = 5$'],
              ['Compara las dos cosas: la media y lo que pasa en cada segundo.', { e: 1 }],
            ], 'Resta posiciones seguidas: saltos iguales, velocidad constante; saltos que cambian, hay aceleración.'),
            xpHaz('casillas', 'Una ciclista va en **0, 5, 15 y 30 m** en los segundos 0, 1, 2 y 3.', { filas: [{ tex: 'cuánto crece cada salto', r: '5 m' }, { tex: 'avance del último segundo', r: '15 m' }, { tex: 'velocidad media', r: '10 m/s' }], fichas: ['5 m', '15 m', '10 m/s', '30 m', '7.5 m', '15 m/s'], pista: 'Primero resta las posiciones vecinas; para la media usa todo el recorrido y todo el tiempo.' }, 'Saltos de 5, 10 y 15 m; media $30 \\div 3 = 10$ m/s.')],
          ['Paso a paso: distancia, tiempo o velocidad',
            xpMira('dibujo', 'En un viaje a velocidad constante van juntos tres datos. Con **dos** de ellos se calcula el **tercero**.', { dib: dvt, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Los tres datos son distancia, velocidad y tiempo.', {}],
              ['Distancia: velocidad por tiempo. A 4 m/s durante 7 s son 28 m.', { a: 1 }, '$4 \\times 7 = 28$'],
              ['Si falta el tiempo, pregunta cuántas veces cabe la velocidad en la distancia.', { b: 1 }],
              ['45 m a 9 m/s: 45 entre 9 son 5 segundos.', { c: 1 }, '$45 \\div 9 = 5$'],
              ['Si falta la velocidad, reparte: 84 km en 1.5 h son 56 km/h.', { d: 1 }, '$84 \\div 1.5 = 56$'],
              ['Las unidades se acompañan: kilómetros con horas, metros con segundos.', { e: 1 }],
            ], 'Distancia = velocidad × tiempo. Para el tiempo o la velocidad, divide la distancia.'),
            xpHaz('casillas', 'Completa el dato que falta en cada viaje.', { filas: [{ tex: '$6$ m/s por $11$ s: distancia', r: '66 m' }, { tex: '$54$ m a $6$ m/s: tiempo', r: '9 s' }, { tex: '$130$ km en $2$ h: velocidad', r: '65 km/h' }], fichas: ['66 m', '9 s', '65 km/h', '17 m', '324 s', '260 km/h'], pista: 'La distancia se halla multiplicando; las otras dos, repartiendo la distancia.' }, '$6 \\times 11 = 66$, $54 \\div 6 = 9$ y $130 \\div 2 = 65$.')],
          ['Paso a paso: sacar un dato de una serie',
            xpMira('dibujo', 'Una **serie** de posiciones tiene datos escritos y otros que se pueden **deducir**, si se cuentan bien los segundos.', { dib: robot, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['La primera posición es la de salida: corresponde al segundo 0.', {}],
              ['Un robot va en 0, 3, 6 y 9 cm en los segundos 0, 1, 2 y 3.', { a: 1 }],
              ['A los 2 s estaba en 6 cm: sale de emparejar cada dato con su segundo.', { b: 1 }],
              ['Suma 3 cada segundo: a los 4 s estaría en 12 cm.', { c: 1 }, '$9 + 3 = 12$'],
              ['Eso vale «si sigue igual»: es una deducción con una condición.', { d: 1 }],
              ['El color del robot no está escrito ni sale de esos números.', { e: 1 }],
            ], 'Empieza a contar en el segundo 0; deducir es calcular con los datos, no imaginar.'),
            xpHaz('dibujo', 'Una tortuga de juguete va en **0, 4, 8 y 12 cm** (segundos 0 a 3). Si sigue igual, ¿dónde está a los **6 s**?', { dib: (v, K) => { const X = c => 30 + c * 7; let h = K.l(X(0), 78, X(40), 78, 'lm') + [0, 10, 20, 30, 40].map(c => K.l(X(c), 73, X(c), 83, 'lm') + K.t(X(c), 102, c, 's tm')).join(''); [0, 4, 8, 12].forEach((c, i) => { h += K.c(X(c), 78, 6, 'fa') + K.t(X(c), 60, i, 's'); }); return h + K.c(X(v.d), 78, 8, 'fG') + K.t(170, 26, `a los 6 s: ${R(v.d)} cm`, 'b tg') + K.t(170, 124, 'puntos: segundos 0 a 3 · regla en cm', 's tm'); }, v: { d: 12 }, metas: { d: 24 }, alto: 196,
              manijas: [{ k: 'd', min: 12, max: 40, paso: 2, et: 'posición a los 6 s (cm)' }], pista: 'Halla cuánto suma cada segundo y cuenta cuántos segundos faltan desde el 3.' }, '$12 + 3 \\times 4 = 24$ cm.')],
        ],
        'Más difícil: la gráfica de velocidad': [
          ['Paso a paso: leer sin engañarse',
            xpMira('dibujo', 'Una gráfica de **posición** no es un dibujo del camino. Practica con tres situaciones que suelen confundir.', { dib: grafica, v: { p: 0, n: 0, e: 0 }, alto: 226 }, [
              ['En posición contra tiempo, cada punto dice dónde estaba en ese instante.', {}],
              ['Las líneas de Lola y Beto se cruzan a los 2 s: mismo lugar, 20 m.', { p: 1 }],
              ['La de Lola está más inclinada: iba más rápido, aunque estuvieran juntos.', { n: 1 }],
              ['Una línea horizontal dice que la posición no cambia. No muestra la forma del piso.', { p: 2 }],
              ['Una línea que baja es un regreso: la velocidad lleva signo menos.', { p: 3 }],
              ['El signo dice el sentido; qué tan rápido va lo dice el número.', { e: 1 }],
            ], 'Cruce: mismo lugar. Inclinación: rapidez. Horizontal: quieto. Signo menos: sentido de regreso.'),
            xpHaz('hoja', 'En una gráfica de posición, una línea recta baja de 30 m a 10 m en 4 s. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Se devuelve, acercándose al punto cero'], ['Baja por una loma'], ['Cada segundo se acerca 5 m al cero'], ['Va frenando, porque la línea baja']], pista: 'Resta las dos posiciones y fíjate en que la línea es recta.' }, '$30 - 10 = 20$ m en 4 s: 5 m cada segundo, de regreso.')],
          ['Paso a paso: calcular una aceleración',
            xpMira('dibujo', 'La **aceleración** se halla en dos pasos: cuánto **cambió** la velocidad y en cuántos **segundos**.', { dib: acelera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Solo se necesitan la velocidad del comienzo, la del final y el tiempo.', {}],
              ['Una moto pasa de 6 m/s a 30 m/s en 4 segundos.', { a: 1 }],
              ['Paso 1, restar: de 6 a 30 la velocidad cambió 24 m/s.', { b: 1 }, '$30 - 6 = 24$'],
              ['Paso 2, repartir ese cambio en los 4 segundos: 6 en cada uno.', { c: 1 }, '$24 \\div 4 = 6$'],
              ['Se escribe 6 m/s², que se lee metros por segundo al cuadrado.', { d: 1 }],
              ['Comprueba sumando de 6 en 6: 6, 12, 18, 24 y 30.', { e: 1 }],
            ], 'Aceleración = (velocidad final − inicial) ÷ tiempo; m/s² quiere decir m/s en cada segundo.'),
            xpHaz('casillas', 'Un bus pasa de **4 m/s** a **18 m/s** en **7 s**.', { filas: [{ tex: 'cambio de velocidad', r: '14 m/s' }, { tex: 'aceleración', r: '2 m/s²' }], fichas: ['14 m/s', '2 m/s²', '22 m/s', '7 m/s²', '98 m/s²'], pista: 'Primero resta las dos velocidades; después reparte en los segundos.' }, '$18 - 4 = 14$ y $14 \\div 7 = 2$.')],
          ['Errores al describir un movimiento',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes al describir un viaje.', { dib: malBien([['rápido es acelerar', 'acelerar es cambiar'], ['metro 30: va rápido', '30 m es un lugar'], ['tiempo ÷ distancia', 'distancia ÷ tiempo'], ['signo menos: lento', 'menos: el sentido']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que ir rápido es acelerar. Rápido y parejo: aceleración cero.', { f1: 1 }],
              ['Error 2: confundir posición con velocidad. «En 30 m» no dice qué tan rápido va.', { f2: 1 }],
              ['Error 3: calcular la velocidad dividiendo el tiempo entre la distancia.', { f3: 1 }],
              ['Error 4: creer que una velocidad con signo menos es lenta.', { f4: 1 }],
              ['Antes de responder, di qué mide cada número y mira su unidad.', {}],
            ], 'Distingue lugar, velocidad y cambio de velocidad; el signo menos solo señala el sentido.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un ciclista que pasa de 3 m/s a 9 m/s está acelerando'], ['Quien está en el metro 90 va más rápido que quien está en el 10'], ['40 m en 8 s son 5 m cada segundo'], ['A −7 m/s se va más lento que a 2 m/s']], pista: 'Separa lugar, rapidez y sentido en cada frase.' }, 'Cambiar de velocidad es acelerar, y $40 \\div 8 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: velocidad o aceleración': ['movimiento-viaje-grafica'],
        'Paso a paso: comparar dos movimientos': ['movimiento-estrobo'],
        'Paso a paso: distancia, tiempo o velocidad': ['movimiento-encuentro'],
        'Paso a paso: sacar un dato de una serie': ['movimiento-media-ciclista'],
        'Paso a paso: leer sin engañarse': ['movimiento-cruce-no-es'],
        'Paso a paso: calcular una aceleración': ['completa-solucion'],
        'Errores al describir un movimiento': ['caza-error'],
      },
      cierre: 'Posición es lugar; velocidad, cuánto cambia el lugar; aceleración, cuánto cambia la velocidad. Lee siempre los ejes.',
    });
  }

  // ====================================================================================== 2 · fuerzas y equilibrio
  {
    // Flechas, newtons, kilogramos y roce.
    const palabrasF = (v, K) => {
      let h = '';
      [[8, 8], [174, 8], [8, 100], [174, 100]].forEach(([x, y]) => { h += K.r(x, y, 158, 84, 'fc d', 10); });
      h += K.f(v.a, K.ar(30, 32, 80, 32, 'la gr') + K.ar(30, 56, 140, 56, 'lg gr') + K.t(87, 80, 'más larga, más fuerza', 's'));
      h += K.f(v.b, K.c(253, 40, 15, 'ff') + K.l(253, 25, 258, 16, 'lo gr') + K.t(253, 80, 'manzana: cerca de 1 N', 's'));
      h += K.f(v.c, K.p([[66, 118], [108, 118], [120, 154], [54, 154]], 'fg') + K.t(87, 142, '2 kg', 's') + K.t(87, 172, 'masa: kilogramos', 's'));
      h += K.f(v.d, K.l(190, 146, 316, 146, 'lm') + K.r(242, 120, 42, 26, 'fa', 4) + K.ar(242, 133, 194, 133, 'lf gr') + K.t(263, 112, 'resbala →', 's tm') + K.t(253, 172, 'roce: va en contra', 's tf'));
      return h + K.f(v.e, K.t(170, 208, 'm/s²: m/s que cambian cada segundo', 's ta'));
    };
    // ¿Cambia el movimiento?
    const cambia = renglones([['a', 'sigue quieto: fuerza neta cero', 'fo'], ['b', 'recto y siempre igual: neta cero', 'fo'], ['c', 'arranca o frena: neta distinta de cero', 'ff'], ['d', 'toma una curva: neta distinta de cero', 'ff'], ['e', 'pregunta: ¿cambia su movimiento?', 'fa']]);
    // Un caso y una regla.
    const regla = (v, K) => {
      let h = '';
      [['a', 'b', '«Sara arrastró un cajón de 15 kg.»', 'caso', 'fz'], ['a', 'c', '«Su cajón apenas avanzó.»', 'caso', 'fz'], ['a', 'd', '«Un piso rugoso frena más.»', 'regla', 'fo']].forEach(([k, k2, s, r, f], i) => {
        const y = 10 + i * 50;
        h += K.r(8, y, 250, 40, 'fc d', 8) + K.f(v[k], K.t(133, y + 25, s, 's')) + K.f(v[k2], K.r(266, y + 6, 68, 28, f, 8) + K.t(300, y + 25, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 182, 'regla: vale para cualquiera', 's to'));
    };
    // Una canica en dos pisos.
    const canica = (v, K) => {
      let h = K.f(v.a, K.r(30, 8, 280, 28, 'fg', 8) + K.t(170, 27, '«el piso rugoso frena más»', 's'));
      h += K.t(44, 66, 'baldosa', 's tm') + K.l(84, 72, 320, 72, 'lm gr') + K.t(44, 110, 'tapete', 's tm') + K.pl(Array.from({ length: 48 }, (_, i) => [84 + i * 5, 116 + (i % 2) * 5]), 'lm');
      h += K.c(96 + 190 * v.b, 64, 7, 'fA') + K.c(96 + 70 * v.b + 120 * v.c, 108, 7, 'fA');
      h += K.f(v.b * (1 - v.c), K.t(170, 144, 'más lejos en baldosa: apoya', 's to'));
      h += K.f(v.c, K.t(170, 144, 'igual en los dos: debilita', 's tf'));
      h += K.f(v.d, K.t(170, 166, 'la canica era azul: no pesa', 's tm'));
      return h + K.f(v.e, K.ar(250, 188, 196, 188, 'lf gr') + K.t(100, 192, 'roce, en contra', 's tf'));
    };
    // Restar, triplicar, pesar.
    const pesar = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'empujón 90 N, roce 25 N en contra', 's') + K.t(170, 47, 'neta: 90 − 25 = 65 N', 'ta'));
      h += K.f(v.b, K.t(170, 81, 'la neta pasa de 20 N a 60 N', 's') + K.t(170, 101, 'aceleración: 3 veces', 'tg'));
      h += K.f(v.c, K.t(90, 135, 'Tierra: 1 kg', 's') + K.t(90, 155, 'pesa 10 N', 'to'));
      h += K.f(v.d, K.t(250, 135, 'Luna: 1 kg', 's') + K.t(250, 155, 'cerca de 1.6 N', 'tf'));
      return h + K.f(v.e, K.t(170, 188, 'la masa sigue siendo 1 kg', 's ta'));
    };
    // Cuatro ideas con su caso.
    const ideas = renglones([['a', 'masa y aceleración: morral lleno', 'fa'], ['b', 'pares: tú y la patineta se empujan', 'fg'], ['c', 'roce: la alfombra frena la ficha', 'ff'], ['d', 'peso y masa: en la Luna pesa menos', 'fo'], ['e', '¿rapidez, par, piso o lugar?', 'fc']]);
    // De dos fuerzas a la aceleración.
    const carrito = (v, K) => {
      let h = K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '50 kg', 's');
      h += K.f(v.a, K.ar(200, 74, 304, 74, 'lg gr') + K.t(262, 52, '260 N', 's tg') + K.ar(140, 74, 90, 74, 'lf gr') + K.t(106, 52, '60 N', 's tf'));
      h += K.f(v.b, K.t(170, 122, 'neta: 260 − 60 = 200 N', 'tg'));
      h += K.f(v.c, K.t(170, 150, '200 ÷ 50 = 4', 'ta'));
      h += K.f(v.d, K.t(170, 178, 'acelera 4 m/s²', 'to'));
      return h + K.f(v.e, K.t(170, 202, 'primero se juntan las fuerzas', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-2', {
      antes: [
        ['Desde cero: flechas, kilos y newtons',
          xpMira('dibujo', 'Para hablar de fuerzas usarás **flechas**, la unidad **newton**, la **masa** en kilogramos y la palabra **roce**.', { dib: palabrasF, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
            ['Una fuerza se dibuja con una flecha: la punta dice hacia dónde.', {}],
            ['Una flecha más larga representa una fuerza más grande.', { a: 1 }],
            ['Se mide en newtons, N. Sostener una manzana pide cerca de 1 N.', { b: 1 }],
            ['La masa es cuánta materia tiene algo y se mide en kilogramos, kg.', { c: 1 }],
            ['El roce es una fuerza que se opone a que una cosa resbale sobre otra.', { d: 1 }],
            ['Acelerar es cambiar la velocidad. La aceleración se mide en m/s².', { e: 1 }],
          ], 'Flecha: dirección y tamaño. Newtons para la fuerza, kilogramos para la masa.'),
          xpHaz('dibujo', 'Dibuja sobre la caja una fuerza de **30 N hacia la izquierda**. Cada marca vale 10 N.', { dib: (v, K) => { let h = K.l(20, 96, 320, 96, 'ls'); for (let k = 1; k <= 6; k++) h += K.l(200 + k * 20, 90, 200 + k * 20, 102, 'lm') + K.l(140 - k * 20, 90, 140 - k * 20, 102, 'lm'); h += K.r(140, 52, 60, 44, 'fa', 6); if (v.f > 0) h += K.ar(200, 74, 200 + v.f * 2, 74, 'lg gr'); if (v.f < 0) h += K.ar(140, 74, 140 + v.f * 2, 74, 'lg gr'); return h + K.t(170, 28, 'la flecha es la fuerza', 's tm') + K.t(170, 124, 'cada marca: 10 N', 's tm'); }, v: { f: 20 }, metas: { f: -30 }, alto: 190,
            manijas: [{ k: 'f', min: -60, max: 60, paso: 10, et: 'arrastra: punta de la flecha', rot: () => '' }], pista: 'Primero decide hacia qué lado apunta y después cuenta las marcas desde la caja.' }, 'La flecha sale hacia la izquierda y llega a la tercera marca: 30 N.')],
      ],
      luego: {
        'Juntar las fuerzas': [
          ['Paso a paso: ¿cambia el movimiento?',
            xpMira('dibujo', 'La **fuerza neta** es cero justo cuando el movimiento **no cambia**: ni su rapidez ni su dirección.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Un movimiento cambia si cambia la rapidez o cambia la dirección.', {}],
              ['Una maleta que sigue quieta no cambia: fuerza neta cero.', { a: 1 }],
              ['Si algo va recto y siempre igual de rápido, tampoco cambia: neta cero.', { b: 1 }],
              ['Si arranca o frena, cambia la rapidez: la neta no es cero.', { c: 1 }],
              ['En una curva a igual rapidez cambia la dirección: tampoco es cero.', { d: 1 }],
              ['No preguntes si se mueve: pregunta si su movimiento está cambiando.', { e: 1 }],
            ], 'Quieto o recto y parejo: neta cero. Arrancar, frenar o girar: neta distinta de cero.'),
            xpHaz('hoja', 'Toca los **dos** casos en que la fuerza neta **no** es cero.', { modo: 'toca', meta: [0, 2], paras: [['Una silla de la rueda de la feria da vueltas siempre igual de rápido'], ['Un cuadro cuelga quieto de una puntilla'], ['Una pelota lanzada hacia arriba sube cada vez más lento'], ['Un avión vuela recto y siempre igual de rápido']], pista: 'Busca dónde cambia la rapidez o la dirección.' }, 'La silla cambia de dirección todo el tiempo y la pelota cambia de rapidez.')],
          ['Paso a paso: la regla y el caso',
            xpMira('dibujo', 'En un texto, una oración puede contar un **caso** o dar una **regla** que sirve para cualquiera.', { dib: regla, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 192 }, [
              ['Un caso cuenta lo que le pasó a una persona o a un objeto.', {}],
              ['Mira tres oraciones sobre una tarde de trasteo.', { a: 1 }],
              ['«Sara arrastró un cajón de 15 kg» nombra a Sara y a su cajón: caso.', { b: 1 }],
              ['«Su cajón apenas avanzó» sigue hablando de ese cajón: caso.', { c: 1 }],
              ['«Un piso rugoso frena más» vale en general, no solo para Sara: regla.', { d: 1 }],
              ['La regla no usa nombres ni medidas del cuento: habla de cualquiera.', { e: 1 }],
            ], 'Caso: lo que pasó aquí. Regla: lo que vale para cualquier objeto en esa situación.'),
            xpHaz('hoja', 'Toca la oración que es una **regla**.', { modo: 'toca', meta: [2], paras: [['La bicicleta de Juan tiene las llantas bajas'], ['Juan tardó 20 minutos en llegar al colegio'], ['Cuanta más masa tiene un objeto, más fuerza cuesta arrancarlo igual de rápido']], pista: 'Busca la que no habla de una persona ni de un día en particular.' }, 'Habla de cualquier objeto: es una regla.')],
          ['Paso a paso: el roce frena',
            xpMira('dibujo', 'Sin fuerzas en contra, lo que se mueve **sigue**. En la vida diaria casi siempre hay **roce**, y por eso algo se frena.', { dib: canica, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Vamos a poner a prueba una idea con una canica en dos pisos.', {}],
              ['Idea: «el piso rugoso frena más». La canica sale con igual empujón.', { a: 1 }],
              ['Si llega más lejos en la baldosa que en el tapete, la idea gana apoyo.', { b: 1 }],
              ['Si llegara igual de lejos en los dos, la idea quedaría debilitada.', { c: 1 }],
              ['Que la canica sea azul no dice nada sobre el freno: no pesa.', { d: 1 }],
              ['Lo que la frena es el roce, una fuerza que va contra su movimiento.', { e: 1 }],
            ], 'Un dato apoya, debilita o no pesa; el roce es la fuerza que frena lo que resbala o rueda.'),
            xpHaz('hoja', 'Idea: «con más empujón neto, la misma caja acelera más». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['La caja era de cartón café'], ['Con el doble de empujón neto aceleró más'], ['Con empujones netos distintos aceleró siempre igual']], pista: 'Supón cierto cada dato y mira si la idea sale ganando.' }, 'El color no pesa, acelerar más la apoya y acelerar igual la debilita.')],
        ],
        'Fuerza, masa y aceleración': [['Paso a paso: restar, triplicar y pesar',
          xpMira('dibujo', 'Tres cuentas frecuentes: **restar** fuerzas contrarias, ver qué pasa si la fuerza **crece** y no confundir **peso** con **masa**.', { dib: pesar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Cada tarjeta muestra una de las tres ideas.', {}],
            ['Con 90 N de empujón y 25 N de roce en contra, la neta es 65 N.', { a: 1 }, '$90 - 25 = 65$'],
            ['Misma masa y neta tres veces mayor: la aceleración también se triplica.', { b: 1 }, '$60 \\div 20 = 3$'],
            ['El peso es la fuerza con que la Tierra atrae algo: unos 10 N por kilogramo.', { c: 1 }],
            ['En la Luna ese jalón es unas seis veces menor: el peso baja.', { d: 1 }],
            ['La masa, la materia que tiene, no cambia al viajar.', { e: 1 }],
          ], 'La aceleración crece como la fuerza neta; el peso depende del lugar y la masa no.'),
          xpHaz('casillas', 'A una caja de **18 kg** la empujan con **75 N** y el roce es de **30 N**.', { filas: [{ tex: 'fuerza neta', r: '45 N' }, { tex: 'su peso en la Tierra', r: '180 N' }, { tex: 'su masa en la Luna', r: '18 kg' }], fichas: ['45 N', '180 N', '18 kg', '105 N', '3 kg', '30 N'], pista: 'Resta las fuerzas contrarias, usa 10 N por kilogramo y piensa qué no cambia al viajar.' }, '$75 - 30 = 45$, $18 \\times 10 = 180$ y la masa sigue en 18 kg.')]],
        'Fuerzas por pares': [['Paso a paso: cada idea con su caso',
          xpMira('dibujo', 'Cuatro ideas explican casi todos los casos de fuerzas. Aprende a **reconocer** cada una en una situación.', { dib: ideas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Lee la situación y busca qué es lo que cambia o quién actúa.', {}],
            ['Un morral lleno cuesta más arrancarlo que vacío: masa y aceleración.', { a: 1 }],
            ['Al saltar de una patineta la empujas y ella te empuja: fuerzas en pares.', { b: 1 }],
            ['Una ficha desliza menos en alfombra que en vidrio: es el roce.', { c: 1 }],
            ['La misma piedra marca menos en un resorte en la Luna: peso, no masa.', { d: 1 }],
            ['Fíjate si hablan de rapidez, de dos cuerpos, del piso o del lugar.', { e: 1 }],
          ], 'Rapidez con distinta masa, dos cuerpos que se empujan, un piso que frena o un peso que cambia.'),
          xpHaz('hoja', 'Pon al margen la idea que explica cada caso.', { modo: 'margen', rotulos: ['pares de fuerzas', 'roce', 'masa y aceleración'], meta: [2, 0, 1], paras: [['Un carrito lleno de mercado arranca más despacio con el mismo empujón'], ['Una nadadora empuja la pared y sale impulsada'], ['Los frenos aprietan el aro y la bicicleta se detiene']], pista: 'Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.' }, 'Carga: masa y aceleración. Pared: par de fuerzas. Frenos: roce.')]],
        'Más difícil: equilibrio no es acción y reacción': [
          ['Paso a paso: de las fuerzas a la aceleración',
            xpMira('dibujo', 'Para hallar una **aceleración** con dos fuerzas: primero la **neta** y después se **divide** entre la masa.', { dib: carrito, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['La cuenta final es la fuerza neta dividida entre la masa.', {}],
              ['Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás.', { a: 1 }],
              ['Van en sentidos contrarios, así que se restan: quedan 200 N.', { b: 1 }, '$260 - 60 = 200$'],
              ['Esa neta se reparte en la masa: 200 entre 50 son 4.', { c: 1 }, '$200 \\div 50 = 4$'],
              ['Acelera 4 m/s²: cada segundo gana 4 m/s.', { d: 1 }],
              ['No dividas una sola fuerza: antes junta todas las que actúan.', { e: 1 }],
            ], 'Aceleración = fuerza neta ÷ masa; las fuerzas contrarias se restan primero.'),
            xpHaz('dibujo', 'Un carro de **40 kg** recibe **150 N** hacia adelante. Pon el **roce** que lo deja acelerando a **2 m/s²**.', { dib: (v, K) => K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '40 kg', 's') + K.ar(200, 74, 290, 74, 'lg gr') + K.t(262, 52, '150 N', 's tg') + K.ar(140, 74, 140 - v.r * 0.6, 74, 'lf gr') + K.t(84, 52, `roce: ${R(v.r)} N`, 's tf') + K.t(170, 124, 'aceleración que se busca: 2 m/s²', 's tm'), v: { r: 20 }, metas: { r: 70 }, alto: 200,
              manijas: [{ k: 'r', min: 0, max: 100, paso: 10, et: 'roce (N)' }], pista: 'Halla primero qué fuerza neta necesita esa aceleración y luego cuánto hay que restarle a la de adelante.' }, '$40 \\times 2 = 80$ N de neta, y $150 - 80 = 70$ N de roce.')],
          ['Errores sobre las fuerzas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre las fuerzas.', { dib: malBien([['neta cero: quieto', 'quieto o parejo'], ['contrarias se suman', 'se restan'], ['masa ÷ fuerza', 'fuerza ÷ masa'], ['peso en kilogramos', 'peso en newtons']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que neta cero es estar quieto. También puede ir parejo.', { f1: 1 }],
              ['Error 2: sumar fuerzas contrarias. Las que van al revés se restan.', { f2: 1 }],
              ['Error 3: dividir la masa entre la fuerza. Es la fuerza entre la masa.', { f3: 1 }],
              ['Error 4: dar el peso en kilogramos. Es una fuerza y va en newtons.', { f4: 1 }],
              ['Antes de calcular, dibuja las flechas y di sobre qué objeto actúa cada una.', {}],
            ], 'Dibuja las flechas, di sobre quién actúa cada una y usa la unidad correcta.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sobre un barco que avanza recto y parejo, la fuerza neta es de 0 N'], ['50 N a la derecha y 20 N a la izquierda dan una neta de 70 N'], ['Si 6 kg reciben una neta de 30 N, aceleran 5 m/s²'], ['Un paquete de arroz tiene un peso de 5 kg']], pista: 'Revisa el sentido de las fuerzas, el orden de la división y las unidades.' }, 'Recto y parejo es neta cero, y $30 \\div 6 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿cambia el movimiento?': ['movimiento-contra-neta'],
        'Fuerza, masa y aceleración': ['movimiento-doble-masa'],
        'Paso a paso: restar, triplicar y pesar': ['movimiento-ascensor'],
        'Fuerzas por pares': ['movimiento-pares'],
        'Paso a paso: cada idea con su caso': ['movimiento-roce-oculto'],
        'Paso a paso: de las fuerzas a la aceleración': ['completa-solucion'],
        'Errores sobre las fuerzas': ['caza-error'],
      },
      cierre: 'Junta las fuerzas: neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares actúan en cuerpos distintos.',
    });
  }

  // ================================================================================================= 3 · gravedad
  {
    // Cinco palabras.
    const palabrasG = renglones([['a', 'masa: la materia de algo, en kg', 'fa'], ['b', 'fuerza: empujón o jalón, en N', 'fg'], ['c', 'velocidad: metros cada segundo, m/s', 'fo'], ['d', 'vacío: un lugar sin aire', 'fz'], ['e', 'el aire frena lo que pasa por él', 'ff']]);
    // De qué depende la atracción.
    const depende = (v, K) => {
      let h = '';
      const par = (y, r, d, grosor, rot, tono) => K.c(60, y, r, tono) + K.c(60 + d, y, 7, 'fa') + K.ar(60 + d - 10, y, 60 + r + 5, y, grosor) + K.t(284, y + 4, rot, 's');
      h += K.f(v.a, par(34, 24, 110, 'lg gr', 'más masa: más', 'fg'));
      h += K.f(v.a, par(80, 11, 110, 'lm', 'menos masa', 'fg'));
      h += K.f(v.b, par(122, 11, 170, 'ls', 'más lejos', 'fg'));
      h += K.f(v.c, K.r(8, 142, 324, 34, 'fc', 8) + K.t(170, 163, '«Medimos cuánto tarda en caer…»', 's'));
      h += K.f(v.d, K.t(170, 196, '¿quién midió? mira ese comienzo', 's tg'));
      return h + K.f(v.e, K.t(170, 216, '«medimos» y «midió»: lo mismo', 's ta'));
    };
    // Una piedra en dos lugares: datos para una tesis.
    const luna = renglones([['a', 'tesis: en la Luna se tarda más en caer', 'fg'], ['b', 'tardó más en la Luna: apoya', 'fo'], ['c', 'tardó igual en los dos: debilita', 'ff'], ['d', 'la piedra era gris: no pesa', 'fz'], ['e', 'supón el dato y mira la balanza', 'fa']]);
    // Un bulto en un resorte.
    const bulto = (v, K) => {
      const col = (x, lugar, peso, largo, f, g) => K.l(x - 30, 14, x + 30, 14, 'gr') + K.pl([[x, 14], [x - 8, 14 + largo * 0.25], [x + 8, 14 + largo * 0.5], [x - 8, 14 + largo * 0.75], [x, 14 + largo]], 'lm') +
        K.f(f, K.r(x - 34, 14 + largo, 68, 38, 'fg', 8) + K.t(x, 14 + largo + 24, '25 kg', 's')) + K.f(g, K.t(x, 144, peso, 'b ta')) + K.t(x, 166, lugar, 's tm');
      let h = col(90, 'Tierra', '250 N', 58, v.a, v.b) + col(250, 'Luna', 'cerca de 42 N', 22, v.c, v.d);
      return h + K.f(v.e, K.t(170, 196, 'ciencias: 25 kg es la masa', 's to'));
    };
    // Tres chorros de una manguera sostenida de lado.
    const manguera = (v, K) => {
      let h = K.r(14, 44, 46, 12, 'fz', 4) + K.l(36, 56, 36, 170, 'lm') + K.l(10, 170, 326, 170, 'lm');
      const chorro = (largo, cls, f) => {
        const n = Math.max(0.001, Math.min(1, f)), pts = [];
        for (let i = 0; i <= 20; i++) { const q = n * i / 20; pts.push([62 + largo * q, 50 + 115 * q * q]); }
        return K.f(f * 4, K.pl(pts, cls) + K.c(pts[20][0], pts[20][1], 5, 'fA'));
      };
      h += chorro(60, 'lm gr', v.a) + chorro(130, 'lg gr', v.b) + chorro(225, 'la gr', v.c);
      h += K.f(v.a, K.t(122, 190, '2 m/s', 's tm')) + K.f(v.b, K.t(192, 190, '4 m/s', 's tg')) + K.f(v.c, K.t(287, 190, '7 m/s', 's ta'));
      h += K.f(v.d, K.t(230, 30, 'la gravedad baja los tres', 's tf'));
      return h + K.f(v.e, K.t(170, 212, 'más velocidad de lado: más lejos', 's to'));
    };
    // Una frase, un hecho.
    const frase = renglones([['a', '«solo hay gravedad sobre lo que cae»', 'fg'], ['b', 'un libro quieto en la mesa pesa', 'fa'], ['c', 'peso es gravedad: la frase es falsa', 'fo'], ['d', '«el libro es de papel»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']]);
    // La velocidad crece parejo.
    const caida = (v, K) => {
      let h = K.l(34, 150, 320, 150, 'lm') + K.t(40, 16, 'velocidad (m/s)', 's tm', 'start');
      for (let i = 0; i <= 6; i++) {
        const x = 50 + i * 42, alto = i * 17;
        h += K.t(x, 168, `${i} s`, 's tm');
        h += K.f(v.a, K.r(x - 13, 150 - alto * v.a, 26, alto * v.a, 'fa', 3));
        if (i === 0 || i === 6) h += K.f(v.b, K.t(x, 142 - alto, i * 10, 's tg'));
      }
      h += K.f(v.d, K.l(34, 99, 320, 99, 'lg d') + K.t(100, 90, 'media: 30', 's tg'));
      h += K.f(v.c, K.t(170, 190, '(0 + 60) ÷ 2', 'ta'));
      return h + K.f(v.e, K.t(170, 212, 'sin contar el freno del aire', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-3', {
      antes: [
        ['Desde cero: las palabras de la caída',
          xpMira('dibujo', 'Para entender por qué caen las cosas se necesitan unas pocas palabras: **masa**, **fuerza**, **velocidad**, **vacío** y **aire**.', { dib: palabrasG, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Estas cinco palabras te van a acompañar en toda la lección.', {}],
            ['Masa es la materia que tiene algo. Se mide en kilogramos, kg.', { a: 1 }],
            ['Fuerza es un empujón o un jalón. Se mide en newtons, N.', { b: 1 }],
            ['Velocidad es cuántos metros avanza algo en cada segundo: m/s.', { c: 1 }],
            ['Vacío es un lugar sin aire, como un tubo al que una bomba se lo sacó.', { d: 1 }],
            ['El aire estorba: empuja contra las cosas que lo atraviesan.', { e: 1 }],
          ], 'Masa en kg, fuerza en N, velocidad en m/s; vacío es sin aire.'),
          xpHaz('hoja', 'Pon al margen qué se está diciendo en cada frase.', { modo: 'margen', rotulos: ['velocidad', 'masa', 'fuerza'], meta: [1, 0, 2], paras: [['Un bulto de cemento tiene 50 kg'], ['Una piedra baja 15 metros cada segundo'], ['Halas una cuerda con 80 N']], pista: 'Mira la unidad de cada número.' }, 'Kilogramos: masa. Metros cada segundo: velocidad. Newtons: fuerza.')],
      ],
      luego: {
        'Desde cero: qué es la gravedad': [['Paso a paso: de qué depende',
          xpMira('dibujo', 'La gravedad es más fuerte o más débil según **dos cosas**. Y en un texto, esas ideas se buscan por los **comienzos**.', { dib: depende, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['La atracción entre dos cuerpos depende de sus masas y de la distancia.', {}],
            ['Con más masa, la atracción es mayor: la Tierra jala más que un cerro.', { a: 1 }],
            ['Si los cuerpos se alejan, la atracción se debilita.', { b: 1 }],
            ['En un texto, las primeras palabras de un párrafo anuncian su tema.', { c: 1 }],
            ['Si preguntan quién midió, busca el comienzo que habla de medir.', { d: 1 }],
            ['No tiene que ser la palabra exacta: basta que hable de lo mismo.', { e: 1 }],
          ], 'Más masa, más atracción; más distancia, menos. En un texto, empieza por los comienzos.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre la gravedad.', { modo: 'toca', meta: [0, 2], paras: [['Entre dos libros hay atracción, aunque no se note'], ['Cuanto más lejos están dos cuerpos, más fuerte se atraen'], ['A igual distancia, un planeta con más masa que la Tierra atraería más'], ['Solo la Tierra puede atraer cosas']], pista: 'Piensa en las dos cosas de las que depende y en quiénes se atraen.' }, 'Todo lo que tiene masa atrae, y más cuanta más masa tiene.')]],
        'Caer igual': [['Paso a paso: pruebas a favor y en contra',
          xpMira('dibujo', 'Una **tesis** es una idea que se defiende. Cada dato puede **apoyarla**, **debilitarla** o **no pesar**.', { dib: luna, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Imagina que se suelta una piedra en la Luna y otra igual en la Tierra.', {}],
            ['Tesis: desde la misma altura, en la Luna se tarda más en caer.', { a: 1 }],
            ['Dato: la piedra tardó más en la Luna que en la Tierra. Apoya.', { b: 1 }],
            ['Dato: tardó lo mismo en los dos lugares. Eso la debilita.', { c: 1 }],
            ['Dato: la piedra era gris. No dice nada de la caída: no pesa.', { d: 1 }],
            ['Para decidir, supón que el dato es cierto y mira a qué lado empuja.', { e: 1 }],
          ], 'Apoya si confirma lo que la tesis anuncia; debilita si muestra lo contrario.'),
          xpHaz('hoja', 'Tesis: «el aire frena a las hojas que caen». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [1, 2, 0], paras: [['La hoja tardó igual con aire que sin aire'], ['La hoja era de un árbol de mango'], ['En un tubo sin aire, la hoja cayó más rápido']], pista: 'Si el aire frena, piensa qué debería pasar al quitarlo.' }, 'Igual con aire y sin aire la debilita, el mango no pesa y caer más rápido sin aire la apoya.')]],
        'Masa y peso': [['Paso a paso: ¿masa o peso?',
          xpMira('dibujo', 'Para separar **masa** y **peso** haz dos preguntas: ¿en qué **unidad** va? y ¿**cambia** con el lugar?', { dib: bulto, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Vamos a colgar un bulto de arroz de un resorte.', {}],
            ['El bulto tiene 25 kg. Kilogramos: es su masa.', { a: 1 }],
            ['En la Tierra el resorte marca 250 N. Newtons: es su peso.', { b: 1 }, '$25 \\times 10 = 250$'],
            ['En la Luna el bulto sigue teniendo 25 kg.', { c: 1 }],
            ['Pero el resorte marcaría cerca de 42 N, la sexta parte.', { d: 1 }, '$250 \\div 6 \\approx 42$'],
            ['En casa se dice «pesa 25 kilos», pero en ciencias esa es su masa.', { e: 1 }],
          ], 'Masa: kilogramos, igual en todas partes. Peso: newtons, cambia con la gravedad.'),
          xpHaz('casillas', 'Una mochila tiene **8 kg**. En la Luna, escoge el número entero más cercano.', { filas: [{ tex: 'su peso en la Tierra', r: '80 N' }, { tex: 'su masa en la Luna', r: '8 kg' }, { tex: 'su peso en la Luna', r: '13 N' }], fichas: ['80 N', '8 kg', '13 N', '48 kg', '480 N', '1.3 kg'], pista: 'Usa 10 N por kilogramo en la Tierra y recuerda cuántas veces menor es el jalón en la Luna.' }, '$8 \\times 10 = 80$ N y $80 \\div 6$ es cerca de 13 N; la masa no cambia.')]],
        'Orbitar es caer': [['Paso a paso: ordenar lanzamientos',
          xpMira('dibujo', 'Lo que sale **de lado** desde cierta altura también cae. Su velocidad de salida decide **qué tan lejos** llega.', { dib: manguera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Se sostiene una manguera de lado, siempre a la misma altura.', {}],
            ['Con el agua saliendo a 2 m/s, el chorro toca el piso cerca.', { a: 1 }],
            ['Si sale a 4 m/s, alcanza más distancia antes de tocar el piso.', { b: 1 }],
            ['A 7 m/s llega todavía más lejos.', { c: 1 }],
            ['La gravedad baja los tres chorros; cambia cuánto avanzan de lado.', { d: 1 }],
            ['Para ordenar, pregunta qué salió con más velocidad de lado.', { e: 1 }],
          ], 'A más velocidad de lado, cae más lejos; ninguno deja de caer.'),
          xpHaz('hoja', 'Tres piedras se lanzan de lado desde la misma roca. Pon dónde cae cada una.', { modo: 'margen', rotulos: ['la más cerca', 'en el medio', 'la más lejos'], meta: [2, 0, 1], paras: [['Sale a 12 m/s'], ['Sale a 3 m/s'], ['Sale a 8 m/s']], pista: 'Ordena primero las tres velocidades.' }, 'La de 3 cae más cerca, la de 8 en medio y la de 12 más lejos.')]],
        'Más difícil: con aire, la forma importa': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar un hecho que choca de frente con una frase. Así se descubre que es falsa.', { dib: frase, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Toma la frase y fíjate en su palabra más fuerte.', {}],
              ['Frase: «la gravedad solo actúa sobre lo que va cayendo».', { a: 1 }],
              ['Hecho: un libro quieto sobre la mesa tiene peso.', { b: 1 }],
              ['El peso es gravedad, y el libro no cae: la frase es falsa.', { c: 1 }],
              ['«El libro es de papel» es verdad, pero no toca lo que dice la frase.', { d: 1 }],
              ['Una buena prueba habla del mismo asunto y dice lo contrario.', { e: 1 }],
            ], 'Busca un hecho sobre el mismo asunto que no pueda ser cierto junto con la frase.'),
            xpHaz('hoja', 'Frase falsa: «lo que cae lleva siempre la misma velocidad». Toca el hecho que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['La piedra que soltaron era gris'], ['Una piedra soltada baja cada vez más rápido'], ['La piedra cayó en el patio']], pista: 'Pregunta cuál de los hechos no deja que la frase sea cierta.' }, 'Si baja cada vez más rápido, su velocidad no es siempre la misma.')],
          ['Paso a paso: velocidad final y media',
            xpMira('dibujo', 'Si algo **se suelta** y el aire no cuenta, parte de **0** y gana unos **10 m/s** cada segundo.', { dib: caida, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['Una roca se suelta desde un acantilado y cae durante 6 segundos.', {}],
              ['Cada barra es su velocidad: sube de 10 en 10.', { a: 1 }],
              ['Empieza en 0 y llega a 6 veces 10: 60 m/s.', { b: 1 }, '$6 \\times 10 = 60$'],
              ['Si crece parejo, la velocidad media está justo entre la primera y la última.', { c: 1 }],
              ['Se suman las dos y se divide entre 2: la media es 30 m/s.', { d: 1 }, '$(0 + 60) \\div 2 = 30$'],
              ['Esto no cuenta el aire, que en caídas largas sí frena.', { e: 1 }],
            ], 'Velocidad final: 10 por los segundos. Media, si crece parejo: (inicial + final) ÷ 2.'),
            xpHaz('casillas', 'En un tubo muy alto y sin aire, una moneda se suelta y cae **7 segundos**.', { filas: [{ tex: 'velocidad al soltarla', r: '0 m/s' }, { tex: 'velocidad al final', r: '70 m/s' }, { tex: 'velocidad media', r: '35 m/s' }], fichas: ['0 m/s', '70 m/s', '35 m/s', '7 m/s', '17 m/s', '10 m/s'], pista: 'Piensa cómo empieza, cuánto gana por segundo y qué número queda a mitad de camino.' }, 'Parte de 0, llega a $7 \\times 10 = 70$ y la media es $70 \\div 2 = 35$.')],
          ['Errores sobre la gravedad',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre la gravedad.', { dib: malBien([['en órbita no hay', 'hay, y se orbita'], ['lo pesado gana', 'en vacío, empatan'], ['peso en kilogramos', 'peso en newtons'], ['sale ya con rapidez', 'soltado, parte de 0']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que arriba, en órbita, no hay gravedad. Sin ella no habría órbita.', { f1: 1 }],
              ['Error 2: creer que en el vacío gana lo más pesado. Llegan al tiempo.', { f2: 1 }],
              ['Error 3: escribir el peso en kilogramos. Es una fuerza: newtons.', { f3: 1 }],
              ['Error 4: creer que algo soltado sale ya con velocidad. Empieza en cero.', { f4: 1 }],
              ['Y distingue siempre la caída sin aire de la caída con aire.', {}],
            ], 'Hay gravedad en órbita; sin aire todo cae igual; el peso va en newtons.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una llave soltada, sin contar el aire, va a cerca de 10 m/s al cumplir 1 s'], ['Un satélite ya no siente la gravedad de la Tierra'], ['En un tubo sin aire, una tuerca y un corcho soltados juntos llegan a la par'], ['El peso de un perro es de 12 kg']], pista: 'Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.' }, 'Parte de cero y gana 10 m/s por segundo; sin aire la masa no cambia la caída.')],
        ],
      },
      practica: {
        'Paso a paso: ¿masa o peso?': ['movimiento-bascula-luna'],
        'Orbitar es caer': ['movimiento-cabina-cae'],
        'Paso a paso: ordenar lanzamientos': ['movimiento-canon-orbita'],
        'Más difícil: con aire, la forma importa': ['movimiento-pluma-moneda'],
        'Paso a paso: velocidad final y media': ['movimiento-pozo', 'completa-solucion'],
        'Errores sobre la gravedad': ['caza-error'],
      },
      cierre: 'La gravedad atrae según masa y distancia; sin aire todo cae igual; la masa no cambia, el peso sí; orbitar es caer.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-ondas.js
// Lecciones muy detalladas del mundo «icf-cn-ondas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ondas, Luz y Sonido», para quien no sabe nada de física: cada palabra (cresta, λ, hercio, normal, foco…) se
// dibuja antes de usarse, cada cuenta se resuelve despacio antes del ejercicio que la pide y los errores típicos se ven como
// situaciones. Tres simulaciones propias: el sonido que se ve, el eco que se lanza y la lente que enfoca. Ejemplos propios.
{
  const R = Math.round, PI2 = 2 * Math.PI;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const num = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Aire visto de lado como rayitas: quedan juntas donde está apretado y separadas donde está suelto. `lam`: de un apretón al
  // siguiente (px); `mod` (0 a 0.9): qué tanto se aprieta; `g`: fase en vueltas (la onda avanza al crecer); `hasta`: el frente.
  const aire = (K, x0, x1, y0, y1, lam, mod, g = 0, hasta = x1, cls = 'la') => {
    const a = mod * lam / PI2;
    let h = '';
    for (let x = x0; x <= x1 + 0.01; x += 6.5) {
      const q = x + a * Math.cos(PI2 * ((x - x0) / lam - g)) * Math.max(0, Math.min(1, (hasta - x) / 24));
      h += K.l(Math.max(x0, Math.min(x1, q)), y0, Math.max(x0, Math.min(x1, q)), y1, cls);
    }
    return h;
  };
  const parlante = K => K.r(14, 54, 12, 28, 'fz', 2) + `<g class="xv-vibra">${K.p([[26, 54], [46, 36], [46, 100], [26, 82]], 'fg')}</g>`;
  // Lo que se cree frente a lo que pasa: cada fila es una situación dibujada dos veces. La de la izquierda aparece con
  // v.f1, v.f2…; la de la derecha, con v.g1, v.g2… filas: [dibujo(K, x, y), rótulo, dibujo(K, x, y), rótulo].
  const frente = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([izq, ti, der, td], i) => {
      const y = 24 + i * 66;
      h += K.r(8, y, 158, 60, 'fc d', 8) + K.r(174, y, 158, 60, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], izq(K, 8, y) + K.t(87, y + 53, ti, 's tf'));
      h += K.f(v[`g${i + 1}`], K.r(174, y, 158, 60, 'fo', 8) + der(K, 174, y) + K.t(253, y + 53, td, 's'));
    });
    return h;
  };
  const F0 = { f1: 0, f2: 0, f3: 0, g1: 0, g2: 0, g3: 0 };

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // El sonido que se ve: un parlante aprieta y suelta el aire. En el aire todo sonido va a 340 m/s, así que de un apretón al
  // siguiente hay λ = 340 ÷ f. El volumen cambia cuánto se aprieta el aire (la amplitud), no esa distancia.
  SIM.modelos['ondas-sonido'] = {
    alto: 160, v: { f: 340, A: 2 },
    mandos: { f: { min: 170, max: 680, paso: 170, et: 'Frecuencia del parlante (Hz)' }, A: { min: 1, max: 4, paso: 1, et: 'Volumen (amplitud)' } },
    calc: v => ({ lam: 340 / v.f, tono: v.f < 255 ? 'grave' : v.f < 425 ? 'medio' : v.f < 595 ? 'agudo' : 'muy agudo', vol: ['suave', 'suave', 'medio', 'fuerte', 'muy fuerte'][R(v.A)] }),
    dib(v, K, c) {
      const L = c.lam * 65, a = 60 + L / 4;
      let h = parlante(K) + K.r(56, 32, 268, 72, 'fc', 6) + aire(K, 60, 320, 40, 96, L, 0.2 * v.A);
      h += K.l(a, 114, a + L, 114, 'lm') + K.l(a, 109, a, 119, 'lm') + K.l(a + L, 109, a + L, 119, 'lm');
      h += K.t(14, 20, `${R(v.f)} Hz: ${c.tono}`, 's', 'start') + K.t(326, 20, `volumen: ${c.vol}`, 's', 'end');
      return h + K.t(190, 134, `de un apretón al siguiente: ${num(c.lam)} m`, 's ta') + K.t(190, 154, 'en el aire: 340 m/s', 's tm');
    },
    lee: (v, c) => `$\\lambda = \\dfrac{340}{${v.f}} = ${num(c.lam)}\\ \\text{m}$`,
    dice: (v, c) => `A ${v.f} Hz suena ${c.tono}. El volumen aprieta más el aire, pero no cambia la distancia.`,
  };
  // El eco que se lanza: el sonido va hasta la pared y vuelve. Recorre 2 · d y tarda 2 · d ÷ 340. `p` (0 a 1) es por dónde
  // va el viaje, para la explicación que corre sola.
  SIM.modelos['ondas-eco'] = {
    alto: 170, v: { d: 170, p: 1 },
    mandos: { d: { min: 85, max: 680, paso: 85, et: 'Distancia a la pared (m)' } },
    calc: v => ({ rec: 2 * v.d, t: 2 * v.d / 340 }),
    dib(v, K, c) {
      const xw = 60 + v.d / 680 * 250, ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = VV.suelo(120) + VV.persona(36, 110) + K.r(xw, 34, 12, 86, 'fz', 2);
      h += VV.flecha(54, 66, 54 + (xw - 58) * ida, 66, 'la') + VV.flecha(xw - 4, 88, xw - 4 - (xw - 58) * vue, 88, 'lg');
      if (xw > 150) h += K.f(ida, K.t((54 + xw) / 2, 58, 'ida', 's ta')) + K.f(vue, K.t((54 + xw) / 2, 106, 'vuelta', 's tg'));
      h += K.cota(36, 132, xw, 132, `${R(v.d)} m`);
      return h + K.f(vue, K.t(14, 24, `recorre ${mil(c.rec)} m`, 's', 'start') + VV.num(300, 26, num(c.t), 's', 'ta', 'end'));
    },
    lee: (v, c) => `$2 \\cdot ${v.d} = ${c.rec}\\ \\text{m}$ · $\\dfrac{${c.rec}}{340} = ${num(c.t)}\\ \\text{s}$`,
    dice: (v, c) => `El sonido va y vuelve: recorre ${mil(c.rec)} m y el eco tarda ${num(c.t)} s.`,
  };
  // La lente que enfoca: una lente delgada de vidrio (índice 1.5) con dos caras de radio R tiene el foco a f = R
  // (1/f = (n − 1) · 2/R). La pantalla está a 6 cm: solo se ve nítido cuando el foco cae en ella.
  SIM.modelos['ondas-lente'] = {
    alto: 170, v: { R: 12 },
    mandos: { R: { min: 4, max: 12, paso: 2, et: 'Radio de las caras (cm): menos, más curva' } },
    calc: v => ({ f: v.R, en: Math.abs(v.R - 6) < 0.05 }),
    dib(v, K, c) {
      const Rp = K.n(18 * v.R), F = 100 + 18 * c.f, man = 30 * Math.abs(1 - 6 / c.f);
      let h = K.l(14, 85, 326, 85, 'lm d') + `<path class="xf fa" d="M100 33 A${Rp} ${Rp} 0 0 1 100 137 A${Rp} ${Rp} 0 0 1 100 33 Z"/>`;
      for (const d of [-30, -15, 15, 30]) {
        const ye = 85 + d * (1 - 6 / c.f);
        h += VV.flecha(14, 85 + d, 60, 85 + d, 'lg') + K.l(60, 85 + d, 100, 85 + d, 'lg') + K.l(100, 85 + d, 208, ye, 'lg');
        if (c.f > 6.05) h += K.l(208, ye, F, 85, 'lm d');
      }
      h += K.l(208, 30, 208, 140, 'gr') + K.t(208, 22, 'pantalla a 6 cm', 's tm');
      h += c.en ? VV.punto(208, 85, 'fG') : K.l(208, 85 - man, 208, 85 + man, 'lf gr') + K.c(F, 85, 4, 'fG');
      return h + K.t(14, 160, `foco a ${num(c.f)} cm de la lente`, 's', 'start') + K.t(326, 160, c.en ? 'imagen nítida' : 'imagen borrosa', `s ${c.en ? 'to' : 'tf'}`, 'end');
    },
    lee: (v, c) => `Foco a $${num(c.f)}$ cm de la lente · pantalla a $6$ cm`,
    dice: (v, c) => (c.en ? 'Los rayos se juntan justo en la pantalla: la imagen queda nítida.'
      : c.f > 6 ? 'Lente poco curva: dobla poco la luz y los rayos aún no se juntan al llegar a la pantalla.'
        : 'Lente muy curva: los rayos se cruzan antes de la pantalla y llegan otra vez abiertos.'),
  };

  // =============================================================================== 1 · frecuencia y longitud de onda
  {
    // Una cuerda (vibra atravesada) y un resorte (vibra hacia adelante y atrás).
    const lados = (v, K) => {
      const g = v.g, ym = 52 - 18 * Math.sin(PI2 * (130 / 90 - g)), xr = 170 + 9 * Math.cos(PI2 * (130 / 60 - g));
      let h = K.f(v.a, K.c(24, 52, 8, 'fz') + VV.onda(40, 52, 264, 18, 90, g, 'la gr') + K.l(308, 26, 308, 78, 'gr') + K.c(170, ym, 6, 'fF'));
      h += K.f(v.c, K.ar(196, 66, 196, 34, 'lf') + K.ar(196, 38, 196, 70, 'lf') + K.ar(226, 16, 286, 16, 'lm') + K.t(170, 100, 'transversal: vibra atravesada', 's tf'));
      h += K.f(v.b, K.c(24, 150, 8, 'fz') + aire(K, 40, 300, 132, 168, 60, 0.75, g, 300, 'la') + K.l(308, 124, 308, 176, 'gr') + K.l(xr, 128, xr, 172, 'lf gr'));
      h += K.f(v.d, K.ar(186, 120, 154, 120, 'lf') + K.ar(158, 120, 190, 120, 'lf') + K.ar(226, 120, 286, 120, 'lm'));
      return h + K.f(v.e, K.t(170, 196, 'longitudinal: va y viene al avanzar', 's tf'));
    };
    // Las partes de una onda congelada.
    const partes = (v, K) => {
      const y = x => 96 - 34 * Math.sin(PI2 * (x - 30) / 160);
      let h = K.pl(Array.from({ length: 146 }, (_, i) => [30 + 2 * i, y(30 + 2 * i)]), 'la gr');
      h += K.f(v.a, K.l(30, 96, 320, 96, 'lm d') + K.t(150, 88, 'equilibrio', 's tm'));
      h += K.f(v.b, K.c(70, 62, 5, 'fG') + K.c(230, 62, 5, 'fG') + K.t(230, 50, 'cresta', 's tg') + K.c(150, 130, 5, 'fF') + K.t(150, 152, 'valle', 's tf'));
      h += K.f(v.c, K.l(70, 96, 70, 62, 'lo gr') + K.t(70, 114, 'amplitud', 's to'));
      h += K.f(v.d, K.l(70, 32, 230, 32, 'lg') + K.l(70, 26, 70, 38, 'lg') + K.l(230, 26, 230, 38, 'lg') + K.t(150, 24, 'longitud de onda', 's tg'));
      return h + K.f(v.e, K.t(170, 182, 'longitud de onda: letra λ («lambda»)', 's ta') + K.t(170, 202, 'se mide en metros', 's tm'));
    };
    // Medir una longitud de onda con dos marcas sobre una regla en metros.
    const marca = (v, K) => {
      const X = m => 30 + m * 35, y = m => 70 - 30 * Math.cos(PI2 * (m - 1) / 3);
      let h = K.pl(Array.from({ length: 161 }, (_, i) => [X(i / 20), y(i / 20)]), 'la gr') + K.l(X(0), 134, X(8), 134, 'lm');
      for (let m = 0; m <= 8; m++) h += K.l(X(m), 130, X(m), 138, 'lm') + K.t(X(m), 154, m, 's tm');
      h += K.l(X(1), 30, X(1), 134, 'lg d') + K.l(X(v.d), 30, X(v.d), 134, 'lf d') + K.c(X(1), y(1), 5, 'fG') + K.c(X(v.d), y(v.d), 5, 'fF');
      return h + K.l(X(1), 116, X(v.d), 116, 'lf') + K.t(X(8), 20, `entre las marcas: ${num(v.d - 1)} m`, 's tf', 'end') + K.t(X(0), 20, 'regla en metros', 's tm', 'start');
    };
    // Un corcho sube y baja: contar vibraciones y mirar el reloj.
    const cuenta = (v, K) => {
      const n = v.n, fin = 40 + 32.5 * n;
      let h = K.l(40, 64, 304, 64, 'lm d') + K.l(40, 100, 304, 100, 'lm');
      [0, 1, 2].forEach(s => { h += K.l(40 + 130 * s, 96, 40 + 130 * s, 104, 'lm') + K.t(40 + 130 * s, 120, `${s} s`, 's tm'); });
      h += K.pl(Array.from({ length: Math.max(2, R((fin - 40) / 1.3) + 1) }, (_, i) => { const x = Math.min(fin, 40 + 1.3 * i); return [x, 64 - 22 * Math.sin(PI2 * (x - 40) / 32.5)]; }), 'la gr');
      h += K.c(fin, 64 - 22 * Math.sin(PI2 * (fin - 40) / 32.5), 6, 'fF');
      for (let k = 1; k <= 8; k++) h += K.f(v.a * (n >= k - 0.5 ? 1 : 0), K.t(40 + 32.5 * (k - 0.75), 32, k, 's tg'));
      h += K.f(v.a, K.t(170, 144, '8 vibraciones en 2 s', 's'));
      h += K.f(v.b, K.t(170, 164, 'frecuencia: 8 ÷ 2 = 4 Hz', 'tg'));
      h += K.f(v.e, K.t(170, 184, 'Hz, hercio: vibraciones cada segundo', 's tm'));
      h += K.f(v.c, K.t(170, 206, 'periodo: 1 ÷ 4 = 0.25 s', 'to'));
      return h + K.f(v.d, K.t(170, 226, 'más frecuencia, menos periodo', 's ta'));
    };
    // Ondas en fila: en un segundo salen f ondas de largo λ.
    const fila = (v, K) => {
      const fr = 40 + 88 * v.n;
      let h = `<g class="xv-vibra">${K.c(24, 60, 9, 'ff')}</g>` + K.l(40, 60, 310, 60, 'lm d');
      h += K.pl(Array.from({ length: Math.max(2, R(88 * v.n / 2) + 1) }, (_, i) => { const x = Math.min(fr, 40 + 2 * i); return [x, 60 - 20 * Math.sin(PI2 * (fr - x) / 88)]; }), 'la gr');
      [0, 1, 2].forEach(k => { h += K.f(v.a * (v.n >= k + 0.9 ? 1 : 0), K.cota(40 + 88 * k, 92, 128 + 88 * k, 92, '4 m', 'tg')); });
      h += K.f(v.b, K.t(170, 140, 'en 1 s salen 3 ondas: 3 Hz', 's'));
      h += K.f(v.c, K.t(170, 162, '3 × 4 m = 12 m en un segundo', 'tg'));
      h += K.f(v.d, K.t(170, 186, 'rapidez = λ × f = 12 m/s', 'ta'));
      return h + K.f(v.e, K.t(170, 210, 'longitud: λ = rapidez ÷ frecuencia', 's to'));
    };
    // Un parlante aprieta y suelta el aire.
    const sonido = (v, K) => {
      const fr = 56 + 228 * v.fr, a = 0.7 * 76 / PI2, xm = 170 + a * Math.cos(PI2 * (114 / 76 - v.g)) * Math.max(0, Math.min(1, (fr - 170) / 24));
      let h = parlante(K) + K.r(52, 30, 240, 76, 'fc', 6) + aire(K, 56, 284, 38, 98, 76, 0.7, v.g, fr) + VV.persona(314, 76);
      h += K.f(v.a, K.t(170, 18, 'juntas: apretado · separadas: suelto', 's tm'));
      h += K.f(v.c, K.l(xm, 34, xm, 102, 'lf gr') + K.t(170, 128, 'cada parte del aire solo va y viene', 's tf'));
      h += K.f(v.d, K.t(170, 150, 'avanza unos 340 m en cada segundo', 's ta'));
      return h + K.f(v.e, K.t(170, 172, 'sin aire (vacío): no hay sonido', 's tg'));
    };
    // Tono y volumen, cada uno con su par de tiras de aire.
    const tono = (v, K) => {
      const tira = (x, y, lam, mod, rot, f) => K.r(x - 4, y - 4, 148, 42, 'fc d', 6) + K.f(f, K.r(x - 4, y - 4, 148, 42, 'fc', 6) + aire(K, x, x + 140, y, y + 34, lam, mod) + K.t(x + 70, y + 54, rot, 's'));
      let h = K.t(170, 16, 'el tono es la frecuencia', 's tg') + K.t(170, 104, 'el volumen es la amplitud', 's to');
      h += tira(20, 28, 78, 0.6, 'grave: 110 Hz', v.a) + tira(180, 28, 26, 0.6, 'agudo: 880 Hz', v.b);
      h += tira(20, 116, 39, 0.2, 'suave: poca amplitud', v.c) + tira(180, 116, 39, 0.85, 'fuerte: mucha amplitud', v.d);
      return h + K.f(v.e, K.t(170, 196, 'en el mismo aire, todos: 340 m/s', 's ta')) + K.f(v.h, K.t(170, 216, 'oímos de 20 a 20 000 Hz', 's tm'));
    };
    // Un timbre y un bombillo en un frasco al que se le saca el aire. v.aire va de 100 a 0.
    const medios = (v, K) => {
      const q = v.aire / 100;
      let h = K.l(92, 152, 248, 152, 'gr') + K.r(112, 28, 116, 124, 'fc', 34) + VV.particulas(122, 40, 96, 104, R(26 * q), { r: 3, a: 10 });
      h += K.c(150, 104, 15, 'fg') + K.l(150, 119, 150, 150, 'lm') + `<g class="xv-vibra">${K.c(169, 96, 4, 'fz')}</g>`;
      h += K.c(196, 92, 11, 'fG') + K.r(191, 102, 10, 9, 'fz', 2) + K.l(196, 111, 196, 150, 'lm');
      h += K.f(v.s * q, [16, 28, 40].map(r => K.arc(104, 100, r, 150, 210, 'la')).join(''));
      h += VV.persona(40, 100, q > 0.05 ? 'lo oye' : 'silencio') + K.f(v.l, VV.flecha(232, 94, 274, 98, 'lg')) + VV.persona(300, 100, 've la luz');
      h += K.f(v.c, K.t(170, 18, 'luz, radio, microondas, rayos X', 's tg'));
      h += K.f(v.a, K.t(170, 178, 'mecánica: necesita un medio', 's ta'));
      h += K.f(v.b, K.t(170, 198, 'electromagnética: cruza el vacío', 's tg'));
      return h + K.f(v.d, K.t(170, 218, 'en el vacío: 300 000 km por segundo', 's tm'));
    };
    // El rayo y el trueno.
    const nube = (K, x) => K.c(x - 14, 36, 12, 'fz') + K.c(x + 2, 28, 13, 'fz') + K.c(x + 16, 38, 12, 'fz') + K.pl([[x + 4, 48], [x - 6, 76], [x + 8, 76], [x - 2, 110]], 'lg gr');
    const trueno = (v, K) => {
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, 280);
      h += K.f(v.l, VV.flecha(258, 60, 60, 80, 'lg') + K.t(14, 22, 'la luz llega casi al instante', 's tg', 'start'));
      for (let r = 30; r <= 230 * v.s + 0.01; r += 28) h += K.arc(280, 92, r, 172, 184, 'la');
      h += K.f(v.s, K.t(170, 136, `trueno: ${R(v.t)} s después`, 'ta'));
      h += K.f(v.a, K.t(170, 158, 'cada segundo avanza 340 m', 's'));
      h += K.f(v.b, K.t(170, 180, '340 × 4 = 1 360 m', 'tg'));
      return h + K.f(v.c, K.t(170, 202, 'casi 1.4 km', 's to'));
    };
    const tormenta = (v, K) => {
      const X = m => 40 + m * 280 / 3400, xr = X(2040), rec = 340 * v.t, xf = Math.max(14, xr - rec * 280 / 3400);
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, xr) + VV.flecha(xr - 8, 84, xf, 84, 'la gr');
      h += K.cota(40, 124, xr, 124, '2 040 m') + K.t(326, 141, `340 × ${R(v.t)} = ${mil(rec)} m`, 's ta', 'end');
      return h + K.t(14, 20, rec < 2040 ? 'el trueno aún no llega' : rec > 2040 ? 'ya pasó de largo' : 'llega justo ahora', 's', 'start');
    };
    // Tres ideas equivocadas, cada una frente a lo que pasa.
    const errores = frente([
      [(K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 21.5, y + 14, 5, 'fn d') + VV.flecha(x + 32, y + 10, x + 102, y + 10, 'lf') + K.c(x + 113.5, y + 14, 5, 'fF'), 'el corcho viaja',
        (K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 67.5, y + 14, 5, 'fG') + K.ar(x + 88, y + 30, x + 88, y + 6, 'lo') + K.ar(x + 88, y + 10, x + 88, y + 34, 'lo'), 'sube, baja y se queda'],
      [(K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lf') + VV.onda(x + 20, y + 32, 70, 5, 35, 0, 'lm'), 'el agudo llega antes',
        (K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lo') + VV.onda(x + 20, y + 32, 118, 5, 35, 0, 'lo'), 'llegan a la vez'],
      [(K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + [20, 38, 56, 74, 92].map(r => K.arc(x + 22, y + 22, r, -20, 20, 'lf')).join('') + K.c(x + 136, y + 22, 6, 'fz'), 'se oye en el espacio',
        (K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + VV.flecha(x + 36, y + 22, x + 124, y + 22, 'lg') + K.c(x + 136, y + 22, 6, 'fz'), 'solo llega la luz'],
    ]);

    xpDetalla('icf-cn-ondas-1', {
      luego: {
        'Viaja la energía': [['Paso a paso: atravesada o hacia adelante',
          xpMira('dibujo', 'El medio puede vibrar de **dos maneras** mientras la onda avanza. Compara una **cuerda** con un **resorte**.', { dib: lados, v: { g: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Toda onda avanza, pero las partes del medio pueden moverse de dos maneras.', {}],
            ['En una cuerda, la onda avanza hacia el poste y cada trozo sube y baja.', { a: 1, g: 0.5 }],
            ['El trozo vibra atravesado al avance: es una onda transversal.', { c: 1, g: 1 }],
            ['En un resorte largo, empujas y jalas una punta: viajan zonas apretadas.', { b: 1, g: 1.5 }],
            ['Cada vuelta va y viene en la misma dirección en que avanza la onda.', { d: 1, g: 2 }],
            ['Esa es una onda longitudinal. El sonido es de esta clase.', { e: 1, g: 2.5 }],
          ], 'Transversal: el medio vibra atravesado al avance. Longitudinal: vibra en la misma dirección del avance.'),
          xpHaz('hoja', 'Pon al margen cómo vibra el medio en cada onda.', { modo: 'margen', rotulos: ['transversal', 'longitudinal'], meta: [0, 1, 0, 1], paras: [['La cuerda de una guitarra que tiembla de lado a lado'], ['Un resorte de juguete al que le empujan una punta'], ['«La ola» del estadio: la gente se para y se sienta'], ['El sonido de un tambor que viaja por el aire']], pista: 'Compara hacia dónde se mueve cada parte con la dirección en que avanza la onda.' }, 'De lado frente al avance: transversal. En la misma dirección del avance: longitudinal.')],
        ['Paso a paso: cresta, valle y la letra λ',
          xpMira('dibujo', 'Para medir una onda primero hay que **nombrar sus partes**. Aquí aparece una letra nueva: **λ**.', { dib: partes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
            ['Congela una onda, como en una foto, para ponerle nombre a sus partes.', {}],
            ['La línea del medio es donde estaría la cuerda quieta: el equilibrio.', { a: 1 }],
            ['El punto más alto es la cresta y el más bajo, el valle.', { b: 1 }],
            ['La amplitud va del equilibrio a la cresta. No es de valle a cresta.', { c: 1 }],
            ['La longitud de onda es la distancia entre dos crestas seguidas.', { d: 1 }],
            ['Se escribe con la letra griega lambda, λ, y se mide en metros.', { e: 1 }],
          ], 'Amplitud: del equilibrio a la cresta. Longitud de onda, λ: de una cresta a la siguiente.'),
          xpHaz('dibujo', 'Una marca está en una cresta. Arrastra la **otra marca** hasta que entre las dos haya **una longitud de onda**.', { dib: marca, v: { d: 2.5 }, metas: { d: 4 }, alto: 226,
            manijas: [{ k: 'd', min: 1.5, max: 8, paso: 0.5, et: 'marca de la derecha (m)' }], pista: 'Busca el siguiente punto que esté igual de alto que el primero.' }, 'De la cresta en 1 m a la cresta siguiente, en 4 m: $\\lambda = 3$ m.')]],
        'Medir una onda': [['Paso a paso: contar vibraciones',
          xpMira('dibujo', '**Frecuencia** y **periodo** salen de contar vibraciones y mirar el reloj. Mira un corcho en el agua.', { dib: cuenta, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 236 }, [
            ['Una vibración completa es subir, bajar y volver al punto de partida.', { n: 1 }],
            ['Este corcho hizo 8 vibraciones completas mientras pasaban 2 segundos.', { n: 8, a: 1 }],
            ['La frecuencia reparte: cuántas vibraciones tocan en cada segundo.', { b: 1 }, '$8 \\div 2 = 4$'],
            ['Su unidad es el hercio, Hz: 4 Hz son 4 vibraciones cada segundo.', { e: 1 }],
            ['El periodo es al revés: cuánto tiempo tarda una sola vibración.', { c: 1 }, '$1 \\div 4 = 0.25$'],
            ['Son inversos: si la frecuencia sube, el periodo baja.', { d: 1 }],
          ], 'Frecuencia = vibraciones ÷ segundos, en hercios (Hz). Periodo = 1 ÷ frecuencia, en segundos.'),
          xpHaz('casillas', 'Un colibrí bate las alas **200 veces** en **4 s**.', { filas: [{ tex: 'frecuencia del aleteo', r: '50 Hz' }, { tex: 'periodo: lo que tarda un aleteo', r: '0.02 s' }], fichas: ['50 Hz', '0.02 s', '800 Hz', '0.5 s', '4 Hz'], pista: 'Reparte los aleteos entre los segundos; el periodo es 1 entre ese resultado.' }, '$200 \\div 4 = 50$ Hz y $1 \\div 50 = 0.02$ s.')],
        ['Paso a paso: la cuenta de la rapidez',
          xpMira('dibujo', 'La fórmula **v = λ · f** no se memoriza a ciegas: sale de **poner ondas en fila**.', { dib: fila, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['Cada vez que la mano vibra una vez, sale una onda completa.', { n: 1 }],
            ['Esa onda mide una longitud de onda: aquí λ vale 4 metros.', { a: 1 }],
            ['La mano vibra 3 veces por segundo: en un segundo salen 3 ondas.', { n: 3, b: 1 }],
            ['Puestas en fila, la primera ya va en 12 metros: 3 veces 4.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Recorrió 12 metros en un segundo: su rapidez es 12 m/s.', { d: 1 }, '$v = \\lambda \\cdot f$'],
            ['Al revés: la longitud es la rapidez dividida entre la frecuencia.', { e: 1 }, '$\\lambda = v \\div f$'],
          ], 'En un segundo salen f ondas de largo λ: rapidez = λ × f. Para la longitud, rapidez ÷ frecuencia.'),
          simHaz('onda', 'Esta onda viaja a 8 m/s. Mueve la **frecuencia** hasta que cada onda mida **1 m**.', { v: { f: 2, A: 2 }, mueve: ['f'], hasta: c => c.lam === 1, sol: { f: 8 } }, 'Para que $\\lambda \\cdot f$ dé 8 con $\\lambda = 1$ m, hacen falta 8 ondas por segundo.')]],
        'La rapidez': [['El sonido: aire que se aprieta',
          xpMira('dibujo', 'El **sonido** también es una onda, pero no se ve. Mira qué le hace un parlante al **aire**.', { dib: sonido, v: { fr: 0, g: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
            ['Un parlante vibra: su cono empuja el aire de adelante y luego lo suelta.', { fr: 0.2, g: 0.25 }],
            ['El aire empujado queda apretado y empuja al aire que sigue.', { fr: 0.55, g: 1, a: 1 }],
            ['Así viajan zonas apretadas y zonas sueltas: eso es el sonido.', { fr: 1, g: 2 }],
            ['El aire no viaja hasta tu oído: cada parte solo va y viene.', { g: 2.5, c: 1 }],
            ['En el aire avanza unos 340 metros cada segundo: más de tres canchas de fútbol.', { g: 3, d: 1 }],
            ['Sin aire no hay qué apretar: en el vacío el sonido no viaja.', { g: 3.5, e: 1 }],
          ], 'El sonido: zonas de aire apretado y suelto que viajan a unos 340 m/s. Sin un medio no hay sonido.'),
          simHaz('ondas-sonido', 'Sube la **frecuencia** del parlante hasta que de un apretón al siguiente haya **0.5 m**.', { v: { f: 170, A: 2 }, mueve: ['f'], hasta: c => c.lam === 0.5, sol: { f: 680 },
            predice: { q: 'Si el parlante vibra más veces por segundo, los apretones de aire quedan…', ops: ['más juntos', 'más separados', 'igual'], bien: 0, porque: 'El aire lleva todos los sonidos a 340 m/s: más apretones por segundo van más juntos.' } }, 'En el mismo aire, más frecuencia da menos longitud de onda: $340 \\div 680 = 0.5$ m.')],
        ['Agudo o fuerte: tono y volumen',
          xpMira('dibujo', 'Subir el **volumen** y cantar más **agudo** no son lo mismo. Cada uno cambia una medida distinta de la onda.', { dib: tono, v: { a: 0, b: 0, c: 0, d: 0, e: 0, h: 0 }, alto: 226 }, [
            ['Dos cosas distintas cambian en un sonido: el tono y el volumen.', {}],
            ['Un bajo vibra pocas veces por segundo: suena grave.', { a: 1 }],
            ['Un pito vibra muchas veces por segundo: suena agudo. El tono es la frecuencia.', { b: 1 }],
            ['Si tocas suave, el aire se aprieta poco: la amplitud es pequeña.', { c: 1 }],
            ['Si tocas fuerte, se aprieta mucho. El volumen es la amplitud.', { d: 1 }],
            ['Grave o agudo, suave o fuerte: en el mismo aire todos viajan igual de rápido.', { e: 1 }],
            ['El oído humano capta de unos 20 a 20 000 Hz; más arriba es ultrasonido.', { h: 1 }],
          ], 'Tono (grave o agudo): frecuencia. Volumen (suave o fuerte): amplitud. La rapidez no depende de ellos.'),
          simHaz('ondas-sonido', 'Este pito suena agudo y suave. Déjalo lo **más grave** y lo **más fuerte** que permitan los mandos.', { v: { f: 680, A: 1 }, hasta: (c, v) => v.f === 170 && v.A === 4, sol: { f: 170, A: 4 } }, 'Grave: menos frecuencia. Fuerte: más amplitud. Son dos mandos que no dependen uno del otro.')],
        ['Con medio o sin medio',
          xpMira('dibujo', 'Hay ondas que **necesitan un medio** y ondas que **no**. Un timbre y un bombillo en un frasco lo muestran.', { dib: medios, v: { aire: 100, s: 0, l: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
            ['Dentro de un frasco con aire hay un timbre que suena y un bombillo encendido.', { s: 1, l: 1 }],
            ['El sonido necesita un medio que vibre: aire, agua, una pared. Es una onda mecánica.', { a: 1 }],
            ['Una bomba saca el aire del frasco: poco a poco el timbre deja de oírse.', { aire: 40 }],
            ['Sin aire, adentro queda vacío: el timbre sigue golpeando, pero no se oye.', { aire: 0 }],
            ['El bombillo se sigue viendo: la luz no necesita ningún medio.', { b: 1 }],
            ['La luz es una onda electromagnética, como la radio y los rayos X.', { c: 1 }],
            ['En el vacío, toda la luz va a unos 300 000 km cada segundo, sea del color que sea.', { d: 1 }],
          ], 'Mecánicas (sonido, olas, temblores): necesitan medio. Electromagnéticas (luz, radio): cruzan el vacío.'),
          xpHaz('dibujo', 'Saca el **aire** del frasco hasta que el timbre **ya no se oiga**. Fíjate en qué pasa con la luz.', { dib: medios, v: { aire: 100, s: 1, l: 1, a: 0, b: 0, c: 0, d: 0 }, metas: { aire: 0 }, alto: 226,
            manijas: [{ k: 'aire', min: 0, max: 100, paso: 25, et: 'aire que queda en el frasco (%)' }], pista: 'El sonido necesita algo que vibre entre el timbre y tu oído.' }, 'Sin aire el sonido no pasa, pero la luz del bombillo sigue llegando: no necesita medio.')]],
        'Más difícil: cuando la onda cambia de medio': [['Paso a paso: del trueno a la distancia',
          xpMira('dibujo', 'Se ve el **rayo** y un rato después suena el **trueno**. Con ese tiempo se saca **a qué distancia** cayó.', { dib: trueno, v: { l: 0, s: 0, t: 0, a: 0, b: 0, c: 0 }, alto: 212 }, [
            ['En una tormenta, el rayo produce luz y sonido en el mismo instante.', {}],
            ['La luz viaja tan rápido que te llega casi de inmediato: ves el destello.', { l: 1 }],
            ['El sonido va mucho más lento: el trueno viene en camino mientras cuentas.', { s: 0.5, t: 2 }],
            ['Llega a los 4 segundos. Cada segundo, el sonido avanzó 340 metros.', { s: 1, t: 4, a: 1 }],
            ['Multiplica la rapidez por el tiempo: 340 por 4 son 1 360 metros.', { b: 1 }, '$340 \\times 4 = 1\\,360$'],
            ['Mil metros hacen un kilómetro: el rayo cayó a casi 1.4 km.', { c: 1 }, '$1\\,360 \\div 1\\,000 = 1.36$'],
          ], 'Distancia del rayo = 340 m/s × los segundos que tarda el trueno. Entre 1 000 para pasar a km.'),
          xpHaz('dibujo', 'Otro rayo cayó a **2 040 m**. Pon cuántos **segundos** tarda en llegarte su trueno.', { dib: tormenta, v: { t: 2 }, metas: { t: 6 }, alto: 200,
            manijas: [{ k: 't', min: 1, max: 10, paso: 1, et: 'segundos entre el rayo y el trueno' }], pista: 'Busca cuántas veces caben 340 m en esa distancia.' }, '$2\\,040 \\div 340 = 6$ s.')],
        ['Errores sobre las ondas',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes, cada una frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una creencia y, al lado, lo que ocurre en realidad.', {}],
            ['Se cree que la ola arrastra al corcho hasta la orilla, como una banda que lo lleva.', { f1: 1 }],
            ['En realidad el corcho sube, baja y se queda. Lo que viaja es la energía.', { g1: 1 }],
            ['Se cree que un sonido agudo viaja más rápido que uno grave.', { f2: 1 }],
            ['En el mismo aire todos van a 340 m/s: la rapidez la pone el medio.', { g2: 1 }],
            ['En las películas, las naves explotan con estruendo en el espacio.', { f3: 1 }],
            ['En el vacío no hay medio que vibre: se vería la luz, pero no se oiría nada.', { g3: 1 }],
          ], 'Viaja la energía, no la materia; la rapidez la pone el medio; sin medio no hay sonido, pero sí luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En una cuerda, la cinta amarrada en la mitad viaja hasta el poste con la onda'], ['Un trueno grave y un pito agudo recorren 340 m de aire en el mismo tiempo'], ['Si gritas más fuerte, tu voz llega antes al otro lado de la cancha'], ['Un astronauta ve la explosión de un cohete lejano, pero no la oye']], pista: 'Revisa en cada una qué es lo que viaja y quién decide la rapidez.' }, 'La rapidez la pone el aire, no el tono ni el volumen; y sin medio no hay sonido, pero sí luz.')]],
      },
      practica: {
        'Medir una onda': ['ondas-mide-cuerda'],
        'Paso a paso: contar vibraciones': ['ondas-destello-corcho'],
        'Paso a paso: la cuenta de la rapidez': ['ondas-cresta-orilla'],
        'Agudo o fuerte: tono y volumen': ['ondas-pito-pantalla'],
        'Más difícil: cuando la onda cambia de medio': ['ondas-dos-cuerdas'],
        'Paso a paso: del trueno a la distancia': ['completa-solucion'],
        'Errores sobre las ondas': ['caza-error'],
      },
      cierre: 'Una onda lleva energía, no materia. El medio pone la rapidez, $v = \\lambda f$; el tono es frecuencia y el volumen, amplitud.',
    });
  }

  // ====================================================================================== 2 · reflexión y refracción
  {
    // El rayo y el ángulo con la mesa. Con v.q se marca lo que falta para la perpendicular; con v.m no se rotula el rayo.
    const rayos = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 180 - v.g);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'mesa', 's tm', 'end');
      h += K.f(v.p, K.l(170, 150, 170, 30, 'lm d') + K.t(178, 24, 'perpendicular: 90°', 's tm', 'start'));
      h += K.f(v.q, K.ang(O, P, [170, 30], 60, '?', 'fa', 'ta'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 38, `${R(v.g)}°`, 'fg', 'tg'));
      h += K.f(v.r, VV.flecha(P[0], P[1], 170, 150, 'la gr') + (v.m ? '' : K.c(P[0], P[1], 7, 'fG') + K.t(P[0] - 12, P[1] - 12, 'rayo', 's', 'end')));
      return h + K.f(v.e, K.t(170, 190, 'de la mesa a la perpendicular: 90°', 's ta'));
    };
    // Tres destinos de la luz: pasar, rebotar o quedarse.
    const destinos = (v, K) => {
      const llega = cx => VV.flecha(cx - 34, 40, cx - 3, 93, 'la gr');
      let h = K.f(v.d, K.t(170, 20, 'absorber: quedarse con la energía', 's tf'));
      h += K.f(v.a, llega(60) + K.r(20, 96, 80, 10, 'fa', 2) + VV.flecha(63, 109, 86, 150, 'la gr') + VV.flecha(63, 93, 94, 40, v.a > 1.5 ? 'lg gr' : 'lm') + K.t(60, 172, 'vidrio', '') + K.t(60, 190, 'casi toda pasa', 's tm'));
      h += K.f(v.b, llega(170) + K.r(130, 96, 80, 10, 'fz', 2) + VV.flecha(173, 93, 204, 40, 'la gr') + K.t(170, 172, 'espejo', '') + K.t(170, 190, 'casi toda rebota', 's tm'));
      h += K.f(v.c, llega(280) + K.c(280, 101, 17, 'ff sn') + K.r(240, 96, 80, 10, 'fk', 2) + K.t(280, 172, 'tela negra', '') + K.t(280, 190, 'se absorbe', 's tm'));
      return h + K.f(v.e, K.t(170, 212, 'casi siempre: un poco de cada una', 's ta'));
    };
    // Del ángulo con el espejo al ángulo con la normal.
    const normal = (v, K) => {
      const O = [170, 150], e = v.e, P = K.at(170, 150, 105, 180 - e), Q = K.at(170, 150, 105, e), N = [170, 36];
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end');
      h += K.f(v.n, K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 40, `${R(e)}°`, 'fg', 'tg'));
      h += K.f(v.b, K.ang(O, P, N, 56, `${R(90 - e)}°`, 'fa', 'ta'));
      h += K.f(v.s, K.ang(O, Q, N, 56, `${R(90 - e)}°`, 'fo', 'to') + VV.flecha(170, 150, Q[0], Q[1], 'lo gr'));
      h += VV.flecha(P[0], P[1], 170, 150, 'la gr');
      return h + K.f(v.t, K.t(170, 190, 'con el espejo + con la normal = 90°', 's ta'));
    };
    // Un brazo que se abre desde la normal hasta quedar encima del rayo.
    const brazo = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 160), B = K.at(170, 150, 96, 90 + v.n);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end') + K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm');
      h += K.ang(O, P, [30, 150], 62, '20°', 'fg', 'tg') + K.sec(170, 150, 40, 90, 90 + v.n, 'fa') + K.l(170, 150, B[0], B[1], 'lf');
      return h + VV.flecha(P[0], P[1], 170, 150, 'la gr') + K.t(326, 96, `desde la normal: ${R(v.n)}°`, 's ta', 'end');
    };
    // Ruedas que pasan del pavimento a la arena: la que entra primero se frena y el eje gira.
    const frena = (v, K) => {
      const g1 = 45 * Math.PI / 180, g2 = 28 * Math.PI / 180, s = v.s;
      const A = [150 - 100 * Math.sin(g1), 100 - 100 * Math.cos(g1)], B = [150 + 100 * Math.sin(g2), 100 + 100 * Math.cos(g2)];
      const C = s <= 1 ? [K.lerp(A[0], 150, s), K.lerp(A[1], 100, s)] : [K.lerp(150, B[0], s - 1), K.lerp(100, B[1], s - 1)];
      const th = g1 + (g2 - g1) * Math.max(0, Math.min(1, (s - 0.85) / 0.3)), ex = 17 * Math.cos(th), ey = -17 * Math.sin(th);
      let h = K.r(14, 100, 312, 100, 'fa sn', 0) + K.l(14, 100, 326, 100) + K.t(326, 22, 'pavimento: rápido', 's tm', 'end') + K.t(326, 192, 'arena: lento', 's tm', 'end');
      h += K.f(v.n, K.l(150, 16, 150, 196, 'lm d') + K.t(156, 44, 'normal', 's tm', 'start'));
      h += K.f(v.r, K.pl([A, [150, 100], B], 'lg gr'));
      h += K.f(s > 0.01 ? 1 : 0, K.l(C[0] - ex, C[1] - ey, C[0] + ex, C[1] + ey, 'gr') + K.c(C[0] - ex, C[1] - ey, 6, 'fz') + K.c(C[0] + ex, C[1] + ey, 6, 'fz'));
      h += K.f(v.a, K.t(326, 90, 'aire: 300 000 km/s', 's ta', 'end') + K.t(326, 118, 'agua: 225 000 km/s', 's ta', 'end'));
      return h + K.f(v.e, K.t(14, 192, 'de frente: no se quiebra', 's tg', 'start'));
    };
    // La moneda en la taza. La línea de mirada roza el borde (50° con la vertical) y, con agua hasta h, se quiebra en la
    // superficie (ley de Snell con 1.33): xb es el punto del fondo que el ojo alcanza a ver. La moneda va de 128 a 148.
    const T50 = Math.tan(50 * Math.PI / 180), TW = Math.tan(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33));
    const xb = h => 230 - (100 - h) * T50 - h * TW;
    const moneda = (v, K) => {
      const a = v.h, ys = 170 - a, xs = 230 - (100 - a) * T50, b = xb(a);
      let h = K.r(110, ys, 120, a, 'fa sn', 0) + K.pl([[110, 62], [110, 170], [230, 170], [230, 70]], 'gr') + K.r(128, 164, 20, 6, 'fG', 2);
      h += K.c(288, 22, 7, 'fz') + K.c(285.5, 24, 2.5, 'fk') + K.t(326, 46, 'ojo', 's tm', 'end');
      h += K.f(v.r, K.pl([[283, 26], [230, 70], [xs, ys], [b, 170]], 'la'));
      h += K.f(v.b, K.l(140, 164, 230, 78, 'lf') + K.t(14, 22, 'recta: choca con la pared', 's tf', 'start'));
      h += K.f(v.n, K.l(xs, ys - 28, xs, ys + 34, 'lm d') + K.t(xs - 6, ys - 18, 'normal', 's tm', 'end'));
      h += K.f(v.g, K.l(xs, ys, 138, ys + (xs - 138) / T50, 'lm d') + K.r(128, ys + (xs - 138) / T50 - 3, 20, 6, 'fn d', 2));
      h += K.f(v.m, K.t(100, 150, 'se ve aquí', 's tg', 'end') + K.t(100, 174, 'está aquí', 's tm', 'end'));
      h += K.f(v.k, K.t(14, 22, b >= 148 ? 'ya la ve entera' : b >= 128 ? 'ya ve un pedazo' : 'el borde la tapa', 's', 'start'));
      return h + K.f(v.e, K.t(170, 200, 'parece menos honda de lo que es', 's ta'));
    };
    // Un prisma separa la luz blanca.
    const prisma = (v, K) => {
      let h = K.p([[150, 40], [100, 140], [200, 140]], 'fc') + K.f(v.w, K.l(20, 112, 125, 90, 'gr'));
      h += K.f(v.p, K.l(125, 90, 175, 90, 'lm'));
      [['lf', 96, 'rojo', 'tf'], ['lo', 116, 'verde', 'to'], ['la', 136, 'azul', 'ta']].forEach(([l, y, s, t]) => { h += K.f(v.c, K.l(175, 90, 288, K.lerp(104, y, Math.min(1, v.c)), `${l} gr`) + K.t(294, y + 4, s, `s ${t}`, 'start')); });
      h += K.f(v.o, K.t(170, 22, 'rojo: se dobla menos · azul: más', 's tm'));
      h += K.f(v.a, K.t(170, 180, 'cada color se dobla distinto', 's ta'));
      h += K.f(v.b, K.c(52, 158, 9, 'fa') + K.t(170, 200, 'una gota de lluvia: prisma diminuto', 's tg'));
      return h + K.f(v.g, K.arc(52, 168, 40, 20, 160, 'lf') + K.arc(52, 168, 34, 20, 160, 'lo') + K.arc(52, 168, 28, 20, 160, 'la'));
    };
    // Un barco mide el fondo con un eco.
    const sonar = (v, K) => {
      const ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = K.r(14, 44, 312, 110, 'fa sn', 0) + K.p([[56, 30], [132, 30], [120, 44], [66, 44]], 'fz') + K.l(94, 30, 94, 12, 'lm') + K.pl(Array.from({ length: 40 }, (_, i) => [14 + i * 8, 154 + (i % 2) * 5]), 'lm');
      h += VV.flecha(84, 48, 84, 48 + 100 * ida, 'la') + VV.flecha(104, 148, 104, 148 - 100 * vue, 'lg');
      h += K.f(v.a, K.t(232, 72, 'recorrido: 1 500 × 1.2', 's')) + K.f(v.b, K.t(232, 92, '= 1 800 m, ida y vuelta', 's tg'));
      h += K.f(v.c, K.t(232, 116, 'profundidad: 1 800 ÷ 2', 's')) + K.f(v.d, K.t(232, 138, '= 900 m', 'to'));
      h += K.f(v.e, K.t(170, 182, 'en el agua: 1 500 m/s, no 340', 's ta'));
      return h + K.f(v.f, K.t(170, 204, 'así trabajan el sonar y la ecografía', 's tm'));
    };
    // Tres errores, cada uno frente a lo que pasa.
    const espejito = (K, x, y, g, cls) => K.l(x + 20, y + 40, x + 138, y + 40, 'gr') + K.l(x + 79, y + 40, x + 79, y + 4, 'lm d') + K.l(...K.at(x + 79, y + 40, 36, 150), x + 79, y + 40, 'la') + K.ar(x + 79, y + 40, ...K.at(x + 79, y + 40, 36, g), cls);
    const pared = (K, x, y) => K.c(x + 18, y + 24, 6, 'fz') + K.r(x + 134, y + 6, 8, 36, 'fz', 2);
    const vaso = (K, x, y) => K.r(x + 56, y + 20, 46, 22, 'fa sn', 0) + K.pl([[x + 56, y + 6], [x + 56, y + 42], [x + 102, y + 42], [x + 102, y + 6]], '');
    const errores = frente([
      [(K, x, y) => espejito(K, x, y, 60, 'lf'), '«sale a 30°»', (K, x, y) => espejito(K, x, y, 30, 'lo'), 'sale a 60° de la normal'],
      [(K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 24, x + 130, y + 24, 'lf'), '340 × 4 = 1 360 m',
        (K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 16, x + 130, y + 16, 'lo') + VV.flecha(x + 130, y + 32, x + 28, y + 32, 'lo'), 'la mitad: 680 m'],
      [(K, x, y) => vaso(K, x, y) + K.pl([[x + 98, y + 2], [x + 86, y + 20], [x + 64, y + 40]], 'lf gr'), 'el pitillo se dobla',
        (K, x, y) => vaso(K, x, y) + K.l(x + 92, y + 2, x + 66, y + 40, 'lo gr') + K.pl([[x + 68, y + 38], [x + 96, y + 20], [x + 140, y + 8]], 'lg') + K.c(x + 146, y + 7, 4, 'fz'), 'se dobla la luz'],
    ]);

    xpDetalla('icf-cn-ondas-2', {
      antes: [
        ['Desde cero: rayos y ángulos',
          xpMira('dibujo', 'Para seguir a la luz hacen falta dos ideas de dibujo: el **rayo** y el **ángulo**, que se mide en **grados**.', { dib: rayos, v: { g: 30, r: 0, a: 0, p: 0, e: 0, q: 0, m: 0 }, alto: 200 }, [
            ['En la lección pasada viste que la luz es una onda que cruza hasta el vacío.', {}],
            ['Su camino se dibuja con una línea recta con flecha, llamada rayo.', { r: 1 }],
            ['Un ángulo mide la abertura entre dos líneas. Se cuenta en grados.', { a: 1 }],
            ['Si el rayo se levanta, el ángulo con la mesa crece: de 30° a 60°.', { g: 60 }],
            ['A 90° el rayo cae derecho, como la esquina de una hoja: es perpendicular.', { g: 90, p: 1 }],
            ['De la mesa a la perpendicular siempre hay 90°: recuérdalo para lo que viene.', { e: 1 }],
          ], 'Rayo: el camino recto de la luz. Ángulo: abertura en grados. Perpendicular: forma 90°.'),
          xpHaz('dibujo', 'Arrastra la punta del **rayo** hasta que le falten **20°** para quedar perpendicular a la mesa.', { dib: (v, K) => rayos({ g: v.g, r: 1, a: 1, p: 1, e: 0, q: 1, m: 1 }, K), v: { g: 30 }, metas: { g: 70 }, alto: 200,
            manijas: [{ k: 'g', min: 10, max: 90, paso: 10, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 112, 180 - v.g), de: (x, y) => Math.atan2(150 - y, 170 - x) * 180 / Math.PI }], pista: 'Perpendicular es 90°. Réstale lo que le falta.' }, '$90 - 20 = 70°$ con la mesa.')],
      ],
      luego: {
        'Desde cero: la luz cambia de camino': [['Tres destinos: rebotar, pasar o quedarse',
          xpMira('dibujo', 'Antes de los ángulos: al llegar a un material, una onda puede **rebotar**, **pasar** o ser **absorbida**.', { dib: destinos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Cuando la luz, o el sonido, llega a una superficie puede tener tres destinos.', {}],
            ['En un vidrio limpio casi toda pasa al otro lado; una parte pequeña rebota.', { a: 1 }],
            ['Por eso de noche te ves en la ventana: es esa parte pequeña que rebota.', { a: 2 }],
            ['En un espejo casi toda rebota: eso es reflejar.', { b: 1 }],
            ['Una tela negra se queda con casi toda la luz: la absorbe y se calienta.', { c: 1 }],
            ['Absorber es quedarse con la energía de la onda. Las cortinas absorben el sonido.', { d: 1 }],
            ['Casi siempre pasan las tres cosas a la vez, en distinta cantidad.', { e: 1 }],
          ], 'Reflejar: rebota. Transmitir: pasa. Absorber: se queda y calienta. Suelen ocurrir las tres a la vez.'),
          xpHaz('hoja', 'Pon al margen a dónde va a parar **casi toda** la onda en cada caso.', { modo: 'margen', rotulos: ['rebota', 'pasa', 'se absorbe'], meta: [0, 2, 1, 2], paras: [['Te miras en una cuchara brillante'], ['Una camiseta oscura se calienta mucho al sol'], ['Ves la calle a través de la ventana del bus'], ['En un cuarto con alfombra y cojines casi no retumba la voz']], pista: 'Pregunta si la onda vuelve, sigue al otro lado o se queda en el material.' }, 'Cuchara: rebota. Ventana: pasa. Camiseta y alfombra: absorben.')],
        ['Paso a paso: del espejo a la normal',
          xpMira('dibujo', 'En los problemas, el ángulo a veces se da **con el espejo** y a veces **con la normal**. Aprende a pasar de uno a otro.', { dib: normal, v: { e: 40, a: 0, n: 0, b: 0, s: 0, t: 0 }, alto: 200 }, [
            ['Un rayo llega a un espejo. Hay dos maneras de medir qué tan inclinado viene.', {}],
            ['Una es el ángulo con el espejo: aquí, 40°.', { a: 1 }],
            ['La normal es una línea imaginaria perpendicular al espejo: forma 90° con él.', { n: 1 }],
            ['El otro ángulo va del rayo a la normal. Entre los dos completan esos 90°.', { b: 1 }, '$90 - 40 = 50$'],
            ['La ley de la reflexión usa siempre el de la normal: sale a 50° de ella.', { s: 1 }],
            ['Si te dan el ángulo con el espejo, primero réstalo de 90°.', { t: 1 }],
            ['Más acostado sobre el espejo: menos con el espejo y más con la normal.', { e: 30 }],
          ], 'Ángulo con la normal = 90° − ángulo con el espejo. La reflexión se mide desde la normal.'),
          xpHaz('dibujo', 'El rayo forma **20° con el espejo**. Abre el **brazo** desde la normal hasta dejarlo encima del rayo.', { dib: brazo, v: { n: 25 }, metas: { n: 70 }, alto: 200,
            manijas: [{ k: 'n', min: 0, max: 90, paso: 5, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 96, 90 + v.n), de: (x, y) => Math.atan2(170 - x, 150 - y) * 180 / Math.PI }], pista: 'Entre el espejo y la normal hay 90°: quítale lo que ya ocupa el rayo.' }, '$90 - 20 = 70°$ con la normal.')]],
        'El eco': [['Paso a paso: lanzar un eco',
          simMira('ondas-eco', 'Ahora **lanza tú el eco**. El sonido hace dos viajes: uno de **ida** y otro de **vuelta**.', { d: 425, p: 0 }, [
            ['Lanzas un grito frente a un cerro que está a 425 metros.', {}],
            ['El sonido viaja hasta el cerro: es la ida, 425 metros.', { p: 0.5 }],
            ['Rebota y regresa: es la vuelta, otros 425. Lo que oyes es el eco.', { p: 1 }],
            ['En total recorrió 850 metros. A 340 m/s tarda 2.5 segundos.', {}, '$850 \\div 340 = 2.5$'],
            ['Si el cerro estuviera más cerca, el eco volvería más pronto.', { d: 170 }],
            ['Al revés: con el tiempo sacas el recorrido, y la distancia es la mitad.', { d: 425 }],
          ], 'Tiempo del eco = (2 × distancia) ÷ rapidez. Distancia = (rapidez × tiempo) ÷ 2.'),
          simHaz('ondas-eco', 'Mueve la **pared** hasta que el eco tarde **3.5 s** en volver.', { v: { d: 170 }, mueve: ['d'], hasta: c => Math.abs(c.t - 3.5) < 1e-9, sol: { d: 595 },
            predice: { q: 'Si alejas la pared al doble de distancia, el eco tarda…', ops: ['lo mismo', 'el doble', 'la mitad'], bien: 1, porque: 'Doble distancia es doble ida y doble vuelta: el sonido recorre el doble.' } }, '$340 \\cdot 3.5 = 1\\,190$ m de ida y vuelta: la pared está a 595 m.')],
        ['Paso a paso: por qué se quiebra el pitillo',
          xpMira('dibujo', 'El pitillo se ve quebrado porque la luz **cambia de rapidez** al cambiar de material. Mira por qué eso la hace **girar**.', { dib: frena, v: { s: 0, r: 0, n: 0, a: 0, e: 0 }, alto: 204 }, [
            ['La luz cambia de rapidez según el material: en el agua va más lento que en el aire.', {}],
            ['Imagina dos ruedas unidas por un eje que pasan del pavimento a la arena.', { s: 0.8 }],
            ['Entran inclinadas: una rueda toca la arena primero y se frena antes que la otra.', { s: 1 }],
            ['Mientras la otra sigue rápido, el eje gira. Ya adentro, avanza en otra dirección.', { s: 1.6 }],
            ['Con la luz pasa igual: al frenarse, su camino se quiebra hacia la normal.', { r: 1, n: 1 }],
            ['En el aire va a unos 300 000 km/s; en el agua, a 225 000; en el vidrio, a 200 000.', { a: 1 }],
            ['Si entran de frente, las dos ruedas frenan a la vez: no hay giro.', { e: 1 }],
          ], 'Al entrar inclinada a un medio más lento, la luz gira hacia la normal; de frente, no se desvía.'),
          simHaz('rayo', 'Abajo hay vidrio. Mueve el **ángulo de llegada** hasta que el rayo de adentro quede a **13°** de la normal.', { v: { i: 60, n: 1.5 }, mueve: ['i'], hasta: c => Math.round(c.refr) === 13, sol: { i: 20 } }, 'Menos inclinado llega, menos inclinado entra; y en el vidrio siempre queda más cerca de la normal.')]],
        Doblarse: [['La moneda que aparece',
          xpMira('dibujo', 'La refracción **engaña al ojo**: una moneda escondida aparece cuando se echa agua. Sigue el camino de la luz.', { dib: moneda, v: { h: 0, r: 0, b: 0, n: 0, g: 0, m: 0, k: 0, e: 0 }, alto: 212 }, [
            ['Una moneda en el fondo de una taza. Desde donde miras, el borde la tapa.', { r: 1 }],
            ['La luz de la moneda viaja recta y choca contra la pared: no llega al ojo.', { b: 1 }],
            ['Alguien echa agua. Al salir del agua al aire, la luz va más rápido y se quiebra.', { h: 80, b: 0 }],
            ['Ese quiebre la aleja de la normal y la hace pasar por encima del borde.', { n: 1 }],
            ['El ojo supone que la luz vino en línea recta, y ve la moneda más arriba.', { g: 1, m: 1 }],
            ['Por eso una piscina parece menos honda y un pitillo parece partido.', { e: 1 }],
          ], 'Al salir del agua la luz se aleja de la normal; el ojo la cree recta y ve los objetos más arriba.'),
          xpHaz('dibujo', 'Echa **agua** en la taza hasta que el ojo alcance a ver la moneda **entera**.', { dib: moneda, v: { h: 0, r: 1, b: 0, n: 0, g: 0, m: 0, k: 1, e: 0 }, cumple: v => xb(v.h) >= 148, sol: { h: 80 }, alto: 236,
            manijas: [{ k: 'h', min: 0, max: 100, paso: 10, et: 'agua en la taza (%)' }], pista: 'Con más agua, la luz se quiebra más arriba y alcanza a pasar sobre el borde.' }, 'Con agua suficiente, la luz de la moneda se quiebra en la superficie y libra el borde.')],
        ['Lentes: la lupa y las gafas',
          simMira('ondas-lente', 'Una **lente** usa la refracción a propósito. Así funcionan la **lupa**, las **gafas** y tu propio ojo.', { R: 12 }, [
            ['Una lente es un vidrio de caras curvas. La luz se refracta al entrar y al salir.', {}],
            ['Si es más gruesa en el centro, dobla los rayos hacia adentro y los junta.', { R: 8 }],
            ['El punto donde se juntan se llama foco. Con una lupa al sol, ahí se quema el papel.', { R: 6 }],
            ['Más curva la lente, más dobla la luz: el foco queda más cerca.', { R: 4 }],
            ['Tu ojo tiene una lente propia; la pantalla del fondo es la retina.', { R: 6 }],
            ['Si tu ojo enfoca antes o después de la retina, ves borroso.', { R: 10 }],
            ['Las gafas son otra lente que corrige el camino para que el foco caiga en la retina.', { R: 6 }],
          ], 'Una lente curva refracta los rayos y los junta en el foco; más curva, foco más cerca. Las gafas lo ajustan.'),
          simHaz('ondas-lente', 'Cambia la **curvatura** de la lente hasta que los rayos se junten justo en la **pantalla**.', { v: { R: 12 }, hasta: c => c.en, sol: { R: 6 },
            predice: { q: 'Para acercar el foco a la lente, sus caras deben ser…', ops: ['más planas', 'más curvas', 'más anchas'], bien: 1, porque: 'Una cara más curva desvía más cada rayo, y se cruzan más cerca de la lente.' } }, 'Con caras de 6 cm de radio, esta lente de vidrio tiene el foco a 6 cm: justo en la pantalla.')],
        ['El prisma y el arcoíris',
          xpMira('dibujo', 'Un **prisma** de vidrio separa la luz blanca en colores. La misma idea explica el **arcoíris**.', { dib: prisma, v: { w: 0, p: 0, c: 0, o: 0, a: 0, b: 0, g: 0 }, alto: 212 }, [
            ['La luz blanca del Sol parece de un solo color, pero es una mezcla de todos.', { w: 1 }],
            ['Al entrar a un prisma de vidrio se refracta, como ya viste.', { p: 1 }],
            ['Cada color se frena un poco distinto en el vidrio, y por eso se dobla distinto.', { c: 1, a: 1 }],
            ['El rojo es el que menos se desvía; el azul y el violeta, los que más.', { o: 1 }],
            ['Una gota de lluvia hace lo mismo: refracta la luz y separa sus colores.', { b: 1 }],
            ['Millones de gotas, con el Sol a tu espalda, dibujan el arcoíris.', { g: 1 }],
          ], 'La luz blanca mezcla todos los colores; cada uno se refracta distinto, y un prisma o una gota los separa.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La luz blanca está hecha de muchos colores mezclados'], ['El prisma pinta la luz: le añade colores que no tenía'], ['El arcoíris aparece porque las gotas refractan la luz del Sol y separan sus colores'], ['Todos los colores se desvían exactamente lo mismo al cruzar un vidrio inclinado']], pista: 'Pregunta de dónde salen los colores y por qué quedan en lugares distintos.' }, 'Los colores ya venían en la luz blanca; el vidrio y las gotas solo los separan.')]],
        'Más difícil: la luz atrapada': [['Paso a paso: el eco bajo el agua',
          xpMira('dibujo', 'El eco también sirve **bajo el agua**. La cuenta es la misma, pero cambia la **rapidez** del sonido.', { dib: sonar, v: { p: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 214 }, [
            ['Un barco quiere saber qué tan hondo está el fondo. Envía un sonido hacia abajo.', { p: 0.5 }],
            ['El sonido rebota en el fondo y vuelve al barco 1.2 segundos después.', { p: 1 }],
            ['Ojo con el medio: en el agua el sonido va a 1 500 m/s, no a 340.', { e: 1 }],
            ['Paso 1: rapidez por tiempo da todo lo que recorrió: 1 800 metros.', { a: 1, b: 1 }, '$1\\,500 \\times 1.2 = 1\\,800$'],
            ['Paso 2: eso fue ida y vuelta. El fondo está a la mitad: 900 metros.', { c: 1, d: 1 }, '$1\\,800 \\div 2 = 900$'],
            ['Con ecos de ultrasonido trabajan el sonar, los murciélagos y la ecografía.', { f: 1 }],
          ], 'Recorrido = rapidez del medio × tiempo; como fue ida y vuelta, la distancia es la mitad.'),
          xpHaz('casillas', 'Un pesquero recibe el eco de un banco de peces **0.8 s** después. En el agua el sonido va a **1 500 m/s**.', { filas: [{ tex: 'recorrido total del sonido', r: '1 200 m' }, { tex: 'distancia a los peces', r: '600 m' }], fichas: ['1 200 m', '600 m', '272 m', '2 400 m', '1 875 m'], pista: 'Multiplica la rapidez del agua por el tiempo y recuerda que el sonido hizo dos viajes.' }, '$1\\,500 \\cdot 0.8 = 1\\,200$ m en total; la mitad, 600 m.')],
        ['Errores sobre la luz y el eco',
          xpMira('dibujo', 'Antes del final, **tres errores** típicos de este tema, cada uno frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una respuesta equivocada y, al lado, la situación bien resuelta.', {}],
            ['Te dan 30° con el espejo y respondes que sale a 30°. Falta pasar a la normal.', { f1: 1 }],
            ['Con la normal son 60°, y el rayo sale a 60° de ella, al otro lado.', { g1: 1 }, '$90 - 30 = 60$'],
            ['El eco vuelve en 4 s y se toma todo el recorrido como distancia.', { f2: 1 }],
            ['Esos 1 360 m son ida y vuelta: la pared está a la mitad, 680 m.', { g2: 1 }, '$1\\,360 \\div 2 = 680$'],
            ['Se dice que el agua dobla el pitillo. El pitillo sigue recto: se dobla la luz.', { f3: 1, g3: 1 }],
            ['Revisa siempre: ¿desde dónde se mide?, ¿fue ida y vuelta?, ¿qué es lo que cambia?', {}],
          ], 'Mide desde la normal, parte en dos el recorrido del eco y recuerda que lo que se dobla es la luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un rayo que llega a 10° del espejo sale a 80° de la normal'], ['Si el eco tarda 6 s en el aire, la pared está a 2 040 m'], ['Una cuchara metida en un vaso con agua parece partida, pero sigue entera'], ['La luz entra al agua y se aleja de la normal porque allí va más rápido']], pista: 'En cada una revisa desde dónde se mide, si el sonido fue y volvió y qué le pasa a la luz.' }, 'A 10° del espejo son 80° de la normal, y la cuchara solo se ve partida por la refracción.')]],
      },
      practica: {
        Rebotar: ['ondas-laser-espejo'],
        'Paso a paso: lanzar un eco': ['ondas-eco-canon'],
        Doblarse: ['ondas-tres-rayos'],
        'La moneda que aparece': ['ondas-arpon-pez'],
        'El prisma y el arcoíris': ['ondas-prisma-pantalla'],
        'Paso a paso: el eco bajo el agua': ['completa-solucion'],
        'Errores sobre la luz y el eco': ['caza-error'],
      },
      cierre: 'Mide desde la normal: la luz rebota con el mismo ángulo y se dobla si cambia de rapidez. El eco es ida y vuelta.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-ondas-1', 'icf-cn-ondas-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-particulas.js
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
        'Paso a paso: multiplicar los átomos': ['particulas-escribe-caja', 'particulas-rompe-moleculas'],
        'Paso a paso: juzgar una frase': ['particulas-mas-no-es-mas'],
        'Más difícil: lo que se acaba primero': ['particulas-gasta-todo'],
        'Paso a paso: contar en dos pasos': ['particulas-iguala-atomos', 'completa-solucion'],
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
        'Mezcla': ['particulas-dos-cajas'],
        'Paso a paso: tres cajas para clasificar': ['particulas-caja-rara'],
        'Paso a paso: contar clases en una caja': ['particulas-mapa-cajas'],
        'Paso a paso: separar sin romper': ['particulas-balanza-salmuera'],
        'Paso a paso: lo disuelto pasa el filtro': ['particulas-cadena-separa', 'completa-solucion'],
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
        'Paso a paso: ordenar por agitación': ['particulas-lee-agitacion'],
        'Hasta empatar': ['particulas-predice-contacto'],
        'Paso a paso: la mitad del camino': ['particulas-calienta-olla'],
        'Más difícil: igual temperatura, distinta energía': ['particulas-misma-temperatura'],
        'Paso a paso: contar el encuentro': ['particulas-curvas-rio', 'completa-solucion'],
        'Errores al hablar del calor': ['caza-error'],
      },
      cierre: 'A más temperatura, más agitación. El calor va de lo caliente a lo frío hasta igualar; con vasos iguales, quedan en la mitad.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-reacciones.js
// Lecciones muy detalladas del mundo «icf-cn-reacciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Reacciones y Cantidades», para quien no sabe nada de química: cada palabra (fórmula, subíndice, coeficiente, mol,
// ion…) se explica antes de usarse, hay un ejemplo resuelto despacio antes de cada cuenta y los ejercicios van entre un
// concepto y otro (`practica`). Trae tres familias de simulaciones propias (balanza de átomos, reactivo límite e indicador).
{
  const R = Math.round;
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = f => f.replace(/\d/g, d => SUB[d]);                                                    // Fe2O3 → Fe₂O₃
  const texF = f => f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => `\\text{${e}}${n ? `_${n}` : ''}`);   // Fe2O3 → TeX

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', Cl: 'fo' };   // los metales, dorados
  const bola = (K, x, y, el, r = 10) => K.c(x, y, r, TONO[el] || 'fg') + K.t(x, y + 4, el, 's');
  const mol = (K, x, y, els, r = 10) => els.map((e, i) => bola(K, x + (i - (els.length - 1) / 2) * r * 1.75, y, e, r)).join('');
  const ion = (K, x, y, s, t, r = 15) => K.c(x, y, r, t) + K.t(x, y + 4, s, /^f[A-Z]$/.test(t) ? 's tc' : 's');
  const llama = (K, x, y) => K.p([[x - 8, y + 10], [x + 8, y + 10], [x + 5, y - 2], [x, y - 12], [x - 5, y - 2]], 'fF') + K.p([[x - 4, y + 10], [x + 4, y + 10], [x, y - 1]], 'fG');
  // Un vaso con líquido; `dentro(x, y, w, h)` dibuja lo que lleva.
  const vasito = (K, x, y, w, h, tono = 'fa') => K.r(x + 2, y + h * 0.3, w - 4, h * 0.7 - 2, `${tono} sn`, 0) + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);
  // La tira del pH, de 0 a 14, con su número en cada casilla.
  const tira = (K, y) => { let h = ''; for (let k = 0; k <= 14; k++) h += K.r(20 + k * 20, y, 19, 18, k < 7 ? 'ff' : k > 7 ? 'fa' : 'fo', 3) + K.t(29.5 + k * 20, y + 13, k, 's'); return h; };
  // Lo que se cree frente a lo que pasa: tres situaciones dibujadas, cada una en dos tarjetas que aparecen con v.aN y v.bN.
  // filas: [dibujo de lo que se cree (K, cx, cy), su rótulo, dibujo de lo que pasa, su rótulo].
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([d1, s1, d2, s2], i) => {
      const y = 24 + i * 64;
      h += K.r(8, y, 158, 58, 'fc d', 10) + K.r(174, y, 158, 58, 'fc d', 10);
      h += K.f(v[`a${i + 1}`], K.r(8, y, 158, 58, 'ff', 10) + d1(K, 87, y + 22) + K.t(87, y + 50, s1, 's'));
      h += K.f(v[`b${i + 1}`], K.r(174, y, 158, 58, 'fo', 10) + d2(K, 253, y + 22) + K.t(253, y + 50, s2, 's'));
    });
    return h;
  };
  const CREE = { a1: 0, b1: 0, a2: 0, b2: 0, a3: 0, b3: 0 };

  // ------------------------------------------------------------------------------------------- simulaciones del mundo
  // Balanza de átomos: se mueven los coeficientes y se ve, átomo por átomo, cuántos hay antes y después de la flecha.
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', Cl: 'cloro', Fe: 'hierro', Al: 'aluminio' };
  const cuenta = (lado, co) => { const t = {}; lado.forEach(([, at], i) => { for (const e in at) t[e] = (t[e] || 0) + at[e] * co[i]; }); return t; };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const balanza = (izq, der) => {
    const todas = [...izq, ...der], ks = ['a', 'b', 'c', 'd'].slice(0, todas.length), els = Object.keys(cuenta(izq, izq.map(() => 1)));
    const xs = { 2: [96, 244], 3: [60, 170, 280], 4: [46, 128, 212, 294] }[todas.length];
    return {
      alto: 84 + els.length * 28, v: Object.fromEntries(ks.map(k => [k, 1])),
      mandos: Object.fromEntries(ks.map((k, i) => [k, { min: 1, max: 6, paso: 1, et: `Coeficiente de ${sub(todas[i][0])}` }])),
      calc(v) {
        const co = ks.map(k => R(v[k])), L = cuenta(izq, co), D = cuenta(der, co.slice(izq.length)), mal = els.filter(e => L[e] !== D[e]);
        return { co, L, D, mal, ok: !mal.length, min: co.reduce(mcd) === 1 };
      },
      dib(v, K, c) {
        let h = '';
        todas.forEach(([f], i) => {
          const x = xs[i];
          h += K.t(x, 26, `${c.co[i]} ${sub(f)}`, 'b');
          for (let j = 0; j < c.co[i]; j++) h += K.r(x - c.co[i] * 5 + j * 10 + 1, 34, 8, 8, i < izq.length ? 'fa' : 'fg', 2);
          if (i) h += K.t((xs[i - 1] + x) / 2, 26, i === izq.length ? '→' : '+', 'tm');
        });
        const tope = Math.max(1, ...els.map(e => Math.max(c.L[e], c.D[e])));
        els.forEach((e, i) => {
          const y = 60 + i * 28, igual = c.L[e] === c.D[e];
          h += K.r(150 - c.L[e] / tope * 96, y, c.L[e] / tope * 96, 16, igual ? 'fo' : 'fa', 4) + K.r(190, y, c.D[e] / tope * 96, 16, igual ? 'fo' : 'fg', 4);
          h += K.t(170, y + 13, e, '') + K.t(46, y + 13, c.L[e], igual ? 'to' : 'ta', 'end') + K.t(294, y + 13, c.D[e], igual ? 'to' : 'tg', 'start');
        });
        return h + K.t(170, 74 + els.length * 28, c.ok ? (c.min ? 'balanceada' : 'cuadra, pero se puede reducir') : 'antes · todavía no cuadra · después', c.ok ? 's to' : 's tm');
      },
      lee: (v, c) => `$${todas.map(([f], i) => `${i === izq.length ? '\\to ' : i ? '+ ' : ''}${c.co[i]}\\,${texF(f)}`).join(' ')}$`,
      dice(v, c) {
        if (c.ok) return c.min ? 'Los mismos átomos antes y después: está balanceada con los números más pequeños.' : 'Cuadra, pero todos los números se dejan dividir entre lo mismo: busca los más pequeños.';
        const e = c.mal[0];
        return `De ${NOMBRE[e]} hay ${c.L[e]} antes y ${c.D[e]} después: todavía no cuadra.`;
      },
    };
  };
  SIM.modelos['reacciones-balanza-fe'] = balanza([['Fe', { Fe: 1 }], ['Cl2', { Cl: 2 }]], [['FeCl3', { Fe: 1, Cl: 3 }]]);
  SIM.modelos['reacciones-balanza-al'] = balanza([['Al', { Al: 1 }], ['O2', { O: 2 }]], [['Al2O3', { Al: 2, O: 3 }]]);
  SIM.modelos['reacciones-balanza-propano'] = balanza([['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-eteno'] = balanza([['C2H4', { C: 2, H: 4 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-nh3'] = balanza([['NH3', { N: 1, H: 3 }]], [['N2', { N: 2 }], ['H2', { H: 2 }]]);
  SIM.modelos['reacciones-balanza-alumina'] = balanza([['Al2O3', { Al: 2, O: 3 }]], [['Al', { Al: 1 }], ['O2', { O: 2 }]]);

  // Reactivo límite: a de A con b de B dan c de C. Se mueve cuánto hay de cada uno; se ve cuántas recetas salen y qué sobra.
  const limite = (A, a, B, b, C, c) => ({
    alto: 164, v: { nA: 4, nB: 4 },
    mandos: { nA: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(A)}` }, nB: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(B)}` } },
    calc(v) {
      const x = R(v.nA), y = R(v.nB), rec = Math.min(Math.floor(x / a), Math.floor(y / b));
      return { rec, prod: rec * c, sobA: x - rec * a, sobB: y - rec * b, lim: x / a < y / b ? A : y / b < x / a ? B : '' };
    },
    dib(v, K, k) {
      const fila = (y, f, n, usados, tono) => { let h = K.t(8, y + 4, sub(f), 's', 'start'); for (let i = 0; i < n; i++) h += K.c(64 + i * 22, y, 8, i < usados ? 'fn d' : tono); return h; };
      const n = x => (x > 1 ? `${x} ` : '');
      let h = K.t(170, 16, `receta: ${n(a)}${sub(A)} + ${n(b)}${sub(B)} → ${n(c)}${sub(C)}`, 's tm');
      h += fila(38, A, R(v.nA), k.rec * a, 'fa') + fila(64, B, R(v.nB), k.rec * b, 'fg');
      h += K.ar(170, 78, 170, 94, 'lm') + K.t(184, 91, `${k.rec} ${k.rec === 1 ? 'receta' : 'recetas'}`, 's tm', 'start') + fila(112, C, k.prod, 0, 'fo');
      return h + K.t(170, 148, k.sobA || k.sobB ? `sobran: ${k.sobA} de ${sub(A)} y ${k.sobB} de ${sub(B)}` : k.rec ? 'no sobra nada' : 'todavía no hay recetas', 's');
    },
    lee: (v, k) => `$${k.rec}\\ \\text{recetas} \\to ${k.prod}\\,${texF(C)}$`,
    dice(v, k) {
      if (!k.rec) return 'Con tan poco de alguno de los dos no se completa ni una receta.';
      if (!k.sobA && !k.sobB) return 'Los dos se acaban a la vez: no sobra nada.';
      return k.lim ? `El ${sub(k.lim)} limita: no alcanza para otra receta. Del otro queda exceso.` : 'Alcanzan para las mismas recetas, pero queda un resto que no completa otra.';
    },
  });
  SIM.modelos['reacciones-limite-co'] = limite('CO', 2, 'O2', 1, 'CO2', 2);
  SIM.modelos['reacciones-limite-al'] = limite('Al', 2, 'Cl2', 3, 'AlCl3', 2);

  // Indicador: se escoge una sustancia de la casa y un indicador; el color delata si es ácida, neutra o básica.
  const SUST = [['jugo de limón', 2], ['vinagre', 3], ['jugo de tomate', 4], ['agua pura', 7], ['clara de huevo', 9], ['agua con jabón', 10], ['limpiador con amoníaco', 11], ['destapacañerías', 14]];
  const tornasol = pH => (pH < 7 ? ['rojo', 'fF'] : pH > 7 ? ['azul', 'fA'] : ['no cambia', 'fv']);
  const repollo = pH => (pH <= 2 ? ['rojo', 'fF'] : pH < 7 ? ['rosado', 'ff'] : pH === 7 ? ['morado', 'fv'] : pH <= 9 ? ['azul', 'fA'] : pH <= 12 ? ['verde', 'fo'] : ['amarillo', 'fG']);
  SIM.modelos['reacciones-indicador'] = {
    alto: 156, v: { s: 3, ind: 0 },
    mandos: { s: { min: 0, max: 7, paso: 1, et: 'Sustancia: de más ácida a más básica', rot: () => '' }, ind: { min: 0, max: 1, paso: 1, et: 'Indicador: T tornasol · R repollo morado', rot: v => (R(v.ind) ? 'R' : 'T') } },
    calc(v) {
      const [nombre, pH] = SUST[R(v.s)], rep = R(v.ind) === 1, [color, tono] = (rep ? repollo : tornasol)(pH);
      return { nombre, pH, rep, color, tono, lado: pH < 7 ? 'ácida' : pH > 7 ? 'básica' : 'neutra' };
    },
    dib(v, K, c) {
      let h = c.rep ? K.r(52, 60, 86, 74, `${c.tono} sn`, 0) : K.r(52, 60, 86, 74, 'fc sn', 0) + K.r(86, 20, 18, 80, 'fc', 2) + K.r(86, 62, 18, 38, c.tono, 2);
      h += K.pl([[50, 28], [50, 136], [140, 136], [140, 28]]);
      h += K.t(240, 34, c.nombre, '') + K.t(240, 54, `pH cerca de ${c.pH}`, 's tm') + K.t(240, 84, c.rep ? 'con jugo de repollo morado' : 'con papel tornasol', 's tm');
      return h + K.t(240, 114, c.color, 'b') + K.t(240, 136, c.lado, 's');
    },
    lee: (v, c) => `$\\text{pH} \\approx ${c.pH}$`,
    dice: (v, c) => (c.lado === 'neutra' ? `${c.rep ? 'El repollo sigue morado' : 'El tornasol no cambia'}: la sustancia es neutra.`
      : `${c.rep ? 'El repollo morado' : 'El tornasol'} queda ${c.color}: la sustancia es ${c.lado}.`),
  };

  // ============================================================================== 1 · reacciones y conservación
  {
    // Átomo, molécula y fórmula; el subíndice.
    const formula = (v, K) => {
      let h = K.f(v.a, bola(K, 50, 36, 'O', 14) + K.t(50, 70, 'un átomo', 's'));
      h += K.f(v.b, mol(K, 170, 36, ['H', 'O', 'H'], 13) + K.t(170, 70, 'una molécula', 's'));
      h += K.f(v.c, K.t(285, 46, 'H₂O', 'B ta') + K.t(285, 70, 'su fórmula', 's'));
      h += K.r(20, 84, 300, 30, 'fc d', 8) + K.f(v.d, K.r(20, 84, 300, 30, 'fg', 8) + K.t(170, 104, 'el 2 pequeño: dos átomos de H', 's'));
      h += K.r(20, 120, 300, 30, 'fc d', 8) + K.f(v.e, K.r(20, 120, 300, 30, 'fa', 8) + K.t(170, 140, 'sin número: un solo átomo de O', 's'));
      return h + K.f(v.g, mol(K, 80, 178, ['O', 'C', 'O'], 12) + K.t(220, 174, 'CO₂', 'b') + K.t(220, 194, '1 carbono y 2 oxígenos', 's'));
    };
    // Se arma una molécula con átomos de carbono y de hidrógeno.
    const arma = (v, K) => {
      const c = R(v.c), n = R(v.h), f = (c ? `C${c > 1 ? SUB[c] : ''}` : '') + (n ? `H${n > 1 ? SUB[n] : ''}` : '');
      let h = K.t(170, 26, f || 'vacío', 'b ta') + K.t(170, 46, 'la fórmula de lo que armaste', 's tm');
      for (let i = 0; i < c; i++) h += bola(K, 170 + (i - (c - 1) / 2) * 30, 76, 'C', 13);
      for (let i = 0; i < n; i++) h += bola(K, 170 + (i - (n - 1) / 2) * 24, 108, 'H', 10);
      return h;
    };
    // Cuatro señales de una reacción.
    const senales = (v, K) => {
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 78, 'fc d', 10) + K.f(f, K.r(x, y, 158, 78, 'fc', 10) + dib + K.t(x + 79, y + 70, rot, 's'));
      let gas = vasito(K, 62, 16, 50, 40);
      [[76, 40, 4], [90, 30, 5], [98, 44, 3], [82, 18, 5], [96, 10, 4]].forEach(([x, y, r]) => { gas += K.c(x, y, r, 'fc'); });
      let h = caja(8, 8, v.a, 'sale un gas', gas);
      h += caja(174, 8, v.b, 'cambia el color', K.c(222, 36, 16, 'fc') + K.ar(244, 36, 262, 36, 'lm') + K.c(284, 36, 16, 'fz'));
      let sol = vasito(K, 62, 102, 50, 40);
      for (let i = 0; i < 5; i++) sol += K.r(67 + i * 8, 134, 6, 6, 'fG', 1);
      h += caja(8, 94, v.c, 'aparece un sólido', sol);
      h += caja(174, 94, v.d, 'sale calor o luz', llama(K, 253, 124) + K.l(228, 110, 236, 116, 'lg') + K.l(278, 110, 270, 116, 'lg') + K.l(253, 100, 253, 106, 'lg'));
      return h + K.f(v.e, K.t(170, 192, 'hervir burbujea y es cambio físico', 's tg'));
    };
    // Coeficiente (cuántas moléculas) y subíndice (cuántos átomos en cada una).
    const coefSub = (v, K) => {
      let h = K.f(v.a, K.t(170, 34, '3 H₂O₂', 'B'));
      h += K.f(v.b, K.t(62, 22, 'coeficiente', 's tg') + K.ar(98, 24, 126, 28, 'lg'));
      h += K.f(v.c, [70, 170, 270].map(x => mol(K, x, 66, ['H', 'O', 'O', 'H'], 8)).join('') + K.t(170, 94, 'tres moléculas iguales', 's tm'));
      h += K.f(v.d, K.t(282, 22, 'subíndices', 's ta') + K.ar(250, 24, 214, 36, 'la'));
      h += K.f(v.e, K.r(20, 104, 146, 30, 'fg', 8) + K.t(93, 124, 'H: 3 × 2 = 6', 's') + K.r(174, 104, 146, 30, 'fg', 8) + K.t(247, 124, 'O: 3 × 2 = 6', 's'));
      return h + K.f(v.g, K.t(70, 170, '2 KNO₃', 'b') + K.r(126, 146, 194, 38, 'fa', 8) + K.t(223, 162, 'K: 2 · N: 2', 's') + K.t(223, 178, 'O: 2 × 3 = 6', 's'));
    };
    // n moléculas de amoníaco y la cuenta de sus átomos.
    const amoniacos = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 30, `${n} NH₃`, 'B');
      for (let i = 0; i < n; i++) {
        const x = 170 + (i - (n - 1) / 2) * 52;
        h += K.c(x - 14, 82, 6, 'fc') + K.c(x, 88, 6, 'fc') + K.c(x + 14, 82, 6, 'fc') + bola(K, x, 68, 'N', 11);
      }
      return h + K.t(170, 122, `nitrógenos: ${n} · hidrógenos: ${3 * n}`, 's');
    };
    // Tres clases de reacción y dos palabras sobre el calor.
    const clases = (v, K) => {
      const fila = (y, f, dib, s) => K.r(8, y, 324, 38, 'fc d', 8) + K.f(f, K.r(8, y, 324, 38, 'fc', 8) + dib + K.t(224, y + 23, s, 's'));
      let h = fila(8, v.a, K.c(28, 27, 9, 'fa') + K.t(45, 31, '+', 's tm') + K.c(62, 27, 9, 'fg') + K.ar(76, 27, 92, 27, 'lm') + K.c(104, 27, 9, 'fa') + K.c(120, 27, 9, 'fg'), 'síntesis: varias forman una');
      h += fila(52, v.b, K.c(26, 71, 9, 'fa') + K.c(42, 71, 9, 'fg') + K.ar(56, 71, 72, 71, 'lm') + K.c(86, 71, 9, 'fa') + K.t(103, 75, '+', 's tm') + K.c(120, 71, 9, 'fg'), 'descomposición: una da varias');
      h += fila(96, v.c, K.c(26, 115, 9, 'fz') + K.t(43, 119, '+', 's tm') + K.t(62, 119, 'O₂', 's') + K.ar(76, 115, 92, 115, 'lm') + llama(K, 108, 115), 'combustión: con O₂, calor y luz');
      h += K.r(8, 144, 158, 50, 'fc d', 10) + K.f(v.d, K.r(8, 144, 158, 50, 'ff', 10) + K.t(87, 165, 'exotérmica', '') + K.t(87, 184, 'suelta calor', 's'));
      return h + K.r(174, 144, 158, 50, 'fc d', 10) + K.f(v.e, K.r(174, 144, 158, 50, 'fa', 10) + K.t(253, 165, 'endotérmica', '') + K.t(253, 184, 'absorbe calor', 's'));
    };
    // Tres ideas equivocadas, como situaciones.
    const olla = (K, x, y) => K.pl([[x - 22, y - 8], [x - 22, y + 14], [x + 22, y + 14], [x + 22, y - 8]]) + K.c(x - 10, y + 4, 4, 'fc') + K.c(x + 4, y - 2, 5, 'fc') + K.c(x + 12, y + 7, 3, 'fc');
    const errores = creePasa([
      [(K, x, y) => K.t(x, y + 6, 'H₂O → H₂O₂', 'b'), 'cambiar el número pequeño', (K, x, y) => mol(K, x, y, ['H', 'O', 'O', 'H'], 9), 'eso es agua oxigenada'],
      [(K, x, y) => K.r(x - 34, y - 12, 20, 26, 'fc', 2) + K.ar(x - 6, y + 2, x + 12, y + 2, 'lm') + K.c(x + 24, y + 10, 3, 'fz') + K.c(x + 31, y + 11, 3, 'fz') + K.c(x + 28, y + 6, 3, 'fz'), 'la masa se destruye',
        (K, x, y) => K.c(x - 4, y + 11, 3, 'fz') + K.c(x + 4, y + 11, 3, 'fz') + [[-22, 2], [-8, -8], [6, 0], [20, -10], [30, 4]].map(([a, b]) => K.c(x + a, y + b, 5, 'fa')).join(''), 'se fue al aire como gases'],
      [(K, x, y) => olla(K, x, y), 'burbujas: hubo reacción', (K, x, y) => olla(K, x - 16, y) + K.t(x + 34, y + 8, 'H₂O', 'ta'), 'hervir: sigue siendo agua'],
    ]);

    xpDetalla('icf-cn-reacciones-1', {
      antes: [
        ['Desde cero: leer una fórmula',
          xpMira('dibujo', 'Antes de las reacciones hay que saber leer una **fórmula**: el nombre corto de una sustancia, escrito con letras y números.', { dib: formula, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
            ['En Átomo y Enlaces viste que los átomos se unen entre sí por medio de enlaces.', { a: 1 }],
            ['Varios átomos unidos forman una molécula. Esta es la molécula del agua.', { b: 1 }],
            ['La fórmula la resume: cada letra mayúscula es un elemento, una clase de átomo.', { c: 1 }],
            ['El número pequeño de abajo se llama subíndice: cuenta los átomos de la letra anterior.', { d: 1 }],
            ['Si una letra no lleva número, hay un solo átomo de ese elemento.', { e: 1 }],
            ['Lee esta: CO₂ tiene un carbono y dos oxígenos. Es el dióxido de carbono.', { g: 1 }],
          ], 'Fórmula: las letras dicen qué átomos hay; el subíndice, cuántos de cada uno.'),
          xpHaz('dibujo', 'El metano, el gas de la estufa, es **CH₄**. Arma su molécula: pon cuántos átomos de cada clase lleva.', { dib: arma, v: { c: 3, h: 1 }, metas: { c: 1, h: 4 }, alto: 232,
            manijas: [{ k: 'c', min: 0, max: 4, paso: 1, et: 'átomos de carbono, C' }, { k: 'h', min: 0, max: 6, paso: 1, et: 'átomos de hidrógeno, H' }], pista: 'Lee la fórmula letra por letra: mira cuál lleva número pequeño y cuál no.' }, 'CH₄: un carbono, porque no lleva número, y cuatro hidrógenos, por el subíndice 4.')],
      ],
      luego: {
        'Físico o químico': [['Paso a paso: las señales de una reacción',
          xpMira('dibujo', 'Una reacción no se ve átomo por átomo, pero deja **señales**. Aprende a reconocer las cuatro más comunes.', { dib: senales, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Hay cuatro señales que hacen sospechar que ocurrió una reacción química.', {}],
            ['Uno: sale un gas que antes no estaba, como al echar limón sobre una cáscara de huevo.', { a: 1 }],
            ['Dos: cambia el color, como la manzana partida que se oscurece.', { b: 1 }],
            ['Tres: aparece un sólido dentro de un líquido. Ese sólido se llama precipitado.', { c: 1 }],
            ['Cuatro: sale calor o luz sin que nadie caliente, como en una fogata.', { d: 1 }],
            ['Son pistas, no pruebas: el agua que hierve burbujea y sigue siendo agua.', { e: 1 }],
          ], 'Gas, color, sólido nuevo, calor o luz: señales. La prueba es que haya una sustancia nueva.'),
          xpHaz('hoja', 'Toca las **dos** situaciones donde la señal sí viene de una **reacción**.', { modo: 'toca', meta: [0, 2], paras: [['Una reja a la intemperie se cubre de un polvo rojizo'], ['Una gaseosa recién destapada suelta burbujas'], ['Al mezclar dos líquidos transparentes aparece un polvo blanco'], ['Un charco se seca al sol']], pista: 'Pregunta en cada caso si al final hay una sustancia que antes no estaba.' }, 'El óxido y el polvo blanco son sustancias nuevas; el gas de la gaseosa ya estaba disuelto.')]],
        'Los átomos se reacomodan': [
          ['Paso a paso: coeficiente y subíndice',
            xpMira('dibujo', 'En una ecuación hay números grandes y números pequeños. El grande se llama **coeficiente** y el pequeño, **subíndice**.', { dib: coefSub, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 194 }, [
              ['En una ecuación aparecen dos clases de números. No hacen lo mismo.', { a: 1 }],
              ['El número grande de adelante es el coeficiente: dice cuántas moléculas hay.', { b: 1 }],
              ['Aquí hay tres moléculas de agua oxigenada, H₂O₂, completas e iguales.', { c: 1 }],
              ['El subíndice vive dentro de la fórmula: cuenta los átomos de cada molécula.', { d: 1 }],
              ['Para contar átomos se multiplican: tres moléculas por dos hidrógenos son seis.', { e: 1 }, '$3 \\times 2 = 6$'],
              ['En 2KNO₃ hay dos potasios, dos nitrógenos y seis oxígenos.', { g: 1 }, '$2 \\times 3 = 6$'],
            ], 'Coeficiente: cuántas moléculas. Subíndice: cuántos átomos en cada una. Para contar, se multiplican.'),
            xpHaz('dibujo', 'El amoníaco es **NH₃**. Mueve el **coeficiente** hasta que haya **12 átomos de hidrógeno** en total.', { dib: amoniacos, v: { n: 1 }, metas: { n: 4 }, alto: 196,
              manijas: [{ k: 'n', min: 1, max: 6, paso: 1, et: 'coeficiente' }], pista: 'Cada molécula trae los hidrógenos que dice su subíndice: mira cuántas moléculas hacen falta.' }, '$4 \\times 3 = 12$: cuatro moléculas con tres hidrógenos cada una. El subíndice no se tocó.')],
          ['Paso a paso: balancear contando átomos',
            simMira('reacciones-balanza-fe', '**Balancear** una ecuación es buscar los coeficientes que dejan los mismos átomos antes y después. Mira cómo se hace.', {}, [
              ['Balancear es poner coeficientes hasta tener los mismos átomos a los dos lados.', {}],
              ['Cuenta primero. Hierro: uno y uno. Cloro: dos antes y tres después. No cuadra.', {}],
              ['Dos y tres caben ambos en seis. Con tres Cl₂ hay seis cloros antes.', { b: 3 }],
              ['Con dos FeCl₃ también hay seis cloros después. El cloro ya cuadra.', { c: 2 }],
              ['Pero ahora hay dos hierros después y uno solo antes. Falta ajustar el hierro.', {}],
              ['Con dos Fe todo queda igual: dos hierros y seis cloros en cada lado.', { a: 2 }],
              ['Solo se cambian coeficientes. Tocar un subíndice cambiaría la sustancia.', {}],
            ], 'Cuenta cada átomo a los dos lados, ajusta un coeficiente a la vez y vuelve a contar.'),
            simHaz('reacciones-balanza-al', 'El aluminio se une al oxígeno: Al + O₂ → Al₂O₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños.',
              { hasta: c => c.ok && c.min, sol: { a: 4, b: 3, c: 2 } }, 'Seis oxígenos a cada lado piden 3 O₂ y 2 Al₂O₃; eso deja cuatro aluminios: 4 Al.')],
        ],
        'Más difícil: abierto o cerrado': [
          ['Paso a paso: las clases de reacción',
            xpMira('dibujo', 'Las reacciones se clasifican. Aquí están las tres **clases** más preguntadas y las dos palabras sobre el **calor**.', { dib: clases, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Las reacciones se agrupan en familias según lo que entra y lo que sale.', {}],
              ['Síntesis: varias sustancias se juntan en una sola. Hierro y azufre dan sulfuro de hierro.', { a: 1 }],
              ['Descomposición: una sola se separa en varias. La electricidad separa el agua en dos gases.', { b: 1 }],
              ['Combustión: algo se une con oxígeno muy rápido y suelta calor y luz, como una fogata.', { c: 1 }],
              ['Exotérmica es la reacción que suelta calor: el recipiente se calienta solo.', { d: 1 }],
              ['Endotérmica es la que absorbe calor: toma energía de afuera para ocurrir.', { e: 1 }],
              ['Toda combustión es exotérmica. Hornear un pan, en cambio, pide calor todo el tiempo.', {}],
            ], 'Síntesis: varias dan una. Descomposición: una da varias. Combustión: con oxígeno. Exo suelta calor; endo lo absorbe.'),
            xpHaz('hoja', 'Pon al margen la clase de cada reacción.', { modo: 'margen', rotulos: ['síntesis', 'descomposición', 'combustión'], meta: [2, 0, 1], paras: [['El gas propano arde en un asador y da llama azul'], ['El magnesio y el cloro se unen y forman un solo compuesto'], ['Al calentar piedra caliza sale un gas y queda cal']], pista: 'Cuenta cuántas sustancias entran y cuántas salen, y mira si algo arde con oxígeno.' }, 'Arder con oxígeno es combustión; dos que dan una, síntesis; una que da dos, descomposición.')],
          ['Paso a paso: cuatro sustancias, el oxígeno al final',
            simMira('reacciones-balanza-propano', 'Cuando algo se quema hay **cuatro sustancias** y el oxígeno sale repartido. El orden que ayuda: carbono, hidrógeno y, al final, oxígeno.', {}, [
              ['El propano de la pipeta arde: C₃H₈ más O₂ da CO₂ y agua. Hay tres clases de átomos.', {}],
              ['Truco: deja de último el oxígeno, porque aparece en dos productos a la vez.', {}],
              ['Carbono: hay tres antes. Se ponen tres CO₂ para tener tres después.', { c: 3 }],
              ['Hidrógeno: hay ocho antes. Cuatro moléculas de agua traen ocho.', { d: 4 }],
              ['Ahora el oxígeno: seis en los CO₂ y cuatro en las aguas. Son diez.', {}, '$3 \\times 2 + 4 = 10$'],
              ['Diez oxígenos antes son cinco moléculas de O₂. Todo queda igual a los dos lados.', { b: 5 }],
            ], 'En una combustión: primero el carbono, luego el hidrógeno y de último el oxígeno, que está en dos productos.'),
            simHaz('reacciones-balanza-eteno', 'El eteno, el gas que madura las frutas, arde: C₂H₄ + O₂ → CO₂ + H₂O. Mueve los **coeficientes** hasta balancearla.',
              { mueve: ['b', 'c', 'd'], hasta: c => c.ok && c.min, sol: { b: 3, c: 2, d: 2 } }, 'Dos carbonos: 2 CO₂. Cuatro hidrógenos: 2 H₂O. Oxígenos: $4 + 2 = 6$, o sea 3 O₂.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre las reacciones. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: para cuadrar los átomos, cambiar el número pequeño de la fórmula.', { a1: 1 }],
              ['No se puede: H₂O con otro oxígeno es H₂O₂, agua oxigenada, otra sustancia.', { b1: 1 }],
              ['Segunda: creer que al quemar un papel su masa se destruye, porque queda poca ceniza.', { a2: 1 }],
              ['La masa no se pierde: se fue al aire como gases. Encerrados, la balanza no cambia.', { b2: 1 }],
              ['Tercera: creer que toda burbuja o todo cambio de color es una reacción.', { a3: 1 }],
              ['El agua que hierve burbujea y sigue siendo agua. La prueba es una sustancia nueva.', { b3: 1 }],
            ], 'Se cambian coeficientes, nunca subíndices; la masa no se destruye, se va como gas; una señal no es prueba.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Para balancear se ajusta el número que va delante de cada fórmula'], ['Si a CO se le cambia el subíndice y queda CO₂, sigue siendo la misma sustancia'], ['Al quemar una hoja en un frasco sellado, el frasco pesa lo mismo al final'], ['Si un líquido burbujea, con seguridad hubo una reacción']], pista: 'Revisa qué número se puede tocar y si en cada caso algo entra o sale del recipiente.' }, 'Los coeficientes se ajustan y, con todo encerrado, la masa se conserva. CO y CO₂ son sustancias distintas.')],
        ],
      },
      practica: {
        'Paso a paso: las señales de una reacción': ['reacciones-misma-o-nueva'],
        'Paso a paso: coeficiente y subíndice': ['reacciones-cuenta-atomos'],
        'Paso a paso: balancear contando átomos': ['reacciones-balanza-atomos'],
        'Más difícil: abierto o cerrado': ['reacciones-humo-pesa'],
        'Paso a paso: cuatro sustancias, el oxígeno al final': ['reacciones-quemador-propano', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Sustancias nuevas con los mismos átomos: se cuentan con coeficiente y subíndice, se balancea y la masa se conserva.',
    });
  }

  // ================================================================================================ 2 · estequiometría
  {
    // Las masas de la tabla periódica y la suma de una fórmula.
    const masaMolar = (v, K) => {
      let h = '', hu = '', sa = '';
      [['H', 1], ['C', 12], ['N', 14], ['O', 16]].forEach(([e, m], i) => { h += K.f(v.a, K.r(24 + i * 78, 8, 58, 44, 'fc', 8) + K.t(53 + i * 78, 28, e, 'b') + K.t(53 + i * 78, 45, m, 's tg')); });
      for (let i = 0; i < 12; i++) { hu += K.c(36 + (i % 6) * 12, 70 + Math.floor(i / 6) * 12, 4, 'fc'); sa += K.c(196 + (i % 6) * 17, 68 + Math.floor(i / 6) * 17, 7.5, 'fo'); }
      h += K.f(v.b, hu + K.t(66, 108, 'doce huevos', 's tm') + sa + K.t(238, 108, 'doce sandías', 's tm'));
      h += K.f(v.c, K.c(26, 148, 6, 'fc') + K.c(40, 154, 6, 'fc') + K.c(54, 148, 6, 'fc') + bola(K, 40, 136, 'N', 11) + K.t(190, 140, 'NH₃: 14 + 3 × 1 = 17', ''));
      h += K.f(v.d, K.t(190, 160, 'un mol de amoníaco: 17 g', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'CaCO₃: 40 + 12 + 3 × 16 = 100', '') + K.t(170, 208, 'un mol de caliza: 100 g', 's tg'));
    };
    // Una molécula de O₂ sobre una balanza.
    const pesaO2 = (v, K) => bola(K, 152, 44, 'O', 18) + bola(K, 188, 44, 'O', 18) + K.t(152, 82, '16', 's tm') + K.t(188, 82, '16', 's tm') + K.r(90, 90, 160, 8, 'fz', 3) + K.r(120, 100, 100, 30, 'fc', 6) + K.t(170, 121, `${R(v.g)} g`, 'b tg');
    // De gramos a moles (repartir en paquetes) y de moles a gramos (juntar paquetes).
    const gramosMoles = (v, K) => {
      let h = K.f(v.a, K.r(14, 14, 96, 60, 'fa', 10) + K.t(62, 40, 'agua', 's') + K.t(62, 62, '90 g', 'b'));
      h += K.f(v.b, K.t(62, 92, 'cada mol: 18 g', 's tg'));
      let p = '', q = '';
      for (let i = 0; i < 5; i++) p += K.r(126 + i * 42, 24, 36, 36, 'fg', 6) + K.t(144 + i * 42, 47, '18', 's');
      for (let i = 0; i < 3; i++) q += K.r(20 + i * 42, 118, 36, 36, 'fo', 6) + K.t(38 + i * 42, 141, '40', 's');
      h += K.f(v.c, p) + K.f(v.d, K.t(228, 92, '90 ÷ 18 = 5 moles', ''));
      h += K.f(v.e, q + K.t(80, 174, 'NaOH: 3 moles', 's tm'));
      return h + K.f(v.g, K.t(238, 142, '3 × 40 = 120 g', 'b to'));
    };
    const paquetes = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, 'meta: 132 g', 's tm');
      for (let i = 0; i < n; i++) h += K.r(37 + i * 46, 32, 40, 40, 'fg', 6) + K.t(57 + i * 46, 57, '44 g', 's');
      return h + K.t(170, 104, `${n} × 44 = ${n * 44} g`, 'b');
    };
    // Una fábrica de bicicletas: dos ruedas y un marco por bicicleta.
    const bicis = (v, K) => {
      const k = R(v.k);
      let h = K.f(v.a, K.t(170, 20, 'receta: 2 ruedas + 1 marco → 1 bici', 's tm')), b = '';
      for (let i = 0; i < 10; i++) b += K.c(35 + i * 30, 46, 9, i < 2 * k ? 'fn d' : 'fz');
      for (let i = 0; i < 7; i++) b += K.p([[26 + i * 30, 86], [44 + i * 30, 86], [35 + i * 30, 68]], i < k ? 'fn d' : 'fa');
      h += K.f(v.b, b);
      for (let i = 0; i < k; i++) { const x = 50 + i * 60; h += K.c(x - 13, 122, 9, 'fz') + K.c(x + 13, 122, 9, 'fz') + K.p([[x - 13, 122], [x + 13, 122], [x, 104]], 'fa'); }
      h += K.f(v.d, K.r(14, 142, 312, 24, 'ff', 8) + K.t(170, 159, 'ruedas: se acabaron · reactivo límite', 's'));
      return h + K.f(v.e, K.r(14, 172, 312, 24, 'fo', 8) + K.t(170, 189, 'marcos: sobran 2 · están en exceso', 's'));
    };
    // Gramos → moles → receta → gramos, con el magnesio.
    const cadena = (v, K) => {
      const caja = (x, f, a, b, t) => K.r(x, 38, 66, 52, 'fc d', 8) + K.f(f, K.r(x, 38, 66, 52, t, 8) + K.t(x + 33, 60, a, '') + K.t(x + 33, 79, b, 's'));
      let h = K.t(170, 22, '2 Mg + O₂ → 2 MgO', 'b');
      h += caja(8, v.a, '48 g', 'de Mg', 'fg') + caja(94, v.b, '2 mol', 'de Mg', 'fa') + caja(180, v.c, '2 mol', 'de MgO', 'fa') + caja(266, v.d, '80 g', 'de MgO', 'fo');
      h += K.f(v.b, K.ar(76, 64, 92, 64, 'lg') + K.t(84, 110, '÷ 24', 's tg')) + K.f(v.c, K.ar(162, 64, 178, 64, 'la') + K.t(170, 110, 'receta 2 : 2', 's ta')) + K.f(v.d, K.ar(248, 64, 264, 64, 'lo') + K.t(256, 110, '× 40', 's to'));
      h += K.t(170, 134, 'Mg: 24 · O: 16 · MgO: 40', 's tm');
      return h + K.f(v.e, K.r(30, 146, 280, 28, 'fo', 8) + K.t(170, 165, '48 g de Mg + 32 g de O₂ = 80 g', 's'));
    };
    // Lo esperado y lo obtenido.
    const rinde = (v, K) => {
      let h = K.f(v.a, K.t(30, 28, 'esperado: 50 g', 's tm', 'start') + K.r(30, 36, 250, 24, 'fc', 6));
      h += K.f(v.b, K.t(30, 86, 'obtenido: 40 g', 's to', 'start') + K.r(30, 94, 200 * Math.min(1, v.b), 24, 'fo', 6));
      h += K.f(v.c, K.t(170, 146, '40 ÷ 50 = 0.8', 'b tg')) + K.f(v.d, K.t(170, 172, '0.8 × 100 = 80 %', 'b to'));
      return h + K.f(v.e, K.t(170, 196, 'algo se pega, se riega o no reacciona', 's tm'));
    };
    const obtenido = (v, K) => {
      const o = R(v.o);
      return K.t(30, 24, 'esperado: 20 g', 's tm', 'start') + K.r(30, 32, 260, 22, 'fc', 6) + K.t(30, 78, `obtenido: ${o} g`, 's to', 'start') + K.r(30, 86, 13 * o, 22, 'fo', 6) + K.t(170, 132, `rendimiento: ${o * 5} %`, 'b');
    };
    // Tres ideas equivocadas, como situaciones.
    const errores = creePasa([
      [(K, x, y) => K.r(x - 44, y - 12, 32, 26, 'fz', 4) + K.t(x, y + 6, '=', 'b') + K.r(x + 12, y - 12, 32, 26, 'fz', 4), 'todo mol pesa lo mismo',
        (K, x, y) => K.r(x - 48, y - 6, 36, 20, 'fz', 4) + K.t(x - 30, y + 8, '12 g', 's') + K.r(x + 4, y - 14, 46, 28, 'fg', 4) + K.t(x + 27, y + 5, '56 g', 's'), 'pesan 12 g y 56 g'],
      [(K, x, y) => K.t(x, y + 6, '2 g + 1 g', 'b'), 'los coeficientes: gramos', (K, x, y) => K.t(x, y + 6, '2 mol + 1 mol', 'b'), 'son moles, no gramos'],
      [(K, x, y) => [0, 1, 2, 3, 4, 5].map(i => K.c(x - 35 + i * 14, y - 6, 5, 'fa')).join('') + [0, 1, 2, 3].map(i => K.c(x - 21 + i * 14, y + 9, 5, 'fg')).join(''), 'limita: menos moles',
        (K, x, y) => K.t(x, y + 6, '6 ÷ 3 = 2 · 4 ÷ 1 = 4', ''), 'limita: menos recetas'],
    ]);

    xpDetalla('icf-cn-reacciones-2', {
      luego: {
        'Desde cero: contar por paquetes': [
          ['Paso a paso: la masa molar, sumando átomos',
            xpMira('dibujo', 'Un mol de cada sustancia pesa distinto. Ese peso se llama **masa molar** y se calcula sumando los átomos de la fórmula.', { dib: masaMolar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Una docena de huevos y una de sandías tienen doce cosas, pero no pesan igual.', { b: 1 }],
              ['Con los moles pasa lo mismo: igual número de partículas, distinta masa.', {}],
              ['La tabla periódica trae la masa de cada átomo: hidrógeno 1, carbono 12, nitrógeno 14, oxígeno 16.', { a: 1 }],
              ['Ese número, puesto en gramos, es lo que pesa un mol de esos átomos.', {}],
              ['Para una molécula se suman sus átomos. Amoníaco, NH₃: catorce más tres por uno.', { c: 1 }, '$14 + 3 \\times 1 = 17$'],
              ['Un mol de amoníaco pesa 17 gramos. Eso se llama su masa molar.', { d: 1 }],
              ['La piedra caliza, CaCO₃, con calcio de 40: su masa molar es 100 gramos.', { e: 1 }, '$40 + 12 + 3 \\times 16 = 100$'],
            ], 'Masa molar: suma las masas de los átomos de la fórmula; cada subíndice multiplica la de su átomo.'),
            xpHaz('dibujo', 'El gas oxígeno es **O₂** y cada átomo de O vale 16. Pon en la balanza los **gramos** que pesa un mol de O₂.', { dib: pesaO2, v: { g: 10 }, metas: { g: 32 }, alto: 200,
              manijas: [{ k: 'g', min: 0, max: 60, paso: 2, et: 'masa de un mol de O₂ (g)' }], pista: 'Mira cuántos átomos trae la molécula y cuánto vale cada uno.' }, '$2 \\times 16 = 32$ g: el subíndice 2 dice que la molécula lleva dos átomos de oxígeno.')],
          ['Paso a paso: de gramos a moles y de vuelta',
            xpMira('dibujo', 'Las balanzas dan **gramos**, pero las recetas de la química van en **moles**. Hay que saber pasar de unos a otros.', { dib: gramosMoles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 188 }, [
              ['Pasar de gramos a moles es preguntar cuántos paquetes caben.', { a: 1 }],
              ['Hay 90 gramos de agua, y cada mol de agua pesa 18 gramos.', { b: 1 }],
              ['Se reparten los 90 gramos en paquetes de 18: caben cinco.', { c: 1 }],
              ['Gramos entre masa molar: 90 entre 18 son 5 moles.', { d: 1 }, '$90 \\div 18 = 5$'],
              ['Al revés se multiplica. Tres moles de soda cáustica, NaOH, de 40 gramos cada uno.', { e: 1 }],
              ['Moles por masa molar: 3 por 40 son 120 gramos.', { g: 1 }, '$3 \\times 40 = 120$'],
            ], 'De gramos a moles se divide entre la masa molar; de moles a gramos se multiplica por ella.'),
            xpHaz('dibujo', 'Hay **132 g** de dióxido de carbono, y cada mol de CO₂ pesa **44 g**. Pon cuántos **moles** son.', { dib: paquetes, v: { n: 1 }, metas: { n: 3 }, alto: 190,
              manijas: [{ k: 'n', min: 0, max: 6, paso: 1, et: 'moles de CO₂' }], pista: 'Ve agregando paquetes de un mol hasta juntar la masa que hay.' }, '$132 \\div 44 = 3$ moles: caben tres paquetes de 44 g.')],
        ],
        'La receta': [['Paso a paso: balancear antes de usar la receta',
          simMira('reacciones-balanza-nh3', 'Los coeficientes son la receta, pero solo valen si la ecuación está **balanceada**. Mira un caso donde un lado trae 3 y el otro 2.', {}, [
            ['Una receta solo sirve con la ecuación balanceada. Primero se balancea; después se calcula.', {}],
            ['El amoníaco se separa en nitrógeno e hidrógeno. Hay tres hidrógenos antes y dos después.', {}],
            ['Tres y dos caben ambos en seis: se ponen dos NH₃, que traen seis hidrógenos.', { a: 2 }],
            ['Y tres H₂, que también traen seis. El hidrógeno ya cuadra.', { c: 3 }],
            ['Nitrógeno: dos antes y dos después. No hay que tocar nada más.', {}],
            ['La receta quedó lista: dos de amoníaco dan una de nitrógeno y tres de hidrógeno.', {}],
          ], 'Si un átomo aparece de a 3 y de a 2, llévalos ambos a 6. Con la ecuación balanceada ya hay receta.'),
          simHaz('reacciones-balanza-alumina', 'El aluminio de las latas se saca separando su óxido con electricidad: Al₂O₃ → Al + O₂. Mueve los **coeficientes** hasta balancearla.',
            { hasta: c => c.ok && c.min, sol: { a: 2, b: 4, c: 3 } }, 'Seis oxígenos a cada lado: 2 Al₂O₃ y 3 O₂. Dos Al₂O₃ traen cuatro aluminios: 4 Al.')]],
        'El que limita': [['Paso a paso: el reactivo límite y el exceso',
          xpMira('dibujo', 'El reactivo que se acaba primero se llama **reactivo límite**; el que sobra está en **exceso**. Míralo en una fábrica de bicicletas.', { dib: bicis, v: { a: 0, b: 0, k: 0, d: 0, e: 0 }, alto: 204 }, [
            ['Una fábrica arma bicicletas: cada una lleva dos ruedas y un marco.', { a: 1 }],
            ['En la bodega hay diez ruedas y siete marcos. ¿Cuántas bicicletas salen?', { b: 1 }],
            ['Se arman una por una. Cada bicicleta gasta dos ruedas y un marco.', { k: 2 }],
            ['Con la quinta se acaban las ruedas. Ya no se puede armar otra.', { k: 5 }],
            ['Lo que se acaba primero es el reactivo límite: decide cuánto producto sale.', { d: 1 }],
            ['Lo que queda sin usar está en exceso: aquí sobran dos marcos.', { e: 1 }],
            ['Ojo: había más ruedas que marcos y, aun así, las ruedas limitaron.', {}],
          ], 'Reactivo límite: el que se acaba primero y fija el producto. El otro queda en exceso.'),
          simHaz('reacciones-limite-co', 'Receta: 2CO + O₂ → 2CO₂. Hay **4** moléculas de O₂. Mueve el **CO** hasta que no sobre nada de ninguno.',
            { v: { nA: 2, nB: 4 }, mueve: ['nA'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nA: 8 },
              predice: { q: 'Hay 4 de O₂. Para que no sobre nada, de CO hacen falta…', ops: ['2', '4', '8'], bien: 2, porque: 'Cada O₂ gasta dos CO: para 4 de O₂ van 8 de CO.' } },
            'Para gastar 4 de O₂ hacen falta 8 de CO: salen 4 recetas y 8 moléculas de CO₂.')]],
        'Más difícil: de gramos a gramos': [
          ['Paso a paso: gramos, moles, receta y gramos',
            xpMira('dibujo', 'De gramos de un reactivo a gramos de producto hay **tres pasos**. Míralos despacio con el magnesio, que arde con luz blanca.', { dib: cadena, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
              ['El magnesio arde y forma óxido de magnesio. Hay 48 gramos de magnesio.', { a: 1 }],
              ['Paso uno, a moles: cada mol de magnesio pesa 24 gramos. Son 2 moles.', { b: 1 }, '$48 \\div 24 = 2$'],
              ['Paso dos, la receta: dos de magnesio dan dos de óxido. Salen 2 moles.', { c: 1 }],
              ['Paso tres, a gramos: cada mol de óxido pesa 40. Son 80 gramos.', { d: 1 }, '$2 \\times 40 = 80$'],
              ['Compruébalo con la masa: 48 de magnesio más 32 de oxígeno dan 80.', { e: 1 }, '$48 + 32 = 80$'],
              ['Nunca se pasa directo de gramos a gramos: en la mitad siempre van los moles.', {}],
            ], 'Tres pasos: gramos a moles (dividir), receta en moles, y moles a gramos (multiplicar).'),
            xpHaz('casillas', 'La piedra caliza se descompone: CaCO₃ → CaO + CO₂. Hay **200 g** de CaCO₃ (100 g por mol); el CO₂ pesa 44 g por mol.', { filas: [{ tex: 'moles de $CaCO_3$', r: '2' }, { tex: 'gramos de $CO_2$ que salen', r: '88 g' }, { tex: 'gramos de $CaO$ que quedan', r: '112 g' }], fichas: ['2', '88 g', '112 g', '200 g', '44 g', '4.5'], pista: 'Divide los gramos entre la masa molar; la receta es uno a uno; al final multiplica y resta.' }, '$200 \\div 100 = 2$ moles; $2 \\times 44 = 88$ g de CO₂ y quedan $200 - 88 = 112$ g de CaO.')],
          ['Paso a paso: el rendimiento',
            xpMira('dibujo', 'El **rendimiento** dice qué parte de lo que se esperaba se obtuvo de verdad. Se da en porcentaje.', { dib: rinde, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
              ['La cuenta con la receta dice cuánto producto debería salir: lo esperado.', { a: 1 }],
              ['En el laboratorio casi siempre sale menos: eso es lo obtenido.', { b: 1 }],
              ['El rendimiento compara los dos: lo obtenido entre lo esperado.', { c: 1 }, '$40 \\div 50 = 0.8$'],
              ['Por cien, queda en porcentaje: el rendimiento fue del 80 %.', { d: 1 }, '$0.8 \\times 100 = 80$'],
              ['Sale menos porque algo se queda pegado, se riega o no alcanza a reaccionar.', { e: 1 }],
              ['Nunca pasa de 100 %: no puede salir más de lo que permite la receta.', {}],
            ], 'Rendimiento: lo obtenido entre lo esperado, por cien. Nunca supera el 100 %.'),
            xpHaz('dibujo', 'La receta prometía **20 g** de jabón. Pon cuántos gramos se **obtuvieron** si el rendimiento fue del **90 %**.', { dib: obtenido, v: { o: 8 }, metas: { o: 18 }, alto: 200,
              manijas: [{ k: 'o', min: 0, max: 20, paso: 1, et: 'gramos obtenidos' }], lee: v => `$${R(v.o)} \\div 20 = ${XPK.sig(R(v.o) / 20)}$`, pista: 'Busca primero cuánto es el 10 % de lo esperado.' }, '$18 \\div 20 = 0.9$, o sea 90 %: de cada 10 g esperados salieron 9.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre los moles. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un mol de cualquier sustancia pesa lo mismo.', { a1: 1 }],
              ['Un mol tiene igual número de partículas, pero el de hierro pesa más que el de carbono.', { b1: 1 }],
              ['Segunda: leer los coeficientes como gramos. Dos gramos con un gramo, y listo.', { a2: 1 }],
              ['Los coeficientes cuentan moles. Para usar gramos, primero se pasa a moles.', { b2: 1 }],
              ['Tercera: creer que limita el reactivo que tiene menos cantidad.', { a3: 1 }],
              ['Limita el que da menos recetas: seis entre tres son dos; cuatro entre uno, cuatro.', { b3: 1 }],
            ], 'Un mol no pesa igual en todo; los coeficientes son moles; limita el que da menos recetas.'),
            simHaz('reacciones-limite-al', 'Receta: 2Al + 3Cl₂ → 2AlCl₃. Hay 6 de cada uno. Sube el **cloro** hasta que no sobre **nada**.',
              { v: { nA: 6, nB: 6 }, mueve: ['nB'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nB: 9 },
                predice: { q: 'Receta: 2Al + 3Cl₂. Hay 6 de cada uno. ¿Cuál se acaba primero?', ops: ['el Al', 'el Cl₂', 'ninguno'], bien: 1, porque: 'Cada receta gasta 3 de Cl₂ y solo 2 de Al: el cloro se va más rápido.' } },
              'Con 6 de Al salen 3 recetas, y 3 recetas gastan $3 \\times 3 = 9$ de Cl₂.')],
        ],
      },
      practica: {
        'Paso a paso: la masa molar, sumando átomos': ['reacciones-masa-molar'],
        'Paso a paso: de gramos a moles y de vuelta': ['reacciones-gramos-moles'],
        'Paso a paso: balancear antes de usar la receta': ['reacciones-receta-oxido'],
        'Paso a paso: el reactivo límite y el exceso': ['reacciones-limite-tanques'],
        'Paso a paso: gramos, moles, receta y gramos': ['reacciones-electrolisis-gramos'],
        'Paso a paso: el rendimiento': ['completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Masa molar, de gramos a moles, la receta balanceada, el reactivo límite y el rendimiento: siempre pasando por moles.',
    });
  }

  // ============================================================================================ 3 · ácidos, bases y pH
  {
    // Los dos iones, el vaso de un ácido y el de una base.
    const iones = (v, K) => {
      const vaso = (x, s, t) => { let q = vasito(K, x, 78, 100, 72, 'fc'); [[22, 114], [56, 108], [80, 126], [38, 136], [68, 138]].forEach(([a, b]) => { q += ion(K, x + a, b, s, t, 11); }); return q; };
      let h = K.f(v.a, ion(K, 60, 30, 'H⁺', 'fF') + K.t(60, 62, 'ion hidrógeno', 's'));
      h += K.f(v.b, ion(K, 170, 30, 'OH⁻', 'fA') + K.t(170, 62, 'ion hidróxido', 's'));
      h += K.f(v.c, K.c(280, 30, 17, 'fo') + K.t(280, 34, 'H₂O', 's') + K.t(280, 62, 'agua', 's'));
      h += K.f(v.d, vaso(30, 'H⁺', 'fF') + K.t(80, 168, 'ácido: suelta H⁺', 's tf'));
      h += K.f(v.e, vaso(210, 'OH⁻', 'fA') + K.t(260, 168, 'base: suelta OH⁻', 's ta'));
      return h + K.f(v.g, K.t(170, 196, 'H⁺ + OH⁻ → H₂O', 'b'));
    };
    // Ácidos y bases de la casa, suaves y fuertes.
    const casa = (v, K) => {
      let h = K.t(87, 18, 'ácidos', 'tf') + K.t(253, 18, 'bases', 'ta') + K.l(170, 8, 170, 130, 'ls');
      h += K.f(v.a, VV.chip(48, 42, 'limón') + VV.chip(122, 42, 'vinagre') + VV.chip(87, 74, 'jugo de naranja'));
      h += K.f(v.b, VV.chip(87, 112, 'ácido de batería', 'ff'));
      h += K.f(v.c, VV.chip(204, 42, 'jabón') + VV.chip(282, 42, 'bicarbonato') + VV.chip(253, 74, 'leche de magnesia'));
      h += K.f(v.d, VV.chip(253, 112, 'destapacañerías', 'fa'));
      h += K.f(v.e, VV.chip(170, 152, 'agua pura: neutra', 'fo'));
      return h + K.f(v.g, K.t(170, 186, 'los fuertes queman: ni tocar ni probar', 's tm'));
    };
    // Contar los pasos entre dos pH: un diez por cada paso.
    const salto = (K, a, b, y, cls, tcls) => { const x1 = 29.5 + a * 20, x2 = 29.5 + b * 20; return `<path class="xl ${cls}" d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 22} ${x2} ${y}"/>` + K.t((x1 + x2) / 2, y - 20, '×10', `s ${tcls}`); };
    const dieces = (v, K) => {
      const k = R(v.k), m = R(v.m);
      let h = K.f(v.a, tira(K, 50));
      for (let i = 0; i < k; i++) h += salto(K, 5 - i, 4 - i, 46, 'lf', 'tf');
      for (let i = 0; i < m; i++) h += salto(K, 9 + i, 10 + i, 46, 'la', 'ta');
      h += K.f(k, K.t(100, 92, `${k} ${k === 1 ? 'paso' : 'pasos'} hacia abajo`, 's tf'));
      h += K.f(v.c, K.r(20, 104, 300, 30, 'ff', 8) + K.t(170, 124, '10 × 10 × 10 = 1 000 veces más H⁺', 's'));
      h += K.f(m, K.t(250, 92, `${m} ${m === 1 ? 'paso' : 'pasos'} hacia arriba`, 's ta'));
      return h + K.f(v.e, K.r(20, 142, 300, 30, 'fa', 8) + K.t(170, 162, '10 × 10 = 100 veces menos H⁺', 's'));
    };
    // Un ácido y una base: el H⁺ y el OH⁻ hacen agua; los otros dos iones, una sal.
    const sal = (v, K) => {
      let h = K.f(v.a, K.t(75, 16, 'ácido: HCl', 's tf') + ion(K, 50, 40, 'Cl⁻', 'fo') + ion(K, 100, 40, 'H⁺', 'fF'));
      h += K.f(v.b, K.t(265, 16, 'base: NaOH', 's ta') + ion(K, 240, 40, 'OH⁻', 'fA') + ion(K, 290, 40, 'Na⁺', 'fg'));
      h += K.f(v.c, K.ar(108, 54, 153, 98, 'lm') + K.ar(232, 54, 187, 98, 'lm') + K.c(170, 112, 19, 'fa') + K.t(170, 116, 'H₂O', 's') + K.t(170, 146, 'agua', 's'));
      h += K.f(v.d, K.ar(46, 58, 138, 170, 'lm') + K.ar(294, 58, 202, 170, 'lm') + ion(K, 156, 180, 'Cl⁻', 'fo', 14) + ion(K, 184, 180, 'Na⁺', 'fg', 14) + K.t(170, 212, 'sal: NaCl, la de cocina', 's'));
      return h + K.f(v.e, K.t(170, 234, 'ácido + base → sal + agua', ''));
    };
    // Corregir un pH: una base lo sube, un ácido lo baja y el agua sola lo acerca a 7.
    const corrige = (v, K) => {
      const x1 = 29.5 + v.p1 * 20, x2 = 29.5 + v.p2 * 20;
      let h = K.f(v.a, tira(K, 78) + K.p([[x1 - 7, 62], [x1 + 7, 62], [x1, 75]], 'fF') + K.t(x1, 54, 'lago', 's tf'));
      h += K.f(v.b, K.t(170, 20, 'lago ácido: se le agrega cal, una base', 's') + K.ar(126, 34, 160, 34, 'lf'));
      h += K.f(v.c, K.p([[x2 - 7, 112], [x2 + 7, 112], [x2, 99]], 'fA') + K.t(x2, 126, 'piscina', 's ta'));
      h += K.f(v.d, K.ar(206, 138, 172, 138, 'la') + K.t(170, 156, 'piscina básica: se le agrega un ácido', 's'));
      return h + K.f(v.e, K.r(20, 168, 300, 30, 'fo', 8) + K.t(170, 188, 'solo agua: se acerca a 7, no lo cruza', 's'));
    };
    // Tres ideas equivocadas, como situaciones. La tira pequeña lleva una marca en un pH y, si hace falta, una flecha a otro.
    const mini = (p, q) => (K, cx, cy) => {
      const x = k => cx - 66 + k * 9;
      let h = '';
      for (let k = 0; k <= 14; k++) h += K.r(x(k), cy - 8, 8, 10, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 2);
      h += K.p([[x(p), cy - 18], [x(p) + 8, cy - 18], [x(p) + 4, cy - 10]], 'fk');
      return h + (q == null ? '' : K.ar(x(p) + 4, cy + 9, x(q) + 4, cy + 9, 'la'));
    };
    const errores = creePasa([
      [mini(12), 'pH 12: «muy ácido»', mini(2), 'ácido es pH bajo: 2'],
      [(K, x, y) => K.t(x, y + 6, 'pH 6 → pH 3: × 2', 'b'), 'apenas el doble de ácido', (K, x, y) => K.t(x, y + 6, '10 × 10 × 10', 'b'), 'mil veces más ácido'],
      [mini(3, 10), 'con agua pasa a ser base', mini(3, 6), 'se acerca a 7 y ahí queda'],
    ]);

    // Esta lección ya lleva dos simulaciones puestas con xpSuma (js/explora-sim-icf-cn.js), que cuenta en XP_SUMA cuántos pasos
    // `simula` tiene. Las cuatro de aquí se anotan en la misma cuenta.
    XP_SUMA['icf-cn-reacciones-3'] = (XP_SUMA['icf-cn-reacciones-3'] || 0) + 4;

    xpDetalla('icf-cn-reacciones-3', {
      luego: {
        'Desde cero: ácido, básico y neutro': [
          ['Paso a paso: los iones H⁺ y OH⁻',
            xpMira('dibujo', 'Detrás de lo agrio y lo resbaloso hay dos **iones**: el H⁺ y el OH⁻. Con ellos se explica todo lo que sigue.', { dib: iones, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['En Átomo y Enlaces viste que un ion es un átomo, o un grupo, con carga eléctrica.', { a: 1 }],
              ['El H⁺ es un hidrógeno que perdió su electrón: quedó con carga positiva.', {}],
              ['El OH⁻ es un oxígeno con un hidrógeno y un electrón de más: carga negativa.', { b: 1 }],
              ['Un ácido es una sustancia que, puesta en agua, suelta iones H⁺.', { d: 1 }],
              ['Una base es la que suelta iones OH⁻, o atrapa los H⁺ que encuentra.', { e: 1 }],
              ['Cuando un H⁺ y un OH⁻ se encuentran, se unen y forman agua.', { c: 1, g: 1 }],
            ], 'Ácido: suelta H⁺ en agua. Base: suelta OH⁻. Un H⁺ con un OH⁻ forman agua.'),
            simHaz('neutraliza', 'En el vaso hay 3 gotas de ácido: 3 H⁺. Agrega **base** hasta que sobren **2 OH⁻**.',
              { v: { ac: 3, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === -2, sol: { ba: 5 } }, 'Tres OH⁻ se unen con los tres H⁺ y forman agua; los otros dos sobran: queda básica.')],
          ['Paso a paso: ácidos y bases de la casa',
            xpMira('dibujo', 'Los ácidos y las bases no son cosa de laboratorio: están en la **cocina** y en el **baño**. Unos son suaves y otros, peligrosos.', { dib: casa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 196 }, [
              ['En la cocina hay ácidos suaves: el limón, el vinagre y el jugo de naranja.', { a: 1 }],
              ['También hay ácidos fuertes, como el de las baterías de carro. Esos queman la piel.', { b: 1 }],
              ['Bases suaves: el jabón, el bicarbonato y la leche de magnesia para la acidez.', { c: 1 }],
              ['Y bases fuertes, como la soda cáustica del destapacañerías. También queman.', { d: 1 }],
              ['El agua pura no es ácida ni básica: es neutra.', { e: 1 }],
              ['Ácido no significa peligroso, ni base significa seguro: depende de qué tan fuerte sea.', { g: 1 }],
            ], 'Ácidos: limón, vinagre. Bases: jabón, bicarbonato. Neutra: agua pura. Los fuertes de ambos lados queman.'),
            xpHaz('hoja', 'Pon al margen qué es cada cosa de la casa.', { modo: 'margen', rotulos: ['ácido', 'base', 'neutra'], meta: [1, 2, 0], paras: [['Leche de magnesia para la acidez del estómago'], ['Agua destilada, sin nada disuelto'], ['Salsa de tomate con vinagre']], pista: 'Piensa si sabe agrio, si se usa para calmar un ácido o si no tiene nada disuelto.' }, 'La leche de magnesia es base, el agua destilada es neutra y el vinagre de la salsa es ácido.')],
          ['Paso a paso: los indicadores',
            simMira('reacciones-indicador', 'Nunca se prueba una sustancia con la lengua. Para saber si es ácida o básica se usa un **indicador**, que avisa con su color.', { s: 3, ind: 0 }, [
              ['Un indicador es una sustancia que cambia de color según sea ácido o base lo que toca.', {}],
              ['El papel tornasol se pone rojo con un ácido, como el jugo de limón.', { s: 0 }],
              ['Y se pone azul con una base, como el agua con jabón.', { s: 5 }],
              ['El jugo de repollo morado es otro indicador: con el limón queda rojo.', { ind: 1, s: 0 }],
              ['Con agua pura sigue morado, su color natural. Así se ve lo neutro.', { s: 3 }],
              ['Con una base, como el agua con jabón, el repollo se vuelve verde.', { s: 5 }],
              ['Y con una base muy fuerte, como el destapacañerías, llega hasta amarillo.', { s: 7 }],
            ], 'Tornasol: rojo con ácido, azul con base. Repollo morado: rojo, morado si es neutro, verde con base.'),
            simHaz('reacciones-indicador', 'Cambia a jugo de **repollo morado** y busca una sustancia que lo ponga **verde**.',
              { v: { s: 1, ind: 0 }, hasta: c => c.rep && c.color === 'verde', sol: { s: 5, ind: 1 } }, 'El repollo morado se pone verde con las bases, como el agua con jabón o el limpiador.')],
        ],
        'Por diez': [['Paso a paso: contar los dieces',
          xpMira('dibujo', 'Cada paso de pH es **por diez**. Para comparar dos sustancias se cuentan los pasos y se multiplica un diez por cada uno.', { dib: dieces, v: { a: 0, k: 0, c: 0, m: 0, e: 0 }, alto: 182 }, [
            ['Para comparar dos pH se cuentan los pasos que hay entre ellos.', { a: 1 }],
            ['De pH 5 a pH 4 hay un paso: diez veces más H⁺.', { k: 1 }],
            ['Hasta pH 2 son tres pasos. Por cada paso, otro diez.', { k: 3 }],
            ['Se multiplican: diez por diez por diez. Mil veces más H⁺, mil veces más ácida.', { c: 1 }, '$10 \\times 10 \\times 10 = 1\\,000$'],
            ['Hacia arriba es al revés: de pH 9 a pH 11 hay dos pasos.', { m: 2 }],
            ['Cien veces más básica, que es lo mismo que cien veces menos H⁺.', { e: 1 }, '$10 \\times 10 = 100$'],
          ], 'Cuenta los pasos y multiplica un 10 por cada uno. Al bajar el pH hay más H⁺; al subir, menos.'),
          simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **100 veces más básica**.',
            { v: { pH: 7 }, hasta: (c, v) => v.pH === 9, sol: { pH: 9 },
              predice: { q: 'Cien veces más básica que el agua pura es pH…', ops: ['5', '9', '107'], bien: 1, porque: 'Cien es 10 · 10: dos pasos hacia el lado básico, de 7 a 9.' } },
            'Dos pasos por encima de 7: pH 9. Hacia arriba, más básica; hacia abajo, más ácida.')]],
        'Neutralizar y diluir': [['Paso a paso: ácido más base da sal y agua',
          xpMira('dibujo', 'Cuando un ácido se encuentra con una base ocurre una **neutralización**. Siempre salen dos cosas: **agua** y una **sal**.', { dib: sal, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 242 }, [
            ['El ácido clorhídrico, HCl, en agua se separa en H⁺ y un ion cloruro, Cl⁻.', { a: 1 }],
            ['La soda cáustica, NaOH, se separa en OH⁻ y un ion sodio, Na⁺.', { b: 1 }],
            ['El H⁺ y el OH⁻ se unen y forman agua: eso es neutralizar.', { c: 1 }],
            ['Los dos iones que quedan, sodio y cloruro, forman una sal: NaCl, la de cocina.', { d: 1 }],
            ['En química, sal es todo compuesto que queda al unir un ácido con una base.', { e: 1 }],
            ['Por eso un antiácido calma la acidez: es una base que gasta el ácido del estómago.', {}],
          ], 'Ácido + base → sal + agua. El H⁺ y el OH⁻ hacen el agua; los otros dos iones, la sal.'),
          simHaz('neutraliza', 'En el vaso hay **8 gotas de base**. Mueve el **ácido** hasta que todo quede convertido en agua y sal.',
            { v: { ac: 3, ba: 8 }, mueve: ['ac'], hasta: c => c.sobra === 0, sol: { ac: 8 } }, 'Ocho H⁺ para ocho OH⁻: se forman ocho aguas y no sobra ninguno. Queda neutra.')]],
        'Más difícil: la curva de una neutralización': [
          ['Paso a paso: subir o bajar el pH',
            xpMira('dibujo', 'Muchas veces hay que **corregir** un pH. Para subirlo, una base; para bajarlo, un ácido; y con agua sola, apenas se acerca a 7.', { dib: corrige, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p1: 5, p2: 9 }, alto: 206 }, [
              ['Muchas cosas necesitan un pH justo: un cultivo, una piscina, el agua de un lago.', { a: 1 }],
              ['La lluvia ácida dejó un lago en pH 5. Para subirlo se le agrega cal, que es una base.', { b: 1, p1: 6.5 }],
              ['El agua de una piscina con pH 9 está básica. Para bajarlo se agrega un ácido.', { c: 1 }],
              ['Con el ácido baja hacia 7. Siempre se usa lo contrario de lo que sobra.', { d: 1, p2: 7 }],
              ['Agregar solo agua diluye: acerca el pH a 7, pero nunca lo pasa al otro lado.', { e: 1 }],
              ['Y siempre de a poco y midiendo, porque cerca de 7 unas gotas lo cambian mucho.', {}],
            ], 'pH muy bajo: agrega una base. pH muy alto: agrega un ácido. El agua sola acerca a 7 sin cruzarlo.'),
            xpHaz('hoja', 'Pon al margen qué conviene agregar en cada caso.', { modo: 'margen', rotulos: ['una base suave', 'un ácido suave', 'nada: ya está bien'], meta: [1, 2, 0], paras: [['Un jabón líquido salió con pH 11 y debe quedar cerca de 7'], ['Un estanque de peces está en pH 7, justo lo que necesitan'], ['Un jugo quedó con pH 2 y se quiere menos agrio']], pista: 'Mira de qué lado del 7 está cada uno y hacia dónde debe moverse.' }, 'El jabón está muy básico: ácido. El jugo, muy ácido: base. El estanque ya está en su punto.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre el pH. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un pH más alto significa más ácido.', { a1: 1 }],
              ['Es al revés: los ácidos están por debajo de 7. Entre más bajo, más ácido.', { b1: 1 }],
              ['Segunda: creer que pH 3 es apenas el doble de ácido que pH 6.', { a2: 1 }],
              ['Son tres pasos, y cada paso es por diez: mil veces más ácido.', { b2: 1 }],
              ['Tercera: creer que, con mucha agua, un ácido termina convertido en base.', { a3: 1 }],
              ['El agua solo lo diluye: el pH se acerca a 7 y ahí se queda.', { b3: 1 }],
            ], 'pH bajo es ácido; cada paso vale por diez; diluir acerca a 7 pero no cambia de lado.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una sustancia de pH 2 es más ácida que una de pH 5'], ['Entre pH 8 y pH 10 hay el doble de H⁺'], ['Un vinagre muy aguado sigue por debajo de pH 7'], ['Todo lo que tiene pH mayor que 7 es seguro para la piel']], pista: 'Recuerda de qué lado están los ácidos, cuánto vale cada paso y qué hace el agua.' }, 'Menor pH, más ácido; y un ácido diluido se acerca a 7 sin pasar. Las bases fuertes también queman.')],
        ],
      },
      practica: {
        'Paso a paso: los indicadores': ['reacciones-repollo-tubos'],
        'Paso a paso: contar los dieces': ['reacciones-dieces-escala'],
        'Neutralizar y diluir': ['reacciones-diluye-limon'],
        'Paso a paso: ácido más base da sal y agua': ['reacciones-antiacido-justo'],
        'Paso a paso: subir o bajar el pH': ['reacciones-acuario-ajusta', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Ácido suelta H⁺ y base OH⁻; el indicador los delata; cada paso de pH es por diez; ácido más base da sal y agua.',
    });
  }
}
;
//#archivo js/explora-det-icf-en-corto.js
// Lecciones muy detalladas del mundo «icf-en-corto» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-en-inferencia.js
// Lecciones muy detalladas del mundo «icf-en-inferencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-en-largo.js
// Lecciones muy detalladas del mundo «icf-en-largo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-en-vocabulario.js
// Lecciones muy detalladas del mundo «icf-en-vocabulario» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-argumento.js
// Lecciones muy detalladas del mundo «icf-lc-argumento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-comparar.js
// Lecciones muy detalladas del mundo «icf-lc-comparar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-discontinuo.js
// Lecciones muy detalladas del mundo «icf-lc-discontinuo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-evalua.js
// Lecciones muy detalladas del mundo «icf-lc-evalua» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-filosofico.js
// Lecciones muy detalladas del mundo «icf-lc-filosofico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-inferir.js
// Lecciones muy detalladas del mundo «icf-lc-inferir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-literario.js
// Lecciones muy detalladas del mundo «icf-lc-literario» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-argumenta.js
// Lecciones muy detalladas del mundo «icf-ma-argumenta» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-azar.js
// Lecciones muy detalladas del mundo «icf-ma-azar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el «por», el «entre», el «menos» y el tanto por ciento salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: bien, paras: opciones.map(o => [o]), pista }, idea);
  // Fichas con los casilleros en una sola fila.
  const enFila = (texto, rotulos, fichas, meta, pista, idea) => {
    const n = rotulos.length, w = Math.min(92, Math.floor(340 / n) - 8);
    return xpHaz('fichas', texto, { slots: rotulos.map((et, i) => ({ x: 340 * (i + 0.5) / n, y: 36, w, et })), fichas, meta, alto: 80, pista }, idea);
  };
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Puestos en fila: rótulo arriba y, al llegar su turno (k), cuántas opciones tiene cada uno.
  const puestos = (rotulos, nums) => (v, K) => {
    const n = rotulos.length, w = Math.min(64, (324 - (n - 1) * 5) / n), x0 = 170 - (n * w + (n - 1) * 5) / 2;
    let h = '';
    rotulos.forEach((r, i) => {
      const x = x0 + i * (w + 5);
      h += K.t(x + w / 2, 26, r, 's tm') + K.r(x, 36, w, 48, 'fc', 8) + K.f(clip(v.k - i), K.r(x, 36, w, 48, 'fa', 8) + K.t(x + w / 2, 67, nums[i], 'b'));
      if (i) h += K.f(clip(v.k - i), K.t(x - 2.5, 104, '·', 'b tg'));
    });
    return h + K.t(170, 132, v.r, 'b') + K.t(170, 160, v.s, 's tg');
  };
  // Tres casillas de una clave: rótulo, lo que cabe y cuántas opciones son.
  const clave = (rotulos, dentro, nums, ri = -1) => (v, K) => {
    let h = '';
    [20, 128, 236].forEach((x, i) => {
      const f = [v.a, v.b, v.c][i], n = i === ri && v.rep > 0.5 ? nums[0] : nums[i];
      h += K.t(x + 42, 22, rotulos[i], 's tm') + K.r(x, 32, 84, 40, 'fc', 8) + K.f(v.ej, K.t(x + 42, 57, dentro[i], ''));
      h += K.f(f, K.r(x + 20, 80, 44, 32, i === 2 ? 'fg' : 'fa', 8) + K.t(x + 42, 102, n, 'b'));
    });
    h += K.f(v.b, K.t(116, 102, '·', 'b tg')) + K.f(v.c, K.t(224, 102, '·', 'b tg'));
    let d = '';
    for (let i = 0; i < 10; i++) d += K.r(22 + i * 30, 124, 26, 28, 'fa', 6) + K.t(35 + i * 30, 143, i, 's');
    return h + K.f(v.d, d) + K.t(170, 180, v.r, 'tg') + K.t(170, 206, v.s, 's tm');
  };

  // ============================================================================================ 1 · sumar o multiplicar
  const signos1 = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    ['banano', 'pera', 'uva', 'galleta', 'galleta'].forEach((n, i) => {
      const x = [12, 76, 140, 214, 278][i];
      h += K.f(i < 3 ? v.a : v.b, caja(K, x, 36, 56, 34, n, i < 3 ? 'fa' : 'fg', 's'));
    });
    h += K.f(v.q, K.l(282, 72, 330, 34, 'lf gr'));
    for (let g = 0; g < 3; g++) h += K.f(v.g, K.r(44 + g * 90, 86, 72, 34, 'fc', 12) + K.c(66 + g * 90, 103, 9, 'fA') + K.c(94 + g * 90, 103, 9, 'fA'));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.n, 's tg');
  };
  const helado = (v, K) => {
    let h = caja(K, 10, 14, 78, 36, '4 sabores', 'fa', 's') + caja(K, 104, 14, 78, 36, '2 tamaños', 'fa', 's') + caja(K, 198, 14, 78, 36, v.s > 0.5 ? '5 salsas' : '? salsas', 'fg', 's');
    h += K.t(96, 38, '·', 'b') + K.t(190, 38, '·', 'b') + K.f(v.tot, K.t(308, 38, '= 40', 'b'));
    for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) {
      h += K.f(f ? clip(v.k - f) : v.a, K.r(66 + c * 26, 64 + f * 24, 22, 18, f ? 'fg' : 'fa', 4));
    }
    return h + K.t(170, 208, v.r, 'tg');
  };
  const cosas = (v, K) => {
    let h = K.t(87, 20, 'las dos cosas: ·', 's to') + K.t(253, 20, 'una sola: +', 's tg');
    h += K.l(170, 30, 170, 156, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 34, 'buñuelo y café', 'fo', 's'));
    h += K.f(v.b, caja(K, 178, 32, 156, 34, 'buñuelo o café: uno', 'fg', 's'));
    h += K.f(v.c, caja(K, 6, 74, 156, 34, 'cine hoy y río mañana', 'fo', 's'));
    h += K.f(v.d, caja(K, 6, 116, 156, 34, 'libro, lápiz y regla', 'fo', 's'));
    return h + K.t(170, 186, v.r, 'tg');
  };
  const caminos = (v, K) => {
    let h = '';
    [-16, 0, 16].forEach(d => { h += K.f(v.a, K.pl([[40, 108], [105, 82 + d], [170, 62]], 'la')); });
    [-26, -13, 0, 13, 26].forEach(d => { h += K.f(v.b, K.pl([[170, 62], [235, 86 + d], [300, 108]], 'lg')); });
    [150, 170].forEach(y => { h += K.f(v.d, K.pl([[40, 108], [95, y], [245, y], [300, 108]], 'lf')); });
    h += K.c(40, 108, 9, 'fA') + K.c(170, 62, 9, 'fG') + K.c(300, 108, 9, 'fF');
    h += K.t(26, 88, 'casa', 's') + K.t(170, 24, 'parque', 's') + K.t(308, 136, 'estadio', 's');
    h += K.f(v.a, K.t(82, 46, '3 calles', 's ta')) + K.f(v.b, K.t(272, 46, '5 calles', 's tg')) + K.f(v.d, K.t(170, 190, '2 avenidas directas', 's tf'));
    return h + K.t(170, 216, v.r, 'tg');
  };
  const claveRST = clave(['letra', 'otra letra', 'número'], ['R a V', 'R a V', '1 a 3'], ['5', '4', '3'], 1);
  const clavePar = clave(['rueda 1', 'rueda 2', 'rueda 3'], ['1 a 8', '1 a 8', 'solo pares'], ['8', '8', '4']);
  const luces = (v, K) => {
    const n = Math.max(1, ent(v.n)), m = 2 ** n;
    let h = '';
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 36, 12, 'fG');
    h += K.t(16, 20, `luces: ${n}`, 's tm', 'start');
    for (let i = 0; i < m; i++) {
      const x = 40 + (i % 4) * 68, y = 60 + Math.floor(i / 4) * 24;
      h += K.r(x, y, 58, 20, 'fc', 6);
      for (let j = 0; j < n; j++) h += K.c(x + 9 + j * 13, y + 10, 5, (i >> j) & 1 ? 'fG' : 'fn');
    }
    return h + K.t(170, 180, v.r, 'b') + K.t(170, 210, v.s, 's tg');
  };
  const soloLuces = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, 'meta: 128 maneras', 'tg');
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 62, 13, 'fG') + K.r(163 - (n - 1) * 17 + j * 34, 76, 14, 10, 'fc', 2);
    return h;
  };
  const siNo = (v, K) => {
    let h = K.t(170, 22, 'dos preguntas de sí o no', 'ta');
    ['sí, sí', 'sí, no', 'no, sí', 'no, no'].forEach((s, i) => {
      const x = 10 + i * 82;
      h += caja(K, x, 44, 74, 42, s, 'fc') + (i < 3 ? K.f(v.al, caja(K, x, 44, 74, 42, s, 'fo')) : K.f(v.nin, caja(K, x, 44, 74, 42, s, 'ff')));
    });
    h += K.f(v.al, K.t(133, 112, 'al menos un sí: 3', 's to')) + K.f(v.nin, K.t(293, 112, 'ningún sí: 1', 's tf'));
    return h + K.t(170, 146, v.r, 'b') + K.t(170, 176, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-1', {
    antes: [
      ['Desde cero: casos y signos',
        mira('Empecemos desde cero. **Contar casos** es averiguar de cuántas **maneras distintas** puede pasar algo. Para eso hay unos **signos**.',
          signos1, { a: 0, b: 0, g: 0, q: 0, t: 'cada manera distinta es un caso', r: '', n: '' }, 196, [
            ['Un caso es una de las maneras distintas en que puede pasar algo.', {}],
            ['Con 3 frutas, escoger una puede pasar de 3 maneras: son 3 casos.', { a: 1, t: '3 frutas: 3 casos' }],
            ['El signo + se lee «más» y junta: 3 frutas más 2 galletas son 5 cosas.', { b: 1, t: 'juntar', r: '3 + 2 = 5', n: '+ se lee «más»' }, '$3 + 2 = 5$'],
            ['El punto · se lee «por». Quiere decir grupos iguales: 3 grupos de 2.', { g: 1, t: '3 grupos de 2', r: '3 · 2 = 6', n: '· se lee «por»' }, '$3 \\cdot 2 = 6$'],
            ['El signo − se lee «menos» y quita: de 5 cosas, si quitas 1, quedan 4.', { g: 0, q: 1, t: 'quitar 1', r: '5 − 1 = 4', n: '− se lee «menos»' }, '$5 - 1 = 4$'],
            ['El signo ÷ se lee «entre» y deshace el «por»: 6 entre 3 grupos da 2.', { q: 0, g: 1, t: 'repartir', r: '6 ÷ 3 = 2', n: '÷ se lee «entre»' }, '$6 \\div 3 = 2$'],
            ['El signo = se lee «es igual a»: los dos lados valen lo mismo.', { t: 'los dos lados valen igual', r: '3 · 2 = 6', n: '= se lee «es igual a»' }],
          ], 'Más junta, por repite grupos, menos quita, entre reparte e igual dice que dos cosas valen lo mismo.'),
        casillas('Calcula cada cuenta.', [['5 + 8', '13'], ['5 · 8', '40'], ['40 ÷ 5', '8']], ['40', '3', '13', '45', '8'],
          'Más junta los dos números, por repite grupos y entre reparte en partes iguales.', '5 + 8 = 13, 5 · 8 = 40 y 40 ÷ 5 = 8.')],
    ],
    luego: {
      'Y multiplica': [['Paso a paso: el número que falta',
        mira('Un helado lleva **sabor, tamaño y salsa**. Con 4 sabores y 2 tamaños salen **40** helados. ¿Cuántas **salsas** hay?',
          helado, { a: 0, k: 1, s: 0, tot: 0, r: 'tres decisiones seguidas' }, 224, [
            ['Armar el helado son tres decisiones, y todas se hacen: se multiplica.', {}],
            ['Primero lo que ya se sabe: 4 sabores por 2 tamaños son 8 parejas.', { a: 1, r: '4 · 2 = 8' }, '$4 \\cdot 2 = 8$'],
            ['El problema dice que en total salen 40 helados distintos.', { tot: 1, r: 'en total: 40 helados' }],
            ['Cada salsa repite las 8 parejas una vez más: aquí van dos tandas.', { k: 2, r: 'una tanda de 8 por cada salsa' }],
            ['Falta el número que por 8 da 40. Se halla dividiendo: 40 entre 8.', { r: '8 · ? = 40' }, '$40 \\div 8 = 5$'],
            ['Caben justo 5 tandas: hay 5 salsas.', { k: 5, s: 1, r: '40 ÷ 8 = 5 salsas' }],
            ['Comprueba multiplicando las tres decisiones: 4 por 2 por 5 son 40.', { r: '4 · 2 · 5 = 40' }, '$4 \\cdot 2 \\cdot 5 = 40$'],
          ], 'Multiplica lo que conoces y divide el total entre ese resultado: sale la decisión que falta.'),
        enFila('Una bicicleta lleva **5** colores, **3** sillas y varios tipos de llanta: hay **45** modelos. Pon colores por sillas y las llantas.',
          ['color · silla', 'llantas'], ['8', '3', '40', '15', '5'], ['15', '3'],
          'Primero multiplica lo que conoces. Luego busca el número que por ese resultado da el total.', '$5 \\cdot 3 = 15$ y $45 \\div 15 = 3$.')],
      ],
      'O suma': [
        ['Paso a paso: ¿una cosa o varias?',
          mira('Antes de hacer la cuenta, lee la situación y pregunta: ¿al final hago **las dos cosas** o escojo **una sola**?',
            cosas, { a: 0, b: 0, c: 0, d: 0, r: '¿las dos o una sola?' }, 196, [
              ['La clave no está en los números, sino en lo que se hace con ellos.', {}],
              ['Llevarse un buñuelo y un café son dos elecciones: se multiplica.', { a: 1, r: 'dos elecciones: ·' }],
              ['Pedir un solo producto, buñuelo o café, es una elección: se suma.', { b: 1, r: 'una elección: +' }],
              ['Si pasan en días distintos, igual son dos elecciones: se multiplica.', { c: 1, r: 'dos días, dos elecciones' }],
              ['Tres elecciones seguidas también se multiplican, una tras otra.', { d: 1, r: 'tres elecciones: · y ·' }],
              ['No cuentes cuántas cosas se nombran: cuenta con cuántas te quedas.', { r: '¿con cuántas me quedo?' }],
            ], 'Si se hacen todas las elecciones, se multiplica; si se toma una sola entre varios grupos, se suma.'),
          toca('Toca las **dos** situaciones en que los números se **multiplican**.',
            ['Donar un solo juguete: un balón o un trompo', 'Elegir una camiseta y unos tenis', 'Pedir una sola bebida: un jugo o una gaseosa', 'Ir al museo temprano y al parque en la tarde'],
            [1, 3], 'En dos de ellas al final se tienen dos cosas o se hacen dos planes.', 'Camiseta y tenis, museo y parque: dos elecciones en cada una.')],
        ['Paso a paso: caminos con paradas',
          mira('Un viaje puede tener **tramos**: pedazos de camino que se recorren uno después del otro. ¿Cuántas maneras hay de llegar?',
            caminos, { a: 0, b: 0, d: 0, r: 'de la casa al estadio' }, 224, [
              ['Hay que ir de la casa al estadio. En la mitad queda un parque.', {}],
              ['De la casa al parque hay 3 calles. Del parque al estadio, 5.', { a: 1, b: 1, r: 'dos tramos seguidos' }],
              ['Pasando por el parque se hacen los dos tramos: 3 por 5 son 15.', { r: 'por el parque: 3 · 5 = 15' }, '$3 \\cdot 5 = 15$'],
              ['También hay 2 avenidas que van directo, sin pasar por el parque.', { d: 1, r: 'directo: 2' }],
              ['En un viaje se va por el parque o directo, no por ambos: se suma.', { r: 'uno u otro: se suma' }],
              ['En total hay 15 más 2: 17 maneras de llegar.', { r: '15 + 2 = 17 maneras' }, '$15 + 2 = 17$'],
            ], 'Tramos seguidos se multiplican; caminos entre los que se escoge se suman.'),
          enFila('Del colegio a la biblioteca: pasando por la plaza hay **4** calles y luego **3**; directo hay **6**. Pon cada cantidad y el total.',
            ['por la plaza', 'directo', 'en total'], ['7', '6', '72', '18', '12', '13'], ['12', '6', '18'],
            'Por la plaza se recorren los dos tramos. Al final escoges un lado u otro.', '$4 \\cdot 3 = 12$, directo 6 y $12 + 6 = 18$.')],
        ['Paso a paso: casillas sin repetir',
          mira('Una **clave** se cuenta casilla por casilla: se escribe cuántas opciones caben en cada una y luego se **multiplica**.',
            claveRST, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'una casilla por cada decisión', s: '' }, 218, [
              ['Cada casilla de la clave es una decisión, y todas se llenan.', {}],
              ['Dígitos son los signos 0, 1, 2 y así hasta 9. Con el cero son diez.', { d: 1, r: 'del 0 al 9 hay 10 dígitos' }],
              ['Ejemplo: dos letras distintas entre R, S, T, U y V, y un número del 1 al 3.', { d: 0, ej: 1, r: 'qué cabe en cada casilla' }],
              ['En la primera caben 5 letras. «Distintas» prohíbe repetir: en la segunda quedan 4.', { a: 1, b: 1, r: 'primero 5 y después 4' }],
              ['El número no choca con las letras: tiene sus 3 opciones.', { c: 1, r: 'número: 3' }],
              ['Se multiplican las tres casillas: 5 por 4 por 3 son 60 claves.', { r: '5 · 4 · 3 = 60 claves' }, '$5 \\cdot 4 \\cdot 3 = 60$'],
              ['Si dijera «se pueden repetir», la segunda tendría otra vez 5.', { rep: 1, r: 'repitiendo: 5 en la segunda', s: 'lee si deja repetir' }],
            ], 'Una casilla por decisión; sin repetir, la siguiente casilla del mismo tipo tiene una opción menos.'),
          enFila('Un casillero usa dos letras **distintas** entre M, N, P, Q, R, S y T, y un número del 1 al 4. Pon cada casilla y el total.',
            ['letra', 'otra', 'número', 'claves'], ['196', '6', '4', '17', '168', '7', '49'], ['7', '6', '4', '168'],
            'Cuenta las letras de la lista. La segunda no puede copiar a la primera; el número va aparte.', '$7 \\cdot 6 \\cdot 4 = 168$ claves.')],
        ['Paso a paso: duplicar y duplicar',
          mira('Cada **luz** puede estar prendida o apagada. ¿De cuántas maneras puede quedar un grupo de luces?',
            luces, { n: 1, r: '1 luz: 2 maneras', s: 'prendida o apagada' }, 224, [
              ['Con una sola luz hay 2 maneras: apagada o prendida.', {}],
              ['Con dos luces, cada estado de una va con cada estado de la otra.', { n: 2, r: '2 · 2 = 4', s: '4 maneras' }, '$2 \\cdot 2 = 4$'],
              ['Con tres, las 4 de antes salen con la nueva apagada y con ella prendida.', { n: 3, r: '2 · 2 · 2 = 8', s: '8 maneras' }, '$4 \\cdot 2 = 8$'],
              ['Cada luz nueva duplica, o sea multiplica por 2, lo que había.', { s: 'cada luz: el doble' }],
              ['2 · 2 · 2 se escribe corto 2³. El numerito dice cuántos doses se multiplican.', { r: '2³ = 8', s: '2³ es 2 · 2 · 2' }, '$2^3 = 8$'],
              ['Al revés: si hay 16 maneras, se multiplicaron cuatro doses. Son 4 luces.', { n: 4, r: '2⁴ = 16: son 4 luces', s: '2 · 2 · 2 · 2 = 16' }, '$2^4 = 16$'],
            ], 'Para saber cuántas luces hay, multiplica doses hasta llegar al total y cuenta cuántos usaste.'),
          xpHaz('dibujo', 'Un tablero de luces puede quedar de **128** maneras. Mueve el control hasta las **luces** que tiene.',
            { dib: soloLuces, v: { n: 1 }, metas: { n: 7 }, alto: 172, manijas: [{ k: 'n', min: 1, max: 9, paso: 1, et: 'luces' }],
              dice: () => 'Cada luz nueva duplica las maneras.', pista: 'Empieza en 2 con una luz y ve doblando; cuenta las luces que gastas hasta la meta.' },
            'Siete doses multiplicados dan 128: son 7 luces.')],
        ['Paso a paso: una casilla con regla',
          mira('A veces **una casilla** trae su propia regla. Esa casilla pierde opciones y las demás quedan **igual**.',
            clavePar, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'tres ruedas con números', s: '' }, 218, [
              ['Un candado tiene tres ruedas con los números del 1 al 8.', { ej: 1 }],
              ['La regla de este candado: la última rueda solo acepta números pares.', { r: 'la regla es de la última', s: 'pares: 2, 4, 6 y 8' }],
              ['La primera y la segunda no tienen regla: cada una tiene 8 opciones.', { a: 1, b: 1, r: 'sin regla: 8 y 8' }],
              ['La última se queda con 2, 4, 6 y 8: son 4 opciones.', { c: 1, r: 'con regla: 4' }],
              ['Se permite repetir, así que usar un número no le quita nada a otra rueda.', { r: 'repetir permitido', s: 'no se resta nada más' }],
              ['Se multiplica rueda por rueda: 8 por 8 por 4 son 256 claves.', { r: '8 · 8 · 4 = 256 claves' }, '$8 \\cdot 8 \\cdot 4 = 256$'],
              ['Otra regla común, «no puede ser 0», quita una sola opción a esa casilla.', { s: '«no puede ser 0»: una menos' }],
            ], 'Primero mira qué casilla tiene regla, cuenta sus opciones y después multiplica todas.'),
          casillas('Dos ruedas del 1 al 7, se puede repetir, y la **segunda** solo acepta **impares**. Completa.',
            [['opciones de la primera', '7'], ['opciones de la segunda', '4'], ['claves en total', '28']], ['4', '49', '28', '3', '7', '11'],
            'Cuenta los impares uno por uno: 1, 3 y los que siguen. La primera rueda no tiene regla.', 'La segunda tiene 1, 3, 5 y 7: $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: al menos uno': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar casos. Míralos despacio.',
          errores, cuatro([['sumar dos elecciones', 'multiplicarlas'], ['repetir si es distinto', 'quitar esa opción'], ['sumar y no restar', 'quitar los de ambos'], ['pasar del total', 'revisar el doble']]), 196, [
            ['Error 1: sumar cuando se hacen dos elecciones. Ahí se multiplica.', { f1: 1 }],
            ['Error 2: contar igual las casillas cuando el enunciado dice «distintos».', { f2: 1 }],
            ['Error 3: sumar dos grupos sin restar a quienes están en los dos.', { f3: 1 }],
            ['Error 4: dar un resultado mayor que todo lo que había. Algo se contó dos veces.', { f4: 1 }],
            ['Con las cifras 1, 2, 3 y 4, dos distintas dan 4 por 3: son 12 y no 16.', {}, '$4 \\cdot 3 = 12$'],
            ['Si dos grupos comparten gente, resta los repetidos una sola vez.', {}],
          ], 'Revisa si son dos elecciones o una, si se puede repetir y si alguien quedó contado dos veces.'),
        casillas('De **45** clientes, **28** compraron pan, **21** leche y **9** las dos cosas. Completa.',
          [['solo pan', '19'], ['solo leche', '12'], ['ninguna de las dos', '5']], ['5', '28', '19', '4', '12'],
          'A cada grupo quítale los que están en ambos. Después mira cuántos clientes faltan por contar.', '$28 - 9 = 19$, $21 - 9 = 12$ y $45 - 19 - 12 - 9 = 5$.')],
      ],
    },
    previo: {
      'Más difícil: al menos uno': [['Antes: alguno y ninguno',
        mira('Pronto saldrá la frase «**al menos uno**». Entendamos qué quiere decir y cuál es su **contrario**.',
          siNo, { al: 0, nin: 0, r: '4 formas de responder', s: '2 · 2 = 4' }, 188, [
            ['Dos preguntas de sí o no se pueden responder de 2 por 2 maneras.', {}, '$2 \\cdot 2 = 4$'],
            ['«Al menos uno» quiere decir uno o más: con uno ya se cumple.', { al: 1, r: 'al menos un sí', s: 'uno, dos o más' }],
            ['Las tres primeras tienen al menos un «sí», aunque una tenga dos.', { r: '3 tienen algún sí' }],
            ['Lo contrario es «ninguno»: ni un solo «sí». Solo la última cumple eso.', { nin: 1, r: 'ningún sí: no, no', s: 'el contrario' }],
            ['Juntas completan todo: las 4 formas menos la de ningún «sí» dejan 3.', { r: '4 − 1 = 3', s: 'todas − ninguno' }, '$4 - 1 = 3$'],
          ], '«Al menos uno» y «ninguno» son contrarios: juntos completan todos los casos.'),
        enFila('Ahora son **tres** preguntas de sí o no. Pon cuántas formas hay, cuántas sin ningún «sí» y cuántas con **al menos uno**.',
          ['formas', 'ningún sí', 'algún sí'], ['6', '1', '7', '9', '8', '3'], ['8', '1', '7'],
          'Cada pregunta nueva duplica las formas. Solo una forma es toda de «no».', '$2 \\cdot 2 \\cdot 2 = 8$, una es toda de «no» y $8 - 1 = 7$.')],
      ],
    },
    practica: {
      'Paso a paso: el número que falta': ['arbol-ramas'],
      'Paso a paso: ¿una cosa o varias?': ['se-multiplica'],
      'Paso a paso: caminos con paradas': ['rutas-tramos'],
      'Paso a paso: casillas sin repetir': ['placa-casillas'],
      'Paso a paso: duplicar y duplicar': ['interruptores'],
      'Paso a paso: una casilla con regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar casillas, multiplicar elecciones seguidas, sumar caminos aparte y restar lo que se contó dos veces.',
  });

  // ============================================================================================ 2 · permutaciones y combinaciones
  const oficios = (v, K) => {
    let h = '';
    [105, 235].forEach((x, i) => { h += K.r(x - 42, 104, 84, 44, 'fc', 10) + K.t(x, 166, i ? 'trapea' : 'barre', 's tm'); });
    for (let i = 0; i < 5; i++) {
      const t = i === 0 ? clip(v.a) : i === 1 ? clip(v.b) : 0, x = mez(70 + i * 50, i ? 235 : 105, t), y = mez(36, 126, t);
      h += K.c(x, y, 15, i === 0 ? 'fa' : i === 1 ? 'fg' : 'fc') + K.t(x, y + 5, i + 1, '');
    }
    h += K.f(v.a, K.t(105, 92, '5 opciones', 's ta')) + K.f(v.b, K.t(235, 92, '4 opciones', 's tg'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const siete = puestos(['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º'], ['7', '6', '5', '4', '3', '2', '1']);
  const cuadros = puestos(['lugar 1', 'lugar 2', 'lugar 3', 'lugar 4'], ['8', '7', '6', '5']);
  const prueba = (v, K) => {
    const ficha = (x, y, s, tono) => caja(K, x - 34, y - 14, 68, 28, s, tono, 's');
    let h = K.t(90, 18, 'presidente', 's tm') + K.t(250, 18, 'vocero', 's tm') + K.r(48, 26, 84, 40, 'fc', 8) + K.r(208, 26, 84, 40, 'fc', 8);
    const a = clip(v.a), b = clip(v.b), salto = Math.sin(Math.PI * a) * 12;
    h += ficha(mez(90, 250, a), 46 - salto, 'Ana', 'fa') + ficha(mez(250, 90, a), 46 + salto, 'Luis', 'fg');
    h += K.f(v.va, K.t(170, 86, 'al cambiar: otro resultado', 's tf'));
    const s2 = Math.sin(Math.PI * b) * 12;
    h += K.r(70, 100, 200, 52, 'fc', 24) + ficha(mez(120, 220, b), 126 - s2, 'atlas', 'fa') + ficha(mez(220, 120, b), 126 + s2, 'novela', 'fg');
    h += K.f(v.vb, K.t(170, 176, 'al cambiar: llevas lo mismo', 's to'));
    return h + K.t(170, 206, v.r, 'tg');
  };
  const premios = (v, K) => {
    let h = '';
    const usados = [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 9; i++) h += K.c(34 + i * 34, 34, 14, i < usados ? 'fn d' : 'fa') + K.t(34 + i * 34, 39, i + 1, 's');
    [[v.a, 80, '9', '1.º premio', 'fg'], [v.b, 170, '8', '2.º premio', 'fa'], [v.c, 260, '7', '3.º premio', 'ff']].forEach(([f, x, n, rot, tono]) => {
      h += K.r(x - 36, 74, 72, 48, 'fc', 8) + K.f(f, K.r(x - 36, 74, 72, 48, tono, 8) + K.t(x, 105, n, 'b')) + K.t(x, 140, rot, 's tm');
    });
    h += K.f(v.b, K.t(125, 105, '·', 'b')) + K.f(v.c, K.t(215, 105, '·', 'b'));
    return h + K.t(170, 168, v.r, 'b') + K.t(170, 196, v.s, 's tg');
  };
  const buscar = tablero([['la meta', '132 maneras', 'fg'], ['10 personas', '10 · 9 = 90: falta', 'ff'], ['11 personas', '11 · 10 = 110: falta', 'ff'], ['12 personas', '12 · 11 = 132: es', 'fo']]);
  const veces = tablero([['2 personas', '2 · 1 = 2 órdenes'], ['3 personas', '3 · 2 · 1 = 6 órdenes'], ['4 personas', '4 · 3 · 2 · 1 = 24 órdenes'], ['los grupos', 'con orden ÷ veces', 'fo']]);
  const juntar = (v, K) => {
    let h = K.t(170, 20, '9 poemas, se publican 3', 'ta') + K.f(v.a, K.t(170, 48, 'con orden: 9 · 8 · 7 = 504', ''));
    ['PQR', 'PRQ', 'QPR', 'QRP', 'RPQ', 'RQP'].forEach((s, i) => { h += K.f(clip(v.b * 6 - i), caja(K, 13 + i * 53, 62, 49, 28, s, v.c > 0.5 ? 'fa' : 'fc', 's')); });
    h += K.f(v.c, `<rect class="xl lg d gr" x="7" y="56" width="327" height="40" rx="14"/>` + K.t(170, 116, 'los mismos 3 poemas: 6 veces', 's tg'));
    h += K.f(v.d, K.t(170, 150, '504 ÷ 6 = 84', 'b to'));
    return h + K.t(170, 180, v.r, 's tm');
  };

  xpDetalla('icf-ma-azar-2', {
    antes: [
      ['Desde cero: puestos y decisiones',
        mira('Empecemos desde cero. Un **puesto** es un lugar que hay que llenar: una silla, un cargo o una posición en una fila.',
          oficios, { a: 0, b: 0, r: 'dos puestos por llenar' }, 210, [
            ['Aquí hay 5 voluntarios y dos puestos: quien barre y quien trapea.', {}],
            ['Llenar un puesto es tomar una decisión: ¿quién va ahí?', { r: 'un puesto, una decisión' }],
            ['Para barrer sirve cualquiera: hay 5 opciones.', { a: 1, r: 'primero: 5 opciones' }],
            ['Para trapear quedan 4, porque quien barre ya está ocupado.', { b: 1, r: 'después: 4 opciones' }],
            ['Son decisiones seguidas, así que se multiplican con el punto, «por».', { r: '5 · 4' }],
            ['5 por 4 son 20 maneras de repartir los dos oficios.', { r: '5 · 4 = 20 maneras' }, '$5 \\cdot 4 = 20$'],
            ['Como nadie ocupa dos puestos, las opciones bajan de una en una.', { r: 'nadie repite: baja de a 1' }],
          ], 'Cada puesto es una decisión; si nadie repite, el siguiente tiene una opción menos.'),
        casillas('Entre **12** personas se eligen quien cocina y quien lava, y nadie hace las dos cosas. Completa.',
          [['opciones para cocinar', '12'], ['opciones para lavar', '11'], ['maneras en total', '132']], ['144', '11', '132', '23', '12'],
          'Después de elegir a quien cocina, esa persona ya no está disponible.', '$12 \\cdot 11 = 132$ maneras.')],
    ],
    luego: {
      'Desde cero: ordenar en fila': [['Paso a paso: la fila completa',
        mira('Cuando se acomodan **todas** las cosas en fila, hay tantos puestos como cosas. Llenemos **7** puestos despacio.',
          siete, { k: 0, r: '7 cuadernos, 7 puestos', s: '' }, 172, [
            ['Hay 7 cuadernos distintos y un estante con 7 puestos.', {}],
            ['En el primer puesto sirven los 7; en el segundo, los 6 que quedan.', { k: 2, r: '7 y luego 6' }],
            ['Siguen 5, 4, 3 y 2: cada puesto gasta un cuaderno.', { k: 6, r: 'baja de uno en uno' }],
            ['En el último queda 1: solo hay una manera de llenarlo.', { k: 7, r: 'el último: 1' }],
            ['Se multiplica por partes: 42, luego 210, 840 y 2 520.', { r: '7 · 6 = 42, 42 · 5 = 210', s: '210 · 4 = 840, 840 · 3 = 2 520' }],
            ['Por 2 da 5 040, y multiplicar por 1 no cambia nada.', { r: '2 520 · 2 = 5 040', s: 'por 1 queda igual' }, '$2\\,520 \\cdot 2 = 5\\,040$'],
            ['A toda esa cadena se le llama 7 factorial y se escribe 7!.', { r: '7! = 5 040', s: 'se lee «7 factorial»' }, '$7! = 5\\,040$'],
          ], 'En una fila con todas las cosas se multiplica desde la cantidad que hay hasta llegar a 1.'),
        enFila('**Seis** bailarines entran en fila, uno por puesto. ¿Cuántas opciones quedan en el **tercer** puesto y en el **último**?',
          ['tercer puesto', 'último'], ['6', '1', '3', '4', '2'], ['4', '1'],
          'Ve restando: antes del tercero ya pasaron dos bailarines.', 'Para el tercero quedan 4 y para el último, 1.')],
      ],
      '¿Importa el orden?': [['Paso a paso: la prueba del cambio',
        mira('Para saber si **importa el orden** hay una prueba: arma un resultado, **cambia dos de lugar** y compara.',
          prueba, { a: 0, b: 0, va: 0, vb: 0, r: 'cambia dos y compara' }, 220, [
            ['Primer caso: Ana queda de presidenta y Luis de vocero.', {}],
            ['Cambiemos: ahora preside Luis y habla Ana. Es otro resultado.', { a: 1, va: 1, r: 'otro resultado' }],
            ['Entonces el orden importa: hay cargos o puestos distintos.', { r: 'cargos distintos: importa' }],
            ['Segundo caso: sacas de la biblioteca un atlas y una novela. Cambiémoslos.', { r: 'ahora, los libros' }],
            ['Te llevas exactamente los mismos libros: no pasó nada nuevo.', { b: 1, vb: 1, r: 'el mismo resultado' }],
            ['Cuando todos cumplen el mismo papel, el orden no importa.', { r: 'mismo papel: no importa' }],
            ['Palabras como «turno» o «puesto» avisan, pero haz siempre el cambio.', { r: 'ante la duda, cambia' }],
          ], 'Si al cambiar dos de lugar sale algo distinto, importa; si queda igual, no importa.'),
        toca('Toca las **dos** situaciones en que el orden **sí** importa.',
          ['Repartir los turnos del lunes y del martes', 'Dos vecinos que cargan juntos una mesa', 'Fijar a qué pueblo se va primero y a cuál después', 'Tres colores de témpera para llevar a clase'],
          [0, 2], 'Cambia dos de lugar en cada una y mira si alguien nota la diferencia.', 'Cambiar los turnos o el recorrido da otro resultado.')],
      ],
      'Con orden': [
        ['Paso a paso: tres premios distintos',
          mira('**Nueve** poemas compiten por tres premios distintos. Solo hay **3** puestos: no se llenan los demás.',
            premios, { a: 0, b: 0, c: 0, r: '9 poemas, 3 premios', s: '' }, 208, [
              ['Hay primero, segundo y tercer premio. Los otros poemas no reciben nada.', {}],
              ['Para el primer premio sirven los 9 poemas.', { a: 1, r: '9' }],
              ['Para el segundo quedan 8: el que ganó ya no puede repetir.', { b: 1, r: '9 · 8' }],
              ['Para el tercero quedan 7.', { c: 1, r: '9 · 8 · 7' }],
              ['9 por 8 son 72, y 72 por 7 son 504 maneras.', { r: '9 · 8 · 7 = 504', s: '72 · 7 = 504' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Se para en tres números porque son tres premios: no se baja hasta 1.', { s: 'tres premios, tres números' }],
              ['Y no se divide: si dos poemas cambian de premio, el resultado es otro.', { s: 'con premios no se divide' }],
            ], 'Con orden, multiplica tantos números como puestos haya, bajando de uno en uno.'),
          enFila('**Seis** danzas compiten por **cuatro** premios distintos. Pon las opciones de cada premio y el total.',
            ['1.º', '2.º', '3.º', '4.º', 'total'], ['18', '5', '360', '3', '6', '120', '4'], ['6', '5', '4', '3', '360'],
            'Son tantos números como premios, y cada premio entregado deja una danza menos.', '$6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$ maneras.')],
        ['Paso a paso: hallar cuántos eran',
          mira('Ahora **al revés**: se sabe cuántas maneras hay de elegir **monitor y secretario**, y falta saber cuántas personas son.',
            buscar, { f: 0, t: 'monitor y secretario', r: '' }, 232, [
              ['Son dos cargos distintos, así que no se divide nada.', {}],
              ['Hay 132 maneras. El total es un número por el que le sigue hacia abajo.', { f: 1, r: 'personas · (una menos)' }],
              ['Probemos con 10 personas: 10 por 9 son 90. Se queda corto.', { f: 2, r: 'hay que subir' }, '$10 \\cdot 9 = 90$'],
              ['Con 11 personas: 11 por 10 son 110. Todavía falta.', { f: 3 }, '$11 \\cdot 10 = 110$'],
              ['Con 12 personas: 12 por 11 son 132. Justo la meta.', { f: 4, r: 'son 12 personas' }, '$12 \\cdot 11 = 132$'],
              ['La respuesta es la cantidad de personas, el número mayor de la cuenta.', { r: 'respuesta: 12' }],
            ], 'Busca dos números seguidos que multiplicados den el total; el mayor es la cantidad de personas.'),
          enFila('Hay **182** maneras de elegir capitán y suplente. Pon cuántas **personas** son y cuántas quedan para **suplente**.',
            ['personas', 'para suplente'], ['12', '13', '91', '14', '180'], ['14', '13'],
            'Prueba con números mayores que 12 y multiplica cada uno por el anterior.', '$14 \\cdot 13 = 182$.')],
      ],
      'Sin orden se divide': [
        ['Paso a paso: grupos sin cargos',
          mira('Ahora de **9** poemas se escogen **3** para publicar, **sin premios**. Se hace en tres pasos.',
            juntar, { a: 0, b: 0, c: 0, d: 0, r: 'sin premios: el orden no importa' }, 192, [
              ['Los tres elegidos reciben lo mismo: es un grupo sin orden.', {}],
              ['Paso 1: cuenta como si importara el orden: 9 por 8 por 7, son 504.', { a: 1, r: 'paso 1: con orden' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Mira los poemas P, Q y R: en esa cuenta salieron en 6 órdenes.', { b: 1, r: 'paso 2: los repetidos' }],
              ['Pero son el mismo grupo. Tres cosas se ordenan de 3 · 2 · 1 maneras.', { c: 1, r: '3 · 2 · 1 = 6' }, '$3 \\cdot 2 \\cdot 1 = 6$'],
              ['Paso 3: como cada grupo se contó 6 veces, divide 504 entre 6.', { d: 1, r: 'paso 3: dividir' }, '$504 \\div 6 = 84$'],
              ['Son 84 grupos. Ojo: se divide entre 6, no entre 3.', { r: 'entre 6, no entre 3' }],
            ], 'Cuenta con orden, halla en cuántos órdenes sale un mismo grupo y divide.'),
          enFila('De **13** láminas se escogen **2** para regalar juntas. Pon las parejas con orden, las veces que se repite cada una y los grupos.',
            ['con orden', 'se repite', 'grupos'], ['26', '2', '312', '78', '156', '13'], ['156', '2', '78'],
            'Dos láminas se pueden nombrar empezando por cualquiera de las dos.', '$13 \\cdot 12 = 156$ y $156 \\div 2 = 78$.')],
        ['Paso a paso: escribir la solución',
          mira('Una solución se escribe por renglones. Primero lee si el enunciado pide **decidir el orden** de lo que se escoge.',
            cuadros, { k: 0, r: 'de 8 cuadros, 4 en fila', s: '' }, 172, [
              ['De 8 cuadros se escogen 4 y se cuelgan en orden en una pared.', {}],
              ['Como se decide qué va en cada lugar, el orden importa.', { s: 'importa: no se divide' }],
              ['Primer renglón: para el primer lugar hay 8 opciones.', { k: 1, r: 'primer lugar: 8' }],
              ['Segundo renglón: para los siguientes quedan 7, luego 6 y luego 5.', { k: 4, r: 'después: 7, 6 y 5' }],
              ['Último renglón: se multiplican los cuatro y salen 1 680.', { r: '8 · 7 · 6 · 5 = 1 680' }, '$8 \\cdot 7 \\cdot 6 \\cdot 5 = 1\\,680$'],
              ['No se divide: los mismos 4 cuadros en otro orden forman otra pared.', { s: 'otro orden, otra pared' }],
            ], 'Si se pide el orden, escribe las opciones de cada lugar, multiplícalas y no dividas.'),
          casillas('De **16** fotos se escogen una para la portada y otra para la contraportada. Completa.',
            [['opciones para la portada', '16'], ['opciones para la otra', '15'], ['maneras en total', '240']], ['120', '15', '240', '16', '31'],
            'Portada y contraportada son lugares distintos. La foto usada ya no se repite.', '$16 \\cdot 15 = 240$, sin dividir.')],
      ],
      'Más difícil: filas con condiciones': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar órdenes y grupos.',
          errores, cuatro([['sumar los puestos', 'multiplicarlos'], ['repetir a una persona', 'una opción menos'], ['dividir con cargos', 'solo si no hay orden'], ['no dividir en grupos', 'quitar repetidos']]), 196, [
            ['Error 1: sumar las opciones de los puestos. Se multiplican.', { f1: 1 }],
            ['Error 2: dejar que una misma persona llene dos puestos.', { f2: 1 }],
            ['Error 3: dividir cuando hay cargos o premios distintos.', { f3: 1 }],
            ['Error 4: contar parejas sin cargos como si hubiera orden.', { f4: 1 }],
            ['Con 18 personas, jefe y ayudante no son 18 + 17: son 18 por 17.', {}, '$18 \\cdot 17 = 306$'],
            ['Antes de dividir, cambia dos de lugar: si sale otra cosa, no dividas.', {}],
          ], 'Pregunta siempre si importa el orden: de eso depende que se divida o no.'),
        casillas('Hay **20** personas. Compara: elegir **capitán y suplente**, o elegir **dos que carguen juntos**.',
          [['capitán y suplente', '380'], ['dos que cargan juntos', '190']], ['39', '190', '400', '380', '760'],
          'En un caso cambiar los nombres da otro resultado; en el otro, no.', '$20 \\cdot 19 = 380$ y, sin orden, $380 \\div 2 = 190$.')],
      ],
    },
    previo: {
      'Sin orden se divide': [['Antes: veces repetidas',
        mira('Para contar **grupos** hay que usar **÷**, que se lee «entre», y saber en cuántos órdenes sale un mismo grupo.',
          veces, { f: 0, t: 'un mismo grupo, varios órdenes', r: '' }, 232, [
            ['Dividir es repartir en montones iguales: 12 fichas de a 2 son 6 montones.', {}, '$12 \\div 2 = 6$'],
            ['Una pareja, Sol y Luz, se puede nombrar de 2 maneras.', { f: 1 }, '$2 \\cdot 1 = 2$'],
            ['Tres personas se pueden nombrar de 6 maneras distintas.', { f: 2 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
            ['Con cuatro personas ya son 24 maneras de nombrar el mismo grupo.', { f: 3 }, '$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
            ['Si cuentas con orden, cada grupo aparece todas esas veces.', { r: 'cada grupo sale repetido' }],
            ['Para contar grupos, divide la cuenta con orden entre las veces repetidas.', { f: 4, r: 'así quedan los grupos' }],
          ], 'Un grupo de 2 se repite 2 veces; de 3, 6 veces; de 4, 24 veces.'),
        casillas('Calcula cada cuenta.', [['5 · 4 · 3 · 2 · 1', '120'], ['60 ÷ 2', '30'], ['72 ÷ 6', '12']], ['30', '15', '120', '12', '66', '20'],
          'La primera es una cadena que baja de uno en uno. Las otras reparten en montones iguales.', '120 órdenes; 60 ÷ 2 = 30 y 72 ÷ 6 = 12.')],
      ],
    },
    practica: {
      'Paso a paso: la fila completa': ['fila-factorial'],
      'Paso a paso: la prueba del cambio': ['orden-no-importa'],
      'Paso a paso: tres premios distintos': ['podio-puestos'],
      'Paso a paso: hallar cuántos eran': ['cuantos-candidatos'],
      'Paso a paso: grupos sin cargos': ['divide-ordenes'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Llenar puestos, probar si el orden importa, multiplicar bajando y dividir los grupos repetidos.',
  });

  // ============================================================================================ 3 · probabilidad simple
  const partes = (v, K) => {
    const n = Math.max(1, ent(v.n)), w = 280 / n;
    let h = K.t(170, 20, 'una barra en partes iguales', 's tm');
    for (let i = 0; i < n; i++) h += K.r(30 + i * w, 32, w - 3, 42, i < ent(v.k) ? 'fA' : 'fc', 6);
    return h + K.t(170, 106, v.a, 'b') + K.t(170, 138, v.b, 'ta') + K.t(170, 166, v.c, 's tg');
  };
  const escala = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.f(v.d, K.c(44 + (i % 10) * 28, 24 + Math.floor(i / 10) * 26, 10, i < ent(v.k) ? 'fG' : 'fc'));
    h += K.l(30, 112, 310, 112, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(30 + i * 28, i % 5 ? 107 : 103, 30 + i * 28, i % 5 ? 117 : 121, 'lm');
    h += K.t(30, 138, '0', '') + K.t(170, 138, '0.5', '') + K.t(310, 138, '1', '') + K.f(v.p, K.t(58, 138, '0.1', 's ta') + K.t(114, 138, '0.3', 's ta') + K.t(142, 138, '0.4', 's ta'));
    h += K.f(v.q, K.c(30 + 280 * v.m, 112, 8, 'fF') + K.l(30 + 280 * v.m, 90, 30 + 280 * v.m, 102, 'lf gr') + K.t(30 + 280 * v.m, 84, '0.35', 's tf'));
    return h + K.t(170, 174, v.r, 'tg');
  };
  const tuEscala = (v, K) => {
    let h = K.t(170, 20, '20 canicas: 13 doradas', 'ta');
    for (let i = 0; i < 20; i++) h += K.c(44 + (i % 10) * 28, 40 + Math.floor(i / 10) * 24, 9, i < 13 ? 'fG' : 'fc');
    h += K.l(30, 122, 310, 122, 'gr');
    for (let i = 0; i <= 20; i++) h += K.l(30 + i * 14, i % 2 ? 119 : 115, 30 + i * 14, i % 2 ? 125 : 129, 'lm');
    h += K.t(30, 152, '0', '') + K.t(170, 152, '0.5', '') + K.t(310, 152, '1', '');
    return h + K.t(170, 180, `tu punto: ${Math.round(v.x * 100) / 100}`, 's tg');
  };
  const dosUrnas = (v, K) => {
    const n = ent(v.n);
    let h = K.f(v.a, K.t(170, 18, 'urna A: 4 naranjas de 16', 's'));
    for (let i = 0; i < 16; i++) h += K.f(v.a, K.c(40 + (i % 8) * 37, 36 + Math.floor(i / 8) * 22, 9, i < 4 ? 'ff' : 'fo'));
    h += K.l(20, 76, 320, 76, 'lm d') + K.f(v.b, K.t(170, 94, `urna B: ${n} bolas`, 's'));
    for (let i = 0; i < n; i++) h += K.f(v.b, K.c(40 + (i % 8) * 37, 112 + Math.floor(i / 8) * 22, 9, i < 6 ? 'ff' : 'fo'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const tuUrnas = (v, K) => {
    let h = K.t(170, 18, 'urna A: 5 naranjas de 8', 's');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 38, 10, i < 5 ? 'ff' : 'fo');
    h += K.l(20, 58, 320, 58, 'lm d') + K.t(170, 78, 'urna B: 10 naranjas y tus verdes', 's');
    for (let i = 0; i < 10 + ent(v.g); i++) h += K.c(40 + (i % 8) * 37, 98 + Math.floor(i / 8) * 24, 10, i < 10 ? 'ff' : 'fo');
    return h;
  };
  const doce = (v, K) => {
    let h = '';
    for (let i = 0; i < 12; i++) {
      const n = i + 1, x = 22 + (i % 6) * 50, y = 22 + Math.floor(i / 6) * 44;
      const on = Math.max(n % 2 === 0 ? v.p : 0, n % 4 === 0 ? v.m : 0, v.todas, n > 9 ? v.g : 0);
      h += caja(K, x, y, 44, 36, n, 'fc') + K.f(on, caja(K, x, y, 44, 36, n, 'fa'));
    }
    return h + K.t(170, 134, v.r, '') + K.t(170, 162, v.s, 's tg');
  };
  const dados = (v, K) => {
    let h = K.t(152, 16, 'filas: dado 1, columnas: dado 2', 's tm');
    for (let a = 1; a <= 6; a++) {
      h += K.t(92 + (a - 1) * 24, 36, a, 's tg') + K.t(66, 56 + (a - 1) * 24, a, 's ta');
      for (let b = 1; b <= 6; b++) {
        const x = 80 + (b - 1) * 24, y = 41 + (a - 1) * 24, s = a + b;
        const on = Math.max((a === 2 && b === 4) || (a === 4 && b === 2) ? v.par : 0, s === 6 ? v.s6 : 0, s === 11 ? v.s11 : 0, a > 4 && b > 4 ? v.g : 0);
        h += K.r(x, y, 22, 20, 'fc', 4) + K.f(on, K.r(x, y, 22, 20, 'fA', 4)) + (a === 3 && b === 3 ? K.f(v.t3, K.r(x, y, 22, 20, 'fG', 4)) : '');
      }
    }
    h += K.f(v.s6, K.t(282, 74, 'suma 6: 5', 's ta')) + K.f(v.s11, K.t(282, 104, 'suma 11: 2', 's tf')) + K.f(v.g, K.t(282, 134, 'ambos 5 o 6: 4', 's tg'));
    return h + K.t(170, 208, v.r, 'tg');
  };
  const completa = (v, K) => {
    const w = 280 * v.a;
    let h = K.r(30, 40, 280, 48, 'fc', 8);
    for (let i = 1; i < 8; i++) h += K.f(v.u, K.l(30 + i * 35, 40, 30 + i * 35, 88, 'lm'));
    h += K.r(30, 40, w, 48, 'fg', 8) + K.t(30 + w / 2, 112, v.x, 's tg') + K.t(30 + w + (280 - w) / 2, 28, v.y, 's ta');
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 172, v.s, 's tm');
  };
  const quince = (v, K) => {
    let h = '';
    for (let i = 0; i < 15; i++) {
      const x = 82 + (i % 5) * 44, y = 26 + Math.floor(i / 5) * 30;
      h += K.c(x, y, 11, i < 9 ? 'fa' : i < 13 ? 'ff' : 'fG') + (i < 9 ? K.f(v.x, K.l(x - 12, y + 12, x + 12, y - 12, 'lf gr')) : '');
    }
    return h + K.t(170, 132, v.a, '') + K.t(170, 160, v.b, 'ta') + K.t(170, 188, v.c, 'tg');
  };
  const comparar = (v, K) => {
    const n = Math.max(5, ent(v.n)), k = Math.round(n * 0.6);
    let h = K.t(170, 20, `urna A: ${k} doradas de ${n}`, 's');
    for (let i = 0; i < n; i++) h += K.r(30 + i * 280 / n, 30, 280 / n - 2, 30, i < k ? 'fG' : 'fc', 3);
    h += K.f(v.b, K.t(170, 86, 'urna B: 13 doradas de 20', 's'));
    for (let i = 0; i < 20; i++) h += K.f(v.b, K.r(30 + i * 14, 96, 12, 30, i < 13 ? 'fG' : 'fc', 3));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-3', {
    antes: [
      ['Desde cero: partes de un total',
        mira('Empecemos desde cero. Para medir qué tan fácil es algo se usan **partes de un total**: fracciones, decimales y porcentajes.',
          partes, { n: 4, k: 0, a: '4 partes iguales', b: '', c: '' }, 180, [
            ['Una barra se corta en 4 partes del mismo tamaño: ese es el total.', {}],
            ['Si pintas 3 de las 4, tienes la fracción 3/4, «tres de cuatro».', { k: 3, a: '3/4', b: '3 de 4' }, '$\\tfrac34$'],
            ['Arriba van las partes pintadas y abajo todas las partes. La raya es «entre».', { b: 'arriba pintadas, abajo todas', c: '3/4 es 3 ÷ 4' }],
            ['Al dividir 3 entre 4 sale 0.75: es el decimal de la misma parte.', { a: '3 ÷ 4 = 0.75', b: 'decimal', c: 'el punto separa las partes' }, '$3 \\div 4 = 0.75$'],
            ['Multiplicado por 100 es el porcentaje: 75 %, o sea 75 de cada 100.', { a: '75 %', b: '75 de cada 100', c: '0.75 · 100 = 75' }, '$0.75 \\cdot 100 = 75$'],
            ['Si cortas cada parte en dos, ves 6/8: la zona pintada es la misma.', { n: 8, k: 6, a: '6/8 = 3/4', b: 'la misma parte', c: '' }],
            ['Simplificar es dividir arriba y abajo entre el mismo número: aquí, 2.', { c: 'simplificar: ambos ÷ 2' }, '$\\tfrac68 = \\tfrac34$'],
          ], 'Una misma parte se escribe como fracción, como decimal o como porcentaje.'),
        casillas('Escribe la misma parte de otras formas.', [['7 ÷ 10', '0.7'], ['0.7 en porcentaje', '70 %'], ['10/16 simplificada', '5/8']], ['70 %', '7 %', '0.7', '5/8', '1.7', '4/8'],
          'Divide para el decimal, multiplica por 100 para el porcentaje y reparte arriba y abajo para simplificar.', '0.7 es 70 %, y 10/16 entre 2 es 5/8.')],
    ],
    luego: {
      'Favorables entre posibles': [
        ['Paso a paso: la escala de 0 a 1',
          mira('La probabilidad se puede marcar en una **escala**: una recta que va de **0** a **1** partida en pasos iguales.',
            escala, { d: 0, k: 0, p: 0, q: 0, m: 0, r: 'una recta de 0 a 1' }, 190, [
              ['En la punta izquierda está el 0 y en la derecha el 1.', {}],
              ['La recta tiene 10 pasos iguales y cada paso vale 0.1.', { p: 1, r: 'cada paso: 0.1' }],
              ['Una caja tiene 20 fichas y 7 son doradas: 7 favorables de 20.', { d: 1, k: 7, r: '7 de 20' }, '$\\tfrac{7}{20}$'],
              ['Para ponerla en la recta se divide 7 entre 20: sale 0.35.', { r: '7 ÷ 20 = 0.35' }, '$7 \\div 20 = 0.35$'],
              ['0.35 queda justo a la mitad entre 0.3 y 0.4.', { q: 1, m: 0.35, r: 'entre 0.3 y 0.4' }],
              ['Está antes de 0.5: sacar dorada es menos fácil que no sacarla.', { r: 'menos de la mitad' }],
            ], 'Divide favorables entre posibles y busca ese decimal en la recta de 0 a 1.'),
          xpHaz('dibujo', 'En una bolsa hay **20** canicas y **13** son doradas. Arrastra el punto hasta la probabilidad de sacar **dorada**.',
            { dib: tuEscala, v: { x: 0 }, metas: { x: 0.65 }, alto: 196,
              manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 10, en: v => [30 + 280 * v.x, 122], de: x => (x - 30) / 280 }],
              pista: 'Divide las doradas entre todas las canicas y busca ese decimal en la recta.' },
            '13 ÷ 20 = 0.65, un poco más de la mitad.')],
        ['Paso a paso: dos urnas parejas',
          mira('Una **urna** es una caja de la que se saca una bola sin mirar. Dos son **igual de probables** si la parte naranja es igual.',
            dosUrnas, { a: 0, b: 0, n: 6, r: '«igual de probable»' }, 210, [
              ['«Igual de probable» quiere decir que las dos urnas dan la misma fracción.', {}],
              ['La urna A tiene 4 naranjas entre 16 bolas, y simplificando es 1/4.', { a: 1, r: '4/16 = 1/4' }, '$\\tfrac{4}{16} = \\tfrac14$'],
              ['O sea que, de cada cuatro bolas, una es naranja.', { r: 'una de cada cuatro' }],
              ['La urna B solo tiene sus 6 naranjas. Deben ser la cuarta parte.', { b: 1, r: '6 deben ser 1/4' }],
              ['Si 6 es un cuarto, el total son cuatro veces 6: 24 bolas.', { n: 24, r: '6 · 4 = 24 bolas' }, '$6 \\cdot 4 = 24$'],
              ['Las 24 incluyen las naranjas, así que las verdes son 24 − 6 = 18.', { r: 'verdes: 24 − 6 = 18' }, '$24 - 6 = 18$'],
              ['Comprueba: 6 de 24 también es 1/4. Las dos urnas quedan parejas.', { r: '6/24 = 1/4' }, '$\\tfrac{6}{24} = \\tfrac14$'],
            ], 'Halla la fracción de la primera urna, busca el total de la otra y resta las que ya había.'),
          xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. Ponle **verdes** a la B, que tiene **10** naranjas, hasta que queden parejas.',
            { dib: tuUrnas, v: { g: 0 }, metas: { g: 6 }, alto: 204, manijas: [{ k: 'g', min: 0, max: 12, paso: 1, et: 'verdes en B' }],
              pista: 'Las naranjas de B son el doble que las de A. Piensa cuántas bolas debe tener B en total.' },
            '10 de 16 es lo mismo que 5 de 8: van 6 verdes.')],
      ],
      'De 0 a 1': [['Paso a paso: tarjetas numeradas',
        mira('Con tarjetas numeradas hay que saber qué es **par**, **impar**, **múltiplo**, **mayor que** y **menor que**.',
          doce, { p: 0, m: 0, todas: 0, g: 0, r: 'tarjetas del 1 al 12', s: '12 casos posibles' }, 176, [
            ['Se saca una tarjeta entre 12, todas igual de fáciles de salir.', {}],
            ['Par es el que se reparte en dos sin que sobre; impar, el que deja 1.', { p: 1, r: 'pares: 2, 4, 6, 8, 10, 12', s: 'los demás son impares' }],
            ['Múltiplo de 4 es lo que sale al contar de 4 en 4.', { p: 0, m: 1, r: 'múltiplos de 4: 4, 8, 12', s: 'contar de 4 en 4' }],
            ['Sirven 3 de 12: la probabilidad es 3/12, que es 1/4.', { s: '3/12 = 1/4' }, '$\\tfrac{3}{12} = \\tfrac14$'],
            ['Que salga el 15 no lo cumple ninguna: 0 de 12 es 0, algo imposible.', { m: 0, r: 'el 15: ninguna', s: '0/12 = 0' }],
            ['«Menor que 20» lo cumplen todas: 12 de 12 es 1, algo seguro.', { todas: 1, r: 'menor que 20: todas', s: '12/12 = 1' }],
            ['«Mayor que 9» no incluye al 9: sirven solo el 10, el 11 y el 12.', { todas: 0, g: 1, r: 'mayor que 9: 10, 11 y 12', s: '3 de 12' }],
          ], 'Marca las tarjetas que cumplen, cuéntalas y divide entre todas.'),
        enFila('Tarjetas del **1 al 8**. Pon la probabilidad de **múltiplo de 5**, de **menor que 4** y de que sea **del 1 al 8**.',
          ['múltiplo de 5', 'menor que 4', 'del 1 al 8'], ['4/8', '1', '3/8', '0', '1/8', '5'], ['1/8', '3/8', '1'],
          'Escribe los números del 1 al 8 y marca los que cumplen cada condición. El 4 no es menor que 4.', 'Sirve el 5; luego 1, 2 y 3; y al final las ocho.')],
      ],
      'Lo contrario y dos dados': [
        ['Paso a paso: la tabla de dos dados',
          mira('Con **dos dados** conviene una tabla. La pareja **(2, 4)** quiere decir 2 en el primer dado y 4 en el segundo.',
            dados, { par: 0, s6: 0, t3: 0, s11: 0, g: 0, r: 'cada casilla es una pareja' }, 222, [
              ['La tabla tiene 6 filas y 6 columnas: 36 parejas, todas igual de fáciles.', {}, '$6 \\cdot 6 = 36$'],
              ['(2, 4) y (4, 2) caen en casillas distintas: cuentan por separado.', { par: 1, r: '(2, 4) y (4, 2): dos casos' }],
              ['Para que sumen 6: (1, 5), (2, 4), (3, 3), (4, 2) y (5, 1).', { par: 0, s6: 1, r: 'suma 6: 5 parejas' }],
              ['La pareja doble (3, 3) tiene una sola casilla: se cuenta una vez.', { t3: 1, r: '(3, 3) una sola vez' }],
              ['Para que sumen 11 solo sirven (5, 6) y (6, 5): son 2 de 36.', { s6: 0, t3: 0, s11: 1, r: 'suma 11: 2 de 36' }],
              ['Los dos dados con 5 o 6: dos opciones en cada uno, 4 parejas.', { s11: 0, g: 1, r: '2 · 2 = 4 parejas' }, '$2 \\cdot 2 = 4$'],
              ['La probabilidad siempre va sobre las 36 parejas, como 4/36.', { r: 'favorables sobre 36' }, '$\\tfrac{4}{36}$'],
            ], 'Cuenta las casillas que cumplen y escribe ese número sobre 36.'),
          xpHaz('rejilla', 'Toca **todas** las parejas en que los dos dados **suman 8**. Filas: primer dado; columnas: segundo.',
            { f: 6, c: 6, cw: 40, ch: 30, izq: 40, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], meta: [11, 16, 21, 26, 31], unoAUno: true,
              pista: 'Recorre el primer dado del 1 al 6 y pregunta qué le falta para 8. La pareja volteada es otra.' },
            'Son (2, 6), (3, 5), (4, 4), (5, 3) y (6, 2): 5 de 36.')],
        ['Paso a paso: lo que falta',
          mira('Algo **pasa** o **no pasa**. Las dos probabilidades juntas son **todo**: 1, o también 100 %.',
            completa, { a: 0, u: 0, x: '', y: '', r: 'todo es 1', s: '' }, 188, [
              ['La barra entera es todo lo que puede ocurrir.', {}],
              ['Ese todo se escribe 1, o 8/8 si hay ocho partes, o 100 %.', { u: 1, r: '1 = 8/8 = 100 %' }],
              ['Si graniza con 3/8, no graniza con lo que falta: 5/8.', { a: 0.375, x: 'sí: 3/8', y: 'no: 5/8', r: '8/8 − 3/8 = 5/8' }, '$1 - \\tfrac38 = \\tfrac58$'],
              ['Si un tiro entra con 70 %, falla con 100 % menos 70 %: 30 %.', { u: 0, a: 0.7, x: 'entra: 70 %', y: 'falla: 30 %', r: '100 % − 70 % = 30 %' }],
              ['Lo contrario de «todos llegan» es «alguno no llega», no «nadie llega».', { r: 'todos / alguno no', s: 'son contrarios' }],
              ['Lo contrario de «ninguno» es «al menos uno». Si ninguno es 4/11, falta 7/11.', { a: 0.36, x: 'ninguno: 4/11', y: 'al menos uno: 7/11', r: '11/11 − 4/11 = 7/11', s: '' }, '$1 - \\tfrac{4}{11} = \\tfrac{7}{11}$'],
            ], 'La probabilidad de lo contrario es 1 menos la que ya conoces, o 100 % menos ella.'),
          casillas('Pon en cada renglón la probabilidad de lo **contrario**.',
            [['si pasa 4/7, no pasa', '3/7'], ['si acierta 65 %, falla', '35 %'], ['ninguno 5/12, alguno', '7/12']], ['35 %', '7/4', '3/7', '5/12', '7/12', '45 %'],
            'Piensa cuánto le falta a cada una para completar el todo.', '$\\tfrac77 - \\tfrac47$, 100 % − 65 % y $\\tfrac{12}{12} - \\tfrac{5}{12}$.')],
        ['Paso a paso: sumar los que sirven',
          mira('Cuando sirven **varias clases** a la vez, se resuelve en tres renglones: el **total**, los que **sirven** y la **fracción**.',
            quince, { x: 0, a: '', b: '', c: '' }, 202, [
              ['Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas.', {}],
              ['Renglón 1, el total: 9 más 4 más 2 son 15 canicas.', { a: '9 + 4 + 2 = 15' }, '$9 + 4 + 2 = 15$'],
              ['Piden naranja o dorada: las azules no sirven.', { x: 1, b: 'sirven naranjas o doradas' }],
              ['Renglón 2: sirven 4 naranjas más 2 doradas, que son 6.', { b: 'sirven: 4 + 2 = 6' }, '$4 + 2 = 6$'],
              ['Renglón 3: la probabilidad es 6 de 15.', { c: '6/15' }, '$\\tfrac{6}{15}$'],
              ['6 y 15 se pueden dividir entre 3: queda 2/5.', { c: '6/15 = 2/5' }, '$\\tfrac{6}{15} = \\tfrac25$'],
              ['«Que no sea azul» pide lo mismo. Revisa: 15/15 menos 9/15 da 6/15.', { b: '15/15 − 9/15 = 6/15' }],
            ], 'Suma el total, suma las clases que sirven, divide y simplifica.'),
          casillas('Hay **7** galletas de avena, **8** de coco y **5** de limón. Se quiere una **de coco o de limón**. Completa.',
            [['total de galletas', '20'], ['las que sirven', '13'], ['probabilidad', '13/20']], ['13', '7/20', '20', '13/20', '8', '15'],
            'Junta las tres clases para el total y solo las dos que se nombran para las que sirven.', '8 + 5 = 13, así que es 13 de 20.')],
      ],
      'Más difícil: casos igual de probables': [
        ['Paso a paso: comparar dos urnas',
          mira('¿En cuál urna es **más fácil** sacar dorada? No se decide contando doradas, sino comparando **qué parte** son.',
            comparar, { n: 5, b: 0, r: '¿cuál conviene?', s: '' }, 196, [
              ['La urna A tiene 3 doradas de 5 bolas.', {}],
              ['La urna B tiene 13 doradas de 20 bolas.', { b: 1, r: 'A: 3/5 y B: 13/20' }],
              ['Contar doradas no basta, porque las urnas tienen distinto tamaño.', { r: 'distinto tamaño' }],
              ['Para compararlas se ponen sobre el mismo total: A pasa a 20 partes.', { n: 20, r: '3/5 = 12/20', s: 'arriba y abajo por 4' }, '$\\tfrac35 = \\tfrac{12}{20}$'],
              ['Ahora es fácil: 13 de 20 es un poco más que 12 de 20.', { r: '13/20 es mayor que 12/20', s: 'conviene B' }],
              ['Con decimales sale igual: A es 0.6 y B es 0.65.', { r: '0.6 contra 0.65', s: 'conviene B' }, '$0.6 \\quad 0.65$'],
            ], 'Compara fracciones con el mismo total, o como decimales: gana la mayor.'),
          toca('Premio en la rifa A: **2** de 5 sobres. En la B: **5** de 10. En la C: **9** de 20. Subraya en cuál conviene sacar.',
            ['En la A', 'En la B', 'En la C', 'Da lo mismo en cualquiera'],
            [1], 'Escribe las tres rifas con el mismo número abajo antes de comparar.', 'Sobre 20 son 8, 10 y 9: gana la B.')],
        ['Errores que quitan puntos',
          mira('Estos son los **cuatro errores** más comunes en probabilidad.',
            errores, cuatro([['contar favorables', 'comparar fracciones'], ['dividir entre las otras', 'dividir entre todas'], ['dar más que 1', 'quedar entre 0 y 1'], ['creer que «ya toca»', 'cada vez empieza igual']]), 196, [
              ['Error 1: escoger la urna con más doradas sin mirar cuántas bolas tiene.', { f1: 1 }],
              ['Error 2: con 3 doradas y 7 azules, dorada es 3/10, no 3/7.', { f2: 1 }, '$\\tfrac{3}{10}$'],
              ['Error 3: responder 10/3. Una probabilidad nunca pasa de 1.', { f3: 1 }],
              ['Error 4: pensar que, tras varios sellos, la cara «ya tiene que salir».', { f4: 1 }],
              ['Antes de marcar, pregunta: ¿cuál es el total?, ¿cuáles sirven?', {}],
              ['Si te dan fracciones, compáralas con el mismo total o como decimales.', {}],
            ], 'Total de casos abajo, resultado entre 0 y 1 y comparación por la parte, no por la cantidad.'),
          casillas('Una bolsa tiene **2** fichas doradas y **6** azules. Completa.',
            [['sacar dorada', '1/4'], ['que no sea dorada', '3/4'], ['¿puede valer 5/4?', 'no']], ['3/4', 'sí', '1/3', '1/4', 'no'],
            'El total incluye los dos colores. Una probabilidad tiene un tope.', '2 de 8 es 1/4; lo contrario, 3/4; y nada pasa de 1.')],
      ],
    },
    practica: {
      'Paso a paso: la escala de 0 a 1': ['punto-escala'],
      'Paso a paso: dos urnas parejas': ['iguala-urnas'],
      'Paso a paso: tarjetas numeradas': ['cero-a-uno'],
      'Paso a paso: la tabla de dos dados': ['cuantas-parejas'],
      'Paso a paso: lo que falta': ['lo-que-falta'],
      'Paso a paso: sumar los que sirven': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar favorables y posibles, marcar de 0 a 1, usar la tabla de dados, restar lo contrario y comparar partes.',
  });

  // ============================================================================================ 4 · tablas y eventos dependientes
  const cuadrito = (v, K) => {
    let h = '';
    for (let i = 0; i < 3; i++) h += K.f(v.t, K.r(90 + i * 54, 40, 50, 60, i < 2 ? 'fa' : 'fc', 5));
    for (let f = 0; f < 2; f++) for (let c = 0; c < 4; c++) {
      const x = 90 + c * 40, y = 28 + f * 42;
      h += K.f(v.g, K.r(x, y, 38, 40, 'fc', 5)) + (c < 3 ? K.f(v.a, K.r(x, y, 38, 40, 'fa', 5)) : '');
      h += (c < 3 && !f ? K.f(v.b, K.r(x, y, 38, 40, 'fG', 5)) : '') + (c === 3 || f ? K.f(v.c, K.r(x, y, 38, 40, 'ff', 5)) : '');
    }
    return h + K.t(170, 142, v.r, 'b') + K.t(170, 170, v.s, 's tg');
  };
  const gorras = (v, K) => {
    let h = K.t(20, 20, 'niñas: 28 (con gorra: 12)', 's', 'start') + K.t(20, 82, 'niños: 20 (con gorra: 6)', 's', 'start');
    h += K.r(20, 28, 196, 32, 'fc', 6) + K.r(20, 90, 140, 32, 'fc', 6);
    h += K.f(v.m, K.r(20, 90, 140, 32, 'fa', 6)) + K.f(v.g, K.r(20, 28, 84, 32, 'fG', 6) + K.r(20, 90, 42, 32, 'fG', 6));
    h += K.f(v.s, K.r(104, 28, 112, 32, 'ff', 6) + K.r(62, 90, 98, 32, 'ff', 6)) + K.f(v.h, K.r(104, 28, 112, 32, 'ff', 6));
    h += K.l(104, 28, 104, 60, 'lm') + K.l(62, 90, 62, 122, 'lm');
    return h + K.t(170, 156, v.r, 'b') + K.t(170, 186, v.t, 's tg');
  };
  const arbol = (v, K) => {
    let h = K.f(v.a, K.l(30, 112, 130, 58, 'la gr') + K.l(30, 112, 130, 166, 'lg gr') + K.t(68, 72, '6/9', '') + K.t(68, 162, '3/9', ''));
    h += K.f(v.b, K.l(130, 58, 250, 32, 'la') + K.l(130, 58, 250, 84, 'lg') + K.t(184, 34, '5/8', '') + K.t(184, 90, '3/8', '') + K.c(250, 32, 9, 'fA') + K.c(250, 84, 9, 'fG') + K.t(266, 37, 'azul', 's', 'start') + K.t(266, 89, 'dorada', 's', 'start'));
    h += K.f(v.c, K.l(130, 166, 250, 140, 'la') + K.l(130, 166, 250, 192, 'lg') + K.t(184, 142, '6/8', '') + K.t(184, 198, '2/8', '') + K.c(250, 140, 9, 'fA') + K.c(250, 192, 9, 'fG') + K.t(266, 145, 'azul', 's', 'start') + K.t(266, 197, 'dorada', 's', 'start'));
    h += K.c(30, 112, 8, 'fk') + K.f(v.a, K.c(130, 58, 11, 'fA') + K.c(130, 166, 11, 'fG'));
    return h + K.t(170, 224, v.r, 'tg');
  };
  const sacar = (v, K) => {
    let h = K.t(170, 18, '3 doradas y 5 azules', 's tm');
    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 30, sale = i === 0 ? clip(v.q) : 0;
      h += K.f(sale, K.c(x, 40, 11, 'fn d')) + K.c(x, mez(40, 82, sale), 11, i < 3 ? 'fG' : 'fa');
    }
    h += K.f(v.q, K.t(120, 87, 'se queda afuera', 's tf', 'start')) + K.f(v.d, K.t(170, 87, 'vuelve a la bolsa', 's to'));
    return h + K.t(170, 120, v.a, '') + K.t(170, 150, v.b, 'b') + K.t(170, 180, v.r, 's tg');
  };
  const dosLados = (v, K) => {
    let h = K.t(87, 20, 'no cambia', 's to') + K.t(253, 20, 'sí cambia', 's tf') + K.l(170, 28, 170, 118, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 36, 'un dado, dos veces', 'fo', 's')) + K.f(v.b, caja(K, 178, 32, 156, 36, 'dos monitores', 'ff', 's'));
    h += K.f(v.c, caja(K, 6, 78, 156, 36, 'papelito que regresa', 'fo', 's')) + K.f(v.d, caja(K, 178, 78, 156, 36, 'dos galletas comidas', 'ff', 's'));
    return h + K.t(170, 148, v.r, '') + K.t(170, 176, v.s, 's tg');
  };
  const aro = (v, K) => {
    let h = K.t(130, 20, 'Ana sí', 's ta') + K.t(210, 20, 'Ana no: 3/4', 's tm') + K.t(100, 63, 'Beto sí', 's tg', 'end') + K.t(100, 135, 'Beto no: 3/5', 's tm', 'end');
    for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) {
      const x = 110 + c * 40, y = 30 + f * 28, ninguno = c > 0 && f > 1;
      h += K.r(x, y, 38, 26, 'fc', 4) + (c === 0 ? K.f(v.a, K.r(x, y, 38, 26, 'fa', 4)) : '') + (f < 2 ? K.f(v.b, K.r(x, y, 38, 26, 'fG', 4)) : '');
      h += ninguno ? K.f(v.n, K.r(x, y, 38, 26, 'ff', 4)) : K.f(v.al, K.r(x, y, 38, 26, 'fo', 4));
    }
    return h + K.t(170, 196, v.r, 'b') + K.t(170, 224, v.s, 's tg');
  };
  const club = (v, K) => {
    let h = K.t(20, 20, 'mujeres: 14', 's', 'start') + K.t(20, 76, 'hombres: 16', 's', 'start');
    [[14, 6, 28], [16, 4, 84]].forEach(([n, a, y], f) => {
      for (let i = 0; i < n; i++) {
        const x = 20 + i * 19;
        h += K.r(x, y, 16, 24, 'fc', 4) + (i < a ? K.f(v.a, K.r(x, y, 16, 24, 'fG', 4)) : K.f(f ? v.no : Math.max(v.no, v.m), K.r(x, y, 16, 24, !f && v.m > 0.5 ? 'fo' : 'fa', 4)));
      }
    });
    h += K.f(v.a, K.t(320, 20, 'dorado: juega ajedrez', 's tg', 'end'));
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 174, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-4', {
    antes: [
      ['Desde cero: partes de partes',
        mira('Empecemos desde cero. En este tema se usan **fracciones**: hay que saber **multiplicarlas**, **simplificarlas** y restarlas de 1.',
          cuadrito, { t: 1, g: 0, a: 0, b: 0, c: 0, r: '2/3', s: 'de 3 partes iguales, 2' }, 180, [
            ['La fracción 2/3 dice: de 3 partes iguales, toma 2.', {}],
            ['Ahora un cuadro de 8 partes con 3 de sus 4 columnas pintadas: es 3/4.', { t: 0, g: 1, a: 1, r: '3/4', s: '3 de 4 columnas' }],
            ['La mitad de esos 3/4 es la fila de arriba de lo pintado.', { b: 1, r: '1/2 de 3/4', s: '«de» se vuelve «por»' }],
            ['Se multiplica arriba con arriba y abajo con abajo: quedan 3 de 8.', { r: '1/2 · 3/4 = 3/8', s: '1 · 3 = 3 y 2 · 4 = 8' }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
            ['El todo es 1, aquí 8/8. Lo que no es esa parte son 5/8.', { c: 1, r: '1 − 3/8 = 5/8', s: 'lo que falta para el todo' }, '$1 - \\tfrac38 = \\tfrac58$'],
            ['Simplificar es dividir arriba y abajo entre lo mismo: 8/14 es 4/7.', { r: '8/14 = 4/7', s: 'los dos entre 2' }, '$\\tfrac{8}{14} = \\tfrac47$'],
            ['«Entre los de la noche» quiere decir que abajo van solo los de la noche.', { r: 'entre los de noche', s: 'cambia el número de abajo' }],
          ], 'Para multiplicar fracciones, arriba con arriba y abajo con abajo; para lo contrario, resta de 1.'),
        casillas('Calcula cada resultado.', [['2/3 · 4/7', '8/21'], ['6/21 simplificada', '2/7'], ['1 − 4/9', '5/9']], ['5/9', '6/10', '8/21', '2/7', '4/9', '3/7'],
          'Multiplica de frente, divide los dos números entre 3 y piensa el 1 como nueve novenos.', '$\\tfrac{2 \\cdot 4}{3 \\cdot 7} = \\tfrac{8}{21}$, $\\tfrac27$ y $\\tfrac59$.')],
    ],
    luego: {
      '¿Sobre quiénes?': [['Paso a paso: escoger entre todos',
        mira('Si la persona se escoge **entre todas**, abajo de la fracción va **todo el grupo**, aunque preguntes por una parte pequeña.',
          gorras, { m: 0, g: 0, s: 0, h: 0, r: '28 + 20 = 48', t: 'personas en total' }, 198, [
            ['Hay 28 niñas y 20 niños: en total, 48 personas.', {}, '$28 + 20 = 48$'],
            ['Usan gorra 12 niñas y 6 niños. Se escoge una persona entre todas.', { g: 1, r: 'abajo siempre 48' }],
            ['Que sea niño: 20 de 48. Dividiendo los dos entre 4 queda 5/12.', { g: 0, m: 1, r: '20/48 = 5/12', t: 'niño' }, '$\\tfrac{20}{48} = \\tfrac{5}{12}$'],
            ['Que no use gorra: usan 12 más 6, o sea 18; no usan 48 menos 18.', { m: 0, s: 1, r: '48 − 18 = 30', t: 'sin gorra, de los dos grupos' }, '$48 - 18 = 30$'],
            ['Entonces es 30 de 48, que dividiendo entre 6 queda 5/8.', { r: '30/48 = 5/8', t: 'sin gorra' }, '$\\tfrac{30}{48} = \\tfrac58$'],
            ['Niña sin gorra: de las 28 niñas quita las 12 que sí usan. Quedan 16.', { s: 0, h: 1, r: '28 − 12 = 16', t: 'niña sin gorra' }, '$28 - 12 = 16$'],
            ['Es 16 de 48, o sea 1/3: abajo siguen las 48 personas.', { r: '16/48 = 1/3', t: 'niña sin gorra' }, '$\\tfrac{16}{48} = \\tfrac13$'],
          ], 'Cuenta quiénes cumplen, sumando o restando grupos, y divide entre todas las personas.'),
        enFila('Hay **15** mujeres y **25** hombres. Van en bici **5** mujeres y **9** hombres. Escoge **entre todos** y completa.',
          ['mujer', 'sin bici', 'mujer en bici'], ['1/3', '1/8', '3/8', '3/5', '13/20', '7/20'], ['3/8', '13/20', '1/8'],
          'Suma primero a todas las personas. «Sin bici» son todas menos las que sí van en bici.', '15/40, 26/40 y 5/40, simplificadas.')],
      ],
      'Con o sin devolver': [
        ['Paso a paso: el árbol de la bolsa',
          mira('Un **árbol** dibuja dos pasos seguidos: cada **rama** es algo que puede salir y lleva escrita su probabilidad.',
            arbol, { a: 0, b: 0, c: 0, r: '6 azules y 3 doradas' }, 236, [
              ['La bolsa tiene 6 bolas azules y 3 doradas. Se sacan dos sin devolver.', {}],
              ['Primera rama: azul con 6 de 9 y dorada con 3 de 9.', { a: 1, r: 'primera vez: sobre 9' }],
              ['Si salió azul, quedan 5 azules y 3 doradas: 8 bolas.', { r: 'tras azul quedan 8' }],
              ['Desde ahí, azul vale 5/8 y dorada 3/8.', { b: 1, r: 'tras azul: 5/8 y 3/8' }],
              ['Si en cambio salió dorada, quedan 6 azules y 2 doradas: otra vez 8.', { r: 'tras dorada quedan 8' }],
              ['Desde esa rama, azul vale 6/8 y dorada 2/8.', { c: 1, r: 'tras dorada: 6/8 y 2/8' }],
              ['Revisa: las dos ramas que salen de un mismo punto suman 1.', { r: '5/8 + 3/8 = 8/8 = 1' }, '$\\tfrac58 + \\tfrac38 = 1$'],
            ], 'En la segunda rama hay una bola menos en total, y una menos del color que ya salió.'),
          xpHaz('fichas', 'Ahora son **7** azules y **4** doradas, **sin devolver**. Pon la probabilidad de cada segunda rama.',
            { slots: [{ x: 90, y: 24, w: 90, et: 'azul tras azul' }, { x: 250, y: 24, w: 90, et: 'dorada tras azul' }, { x: 90, y: 94, w: 90, et: 'azul tras dorada' }, { x: 250, y: 94, w: 90, et: 'dorada tras dorada' }],
              fichas: ['3/10', '7/11', '4/10', '6/10', '4/11', '7/10'], meta: ['6/10', '4/10', '7/10', '3/10'], alto: 134,
              pista: 'Había 11 bolas y ya salió una. Resta solo del color que salió.' },
            'Quedan 10 bolas: 6 y 4 tras azul; 7 y 3 tras dorada.')],
        ['Paso a paso: dos veces seguidas',
          mira('Para que pasen **dos cosas seguidas** se multiplica la primera probabilidad por la segunda. Ojo a si **se devuelve**.',
            sacar, { q: 0, d: 0, a: 'dos bolas, una tras otra', b: '', r: '' }, 192, [
              ['Queremos dos doradas seguidas, sacando de esta bolsa.', {}],
              ['La primera dorada: 3 de las 8 bolas.', { a: 'primera dorada: 3/8' }, '$\\tfrac38$'],
              ['Si se devuelve, la bolsa queda igual y la segunda vuelve a ser 3/8.', { d: 1, a: 'segunda, devolviendo: 3/8' }],
              ['Entonces las dos son 3/8 por 3/8: arriba 9 y abajo 64.', { b: '3/8 · 3/8 = 9/64', r: 'devolviendo' }, '$\\tfrac38 \\cdot \\tfrac38 = \\tfrac{9}{64}$'],
              ['Sin devolver, la dorada que salió falta: quedan 2 doradas de 7 bolas.', { d: 0, q: 1, a: 'segunda, sin devolver: 2/7', b: '', r: '' }, '$\\tfrac27$'],
              ['Las dos son 3/8 por 2/7: sale 6/56, que dividido entre 2 es 3/28.', { b: '3/8 · 2/7 = 3/28', r: 'sin devolver' }, '$\\tfrac38 \\cdot \\tfrac27 = \\tfrac{3}{28}$'],
              ['Si lo segundo es de otro color, cuenta cuántas de ese color quedan.', { r: 'cuenta el color que se pide' }],
            ], 'Devolviendo, la bolsa no cambia; sin devolver, la segunda fracción se calcula con lo que queda.'),
          casillas('Hay **3** fichas rojas y **4** blancas. Se quiere **roja y después blanca**. Completa.',
            [['blanca, devolviendo', '4/7'], ['blanca, sin devolver', '2/3'], ['las dos, devolviendo', '12/49'], ['las dos, sin devolver', '2/7']], ['2/7', '4/7', '12/49', '7/49', '2/3', '3/7'],
            'Mira qué queda en la caja antes del segundo turno y luego multiplica con la primera.', '3/7 · 4/7 = 12/49, y 3/7 · 4/6 = 2/7.')],
        ['Paso a paso: ¿cambia o no cambia?',
          mira('Dos cosas son **independientes** cuando lo primero que pasa **no cambia** la probabilidad de lo segundo.',
            dosLados, { a: 0, b: 0, c: 0, d: 0, r: '¿lo primero cambia lo segundo?', s: '' }, 188, [
              ['La pregunta es siempre: la segunda vez, ¿hay los mismos casos?', {}],
              ['Tirar un dado dos veces: el segundo tiro tiene las mismas 6 caras.', { a: 1, r: 'mismos casos', s: 'independientes' }],
              ['Dos monitores del curso: para el segundo hay uno menos. Eso es ser dependientes.', { b: 1, r: 'cambian los casos', s: 'dependientes' }],
              ['Sacar un papelito, anotarlo y meterlo otra vez: la bolsa queda igual.', { c: 1, r: 'regresa: todo igual', s: 'independientes' }],
              ['Comerse dos galletas de una caja: la primera ya no puede volver a salir.', { d: 1, r: 'no regresa: cambia', s: 'dependientes' }],
              ['Si dependen, igual se multiplica, pero con la segunda ya cambiada.', { r: 'cambiada: otra fracción', s: 'dependientes' }],
            ], 'Son independientes si la segunda vez hay exactamente los mismos casos que la primera.'),
          toca('Toca las **dos** en que lo primero **no cambia** lo segundo.',
            ['Repartir dos turnos sin repetir persona', 'Lanzar un dado y después una moneda', 'Prestar dos libros de un estante, uno tras otro', 'Sacar una ficha, regresarla, revolver y sacar otra'],
            [1, 3], 'En dos de ellas algo se gasta y no vuelve.', 'El dado no toca la moneda, y la ficha regresa.')],
      ],
      'Al menos uno': [
        ['Paso a paso: que fallen los dos',
          mira('Dos personas lanzan **cada una por su lado**. Para saber si **alguna** acierta, primero se calcula que **fallen las dos**.',
            aro, { a: 0, b: 0, n: 0, al: 0, r: '4 · 5 = 20 casillas', s: '' }, 236, [
              ['Ana encesta con 1/4: una columna de cuatro. Beto con 2/5: dos filas de cinco.', { a: 1, b: 1, r: 'aciertos: 1/4 y 2/5' }],
              ['Fallar es lo contrario: Ana falla con 3/4 y Beto con 3/5.', { r: 'fallos: 3/4 y 3/5' }, '$1 - \\tfrac14 = \\tfrac34$'],
              ['Las casillas donde fallan los dos son 9 de las 20.', { n: 1, r: '3/4 · 3/5 = 9/20', s: 'fallan los dos' }, '$\\tfrac34 \\cdot \\tfrac35 = \\tfrac{9}{20}$'],
              ['«Alguno acierta» son todas las demás casillas.', { a: 0, b: 0, al: 1, r: 'alguno: lo demás', s: 'todo menos «fallan los dos»' }],
              ['Se resta del todo, que es 20/20, y quedan 11/20.', { r: '20/20 − 9/20 = 11/20', s: 'al menos uno acierta' }, '$1 - \\tfrac{9}{20} = \\tfrac{11}{20}$'],
              ['No sumes 1/4 y 2/5: contarías dos veces las casillas donde aciertan ambos.', { al: 0, a: 1, b: 1, r: 'no se suman', s: 'la esquina se repite' }],
            ], 'Alguno acierta = 1 menos (falla el primero por falla el segundo).'),
          enFila('Dos timbres suenan con **1/2** y **2/7**, cada uno por su lado. Pon que **fallen** ambos, que suene **alguno** y que **suenen** ambos.',
            ['fallan ambos', 'alguno', 'suenan ambos'], ['11/14', '1/7', '9/14', '1/2', '5/14', '2/7'], ['5/14', '9/14', '1/7'],
            'Para los fallos usa lo contrario de cada uno. Para que suenen ambos, multiplica los aciertos.', '$\\tfrac12 \\cdot \\tfrac57 = \\tfrac{5}{14}$, alguno $\\tfrac{9}{14}$ y ambos $\\tfrac12 \\cdot \\tfrac27 = \\tfrac17$.')],
        ['Paso a paso: escoger dentro de un grupo',
          mira('En un club hay **14** mujeres y **16** hombres; juegan ajedrez **6** mujeres y **4** hombres. Escojamos entre quienes **no** juegan.',
            club, { a: 0, no: 0, m: 0, r: '14 y 16 personas', s: '' }, 190, [
              ['Pinta primero a quienes juegan ajedrez: 6 mujeres y 4 hombres.', { a: 1, r: 'juegan: 6 y 4' }],
              ['La elección es solo entre quienes no juegan. Ese es el nuevo total.', { no: 1, r: 'entre quienes no juegan' }],
              ['No juegan 14 − 6 = 8 mujeres y 16 − 4 = 12 hombres.', { r: '8 mujeres y 12 hombres' }, '$14 - 6 = 8$'],
              ['Renglón 1: el grupo tiene 8 más 12, o sea 20 personas.', { r: 'total: 8 + 12 = 20' }, '$8 + 12 = 20$'],
              ['Renglón 2: queremos que sea mujer; dentro del grupo hay 8.', { m: 1, r: 'sirven: 8', s: 'mujeres que no juegan' }],
              ['Renglón 3: 8 de 20, que dividiendo entre 4 es 2/5.', { r: '8/20 = 2/5', s: 'los 30 del club no van abajo' }, '$\\tfrac{8}{20} = \\tfrac25$'],
            ], 'La frase «entre quienes…» fija el total; después se cuenta cuántos de ese grupo sirven.'),
          casillas('Hay **20** niñas y **15** niños varones; llevan lonchera **7** niñas y **5** niños. Se escoge **entre los varones**. Probabilidad de **lonchera**.',
            [['total del grupo', '15'], ['llevan lonchera', '5'], ['probabilidad de lonchera', '1/3']], ['5', '35', '1/7', '15', '1/3', '12'],
            'Solo cuenta el grupo que se nombra al escoger; lo demás no entra.', 'Entre los 15 niños, 5: es 1/3.')],
      ],
      'Más difícil: completar la tabla': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tablas y dos cosas seguidas.',
          errores, cuatro([['bajar solo arriba', 'bajar arriba y abajo'], ['dividir entre todos', 'entre el grupo dicho'], ['sumar dos seguidos', 'multiplicarlos'], ['sumar los aciertos', '1 − fallan todos']]), 196, [
            ['Error 1: sin devolver, restar 1 arriba y olvidar restar 1 también abajo.', { f1: 1 }],
            ['Error 2: usar todo el grupo cuando se escoge solo entre algunos.', { f2: 1 }],
            ['Error 3: sumar las probabilidades de dos cosas seguidas.', { f3: 1 }],
            ['Error 4: sumar aciertos para saber si alguno acierta.', { f4: 1 }],
            ['Moneda y dado: cara y un 6 son 1/2 por 1/6, que da 1/12.', {}, '$\\tfrac12 \\cdot \\tfrac16 = \\tfrac{1}{12}$'],
            ['Sumar daría 4/6: lograr las dos no puede ser más fácil que solo la cara.', {}],
          ], 'Revisa el total de cada paso y recuerda que dos cosas seguidas se multiplican.'),
        casillas('Hay **5** doradas y **4** azules. Se sacan dos **sin devolver**: primero **azul** y después **dorada**.',
          [['primera azul', '4/9'], ['segunda dorada', '5/8'], ['en ese orden', '5/18']], ['5/9', '5/8', '5/18', '4/9', '20/81'],
          'Después de la primera hay una bola menos, pero las doradas siguen completas.', '4/9 · 5/8 = 20/72, que es 5/18.')],
      ],
    },
    practica: {
      'Paso a paso: escoger entre todos': ['grupo-gafas'],
      'Paso a paso: el árbol de la bolsa': ['arbol-bolsa'],
      'Paso a paso: dos veces seguidas': ['devuelve-o-no'],
      'Paso a paso: ¿cambia o no cambia?': ['no-se-afectan'],
      'Paso a paso: que fallen los dos': ['fallan-todos'],
      'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar entre quiénes se escoge, ver qué queda, multiplicar los pasos y usar «todo menos ninguno».',
  });
}
;
//#archivo js/explora-det-icf-ma-base.js
// Lecciones muy detalladas del mundo «icf-ma-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mn = x => String(ent(x)).replace('-', '−');
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Recta de enteros: de lo a hi, entre x = 20 y x = 320, a la altura y. `cada`: cada cuántos se escribe el número.
  const px = (n, lo, hi) => 20 + (n - lo) / (hi - lo) * 300;
  const recta = (K, lo, hi, y, cada = 1) => {
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = lo; n <= hi; n++) {
      const grande = n % cada === 0;
      h += K.l(px(n, lo, hi), y - (grande ? 5 : 3), px(n, lo, hi), y + (grande ? 5 : 3), n ? 'lm' : 'la gr');
      if (grande) h += K.t(px(n, lo, hi), y + 22, mn(n), n ? 's tm' : 's ta');
    }
    return h;
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };

  // ============================================================================================ 1 · enteros: deber y tener
  const fila = (v, K) => {
    const y = 104, X = n => px(n, -8, 8);
    let h = K.t(170, 28, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) {
      h += K.l(X(n), y - 5, X(n), y + 5, 'lm');
      const f = n > 0 ? v.p : n < 0 ? v.n : v.z;
      h += K.f(f, K.t(X(n), y + 22, mn(n), n > 0 ? 's ta' : n < 0 ? 's tf' : 's'));
    }
    for (let n = 1; n <= 4; n++) h += K.f(clip(v.p * 4 - n + 1), K.c(X(n), y, 5, 'fA'));
    h += K.f(v.d, K.c(X(-2), y, 6, 'fF') + K.ar(X(-2), 62, X(-2), y - 11, 'lf') + K.t(X(-2), 54, 'debes 2', 's tf'));
    return h + K.f(v.w, K.t(260, y + 48, 'positivos', 'ta') + K.t(80, y + 48, 'negativos', 'tf')) + K.t(170, 182, v.r, 'tg');
  };
  const ubica = (v, K) => {
    const y = 108, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 26, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) h += K.l(X(n), y - 5, X(n), y + 5, n ? 'lm' : 'la gr');
    h += K.t(X(0), y + 22, '0', 's') + K.t(X(2), y + 22, '2', 's');
    h += K.f(v.c, K.l(X(0), y - 16, X(1), y - 16, 'lg gr') + K.l(X(1), y - 16, X(2), y - 16, 'la gr') + K.t(X(1), y - 28, '2 pasos', 's tg'));
    h += K.f(v.a, K.ar(X(0), y - 26, X(x), y - 26, 'lg gr') + K.t(X(x / 2), y - 36, `${Math.abs(ent(x))} rayitas`, 's tg'));
    h += K.f(v.m, K.c(X(-x), y, 6, 'fG') + K.t(X(-x), y + 40, 'opuesto', 's tg') + K.l(X(0), 56, X(0), y - 8, 'lm d'));
    h += K.f(v.q, K.c(X(x), y, 6, 'fA') + K.t(X(x), y + 40, mn(x), 'ta'));
    return h + K.t(170, 180, v.r, 'tg');
  };
  const termo = (v, K) => {
    const Y = t => 102 - t * 9, x = v.x;
    let h = K.r(48, 18, 14, 164, 'fc', 7) + K.r(51, Y(x), 8, 182 - Y(x), x < 0 ? 'fF' : 'fA', 3) + K.c(55, 188, 12, x < 0 ? 'fF' : 'fA');
    for (let t = -8; t <= 8; t += 4) h += K.l(62, Y(t), 69, Y(t), t ? 'lm' : 'la') + K.t(40, Y(t) + 4, mn(t), t ? 's tm' : 's ta', 'end');
    h += K.t(76, Y(x) + 5, `${mn(x)} °C`, 'ta', 'start');
    return h + K.t(238, 52, v.a, 'ta') + K.t(238, 100, v.b, '') + K.t(238, 148, v.c, 'tg');
  };
  const signosDos = (v, K) => {
    const y = 114, X = n => px(n, -8, 8), x = v.x;
    return K.t(170, 34, v.t, 'b ta') + recta(K, -8, 8, y) + K.c(X(0), y, 5, 'fc') +
      K.ar(X(0), y - 28, X(x), y - 28, x < 0 ? 'lf gr' : 'la gr') + K.c(X(x), y, 6, x < 0 ? 'fF' : 'fA') + K.t(170, 174, v.r, 'b tg');
  };
  const viaje = (v, K) => {
    const y = 128, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 18, v.t, 'ta');
    [[v.c1, v.u1, 62], [v.c2, v.u2, 170], [v.c3, v.u3, 278]].forEach(([s, u, cx]) => { h += K.f(v.k, caja(K, cx - 50, 30, 100, 30, s, u > 0.5 ? 'fg' : 'fc', 's')); });
    h += recta(K, -8, 8, y) + K.c(X(-2), y, 10, 'fn d') + K.c(X(6), y, 5, 'fg');
    h += K.ar(X(6), y - 26, X(x), y - 26, 'la gr') + (Math.abs(x - 6) > 0.5 ? K.t(X((6 + x) / 2), y - 36, mn(x - 6), 'ta') : '');
    return h + K.c(X(x), y, 6, 'fA') + K.t(170, 182, v.r, 'tg');
  };
  const grupos = (v, K) => {
    let h = '';
    const g = ent(v.g), n = 5;
    for (let i = 0; i < g; i++) {
      h += K.r(88, 12 + i * 34, n * 32 + 8, 28, 'fn', 8) + K.t(76, 31 + i * 34, `${i + 1}`, 's tm', 'end');
      for (let j = 0; j < n; j++) h += K.c(108 + j * 32, 26 + i * 34, 9, v.neg > 0.5 ? 'ff' : 'fa') + K.t(108 + j * 32, 30 + i * 34, v.neg > 0.5 ? '−' : '+', 's');
    }
    return h + K.t(170, 168, v.t, 'ta') + K.t(170, 194, v.r, 'b');
  };
  const volteo = (v, K) => {
    const y = 124, X = n => px(n, -15, 15), s = 1 - 2 * clip(v.g), a = v.a, n = v.n;
    let h = K.t(170, 22, v.t, 'ta') + recta(K, -15, 15, y, 5) + K.c(X(-15), y, 11, 'fn d');
    for (let i = 0; i < n - 0.02 && i < 5; i++) {
      const p = X(a * i * s), q = X(a * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lg'} gr" d="M${K.n(p)} ${y} Q${K.n((p + q) / 2)} ${K.n(y - 52 * Math.abs(s) - 4)} ${K.n(q)} ${y}"/>`;
    }
    h += K.f(clip(n), K.t(170, 58, `salto ${mn(a)} · veces ${mn(ent(n) * (v.g > 0.5 ? -1 : 1))}`, 's'));
    return h + K.c(X(0), y, 5, 'fc') + K.c(X(a * n * s), y, 6, 'fA') + K.t(170, 180, v.r, 'b tg');
  };
  const dosPreguntas = (v, K) => {
    const val = [2, 3, 6], neg = [v.a, v.b, v.c].map(a => a > 0.5), con = val.map((n, i) => (neg[i] ? -n : n));
    const prod = con.reduce((a, b) => a * b, 1), suma = con.reduce((a, b) => a + b, 0);
    let h = '';
    con.forEach((n, i) => { const x = 80 + i * 90; h += caja(K, x - 30, 10, 60, 42, mn(n), neg[i] ? 'ff' : 'fa', 'b'); });
    h += K.r(20, 68, 142, 70, prod < 0 ? 'ff' : 'fa', 10) + K.t(91, 90, 'producto', 's tm') + K.t(91, 123, mn(prod), 'B');
    h += K.r(178, 68, 142, 70, suma < 0 ? 'ff' : 'fa', 10) + K.t(249, 90, 'suma', 's tm') + K.t(249, 123, mn(suma), 'B');
    return h + K.t(170, 168, v.t, 'tg');
  };
  const banco = (v, K) => {
    const y = 112, X = n => px(n, -20, 30), x = v.x;
    let h = K.t(170, 22, v.t, 'ta') + K.t(170, 52, v.op, 'b') + K.r(20, y - 7, X(0) - 20, 14, 'ff sn', 3) + K.l(12, y, 328, y, 'lm');
    for (let n = -20; n <= 30; n += 10) h += K.l(X(n), y - 6, X(n), y + 6, n ? 'lm' : 'la gr') + K.t(X(n), y + 23, mn(n), n ? 's tm' : 's ta');
    h += K.ar(X(v.de), y - 22, X(x), y - 22, x < v.de ? 'lf gr' : 'la gr') + K.c(X(v.de), y, 4, 'fg') + K.c(X(x), y, 7, x < 0 ? 'fF' : 'fA');
    return h + K.f(v.rojo, K.t(X(-10), y + 42, 'en rojo', 's tf')) + K.t(170, 180, v.r, 'b tg');
  };

  xpDetalla('icf-ma-base-1', {
    antes: [
      ['Desde cero: contar hacia los dos lados',
        xpMira('dibujo', 'Empecemos desde cero: los números en **fila**. Esa fila se llama **recta numérica**.',
          { dib: fila, v: { p: 0, z: 0, n: 0, d: 0, w: 0, t: 'una fila de números', r: '' }, alto: 192 }, [
            ['Para contar cosas usamos 1, 2, 3, 4. Van en fila, cada uno a un paso del anterior.', { p: 1, t: 'para contar' }],
            ['Antes del 1 va el 0. El cero quiere decir que no hay nada.', { z: 1, t: 'el cero: nada', r: '0 pesos: no tienes ni debes' }],
            ['Si no tienes plata y además debes 2 mil, estás por debajo de la nada.', { d: 1, t: 'deber es menos que nada', r: '' }],
            ['La fila sigue a la izquierda: −1, −2, −3. El signo − se lee «menos».', { n: 1, r: '−2 se lee «menos dos»' }, '$-2$'],
            ['A la derecha del 0 están los positivos. A la izquierda, los negativos.', { d: 0, w: 1, t: 'dos lados', r: '' }],
            ['Todos estos números sin pedazos, con el 0 incluido, se llaman enteros.', { t: 'los números enteros', r: '… −2, −1, 0, 1, 2 …' }],
          ], 'La recta tiene el 0 en medio: positivos a la derecha y negativos, con signo −, a la izquierda.'),
        xpHaz('casillas', 'Escribe el número que le toca a cada situación. El 0 es no tener nada, o el nivel del mar.',
          { filas: [{ tex: '$\\text{tener 9 mil}$', r: '9' }, { tex: '$\\text{deber 8 mil}$', r: '−8' }, { tex: '$\\text{7 m bajo el mar}$', r: '−7' }], fichas: ['9', '−9', '8', '−8', '7', '−7'], pista: 'Lo que se tiene es positivo; lo que se debe o está debajo lleva signo menos.' },
          'Tener o estar arriba es positivo; deber o estar debajo es negativo.')],
    ],
    previo: {
      'Repetir deudas': [['Desde cero: qué es multiplicar',
        xpMira('dibujo', 'Antes de seguir: ¿qué es **multiplicar**? Es contar grupos iguales sin contar de uno en uno.',
          { dib: grupos, v: { g: 1, neg: 0, t: '1 grupo de 5', r: '5' }, alto: 204 }, [
            ['Aquí hay un grupo de 5 monedas. Son 5.', {}, '$5$'],
            ['Con 2 grupos iguales son 5 más 5: diez monedas.', { g: 2, t: '2 grupos de 5', r: '5 + 5 = 10' }, '$5 + 5 = 10$'],
            ['Con 4 grupos son 5 + 5 + 5 + 5. Eso se escribe corto: 5 · 4.', { g: 4, t: '4 grupos de 5', r: '5 · 4 = 20' }, '$5 \\cdot 4 = 20$'],
            ['El punto · y el signo × quieren decir lo mismo: «por».', { t: '5 · 4 se lee «cinco por cuatro»' }, '$5 \\cdot 4 = 5 \\times 4$'],
            ['Los números que se multiplican se llaman factores. El resultado se llama producto.', { t: 'factores: 5 y 4', r: 'producto: 20' }, '$5 \\cdot 4 = 20$'],
            ['Si cada moneda fuera una deuda de mil, 4 grupos de −5 darían −20.', { neg: 1, t: '4 grupos de deudas', r: '(−5) · 4 = −20' }, '$(-5) \\cdot 4 = -20$'],
          ], 'Multiplicar es repetir grupos iguales. Los números que se multiplican son factores y el resultado, producto.'),
        xpHaz('casillas', 'Cada cuenta dice de cuánto es el grupo y cuántos grupos hay. Pon cada producto.',
          { filas: [{ tex: '$6 \\cdot 3$', r: '18' }, { tex: '$(-7) \\cdot 2$', r: '−14' }], fichas: ['18', '9', '−14', '14', '−5'], pista: 'La primera es 6 tres veces. La segunda son dos deudas de 7.' },
          'Repetir algo positivo da positivo; repetir una deuda da una deuda más grande.')]],
    },
    luego: {
      'Desde cero: deber y tener': [['Paso a paso: ubicar en la recta',
        xpMira('dibujo', 'A veces la recta trae **pocos números escritos** y toca contar rayitas. Vamos despacio.',
          { dib: ubica, v: { x: 0, c: 0, a: 0, m: 0, q: 0, t: 'solo están el 0 y el 2', r: '' }, alto: 192 }, [
            ['Del 0 al 2 hay dos pasos iguales: entonces cada rayita vale 1.', { c: 1, r: 'cada rayita vale 1' }],
            ['Para ubicar −7, sal del 0 y cuenta 7 rayitas hacia la izquierda.', { c: 0, a: 1, q: 1, x: -7, t: 'ubicar −7', r: 'siete a la izquierda' }, '$-7$'],
            ['¿Y qué es −(−7)? Un menos delante de un paréntesis pide el opuesto.', { a: 0, t: '−(−7): el opuesto de −7', r: '' }, '$-(-7)$'],
            ['El opuesto está a la misma distancia del 0, pero al otro lado.', { m: 1, r: 'misma distancia, otro lado' }],
            ['El opuesto de −7 queda 7 pasos a la derecha. Así que −(−7) es 7.', { r: '−(−7) = 7' }, '$-(-7) = 7$'],
            ['Igual con −(5): el opuesto de 5 está al otro lado. Es −5.', { x: 5, t: '−(5): el opuesto de 5', r: '−(5) = −5' }, '$-(5) = -5$'],
          ], 'Cuenta rayitas desde el 0. Un menos delante de un paréntesis cambia el número al otro lado del 0.'),
        xpHaz('recta', 'Arrastra la ficha al lugar de $-(-8)$, es decir, al opuesto de $-8$.', { modo: 'llegar', min: -8, max: 8, desde: -3, meta: 8 },
          'El opuesto de $-8$ está ocho pasos a la derecha del 0: es $8$.')]],
      'Subir y bajar': [['Paso a paso: varios cambios seguidos',
        xpMira('dibujo', 'Ahora **dos cambios**, uno tras otro. «Subir» es sumar y «bajar» es restar. El signo °C se lee «grados».',
          { dib: termo, v: { x: 1, a: 'al empezar: 1 °C', b: '', c: '' }, alto: 210 }, [
            ['Al empezar, el termómetro marca 1 grado. Ese es el punto de partida.', {}, '$1$'],
            ['Primer cambio: baja 6. Bajar es restar, así que escribimos 1 − 6.', { b: 'baja 6: 1 − 6' }, '$1 - 6$'],
            ['Del 1 al 0 hay un paso. Quedan 5 pasos más bajo cero: llegamos a −5.', { x: -5, b: '1 − 6 = −5' }, '$1 - 6 = -5$'],
            ['Segundo cambio: sube 3. Ojo: ahora se sale de −5, no de 1.', { c: 'sube 3: −5 + 3' }, '$-5 + 3$'],
            ['Tres pasos hacia arriba desde −5 son −4, −3 y −2.', { x: -2, c: '−5 + 3 = −2' }, '$-5 + 3 = -2$'],
            ['Al final marca 2 grados bajo cero. Se hace un cambio a la vez, en orden.', { a: 'al final: −2 °C' }, '$1 - 6 + 3 = -2$'],
          ], 'Cada cambio parte de donde quedó el anterior: subir suma y bajar resta, pasando por el cero.'),
        xpHaz('casillas', 'Amanece a −8 °C, sube 11 grados y después baja 9. Pon la temperatura que queda tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir 11}$', r: '3' }, { tex: '$\\text{al bajar 9}$', r: '−6' }], fichas: ['3', '−3', '−6', '6', '19', '2'], pista: 'Primero sube desde −8. El segundo cambio parte del resultado del primero.' },
          '$-8 + 11 = 3$ y después $3 - 9 = -6$ grados.')]],
      'Restar es al revés': [['Desde cero: dos signos juntos',
        xpMira('dibujo', 'A veces salen **dos signos seguidos**, como $-(-3)$. El paréntesis solo los separa. Veamos los cuatro casos.',
          { dib: signosDos, v: { x: 0, t: 'dos signos', r: '' }, alto: 190 }, [
            ['Sumar un positivo, + (+3): son 3 pasos a la derecha, igual que + 3.', { x: 3, t: '+ (+3)', r: 'es + 3' }, '$+(+3) = +3$'],
            ['Sumar un negativo, + (−3): agregas una deuda. Vas 3 pasos a la izquierda.', { x: -3, t: '+ (−3)', r: 'es − 3' }, '$+(-3) = -3$'],
            ['Restar un positivo, − (+3): te quitan plata. También vas a la izquierda.', { t: '− (+3)', r: 'es − 3' }, '$-(+3) = -3$'],
            ['Restar un negativo, − (−3): te quitan una deuda. Vas a la derecha.', { x: 3, t: '− (−3)', r: 'es + 3' }, '$-(-3) = +3$'],
            ['El truco: si los dos signos son iguales queda +. Si son distintos queda −.', { t: 'iguales +, distintos −', r: '' }],
          ], 'Dos signos iguales juntos dan +; dos signos distintos dan −. Así queda un solo movimiento.'),
        xpHaz('casillas', 'Cambia cada pareja de signos por **un solo** signo.',
          { filas: [{ tex: '$+\\,(-9)$', r: '− 9' }, { tex: '$-\\,(-5)$', r: '+ 5' }, { tex: '$-\\,(+8)$', r: '− 8' }], fichas: ['+ 9', '− 9', '+ 5', '− 5', '− 8', '+ 8'], pista: 'Mira si los dos signos son iguales o distintos.' },
          'Distintos dan menos; iguales dan más.')],
      ['Paso a paso: armar un viaje',
        xpMira('dibujo', 'El **saldo** es lo que tienes o debes. Reto: pasar de un saldo de 6 a uno de −2 usando **dos tarjetas**.',
          { dib: viaje, v: { x: 6, k: 0, c1: '+ (−5)', c2: '− (−1)', c3: '− 3', u1: 0, u2: 0, u3: 0, t: 'salir de 6, llegar a −2', r: '' }, alto: 192 }, [
            ['Primero mira cuánto falta: de 6 a −2 hay 8 pasos hacia la izquierda.', { r: 'hay que bajar 8' }, '$6 \\to -2$'],
            ['Traduce cada tarjeta a un solo signo: + (−5) es − 5 y − (−1) es + 1.', { k: 1, r: 'valen −5, +1 y −3' }],
            ['Busca dos tarjetas que juntas bajen 8: la de −5 y la de −3.', { u1: 1, u3: 1, r: '−5 y −3 bajan 8' }, '$-5 - 3 = -8$'],
            ['Pruébalo. Desde el 6 bajas 5 y quedas en 1.', { x: 1, r: '6 − 5 = 1' }, '$6 - 5 = 1$'],
            ['Bajas 3 más y llegas a −2. Esa era la meta.', { x: -2, r: '1 − 3 = −2: llegaste' }, '$1 - 3 = -2$'],
            ['Con −5 y +1 solo bajarías 4 y caerías en 2. Esa pareja no sirve.', { x: 2, u3: 0, u2: 1, r: '6 − 5 + 1 = 2: no es' }, '$6 - 5 + 1 = 2$'],
          ], 'Mira cuánto hay que subir o bajar, convierte cada tarjeta a un signo y busca la pareja que lo logra.'),
        xpHaz('fichas', 'Quieres ir de $7$ a $-1$. Pon en la caja las **dos** tarjetas que juntas te llevan.',
          { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'dos tarjetas' }], fichas: ['− 6', '+ (−2)', '− (−5)', '+ 4', '− 3'], meta: [['− 6', '+ (−2)']], alto: 96, pista: 'De 7 a −1 hay que bajar 8. Escribe primero cuánto sube o baja cada tarjeta.' },
          '$7 - 6 + (-2) = -1$: entre las dos bajan 8.')]],
      'Repetir deudas': [['Paso a paso: elegir salto y veces',
        xpMira('dibujo', 'Reto: caer en **−15** con saltos iguales y con las **veces negativas**. ¿De cuánto debe ser cada salto?',
          { dib: volteo, v: { a: 5, n: 0, g: 0, t: 'la meta es −15', r: '' }, alto: 194 }, [
            ['Veces negativas significa: armas la cadena y después la volteas en el 0.', { t: 'veces negativas: voltear' }],
            ['Probemos salto 5 y veces −3. Primero van tres saltos de 5, hasta 15.', { n: 3, r: '5 · 3 = 15' }, '$5 \\cdot 3 = 15$'],
            ['Como las veces son negativas, la cadena se voltea y cae en −15.', { g: 1, r: '5 · (−3) = −15' }, '$5 \\cdot (-3) = -15$'],
            ['Con salto −5 la cadena va a la izquierda y, al voltearla, cae en 15.', { a: -5, r: '(−5) · (−3) = 15: no' }, '$(-5) \\cdot (-3) = 15$'],
            ['Regla: con veces negativas, para caer en un negativo el salto es positivo.', { a: 5, r: 'salto positivo' }],
            ['También sirve salto 3 y veces −5. Busca dos números que multiplicados den 15.', { a: 3, n: 5, r: '3 · (−5) también da −15' }, '$3 \\cdot (-5) = -15$'],
          ], 'Signos distintos dan producto negativo. Busca dos números que multiplicados den la cantidad y reparte los signos.'),
        xpHaz('saltos', 'Cada salto mide $7$. Mueve la punta hasta el aro, en $-14$.', { a: 7, min: -15, max: 15, meta: -14 },
          '$7 \\cdot (-2) = -14$: dos saltos de 7, volteados.')],
      ['Paso a paso: producto y suma',
        xpMira('dibujo', 'Con 2, 3 y 6 miramos el **producto** (multiplicarlos) y la **suma** (juntarlos). Queremos producto positivo y suma negativa.',
          { dib: dosPreguntas, v: { a: 0, b: 0, c: 0, t: 'todos positivos' }, alto: 184 }, [
            ['Con los tres positivos: el producto es 36 y la suma es 11.', {}, '$2 \\cdot 3 \\cdot 6 = 36$'],
            ['Con un solo menos, el producto sale negativo. Para que sea positivo van cero o dos.', { b: 1, t: 'un menos: producto negativo' }],
            ['Para una suma negativa, las deudas deben pesar más: menos al 3 y al 6.', { c: 1, t: 'menos a los grandes' }],
            ['Para sumar junta lo bueno, 2, y las deudas, 9. Ganan las deudas.', { t: '2 − 9 = −7' }, '$2 + (-3) + (-6) = -7$'],
            ['El producto tiene dos menos, un número par: queda en 36. Se cumplen las dos.', { t: 'las dos se cumplen' }, '$2 \\cdot (-3) \\cdot (-6) = 36$'],
            ['Si los menos van en el 2 y el 3, la suma da 1: ya no es negativa.', { a: 1, c: 0, t: 'así no: la suma es positiva' }, '$-2 - 3 + 6 = 1$'],
          ], 'El producto mira cuántos signos menos hay; la suma mira qué pesa más, lo positivo o las deudas.'),
        xpHaz('casillas', 'Con los números $-2$, $3$ y $-7$, pon el producto y la suma.',
          { filas: [{ tex: '$\\text{producto}$', r: '42' }, { tex: '$\\text{suma}$', r: '−6' }], fichas: ['42', '−42', '−6', '6', '12', '−12'], pista: 'Para el producto cuenta los menos. Para la suma junta las deudas y compáralas con el 3.' },
          'Producto: $(-2) \\cdot 3 \\cdot (-7) = 42$. Suma: $3 - 9 = -6$.')]],
      'Más difícil: la distancia entre dos números': [['Paso a paso: una cuenta de banco',
        xpMira('dibujo', 'En un problema de plata, el **saldo** es lo que hay en la cuenta. Pagar resta y recibir suma.',
          { dib: banco, v: { x: 20, de: 20, rojo: 0, t: 'saldo al empezar', op: '', r: '20 mil' }, alto: 192 }, [
            ['La cuenta empieza con 20 mil pesos a favor.', {}, '$20$'],
            ['Se paga un recibo de 32 mil, más de lo que hay: 20 − 32 = −12.', { x: -12, t: 'recibo: sale plata', op: '20 − 32', r: '−12 mil' }, '$20 - 32 = -12$'],
            ['Un saldo negativo se llama «estar en rojo»: le debes 12 mil al banco.', { rojo: 1, t: 'estar en rojo' }],
            ['El banco cobra 3 mil más por eso. Otra resta, desde −12.', { de: -12, x: -15, t: 'cobro del banco', op: '−12 − 3', r: '−15 mil' }, '$-12 - 3 = -15$'],
            ['Llega un pago de 40 mil. Entra plata: se suma desde −15.', { de: -15, x: 25, t: 'pago: entra plata', op: '−15 + 40', r: '25 mil' }, '$-15 + 40 = 25$'],
            ['El saldo final es 25 mil, positivo: queda plata a favor.', { t: 'saldo final: a favor' }, '$20 - 32 - 3 + 40 = 25$'],
          ], 'Escribe con signo menos lo que sale y con más lo que entra, y haz un movimiento a la vez.'),
        xpHaz('casillas', 'Hay 15 mil. Se paga un recibo de 24 mil, cobran 2 mil y luego llegan 20 mil. Pon el saldo tras cada paso.',
          { filas: [{ tex: '$\\text{recibo}$', r: '−9' }, { tex: '$\\text{cobro}$', r: '−11' }, { tex: '$\\text{llegada}$', r: '9' }], fichas: ['−9', '9', '−11', '11', '−13', '31'], pista: 'Cada paso parte del saldo que dejó el anterior.' },
          '$15 - 24 = -9$, luego $-9 - 2 = -11$ y al final $-11 + 20 = 9$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con signos. Conocerlos es la mejor forma de no caer.',
          { dib: errores, v: { m1: '−9 + 4 = −13', b1: '−9 + 4 = −5', f1: 0, m2: '−5 − 6 = 1', b2: '−5 − 6 = −11', f2: 0, m3: '3 − (−2) = 1', b3: '3 + 2 = 5', f3: 0, m4: '(−4)·(−2) = −8', b4: '(−4)·(−2) = 8', f4: 0 }, alto: 196 }, [
            ['Error 1: sumar los números sin mirar el signo.', { f1: 1 }],
            ['Subir 4 desde −9 acerca al cero: queda en −5, no en −13.', {}, '$-9 + 4 = -5$'],
            ['Error 2: bajar y que el resultado suba. Desde −5, bajar 6 llega a −11.', { f2: 1 }, '$-5 - 6 = -11$'],
            ['Error 3: restar un negativo como si fuera restar normal.', { f3: 1 }],
            ['Quitar una deuda hace subir: 3 − (−2) es 3 + 2.', {}, '$3 - (-2) = 5$'],
            ['Error 4: en un producto, dos signos menos dan positivo.', { f4: 1 }, '$(-4) \\cdot (-2) = 8$'],
          ], 'Subir acerca al cero desde abajo, bajar aleja, restar un negativo sube y menos por menos da más.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$-14 + 6$', r: '−8' }, { tex: '$-7 - 9$', r: '−16' }, { tex: '$(-3) \\cdot (-6)$', r: '18' }], fichas: ['−8', '−20', '−16', '2', '18', '−18'], pista: 'Piensa en la recta: ¿hacia qué lado se mueve? En el producto, cuenta los menos.' },
          '$-14 + 6 = -8$, $-7 - 9 = -16$ y dos menos dan $18$.')]],
    },
    practica: {
      'Paso a paso: ubicar en la recta': ['recta-muda'],
      'Paso a paso: varios cambios seguidos': ['termometro-cambio'],
      'Paso a paso: armar un viaje': ['arma-viaje'],
      'Paso a paso: elegir salto y veces': ['taller-saltos'],
      'Paso a paso: producto y suma': ['signos-condiciones'],
      'Paso a paso: una cuenta de banco': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'La recta y los signos, subir y bajar, dos signos juntos, multiplicar, producto y suma, y la plata paso a paso.',
  });

  // ============================================================================================ 2 · fracciones con barras
  const repartir = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach(x => { h += K.f(v.p, K.c(x, 128, 44, 'fn')); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(95 + (i % 6) * 30, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(42 + Math.floor(i / 6) * 26, 115 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 10, 'fg');
    }
    return h + K.t(170, 196, v.r, 'b tg');
  };
  const cinta = (v, K) => {
    const X = cm => 20 + cm * 15, c = ent(v.c), k = ent(v.k);
    let h = K.t(170, 30, v.t, 'ta') + K.r(20, 60, 300, 38, 'fc', 4) + K.r(20, 60, 60 * v.k, 38, 'fa', 4);
    for (let i = 1; i <= c && i <= 4; i++) h += K.l(X(4 * i), 52, X(4 * i), 106, 'lg gr') + K.t(X(4 * i), 122, `${4 * i}`, 's tg');
    h += K.t(20, 122, '0', 's tm') + K.t(328, 122, '20 cm', 's tm', 'end');
    if (c >= 4) for (let i = 0; i < 5; i++) h += K.t(X(4 * i + 2), 84, '4 cm', i < k ? 's ta' : 's tm');
    return h + K.t(170, 158, v.r, 'b');
  };
  const simplifica = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, v.t, 'ta') + K.r(30, 46, 280, 46, 'fc', 3) + K.r(30, 46, 120, 46, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(30 + 280 * i / n, 46, 30 + 280 * i / n, 92, 'lm');
    h += K.l(150, 38, 150, 100, 'la d') + K.t(90, 116, 'lo pintado', 's ta');
    return h + K.t(170, 150, v.fr, 'B ta') + K.t(170, 180, v.r, 'tg');
  };
  const comun = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [[40, 2 / 5, 5, 'fa', v.f1], [92, 1 / 3, 3, 'fg', v.f2]].forEach(([y, f, n, tono, fr]) => {
      h += K.r(20, y, 240, 30, 'fc', 3) + K.r(20, y, 240 * f, 30, tono, 3);
      for (let i = 1; i < n; i++) h += K.f(1 - v.d, K.l(20 + 240 * i / n, y, 20 + 240 * i / n, y + 30, ''));
      for (let i = 1; i < 15; i++) h += K.f(v.d, K.l(20 + 16 * i, y, 20 + 16 * i, y + 30, 'lm'));
      h += K.t(300, y + 21, fr, 'b');
    });
    return h + K.t(170, 154, v.l1, 's ta') + K.t(170, 176, v.l2, 's tg');
  };
  const enMedio = (v, K) => {
    const X = u => 20 + 300 * u, y = 102;
    let h = K.t(170, 24, v.t, 'ta') + K.l(20, y, 320, y, 'lm') + K.l(20, y - 9, 20, y + 9, '') + K.l(320, y - 9, 320, y + 9, '') + K.t(20, y + 26, '0', 's tm') + K.t(320, y + 26, '1', 's tm');
    for (let i = 1; i < 6; i++) h += K.f(v.s, K.l(X(i / 6), y - 8, X(i / 6), y + 8, 'lm'));
    for (let i = 1; i < 12; i += 2) h += K.f(v.d, K.l(X(i / 12), y - 5, X(i / 12), y + 5, 'lm'));
    h += K.c(X(1 / 2), y, 5, 'fA') + K.c(X(2 / 3), y, 5, 'fA') + K.l(X(1 / 2), 76, X(1 / 2), y - 6, 'la d') + K.l(X(2 / 3), 76, X(2 / 3), y - 6, 'la d');
    h += K.t(X(1 / 2) - 6, 68, v.l1, 'ta') + K.t(X(2 / 3) + 6, 68, v.l2, 'ta');
    h += K.f(v.p, K.c(X(7 / 12), y, 6, 'fG') + K.l(X(7 / 12), y + 8, X(7 / 12), y + 24, 'lg') + K.t(X(7 / 12), y + 42, '7/12', 'b tg'));
    return h + K.t(170, 178, v.r, '');
  };
  const tanque = (v, K) => {
    const Y = u => 188 - 168 * u;
    let h = K.r(40, 20, 72, 168, 'fc', 6) + K.r(40, Y(v.h), 72, 168 * v.h, 'fa', 6);
    for (let i = 1; i < 12; i++) h += K.f(v.d, K.l(40, Y(i / 12), 112, Y(i / 12), 'lm'));
    h += K.f(v.u, K.r(38, Y(5 / 6), 76, 168 * (5 / 6 - 1 / 4), 'fg d', 4));
    h += K.t(120, Y(5 / 6) + 4, '5/6', 's ta', 'start') + K.t(120, Y(1 / 4) + 4, '1/4', 's tm', 'start');
    return h + K.t(244, 56, v.a, 'ta') + K.t(244, 104, v.b, '') + K.t(244, 152, v.c, 'tg');
  };
  const huerta = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) {
      h += K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fc', 4);
      if (c < 3) h += K.f(v.a, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fa', 4));
      if (c < 3 && f === 0) h += K.f(v.b, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fG', 4));
    }
    return h + K.t(170, 150, v.r1, '') + K.t(170, 178, v.r2, 'b tg');
  };
  const sueldo = (v, K) => {
    let h = K.t(170, 18, 'sueldo: 900 mil', 'ta') + K.r(20, 50, 300, 40, 'fc', 3);
    [[v.a, 20, 100, 'fa', 'transporte', '300 mil'], [v.b, 120, 60, 'fg', 'mercado', '180 mil'], [v.c, 180, 140, 'fo', 'queda', '420 mil']].forEach(([f, x, w, tono, n, val]) => {
      h += K.f(f, K.r(x, 50, w, 40, tono, 3) + K.t(x + w / 2, 40, n, 's') + K.t(x + w / 2, 110, val, 's'));
    });
    return h + K.t(170, 148, v.r1, '') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-base-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero con una idea que las fracciones usan todo el tiempo: **repartir** en partes iguales.',
          { dib: repartir, v: { p: 0, m: 0, t: '12 arepas', r: '' }, alto: 206 }, [
            ['Aquí hay 12 arepas. Cada círculo es una arepa completa.', {}, '$12$'],
            ['Queremos dárselas a 3 personas, todas con la misma cantidad.', { p: 1, t: '3 platos iguales' }],
            ['Se entregan de a una, por turnos, hasta que no quede ninguna.', { m: 1, t: 'repartiendo por turnos' }],
            ['Cada plato queda con 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['El signo ÷ se lee «dividido entre». Dividir es repartir en partes iguales.', { t: '÷ es «dividido entre»' }],
            ['Para comprobar: 3 platos de 4 son 3 · 4, que vuelve a dar 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
          ], 'Dividir es repartir en partes iguales: el total entre el número de partes dice cuánto vale cada una.'),
        xpHaz('casillas', 'Haz cada reparto: cuánto le toca a cada parte.',
          { filas: [{ tex: '$20 \\div 4$', r: '5' }, { tex: '$18 \\div 6$', r: '3' }, { tex: '$35 \\div 5$', r: '7' }], fichas: ['5', '16', '3', '12', '7', '30'], pista: 'Piensa: ¿cuántas veces cabe el segundo número en el primero?' },
          '$20 \\div 4 = 5$, porque $4 \\cdot 5 = 20$.')],
    ],
    luego: {
      'Desde cero: qué es una fracción': [['Paso a paso: cortar en partes iguales',
        xpMira('dibujo', 'Partamos una cinta de **20 cm** en 5 partes iguales. El signo cm se lee «centímetros» y mide largos.',
          { dib: cinta, v: { c: 0, k: 0, t: 'una cinta de 20 cm', r: '' }, alto: 172 }, [
            ['Según las partes se llaman: medios son 2, tercios 3, cuartos 4 y quintos 5.', { t: 'la queremos en quintos' }],
            ['Primero, cuánto mide cada parte: se reparten 20 cm entre 5.', { r: '20 ÷ 5 = 4 cm cada parte' }, '$20 \\div 5 = 4$'],
            ['El primer corte va a 4 cm de la punta, donde termina la primera parte.', { c: 1, r: 'primer corte: 4 cm' }],
            ['Los demás cortes se hallan sumando de a 4: 8, 12 y 16.', { c: 4, r: 'cortes: 4, 8, 12 y 16' }, '$4, \\; 8, \\; 12, \\; 16$'],
            ['Son 4 cortes para 5 partes: siempre hay un corte menos que partes.', { t: '5 partes iguales' }],
            ['Tres quintos son tres de esas partes: 4 + 4 + 4 son 12 cm.', { k: 3, r: '3/5 de la cinta = 12 cm' }, '$3 \\cdot 4 = 12$'],
          ], 'Divide el largo entre las partes: esa es la medida de cada una. Los cortes van sumando esa medida.'),
        xpHaz('fichas', 'Una cinta de **21 cm** se parte en **tercios**. Pon en qué centímetro va cada corte.',
          { slots: [{ x: 100, y: 28, w: 80, et: 'primer corte' }, { x: 240, y: 28, w: 80, et: 'segundo corte' }], fichas: ['3 cm', '7 cm', '10 cm', '14 cm', '18 cm'], meta: ['7 cm', '14 cm'], alto: 84, pista: 'Primero halla cuánto mide un tercio: reparte 21 entre 3.' },
          '$21 \\div 3 = 7$: los cortes van en 7 y en 14 cm.')]],
      'La misma cantidad': [['Paso a paso: simplificar y agrandar',
        xpMira('dibujo', 'Fracciones que valen lo mismo se llaman **equivalentes**. Reto: una igual a 6/14, pero con **más de 14** partes.',
          { dib: simplifica, v: { n: 14, fr: '6/14', t: 'seis de catorce partes', r: '' }, alto: 194 }, [
            ['Primero simplifica: dividir arriba y abajo entre el mismo número.', { r: 'simplificar: usar menos partes' }],
            ['6 y 14 se dividen entre 2. Queda 3/7: lo pintado no cambia.', { n: 7, fr: '3/7', t: 'pedazos más grandes', r: '6 ÷ 2 = 3 y 14 ÷ 2 = 7' }, '$\\tfrac{6}{14} = \\tfrac37$'],
            ['Ya no se puede más: ningún número mayor que 1 divide a 3 y a 7.', { r: '3/7 es la más sencilla' }],
            ['Ahora agranda: multiplica arriba y abajo por 3. Queda 9/21.', { n: 21, fr: '9/21', t: 'pedazos más pequeños', r: '3 · 3 = 9 y 7 · 3 = 21' }, '$\\tfrac37 = \\tfrac{9}{21}$'],
            ['9/21 mide igual que 6/14 y tiene más de 14 partes: sirve.', { r: 'sirve: 21 es más que 14' }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ], 'Simplifica primero y después multiplica arriba y abajo por un mismo número hasta tener las partes que piden.'),
        xpHaz('casillas', 'Busca la fracción equivalente que pide cada renglón.',
          { filas: [{ tex: '$\\tfrac{8}{14} \\text{ más sencilla}$', r: '4/7' }, { tex: '$\\tfrac56 \\text{ en 18 partes}$', r: '15/18' }], fichas: ['4/7', '2/3', '15/18', '5/18', '6/7', '17/18'], pista: 'En la primera divide arriba y abajo. En la segunda mira por cuánto se multiplica el 6 para dar 18.' },
          '$\\tfrac{8}{14}$ entre 2 es $\\tfrac47$; $\\tfrac56$ por 3 es $\\tfrac{15}{18}$.')]],
      'Pedazos del mismo tamaño': [['Paso a paso: hallar el pedazo común',
        xpMira('dibujo', '¿En qué pedazos hay que cortar? Se busca un número de partes que **sirva para las dos** fracciones.',
          { dib: comun, v: { d: 0, f1: '2/5', f2: '1/3', t: '¿cuál es mayor: 2/5 o 1/3?', l1: '', l2: '' }, alto: 190 }, [
            ['Cuenta de 5 en 5: 5, 10, 15. Esos cortes sirven para los quintos.', { l1: 'de 5 en 5: 5, 10, 15' }],
            ['Cuenta de 3 en 3: 3, 6, 9, 12, 15. Esos sirven para los tercios.', { l2: 'de 3 en 3: 3, 6, 9, 12, 15' }],
            ['El primer número que sale en las dos listas es 15: cortamos en quinceavos.', { d: 1, t: 'las dos en quinceavos' }, '$15$'],
            ['Cada quinto se vuelve 3 quinceavos. Entonces 2/5 son 6/15.', { f1: '6/15' }, '$\\tfrac25 = \\tfrac{6}{15}$'],
            ['Cada tercio se vuelve 5 quinceavos. Entonces 1/3 son 5/15.', { f2: '5/15' }, '$\\tfrac13 = \\tfrac{5}{15}$'],
            ['Con pedazos iguales se cuenta: 6 es más que 5, así que 2/5 es mayor.', { t: '2/5 es mayor que 1/3' }, '$\\tfrac{6}{15} > \\tfrac{5}{15}$'],
          ], 'El pedazo común es el primer número que sale al contar de a un denominador y de a el otro.'),
        xpHaz('casillas', 'Pon el **primer** número de partes que sirve para las dos clases de pedazos.',
          { filas: [{ tex: '$\\text{sextos y novenos}$', r: '18' }, { tex: '$\\text{medios y quintos}$', r: '10' }], fichas: ['18', '24', '10', '7', '20', '9'], pista: 'Cuenta de a uno y de a otro hasta que un número se repita.' },
          'De 6 en 6 y de 9 en 9, el primero que coincide es 18.')],
      ['Paso a paso: una fracción en medio',
        xpMira('dibujo', 'Reto: encontrar una fracción que quede **entre** 1/2 y 2/3. En la recta se ve muy bien.',
          { dib: enMedio, v: { s: 0, d: 0, p: 0, l1: '1/2', l2: '2/3', t: '¿qué hay entre 1/2 y 2/3?', r: '' }, alto: 192 }, [
            ['Pasamos las dos a sextos: 1/2 son 3/6 y 2/3 son 4/6.', { s: 1, l1: '3/6', l2: '4/6' }, '$\\tfrac36 \\text{ y } \\tfrac46$'],
            ['Entre 3 y 4 sextos no cabe ningún sexto: son vecinos.', { r: 'vecinos: no hay sitio' }],
            ['Cortamos cada sexto en dos y salen doceavos: 6/12 y 8/12.', { d: 1, l1: '6/12', l2: '8/12', r: 'ahora son doceavos' }, '$\\tfrac{6}{12} \\text{ y } \\tfrac{8}{12}$'],
            ['Entre 6 y 8 está el 7: la fracción 7/12 queda en medio.', { p: 1, r: 'entre 6 y 8 está el 7' }, '$\\tfrac{6}{12} < \\tfrac{7}{12} < \\tfrac{8}{12}$'],
            ['Regla: si quedan vecinas, usa el doble de partes y vuelve a mirar.', { r: 'vecinas: doble de partes' }],
          ], 'Pasa las dos a pedazos del mismo tamaño; si son vecinas, corta más fino hasta que quepa una en medio.'),
        xpHaz('barras', 'Corta la barra en **octavos** y toma una fracción que quede entre $\\tfrac14$ y $\\tfrac12$.', { meta: [3, 8], d: 4, cortar: true, dpide: 8 },
          'En octavos, $\\tfrac14 = \\tfrac28$ y $\\tfrac12 = \\tfrac48$: en medio queda $\\tfrac38$.')],
      ['Paso a paso: restar pedazos',
        xpMira('dibujo', '**Restar** fracciones es ver cuánto salió. Un tanque estaba lleno hasta 5/6 y después de usarlo quedó en 1/4.',
          { dib: tanque, v: { h: 5 / 6, d: 0, u: 0, a: 'antes: 5/6', b: '', c: '' }, alto: 200 }, [
            ['Al principio el agua llega a 5/6 de la altura del tanque.', {}, '$\\tfrac56$'],
            ['Después de usar agua, el nivel baja y queda en 1/4.', { h: 0.25, u: 1, b: 'quedó: 1/4' }, '$\\tfrac14$'],
            ['Lo usado es lo de antes menos lo que quedó: 5/6 − 1/4.', { c: 'usado: ¿cuánto?' }, '$\\tfrac56 - \\tfrac14$'],
            ['Sextos y cuartos no miden igual. Pasamos los dos a doceavos.', { d: 1, a: 'antes: 10/12', b: 'quedó: 3/12' }, '$\\tfrac56 = \\tfrac{10}{12}, \\; \\tfrac14 = \\tfrac{3}{12}$'],
            ['Se restan los de arriba: 10 − 3 = 7. El 12 de abajo no cambia.', { c: 'usado: 7/12' }, '$\\tfrac{10}{12} - \\tfrac{3}{12} = \\tfrac{7}{12}$'],
            ['Comprueba juntando: 7/12 usados más 3/12 que quedan son 10/12.', {}, '$\\tfrac{7}{12} + \\tfrac{3}{12} = \\tfrac{10}{12}$'],
          ], 'Para restar, pasa a pedazos del mismo tamaño y resta solo los de arriba; el de abajo no cambia.'),
        xpHaz('barras', 'Una jarra estaba llena hasta $\\tfrac23$ y quedó en $\\tfrac16$. Corta la barra y marca la parte que se sirvió.', { meta: [1, 2], d: 3, cortar: true },
          '$\\tfrac46 - \\tfrac16 = \\tfrac36$, que es la mitad de la jarra.')]],
      'La fracción de una cantidad': [['Paso a paso: la parte de una parte',
        xpMira('dibujo', 'Ahora una fracción **de otra** fracción, en un terreno. Las flores ocupan 3/5 y un tercio de las flores son rosas.',
          { dib: huerta, v: { a: 0, b: 0, t: 'terreno: 15 casillas iguales', r1: '', r2: '' }, alto: 192 }, [
            ['El terreno tiene 5 columnas y 3 filas: 15 casillas iguales.', {}, '$5 \\cdot 3 = 15$'],
            ['Las flores ocupan 3/5: son 3 de las 5 columnas, o sea 9 casillas.', { a: 1, r1: 'flores: 3 columnas, 9 casillas' }, '$\\tfrac35 \\text{ de } 15 = 9$'],
            ['Las rosas son un tercio de las flores. Ojo: de las flores, no del terreno.', { r1: 'rosas: 1/3 de las flores' }],
            ['La zona de flores tiene 3 filas iguales. Un tercio es una fila.', { b: 1, r1: 'una fila de las flores' }],
            ['Las rosas son 3 casillas de 15: eso es 1/5 de todo el terreno.', { r2: '3/15 = 1/5 del terreno' }, '$\\tfrac{3}{15} = \\tfrac15$'],
            ['Atajo: se multiplica arriba con arriba y abajo con abajo.', { r2: '1/3 · 3/5 = 3/15' }, '$\\tfrac13 \\cdot \\tfrac35 = \\tfrac{3}{15}$'],
          ], 'La parte de una parte se saca de la primera zona, no del total. En números, las fracciones se multiplican.'),
        xpHaz('rejilla', 'Hay 20 casillas. Se siembran $\\tfrac45$ y, **de lo sembrado**, $\\tfrac14$ es cilantro. Pinta las casillas de cilantro.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 4, sol: [0, 1, 2, 3], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Primero halla cuántas casillas se sembraron; después toma la cuarta parte de esas.' },
          'Sembradas: $\\tfrac45 \\text{ de } 20 = 16$. Cilantro: $\\tfrac14 \\text{ de } 16 = 4$.')]],
      'Más difícil: la parte de lo que quedó': [['Paso a paso: dos gastos del total',
        xpMira('dibujo', 'Hay que **leer bien** de qué se saca cada fracción. Aquí las dos se sacan del sueldo completo.',
          { dib: sueldo, v: { a: 0, b: 0, c: 0, r1: '1/3 y 1/5, las dos del sueldo', r2: '' }, alto: 190 }, [
            ['De 900 mil, un tercio va a transporte y un quinto del sueldo, a mercado.', {}],
            ['Un tercio: 900 repartido entre 3 da 300 mil.', { a: 1, r2: '900 ÷ 3 = 300' }, '$900 \\div 3 = 300$'],
            ['Un quinto: 900 repartido entre 5 da 180 mil.', { b: 1, r2: '900 ÷ 5 = 180' }, '$900 \\div 5 = 180$'],
            ['Si fueran dos quintos, serían dos de esas partes: 360 mil.', { r2: 'dos quintos: 2 · 180 = 360' }, '$2 \\cdot 180 = 360$'],
            ['Lo que queda es el sueldo menos los dos gastos: 420 mil.', { c: 1, r1: 'queda lo demás', r2: '900 − 300 − 180 = 420' }, '$900 - 300 - 180 = 420$'],
            ['Si dijera «un quinto de lo que queda» tras el transporte, sería de 600.', { r1: 'otra pregunta, otra cuenta', r2: '600 ÷ 5 = 120' }, '$600 \\div 5 = 120$'],
          ], '«Del sueldo» se saca del total; «de lo que queda» se saca de lo que sobró. Lee eso antes de calcular.'),
        xpHaz('casillas', 'De 800 mil, $\\tfrac{3}{10}$ del total son arriendo y $\\tfrac18$ del total, servicios. Pon cada valor y lo que queda.',
          { filas: [{ tex: '$\\text{arriendo}$', r: '240 mil' }, { tex: '$\\text{servicios}$', r: '100 mil' }, { tex: '$\\text{queda}$', r: '460 mil' }], fichas: ['240 mil', '80 mil', '100 mil', '70 mil', '460 mil', '560 mil'], pista: 'Divide el total entre el número de abajo y multiplica por el de arriba.' },
          '$800 \\div 10 \\cdot 3 = 240$, $800 \\div 8 = 100$ y quedan $460$ mil.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con fracciones, para que no te pasen.',
          { dib: errores, v: { m1: '1/5 + 2/5 = 3/10', b1: '1/5 + 2/5 = 3/5', f1: 0, m2: '1/8 más que 1/3', b2: '1/3 más que 1/8', f2: 0, m3: '1/2 + 2/5 = 3/7', b3: '5/10 + 4/10', f3: 0, m4: '2/3 = 4/5', b4: '2/3 = 4/6', f4: 0 }, alto: 196 }, [
            ['Error 1: al sumar pedazos iguales, sumar también los de abajo.', { f1: 1 }],
            ['Un quinto más dos quintos son tres quintos. El pedazo sigue igual.', {}, '$\\tfrac15 + \\tfrac25 = \\tfrac35$'],
            ['Error 2: creer que 1/8 es mayor porque 8 es mayor que 3.', { f2: 1 }],
            ['Partir en más partes deja pedazos más pequeños.', {}, '$\\tfrac18 < \\tfrac13$'],
            ['Error 3: sumar pedazos de distinto tamaño. Primero van a décimos: 9/10.', { f3: 1 }, '$\\tfrac{5}{10} + \\tfrac{4}{10} = \\tfrac{9}{10}$'],
            ['Error 4: sumar 2 arriba y abajo. Para no cambiar el valor se multiplica.', { f4: 1 }, '$\\tfrac{2 \\cdot 2}{3 \\cdot 2} = \\tfrac46$'],
          ], 'Pedazos iguales antes de sumar; abajo no se suma; y para una equivalente se multiplica o divide, nunca se suma.'),
        xpHaz('casillas', 'Suma sin caer en las trampas.',
          { filas: [{ tex: '$\\tfrac27 + \\tfrac37$', r: '5/7' }, { tex: '$\\tfrac14 + \\tfrac25$', r: '13/20' }], fichas: ['5/7', '5/14', '13/20', '3/9', '3/20', '6/7'], pista: 'En la segunda, pasa primero las dos a veinteavos.' },
          '$\\tfrac27 + \\tfrac37 = \\tfrac57$ y $\\tfrac{5}{20} + \\tfrac{8}{20} = \\tfrac{13}{20}$.')]],
    },
    practica: {
      'Paso a paso: cortar en partes iguales': ['corta-iguales'],
      'Paso a paso: simplificar y agrandar': ['fraccion-gemela'],
      'Paso a paso: una fracción en medio': ['entre-fracciones'],
      'Paso a paso: restar pedazos': ['resta-falta'],
      'Paso a paso: la parte de una parte': ['parte-de-parte'],
      'Paso a paso: dos gastos del total': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir, cortar en iguales, equivalentes, pedazo común, sumar y restar, parte de una parte y leer de qué se saca.',
  });

  // ============================================================================== 3 · decimales y el porcentaje como factor
  const decimas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 38, 300, 34, 'fc', 4) + K.r(20, 38, 30 * v.k, 34, 'fa', 4);
    for (let i = 1; i < 10; i++) h += K.f(v.c, K.l(20 + 30 * i, 38, 20 + 30 * i, 72, ''));
    let b = K.r(20, 88, 300, 34, 'fc', 4) + K.r(20, 88, 30 * v.k2, 34, 'fg', 4);
    for (let i = 1; i < 10; i++) b += K.l(20 + 30 * i, 88, 20 + 30 * i, 122, '');
    return h + K.f(v.s, b) + K.t(170, 168, v.n, 'B ta');
  };
  const rectaDec = (v, K) => {
    const X = u => 20 + 300 * u, y = 100;
    let h = K.t(170, 26, v.t, 'ta') + K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 20; i++) { const g = i % 2 ? 5 : 9; h += K.l(X(i / 20), y - g, X(i / 20), y + g, 'lm'); }
    h += K.t(20, y + 28, '0', 's tm') + K.t(170, y + 28, '0.5', 's tm') + K.t(320, y + 28, '1', 's tm');
    h += K.f(v.q, K.ar(20, y - 18, X(v.x), y - 18, 'la gr') + K.c(X(v.x), y, 6, 'fA') + K.t(Math.max(46, Math.min(294, X(v.x))), 64, v.l, 'b ta'));
    return h + K.t(170, 172, v.r, 'tg');
  };
  const punto = (v, K) => {
    const d = String(v.d), W = 34, x0 = 170 - d.length * W / 2, p = ent(v.p);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < d.length; i++) {
      const sobra = i < p - 1 && /^0+$/.test(d.slice(0, i + 1));
      h += K.r(x0 + i * W + 3, 52, 28, 38, sobra ? 'fc d' : 'fa', 6) + K.t(x0 + i * W + 17, 78, d[i], sobra ? 'b tm' : 'b');
    }
    return h + K.c(x0 + v.p * W, 100, 5, 'fG') + K.t(x0 + v.p * W, 122, 'punto', 's tg') + K.t(170, 154, v.r, 'b tg');
  };
  const bloques = (v, K) => {
    const k = ent(v.k);
    let h = K.t(170, 28, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(21 + 30 * i, 52, 28, 42, i < k ? 'fa' : 'fc', 4);
    h += K.f(v.h, K.r(21 + 30 * k, 52, 14, 42, 'fg', 3));
    for (let i = 0; i < 10; i++) h += K.t(35 + 30 * i, 112, '8', i < k ? 's ta' : 's tm');
    return h + K.t(170, 144, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };
  const armar = (v, K) => {
    let h = '';
    [[v.a, 60, '25 %', '100', 'fa'], [v.b, 170, '10 %', '40', 'fg'], [v.c, 280, '1 %', '4', 'fo']].forEach(([f, x, p, n, tono]) => {
      h += K.f(f, K.r(x - 46, 20, 92, 64, tono, 10) + K.t(x, 43, p, '') + K.t(x, 72, n, 'b'));
    });
    h += K.r(20, 108, 300, 26, 'fc', 4) + K.f(v.a, K.r(20, 108, 75, 26, 'fa', 3)) + K.f(v.b, K.r(95, 108, 30, 26, 'fg', 3)) + K.f(v.c, K.r(125, 108, 4, 26, 'fo', 1));
    return h + K.t(20, 152, '0', 's tm', 'start') + K.t(320, 152, 'total: 400', 's tm', 'end') + K.t(170, 180, v.r, 'b tg');
  };
  const cambios = (v, K) => {
    const fil = (y, rot, n, tono) => K.t(72, y + 19, rot, 's', 'end') + K.r(80, y, n * 1.6, 28, tono, 4) + K.t(88 + n * 1.6, y + 19, `${ent(n)}`, 's', 'start');
    return fil(18, 'antes', 100, 'fa') + K.f(v.a, fil(58, 'sube 30 %', 100 + 30 * v.s, 'fg')) + K.f(v.b, fil(98, 'baja 20 %', 130 - 26 * v.u, 'fo')) +
      K.t(170, 154, v.t, 'ta') + K.t(170, 180, v.r, 'b tg');
  };
  const sube = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 54, 240, 38, 'fa', 4) + K.t(140, 78, '900 000', '');
    h += K.f(v.e, K.r(260, 54, 19.2, 38, 'fg', 3) + K.t(284, 44, '+ 72 000', 's tg'));
    h += K.f(v.f, K.t(140, 110, '100 %', 's ta') + K.t(276, 110, '8 %', 's tg'));
    return h + K.t(170, 142, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };

  xpDetalla('icf-ma-base-3', {
    antes: [
      ['Desde cero: el punto y las décimas',
        xpMira('dibujo', 'Empecemos desde cero. Un número **decimal** sirve para escribir enteros y pedazos, usando un **punto**.',
          { dib: decimas, v: { c: 0, k: 0, s: 0, k2: 4, t: 'un entero', n: '1' }, alto: 186 }, [
            ['Un entero es una cosa completa. Piensa en una barra de chocolate.', { k: 10 }, '$1$'],
            ['La partimos en 10 trozos iguales. Cada trozo es una décima.', { c: 1, k: 1, t: 'una décima: 1 de 10', n: '1/10' }, '$\\tfrac{1}{10}$'],
            ['Una décima se escribe 0.1: cero enteros, punto y una décima.', { n: '0.1' }, '$\\tfrac{1}{10} = 0.1$'],
            ['Si tomas siete trozos son siete décimas, y se escribe 0.7.', { k: 7, t: 'siete décimas', n: '0.7' }, '$\\tfrac{7}{10} = 0.7$'],
            ['Una barra entera y cuatro décimas de otra se escribe 1.4.', { k: 10, s: 1, t: '1 entero y 4 décimas', n: '1.4' }, '$1 + \\tfrac{4}{10} = 1.4$'],
            ['El punto separa: a la izquierda van los enteros y a la derecha los pedazos.', { t: 'enteros . pedazos' }],
            ['En muchos cuadernos se usa coma, 1,4. Aquí escribimos punto: 1.4.', { t: 'coma o punto: lo mismo' }],
          ], 'A la izquierda del punto van los enteros; la primera cifra a la derecha cuenta décimas.'),
        xpHaz('casillas', 'Escribe cada cantidad como número decimal.',
          { filas: [{ tex: '$\\tfrac{9}{10}$', r: '0.9' }, { tex: '$\\text{2 enteros y 6 décimas}$', r: '2.6' }], fichas: ['0.9', '9.1', '2.6', '0.26', '6.2', '0.09'], pista: 'Los enteros van antes del punto y las décimas justo después.' },
          '$\\tfrac{9}{10} = 0.9$ y dos enteros con seis décimas son $2.6$.')],
    ],
    luego: {
      'Desde cero: décimas y centésimas': [['Paso a paso: decimales en la recta',
        xpMira('dibujo', 'Ubiquemos decimales en una **recta de 0 a 1**. Cada rayita vale 0.05, es decir, cinco centésimas.',
          { dib: rectaDec, v: { x: 0, q: 0, l: '', t: 'cada rayita vale 0.05', r: '' }, alto: 188 }, [
            ['De 0 a 1 hay 20 pasos iguales y cada uno vale 5 centésimas.', { r: '20 pasos de 5 centésimas' }],
            ['0.15 son 15 centésimas. Como 15 ÷ 5 = 3, son 3 rayitas.', { q: 1, x: 0.15, l: '0.15', r: '15 ÷ 5 = 3 rayitas' }, '$15 \\div 5 = 3$'],
            ['0.2 es lo mismo que 0.20, veinte centésimas: 4 rayitas desde el 0.', { x: 0.2, l: '0.2', r: '20 ÷ 5 = 4 rayitas' }, '$0.2 = 0.20$'],
            ['No lo confundas con 0.02: son solo 2 centésimas, casi pegado al 0.', { x: 0.02, l: '0.02', r: 'ni siquiera una rayita' }, '$0.02 < 0.2$'],
            ['Una fracción también cabe: 7/20 son 35 centésimas, 7 rayitas.', { x: 0.35, l: '7/20', r: '35 ÷ 5 = 7 rayitas' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
            ['Y 9/10 son 90 centésimas: 18 rayitas, muy cerca del 1.', { x: 0.9, l: '9/10', r: '90 ÷ 5 = 18 rayitas' }, '$\\tfrac{9}{10} = 0.90$'],
          ], 'Para ubicar un número, pásalo a centésimas y divide entre 5: así sabes cuántas rayitas hay desde el 0.'),
        xpHaz('dibujo', 'Arrastra el punto por la recta hasta **0.65**. Cada rayita vale 0.05.',
          { dib: (v, K) => rectaDec({ x: v.x, q: 0, l: '', t: 'busca 0.65', r: '' }, K), v: { x: 0 }, metas: { x: 0.65 }, alto: 188,
            manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, en: v => [20 + 300 * v.x, 100], de: x => (x - 20) / 300 }], dice: v => `Llevas ${Math.round(v.x * 20)} rayitas desde el 0.` },
          '$65 \\div 5 = 13$ rayitas: un poco más allá de la mitad.')]],
      'Correr el punto': [['Paso a paso: hacia dónde y cuánto',
        xpMira('dibujo', 'Dos preguntas bastan para correr el punto: **hacia qué lado** y **cuántos lugares**. Mira cada cifra en su casilla.',
          { dib: punto, v: { d: '0048', p: 1, t: '0.0<tspan>48</tspan> × 100', r: '' }, alto: 168 }, [
            ['Primera pregunta: ¿crece o se achica? Por 100 el número crece.', { r: 'crece' }, '$0.048 \\times 100$'],
            ['Si crece, el punto va a la derecha; si se achica, a la izquierda.', { r: 'va a la derecha' }],
            ['Segunda pregunta: ¿cuántos lugares? Tantos como ceros: el 100 tiene dos.', { r: 'dos lugares' }],
            ['El punto salta dos casillas a la derecha. Los ceros de adelante sobran: 4.8.', { p: 3, r: '= 4.8' }, '$0.048 \\times 100 = 4.8$'],
            ['Otro: 7 por 0.01 se achica. El 7 se puede escribir 007.', { d: '007', p: 3, t: '7 × 0.01', r: 'a la izquierda' }, '$7 \\times 0.01$'],
            ['Corre dos lugares a la izquierda y se rellena con ceros: 0.07.', { p: 1, r: '= 0.07' }, '$7 \\times 0.01 = 0.07$'],
          ], 'Por más de 1 el punto va a la derecha; por 0.1 o 0.01, a la izquierda. Si faltan casillas, se ponen ceros.'),
        xpHaz('casillas', 'Corre el punto: primero decide el lado y después cuenta los lugares.',
          { filas: [{ tex: '$0.093 \\times 100$', r: '9.3' }, { tex: '$64 \\times 0.01$', r: '0.64' }, { tex: '$5.2 \\times 1000$', r: '5200' }], fichas: ['9.3', '0.93', '0.64', '6400', '5200', '520'], pista: 'Por 100 son dos lugares, por 1000 son tres y por 0.01 son dos hacia la izquierda.' },
          '$0.093 \\to 9.3$, $64 \\to 0.64$ y $5.2 \\to 5200$.')]],
      'De cada cien': [['Paso a paso: 10 %, 5 % y 1 %',
        xpMira('dibujo', 'El signo **%** se lee «por ciento»: de cada 100. Con tres piezas fáciles se saca casi cualquier porcentaje de 80 sillas.',
          { dib: bloques, v: { k: 0, h: 0, t: '80 sillas en 10 bloques de 8', r1: '', r2: '' }, alto: 188 }, [
            ['El 10 % es una de 10 partes iguales: 80 ÷ 10 = 8 sillas.', { k: 1, r1: '10 % de 80', r2: '80 ÷ 10 = 8' }, '$10\\,\\% \\text{ de } 80 = 8$'],
            ['El 5 % es la mitad del 10 %: son 4 sillas, medio bloque.', { k: 0, h: 1, r1: '5 %: la mitad del 10 %', r2: '8 ÷ 2 = 4' }, '$5\\,\\% \\text{ de } 80 = 4$'],
            ['Para el 45 % se toman cuatro veces el 10 % y una vez el 5 %.', { k: 4, h: 1, r1: '45 %: cuatro de 10 % y una de 5 %', r2: '' }, '$45 = 4 \\cdot 10 + 5$'],
            ['Cuatro bloques son 32 y medio bloque son 4: en total 36 sillas.', { r2: '32 + 4 = 36 sillas' }, '$4 \\cdot 8 + 4 = 36$'],
            ['El 1 % es una de 100 partes: 80 ÷ 100 = 0.8.', { r1: '1 % de 80', r2: '80 ÷ 100 = 0.8' }, '$1\\,\\% \\text{ de } 80 = 0.8$'],
            ['Por el otro camino sale igual: 45 % es 0.45 y 0.45 · 80 = 36.', { r1: 'comprobación', r2: '0.45 · 80 = 36' }, '$0.45 \\cdot 80 = 36$'],
          ], 'El 10 % es dividir entre 10, el 5 % es su mitad y el 1 % es dividir entre 100. Con ellos se arman los demás.'),
        xpHaz('rejilla', 'En un salón de **40** sillas está ocupado el **25 %**. Pinta las sillas ocupadas.',
          { f: 4, c: 10, cumple: c => c.filter(x => x === 1).length === 10, sol: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Halla el 10 % y el 5 % de 40 y júntalos hasta completar 25 %.' },
          '$10\\,\\%$ son 4 sillas y $5\\,\\%$ son 2: $4 + 4 + 2 = 10$.')],
      ['Paso a paso: armar un porcentaje',
        xpMira('dibujo', 'Un porcentaje se puede **armar con pedazos**. Para el 36 % de 400 juntamos 25 %, 10 % y 1 %.',
          { dib: armar, v: { a: 0, b: 0, c: 0, r: '36 % = 25 % + 10 % + 1 %' }, alto: 192 }, [
            ['Se escogen porcentajes fáciles que juntos den 36 por ciento.', {}, '$25 + 10 + 1 = 36$'],
            ['El 25 % es la cuarta parte: 400 ÷ 4 = 100.', { a: 1, r: '25 %: 400 ÷ 4 = 100' }, '$400 \\div 4 = 100$'],
            ['El 10 % de 400 se halla dividiendo entre 10: son 40.', { b: 1, r: '10 %: 400 ÷ 10 = 40' }, '$400 \\div 10 = 40$'],
            ['El 1 % de 400 se halla dividiendo entre 100: son 4.', { c: 1, r: '1 %: 400 ÷ 100 = 4' }, '$400 \\div 100 = 4$'],
            ['Se juntan las tres cantidades: 100 + 40 + 4 = 144.', { r: '36 % de 400 = 144' }, '$100 + 40 + 4 = 144$'],
            ['50 % es la mitad. El 20 % dobla al 10 % y el 2 % dobla al 1 %.', { r: '20 % de 400: 80   y   2 %: 8' }, '$20\\,\\% = 2 \\cdot 10\\,\\%$'],
          ], 'Calcula el 1 % y el 10 % del total; con ellos, la mitad y el cuarto armas cualquier porcentaje.'),
        xpHaz('fichas', 'El total es **600**. Pon las **tres** cartas que juntas son el **16 %**.',
          { slots: [{ x: 170, y: 40, w: 220, h: 54, n: 3, et: 'tres cartas' }], fichas: ['60', '300', '30', '120', '6', '12'], meta: [['60', '30', '6']], alto: 96, pista: 'Parte el 16 % en 10 %, 5 % y 1 %.' },
          '$60 + 30 + 6 = 96$, que es el $16\\,\\%$ de 600.')]],
      'El porcentaje como factor': [['Paso a paso: dos cambios seguidos',
        xpMira('dibujo', 'Un **factor** es el número por el que se multiplica. ¿Qué pasa si un precio **sube** y después **baja**?',
          { dib: cambios, v: { a: 0, s: 0, b: 0, u: 0, t: 'empezamos con 100', r: '' }, alto: 190 }, [
            ['Con un precio de 100, el resultado se lee directo como porcentaje.', {}, '$100$'],
            ['Sube 30 %: se multiplica por 1.3 y queda en 130.', { a: 1, s: 1, t: 'factor 1.3', r: '100 · 1.3 = 130' }, '$100 \\cdot 1.3 = 130$'],
            ['Ahora baja 20 %. Ese 20 % se saca de 130, no de 100.', { b: 1, t: 'factor 0.8, sobre 130', r: '' }, '$130 \\cdot 0.8$'],
            ['Para 130 · 0.8 haz 130 · 8 = 1 040 y corre un lugar: 104.', { u: 1, r: '130 · 0.8 = 104' }, '$130 \\cdot 0.8 = 104$'],
            ['Los dos factores se pueden juntar: 1.3 · 0.8 = 1.04.', { t: 'los dos factores juntos', r: '1.3 · 0.8 = 1.04' }, '$1.3 \\cdot 0.8 = 1.04$'],
            ['No sirve restar los porcentajes: 30 − 20 daría 110, y es falso.', { t: 'no se restan', r: 'quedan 104, no 110' }, '$104 \\neq 110$'],
          ], 'Cada cambio es un factor y actúa sobre el valor que dejó el anterior: se multiplican, no se suman ni restan.'),
        xpHaz('casillas', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. Pon cuánto vale tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir}$', r: '140' }, { tex: '$\\text{al bajar}$', r: '70' }], fichas: ['140', '60', '70', '90', '40', '50'], pista: 'Primero multiplica 100 por el factor de subida; el segundo factor va sobre ese resultado.' },
          '$100 \\cdot 1.4 = 140$ y $140 \\cdot 0.5 = 70$.')]],
      'Más difícil: volver al precio de antes': [['Paso a paso: calcular un aumento',
        xpMira('dibujo', 'Un **aumento** es lo que se le suma a un precio. Hagamos las cuentas de una bicicleta de 900 000 que sube 8 %.',
          { dib: sube, v: { e: 0, f: 0, t: 'precio de antes', r1: '', r2: '' }, alto: 190 }, [
            ['El precio de antes es el entero, el 100 % de la bicicleta.', {}, '$900\\,000$'],
            ['Primero el 8 % como decimal: el punto corre dos lugares a la izquierda.', { t: '8 % = 0.08', r1: '8 % = 0.08' }, '$8\\,\\% = 0.08$'],
            ['El aumento es 0.08 · 900 000. Piensa en 8 · 9 000 = 72 000.', { e: 1, r1: 'aumento: 0.08 · 900 000', r2: '72 000' }, '$0.08 \\cdot 900\\,000 = 72\\,000$'],
            ['El precio nuevo es el de antes más el aumento: 972 000.', { t: 'precio nuevo', r1: '900 000 + 72 000', r2: '972 000' }, '$900\\,000 + 72\\,000 = 972\\,000$'],
            ['En un solo paso se multiplica por 1.08: el 1 es lo de antes.', { f: 1, r1: '900 000 · 1.08' }, '$900\\,000 \\cdot 1.08 = 972\\,000$'],
            ['Los dos caminos dan igual. Uno sirve para comprobar el otro.', { t: 'dos caminos, un resultado' }],
          ], 'Aumento: porcentaje como decimal por el precio. Precio nuevo: precio más aumento, o precio por 1 más el decimal.'),
        xpHaz('casillas', 'Un computador de 2 500 000 sube 4 %. Completa las cuentas.',
          { filas: [{ tex: '$4\\,\\% \\text{ como decimal}$', r: '0.04' }, { tex: '$\\text{aumento}$', r: '100 000' }, { tex: '$\\text{factor}$', r: '1.04' }, { tex: '$\\text{precio nuevo}$', r: '2 600 000' }], fichas: ['0.04', '0.4', '100 000', '10 000', '1.04', '1.4', '2 600 000'], pista: 'Con una sola cifra el porcentaje lleva un cero después del punto.' },
          '$0.04 \\cdot 2\\,500\\,000 = 100\\,000$ y el precio queda en $2\\,600\\,000$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Estos son los **cuatro errores** más comunes con porcentajes. Revisa siempre si tu resultado tiene sentido.',
          { dib: errores, v: { m1: '7 % = 0.7', b1: '7 % = 0.07', f1: 0, m2: '600 · 0.9 = 5400', b2: '600 · 0.9 = 540', f2: 0, m3: '40 000 − 10', b3: '40 000 · 0.9', f3: 0, m4: '+10 y −10: 100', b4: 'quedan 99', f4: 0 }, alto: 196 }, [
            ['Error 1: poner mal el punto. El 7 % es 7 centésimas.', { f1: 1 }, '$7\\,\\% = 0.07$'],
            ['Error 2: multiplicar por menos de 1 y que el número crezca.', { f2: 1 }],
            ['Piensa 6 · 90 = 540. Tiene que dar menos que 600.', {}, '$600 \\cdot 0.9 = 540$'],
            ['Error 3: restar el porcentaje como si fueran pesos.', { f3: 1 }],
            ['Un descuento del 10 % es pagar el 90 %: quedan 36 000.', {}, '$40\\,000 \\cdot 0.9 = 36\\,000$'],
            ['Error 4: creer que subir 10 % y bajar 10 % deja todo igual.', { f4: 1 }],
            ['De 100 pasas a 110, y el 10 % de 110 es 11: quedan 99.', {}, '$110 \\cdot 0.9 = 99$'],
          ], 'El porcentaje es un decimal de centésimas; bajar siempre achica; y subir y bajar lo mismo no se cancela.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$700 \\cdot 0.6$', r: '420' }, { tex: '$3\\,\\% \\text{ como decimal}$', r: '0.03' }, { tex: '$600 \\text{ menos el } 5\\,\\%$', r: '570' }], fichas: ['420', '4200', '0.03', '0.3', '570', '595'], pista: 'Por menos de 1 el número se achica. Quitar el 5 % es quedarse con el 95 %.' },
          '$700 \\cdot 0.6 = 420$, $3\\,\\% = 0.03$ y $600 \\cdot 0.95 = 570$.')]],
    },
    practica: {
      'Paso a paso: decimales en la recta': ['cuelga-decimales'],
      'Paso a paso: hacia dónde y cuánto': ['corre-coma'],
      'Paso a paso: 10 %, 5 % y 1 %': ['rejilla-otra'],
      'Paso a paso: armar un porcentaje': ['pedazos-porciento'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: calcular un aumento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Décimas y centésimas, correr el punto, porcentajes por piezas, factores seguidos, aumentos y volver atrás.',
  });

  // ================================================================================= 4 · orden de operaciones y despeje
  const signos = (v, K) => {
    const f = ent(v.f), c = ent(v.c), a = ent(v.a), q = ent(v.q);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) {
      const k = i * c + j, fuera = k >= f * c - q;
      h += K.c(170 - (c - 1) * 15 + j * 30, 54 + i * 26, 10, fuera ? 'fc d' : k < a ? 'fa' : 'fg');
    }
    return h + K.t(170, 192, v.r, 'b tg');
  };
  const parentesis = (v, K) => {
    const X = i => 50 + 40 * i, s = ['3', '+', '5', '·', '4', '−', '2'];
    let h = K.t(170, 28, v.t, 'ta') + K.f(v.p, K.r(X(v.a) - 19, 58, X(v.b) - X(v.a) + 38, 44, 'fa', 10));
    s.forEach((t, i) => { h += K.t(X(i), 87, t, 'b'); });
    h += K.f(v.p, K.t(X(v.a) - 14, 86, '(', 'b ta') + K.t(X(v.b) + 14, 86, ')', 'b ta'));
    return h + K.t(170, 136, v.r, '') + K.t(170, 170, v.s, 'b tg');
  };
  const cadenaX = (v, K) => {
    const F = [['Pedro', 'x', '1'], ['Rosa', 'x + 7', '8'], ['Tomás', '2(x + 7)', '16'], ['Uma', '2(x + 7) − 5', '11']];
    let h = '';
    F.forEach(([n, e, val], i) => {
      const y = 10 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 14, y, 84, 32, n, 'fc') + caja(K, 108, y, 154, 32, e, i % 2 ? 'fg' : 'fa', 'b') + K.f(v.p, K.t(304, y + 22, `= ${val}`, 'b to')));
    });
    return h + K.f(v.p, K.t(304, 192, 'si x = 1', 's to')) + K.f(v.w, K.t(138, 192, '2x + 7 dobla solo la x', 's tf'));
  };
  const maquina = (v, K) => {
    const y = 64;
    return K.t(170, 18, v.t, 'ta') + K.c(34, y, 22, 'fc') + K.t(34, y + 6, v.e, 'b ta') + K.t(34, y + 40, 'entra', 's tm') +
      K.l(56, y, 84, y, 'lm') + caja(K, 84, y - 22, 66, 44, v.m1, 'fa', 'b') + K.l(150, y, 180, y, 'lm') + caja(K, 180, y - 22, 66, 44, v.m2, 'fg', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s, 'b tg') + K.t(302, y + 40, 'sale', 's tm') + K.t(170, 132, v.r, 'b');
  };
  const balanza = (v, K) => {
    const g = (v.g || 0) * 14, yl = 78 + g, yr = 78 - g;
    return K.t(170, 24, v.t, 'ta') + K.p([[154, 142], [186, 142], [170, 82]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + caja(K, 18, yl + 10, 104, 32, v.L, 'fc', 'b') + K.l(270, yr, 270, yr + 10, 'lm') + caja(K, 218, yr + 10, 104, 32, v.R, 'fc', 'b') +
      K.t(170, 170, Math.abs(v.g || 0) > 0.5 ? 'se inclinó' : 'derecha', Math.abs(v.g || 0) > 0.5 ? 'tf' : 'to');
  };
  const renglones = (v, K) => {
    const R = [['7x − 4 = 3x + 20', ''], ['4x − 4 = 20', '− 3x'], ['4x = 24', '+ 4'], ['x = 6', '÷ 4']];
    let h = '';
    R.forEach(([e, op], i) => {
      const y = 14 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 40, y, 188, 30, e, i === 3 ? 'fo' : 'fa', 'b'));
      if (i) h += K.f(clip(v.o - i + 1), caja(K, 252, y - 6, 70, 30, op, 'fg', 'b'));
    });
    return h + K.t(287, 24, 'se hace', 's tm') + K.t(170, 198, v.k, 'tg');
  };
  const plan = (v, K) => {
    let h = K.r(20, 40, 300, 32, 'fc', 3) + K.f(v.a, K.r(20, 40, 204.5, 32, 'fa', 3) + K.t(122, 30, 'fijo: 15 000', 's ta'));
    for (let i = 0; i < 14; i++) h += K.f(v.b, K.r(224.5 + i * 6.8, 40, 5.8, 32, 'fg', 1));
    h += K.f(v.b, K.t(272, 30, '500 · g', 's tg')) + K.cota(20, 82, 320, 82, 'total: 22 000');
    return h + K.t(170, 128, v.l1, '') + K.t(170, 156, v.l2, 'ta') + K.t(170, 184, v.l3, 'b tg');
  };

  xpDetalla('icf-ma-base-4', {
    antes: [
      ['Desde cero: los signos de una cuenta',
        xpMira('dibujo', 'Empecemos desde cero: antes de las letras, hay que saber qué pide cada **signo** de una cuenta.',
          { dib: signos, v: { f: 1, c: 6, a: 4, q: 0, t: '4 + 2', r: '6' }, alto: 204 }, [
            ['El signo + junta: 4 bolitas y 2 bolitas son 6.', {}, '$4 + 2 = 6$'],
            ['El signo − quita: de 6 se van 5 y queda 1.', { a: 6, q: 5, t: '6 − 5', r: '1' }, '$6 - 5 = 1$'],
            ['El punto · significa «por», igual que ×: 3 filas de 4 son 12.', { f: 3, c: 4, a: 12, q: 0, t: '3 · 4', r: '12' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ reparte: 12 en 2 filas iguales son 6 en cada una.', { f: 2, c: 6, t: '12 ÷ 2', r: '6 en cada fila' }, '$12 \\div 2 = 6$'],
            ['El paréntesis ( ) encierra lo que se hace primero.', { f: 3, c: 4, a: 8, t: '(2 + 1) · 4', r: '3 · 4 = 12' }, '$(2 + 1) \\cdot 4 = 12$'],
            ['El numerito de arriba es una potencia: 5² es 5 · 5.', { f: 5, c: 5, a: 25, t: '5²', r: '5 · 5 = 25' }, '$5^2 = 25$'],
            ['Una raya de fracción, como 10/2, también quiere decir dividir.', { f: 2, c: 5, a: 10, t: '10/2', r: '10 ÷ 2 = 5' }, '$\\tfrac{10}{2} = 5$'],
          ], 'Más junta, menos quita, el punto repite, ÷ reparte, el paréntesis manda y la potencia repite un producto.'),
        xpHaz('casillas', 'Calcula cada cuenta según su signo.',
          { filas: [{ tex: '$7 \\cdot 3$', r: '21' }, { tex: '$36 \\div 4$', r: '9' }, { tex: '$6^2$', r: '36' }], fichas: ['21', '10', '9', '32', '36', '12'], pista: 'La potencia no es multiplicar por 2: es multiplicar el 6 por sí mismo.' },
          '$7 \\cdot 3 = 21$, $36 \\div 4 = 9$ y $6^2 = 6 \\cdot 6 = 36$.')],
    ],
    luego: {
      'La cuenta por capas': [['Paso a paso: dónde va el paréntesis',
        xpMira('dibujo', 'Con los mismos números, mover el **paréntesis** cambia el resultado. Reto: que 3 + 5 · 4 − 2 dé **30**.',
          { dib: parentesis, v: { p: 0, a: 0, b: 2, t: 'sin paréntesis', r: '', s: '' }, alto: 186 }, [
            ['Sin paréntesis va primero 5 · 4 = 20. Luego 3 + 20 − 2.', { r: '3 + 20 − 2' }, '$3 + 5 \\cdot 4 - 2$'],
            ['Eso da 21 y queremos 30. Hay que cambiar qué se hace primero.', { s: '= 21, no es 30' }, '$= 21$'],
            ['Probamos encerrar 3 + 5. Adentro da 8.', { p: 1, t: 'primer intento', r: '8 · 4 − 2', s: '' }, '$(3 + 5) \\cdot 4 - 2$'],
            ['Sigue 8 · 4 = 32 y 32 − 2 = 30. Ese paréntesis sirve.', { s: '32 − 2 = 30: sirve' }, '$32 - 2 = 30$'],
            ['Probemos encerrar 4 − 2: adentro da 2 y queda 3 + 5 · 2.', { a: 4, b: 6, t: 'otro intento', r: '3 + 5 · 2', s: '' }, '$3 + 5 \\cdot (4 - 2)$'],
            ['Eso da 13: no sirve. Prueba cada lugar y haz la cuenta completa.', { s: '3 + 10 = 13: no' }, '$3 + 10 = 13$'],
          ], 'El paréntesis se resuelve primero: prueba dónde ponerlo y haz la cuenta capa por capa hasta el final.'),
        xpHaz('casillas', 'Los mismos números con el paréntesis en dos lugares. Pon cada resultado.',
          { filas: [{ tex: '$(1 + 5) \\cdot 3 - 2$', r: '16' }, { tex: '$1 + 5 \\cdot (3 - 2)$', r: '6' }], fichas: ['16', '6', '14', '4', '8', '12'], pista: 'Primero lo de adentro del paréntesis, luego el producto y al final sumas y restas.' },
          '$6 \\cdot 3 - 2 = 16$ y $1 + 5 \\cdot 1 = 6$.')],
      ['Paso a paso: de palabras a letras',
        xpMira('dibujo', 'Una **expresión** es una cuenta escrita con letras. Con una sola, la x, se escribe lo que tienen cuatro personas.',
          { dib: cadenaX, v: { n: 0, p: 0, w: 0 }, alto: 204 }, [
            ['Pedro tiene x láminas. No sabemos cuántas, así que usamos una letra.', { n: 1 }, '$x$'],
            ['Rosa tiene 7 más que Pedro: a la x se le suma 7.', { n: 2 }, '$x + 7$'],
            ['Tomás tiene el doble de Rosa. Doble es 2 veces; triple, 3 veces.', { n: 3 }, '$2(x + 7)$'],
            ['Un número pegado a un paréntesis o a una letra multiplica: 2x es 2 · x.', { n: 3 }, '$2x = 2 \\cdot x$'],
            ['El paréntesis dice que se dobla todo lo de Rosa, no solo la x.', { w: 1 }, '$2(x + 7) \\neq 2x + 7$'],
            ['Uma tiene 5 menos que Tomás: a todo lo de Tomás se le quitan 5.', { n: 4, w: 0 }, '$2(x + 7) - 5$'],
            ['Prueba con x = 1: Rosa tiene 8, Tomás 16 y Uma 11.', { p: 1 }, '$2 \\cdot 8 - 5 = 11$'],
          ], 'Escribe en orden: cada persona parte de la expresión anterior; si se multiplica todo, va entre paréntesis.'),
        xpHaz('fichas', 'Gael tiene **x** pesos. Hugo, 2 menos que Gael. Iris, el cuádruple (4 veces) de Hugo. Pon lo de cada uno.',
          { slots: [{ x: 90, y: 28, w: 110, et: 'Hugo' }, { x: 250, y: 28, w: 110, et: 'Iris' }], fichas: ['x − 2', '2 − x', '4(x − 2)', '4x − 2', 'x + 2'], meta: ['x − 2', '4(x − 2)'], alto: 84, pista: 'Primero lo de Hugo. Para Iris, multiplica por 4 todo lo de Hugo.' },
          'Hugo: $x - 2$. Iris: $4(x - 2)$, con paréntesis.')]],
      'La máquina al revés': [['Paso a paso: deshacer una máquina',
        xpMira('dibujo', 'Cada operación tiene una **contraria** que la deshace. Esta máquina multiplica por 4 y suma 6. Salió 38.',
          { dib: maquina, v: { e: '?', s: '38', m1: '× 4', m2: '+ 6', t: '¿qué número entró?', r: '' }, alto: 150 }, [
            ['Deshacer es ir de atrás hacia adelante. Lo último fue sumar 6.', { t: 'empezamos por el final' }],
            ['Lo contrario de sumar 6 es restar 6: 38 − 6 = 32.', { r: '38 − 6 = 32' }, '$38 - 6 = 32$'],
            ['Lo contrario de multiplicar por 4 es dividir entre 4: salen 8.', { e: '8', r: '32 ÷ 4 = 8' }, '$32 \\div 4 = 8$'],
            ['Comprueba hacia adelante: 8 · 4 = 32 y 32 + 6 = 38.', { t: 'comprobación', r: '8 · 4 + 6 = 38' }, '$8 \\cdot 4 + 6 = 38$'],
            ['Si la máquina resta, se deshace sumando. En esta salió 19: 19 + 2 = 21.', { e: '?', s: '19', m1: '× 3', m2: '− 2', t: 'otra máquina', r: '19 + 2 = 21' }, '$19 + 2 = 21$'],
            ['Después se divide entre 3: 21 ÷ 3 = 7. Entró el 7.', { e: '7', r: '21 ÷ 3 = 7' }, '$21 \\div 3 = 7$'],
          ], 'Deshaz en orden inverso: lo contrario de sumar es restar y lo contrario de multiplicar es dividir.'),
        xpHaz('dibujo', 'La máquina hace **× 6** y después **+ 1**. Salió **31**. Mueve la perilla hasta el número que entró.',
          { dib: (v, K) => maquina({ e: `${Math.round(v.x)}`, s: '31', m1: '× 6', m2: '+ 1', t: 'salió 31', r: '' }, K), v: { x: 0 }, metas: { x: 5 }, alto: 184,
            manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'lo que entra' }], dice: () => 'Deshaz: primero el + 1 y después el × 6.' },
          '$31 - 1 = 30$ y $30 \\div 6 = 5$.')]],
      'La balanza': [['Paso a paso: ¿sigue derecha?',
        xpMira('dibujo', 'El signo **=** dice que los dos lados valen lo mismo. Veamos qué cambios respetan esa igualdad y cuáles no.',
          { dib: balanza, v: { L: '3x + 5', R: 'x + 11', g: 0, t: 'una balanza nivelada' }, alto: 184 }, [
            ['Quita x de cada lado: quedan 2x + 5 y 11. Sigue nivelada.', { L: '2x + 5', R: '11', t: 'quitar x a los dos' }, '$2x + 5 = 11$'],
            ['Pon 2 en cada lado: quedan 2x + 7 y 13. Sigue nivelada.', { L: '2x + 7', R: '13', t: 'poner 2 a los dos' }, '$2x + 7 = 13$'],
            ['Duplica cada lado, todo lo de cada plato: 4x + 14 y 26.', { L: '4x + 14', R: '26', t: 'por 2 a los dos' }, '$4x + 14 = 26$'],
            ['Quita 4 solo a la izquierda: ese plato queda más liviano y sube.', { L: '4x + 10', g: -1, t: 'quitar 4 a un solo lado' }, '$4x + 10 \\neq 26$'],
            ['Quita 14 a la izquierda y 26 a la derecha: quitaste distinto, se inclina.', { L: '4x', R: '0', g: 1, t: 'quitar cantidades distintas' }, '$4x \\neq 0$'],
            ['La pregunta clave: ¿se hizo exactamente lo mismo a los dos platos?', { L: '4x + 14', R: '26', g: 0, t: 'lo mismo a los dos' }, '$4x + 14 = 26$'],
          ], 'Sumar, restar, multiplicar o dividir mantiene la igualdad solo si se hace exactamente igual en los dos lados.'),
        xpHaz('fichas', 'La balanza está nivelada. Clasifica cada cambio. «−2 y −6» quita 2 a un lado y 6 al otro.',
          { slots: [{ x: 85, y: 76, w: 154, h: 132, n: 3, et: 'sigue nivelada' }, { x: 255, y: 76, w: 154, h: 132, n: 3, et: 'se inclina' }], fichas: ['+3 a ambos', '−5 izquierda', '÷2 a ambos', '+1 derecha', '−x a ambos', '−2 y −6'], meta: [['+3 a ambos', '÷2 a ambos', '−x a ambos'], ['−5 izquierda', '+1 derecha', '−2 y −6']], alto: 172, pista: 'Si el cambio no es idéntico en los dos lados, la balanza se inclina.' },
          'Solo lo que se hace igual a los dos lados la deja nivelada.')],
      ['Paso a paso: despejar por renglones',
        xpMira('dibujo', 'Una **ecuación** es una igualdad con una letra. **Despejar** es dejar esa letra sola en un lado.',
          { dib: renglones, v: { n: 1, o: 0, k: 'hay x en los dos lados' }, alto: 210 }, [
            ['Primero junta las x: se quitan 3x de los dos lados.', { o: 1, k: '7x − 3x = 4x' }, '$7x - 3x = 4x$'],
            ['Queda 4x − 4 = 20. A la derecha ya no hay x.', { n: 2, k: 'las x quedaron de un solo lado' }, '$4x - 4 = 20$'],
            ['Ahora el número suelto: el − 4 se deshace sumando 4 a los dos.', { o: 2, k: '20 + 4 = 24' }, '$4x - 4 + 4 = 20 + 4$'],
            ['Queda 4x = 24: cuatro veces x vale 24.', { n: 3, k: '4x quiere decir 4 · x' }, '$4x = 24$'],
            ['El 4 multiplica, así que se divide entre 4 a los dos lados.', { o: 3, n: 4, k: '24 ÷ 4 = 6' }, '$x = 6$'],
            ['Comprueba en la primera: con x = 6 los dos lados dan 38.', { k: '7·6 − 4 = 38 y 3·6 + 20 = 38' }, '$38 = 38$'],
          ], 'Junta las x, quita el número suelto y reparte: cada paso se hace a los dos lados y al final se comprueba.'),
        xpHaz('fichas', 'Despeja $5x - 2 = 2x + 19$: arrastra cada renglón a su paso.',
          { slots: [{ x: 220, y: 22, w: 140, h: 36, et: 'quitar 2x', ex: -130, ey: 5 }, { x: 220, y: 66, w: 140, h: 36, et: 'sumar 2', ex: -130, ey: 5 }, { x: 220, y: 110, w: 140, h: 36, et: 'entre 3', ex: -130, ey: 5 }], fichas: ['3x − 2 = 19', '3x = 21', 'x = 7', '7x − 2 = 19', '3x = 17', 'x = 18'], meta: ['3x − 2 = 19', '3x = 21', 'x = 7'], alto: 132, pista: 'A 5x se le quitan 2x. El −2 se deshace sumando y el 3 que multiplica, dividiendo.' },
          '$3x - 2 = 19$, luego $3x = 21$ y por último $x = 7$.')]],
      'Más difícil: del español a la ecuación': [['Paso a paso: lo fijo y lo repetido',
        xpMira('dibujo', 'Un **cargo fijo** se paga una sola vez. Un plan cobra 15 000 fijos y 500 por cada giga extra. Se pagaron 22 000.',
          { dib: plan, v: { a: 0, b: 0, l1: '¿cuántos gigas extra fueron?', l2: '', l3: '' }, alto: 198 }, [
            ['Lo fijo son 15 000: se paga una vez, uses lo que uses.', { a: 1, l1: 'lo fijo: una sola vez' }, '$15\\,000$'],
            ['Cada giga cuesta 500. Con g gigas son 500 · g, escrito 500g.', { b: 1, l1: 'lo repetido: 500 por cada giga' }, '$500g$'],
            ['La ecuación junta las dos partes y las iguala al total pagado.', { l2: '15 000 + 500g = 22 000' }, '$15\\,000 + 500g = 22\\,000$'],
            ['Quita lo fijo a los dos lados: 22 000 − 15 000 = 7 000.', { l1: 'quitar lo fijo', l2: '500g = 7 000' }, '$500g = 7\\,000$'],
            ['Reparte entre 500. Es igual que 70 ÷ 5: son 14 gigas.', { l1: 'repartir entre 500', l3: 'g = 14' }, '$g = 7\\,000 \\div 500 = 14$'],
            ['Comprobación: 15 000 + 500 · 14 da otra vez 22 000.', { l1: 'comprobación', l2: '15 000 + 7 000 = 22 000' }, '$15\\,000 + 500 \\cdot 14 = 22\\,000$'],
          ], 'Escribe fijo más precio por cantidad igual al total; quita lo fijo, reparte y comprueba.'),
        xpHaz('casillas', 'Un taller cobra 40 000 por revisar y 6 000 por cada pieza. La cuenta fue de 76 000. Completa.',
          { filas: [{ tex: '$\\text{solo las piezas}$', r: '36 000' }, { tex: '$\\text{número de piezas}$', r: '6' }], fichas: ['36 000', '116 000', '6', '12', '46 000', '19'], pista: 'Quita primero lo de la revisión y reparte entre lo que vale una pieza.' },
          '$76\\,000 - 40\\,000 = 36\\,000$ y $36\\,000 \\div 6\\,000 = 6$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de terminar, los **cuatro errores** más comunes con operaciones y ecuaciones.',
          { dib: errores, v: { m1: '12 − 2·4 = 40', b1: '12 − 8 = 4', f1: 0, m2: '2(x+5) = 2x+5', b2: '2(x+5) = 2x+10', f2: 0, m3: '3x = 18, x = 15', b3: 'x = 18 ÷ 3 = 6', f3: 0, m4: '−4 a un lado', b4: '−4 a los dos', f4: 0 }, alto: 196 }, [
            ['Error 1: restar antes de multiplicar. Primero va 2 · 4.', { f1: 1 }, '$12 - 2 \\cdot 4 = 4$'],
            ['El 2 solo multiplica al 4, no a la resta 12 − 2.', {}],
            ['Error 2: multiplicar el paréntesis a medias.', { f2: 1 }],
            ['El 2 reparte a los dos de adentro: a la x y al 5.', {}, '$2(x + 5) = 2x + 10$'],
            ['Error 3: restar el número que multiplica. Lo contrario es dividir.', { f3: 1 }, '$x = 18 \\div 3 = 6$'],
            ['Error 4: cambiar un solo lado. La igualdad se rompe.', { f4: 1 }],
          ], 'Multiplica antes de restar, reparte a todo el paréntesis, deshaz el producto dividiendo y cambia los dos lados.'),
        xpHaz('capas', 'Resuelve en orden: toca cada operación cuando le toque.', { expr: '30 - 4 * ( 2 + 3 )' },
          'Paréntesis $5$, producto $20$ y al final $30 - 20 = 10$.')]],
    },
    practica: {
      'Paso a paso: dónde va el paréntesis': ['parentesis-justo'],
      'Paso a paso: de palabras a letras': ['misma-x'],
      'Paso a paso: deshacer una máquina': ['maquina-formula'],
      'Paso a paso: ¿sigue derecha?': ['sigue-equilibrada'],
      'Paso a paso: despejar por renglones': ['pasos-despeje'],
      'Paso a paso: lo fijo y lo repetido': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Signos, letras, orden por capas, paréntesis, expresiones, máquinas al revés, balanza, despeje y problemas.',
  });
}
;
//#archivo js/explora-det-icf-ma-curvas.js
// Lecciones muy detalladas del mundo «icf-ma-curvas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-datos.js
// Lecciones muy detalladas del mundo «icf-ma-datos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por», el «entre», el «menos» y la flecha salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{').replace(/→/g, '}\\to\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Barras verticales: rayas cada o.st hasta o.hi; q = ver los cuartos entre rayas, esc = ver la escala, eje y ray resaltan.
  const Y0 = 168, H = 132;
  const barras = (v, K, o) => {
    const n = o.vals.length, w = 250 / n, Y = x => Y0 - x / o.hi * H;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) {
      h += K.l(60, Y(k), 320, Y(k), v.ray > 0.5 ? 'la' : 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
      if (k < o.hi) for (let j = 1; j < 4; j++) h += K.f(v.q || 0, K.l(60, Y(k + o.st * j / 4), 320, Y(k + o.st * j / 4), 'lm d'));
    }
    o.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === o.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, o.rot[i], 's'); });
    h += K.l(60, 30, 60, Y0, v.eje > 0.5 ? 'lg gr' : 'lm');
    h += K.f(v.esc || 0, K.l(314, Y(0), 314, Y(o.st), 'lg gr') + K.t(319, Y(o.st / 2) + 4, o.st, 's tg', 'start'));
    return h + (o.nota ? K.t(190, 20, o.nota, 'tg') : '');
  };
  const man = (k, i, n, hi, paso) => ({ k, min: 0, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });

  // ============================================================================================ 1 · tablas y gráficas
  const signos = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    for (let k = 0; k < 3; k++) h += K.f(v.g, K.r(21 + k * 100, 53, 99, 34, 'fc', 8));
    for (let k = 0; k < 4; k++) h += K.f(v.d, K.r(21 + k * 75, 53, 74, 34, 'fc', 8));
    h += K.f(v.p, K.r(21, 53, 74, 34, 'fo', 8));
    for (let i = 0; i < 12; i++) h += K.f(i >= 8 ? 1 - 0.8 * v.s : 1, K.c(33 + i * 25, 70, i < 7 ? 11 : 7, i < 7 ? 'fg' : 'fa'));
    return h + K.t(170, 128, v.r, 'b') + K.t(170, 156, v.n, 's tm');
  };
  const huevos = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 40, st: 10, rot: ['lun', 'mar', 'mié'], on: v.on, nota: v.nota });
  const rutas = (v, K) => barras(v, K, { vals: [250, 550], hi: 600, st: 200, rot: ['ruta 1', 'ruta 2'], on: v.on, nota: v.nota });
  const mercado = (v, K) => barras(v, K, { vals: [v.p, v.a, v.c], hi: 400, st: 100, rot: ['panela', 'arroz', 'café'], on: v.on, nota: v.nota });
  const cambio = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: v.hi, st: v.st, rot: ['antes', 'ahora'], on: 1, nota: v.nota });
  const curso = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 600, st: 200, rot: ['inicio', 'después', 'al final'], on: v.on, nota: v.nota });
  // Línea de cuatro datos; on = el tramo que se está mirando.
  const linea = vals => (v, K) => {
    const X = i => 82 + i * 74, Y = x => Y0 - x / 150 * H;
    let h = K.t(190, 20, v.nota, 'tg');
    for (let k = 0; k <= 150; k += 50) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
    for (let i = 0; i < 3; i++) h += K.l(X(i), Y(vals[i]), X(i + 1), Y(vals[i + 1]), v.on === i ? 'lf gr' : 'la gr');
    vals.forEach((x, i) => { h += K.c(X(i), Y(x), 5, 'fA') + K.t(X(i), Y(x) - 11, x, 's') + K.t(X(i), Y0 + 17, `mes ${i + 1}`, 's tm'); });
    for (let i = 0; i < 3; i++) h += K.f(v.on === i ? 1 : 0, K.t((X(i) + X(i + 1)) / 2, 197, `tramo ${i + 1}`, 's tf'));
    return h;
  };
  const vuelta = (v, K) => K.c(110, 104, 76, 'fc') + K.sec(110, 104, 76, 90 - v.g, 90, 'fA') + K.c(110, 104, 3, 'fk') + K.t(266, 96, `${ent(v.g)}°`, 'B ta') + K.t(266, 130, v.n, 's tm');

  xpDetalla('icf-ma-datos-1', {
    antes: [
      ['Desde cero: datos y signos',
        mira('Empecemos desde cero. Un **dato** es una información que se anota, casi siempre un número. Con datos se usan unos pocos **signos**.',
          signos, { s: 0, g: 0, d: 0, p: 0, t: '7 mangos grandes y 5 pequeños', r: '', n: '' }, 172, [
            ['Aquí hay dos datos: 7 mangos grandes y 5 pequeños, de distinto color.', {}],
            ['El + se lee «más» y junta. El = se lee «da»: 7 + 5 = 12.', { t: 'juntar', r: '7 + 5 = 12', n: '+ se lee «más»' }, '$7 + 5 = 12$'],
            ['El signo − se lee «menos» y quita. Si se venden 4, quedan 8.', { s: 1, t: 'quitar 4', r: '12 − 4 = 8', n: '− se lee «menos»' }, '$12 - 4 = 8$'],
            ['El punto · se lee «por». Tres grupos de 4 mangos vuelven a ser 12.', { s: 0, g: 1, t: '3 grupos de 4', r: '3 · 4 = 12', n: '· se lee «por»' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ se lee «entre» y reparte: 12 entre 4 personas, 3 para cada una.', { g: 0, d: 1, t: 'repartir entre 4', r: '12 ÷ 4 = 3', n: '÷ se lee «entre»' }, '$12 \\div 4 = 3$'],
            ['La raya de fracción habla de partes: 3/12 son 3 mangos de los 12.', { d: 0, p: 1, t: 'una parte del total', r: '3/12: 3 de 12', n: 'también significa 3 ÷ 12' }, '$\\tfrac{3}{12} = 3 \\div 12$'],
          ], 'Más junta, menos quita, por repite, entre reparte y la fracción dice qué parte es.'),
        casillas('Calcula cada cuenta.', [['15 − 6', '9'], ['4 · 7', '28'], ['24 ÷ 6', '4']], ['9', '28', '4', '21', '11', '18'],
          'Menos quita, por repite grupos y entre reparte en partes iguales.', '15 − 6 = 9, 4 · 7 = 28 y 24 ÷ 6 = 4.')],
      ['Desde cero: qué es una gráfica',
        mira('Una **gráfica** es un dibujo que muestra datos. La más común es la de **barras**. Conozcamos sus partes.',
          huevos, { a: 0, b: 0, c: 0, on: -1, eje: 0, ray: 0, esc: 0, nota: 'huevos recogidos' }, 195, [
            ['Cada día se recogieron huevos. Cada dato se convierte en una barra.', { a: 20, b: 30, c: 10 }],
            ['La línea parada a la izquierda, con números, se llama eje. Funciona como una regla.', { eje: 1, nota: 'el eje' }],
            ['Las líneas acostadas son las rayas. Cada una tiene su número en el eje.', { eje: 0, ray: 1, nota: 'las rayas' }],
            ['Lo que vale el salto de una raya a la siguiente es la escala. Aquí es 10.', { ray: 0, esc: 1, nota: 'la escala: de 10 en 10' }],
            ['Debajo de cada barra está su nombre. La del lunes llega a la raya del 20.', { esc: 0, on: 0, nota: 'lunes: 20' }],
            ['Para leer una barra, sigue su punta hacia el eje. La del martes marca 30.', { on: 1, nota: 'martes: 30' }],
          ], 'Eje, rayas, escala y nombres: con esas cuatro partes se lee cualquier gráfica de barras.'),
        xpHaz('dibujo', 'En una finca recogieron **50** huevos el sábado y **30** el domingo. Sube cada barra hasta su dato.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 60, st: 10, rot: ['sábado', 'domingo'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 50, b: 30 }, alto: 195,
            manijas: [man('a', 0, 2, 60, 10), man('b', 1, 2, 60, 10)], pista: 'Busca en el eje el número de cada dato y lleva la punta hasta esa raya.' },
          'La punta de cada barra queda frente a su número en el eje.')],
    ],
    luego: {
      'Primero, la escala': [['Paso a paso: leer entre las rayas',
        mira('Muchas barras **no** terminan en una raya. Para leerlas, parte el hueco entre dos rayas en **4 pedazos** iguales.',
          rutas, { q: 0, on: -1, nota: 'pasajeros en dos rutas' }, 195, [
            ['Primero la escala: estas rayas van de 200 en 200.', {}],
            ['Parte cada hueco en 4 pedazos. Cada pedazo vale 200 ÷ 4, o sea 50.', { q: 1, nota: 'cada pedazo vale 50' }, '$200 \\div 4 = 50$'],
            ['Un pedazo es un cuarto del hueco; dos son la mitad; tres, tres cuartos.', { nota: 'cuarto 50 · mitad 100' }],
            ['La ruta 1 pasa la raya del 200 en un pedazo: 200 + 50 = 250.', { on: 0, nota: 'ruta 1: 250' }, '$200 + 50 = 250$'],
            ['La ruta 2 pasa la raya del 400 en tres pedazos: 400 + 150 = 550.', { on: 1, nota: 'ruta 2: 550' }, '$400 + 150 = 550$'],
            ['El total es la suma de las barras ya leídas: 250 + 550 = 800.', { on: -1, nota: 'total: 800' }, '$250 + 550 = 800$'],
          ], 'Raya de abajo más los pedazos que sube la barra; el total se suma al final.'),
        xpHaz('dibujo', 'Aquí las rayas van de **12** en 12. Mueve el control hasta el valor de la barra.',
          { dib: (v, K) => barras({}, K, { vals: [33], hi: 48, st: 12, rot: ['barra'], on: 0, nota: `tu lectura: ${ent(v.x)}` }), v: { x: 0 }, metas: { x: 33 }, alto: 244,
            manijas: [{ k: 'x', min: 0, max: 48, paso: 1, et: 'tu lectura' }], pista: 'Divide 12 entre 4. Mira en qué raya empieza y cuántos pedazos sube.' },
          'La raya es 24 y sube tres cuartos de 12, que son 9: vale 33.')],
      ['Paso a paso: dibujar una tabla',
        mira('Ahora al revés: la **tabla** da los números y tú dibujas cada **barra** hasta donde le toca.',
          mercado, { p: 0, a: 0, c: 0, q: 0, on: -1, nota: 'libras: 250, 400 y 175' }, 195, [
            ['La tabla dice: panela 250, arroz 400 y café 175 libras vendidas.', {}],
            ['La escala va de 100 en 100. Un cuarto del hueco son 100 ÷ 4: 25.', { q: 1, nota: 'un cuarto vale 25' }, '$100 \\div 4 = 25$'],
            ['400 tiene raya propia: la barra del arroz llega justo hasta ella.', { a: 400, on: 1, nota: 'arroz: 400' }],
            ['250 es 200 más 50: la mitad del camino entre las rayas 200 y 300.', { p: 250, on: 0, nota: 'panela: 250' }, '$200 + 50 = 250$'],
            ['175 es 100 más 75: tres cuartos del camino entre 100 y 200.', { c: 175, on: 2, nota: 'café: 175' }, '$100 + 75 = 175$'],
            ['Al final compara cada punta con la tabla, una por una.', { on: -1, nota: 'revisa las tres' }],
          ], 'Para dibujar un dato, busca la raya anterior y sube lo que falta: cuarto, mitad o tres cuartos.'),
        xpHaz('hoja', 'Marta pasó a esta gráfica la tabla: lápices **50**, reglas **35** y borradores **80**. Una barra quedó **mal** dibujada. Tócala.',
          { modo: 'toca', figura: { alto: 195, alt: 'Gráfica de barras con rayas de 20 en 20: lápices, reglas y borradores.', dib: K => barras({}, K, { vals: [50, 30, 80], hi: 80, st: 20, rot: ['lápices', 'reglas', 'borradores'], on: -1 }) },
            letras: ['A', 'B', 'C'], meta: [1], paras: [['La barra de los lápices.'], ['La barra de las reglas.'], ['La barra de los borradores.']], pista: 'Las rayas van de 20 en 20: la mitad de un hueco son 10 y un cuarto son 5. Compara cada punta con la tabla.' },
          'Reglas quedó en 30, a la mitad del hueco; 35 va a tres cuartos entre 20 y 40.')],
      ],
      'Cambio y porcentaje': [['Paso a paso: una barra que baja',
        mira('En una biblioteca había **80** libros prestados y la cifra **baja 35 %**. ¿Hasta dónde queda la barra nueva?',
          cambio, { a: 80, b: 80, hi: 100, st: 20, nota: '80, y baja 35 %' }, 195, [
            ['Lo de antes, 80, es el total: el 100 %.', {}],
            ['El 10 % se halla dividiendo entre 10: 80 ÷ 10 son 8.', { nota: '10 % de 80 = 8' }, '$80 \\div 10 = 8$'],
            ['El 30 % son tres de esos, 24. El 5 % es la mitad de 8: 4.', { nota: '30 % = 24 · 5 % = 4' }, '$3 \\cdot 8 = 24$'],
            ['Entonces el 35 % son 24 + 4: bajan 28 libros.', { nota: '35 % = 28' }, '$24 + 4 = 28$'],
            ['La barra nueva es lo de antes menos lo que bajó: 80 − 28 = 52.', { b: 52, nota: '80 − 28 = 52' }, '$80 - 28 = 52$'],
            ['No va en 28: eso es lo que se fue. La barra muestra lo que queda.', { nota: 'quedan 52, no 28' }],
          ], 'Si baja: halla el porcentaje de lo de antes y réstalo. La barra muestra lo que queda.'),
        casillas('Un tanque tenía **150** litros y **bajó 20 %**. Completa la cuenta hasta lo que queda.',
          [['10 % de 150', '15'], ['20 % de 150', '30'], ['quedan en el tanque', '120']], ['15', '30', '120', '130', '180', '20'],
          'Saca el 10 % de 150, dóblalo y réstalo de lo que había.', 'El 20 % de 150 son 30 y 150 − 30 = 120 litros: la barra muestra lo que queda, no lo que se fue.')],
      ['Paso a paso: subir y volver',
        mira('Un curso virtual tenía **300** inscritos, pasó a **600** y volvió a **300**. Hallemos los **dos** porcentajes.',
          curso, { a: 300, b: 0, c: 0, on: -1, nota: 'dos cambios seguidos' }, 195, [
            ['Primer cambio: de 300 sube a 600. La diferencia es 300.', { b: 600, on: 1, nota: 'subió 300' }, '$600 - 300 = 300$'],
            ['El porcentaje compara esa diferencia con lo de antes de ese paso: 300.', { on: 0, nota: 'antes: 300' }],
            ['300 ÷ 300 es 1, y 1 por 100 son 100 %. Subió el 100 %.', { on: 1, nota: '+100 %' }, '$1 \\cdot 100 = 100$'],
            ['Segundo cambio: de 600 baja a 300. Ahora lo de antes es 600.', { c: 300, on: 1, nota: 'antes: 600' }],
            ['La diferencia es la misma, 300. Y 300 ÷ 600 es 0.5.', { on: 2, nota: 'bajó 300' }, '$300 \\div 600 = 0.5$'],
            ['0.5 por 100 son 50: bajó el 50 %. Igual diferencia, otro porcentaje.', { nota: '−50 %' }, '$0.5 \\cdot 100 = 50$'],
          ], 'Porcentaje de cambio: diferencia ÷ lo de antes · 100. En cada paso, lo de antes es otro.'),
        casillas('Un número pasa de **20** a **50** y después vuelve a **20**. Pon cada cambio.',
          [['20 → 50', '+150 %'], ['50 → 20', '−60 %']], ['+150 %', '−60 %', '+60 %', '−150 %', '+30 %', '−30 %'],
          'En los dos pasos la diferencia es la misma; cambia el número entre el que divides.', '30 ÷ 20 son 150 % de subida; 30 ÷ 50 son 60 % de bajada.')],
      ['Paso a paso: la línea que sube',
        mira('Una **gráfica de línea** une con rectas los datos de varios meses. Cada pedazo entre dos puntos es un **tramo**.',
          linea([50, 60, 90, 130]), { on: -1, nota: 'cuatro meses, tres tramos' }, 206, [
            ['Los puntos son los datos: 50, 60, 90 y 130 visitas.', {}],
            ['Tramo 1: de 50 a 60 sube 10. Sobre 50, eso es el 20 %.', { on: 0, nota: '10 sobre 50: 20 %' }, '$\\tfrac{10}{50} = 20\\,\\%$'],
            ['Tramo 2: de 60 a 90 sube 30. Sobre 60 es la mitad: 50 %.', { on: 1, nota: '30 sobre 60: 50 %' }, '$\\tfrac{30}{60} = 50\\,\\%$'],
            ['Tramo 3: de 90 a 130 sube 40, la subida más grande en unidades.', { on: 2, nota: 'sube 40' }],
            ['Pero 40 sobre 90 es casi 44 %: menos que el 50 % del tramo 2.', { nota: '40 sobre 90: casi 44 %' }, '$\\tfrac{40}{90} \\approx 44\\,\\%$'],
            ['En porcentaje gana el tramo 2. Divide cada subida entre su punto de partida.', { on: 1, nota: 'gana el tramo 2' }],
          ], 'El tramo más empinado en unidades no siempre es el que más creció en porcentaje.'),
        toca('Cuatro meses: **80, 120, 50 y 80** visitas. Toca el tramo que más **creció en porcentaje**.', ['De 80 a 120', 'De 120 a 50', 'De 50 a 80'], 2,
          'Solo sirven los tramos que suben. Divide cada subida entre el número donde empieza.', '40 sobre 80 es 50 %; 30 sobre 50 es 60 %: gana el último.')],
      ],
      'La torta': [['Paso a paso: de la tabla a la torta',
        mira('En una cafetería pidieron arroz **100** personas, pasta **70** y sopa **30**. ¿Qué porcentaje y qué sector le toca a la sopa?',
          tablero([['total', '100 + 70 + 30 = 200'], ['la parte', '30 ÷ 200 = 0.15'], ['porcentaje', '0.15 · 100 = 15 %', 'fg'], ['sector', '0.15 · 360 = 54°', 'fo']]),
          { f: 0, t: 'almuerzos: 100, 70 y 30', r: '' }, 232, [
            ['Primero el total: todas las personas juntas son 200.', { f: 1 }, '$100 + 70 + 30 = 200$'],
            ['La sopa es una parte: 30 de 200. Dividiendo sale 0.15.', { f: 2 }, '$\\tfrac{30}{200} = 0.15$'],
            ['Por 100 el punto pasa dos lugares: es el 15 %.', { f: 3 }, '$0.15 \\cdot 100 = 15$'],
            ['El sector es esa misma parte de la vuelta, que mide 360°.', { f: 4 }],
            ['Truco: 15 · 360 son 5 400; con dos lugares tras el punto quedan 54°.', { r: '5 400 con dos decimales: 54' }, '$0.15 \\cdot 360 = 54$'],
            ['No pongas 30°: 30 son personas y los grados salen de 360.', { r: 'personas no son grados' }],
          ], 'Total, parte ÷ total, por 100 para el porcentaje y por 360 para los grados.'),
        casillas('Votaron **54** por fútbol, **48** por baile y **18** por ajedrez. Halla el total y lo del **baile**.',
          [['total de votos', '120'], ['porcentaje del baile', '40 %'], ['sector del baile', '144°']], ['120', '40 %', '144°', '48 %', '48°', '100'],
          'Suma los tres. Después divide 48 entre ese total y saca esa parte de 360°.', '48 de 120 es 0.4: el 40 %, y 0.4 · 360 = 144°.')],
      ],
      'Más difícil: la forma y el punto de partida': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al leer tablas y gráficas. Míralos despacio.',
          errores, cuatro([['cada raya vale 1', 'mirar el eje'], ['dividir entre «después»', 'dividir entre «antes»'], ['subió 15: es 15 %', '15 de 50: es 30 %'], ['45 personas son 45°', '45 de 180 son 90°']]), 196, [
            ['Error 1: suponer que cada raya vale 1. Lee los números del eje.', { f1: 1 }],
            ['Error 2: dividir el cambio entre el valor final. Va entre el de antes.', { f2: 1 }],
            ['«Variación porcentual» es el cambio en %: de 120 a 66 es −54 ÷ 120 = −45 %.', {}, '$\\tfrac{-54}{120} = -45\\,\\%$'],
            ['Error 3: tomar unidades como porcentaje. De 50 a 65 sube 15, que es 30 %.', { f3: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
            ['Error 4: creer que personas son grados. 45 de 180 son un cuarto: 90°.', { f4: 1 }, '$360 \\div 4 = 90$'],
            ['Antes de marcar, pregunta: ¿cuánto había antes? ¿Cuál es el total?', {}],
          ], 'Mira el eje, divide entre lo de antes y no confundas unidades, porcentajes ni grados.'),
        casillas('Datos: **300, 240 y 270**. Aparte: **42 de 120** personas van en bus. Pon cada resultado.',
          [['cambio de 240 a 270', '+12.5 %'], ['grados de 42 en 120', '126°']], ['+12.5 %', '126°', '+30 %', '+11.1 %', '42°', '−12.5 %'],
          'El cambio se divide entre el valor de partida. Los grados son esa parte de 360.', '30 ÷ 240 es 12.5 %, y 42 ÷ 120 = 0.35, que de 360 son 126°.')],
      ],
    },
    previo: {
      'Cambio y porcentaje': [['Antes: más, menos y casi',
        mira('Un **cambio** compara dos momentos: lo de **antes** y lo de **ahora**. Se escribe con un signo delante.',
          cambio, { a: 30, b: 30, hi: 40, st: 10, nota: 'antes y ahora: 30' }, 195, [
            ['Una cuerda para saltar vale 30 mil pesos, antes y ahora.', {}],
            ['Si sube a 39, el cambio se escribe +9: nueve de más.', { b: 39, nota: '+9' }, '$39 - 30 = 9$'],
            ['Si baja a 21, se escribe −9: nueve de menos.', { b: 21, nota: '−9' }, '$21 - 30 = -9$'],
            ['En porcentaje igual: −30 % quiere decir que bajó 30 de cada 100.', { nota: '−30 %' }, '$\\tfrac{9}{30} = 30\\,\\%$'],
            ['Y +30 % quiere decir que subió esa misma parte de lo de antes.', { b: 39, nota: '+30 %' }],
            ['El signo ≈ se lee «es casi»: 100 ÷ 3 sigue sin acabar, y es ≈ 33.', { nota: '≈ se lee «es casi»' }, '$100 \\div 3 \\approx 33$'],
            ['El punto separa lo entero de las partes: 0.5 es media unidad y 0.25, un cuarto.', { nota: '0.5 es la mitad' }, '$0.5 = \\tfrac{1}{2}$'],
          ], 'El signo + indica subida, el − bajada y ≈ un valor aproximado.'),
        casillas('Escribe cada cambio con su signo.', [['de 70 a 55', '−15'], ['de 45 a 63', '+18']], ['−15', '+18', '+15', '−18', '125'],
          'Resta los dos números y decide si subió o bajó.', 'De 70 a 55 baja 15; de 45 a 63 sube 18.')],
      ],
      'La torta': [['Antes: la vuelta y los grados',
        mira('Una **gráfica circular**, o **torta**, es un círculo partido en pedazos. Cada pedazo se llama **sector**.',
          vuelta, { g: 60, n: 'un sector' }, 200, [
            ['Un sector sale del centro, como una tajada de torta.', {}],
            ['Lo abierto que está se mide en grados. Su signo es una bolita: °.', { g: 120, n: 'grados: °' }],
            ['Si el sector se abre por completo, da la vuelta entera: 360°.', { g: 360, n: 'vuelta completa' }, '$\\text{vuelta} = 360^\\circ$'],
            ['Media vuelta es 360 entre 2: son 180°.', { g: 180, n: 'media vuelta' }, '$360 \\div 2 = 180$'],
            ['Un cuarto de vuelta es 360 entre 4: son 90°.', { g: 90, n: 'un cuarto' }, '$360 \\div 4 = 90$'],
            ['El círculo entero representa el total de los datos; cada sector, una parte.', { g: 135, n: 'una parte del total' }],
          ], 'La vuelta completa mide 360° y representa todo; un sector es una parte.'),
        casillas('Calcula cuántos grados mide cada pedazo.',
          [['vuelta ÷ 3', '120°'], ['vuelta ÷ 6', '60°'], ['tres cuartos de vuelta', '270°']], ['120°', '60°', '270°', '180°', '36°', '300°'],
          'La vuelta mide 360. Para tres cuartos, halla un cuarto y tómalo tres veces.', '360 ÷ 3 = 120, 360 ÷ 6 = 60 y 3 · 90 = 270.')],
      ],
    },
    practica: {
      'Paso a paso: leer entre las rayas': ['lee-escala'],
      'Paso a paso: dibujar una tabla': ['pasa-tabla'],
      'Paso a paso: una barra que baja': ['barra-baja'],
      'Paso a paso: subir y volver': ['ida-vuelta-porciento'],
      'Paso a paso: la línea que sube': ['mayor-tramo'],
      'Paso a paso: de la tabla a la torta': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Leer la escala, dibujar barras, medir cambios sobre lo de antes y repartir los 360° de la torta.',
  });

  // ============================================================================================ 2 · promedio, mediana y moda
  const noches = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    [8, 6, 10].forEach((d, i) => { h += caja(K, 30 + i * 100, 40, 80, 46, String(d), v.on === i ? 'fg' : 'fa', 'b') + K.t(70 + i * 100, 104, `noche ${i + 1}`, 's tm'); });
    return h + K.t(170, 136, v.r, 'b') + K.t(170, 164, v.n, 's tg');
  };
  // Barras con una línea movible l: en naranja lo que sobra por encima y punteado lo que falta por debajo.
  const nivel = (vals, hi, st, cuenta) => (v, K) => {
    const w = 250 / vals.length, Y = x => Y0 - x / hi * H;
    let h = barras({}, K, { vals, hi, st, rot: vals.map(String), on: -1 }), s = 0, f = 0;
    vals.forEach((x, i) => {
      const px = 74 + i * w, ancho = w - 16;
      if (x > v.l) { s += x - v.l; h += K.r(px, Y(x), ancho, Y(v.l) - Y(x), 'ff', 3); }
      else { f += v.l - x; h += K.r(px, Y(v.l), ancho, Y(x) - Y(v.l), 'fn d', 3); }
    });
    h += K.l(60, Y(v.l), 320, Y(v.l), 'lg gr');
    return h + (cuenta ? K.t(190, 20, `línea ${ent(v.l)}: sobra ${ent(s)}, falta ${ent(f)}`, 's tg') : K.t(190, 20, 'busca el nivel parejo', 's tm'));
  };
  // Tarjetas que se ordenan (o de 0 a 1), con h = datos resaltados desde la izquierda y x = parejas de las puntas tachadas.
  const tarjetas = datos => {
    const orden = datos.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(z => z[1]);
    const puesto = datos.map((_, i) => orden.indexOf(i)), n = datos.length, x0 = 170 - (n - 1) * 31;
    return (v, K) => {
      let h = K.t(170, 22, v.t, 'ta');
      datos.forEach((d, i) => {
        const x = x0 + 62 * K.lerp(i, puesto[i], v.o), medio = (v.x || 0) > 1.5 && puesto[i] === (n - 1) / 2;
        const menor = (v.h || 0) > 0.5 && puesto[i] < ent(v.h);
        h += caja(K, x - 26, 48, 52, 46, String(d), medio ? 'fo' : menor ? 'fg' : 'fa', 'b');
      });
      for (let k = 0; k < 2; k++) for (const p of [k, n - 1 - k]) h += K.f(clip((v.x || 0) - k), K.l(x0 + 62 * p - 24, 92, x0 + 62 * p + 24, 50, 'lf gr'));
      return h + K.t(170, 126, v.r, 'b') + K.t(170, 154, v.s, 's tg');
    };
  };
  const decimos = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + i * 30, 40, 28, 34, 'fc', 4) + K.f(clip(v.k - i), K.r(20 + i * 30, 40, 28, 34, 'fA', 4));
    h += K.t(20, 94, '0 %', 's tm', 'start') + K.t(320, 94, '100 %', 's tm', 'end');
    return h + K.t(170, 124, v.r, 'b') + K.t(170, 152, v.s, 's tg');
  };

  xpDetalla('icf-ma-datos-2', {
    antes: [
      ['Desde cero: una lista de datos',
        mira('Empecemos desde cero. Un **dato** es un número que anota algo. Varios datos seguidos forman una **lista**.',
          noches, { on: -1, t: 'páginas leídas', r: '', n: '' }, 180, [
            ['Una niña anotó las páginas que leyó en tres noches: 8, 6 y 10.', {}],
            ['Cada número es un dato. El de la primera noche es 8.', { on: 0, r: 'un dato: 8' }],
            ['Contar no es sumar. Si contamos los datos, hay 3.', { on: -1, r: 'cuántos datos: 3' }],
            ['El signo + se lee «más» y junta: en total leyó 24 páginas.', { r: '8 + 6 + 10 = 24', n: '+ junta' }, '$8 + 6 + 10 = 24$'],
            ['El signo ÷ se lee «entre» y reparte: 24 entre 3 noches son 8.', { r: '24 ÷ 3 = 8', n: '÷ reparte' }, '$24 \\div 3 = 8$'],
            ['El punto · se lee «por» y comprueba: 3 noches de 8 son 24.', { r: '3 · 8 = 24', n: '· repite' }, '$3 \\cdot 8 = 24$'],
            ['La raya de fracción también divide: 24 sobre 3 vale lo mismo que 24 ÷ 3.', { r: '24/3 = 8', n: 'la raya también divide' }, '$\\tfrac{24}{3} = 8$'],
          ], 'Dato, lista, cuántos son y cuánto suman: con eso se calculan todos los resúmenes.'),
        casillas('En la lista **7, 5, 9 y 7**, completa.',
          [['cuántos datos hay', '4'], ['cuánto suman', '28'], ['suma ÷ cuántos son', '7']], ['4', '28', '7', '9', '5'],
          'Primero cuenta los números. Luego júntalos y al final reparte esa suma.', 'Son 4 datos, suman 28 y 28 ÷ 4 = 7.')],
    ],
    luego: {
      'Repartir parejo': [['Paso a paso: poner la línea',
        mira('El promedio se puede ver como una **línea** pareja: lo que **sobra** por encima alcanza justo para lo que **falta** abajo.',
          nivel([12, 4, 10, 6], 14, 2, true), { l: 3 }, 195, [
            ['Cuatro cestas tienen 12, 4, 10 y 6 naranjas. Busquemos la línea del promedio.', {}],
            ['En 6 sobran 10 naranjas y solo faltan 2. La línea está muy baja.', { l: 6 }],
            ['En 10 sobran 2, pero faltan 10. Ahora está muy alta.', { l: 10 }],
            ['En 8 sobran 4 y 2, y faltan 4 y 2. Quedan iguales.', { l: 8 }, '$4 + 2 = 4 + 2$'],
            ['La cuenta lo confirma: las cuatro cestas suman 32 naranjas.', {}, '$12 + 4 + 10 + 6 = 32$'],
            ['Y 32 entre 4 cestas son 8: ese es el promedio.', {}, '$32 \\div 4 = 8$'],
          ], 'La línea del promedio deja igual lo que sobra arriba y lo que falta abajo.'),
        xpHaz('hoja', 'Así puso alguien la línea del promedio de **2, 9, 4 y 13**, y lo que sobra no llena lo que falta. Toca el paso que tiene el error.',
          { modo: 'toca', figura: { alto: 195, alt: 'Barras de 2, 9, 4 y 13 con una línea en 8: arriba sobran 6 y abajo faltan 10.', dib: K => nivel([2, 9, 4, 13], 14, 2, true)({ l: 8 }, K) },
            letras: ['A', 'B', 'C'], meta: [0], paras: [['Juntas, las barras suman 2 + 9 + 4 + 13 = 32.'], ['Son 4 barras, así que la suma se reparte entre 4.'], ['El promedio es 32 ÷ 4 = 8: la línea va en 8.']], pista: 'Rehaz cada paso con tu propia cuenta y compáralo con el que está escrito.' },
          'La suma es 28, no 32. Con 28 ÷ 4 = 7, lo que sobra arriba llena justo lo que falta abajo.')],
      ['Paso a paso: el dato que falta',
        mira('Hay tres datos, **11, 8 y 14**, y falta uno. Se quiere que el **promedio** de los cuatro sea **12**.',
          tablero([['deben sumar', '4 · 12 = 48'], ['ya hay', '11 + 8 + 14 = 33'], ['falta', '48 − 33 = 15', 'fg'], ['comprobar', '48 ÷ 4 = 12', 'fo']]),
          { f: 0, t: '11, 8, 14 y uno más', r: '' }, 232, [
            ['No conocemos el cuarto dato, pero sí el promedio que debe salir.', { r: 'meta: promedio 12' }],
            ['Promedio 12 con 4 datos significa que entre todos suman 4 veces 12.', { f: 1, r: 'el truco: pensar en la suma' }, '$4 \\cdot 12 = 48$'],
            ['Los tres datos que ya están suman 33.', { f: 2, r: '' }, '$11 + 8 + 14 = 33$'],
            ['Lo que falta es la diferencia entre 48 y 33: son 15.', { f: 3 }, '$48 - 33 = 15$'],
            ['Comprueba: con el 15 la suma es 48, y 48 entre 4 da 12.', { f: 4 }, '$33 + 15 = 48$'],
            ['El dato que falta no tiene que ser igual al promedio: aquí es mayor.', { r: 'falta 15, no 12' }],
          ], 'Dato que falta = promedio deseado · cuántos datos, menos lo que ya suman los otros.'),
        casillas('Van **20, 14, 17 y 25** puntos y falta una partida. ¿Cuánto debe sacar para que el **promedio** de las cinco sea **18**? Completa.',
          [['lo que deben sumar las 5', '90'], ['lo que ya suman las 4', '76'], ['la última partida', '14']], ['90', '76', '14', '18', '72', '16'],
          'Calcula cuánto deben sumar cinco datos y réstale lo que ya suman cuatro.', '5 · 18 = 90 y ya hay 76: falta 14.')],
      ],
      'El del centro y el que más sale': [['Paso a paso: el centro de muchos',
        mira('Cinco barrios recogieron **38, 25, 41, 25 y 33** bolsas. Hallemos la **mediana** sin afán.',
          tarjetas([38, 25, 41, 25, 33]), { o: 0, x: 0, t: 'bolsas por barrio', r: '', s: '' }, 170, [
            ['Así, revueltos, el del medio todavía no dice nada.', {}],
            ['Se ordenan de menor a mayor. El 25 está dos veces y se escribe dos veces.', { o: 1, r: 'ordenados' }],
            ['Tacha uno de cada punta: el primero y el último.', { x: 1, r: 'una pareja menos' }],
            ['Tacha otra pareja de las puntas. Queda un solo dato en el medio.', { x: 2, r: 'queda el del centro' }],
            ['Ese es 33: la mediana, con dos datos a cada lado.', { r: 'mediana: 33' }, '$\\text{mediana} = 33$'],
            ['Sin ordenar, el del medio era 41, y estaría mal.', { s: 'primero ordenar' }],
            ['Con 7 datos es igual: se tachan 3 parejas y queda el cuarto.', { s: 'con 7 datos: el cuarto' }],
          ], 'Ordena sin saltarte los repetidos y toma el dato que deja la misma cantidad a cada lado.'),
        xpHaz('fichas', 'Ordena de menor a mayor **12, 7, 19, 7 y 15**, y pon abajo la **mediana**.',
          { slots: [...[0, 1, 2, 3, 4].map(i => ({ x: 36 + i * 67, y: 30, w: 60 })), { x: 170, y: 100, w: 90, et: 'mediana' }],
            fichas: ['12', '7', '19', '7', '15', '12', '19'], meta: ['7', '7', '12', '15', '19', '12'], alto: 160, pista: 'El menor se repite. La mediana es el tercero de la fila ya ordenada.' },
          'Ordenados: 7, 7, 12, 15, 19. El tercero, 12, es la mediana.')],
      ['Paso a paso: tres resúmenes',
        mira('Seis estudiantes tardan **9, 4, 12, 4, 13 y 6** minutos en llegar. Hallemos **promedio, mediana y moda**.',
          tablero([['promedio', '48 ÷ 6 = 8'], ['ordenados', '4, 4, 6, 9, 12, 13'], ['mediana', '(6 + 9) ÷ 2 = 7.5', 'fg'], ['moda', '4, sale dos veces', 'fo']]),
          { f: 0, t: '9, 4, 12, 4, 13, 6', r: '' }, 232, [
            ['Para el promedio, suma los seis: 48. Reparte entre 6 y da 8.', { f: 1 }, '$48 \\div 6 = 8$'],
            ['Para la mediana, primero se ordenan de menor a mayor.', { f: 2 }],
            ['Seis es un número par: en el centro quedan dos datos, 6 y 9.', { r: 'dos en el centro: 6 y 9' }],
            ['Los paréntesis ( ) dicen qué se hace primero: aquí, sumar 6 y 9.', { r: '6 + 9 = 15' }, '$6 + 9 = 15$'],
            ['Después se parte en dos: 15 ÷ 2 es 7.5. Esa es la mediana.', { f: 3, r: '15 ÷ 2 = 7.5' }, '$(6 + 9) \\div 2 = 7.5$'],
            ['La moda es el dato que más sale: el 4, dos veces.', { f: 4, r: 'tres respuestas distintas' }],
          ], 'Con cantidad par, la mediana está a mitad de camino entre los dos datos del centro.'),
        casillas('Datos: **10, 3, 5, 14, 3 y 7**. Completa.',
          [['promedio', '7'], ['mediana', '6'], ['moda', '3']], ['7', '6', '3', '42', '5', '14'],
          'Suma y divide; luego ordena y mira los dos del centro; al final busca el repetido.', 'Suman 42: promedio 7. Ordenados 3, 3, 5, 7, 10, 14: mediana 6 y moda 3.')],
      ],
      'El dato que jala y el que pesa': [['Paso a paso: qué cambia y qué no',
        mira('En la lista **4, 4, 4, 9, 14** el primer 4 se copió como **44**. Revisemos **uno por uno** qué resultados cambian.',
          tablero([['suma', 'era 35 y ahora 75', 'ff'], ['promedio', 'era 7 y ahora 15', 'ff'], ['mediana', 'era 4 y ahora 9', 'ff'], ['moda', 'era 4 y sigue 4', 'fo']]),
          { f: 0, t: 'un 4 se copió como 44', r: '' }, 232, [
            ['La lista nueva, ya ordenada, es 4, 4, 9, 14 y 44.', { r: 'ordenar la lista nueva' }],
            ['La suma usa todos los datos: pasa de 35 a 75. Cambia.', { f: 1, r: '' }, '$4 + 4 + 9 + 14 + 44 = 75$'],
            ['El promedio sale de la suma: de 7 pasa a 15. También cambia.', { f: 2 }, '$75 \\div 5 = 15$'],
            ['La mediana era 4. El dato saltó al otro lado del centro y ahora es 9.', { f: 3 }],
            ['La moda mira el repetido: el 4 todavía sale dos veces.', { f: 4 }],
            ['Si el dato cambiado sigue del mismo lado del centro, la mediana no se mueve.', { r: 'mira de qué lado queda' }],
          ], 'La suma y el promedio usan todos los datos; la mediana y la moda se revisan en la lista nueva.'),
        xpHaz('fichas', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Pon el **promedio** y la **mediana** de la lista nueva.',
          { slots: [{ x: 110, y: 46, w: 90, et: 'promedio' }, { x: 230, y: 46, w: 90, et: 'mediana' }], fichas: ['14', '8', '10', '11', '70'], meta: ['14', '8'], alto: 96,
            pista: 'Suma otra vez los cinco datos. Para el centro, mira si el 38 cambió de lado.' },
          'Suman 70: promedio 14, antes era 10. La mediana sigue en 8.')],
      ],
      'Más difícil: juntar dos grupos': [['Paso a paso: escribir la solución',
        mira('Seis viajes duran **25, 40, 25, 30, 25 y 35** minutos. Escribamos la solución completa. «**Media**» es otro nombre del promedio.',
          tablero([['ordenados', '25, 25, 25, 30, 35, 40'], ['media', '180 ÷ 6 = 30'], ['mediana', '(25 + 30) ÷ 2 = 27.5', 'fg'], ['moda', '25, sale tres veces', 'fo']]),
          { f: 0, t: 'minutos de seis viajes', r: '' }, 232, [
            ['Primer renglón: la lista ordenada, de menor a mayor.', { f: 1 }],
            ['Segundo renglón: la suma es 180, y entre 6 viajes la media es 30.', { f: 2 }, '$180 \\div 6 = 30$'],
            ['El 3.º y el 4.º, o sea tercero y cuarto, están en el centro.', { r: 'centro: 25 y 30' }],
            ['La mediana es la mitad de su suma: 55 ÷ 2 = 27.5.', { f: 3, r: '' }, '$55 \\div 2 = 27.5$'],
            ['Si fueran 8 datos, los del centro serían el 4.º y el 5.º.', { r: 'con 8 datos: 4.º y 5.º' }],
            ['Último renglón: la moda es 25, porque sale tres veces.', { f: 4, r: '' }],
            ['La media, 30, quedó sobre la mediana: los viajes largos la jalan.', { r: 'media 30, mediana 27.5' }],
          ], 'Orden fijo: ordenar, hallar la media, ubicar el centro y buscar el repetido.'),
        casillas('Ya ordenados: **12, 12, 12, 14, 18, 20, 20, 28**. Completa.',
          [['suma', '136'], ['media', '17'], ['mediana', '16'], ['moda', '12']], ['136', '17', '16', '12', '14', '20'],
          'Son ocho datos: la mediana está entre el cuarto y el quinto.', '136 ÷ 8 = 17; (14 + 18) ÷ 2 = 16; el 12 sale tres veces.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con promedio, mediana y moda.',
          errores, cuatro([['mediana sin ordenar', 'ordenar primero'], ['no contar los ceros', 'el cero es un dato'], ['promediar promedios', 'sumar los totales'], ['aportes ÷ 3', 'aportes sumados']]), 196, [
            ['Error 1: tomar el del medio de una lista sin ordenar.', { f1: 1 }],
            ['Error 2: saltarse un dato que vale cero. También cuenta.', { f2: 1 }],
            ['Error 3: promediar los promedios de grupos con distinto tamaño.', { f3: 1 }],
            ['Error 4: dividir los aportes de una nota con pesos. Solo se suman.', { f4: 1 }],
            ['Notas 3.0, 4.0 y 4.4 con pesos 20, 30 y 50 %: aportan 0.6, 1.2 y 2.2.', {}, '$0.5 \\cdot 4.4 = 2.2$'],
            ['La definitiva es la suma de los aportes: 4.0.', {}, '$0.6 + 1.2 + 2.2 = 4.0$'],
            ['Dividida entre 3 daría cerca de 1.3, menor que todas las notas. Imposible.', {}],
          ], 'Con pesos que suman 100 %, la nota es la suma de los aportes y queda entre las notas.'),
        casillas('Un trabajo, **4.5**, vale el **60 %**; una exposición, **2.5**, vale el **40 %**.',
          [['aporte del trabajo', '2.7'], ['aporte de la exposición', '1.0'], ['nota definitiva', '3.7']], ['2.7', '1.0', '3.7', '3.5', '1.85', '7.0'],
          'Multiplica cada nota por su peso en decimal. Después junta los aportes.', '0.6 · 4.5 = 2.7 y 0.4 · 2.5 = 1.0: la nota es 3.7.')],
      ],
    },
    previo: {
      'El dato que jala y el que pesa': [['Antes: porcentajes y decimales',
        mira('Pronto habrá notas con **peso**. Repasemos: **%** significa «de cada cien» y se puede escribir con punto, como **decimal**.',
          decimos, { k: 0, t: 'una barra en 10 trozos', r: '', s: '' }, 170, [
            ['La barra entera es el 100 %. Cada trozo vale el 10 %.', { r: 'un trozo: 10 %' }],
            ['El 30 % son tres trozos: 30 de cada 100.', { k: 3, r: '30 %' }, '$30\\,\\% = \\tfrac{30}{100}$'],
            ['Como decimal se escribe 0.3: tres décimas, la misma parte.', { r: '30 % = 0.3' }, '$30\\,\\% = 0.3$'],
            ['El peso es cuánto vale algo en la nota. Aquí, un quiz que pesa 30 %.', { s: 'peso del quiz: 30 %' }],
            ['Si en el quiz sacas 4.0, multiplica: 3 · 40 son 120, con dos decimales 1.20.', { r: '0.3 · 4.0 = 1.2' }, '$0.3 \\cdot 4.0 = 1.2$'],
            ['Ese 1.2 es el aporte: lo que el quiz pone en la nota final.', { s: 'aporte del quiz: 1.2' }],
          ], 'El aporte de una nota es su peso, escrito como decimal, por la nota.'),
        casillas('Completa las tres cuentas.',
          [['20 % como decimal', '0.2'], ['0.2 · 4.5', '0.9'], ['0.5 · 3.0', '1.5']], ['0.2', '0.9', '1.5', '2.0', '9', '0.02'],
          'Un porcentaje se divide entre 100. Al multiplicar, cuenta los lugares tras el punto.', '20 % = 0.2; 0.2 · 4.5 = 0.9 y 0.5 · 3.0 = 1.5.')],
      ],
      'El del centro y el que más sale': [['Antes: poner en orden',
        mira('**Ordenar de menor a mayor** es poner primero el número más pequeño y de último el más grande.',
          tarjetas([14, 9, 21, 9]), { o: 0, h: 0, t: 'cuatro datos', r: '', s: '' }, 170, [
            ['Estos son los datos como llegaron: 14, 9, 21 y 9.', {}],
            ['Se busca el menor. Aquí es el 9.', { h: 1, r: 'el menor: 9' }],
            ['El 9 aparece dos veces: los dos van primero, uno al lado del otro.', { o: 1, h: 2, r: 'los dos 9 primero' }],
            ['De los que quedan va el 14, y de último el 21.', { h: 0, r: '9, 9, 14, 21' }],
            ['Cuenta al final: había 4 datos y en la fila deben quedar 4.', { s: 'ninguno se pierde' }],
          ], 'Al ordenar no se borra ni se junta ningún dato, aunque esté repetido.'),
        xpHaz('fichas', 'Ordena de menor a mayor **30, 18, 25 y 18**.',
          { slots: [0, 1, 2, 3].map(i => ({ x: 62 + i * 72, y: 34, w: 62 })), fichas: ['25', '18', '30', '18'], meta: ['18', '18', '25', '30'], alto: 70,
            pista: 'Empieza por el más pequeño. Si está repetido, van sus dos fichas.' },
          'Quedan 18, 18, 25 y 30: cuatro datos entraron y cuatro salen.')],
      ],
    },
    practica: {
      'Paso a paso: poner la línea': ['nivela-linea'],
      'Paso a paso: el dato que falta': ['dato-para-promedio'],
      'Paso a paso: el centro de muchos': ['ordena-centro'],
      'Paso a paso: tres resúmenes': ['centros-par'],
      'Paso a paso: qué cambia y qué no': ['dato-exagerado'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir parejo, completar sumas, ordenar para el centro, ver qué cambia y sumar aportes con peso.',
  });

  // ============================================================================================ 3 · muestras y conclusiones
  const ventas = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 50, st: 10, rot: ['A', 'B'], on: v.on, nota: v.nota });
  // Dos barras que arrancan en el número p (el piso): lo que se dibuja de cada una es su dato menos el piso.
  const corte = (v, K) => {
    const a = v.a, b = v.b, alto = x => 100 * (x - v.p) / (b - v.p);
    let h = K.t(170, 20, v.t, 'ta') + K.l(60, 36, 60, 150, 'lm') + K.l(60, 150, 310, 150, 'lm') + K.t(52, 136, 'piso', 's tm', 'end') + K.t(52, 154, ent(v.p), 's tg', 'end');
    [[a, 90, 'A', 'fa'], [b, 210, 'B', 'fA']].forEach(([x, px, n, tono]) => {
      h += K.r(px, 150 - alto(x), 60, alto(x), tono, 3) + K.t(px + 30, 142 - alto(x), `${n}: ${x}`, 's') + K.t(px + 30, 169, `mide ${ent(x - v.p)}`, 's ta');
    });
    return h + K.t(170, 196, v.r, 'tg');
  };
  // Cuatro barras acostadas con su porcentaje y la línea de la meta.
  const meta = (v, K) => {
    let h = K.t(210, 22, 'meta: 70 %', 's tf');
    [['21 de 30', 70], ['26 de 40', 65], ['36 de 48', 75], ['17 de 25', 68]].forEach(([t, pc], i) => {
      const y = 36 + i * 36, f = clip(v.f - i);
      h += K.t(62, y + 17, t, 's', 'end') + K.r(70, y, 200, 24, 'fc', 4) + K.f(f, K.r(70, y, 2 * pc, 24, pc >= 70 ? 'fo' : 'ff', 4) + K.t(278, y + 17, `${pc} %`, 's', 'start'));
    });
    return h + K.l(210, 30, 210, 174, 'lg d') + K.t(170, 196, v.r, 'tg');
  };
  // Dos grupos de distinto tamaño con barras del mismo largo: x y y son los pintados de cada uno.
  const parte = (ta, tb, que) => (v, K) => {
    let h = '';
    [[ta, v.x, 30, 'A'], [tb, v.y, 102, 'B']].forEach(([tot, k, y, n]) => {
      h += K.t(20, y - 8, `grupo ${n}: ${tot} personas`, 's tm', 'start') + K.r(20, y, 300, 28, 'fc', 4) + K.r(20, y, 300 * k / tot, 28, n === 'A' ? 'fa' : 'fg', 4);
      h += K.t(320, y - 8, `${que}: ${ent(k)}`, 's', 'end');
    });
    return h + K.t(170, 160, v.r, 'b') + K.t(170, 186, v.s, 's tg');
  };
  const mezcla = (v, K) => {
    let h = K.t(20, 24, 'el municipio', 's tm', 'start') + K.t(20, 108, 'la muestra: 60 personas', 's tm', 'start'), x = 20;
    [[150, '50 %', 'centro', 'fa', 30], [105, '35 %', 'ladera', 'fg', 21], [45, '15 %', 'vereda', 'ff', 9]].forEach(([w, pc, n, tono, cuantos], i) => {
      h += caja(K, x, 32, w - 2, 32, pc, tono, 's') + K.t(x + w / 2, 82, n, 's');
      const g = v[`g${i + 1}`] || 0;
      h += K.r(x, 116, w - 2, 32, 'fn d', 8) + K.f(g, caja(K, x, 116, w - 2, 32, String(cuantos), tono, 'b'));
      x += w;
    });
    return h + K.t(170, 178, v.r, 'tg');
  };
  const cien = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    const n = ent(v.n);
    for (let i = 0; i < 100; i++) h += K.r(30 + (i % 10) * 13, 34 + Math.floor(i / 10) * 13, 11, 11, i < n ? 'fA' : 'fc', 2);
    return h + K.t(252, 68, v.a, 'b') + K.t(252, 106, v.b, 'b ta') + K.t(252, 144, v.c, 's tg') + K.t(170, 190, v.r, 's tm');
  };

  xpDetalla('icf-ma-datos-3', {
    antes: [
      ['Desde cero: signos para comparar',
        mira('Empecemos desde cero. **Comparar** es mirar dos cantidades y decir en qué se diferencian. Para eso hay unos signos.',
          ventas, { a: 30, b: 36, on: -1, nota: 'panes vendidos' }, 195, [
            ['El puesto A vendió 30 panes y el puesto B, 36.', {}],
            ['El signo − se lee «menos» y da la diferencia: 36 − 30 = 6.', { on: 1, nota: '36 − 30 = 6' }, '$36 - 30 = 6$'],
            ['El signo ÷ se lee «entre» y dice cuántas veces cabe uno en otro.', { nota: '36 ÷ 30 = 1.2' }, '$36 \\div 30 = 1.2$'],
            ['«El doble» es 2 veces, «el triple» 3 veces y «el cuádruple» 4 veces.', { on: -1, nota: 'veces: 2, 3, 4' }],
            ['El signo % es «de cada cien»: 6 de 30 es lo mismo que 20 de 100, el 20 %.', { on: 1, nota: '6 de 30 = 20 de 100' }, '$\\tfrac{6}{30} = \\tfrac{20}{100}$'],
            ['La raya de fracción 6/30 se lee «6 de 30» y también significa dividir.', { nota: '6/30 es 6 ÷ 30' }, '$\\tfrac{6}{30} = 6 \\div 30$'],
            ['Y el signo ≈ quiere decir «casi»: se usa cuando el número se redondea.', { nota: '≈ se lee «casi»' }],
          ], 'Menos da la diferencia, entre da las veces y el porcentaje compara sobre cien.'),
        casillas('Completa cada cuenta.',
          [['35 − 28', '7'], ['36 ÷ 12', '3'], ['el doble de 14', '28']], ['7', '3', '28', '63', '2', '42'],
          'Menos resta, entre cuenta cuántas veces cabe y el doble es dos veces.', '35 − 28 = 7, 36 ÷ 12 = 3 y 2 · 14 = 28.')],
      ['Desde cero: el eje y su piso',
        mira('En una gráfica de **barras**, la regla con números de la izquierda es el **eje**. El número donde empieza lo llamaremos **piso**.',
          ventas, { a: 0, b: 0, on: -1, eje: 0, ray: 0, nota: 'dos datos: 20 y 40' }, 195, [
            ['Cada dato es una barra: entre más alta, más cantidad.', { a: 20, b: 40 }],
            ['El eje es la línea parada. Aquí empieza en 0: ese es su piso.', { eje: 1, nota: 'piso: 0' }],
            ['Las líneas acostadas, las rayas, van de 10 en 10.', { eje: 0, ray: 1, nota: 'rayas de 10 en 10' }],
            ['Con piso 0, cada barra mide exactamente su dato: A mide 20.', { ray: 0, on: 0, nota: 'A mide 20' }],
            ['B mide 40: se ve el doble de alta, y de verdad es el doble.', { on: 1, nota: 'B es el doble de A' }, '$40 \\div 20 = 2$'],
          ], 'Con el eje desde cero, lo que se ve en las barras coincide con los números.'),
        xpHaz('dibujo', 'En una gráfica con piso 0, **A** vale **35** y **B** vale **70**. Sube las dos barras.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 80, st: 20, rot: ['A', 'B'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 35, b: 70 }, alto: 195,
            manijas: [man('a', 0, 2, 80, 5), man('b', 1, 2, 80, 5)], pista: 'Las rayas van de 20 en 20. Mira entre cuáles cae cada número.' },
          '70 queda a la mitad entre 60 y 80, y mide el doble que 35.')],
    ],
    luego: {
      'El eje que engaña': [['Paso a paso: cortar el eje',
        mira('Una cancha se usó **90** horas y otra **96**. Subamos el **piso** hasta que B **parezca 4 veces** A.',
          corte, { a: 90, b: 96, p: 0, t: 'A: 90 horas, B: 96', r: '' }, 208, [
            ['Con piso 0, las dos barras se ven casi iguales.', {}],
            ['Lo que se dibuja de cada barra es su dato menos el piso.', { r: 'alto = dato − piso' }],
            ['Con piso 80, A mide 10 y B mide 16: B ya se nota más alta.', { p: 80, r: '16 no es 4 veces 10' }, '$96 - 80 = 16$'],
            ['Con piso 86, A mide 4 y B mide 10: son 2.5 veces.', { p: 86, r: '10 son 2.5 veces 4' }, '$10 \\div 4 = 2.5$'],
            ['Con piso 88, A mide 2 y B mide 8: B parece 4 veces A.', { p: 88, r: '8 son 4 veces 2' }, '$8 \\div 2 = 4$'],
            ['Los datos nunca cambiaron: la diferencia real sigue siendo 6.', { r: 'solo cambió el dibujo' }],
          ], 'Resta el piso a cada dato y compara esas alturas; prueba pisos hasta lograr las veces pedidas.'),
        xpHaz('dibujo', 'A vale **33** y B vale **45**. Mueve el **piso** hasta que B parezca **5 veces** más alta que A.',
          { dib: (v, K) => corte({ a: 33, b: 45, p: v.p, t: 'A: 33, B: 45', r: '' }, K), v: { p: 0 }, metas: { p: 30 }, alto: 250,
            manijas: [{ k: 'p', min: 0, max: 32, paso: 2, et: 'piso del eje' }], pista: 'Mira lo que mide cada barra: la de B debe ser cinco veces la de A.' },
          'Con piso 30, A mide 3 y B mide 15, que son cinco veces 3.')],
      ['Paso a paso: la diferencia de verdad',
        mira('Este dibujo arranca en **78**. Dos tiendas vendieron **80** y **92** camisetas. ¿Cuánto **más** vendió B?',
          corte, { a: 80, b: 92, p: 78, t: 'eje que empieza en 78', r: '' }, 208, [
            ['A mide 2 y B mide 14: en el dibujo B parece 7 veces A.', { r: 'el dibujo exagera' }],
            ['Para saber cuántas más, se restan los datos: 92 − 80 = 12.', { r: '12 camisetas más' }, '$92 - 80 = 12$'],
            ['Para el porcentaje, esas 12 se comparan con A, lo que vendió A.', { r: '12 sobre 80' }],
            ['12 ÷ 80 es 0.15, y por 100 son 15 %.', { r: '0.15 · 100 = 15' }, '$12 \\div 80 = 0.15$'],
            ['Con el piso en 0 se ve la verdad: B es apenas 15 % más alta.', { p: 0, t: 'eje que empieza en 0', r: 'B: 15 % más que A' }],
            ['«Cuánto más que A» se divide entre A, no entre B ni entre alturas.', { r: 'dividir entre A' }],
          ], 'Unidades de más: resta los datos. Porcentaje más que A: esa resta ÷ A · 100.'),
        casillas('Un eje empieza en 18. El puesto A vendió **20** y el B, **27**.',
          [['unidades que B vendió de más', '7'], ['porcentaje más que A', '35 %']], ['7', '35 %', '9', '26 %', '135 %', '350 %'],
          'Resta los datos, no las alturas del dibujo. Compara esa resta con lo de A.', '27 − 20 = 7 y 7 ÷ 20 = 0.35, es decir, 35 %.')],
      ],
      'Grupos de distinto tamaño': [['Paso a paso: los que llegan a la meta',
        mira('Cuatro equipos anotan aciertos. ¿Cuáles llegan al **70 % o más**? Calculamos el porcentaje de **cada uno**.',
          meta, { f: 0, r: '' }, 208, [
            ['«70 % o más» incluye el 70 justo: tocar la línea ya cuenta.', { r: '70 % también entra' }],
            ['21 de 30: 21 ÷ 30 es 0.7, o sea 70 %. Entra.', { f: 1, r: '21 ÷ 30 = 0.7: entra' }, '$21 \\div 30 = 0.7$'],
            ['26 de 40 son 0.65: es 65 %. Se queda corto.', { f: 2, r: '65 %: no llega' }, '$26 \\div 40 = 0.65$'],
            ['36 de 48 son 0.75: es 75 %. Entra.', { f: 3, r: '75 %: entra' }, '$36 \\div 48 = 0.75$'],
            ['En 17 de 25, multiplica arriba y abajo por 4: 68 de 100.', { f: 4, r: '68 %: no llega' }, '$\\tfrac{17}{25} = \\tfrac{68}{100}$'],
            ['Con 26 aciertos se pierde frente a 21: importa de cuántos intentos son.', { r: 'entran dos equipos' }],
          ], 'Halla el porcentaje de cada grupo y compáralo con la meta; «o más» incluye la meta.'),
        xpHaz('rejilla', 'Toca **todos** los grupos donde aprobaron el **40 % o más**.',
          { f: 2, c: 2, cw: 110, ch: 44, celda: i => ['9 de 20', '14 de 40', '10 de 25', '21 de 60'][i], unoAUno: true, meta: [0, 2], pista: 'Pasa cada pareja a porcentaje y compárala con 40; el 40 justo también entra.' },
          '9 de 20 es 45 % y 10 de 25 es 40 %. Los otros dos son 35 %.')],
      ['Paso a paso: la misma proporción',
        mira('En el grupo A, **14 de 35** van en bicicleta. En el B hay **60**. ¿Cuántos deben ir en bici para la **misma proporción**?',
          parte(35, 60, 'en bici'), { x: 0, y: 0, r: '', s: '' }, 200, [
            ['«Proporción» es qué parte del grupo es: misma proporción, mismo porcentaje.', { x: 14, r: 'A: 14 de 35' }],
            ['En A: 14 ÷ 35 es 0.4, o sea 40 %.', { r: '14 ÷ 35 = 0.4', s: '40 %' }, '$14 \\div 35 = 0.4$'],
            ['En B se saca ese 40 % de 60. El 10 % de 60 son 6.', { r: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['Cuatro veces 6 son 24: esos deben ir en bicicleta.', { y: 24, r: 'B: 24 de 60' }, '$4 \\cdot 6 = 24$'],
            ['Las dos barras quedan pintadas hasta el mismo punto.', { s: 'las dos van en 40 %' }],
            ['Trampa: sumar 25 porque B tiene 25 más daría 39, que es el 65 %.', { r: '39 de 60 no es 40 %' }],
          ], 'Saca el porcentaje del primer grupo y aplícalo al tamaño del segundo.'),
        xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Mueve hasta tener la **misma proporción**.',
          { dib: (v, K) => parte(28, 40, 'reciclan')({ x: 21, y: v.y, r: '', s: '' }, K), v: { y: 0 }, metas: { y: 30 }, alto: 238,
            manijas: [{ k: 'y', min: 0, max: 40, paso: 1, et: 'reciclan en B' }], pista: 'Piensa qué parte de 28 son 21 y toma esa misma parte de 40.' },
          '21 de 28 son tres cuartos, 75 %; tres cuartos de 40 son 30.')],
      ],
      'La muestra': [['Paso a paso: una muestra con la misma mezcla',
        mira('Un municipio tiene **50 %** de gente en el centro, **35 %** en la ladera y **15 %** en la vereda. Armemos una muestra de **60**.',
          mezcla, { g1: 0, g2: 0, g3: 0, r: '' }, 196, [
            ['La muestra debe tener la misma mezcla que el municipio.', { r: 'mismos porcentajes' }],
            ['Centro: el 50 % es la mitad de 60, o sea 30 personas.', { g1: 1, r: '60 ÷ 2 = 30' }, '$60 \\div 2 = 30$'],
            ['Ladera: el 10 % de 60 es 6, así que el 30 % son 18.', { r: '30 % = 3 · 6 = 18' }, '$3 \\cdot 6 = 18$'],
            ['Falta un 5 %, que es 3. La ladera lleva 18 + 3 = 21.', { g2: 1, r: '18 + 3 = 21' }, '$18 + 3 = 21$'],
            ['Vereda: 15 % es un 10 % más un 5 %: 6 + 3 = 9.', { g3: 1, r: '6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['Comprueba: 30 + 21 + 9 son 60. Tomar 20 de cada zona estaría mal.', { r: '30 + 21 + 9 = 60' }, '$30 + 21 + 9 = 60$'],
          ], 'Aplica cada porcentaje de la población al tamaño de la muestra y revisa que sumen.'),
        casillas('Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. La muestra es de **80**.',
          [['70 % de 80', '56'], ['25 % de 80', '20'], ['5 % de 80', '4']], ['56', '20', '4', '70', '25', '5'],
          'El 10 % de 80 son 8; el 25 % es la cuarta parte.', '56 + 20 + 4 = 80: la misma mezcla.')],
      ],
      'Más difícil: lo que sí se concluye': [['Paso a paso: escribir la conclusión',
        mira('¿A la gente de un municipio le gusta leer? Preguntaron en un **club de lectura**: **36 de 40** dijeron que sí.',
          tablero([['como decimal', '36 ÷ 40 = 0.9'], ['porcentaje', '0.9 · 100 = 90 %'], ['de dónde', 'solo del club', 'ff'], ['¿para todos?', 'no se puede', 'ff']]),
          { f: 0, t: '36 de 40 en un club de lectura', r: '' }, 232, [
            ['Primero la cuenta: 36 de 40 como decimal es 0.9.', { f: 1 }, '$36 \\div 40 = 0.9$'],
            ['Multiplicado por 100 queda el porcentaje: 90 % de la muestra.', { f: 2 }, '$0.9 \\cdot 100 = 90$'],
            ['Después pregunta de dónde salió la muestra: solo del club.', { f: 3 }],
            ['Quien va a ese club ya disfruta leer: la muestra está sesgada, o sea cargada.', { r: 'sesgada: cargada a un lado' }],
            ['Entonces el 90 % no sirve para hablar de todo el municipio.', { f: 4, r: '' }],
            ['La cuenta puede estar bien y la conclusión mal: se revisan las dos.', { r: 'revisa cuenta y muestra' }],
          ], 'Primero se calcula el porcentaje; después se mira a quiénes se preguntó antes de generalizar.'),
        casillas('Preguntaron a **20** hinchas en un estadio si les gusta el fútbol: **19** dijeron que sí.',
          [['19 ÷ 20', '0.95'], ['en porcentaje', '95 %'], ['¿vale para toda la ciudad?', 'no']], ['0.95', '95 %', 'no', 'sí', '19 %', '0.19'],
          'Calcula primero. Luego piensa quiénes van a un estadio.', '95 % de esos hinchas; el estadio no representa a la ciudad.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con gráficas, grupos y encuestas.',
          errores, cuatro([['creerle a la altura', 'mirar los números'], ['comparar cantidades', 'comparar porcentajes'], ['grande: sirve siempre', 'que todos puedan salir'], ['inventar la causa', 'solo lo preguntado']]), 196, [
            ['Error 1: comparar alturas sin mirar dónde está el piso del eje.', { f1: 1 }],
            ['Error 2: comparar cantidades cuando los grupos tienen distinto tamaño.', { f2: 1 }],
            ['28 de 35 es 80 % y 33 de 60 es 55 %: gana 28, aunque 33 sea mayor.', {}, '$28 \\div 35 = 0.8$'],
            ['Error 3: creer que una muestra grande sirve aunque esté cargada.', { f3: 1 }],
            ['Error 4: sacar causas, o hablar de gente a la que no se preguntó.', { f4: 1 }],
            ['Antes de marcar: ¿qué porcentaje es?, ¿de quién habla?, ¿qué se preguntó?', {}],
          ], 'Números antes que dibujos, porcentajes entre grupos y conclusiones solo sobre lo preguntado.'),
        casillas('En el taller A aprobaron **31 de 50** y en el B, **17 de 20**. Compara.',
          [['porcentaje de A', '62 %'], ['porcentaje de B', '85 %'], ['taller con mejor resultado', 'B']], ['62 %', '85 %', 'A', 'B', '31 %', '17 %'],
          'Divide los aprobados de cada taller entre su propio total.', '31 ÷ 50 = 62 % y 17 ÷ 20 = 85 %: gana B con menos aprobados.')],
      ],
    },
    previo: {
      'Grupos de distinto tamaño': [['Antes: de la parte al porcentaje',
        mira('Para comparar grupos hay que saber convertir «**tantos de tantos**» en porcentaje. Hay dos caminos.',
          cien, { n: 0, t: '9 de 25', a: '', b: '', c: '', r: '' }, 204, [
            ['Tenemos 9 de 25. La meta es saber cuántos serían de cada 100.', { a: '9 de 25' }],
            ['Camino 1: 25 cabe 4 veces en 100. Multiplica arriba y abajo por 4.', { c: 'por 4' }, '$25 \\cdot 4 = 100$'],
            ['9 por 4 son 36: es 36 de 100, o sea 36 %.', { n: 36, b: '36 %', r: '9 de 25 = 36 de 100' }, '$\\tfrac{9}{25} = \\tfrac{36}{100}$'],
            ['Camino 2, para 7 de 20: divide 7 ÷ 20, que da 0.35.', { n: 0, t: '7 de 20', a: '7 ÷ 20', b: '0.35', c: '', r: '' }, '$7 \\div 20 = 0.35$'],
            ['Y por 100 son 35: pintas 35 cuadritos de 100.', { n: 35, b: '35 %', c: 'por 100', r: '7 de 20 = 35 %' }, '$0.35 \\cdot 100 = 35$'],
          ], 'Porcentaje = parte ÷ total · 100, o llevar la fracción a un total de 100.'),
        casillas('Convierte cada pareja en porcentaje.',
          [['13 de 20', '65 %'], ['11 de 50', '22 %'], ['6 de 8', '75 %']], ['65 %', '22 %', '75 %', '13 %', '11 %', '68 %'],
          'Divide la parte entre el total y multiplica por 100.', '13 ÷ 20 = 0.65, 11 ÷ 50 = 0.22 y 6 ÷ 8 = 0.75.')],
      ],
    },
    practica: {
      'Paso a paso: cortar el eje': ['sube-piso'],
      'Paso a paso: la diferencia de verdad': ['diferencia-real'],
      'Paso a paso: los que llegan a la meta': ['pasan-porciento'],
      'Paso a paso: la misma proporción': ['misma-proporcion'],
      'Paso a paso: una muestra con la misma mezcla': ['muestra-parecida'],
      'Paso a paso: escribir la conclusión': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar el piso del eje, comparar porcentajes, armar muestras parecidas y concluir solo lo preguntado.',
  });
}
;
//#archivo js/explora-det-icf-ma-dispersion.js
// Lecciones muy detalladas del mundo «icf-ma-dispersion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-ecuaciones.js
// Lecciones muy detalladas del mundo «icf-ma-ecuaciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-espacio.js
// Lecciones muy detalladas del mundo «icf-ma-espacio» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-finanzas.js
// Lecciones muy detalladas del mundo «icf-ma-finanzas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe casi nada de porcentajes ni de créditos: primero el porcentaje de una cantidad de plata, luego capital,
// tasa, período e interés (y, en la lección 2, contado, crédito y cuota); después de cada idea, un «Paso a paso» con cada cuenta
// escrita y un «Tu turno» sobre el dibujo, y un capítulo de errores comunes donde el error se ve en la escena. Los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios y de la explicación que ya estaba.
// Ojo: explora-ma-finanzas.js (que carga después) cambia pasos por su texto y mete un paso tras la primera explicación ('^'):
// ninguna frase de aquí repite las claves que busca, y la primera explicación de cada lección presenta a quien sale en ese paso.
{
  const lim = x => Math.max(0, Math.min(1, x)), R = Math.round, n2 = x => Math.round(x * 100) / 100;
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');      // en pantalla: 80 000
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');    // en TeX: 80\,000
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  // Casilleros en fila para los pasos de fichas (completar la cuenta o devolverse del resultado al dato).
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const asaV = (k, x, y0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'v', en: v => [x, y0 - (v[k] - base) * u], de: (px, y) => base + (y0 - y) / u });
  const asaH = (k, y, x0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - base) * u, y], de: px => base + (px - x0) / u });

  // El porcentaje de una cantidad, en pedazos: la barra es el 100 % partida en diez; abajo, cada pedazo con su cuenta.
  const piezas = (total, fin) => (v, K) => {
    const d = total / 10, u = total / 100, m = total / 20;
    let h = K.t(170, 22, `${P(total)} pesos = 100 %`, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + 30 * i, 34, 28, 30, 'fc', 3);
    h += K.f(v.a, K.r(20, 34, 28, 30, 'fa', 3) + K.t(34, 54, '10 %', 's'));
    h += K.f(v.b, K.l(23, 30, 23, 68, 'lg gr'));
    h += K.f(v.c, K.r(50, 34, 14, 30, 'fg', 3));
    h += K.f(v.d, K.cota(20, 76, 64, 76, '15 %', 'tg'));
    const fila = (f, y, et, cuenta, nota, cls = 'ta') => K.f(f, K.t(22, y, et, `b ${cls}`, 'start') + K.t(84, y, cuenta, 's', 'start') + K.t(326, y, nota, 's tm', 'end'));
    h += fila(v.a, 116, '10 %', `${P(total)} → ${P(d)}`, 'corre el punto');
    h += fila(v.b, 140, '1 %', `${P(d)} → ${P(u)}`, 'otra vez');
    h += fila(v.c, 164, '5 %', `${P(d)} ÷ 2 = ${P(m)}`, 'mitad del 10 %', 'tg');
    h += fila(v.d, 188, '15 %', `${P(d)} + ${P(m)} = ${P(d + m)}`, '10 % y 5 %', 'tg');
    return h + fila(v.e, 212, fin[0], fin[1], fin[2], 'to');
  };

  // ============================================================================================ 1 · interés simple y compuesto
  // Arma el 12 % con bloques de 10 % y de 1 %.
  const arma = (v, K) => {
    const tot = 35000 * v.a + 3500 * v.b;
    let h = K.l(40, 170, 300, 170, 'lm') + K.t(170, 22, `${P(tot)} pesos`, 'b ta') + K.t(170, 40, `${R(v.a * 10 + v.b)} % de 350 000`, 's tm');
    for (let i = 0; i < v.a; i++) h += K.r(70, 146 - 24 * i, 60, 23, 'fa', 3) + K.t(100, 162 - 24 * i, '35 000', 's');
    for (let i = 0; i < v.b; i++) h += K.r(210, 158 - 12 * i, 60, 11, 'fg', 2);
    return h + K.t(100, 190, 'bloques de 10 %', 's tm') + K.t(240, 190, 'bloques de 1 %', 's tm') + K.t(240, 205, '3 500 cada uno', 's tm');
  };
  // Capital, tasa, período e interés: 750 000 pesos al 4 % mensual durante 3 meses.
  const periodo = (v, K) => {
    let h = K.f(v.c, K.r(14, 60, 92, 56, 'fa', 4) + K.t(60, 93, '750 000', 'b') + K.t(60, 134, 'capital', 's ta'));
    h += K.f(v.t, VV.chip(220, 26, 'tasa: 4 % mensual', 'fg'));
    h += K.f(v.p, K.t(220, 54, 'período: 1 mes', 's tm'));
    for (let i = 0; i < 3; i++) {
      const x = 128 + i * 66;
      h += K.f(lim(v.n - i), K.r(x, 66, 58, 44, 'fc', 4) + K.t(x + 29, 80, `mes ${i + 1}`, 's tm') + K.c(x + 29, 98, 9, 'fG') + K.t(x + 29, 126, '30 000', 's tg'));
    }
    h += K.f(v.s, K.cota(128, 146, 320, 146, 'interés: 90 000', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'se devuelven 840 000', 'b to'));
  };
  // Interés simple con cada cuenta: 360 000 al 3 % mensual, 8 meses.
  const simple = (v, K) => {
    let h = K.f(v.d, K.r(14, 60, 96, 70, 'fa', 4) + K.t(62, 99, '360 000', 'b') + K.t(62, 150, '3 % mensual', 's tm') + K.t(62, 168, '8 meses', 's tm'));
    h += K.f(v.u, K.t(220, 22, '1 % = 3 600', 's tm'));
    h += K.f(v.m, K.t(220, 42, '3 % = 10 800 por mes', 's tg'));
    for (let i = 0; i < 8; i++) h += K.f(lim(v.n - i), K.r(126 + (i % 4) * 50, 58 + Math.floor(i / 4) * 40, 46, 34, 'fg', 3) + K.t(149 + (i % 4) * 50, 80 + Math.floor(i / 4) * 40, '10 800', 's'));
    h += K.f(lim(v.n - 7), K.cota(126, 150, 322, 150, '8 · 10 800 = 86 400', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'total: 446 400 pesos', 'b to') + K.l(30, 182, 310, 182, 'lm'));
  };
  // Compuesto año por año: 600 000 al 5 % anual. Lo de antes (azul) y lo nuevo (oro).
  const SAL = [600000, 630000, 661500, 694575], cY = s => 180 - (s - 560000) * 0.0012;
  const comp = (v, K) => {
    let h = K.l(16, 180, 324, 180, 'lm') + K.t(18, 198, 'cortada en 560 000', 's tm', 'start');
    SAL.forEach((s, i) => {
      const x = 30 + i * 78, prev = i ? SAL[i - 1] : s;
      h += K.f(i ? lim(v.k - i + 1) : 1, K.r(x, cY(prev), 56, 180 - cY(prev), 'fa', 3) + (i ? K.r(x, cY(s), 56, cY(prev) - cY(s), 'fg', 3) : '') +
        K.t(x + 28, cY(s) - 8, P(s), 's b') + K.t(x + 28, 172, i ? `año ${i}` : 'hoy', 's tm'));
    });
    h += K.f(v.i, K.t(186, cY(661500) + 24, '+31 500', 's tg') + K.t(108, cY(630000) + 24, '+30 000', 's tg') + K.l(30, cY(600000), 324, cY(600000), 'la d'));
    return h + K.f(v.f, VV.chip(118, 26, '· 1.05 cada año', 'fg'));
  };
  // Dos años compuestos al 25 %.
  const bY = s => 190 - (s - 1000) * 0.15;
  const veinticinco = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 1 000', 's tm', 'start');
    [[40, 1200, 'hoy'], [140, v.a, 'año 1'], [240, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 190 - bY(s), x === 40 ? 'fa' : 'fg', 4) + K.t(x + 30, 182, et, 's tm') + K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h;
  };
  // La tasa y el período: 2 400 000 al 1.5 % mensual durante 2 años.
  const tasa = (v, K) => {
    let h = K.f(v.d, K.t(170, 20, '2 400 000 al 1.5 % mensual', 'ta') + K.t(170, 40, 'durante 2 años', 's tm'));
    for (let i = 0; i < 24; i++) {
      const x = 22 + (i % 12) * 25, y = 56 + Math.floor(i / 12) * 34;
      h += K.r(x, y, 22, 28, 'fc', 3) + K.f(lim(v.n - i), K.r(x, y, 22, 28, 'fa', 3) + K.t(x + 11, y + 19, i + 1, 's'));
    }
    h += K.f(v.p, K.t(170, 144, '24 · 1.5 % = 36 %', 'b tg'));
    h += K.f(v.i, K.t(170, 168, 'interés: 864 000 pesos', 's to'));
    return h + K.f(v.x, K.l(22, 70, 72, 70, 'lf gr') + K.t(170, 194, 'con 2 en vez de 24: solo 3 %', 's tf'));
  };
  // La cinta de los trimestres sobre un plazo de 30 meses.
  const cinta = (v, K) => {
    const X = m => 30 + m * 8;
    let h = K.l(X(0), 140, X(36), 140, 'lm');
    for (let m = 0; m <= 36; m += 3) h += K.l(X(m), 136, X(m), 144, 'lm');
    [[0, '0'], [12, '1 año'], [24, '2 años']].forEach(([m, t]) => { h += K.t(X(m), 162, t, 's tm'); });
    h += K.l(X(30), 40, X(30), 150, 'lf d') + K.t(X(30), 34, 'fin del plazo', 's tf');
    for (let i = 0; i < v.n; i++) h += K.r(X(3 * i) + 1, 90, 22, 30, 'fg', 3) + K.t(X(3 * i) + 12, 110, '4', 's');
    return h + K.t(170, 196, `${v.n} trimestres: ${4 * v.n} %`, 'b ta');
  };
  // Errores: la barra que crece igual (así no) y la que crece cada vez más (así sí). 2 000 000 al 20 % compuesto.
  const MAL = [2000, 2400, 2800, 3200], BIEN = [2000, 2400, 2880, 3456], eY = s => 172 - (s - 1600) * 0.07;
  const errores = (v, K) => {
    let h = K.l(16, 172, 324, 172, 'lm') + K.t(18, 204, 'miles de pesos', 's tm', 'start') + K.t(110, 20, 'así no', 's tf') + K.t(230, 20, 'así sí', 's to');
    for (let i = 0; i < 4; i++) {
      const x = 34 + i * 76, ver = i ? lim(v.k - i + 1) : 1;
      h += K.t(x + 27, 188, i ? `año ${i}` : 'hoy', 's tm');
      h += K.f(ver * (i < 2 ? 1 : v.w), K.r(x, eY(MAL[i]), 26, 172 - eY(MAL[i]), 'ff d', 2) + (i ? K.t(x + 13, eY(MAL[i]) - 6, `+${MAL[i] - MAL[i - 1]}`, 's tf') : ''));
      h += K.f(ver * (i < 2 ? 1 : v.r), K.r(x + 28, eY(BIEN[i]), 26, 172 - eY(BIEN[i]), 'fo', 2) + (i ? K.t(x + 41, eY(BIEN[i]) - 18, `+${BIEN[i] - BIEN[i - 1]}`, 's to') : ''));
    }
    h += K.f(lim(v.k - 2) * v.r, K.l(262, eY(3200), 262, eY(3456), 'lf gr') + K.t(320, eY(3330), '256', 's tf', 'end'));
    return h + K.f(v.e, VV.chip(170, 46, 'por 1.2, no por 20', 'ff'));
  };
  // La barra de Laura (gris, rayada) y la buena: 3 000 000 al 10 % compuesto.
  const lY = s => 190 - (s - 2800) * 0.15;
  const laura = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 2 800', 's tm', 'start');
    h += K.r(30, lY(3000), 60, 190 - lY(3000), 'fa', 3) + K.t(60, lY(3000) - 8, '3 000', 's b') + K.t(60, 182, 'hoy', 's tm');
    h += K.r(120, lY(3300), 60, 190 - lY(3300), 'fg', 3) + K.t(150, lY(3300) - 8, '3 300', 's b') + K.t(150, 182, 'año 1', 's tm');
    h += K.r(212, lY(3600), 44, 190 - lY(3600), 'fn d', 3) + K.t(234, lY(3600) - 8, 'Laura', 's tm');
    return h + K.r(262, lY(v.b), 56, 190 - lY(v.b), 'fg', 3) + K.t(290, lY(v.b) - 22, P(v.b), 's b') + K.t(262, 182, 'año 2', 's tm');
  };

  xpDetalla('icf-ma-finanzas-1', {
    antes: [
      ['Desde cero: el porcentaje de una cantidad',
        mira('Mateo quiere ahorrar. Antes, lo básico: sacar el **porcentaje** de una cantidad de plata, por ejemplo de 80 000 pesos.', piezas(80000, ['12 %', '8 000 + 800 + 800 = 9 600', '10 % y dos de 1 %']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Mateo tiene 80 000 pesos: esa cantidad completa es el 100 %.', {}],
          ['El 10 % es una de diez partes iguales: se corre el punto un lugar a la izquierda.', { a: 1 }, '$80\\,000 \\div 10 = 8\\,000$'],
          ['El 1 % es la décima parte del 10 %: otra vez se corre el punto.', { b: 1 }, '$8\\,000 \\div 10 = 800$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$8\\,000 \\div 2 = 4\\,000$'],
          ['Para el 15 % se juntan dos pedazos: el 10 % y el 5 %.', { d: 1 }, '$8\\,000 + 4\\,000 = 12\\,000$'],
          ['Y el 12 % es el 10 % más dos veces el 1 %.', { e: 1 }, '$8\\,000 + 800 + 800 = 9\\,600$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Arma el **12 %** de **350 000** pesos: sube la pila de bloques de 10 % y la de bloques de 1 %.', {
          dib: arma, v: { a: 0, b: 0 }, alto: 214, metas: { a: 1, b: 2 },
          manijas: [asaV('a', 100, 170, 24, 0, 3, 1), asaV('b', 240, 170, 12, 0, 9, 1)],
          lee: v => `$${v.a} \\cdot 35\\,000 + ${v.b} \\cdot 3\\,500 = ${N(35000 * v.a + 3500 * v.b)}$`,
          dice: v => (v.a === 1 && v.b === 2 ? 'Eso: 10 % más 2 % son 42 000 pesos.' : v.a * 10 + v.b > 12 ? 'Te pasaste del 12 %.' : v.a === 0 ? 'Empieza por el 10 %: corre el punto en 350 000.' : ''),
          pista: 'Un bloque grande es el 10 %; cada bloque chico, el 1 %. Junta los que sumen 12 %.' },
        '12 % = 10 % + 1 % + 1 %: 35 000 + 3 500 + 3 500 = 42 000 pesos.')],
      ['Desde cero: período y tiempo',
        mira('Cuatro palabras que salen siempre: **capital**, **tasa**, **período** e **interés**. Velas con plata de verdad, en pesos.', periodo, { c: 0, t: 0, p: 0, n: 0, s: 0, f: 0 }, 206, [
          ['Se prestan 750 000 pesos: esa plata prestada es el capital.', { c: 1 }],
          ['La tasa dice 4 % mensual: cada mes se cobra el 4 % del capital.', { t: 1 }, '$4 \\cdot 7\\,500 = 30\\,000$'],
          ['El período es el mes: la unidad de tiempo en que se cobra la tasa.', { p: 1 }],
          ['El préstamo dura 3 meses: caben tres períodos.', { n: 3 }],
          ['El interés total junta los tres pedazos.', { s: 1 }, '$3 \\cdot 30\\,000 = 90\\,000$'],
          ['Al final se devuelve el capital más el interés.', { f: 1 }, '$750\\,000 + 90\\,000 = 840\\,000$'],
        ], 'La tasa viene con su período; el interés de un período se repite tantas veces como períodos quepan.'),
        xpHaz('fichas', 'Se prestan **900 000** pesos al **1 %** mensual durante **7** meses. Pon el interés de **un mes**, el **interés total** y lo que se **devuelve** al final.', {
          slots: fila('un mes', 'interés total', 'se devuelve'), fichas: ['9 000', '63 000', '963 000', '90 000', '630 000', '909 000'],
          meta: ['9 000', '63 000', '963 000'], alto: 96,
          pista: 'El 1 % se saca corriendo el punto dos lugares. Luego cuenta los meses y no olvides el capital.' },
        '1 % de 900 000 = 9 000 por mes; en 7 meses, 63 000 pesos; se devuelven 963 000.')],
    ],
    luego: {
      'Simple: suma lo mismo': [['Paso a paso: el interés simple, cuenta por cuenta',
        mira('Un ejemplo completo con **cada cuenta escrita**. Así se ordena cualquier problema de interés simple.', simple, { d: 0, u: 0, m: 0, n: 0, f: 0 }, 206, [
          ['Datos: 360 000 pesos al 3 % mensual simple durante 8 meses.', { d: 1 }],
          ['Primero el 1 %: se corre el punto dos lugares.', { u: 1 }, '$360\\,000 \\div 100 = 3\\,600$'],
          ['El 3 % son tres veces eso: es el interés de un mes.', { m: 1 }, '$3 \\cdot 3\\,600 = 10\\,800$'],
          ['Con interés simple cada mes cobra lo mismo: ocho bloques iguales.', { n: 8 }, '$8 \\cdot 10\\,800 = 86\\,400$'],
          ['Lo que se paga al final es capital más interés.', { f: 1 }, '$360\\,000 + 86\\,400 = 446\\,400$'],
        ], 'Interés simple: el interés de un período por el número de períodos; al final, capital más interés.'),
        xpHaz('fichas', 'Un préstamo de **650 000** pesos al **2 %** mensual simple cobró **52 000** pesos de interés. Pon el interés de **un mes** y cuántos **meses** duró.', {
          slots: fila('un mes', 'meses'), fichas: ['13 000', '4', '1 300', '40', '26 000', '2'],
          meta: ['13 000', '4'], alto: 96,
          pista: 'El 1 % de 650 000 se saca corriendo el punto; el 2 % es el doble. Luego mira cuántas veces cabe en 52 000.' },
        '2 % de 650 000 = 13 000 al mes; 52 000 ÷ 13 000 = 4 meses.')]],
      'Compuesto: multiplica': [['Paso a paso: el compuesto, año por año',
        mira('Ahora el compuesto, **año por año**: cada año se saca el porcentaje de **lo que ya hay**.', comp, { k: 0, i: 0, f: 0 }, 206, [
          ['Se ahorran 600 000 pesos al 5 % anual compuesto.', {}],
          ['Año 1: el 5 % de 600 000 son 30 000. Quedan 630 000.', { k: 1 }, '$600\\,000 \\cdot 1.05 = 630\\,000$'],
          ['Año 2: el 5 % se saca de 630 000, no de 600 000.', { k: 2 }, '$630\\,000 \\cdot 1.05 = 661\\,500$'],
          ['Por eso el interés del año 2 es 31 500: un poco más que el del año 1.', { i: 1 }],
          ['Año 3: otra vez por 1.05, sobre lo que ya hay.', { k: 3 }, '$661\\,500 \\cdot 1.05 = 694\\,575$'],
          ['En corto: 600 000 por 1.05 tres veces.', { f: 1 }, '$600\\,000 \\cdot 1.05^3 = 694\\,575$'],
        ], 'Compuesto: cada año se multiplica por 1 más la tasa; el interés crece porque la base crece.'),
        haz('Se ahorran **1 200 000** pesos al **25 %** anual compuesto. Sube la barra del año 1 y después la del año 2.', {
          dib: veinticinco, v: { a: 1200, b: 1200 }, alto: 214,
          manijas: [asaV('a', 170, 190, 0.15, 1200, 2000, 25, 1000), asaV('b', 270, 190, 0.15, 1200, 2000, 25, 1000)],
          cumple: v => v.a === 1500 && v.b === 1875, sol: { a: 1500, b: 1875 },
          lee: v => `$1\\,200\\,000 \\to ${N(v.a * 1000)} \\to ${N(v.b * 1000)}$`,
          dice: v => (v.a === 1500 && v.b === 1875 ? 'Eso: el año 2 gana 375 000, más que el año 1.' : v.a === 1500 && v.b === 1800 ? 'Sumaste 300 000 otra vez: el año 2 gana el 25 % de 1 500 000.' : v.a === 1200 ? 'El 25 % es la cuarta parte: empieza por el año 1.' : ''),
          pista: 'El año 2 saca la cuarta parte de lo que había al cerrar el año 1, no de lo de hoy.' },
        '1 200 000 · 1.25 = 1 500 000 y 1 500 000 · 1.25 = 1 875 000 pesos.')]],
      'El mismo periodo': [['Paso a paso: tasa y período',
        mira('Antes de multiplicar, **pasa el tiempo a los períodos de la tasa**. Mira un crédito a dos años con tasa mensual.', tasa, { d: 0, n: 0, p: 0, i: 0, x: 0 }, 204, [
          ['Un crédito de 2 400 000 pesos cobra 1.5 % mensual simple durante 2 años.', { d: 1 }],
          ['La tasa es mensual, así que el tiempo se cuenta en meses.', { n: 12 }],
          ['Dos años son 24 meses: caben 24 períodos.', { n: 24 }, '$2 \\cdot 12 = 24$'],
          ['Cada mes suma 1.5 %: en total, 36 %.', { p: 1 }, '$24 \\cdot 1.5\\,\\% = 36\\,\\%$'],
          ['Y el 36 % de 2 400 000 es el interés.', { i: 1 }, '$0.36 \\cdot 2\\,400\\,000 = 864\\,000$'],
          ['Usar 2 en vez de 24 daría solo 3 %: un error enorme.', { x: 1 }],
        ], 'Cuenta cuántos períodos de la tasa caben en el tiempo; luego multiplica.'),
        haz('Un crédito cobra **4 %** trimestral simple durante **2 años y medio**. Corre la cinta hasta cubrir ese tiempo en **trimestres**.', {
          dib: cinta, v: { n: 1 }, alto: 206, metas: { n: 10 },
          manijas: [{ k: 'n', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + 24 * v.n, 105], de: x => (x - 30) / 24 }],
          lee: v => `$${v.n} \\cdot 4\\,\\% = ${4 * v.n}\\,\\%$`,
          dice: v => (v.n === 10 ? 'Diez trimestres: en total se cobra el 40 %.' : v.n === 2 || v.n === 3 ? 'Eso son años: la tasa cuenta trimestres.' : v.n < 10 ? 'La cinta aún no llega al final del plazo.' : 'Te pasaste del plazo.'),
          pista: 'Un trimestre son 3 meses. Pasa los 2 años y medio a meses primero.' },
        '2 años y medio = 30 meses = 10 trimestres: 10 · 4 % = 40 %.')]],
      'Más difícil: ¿cuándo se duplica?': [['Errores comunes con el interés',
        mira('Dos **errores comunes**. Míralos en la escena: la barra que crece igual y la que crece cada vez más.', errores, { k: 0, w: 0, r: 0, e: 0 }, 214, [
          ['Error típico: tratar el compuesto como si sumara siempre lo mismo.', {}],
          ['Con 2 000 000 al 20 % compuesto, el año 1 da igual en las dos cuentas.', { k: 1 }, '$2\\,000\\,000 \\cdot 1.2 = 2\\,400\\,000$'],
          ['Así no: sumar otra vez 400 000, como si fuera simple.', { k: 2, w: 1 }],
          ['Así sí: el 20 % de 2 400 000, que son 480 000.', { r: 1 }, '$2\\,400\\,000 \\cdot 1.2 = 2\\,880\\,000$'],
          ['Al año 3 la brecha ya es de 256 000 pesos, y sigue creciendo.', { k: 3 }, '$3\\,456\\,000 - 3\\,200\\,000 = 256\\,000$'],
          ['Otro error: multiplicar por 20 y no por 0.20.', { e: 1 }, '$20\\,\\% = 0.20$'],
        ], 'En compuesto cada año gana sobre el saldo nuevo, y el porcentaje se escribe como decimal.'),
        haz('Laura calculó **3 000 000** de pesos al **10 %** anual compuesto sumando 300 000 cada año. Su barra del año 2 va rayada: sube la buena.', {
          dib: laura, v: { b: 3000 }, alto: 214, metas: { b: 3630 },
          manijas: [asaV('b', 290, 190, 0.15, 3000, 3900, 30, 2800)],
          lee: v => `$${N(v.b * 1000)} - 3\\,300\\,000 = ${N((v.b - 3300) * 1000)}$`,
          dice: v => (v.b === 3630 ? 'Eso: 330 000 de interés en el año 2, no 300 000.' : v.b === 3600 ? 'Esa es la cuenta de Laura: el año 2 gana el 10 % de 3 300 000.' : v.b === 3000 ? 'El año 2 parte de lo que había al cerrar el año 1.' : ''),
          pista: 'Saca el 10 % del saldo del año 1 y súmaselo.' },
        'Año 2: 3 300 000 · 1.1 = 3 630 000 pesos; Laura se quedó corta en 30 000.')]],
    },
    practica: {
      'Paso a paso: el compuesto, año por año': ['base-del-interes', 'libreta-borrosa'],
      'Paso a paso: tasa y período': ['calendario-tasas'],
      'Más difícil: ¿cuándo se duplica?': ['semilla-doble'],
      'Errores comunes con el interés': ['cruce-alcancias'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });

  // ============================================================================================ 2 · descuentos, IVA y cuotas
  // Una chaqueta de 120 000 con 15 % de descuento: la tijera corta la barra.
  const tijera = (v, K) => {
    const X = m => 20 + m * 2.5;
    let h = K.r(X(0), 50, X(v.p) - X(0), 40, 'fa', 3) + K.r(X(v.p), 50, X(120) - X(v.p), 40, 'ff', 3);
    h += K.t(X(0), 40, '0', 's tm') + K.t(X(120), 40, '120 000', 's tm', 'end');
    h += K.t((X(0) + X(v.p)) / 2, 116, `se paga ${P(v.p * 1000)}`, 's ta') + (v.p < 116 ? K.t((X(v.p) + X(120)) / 2, 140, `${P((120 - v.p) * 1000)}`, 's tf') : '');
    for (let m = 0; m <= 120; m += 12) h += K.l(X(m), 94, X(m), 100, 'lm');
    return h + K.t(170, 180, 'cada raya: 10 %', 's tm');
  };
  // Contado o crédito: una nevera de 1 800 000 o 12 cuotas de 175 000.
  const credito = (v, K) => {
    const u = 0.13;
    let h = K.f(v.a, K.t(20, 30, 'de contado', 's tm', 'start') + K.r(20, 38, 1800 * u, 30, 'fa', 3) + K.t(20 + 900 * u, 58, '1 800 000', 's'));
    h += K.f(lim(v.n), K.t(20, 98, 'a crédito', 's tm', 'start'));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.n - i), K.r(20 + i * 175 * u, 106, 175 * u - 1.5, 30, 'fg', 2) + K.l(20 + (i + 0.5) * 175 * u, 140, 20 + (i + 0.5) * 175 * u, 146, 'lm'));
    h += K.f(lim(v.n - 11), K.t(170, 166, '12 cuotas de 175 000 = 2 100 000', 's tg'));
    h += K.f(v.d, K.l(20 + 1800 * u, 30, 20 + 1800 * u, 140, 'lf d') + K.cota(20 + 1800 * u, 186, 20 + 2100 * u, 186, '300 000', 'tf'));
    return h + K.f(v.e, VV.chip(110, 196, 'el precio del crédito', 'ff'));
  };
  // La bicicleta: el total a crédito, con una raya cada cuota de 150 000.
  const bici = (v, K) => {
    const X = m => 20 + m * 0.18;
    let h = K.t(20, 30, 'contado', 's tm', 'start') + K.r(X(0), 38, X(1100) - X(0), 30, 'fa', 3) + K.t(X(550), 58, '1 100 000', 's');
    h += K.t(20, 108, 'crédito', 's tm', 'start') + K.r(X(0), 116, X(v.t) - X(0), 30, 'fg', 3);
    for (let m = 150; m < v.t; m += 150) h += K.l(X(m), 116, X(m), 146, 'lm');
    h += K.l(X(1100), 30, X(1100), 156, 'la d');
    return h + K.t(170, 182, `${P(v.t * 1000)} pesos`, 'b tg') + K.t(170, 200, 'cada raya: una cuota', 's tm');
  };
  // Quitar el IVA: el total es el 119 %.
  const iva = (v, K) => {
    const u = 0.3;
    let h = K.f(v.a, K.t(170, 22, 'total con IVA: 833 000', 'b ta') + K.l(20, 30, 20 + 833 * u, 30, 'lm') + K.l(20 + 833 * u, 26, 20 + 833 * u, 34, 'lm'));
    h += K.f(v.b, K.r(20, 44, 700 * u, 34, 'fa', 3) + K.r(20 + 700 * u, 44, 133 * u, 34, 'fg', 3) + K.t(20 + 350 * u, 66, '100 %', 's') + K.t(20 + 766.5 * u, 66, '19 %', 's'));
    h += K.f(v.c, VV.flecha(250, 100, 90, 100, 'la gr', { fluye: true }) + K.t(170, 92, '÷ 1.19', 'ta') + K.t(20 + 350 * u, 126, 'base: 700 000', 'b ta'));
    h += K.f(v.d, K.t(20 + 766.5 * u, 126, 'IVA: 133 000', 's tg'));
    return h + K.f(v.e, VV.flecha(90, 156, 250, 156, 'lg gr', { fluye: true }) + K.t(170, 148, '· 1.19', 'tg') + K.t(170, 184, '700 000 · 1.19 = 833 000', 's to'));
  };
  // Descuento sobre el precio actual: 160 000, 25 % y luego 10 %.
  const actual = (v, K) => {
    const u = 1.8, fila = (y, total, queda, et) => K.r(20, y, queda * u, 28, 'fa', 3) + K.r(20 + queda * u, y, (total - queda) * u, 28, 'ff d', 3) + K.t(20 + queda * u / 2, y + 19, et, 's');
    let h = K.f(v.a, K.r(20, 30, 160 * u, 28, 'fa', 3) + K.t(164, 49, '160 000', 's') + K.t(20, 22, 'precio', 's tm', 'start'));
    h += K.f(v.b, fila(80, 160, 120, '120 000') + K.t(20, 72, 'menos 25 %: 40 000', 's tf', 'start'));
    h += K.f(v.c, K.l(20 + 120 * u, 66, 20 + 120 * u, 166, 'la d') + K.t(20, 122, '10 % de 120 000, no de 160 000', 's ta', 'start'));
    h += K.f(v.d, fila(130, 120, 108, '108 000'));
    return h + K.f(v.e, K.t(170, 190, 'rebaja total: 52 000, un 32.5 %', 'b to'));
  };
  // La cuota mes a mes: deuda de 1 500 000 al 2 % con abono fijo de 500 000.
  const cuota = (v, K) => {
    const u = 0.16, D = [1500, 1000, 500], I = [30, 20, 10];
    let h = K.t(20, 22, 'deuda', 's tm', 'start') + K.t(230, 22, 'cuota', 's tm', 'start');
    for (let m = 0; m < 3; m++) {
      const y = 34 + m * 50;
      h += K.f(m ? lim(v.k - m) : 1, K.r(20, y, D[m] * u, 24, 'fa', 3) + K.t(20 + D[m] * u / 2, y + 17, P(D[m] * 1000), 's') + K.t(20, y + 38, `mes ${m + 1}`, 's tm', 'start'));
      h += K.f(lim(v.k - m), K.r(230, y, I[m] * 1.2, 24, 'ff', 2) + K.r(230 + I[m] * 1.2, y, 50, 24, 'fg', 2) + K.t(320, y + 38, `${I[m]} 000 + 500 000`, 's', 'end'));
    }
    h += K.f(v.d, VV.flecha(250, 64, 200, 84, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(170, 196, 'la cuota baja porque la deuda baja', 's to'));
  };
  // La cuota del mes 2: abono fijo de 200 000 abajo e interés encima.
  const cuota2 = (v, K) => {
    let h = K.l(20, 190, 320, 190, 'lm') + K.t(20, 206, 'miles de pesos', 's tm', 'start');
    h += K.r(60, 150, 70, 40, 'fg', 3) + K.r(60, 150 - 24 * 3, 70, 24 * 3, 'ff', 3) + K.t(95, 70, '224', 's b') + K.t(95, 176, 'mes 1', 's tm');
    h += K.r(200, 150, 70, 40, 'fg', 3) + K.t(235, 174, 'abono', 's') + K.r(200, 150 - (v.c - 200) * 3, 70, (v.c - 200) * 3, 'ff', 3);
    return h + K.t(235, 140 - (v.c - 200) * 3, `${v.c}`, 's b') + K.t(300, 186, 'mes 2', 's tm', 'end');
  };
  // Errores: sumar descuentos (así no) contra multiplicarlos (así sí). 100 000 con 30 % y luego 10 %.
  const errPrecio = (v, K) => {
    const u = 2.8;
    let h = K.f(v.a, K.r(20, 26, 100 * u, 26, 'fc', 3) + K.t(170, 44, '100 000', 's') + K.t(20, 18, 'precio', 's tm', 'start'));
    h += K.f(v.w, K.r(20, 82, 60 * u, 26, 'ff d', 3) + K.t(20 + 30 * u, 100, '60 000', 's') + K.t(20, 74, 'así no: 30 + 10 = 40 %', 's tf', 'start'));
    h += K.f(v.r, K.r(20, 138, 70 * u, 26, 'fc', 3) + K.r(20, 138, 63 * u, 26, 'fo', 3) + K.t(20 + 31.5 * u, 156, '63 000', 's') + K.t(20, 130, 'así sí: 10 % de 70 000', 's to', 'start'));
    h += K.f(v.g, K.l(20 + 60 * u, 76, 20 + 60 * u, 170, 'lf d') + K.l(20 + 63 * u, 132, 20 + 63 * u, 170, 'lg d') + K.t(230, 190, 'diferencia: 3 000', 's tf'));
    return h + K.f(v.s, VV.chip(260, 112, '1.1 · 0.9 = 0.99', 'ff'));
  };
  // Sube 20 % y baja 20 %: la raya gris es el precio de antes.
  const subeBaja = (v, K) => {
    const X = m => 20 + (m - 250) * 1.6;
    let h = K.r(X(250), 50, X(v.p) - X(250), 34, 'fa', 3) + K.l(X(v.p), 40, X(v.p), 96, 'lg gr') + K.l(X(350), 30, X(350), 120, 'lm d') + K.t(X(350), 136, 'antes: 350 000', 's tm');
    for (let m = 250; m <= 430; m += 20) h += K.l(X(m), 88, X(m), 94, 'lm');
    return h + K.t(18, 44, 'cortada en 250 000', 's tm', 'start') + K.t(170, 170, `final: ${P(v.p * 1000)}`, 'b ta');
  };

  xpDetalla('icf-ma-finanzas-2', {
    antes: [
      ['Desde cero: el porcentaje de un precio',
        mira('En la tienda de doña Rosa todo se mide en porcentajes. Primero lo básico: sacar el **porcentaje** de un precio.', piezas(64000, ['paga', '64 000 − 9 600 = 54 400', 'con 15 % menos']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Unos audífonos cuestan 64 000 pesos: ese precio es el 100 %.', {}],
          ['El 10 %: se corre el punto un lugar a la izquierda.', { a: 1 }, '$64\\,000 \\div 10 = 6\\,400$'],
          ['El 1 % sale de correr el punto otra vez.', { b: 1 }, '$6\\,400 \\div 10 = 640$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$6\\,400 \\div 2 = 3\\,200$'],
          ['El 15 % junta el 10 % y el 5 %.', { d: 1 }, '$6\\,400 + 3\\,200 = 9\\,600$'],
          ['Con un descuento del 15 % se pagan 54 400 pesos.', { e: 1 }, '$64\\,000 - 9\\,600 = 54\\,400$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Una chaqueta de **120 000** pesos tiene **15 %** de descuento. Corre la tijera hasta el precio que se paga.', {
          dib: tijera, v: { p: 120 }, alto: 192, metas: { p: 102 },
          manijas: [asaH('p', 70, 20, 2.5, 80, 120, 1)],
          lee: v => `$120\\,000 - ${N((120 - v.p) * 1000)} = ${N(v.p * 1000)}$`,
          dice: v => (v.p === 102 ? 'Eso: 18 000 de descuento, se pagan 102 000.' : v.p === 105 ? 'Restaste 15 000: el 15 % de 120 000 es más.' : v.p === 108 ? 'Eso es un descuento del 10 %; falta el 5 %.' : v.p === 120 ? 'Saca el 10 % y el 5 % de 120 000.' : ''),
          pista: 'Corre el punto para el 10 % y toma la mitad para el 5 %.' },
        '10 % = 12 000 y 5 % = 6 000: el descuento es 18 000 y se pagan 102 000.')],
      ['Desde cero: contado, crédito y cuota',
        mira('Dos maneras de pagar: **de contado**, todo hoy, o **a crédito**, en **cuotas**. Compáralas con una nevera.', credito, { a: 0, n: 0, d: 0, e: 0 }, 210, [
          ['Una nevera cuesta 1 800 000 pesos. De contado se paga todo hoy.', { a: 1 }],
          ['A crédito se paga por partes iguales, una cada mes: cada parte es una cuota.', { n: 4 }],
          ['Aquí son 12 cuotas de 175 000 pesos.', { n: 12 }, '$12 \\cdot 175\\,000 = 2\\,100\\,000$'],
          ['A crédito se paga más: la diferencia es el interés del crédito.', { d: 1 }, '$2\\,100\\,000 - 1\\,800\\,000 = 300\\,000$'],
          ['Ese extra es lo que cuesta no pagar todo de una vez.', { e: 1 }],
        ], 'Cuota: cada pago del crédito. Total a crédito = número de cuotas por su valor; lo que pasa del contado es interés.'),
        haz('Una bicicleta vale **1 100 000** pesos de contado o **8** cuotas de **150 000**. Corre la barra del crédito hasta lo que se paga en total.', {
          dib: bici, v: { t: 600 }, alto: 210, metas: { t: 1200 },
          manijas: [asaH('t', 131, 20, 0.18, 600, 1600, 50)],
          lee: v => `$${N(v.t * 1000)} \\div 150\\,000 = ${n2(v.t / 150)}\\text{ cuotas}$`,
          dice: v => (v.t === 1200 ? 'Eso: a crédito se pagan 100 000 pesos más.' : v.t === 1100 ? 'Ese es el precio de contado; el crédito suma 8 cuotas.' : v.t === 600 ? 'Multiplica el valor de la cuota por el número de cuotas.' : ''),
          pista: 'Cada raya de la barra es una cuota: cuenta hasta tener las que dice el plan.' },
        '8 · 150 000 = 1 200 000: el crédito cuesta 100 000 pesos más que el contado.')],
    ],
    luego: {
      'El IVA': [['Paso a paso: quitar el IVA de un recibo',
        mira('Paso a paso con **cada cuenta**: de un total que **ya trae IVA** se saca el precio sin IVA.', iva, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 196, [
          ['Un recibo dice: total con IVA del 19 %, 833 000 pesos.', { a: 1 }],
          ['Ese total es el 119 %: el precio base más su 19 %.', { b: 1 }],
          ['Para volver a la base se divide entre 1.19.', { c: 1 }, '$833\\,000 \\div 1.19 = 700\\,000$'],
          ['El IVA es lo que sobra del total.', { d: 1 }, '$833\\,000 - 700\\,000 = 133\\,000$'],
          ['Se comprueba al revés: 700 000 por 1.19 da 833 000.', { e: 1 }, '$700\\,000 \\cdot 1.19 = 833\\,000$'],
        ], 'Total con IVA ÷ 1.19 = base; el IVA es el total menos la base. Se comprueba multiplicando.'),
        xpHaz('fichas', 'Un recibo con IVA del **19 %** suma **952 000** pesos. Pon entre qué número se **divide** el total, el precio **sin IVA** y el **IVA**.', {
          slots: fila('se divide entre', 'sin IVA', 'IVA'), fichas: ['1.19', '800 000', '152 000', '0.19', '771 120', '180 880'],
          meta: ['1.19', '800 000', '152 000'], alto: 96,
          pista: 'El total es el 119 % de la base: el 19 % se sacó de la base, no del total.' },
        '952 000 ÷ 1.19 = 800 000 pesos; el IVA es 152 000. Quitar el 19 % del total daría 771 120, que se queda corto.')]],
      'Descuento sobre descuento': [['Paso a paso: un descuento sobre el precio actual',
        mira('Cada descuento se calcula sobre el **precio actual**, el que quedó después del anterior. Con cada cuenta escrita:', actual, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 200, [
          ['Unos zapatos de 160 000 pesos tienen 25 % de descuento.', { a: 1 }],
          ['El 25 % es la cuarta parte: 40 000. Quedan 120 000.', { b: 1 }, '$160\\,000 \\cdot 0.75 = 120\\,000$'],
          ['Luego viene otro 10 %: se saca del precio actual, 120 000.', { c: 1 }],
          ['El 10 % de 120 000 son 12 000: quedan 108 000.', { d: 1 }, '$120\\,000 \\cdot 0.9 = 108\\,000$'],
          ['En total se rebajan 52 000: un 32.5 %, no un 35 %.', { e: 1 }, '$0.75 \\cdot 0.9 = 0.675$'],
        ], 'El segundo descuento se saca de lo que quedó: se multiplican las partes que quedan.'),
        xpHaz('fichas', 'Un morral bajó **20 %** y luego **30 %** sobre lo que quedaba: quedó en **28 000** pesos. Pon el precio tras la **primera** rebaja y el de **antes**.', {
          slots: fila('tras el 20 %', 'de antes'), fichas: ['40 000', '50 000', '36 400', '56 000', '33 600', '45 500'],
          meta: ['40 000', '50 000'], alto: 96,
          pista: 'Devuélvete un descuento a la vez: los 28 000 son el 70 % de lo que había tras el primero.' },
        '28 000 ÷ 0.7 = 40 000 y 40 000 ÷ 0.8 = 50 000 pesos: sumar 20 % y 30 % no sirve para devolverse.')]],
      'La cuota': [['Paso a paso: la cuota, mes a mes',
        mira('Un crédito con **abono fijo**, mes a mes: la cuota es el interés de lo que se debe **más** el abono.', cuota, { k: 0, d: 0, e: 0 }, 206, [
          ['Se deben 1 500 000 pesos al 2 % mensual, con un abono fijo de 500 000.', {}],
          ['Mes 1: el 2 % de 1 500 000 son 30 000. La cuota es 530 000.', { k: 1 }, '$30\\,000 + 500\\,000 = 530\\,000$'],
          ['Solo el abono baja la deuda: quedan 1 000 000.', { d: 1 }, '$1\\,500\\,000 - 500\\,000 = 1\\,000\\,000$'],
          ['Mes 2: el interés se saca de lo que se debe ahora, 20 000.', { k: 2 }, '$0.02 \\cdot 1\\,000\\,000 = 20\\,000$'],
          ['Mes 3: 10 000 de interés, y con ese abono la deuda se acaba.', { k: 3 }, '$10\\,000 + 500\\,000 = 510\\,000$'],
          ['Cada cuota es menor porque la deuda va bajando.', { e: 1 }],
        ], 'Cuota = interés sobre la deuda de ese mes + abono; solo el abono baja la deuda.'),
        haz('Se deben **800 000** pesos al **3 %** mensual, con abono fijo de **200 000**. Sube la cuota del **mes 2**.', {
          dib: cuota2, v: { c: 200 }, alto: 214, metas: { c: 218 },
          manijas: [asaV('c', 235, 150, 3, 200, 240, 2, 200)],
          lee: v => `$${N(v.c * 1000)} = 200\\,000 + ${N((v.c - 200) * 1000)}$`,
          dice: v => (v.c === 218 ? 'Eso: el mes 2 cobra el 3 % de 600 000.' : v.c === 224 ? 'Ese es el interés del mes 1: la deuda ya bajó.' : v.c === 200 ? 'Primero mira cuánto se debe al empezar el mes 2.' : ''),
          pista: 'Al empezar el mes 2 ya se abonó una vez: el interés se saca de esa deuda.' },
        'Mes 2: se deben 600 000; el interés es 18 000 y la cuota, 218 000 pesos.')]],
      'Más difícil: descuento e IVA juntos': [['Errores comunes con los precios',
        mira('Dos **errores comunes** con los precios. En la escena se ve la barra de quien suma los porcentajes y la de quien no.', errPrecio, { a: 0, w: 0, r: 0, g: 0, s: 0 }, 200, [
          ['Error común: sumar dos descuentos seguidos.', {}],
          ['Una camisa de 100 000 pesos tiene 30 % y luego 10 % de descuento.', { a: 1 }],
          ['Así no: 30 + 10 = 40 %, y se pagarían 60 000.', { w: 1 }],
          ['Así sí: tras el 30 % quedan 70 000, y el 10 % es de 70 000.', { r: 1 }, '$70\\,000 \\cdot 0.9 = 63\\,000$'],
          ['La diferencia se ve: el descuento real es del 37 %, no del 40 %.', { g: 1 }, '$0.7 \\cdot 0.9 = 0.63$'],
          ['Otro error: subir 10 % y bajar 10 % no devuelve el precio.', { s: 1 }, '$1.1 \\cdot 0.9 = 0.99$'],
        ], 'Los porcentajes seguidos se multiplican; cada uno se saca del precio que hay en ese momento.'),
        haz('Un artículo de **350 000** pesos sube **20 %** y después baja **20 %**. La raya punteada es el precio de antes: corre la aguja al precio final.', {
          dib: subeBaja, v: { p: 300 }, alto: 186, metas: { p: 336 },
          manijas: [asaH('p', 67, 20, 1.6, 300, 430, 2, 250)],
          lee: v => `$${N(v.p * 1000)} \\div 350\\,000 = ${n2(v.p / 350)}$`,
          dice: v => (v.p === 336 ? 'Eso: 350 000, luego 420 000 y al final 336 000.' : v.p === 350 ? 'No vuelve al precio de antes: la bajada es el 20 % de 420 000.' : v.p === 420 ? 'Ese es el precio tras la subida; falta la bajada.' : v.p === 300 ? 'Sube el 20 % y luego baja el 20 % de lo que quedó.' : ''),
          pista: 'Multiplica por 1.2 y después por 0.8.' },
        '350 000 · 1.2 = 420 000 y 420 000 · 0.8 = 336 000: queda por debajo.')]],
    },
    practica: {
      'Desde cero: el multiplicador': ['lleva-paga'],
      'Paso a paso: quitar el IVA de un recibo': ['devuelve-iva'],
      'Paso a paso: un descuento sobre el precio actual': ['tijera-doble'],
      'Paso a paso: la cuota, mes a mes': ['plan-de-cuotas'],
      'Más difícil: descuento e IVA juntos': ['cajas-gemelas'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });
}
;
//#archivo js/explora-det-icf-ma-forma.js
// Lecciones muy detalladas del mundo «icf-ma-forma» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-lineal.js
// Lecciones muy detalladas del mundo «icf-ma-lineal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-medida.js
// Lecciones muy detalladas del mundo «icf-ma-medida» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven); el último resalta.
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');
  // Rayas de una cuadrícula dentro de un rectángulo.
  const rayas = (K, x, y, a, b, u) => {
    let h = '';
    for (let i = 1; i < a; i++) h += K.l(x + i * u, y, x + i * u, y + b * u, 'ls');
    for (let j = 1; j < b; j++) h += K.l(x, y + j * u, x + a * u, y + j * u, 'ls');
    return h;
  };

  // ================================================================================================== 1 · perímetro y área
  const figuras = (v, K) => {
    let h = K.f(v.r, K.r(14, 56, 100, 64, 'fa', 2) + K.t(64, 146, 'rectángulo', 's tm'));
    h += K.f(v.c, K.r(134, 52, 68, 68, 'fg', 2) + K.t(168, 146, 'cuadrado', 's tm'));
    h += K.f(v.t, K.p([[222, 120], [326, 120], [286, 48]], 'fa') + K.t(274, 146, 'triángulo', 's tm') + K.c(286, 48, 4, 'fk'));
    h += K.f(v.b, K.l(222, 120, 326, 120, 'lg gr') + K.t(274, 166, 'base', 's tg'));
    h += K.f(v.h, K.l(286, 48, 286, 120, 'lf d') + K.pl([[286, 111], [295, 111], [295, 120]], 'lf') + K.t(286, 34, 'altura', 's tf'));
    return h + K.f(v.s, K.pl([[14, 56], [114, 56], [114, 120], [14, 120], [14, 56]], 'lf gr') + K.t(64, 34, 'borde', 's tf') + K.t(64, 93, 'superficie', 's'));
  };
  // Un rectángulo de 7 × 8 y un triángulo de base 16 y altura h, a la misma escala.
  const U1 = 9;
  const gemelas = (v, K) => {
    const y = 130, H = v.h * U1;
    let h = K.r(30, y - 8 * U1, 7 * U1, 8 * U1, 'fg', 2) + K.t(61, y + 18, '7', 's tg') + K.t(22, y - 31, '8', 's tg', 'end') + K.t(61, y - 30, '56', 'b');
    h += K.f(v.c, K.r(160, y - H, 16 * U1, H, 'fn d', 0));
    h += K.p([[160, y], [160 + 16 * U1, y], [232, y - H]], 'fa') + K.t(232, y + 18, '16', 's ta') + K.l(232, y - H, 232, y, 'lf d') + K.t(232, y - H - 7, v.et, 's tf');
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Un marco de varillas de 10 y 6 que se inclina hasta altura h.
  const marco = (v, K) => {
    const u = 18, b = 10 * u, L = 6 * u, H = v.h * u, s = Math.sqrt(Math.max(0, L * L - H * H)), x = 30, y = 150;
    let g = K.p([[x, y], [x + b, y], [x + b + s, y - H], [x + s, y - H]], 'fa');
    if (s > 1) g += K.f(v.c, K.p([[x, y], [x + s, y], [x + s, y - H]], 'fg') + K.p([[x + b, y], [x + b + s, y], [x + b + s, y - H]], 'fn d') + K.ar(x + s / 2, y + 28, x + b + s / 2, y + 28, 'lg'));
    g += K.l(x + s, y, x + s, y - H, 'lf d') + K.t(x + s + 7, y - H / 2 + 5, v.alt, 's tf', 'start');
    return g + K.t(x + b / 2, y + 18, 'base: 10', 's ta') + K.t(170, 20, v.t, 'ta') + K.t(170, 194, v.r, 'tg');
  };
  const trapecios = (v, K) => {
    let h = K.f(v.p, K.l(10, 60, 180, 60, 'lm d') + K.l(10, 120, 180, 120, 'lm d') + K.t(95, 30, 'paralelas', 's tm'));
    h += K.f(v.t, K.p([[20, 120], [170, 120], [130, 60], [50, 60]], 'fa') + K.t(95, 148, 'trapecio', 's ta'));
    h += K.f(v.b, K.l(20, 120, 170, 120, 'lg gr') + K.l(50, 60, 130, 60, 'lg gr') + K.t(95, 52, 'base', 's tg') + K.t(95, 111, 'base', 's tg'));
    h += K.f(v.m, K.t(95, 176, 'promedio de 8 y 4: 6', ''));
    h += K.f(v.r, K.p([[260, 44], [310, 94], [260, 144], [210, 94]], 'fg') + K.t(260, 166, 'rombo', 's tg'));
    return h + K.f(v.d, K.l(210, 94, 310, 94, 'lf') + K.l(260, 44, 260, 144, 'lf') + K.t(260, 190, 'dos diagonales', 's tf'));
  };
  // Trapecio de bases 15 y 9 y altura 4, con el rectángulo de base 12.
  const jardinera = (v, K) => {
    const u = 14, y = 128, H = 72, B = 15 * u, b = 9 * u, x = 170 - B / 2;
    let h = K.p([[x, y], [x + B, y], [170 + b / 2, y - H], [170 - b / 2, y - H]], 'fa') + K.t(170, y + 18, '15', 's ta') + K.t(170, y - H - 8, '9', 's ta') + K.t(x + B + 8, y - 30, '4', 's tm');
    h += K.f(v.m, K.r(170 - 6 * u, y - H, 12 * u, H, 'fg', 0) + K.t(170, y - H / 2 + 5, 'base 12', 'b'));
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Rombo de diagonales 10 y d dentro de su caja.
  const cometa = (v, K) => {
    const u = 11, cx = 90, cy = 96, a = 5 * u, b = v.d * u / 2;
    let h = K.f(v.c, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fn d', 0));
    h += K.f(v.q, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => K.p([[cx + i * a, cy], [cx + i * a, cy + j * b], [cx, cy + j * b]], 'fg')).join(''));
    h += K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa') + K.l(cx - a, cy, cx + a, cy, 'lg') + K.t(cx, cy + 66, 'diagonal: 10', 's tg');
    h += K.f(v.e, K.l(cx, cy - b, cx, cy + b, 'lf') + K.t(cx, 24, v.et, 's tf'));
    return h + columna(K, 256, 54, ['área pedida: 45', 'caja: 2 · 45 = 90', '90 ÷ 10 = 9', 'diagonal: 9'], v.n, 32);
  };
  // Un triángulo con la base parada de 8 y el vértice libre a h de la base, a altura y.
  const parada = (v, K) => {
    const u = 18, x = 50, y0 = 170, vx = x + v.h * u, vy = y0 - v.y * u;
    let g = K.p([[x, y0], [x, y0 - 8 * u], [vx, vy]], 'fa') + K.l(x, y0, x, y0 - 8 * u, 'lg gr') + K.t(x - 8, y0 - 4 * u + 5, '8', 'b tg', 'end');
    g += K.f(v.d, K.l(x, vy, vx, vy, 'lf d') + K.t((x + vx) / 2, vy - 7, ent(v.h), 's tf')) + K.c(vx, vy, 4.5, 'fF');
    return g + columna(K, 260, 54, ['área pedida: 20', '2 · 20 = 40', '40 ÷ 8 = 5', 'altura: 5'], v.n, 32);
  };
  const corral = (v, K) => {
    const u = 13, x = 22, y = 34, w = 12 * u, a = 9 * u;
    let h = K.r(x, y, w, a, 'fa', 2) + K.t(x + w / 2, y - 9, '12 m', 's tm') + K.t(x + w / 2, y + a / 2 + 5, 'corral', '');
    h += K.t(x + w + 8, y + a / 2 + 5, '9 m', 's tm', 'start');
    h += K.f(v.v, K.pl([[x + 5 * u, y + a], [x, y + a], [x, y], [x + w, y], [x + w, y + a], [x + 7 * u, y + a]], 'lg gr'));
    h += K.f(v.p, K.l(x + 5 * u, y + a, x + 7 * u, y + a, 'lf d') + K.t(x + 6 * u, y + a + 19, 'puerta: 2 m', 's tf'));
    return h + columna(K, 274, 50, ['borde: 42', '42 − 2 = 40', '2 · 40 = 80', '80 · 3 = 240'], v.n, 32);
  };

  xpDetalla('icf-ma-medida-1', {
    antes: [
      ['Desde cero: figuras y sus partes',
        mira('Empecemos desde cero. Antes de medir, conozcamos las **figuras** y los **nombres** de sus partes.',
          figuras, { r: 0, c: 0, t: 0, b: 0, h: 0, s: 0 }, 186, [
            ['Un rectángulo tiene cuatro lados y cuatro esquinas rectas, como una hoja.', { r: 1 }],
            ['Un cuadrado es un rectángulo especial: sus cuatro lados miden lo mismo.', { c: 1 }],
            ['Un triángulo tiene tres lados y tres puntas, que se llaman vértices.', { t: 1 }],
            ['La base es el lado sobre el que se apoya la figura.', { b: 1 }],
            ['La altura va de la base a la punta de arriba, derecha, formando esquina recta.', { h: 1 }],
            ['El borde es la orilla; la superficie es todo lo que queda adentro.', { s: 1 }],
          ], 'Base y altura se miden en ángulo recto entre sí; borde es la orilla y superficie, lo de adentro.'),
        xpHaz('hoja', 'Un triángulo de cartón está parado sobre una mesa y piden su **altura**. Toca qué hay que medir.',
          { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El lado inclinado de la izquierda.'], ['Desde la mesa, en línea derecha, hasta la punta de arriba.'], ['Toda la orilla del cartón.']], pista: 'La altura no va torcida: piensa en cómo medirías cuánto sube desde la mesa.' },
          'La altura va derecha desde la base hasta la punta.')],
    ],
    previo: {
      'El promedio de las bases': [['Antes: trapecio y rombo',
        mira('Faltan dos figuras con nombre propio: el **trapecio** y el **rombo**. Y dos palabras: **paralelas** y **diagonal**.',
          trapecios, { p: 0, t: 0, b: 0, m: 0, r: 0, d: 0 }, 200, [
            ['Dos líneas paralelas van siempre a la misma distancia, como los rieles.', { p: 1 }],
            ['Un trapecio tiene cuatro lados, y dos de ellos son paralelos.', { t: 1 }],
            ['Esos dos lados paralelos son sus bases: casi siempre una es más larga.', { b: 1 }],
            ['El promedio de dos números está a mitad de camino: se suman y se parten en 2.', { m: 1 }, '$(8 + 4) \\div 2 = 6$'],
            ['Un rombo tiene los cuatro lados iguales, como una cometa pareja.', { r: 1 }],
            ['Sus diagonales son las dos líneas que van de punta a punta y se cruzan.', { d: 1 }],
          ], 'Trapecio: dos bases paralelas. Rombo: cuatro lados iguales y dos diagonales.'),
        casillas('Halla el **promedio** de cada pareja.',
          [[T('promedio de 18 y 4'), '11'], [T('promedio de 9 y 21'), '15']], ['11', '15', '22', '30', '7', '6'],
          'Suma los dos números y parte el resultado en dos.', '(18 + 4) ÷ 2 = 11 y (9 + 21) ÷ 2 = 15.')],
      ],
    },
    luego: {
      'Medio rectángulo': [['Paso a paso: igualar dos áreas',
        mira('Una ventana de **7 por 8** y un banderín en triángulo de base **16** deben cubrir lo **mismo**. ¿Qué altura lleva?',
          gemelas, { h: 2, c: 0, t: 'ventana y banderín', et: 'h = ?', r: '' }, 188, [
            ['La ventana mide 7 de base y 8 de alto: su área es 56.', {}, '$7 \\cdot 8 = 56$'],
            ['El banderín tiene base 16, y no sabemos su altura. Debe cubrir 56.', { r: 'meta: área 56' }],
            ['El triángulo es la mitad de su caja. La caja debe valer el doble: 112.', { c: 1, r: 'caja: 2 · 56 = 112' }, '$2 \\cdot 56 = 112$'],
            ['La caja mide base por altura: 112 repartido en una base de 16 da 7.', { h: 7, et: 'h = 7', r: '112 ÷ 16 = 7' }, '$112 \\div 16 = 7$'],
            ['Comprueba: 16 por 7 son 112, y la mitad es 56. Cubren lo mismo.', { r: '16 · 7 ÷ 2 = 56' }, '$\\tfrac{16 \\cdot 7}{2} = 56$'],
          ], 'Para igualar áreas: halla la que conoces, duplícala y reparte entre la base del triángulo.'),
        xpHaz('dibujo', 'Un rectángulo mide **6 por 5**. Mueve la altura del triángulo de base **20** hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.r(30, 74, 54, 45, 'fg', 2) + K.t(57, 137, '6', 's tg') + K.t(22, 101, '5', 's tg', 'end') + K.p([[130, 119], [310, 119], [220, 119 - v.h * 9]], 'fa') + K.t(220, 137, '20', 's ta') + K.l(220, 119 - v.h * 9, 220, 119, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 1 }, metas: { h: 3 }, alto: 210, manijas: [{ k: 'h', min: 1, max: 8, paso: 1, et: 'altura' }], pista: 'Halla el área del rectángulo; la caja del triángulo debe valer el doble.' },
          '6 · 5 = 30 y 20 · 3 ÷ 2 = 30.')],
      ['Paso a paso: un marco que se acuesta',
        mira('Un marco hecho con dos varillas de **10** y dos de **6** se empuja de lado. ¿Qué pasa con su **área**?',
          marco, { h: 6, c: 0, alt: '6', t: 'marco derecho', r: 'área: 10 · 6 = 60' }, 204, [
            ['Derecho es un rectángulo: 10 de base por 6 de alto, área 60.', {}, '$10 \\cdot 6 = 60$'],
            ['Al empujarlo se aplasta. Las varillas miden igual, pero sube menos.', { h: 5, alt: '5', t: 'inclinado', r: 'las varillas no cambian' }],
            ['Se llama paralelogramo: sus lados de enfrente nunca se cruzan, aunque se alarguen.', { t: 'paralelogramo' }],
            ['Corta el triángulo de un lado y pégalo al otro: sale un rectángulo.', { c: 1, r: 'rectángulo de 10 por 5' }],
            ['Por eso el área es base por altura: 10 por 5 son 50. No uses el 6.', { r: 'área: 10 · 5 = 50' }, '$10 \\cdot 5 = 50$'],
            ['Para un área de 20, la altura debe ser 20 entre 10: apenas 2.', { h: 2, c: 0, alt: '2', r: '20 ÷ 10 = 2 de altura' }, '$20 \\div 10 = 2$'],
          ], 'En un marco inclinado el área es base por altura derecha, no por la varilla torcida.'),
        casillas('Otro marco tiene **base 9**. Completa.',
          [[T('altura para un área de 45'), '5'], [T('área con altura 2'), '18']], ['5', '18', '36', '7', '11'],
          'La base no cambia. Para la altura se divide; para el área se multiplica.', '45 ÷ 9 = 5 y 9 · 2 = 18.')],
      ],
      'El promedio de las bases': [['Paso a paso: del trapecio al rectángulo',
        mira('Una jardinera en trapecio tiene bases **15** y **9** y altura **4**. ¿Qué **rectángulo** de igual altura cubre lo mismo?',
          jardinera, { m: 0, t: 'jardinera', r: '' }, 188, [
            ['Las dos bases son las líneas paralelas: la de abajo 15 y la de arriba 9.', {}],
            ['La base del rectángulo es el promedio: primero se suman, dan 24.', { r: '15 + 9 = 24' }, '$15 + 9 = 24$'],
            ['Y la mitad de 24 es 12. Esa es la base que buscamos.', { m: 1, r: '24 ÷ 2 = 12' }, '$24 \\div 2 = 12$'],
            ['Las puntas que sobran abajo llenan los huecos de arriba.', { r: 'sobra y falta lo mismo' }],
            ['El rectángulo de 12 por 4 tiene área 48, igual que la jardinera.', { r: '12 · 4 = 48' }, '$12 \\cdot 4 = 48$'],
            ['Ojo: 24 no sirve como base. Falta partirlo en dos.', {}],
          ], 'La base del rectángulo gemelo es la suma de las bases del trapecio partida en dos.'),
        xpHaz('dibujo', 'Un trapecio tiene bases **17** y **5**. Estira el rectángulo, de la misma altura, hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.p([[40, 90], [261, 90], [183, 40], [118, 40]], 'fg') + K.t(150, 108, '17', 's tg') + K.t(150, 32, '5', 's tg') + K.r(40, 114, v.w * 13, 50, 'fa', 2) + K.t(40 + v.w * 6.5, 145, ent(v.w), 'b'),
            v: { w: 3 }, metas: { w: 11 }, alto: 230, manijas: [{ k: 'w', min: 2, max: 18, paso: 1, et: 'base del rectángulo' }], pista: 'La base que buscas está a mitad de camino entre las dos bases.' },
          '(17 + 5) ÷ 2 = 11.')],
      ['Paso a paso: la diagonal que falta',
        mira('Una cometa en rombo tiene una diagonal de **10** y debe cubrir **45**. ¿Cuánto mide la **otra**?',
          cometa, { d: 6, c: 0, e: 0, q: 0, et: 'otra: ?', n: 0 }, 180, [
            ['Conocemos una diagonal, la acostada, y el área que se quiere.', { n: 1 }],
            ['El rombo cabe en una caja que mide lo mismo que sus dos diagonales.', { c: 1, e: 1 }],
            ['Ocupa justo la mitad: las cuatro esquinas pintadas suman otro tanto.', { q: 1 }],
            ['Entonces la caja vale el doble del área: 90.', { n: 2 }, '$2 \\cdot 45 = 90$'],
            ['Diez por la otra diagonal debe dar 90: la otra mide 9.', { d: 9, et: 'otra: 9', n: 3 }, '$90 \\div 10 = 9$'],
            ['Comprueba: 10 por 9 son 90 y la mitad es 45.', { n: 4 }, '$\\tfrac{10 \\cdot 9}{2} = 45$'],
          ], 'La diagonal que falta es el doble del área dividido entre la diagonal conocida.'),
        xpHaz('dibujo', 'Un rombo tiene una diagonal de **8**. Estira la otra hasta que el área sea **20**.',
          { dib: (v, K) => K.p([[130, 70], [170, 70 - v.d * 5], [210, 70], [170, 70 + v.d * 5]], 'fa') + K.l(130, 70, 210, 70, 'lg') + K.l(170, 70 - v.d * 5, 170, 70 + v.d * 5, 'lf') + K.t(238, 75, '8', 'tg') + K.t(60, 75, `otra: ${ent(v.d)}`, 'tf'),
            v: { d: 2 }, metas: { d: 5 }, alto: 200, manijas: [{ k: 'd', min: 2, max: 10, paso: 1, et: 'la otra diagonal' }], pista: 'Duplica el área para tener la caja y mira cuántas veces cabe el 8.' },
          '8 · 5 ÷ 2 = 20.')],
      ['Paso a paso: la base parada',
        mira('Un triángulo tiene la base **parada**, de **8**. ¿A cuánto de ella va el vértice para que el área sea **20**?',
          parada, { h: 2, y: 3, d: 0, n: 0 }, 186, [
            ['La base puede estar de pie. Aquí es el lado izquierdo y mide 8.', { n: 1 }],
            ['La altura es la distancia derecha de la base al vértice: ahora va acostada.', { d: 1 }],
            ['Subir o bajar el vértice no cambia esa distancia, ni el área.', { y: 6 }],
            ['Base por altura debe dar el doble del área, o sea 40.', { n: 2 }, '$2 \\cdot 20 = 40$'],
            ['40 entre 8 es 5: el vértice va a 5 cuadros de la base.', { h: 5, n: 3 }, '$40 \\div 8 = 5$'],
            ['La altura se cuenta desde la base, no desde el borde del dibujo.', { n: 4 }],
          ], 'Con la base parada, la altura se mide acostada: desde la base hasta el vértice.'),
        xpHaz('dibujo', 'La base parada mide **4**. Aleja el vértice hasta que el triángulo tenga área **18**.',
          { dib: (v, K) => K.p([[40, 40], [40, 120], [40 + v.h * 20, 80]], 'fa') + K.l(40, 40, 40, 120, 'lg gr') + K.t(30, 85, '4', 'b tg', 'end') + K.l(40, 80, 40 + v.h * 20, 80, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 2 }, metas: { h: 9 }, alto: 140, manijas: [{ k: 'h', min: 1, max: 12, paso: 1, en: v => [40 + v.h * 20, 80], de: x => (x - 40) / 20 }], pista: 'Duplica el área y repártela entre la base.' },
          '4 · 9 ÷ 2 = 18.')],
      ],
      'Más difícil: pasar unidades de área': [['Paso a paso: cercar y pagar',
        mira('Un corral de **12 m por 9 m** lleva **2 vueltas** de alambre, sin tapar una puerta de **2 m**. El metro vale **3 mil**.',
          corral, { v: 0, p: 0, n: 0 }, 180, [
            ['El alambre va por el borde, así que se trabaja con el perímetro.', {}],
            ['Los cuatro lados suman 12 + 9 + 12 + 9: son 42 metros.', { v: 1, p: 1, n: 1 }, '$12 + 9 + 12 + 9 = 42$'],
            ['En corto: 2 · (12 + 9). El paréntesis va primero, 21, y luego se duplica.', {}, '$2 \\cdot (12 + 9) = 2 \\cdot 21 = 42$'],
            ['La puerta no lleva alambre: cada vuelta usa 40 metros.', { n: 2 }, '$42 - 2 = 40$'],
            ['Son dos vueltas: 80 metros de alambre.', { n: 3 }, '$2 \\cdot 40 = 80$'],
            ['A 3 mil el metro, cuesta 240 mil pesos.', { n: 4 }, '$80 \\cdot 3 = 240$'],
          ], 'Perímetro, ajustes de la situación, número de vueltas y, de último, el precio.'),
        casillas('Un patio de **7 m por 5 m** se rodea con **4 vueltas** de cinta. Completa.',
          [[T('una vuelta en metros'), '24'], [T('cuatro vueltas'), '96']], ['24', '96', '35', '140', '12', '48'],
          'Rodear es sumar los cuatro lados. Después repite esa vuelta las veces pedidas.', '2 · (7 + 5) = 24 y 4 · 24 = 96 m.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con perímetros y áreas.',
          errores, cuatro([['área = sumar lados', 'área = base · altura'], ['triángulo: b · h', 'triángulo: b · h ÷ 2'], ['usar el lado torcido', 'usar la altura derecha'], ['lado 5 veces: área 5', 'lado 5 veces: área 25']]), 226, [
            ['Error 1: sumar los lados para el área. El área cuenta cuadros.', { f1: 1 }],
            ['Error 2: olvidar que el triángulo es solo la mitad de su caja.', { f2: 1 }],
            ['Error 3: usar un lado inclinado como altura. La altura va derecha.', { f3: 1 }],
            ['Error 4: creer que el área crece igual que los lados.', { f4: 1 }],
            ['Un cuadrado de lado 2 cubre 4; con lado 10 cubre 100: 25 veces más.', { r: '100 ÷ 4 = 25' }, '$100 \\div 4 = 25$'],
            ['Antes de calcular, pregunta: ¿se rodea o se cubre?', { r: '¿rodear o cubrir?' }],
          ], 'Distingue borde de superficie, usa la altura derecha y recuerda que al agrandar lados el área crece al cuadrado.'),
        casillas('Un cuadrado de lado **5** se agranda a lado **20**. Completa.',
          [[T('área de antes'), '25'], [T('área nueva'), '400'], [T('veces que creció'), '16']], ['25', '400', '16', '4', '100', '20'],
          'Halla las dos áreas, cada lado por sí mismo, y divide la nueva entre la de antes.', '25, 400 y 400 ÷ 25 = 16.')],
      ],
    },
    practica: {
      'Paso a paso: igualar dos áreas': ['misma-area'],
      'Paso a paso: un marco que se acuesta': ['inclina-marco'],
      'Paso a paso: del trapecio al rectángulo': ['trapecio-gemelo'],
      'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
      'Paso a paso: la base parada': ['vertice-lejos'],
      'Paso a paso: cercar y pagar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Rodear suma lados y cubrir cuenta cuadros; triángulo y rombo son medias cajas y el trapecio usa el promedio.',
  });

  // ======================================================================================= 2 · figuras compuestas y círculos
  const letras = (v, K) => {
    let h = K.r(30, 34, 108, 108, 'fa', 2) + K.t(84, 162, 'lado: l', 's ta') + K.f(v.s, K.t(84, 94, 'l = 6', 'B'));
    h += K.f(v.b, K.pl([[30, 34], [138, 34], [138, 142], [30, 142], [30, 34]], 'lg gr'));
    return h + columna(K, 250, 44, ['borde: 4 · l', '4 · 6 = 24', '4l es 4 · l', 'l² = 6 · 6 = 36', '≈ «es casi»'], v.n, 30);
  };
  const enPi = (v, K) => {
    const fila = (y, n, resta, tono) => { let h = ''; for (let i = 0; i < n; i++) h += caja(K, 20 + i * 38, y, 34, 30, 'π', i >= n - resta ? 'fn d' : tono, 'b'); return h; };
    let h = K.t(170, 20, v.t, 'ta') + K.f(v.a, fila(34, 6, 0, 'fa') + K.t(300, 55, '6π', 'b ta'));
    h += K.f(v.s, fila(76, 5, 0, 'fa') + K.t(300, 97, '5π', 'b ta') + fila(112, 2, 0, 'fg') + K.t(300, 133, '+ 2π', 'b tg'));
    return h + K.t(170, 170, v.r, 'b') + K.t(170, 196, v.u, 's tm');
  };
  const partes = (v, K) => {
    const c = [90, 96];
    let h = K.c(c[0], c[1], 66, 'fc') + K.f(v.d, K.c(c[0], c[1], 66, 'fa'));
    h += K.f(v.a, K.arc(c[0], c[1], 66, 0, 90, 'lg gr') + K.t(150, 32, 'arco', 's tg'));
    h += K.f(v.s, K.sec(c[0], c[1], 66, 0, 90, 'fg') + K.t(114, 80, 'sector', 's'));
    h += K.f(v.h, K.c(c[0], c[1], 32, 'fop') + K.c(c[0], c[1], 32, 'fn'));
    return h + K.c(c[0], c[1], 3, 'fk') + columna(K, 256, 50, ['disco: relleno', 'arco: borde', 'sector: tajada', 'vuelta: 360°', 'anillo: argolla'], v.n, 30);
  };
  const plaza = (v, K) => {
    const R = v.r * 7;
    return K.c(96, 100, R, 'fa') + K.l(96, 100, 96 + R, 100, 'lg gr') + K.c(96, 100, 3, 'fk') + K.t(96, 192, v.et, 'tg') +
      columna(K, 258, 52, ['área: 121π', 'r² = 121', '10 · 10 = 100', '11 · 11 = 121'], v.n, 32);
  };
  const arcos = (v, K) => K.c(96, 100, 72, 'fc') + K.sec(96, 100, 72, 0, v.a, 'fa') + K.arc(96, 100, 72, 0, v.a, 'lg gr') + K.l(96, 100, 168, 100, 'lm') + K.t(130, 118, 'r = 9', 's tm') + K.c(96, 100, 3, 'fk') +
    columna(K, 262, 46, ['borde: 18π', 'arco: 3π', '3 ÷ 18: un sexto', '360 ÷ 6 = 60', 'ángulo: 60°'], v.n, 30);
  const argolla = (v, K) => {
    const R = 7 * 11, r = v.r * 11;
    return K.c(96, 100, R, 'fa') + K.c(96, 100, r, 'fop') + K.c(96, 100, r, 'fn') + K.l(96, 100, 96, 100 - R, 'lg') + K.t(101, 36, '7', 's tg', 'start') + K.f(v.r, K.l(96, 100, 96 + r, 100, 'lf') + K.t(96 + r / 2, 116, v.et, 's tf')) +
      columna(K, 262, 46, ['disco: 49π', 'anillo: 24π', 'hueco: 25π', 'r² = 25', 'r = 5'], v.n, 30) + K.f(v.mal, K.t(262, 190, 'restar radios: no', 's tf'));
  };
  // Jardín de 12 × 6 con medio círculo en el extremo derecho.
  const jardin = (v, K) => {
    let h = K.sec(232, 88, 48, -90, 90, 'fg') + K.r(40, 40, 192, 96, 'fa', 0) + K.t(136, 32, '12', 's tm') + K.t(30, 93, '6', 's tm', 'end') + K.t(136, 154, '12', 's tm');
    h += K.f(v.s, K.pl([[232, 40], [40, 40], [40, 136], [232, 136]], 'lg gr'));
    h += K.f(v.n, K.l(232, 40, 232, 136, 'lf d') + K.t(224, 93, 'adentro', 's tf', 'end'));
    h += K.f(v.c, K.arc(232, 88, 48, -90, 90, 'lo gr') + K.t(305, 93, '3π', 'b to'));
    return h + K.t(170, 188, v.t, 'ta');
  };
  const tabla = (v, K) => {
    const u = 15, x = 20, y = 30, L = v.l * u, cx = x + 11 * u / 2, cy = y + 9 * u / 2;
    let h = K.r(x, y, 11 * u, 9 * u, 'fa', 2) + rayas(K, x, y, 11, 9, u) + K.t(cx, y - 8, '11', 's tm') + K.t(x + 11 * u + 8, cy + 5, '9', 's tm', 'start');
    h += K.f(v.q, K.r(cx - L / 2, cy - L / 2, L, L, 'ff', 2) + K.t(cx, cy + 5, v.et, 'b'));
    return h + columna(K, 270, 52, ['11 · 9 = 99', 'quedan 50', '99 − 50 = 49', 'lado: 7'], v.n, 32);
  };
  const patio = (v, K) => {
    let h = K.f(v.b, K.sec(160, 96, 56, -90, 90, 'fg')) + K.r(20, 40, 140, 112, 'fn', 0) + K.f(v.a, K.r(20, 40, 140, 112, 'fa', 0) + K.t(90, 101, '80', 'b'));
    h += K.t(90, 32, '10 m', 's tm') + K.t(90, 172, 'rectángulo', 's tm') + K.l(160, 40, 160, 152, 'lm d') + K.t(150, 76, '8', 's tm', 'end');
    h += K.f(v.c, K.l(160, 96, 216, 96, 'lf') + K.t(180, 89, '4', 's tf') + K.t(180, 124, '8π', 'b'));
    return h + columna(K, 280, 46, ['10 · 8 = 80', 'radio: 4', 'círculo: 16π', 'mitad: 8π', '80 + 8π'], v.n, 30);
  };

  xpDetalla('icf-ma-medida-2', {
    antes: [
      ['Desde cero: letras que guardan números',
        mira('Empecemos desde cero. En una **fórmula**, una **letra** guarda el puesto de un número.',
          letras, { s: 0, b: 0, n: 0 }, 180, [
            ['Llamemos l al lado de un cuadrado. La letra espera un número.', {}],
            ['Si el lado mide 6, escribimos l = 6 y usamos ese 6.', { s: 1 }],
            ['El borde son cuatro lados: 4 · l, que aquí es 24.', { b: 1, n: 2 }, '$4 \\cdot 6 = 24$'],
            ['Sin punto es lo mismo: 4l quiere decir 4 por l.', { n: 3 }],
            ['El 2 pequeño de l² se lee «al cuadrado»: l por l, o sea 36.', { n: 4 }, '$6^2 = 36$'],
            ['El signo ≈ se lee «es casi»: une un número con un valor cercano, como π ≈ 3.14.', { n: 5 }],
          ], 'Una fórmula es una receta: cambia cada letra por su número y haz la cuenta.'),
        casillas('Ahora la letra es **a = 7**. Completa.',
          [['$4a$', '28'], ['$a^2$', '49'], ['$2a$', '14']], ['28', '49', '14', '11', '47', '9'],
          'Cambia la letra por 7. Un número pegado a la letra multiplica; el 2 de arriba repite la letra.', '4 · 7 = 28, 7 · 7 = 49 y 2 · 7 = 14.')],
    ],
    previo: {
      'El círculo': [['Antes: contar en pi',
        mira('El número **π** es casi **3.14**. Muchas respuestas se dejan escritas con él, contando **cuántos π** hay.',
          enPi, { a: 0, s: 0, t: 'π es un número', r: '', u: '' }, 208, [
            ['π se lee «pi». No es una letra cualquiera: siempre vale casi 3.14.', {}],
            ['6π se lee «seis pi» y quiere decir 6 veces π.', { a: 1, r: '6π = 6 · π' }, '$6\\pi = 6 \\cdot \\pi$'],
            ['Para sumar se cuentan las π: cinco más dos son siete.', { s: 1, r: '5π + 2π = 7π' }, '$5\\pi + 2\\pi = 7\\pi$'],
            ['Para restar es igual: 20π menos 8π son 12π.', { r: '20π − 8π = 12π' }, '$20\\pi - 8\\pi = 12\\pi$'],
            ['Si piden un número, se cambia π por 3.14.', { r: '6π ≈ 18.84' }, '$6 \\cdot 3.14 = 18.84$'],
            ['Un número sin π no se junta con uno que tiene π: 10 + 3π se deja así.', { r: '10 + 3π queda así', u: 'son de distinta clase' }],
          ], 'Con π se cuenta como con cualquier objeto: se juntan solo las partes que lo llevan.'),
        casillas('Completa.',
          [['$9\\pi - 4\\pi$', '5π'], ['$3\\pi + 8\\pi$', '11π'], [T('10π, con π ≈ 3.14'), '31.4']], ['5π', '11π', '31.4', '13π', '5', '314'],
          'Suma o resta los números que acompañan a π. En la última, multiplica por 3.14.', '9 − 4 = 5, 3 + 8 = 11 y 10 · 3.14 = 31.4.')],
      ],
      'Partes y anillos': [['Antes: arco, sector y anillo',
        mira('Un círculo se puede partir. Cada parte tiene **nombre**: arco, sector y anillo.',
          partes, { d: 0, a: 0, s: 0, h: 0, n: 0 }, 190, [
            ['El disco es el círculo con todo lo de adentro: su superficie.', { d: 1, n: 1 }],
            ['Un arco es un pedazo del borde, una curva.', { a: 1, n: 2 }],
            ['Un sector es la tajada que va desde el centro hasta ese arco.', { s: 1, n: 3 }],
            ['El ángulo del centro dice cuánto se abre. La vuelta completa mide 360°.', { n: 4 }],
            ['Un anillo es un disco al que le quitaron otro más pequeño, del mismo centro.', { a: 0, s: 0, h: 1, n: 5 }],
          ], 'Arco es borde, sector es tajada y anillo es lo que queda entre dos círculos.'),
        casillas('Pon el nombre de cada cosa.',
          [[T('la corteza curva de una porción de pizza'), 'arco'], [T('la porción completa'), 'sector'], [T('una pista alrededor de un redondel de pasto'), 'anillo']], ['arco', 'sector', 'anillo', 'radio', 'diámetro'],
          'Piensa si es solo borde, una tajada desde el centro o una franja entre dos círculos.', 'La curva es un arco, la porción un sector y la pista un anillo.')],
      ],
    },
    luego: {
      'El círculo': [['Paso a paso: del área al radio',
        mira('Una plaza redonda ocupa **121π m²**. ¿Cuánto mide su **radio**?',
          plaza, { r: 4, n: 0, et: 'radio: ?' }, 204, [
            ['El área del círculo es π por el radio al cuadrado.', {}, '$\\text{área} = \\pi r^2$'],
            ['Aquí vale 121π. Las dos partes tienen π, así que r² debe ser 121.', { n: 2 }, '$r^2 = 121$'],
            ['Buscamos un número que por sí mismo dé 121. Con 10 falta.', { r: 10, n: 3, et: 'radio 10: 100π' }, '$10^2 = 100$'],
            ['Con 11 da justo 121: el radio es de 11 metros.', { r: 11, n: 4, et: 'radio 11: 121π' }, '$11^2 = 121$'],
            ['No partas 121 en dos: se busca la raíz, no la mitad.', {}, '$\\sqrt{121} = 11$'],
          ], 'Del área al radio: quita π y halla la raíz cuadrada de lo que queda.'),
        xpHaz('dibujo', 'Un tapete redondo ocupa **144π**. Mueve el **radio** hasta que sea el suyo.',
          { dib: (v, K) => K.c(170, 82, v.r * 5, 'fa') + K.l(170, 82, 170 + v.r * 5, 82, 'lg gr') + K.c(170, 82, 3, 'fk') + K.t(50, 30, `radio: ${ent(v.r)}`, 'ta'),
            v: { r: 3 }, metas: { r: 12 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 15, paso: 1, et: 'radio' }], pista: 'El radio por sí mismo debe dar el número que acompaña a π.' },
          '12 · 12 = 144: el radio es 12.')],
      ],
      'Partes y anillos': [['Paso a paso: del arco al ángulo',
        mira('En un círculo de **radio 9** se quiere un arco que mida **3π**. ¿Cuántos **grados** hay que abrir?',
          arcos, { a: 0, n: 0 }, 190, [
            ['El borde completo mide 2 por π por el radio: 18π.', { n: 1 }, '$2\\pi \\cdot 9 = 18\\pi$'],
            ['El arco pedido es 3π, un pedazo de ese borde.', { n: 2 }],
            ['3 de 18 partes es lo mismo que 1 de 6: la sexta parte.', { n: 3 }, '$\\tfrac{3}{18} = \\tfrac{1}{6}$'],
            ['El ángulo es esa misma parte de la vuelta, que mide 360°.', {}],
            ['360 entre 6 son 60: se abre 60 grados.', { a: 60, n: 4 }, '$360 \\div 6 = 60$'],
            ['Con ese ángulo, el arco mide justo 3π.', { n: 5 }],
          ], 'Arco entre borde dice qué parte es; esa misma parte de 360° es el ángulo.'),
        xpHaz('dibujo', 'En un círculo de **radio 10**, abre el ángulo hasta que el arco mida **5π**.',
          { dib: (v, K) => K.c(170, 92, 72, 'fc') + K.sec(170, 92, 72, 0, v.a, 'fa') + K.arc(170, 92, 72, 0, v.a, 'lg gr') + K.c(170, 92, 3, 'fk') + K.t(50, 30, `${ent(v.a)}°`, 'B ta') + K.t(208, 110, 'r = 10', 's tm'),
            v: { a: 20 }, metas: { a: 90 }, alto: 230, manijas: [{ k: 'a', min: 10, max: 180, paso: 10, et: 'grados' }], pista: 'Halla el borde completo y mira qué parte de él es el arco.' },
          'El borde es 20π y 5π es la cuarta parte: 360 ÷ 4 = 90°.')],
      ['Paso a paso: el hueco de un anillo',
        mira('Un anillo tiene radio de afuera **7** y debe ocupar **24π**. ¿Qué **radio** tiene el hueco?',
          argolla, { r: 0, n: 0, mal: 0, et: '?' }, 200, [
            ['El disco completo, con radio 7, ocupa π por 7 al cuadrado.', { n: 1 }, '$\\pi \\cdot 7^2 = 49\\pi$'],
            ['De ese disco solo debe quedar un anillo de 24π.', { n: 2, r: 3 }],
            ['El hueco es lo que falta: 49π menos 24π son 25π.', { n: 3, r: 5 }, '$49\\pi - 24\\pi = 25\\pi$'],
            ['El hueco es un círculo: su radio al cuadrado vale 25.', { n: 4 }, '$r^2 = 25$'],
            ['Como 5 por 5 son 25, el radio del hueco es 5.', { n: 5, et: '5' }, '$\\sqrt{25} = 5$'],
            ['No restes radios: π por (7 − 5) al cuadrado da solo 4π, y el anillo mide 24π.', { mal: 1 }, '$49\\pi - 25\\pi = 24\\pi$'],
          ], 'Área del hueco = disco completo menos anillo; después se saca la raíz.'),
        xpHaz('dibujo', 'Un disco de **radio 10** debe quedar como anillo de **64π**. Ajusta el radio del **hueco**.',
          { dib: (v, K) => K.c(170, 82, 75, 'fa') + K.c(170, 82, v.r * 7.5, 'fop') + K.c(170, 82, v.r * 7.5, 'fn') + K.l(170, 82, 170 + v.r * 7.5, 82, 'lf') + K.c(170, 82, 3, 'fk') + K.t(44, 30, `hueco: ${ent(v.r)}`, 'tf'),
            v: { r: 1 }, metas: { r: 6 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 9, paso: 1, et: 'radio del hueco' }], pista: 'Resta el anillo al disco completo: eso ocupa el hueco.' },
          '100π − 64π = 36π: el radio es 6.')],
      ],
      'Sumar piezas o quitar sobras': [['Paso a paso: el borde de una figura mixta',
        mira('Un jardín es un rectángulo de **12 por 6** con **medio círculo** en un extremo. ¿Cuánto mide su **borde**?',
          jardin, { s: 0, n: 0, c: 0, t: 'jardín' }, 200, [
            ['Borde es solo lo que se camina por fuera. Recorrámoslo.', {}],
            ['Dos lados largos y uno corto: 12 + 12 + 6 son 30.', { s: 1, t: 'rectos: 30' }, '$12 + 12 + 6 = 30$'],
            ['El otro lado corto quedó adentro: nadie camina por ahí.', { n: 1 }],
            ['La curva es medio círculo de diámetro 6. El círculo entero mide 6π.', { c: 1, t: 'círculo entero: 6π' }, '$\\pi \\cdot 6 = 6\\pi$'],
            ['La mitad es 3π: ese es el largo de la curva.', { t: 'curva: 3π' }, '$6\\pi \\div 2 = 3\\pi$'],
            ['El borde mide 30 + 3π. Son clases distintas: se deja así.', { t: 'borde: 30 + 3π' }, '$30 + 3\\pi$'],
          ], 'Recorre el borde: suma los lados rectos de afuera y la parte curva, sin la línea interna.'),
        casillas('Un tapete: rectángulo de **8** de largo y **3** de ancho, con medio círculo pegado al lado de **8**. Completa.',
          [[T('lados rectos de afuera'), '14'], [T('la curva'), '4π'], [T('borde'), '14 + 4π']], ['14', '4π', '14 + 4π', '22', '8π', '22 + 8π'],
          'El lado donde se apoya el medio círculo queda adentro. La curva es media vuelta.', '3 + 8 + 3 = 14 y 8π ÷ 2 = 4π.')],
      ['Paso a paso: el hueco cuadrado',
        mira('A una tabla de **11 por 9** se le abre un hueco **cuadrado** y deben quedar **50** cuadritos. ¿Qué **lado** tiene?',
          tabla, { q: 0, l: 3, n: 0, et: '?' }, 192, [
            ['La tabla completa tiene 11 por 9 cuadritos: 99.', { n: 1 }, '$11 \\cdot 9 = 99$'],
            ['Después del corte solo deben quedar 50.', { q: 1, n: 2 }],
            ['Lo que se quita es la diferencia: 99 menos 50, o sea 49.', { l: 5, n: 3 }, '$99 - 50 = 49$'],
            ['El hueco es un cuadrado: su área es lado por lado.', {}],
            ['Siete por siete es 49: el lado del hueco mide 7.', { l: 7, n: 4, et: '49' }, '$7 \\cdot 7 = 49$'],
            ['Comprueba: 99 menos 49 son 50.', {}, '$99 - 49 = 50$'],
          ], 'Hueco = total menos lo que queda; su lado es la raíz de esa área.'),
        xpHaz('dibujo', 'A una lámina de **12 por 10** se le abre un hueco cuadrado. Ajústalo hasta que queden **84** cuadritos.',
          { dib: (v, K) => K.r(98, 16, 144, 120, 'fa', 2) + rayas(K, 98, 16, 12, 10, 12) + K.r(170 - v.s * 6, 76 - v.s * 6, v.s * 12, v.s * 12, 'ff', 2) + K.t(52, 40, `lado: ${ent(v.s)}`, 'tf') + K.t(170, 154, '12', 's tm') + K.t(254, 80, '10', 's tm'),
            v: { s: 2 }, metas: { s: 6 }, alto: 214, manijas: [{ k: 's', min: 1, max: 9, paso: 1, et: 'lado del hueco' }], pista: 'Resta lo que debe quedar del total y busca un número que por sí mismo dé eso.' },
          '120 − 84 = 36: el lado es 6.')],
      ],
      'Más difícil: radio frente a diámetro': [['Paso a paso: rectángulo y medio círculo',
        mira('Un patio es un rectángulo de **10 por 8 m** con **medio círculo** sobre un lado de 8. ¿Cuál es su **área**?',
          patio, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['La figura se parte en dos piezas conocidas.', { b: 1 }],
            ['El rectángulo cubre 10 por 8: 80 metros cuadrados.', { a: 1, n: 1 }, '$10 \\cdot 8 = 80$'],
            ['El lado de 8 es el diámetro del medio círculo: su radio es 4.', { c: 1, n: 2 }, '$8 \\div 2 = 4$'],
            ['El círculo entero ocuparía π por 4 al cuadrado: 16π.', { n: 3 }, '$\\pi \\cdot 4^2 = 16\\pi$'],
            ['Como es medio, se parte en dos: 8π.', { n: 4 }, '$16\\pi \\div 2 = 8\\pi$'],
            ['El área total es 80 + 8π metros cuadrados.', { n: 5 }, '$80 + 8\\pi$'],
          ], 'Parte la figura, halla el radio como la mitad del diámetro y suma las dos áreas.'),
        casillas('Un rectángulo de **15 por 12** lleva medio círculo sobre el lado de **12**. Completa.',
          [[T('radio'), '6'], [T('área del medio círculo'), '18π'], [T('área total'), '180 + 18π']], ['6', '18π', '180 + 18π', '12', '36π', '180 + 36π'],
          'El lado que toca la curva es el diámetro. Calcula el círculo entero y toma la mitad.', 'Radio 6, 36π ÷ 2 = 18π y el total 180 + 18π.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con círculos y figuras compuestas.',
          errores, cuatro([['área = 2πr', 'área = πr²'], ['radio = diámetro', 'radio = diámetro ÷ 2'], ['π · (8 − 6)²', '64π − 36π'], ['medio círculo = πr²', 'la mitad de πr²']]), 226, [
            ['Error 1: usar la fórmula del borde para el área.', { f1: 1 }],
            ['Error 2: meter el diámetro donde va el radio.', { f2: 1 }],
            ['Error 3: restar los radios en un anillo. Se restan las áreas.', { f3: 1 }],
            ['Error 4: olvidar que medio círculo es solo la mitad.', { f4: 1 }],
            ['Con radios 8 y 6, restar radios da 4π; restar áreas da 28π.', { r: '64π − 36π = 28π' }, '$64\\pi - 36\\pi = 28\\pi$'],
            ['Antes de calcular, mira si dieron radio o diámetro y si piden borde o área.', { r: '¿radio?, ¿borde o área?' }],
          ], 'Borde y área tienen fórmulas distintas, y ambas usan el radio con cuidado.'),
        casillas('Un disco tiene **diámetro 18**. Completa.',
          [[T('radio'), '9'], [T('área'), '81π'], [T('borde'), '18π']], ['9', '81π', '18π', '324π', '36π', '27'],
          'Parte el diámetro en dos. El área usa el radio al cuadrado; el borde, dos radios por π.', 'Radio 9, área 81π y borde 18π.')],
      ],
    },
    practica: {
      'Paso a paso: del área al radio': ['radio-area'],
      'Paso a paso: del arco al ángulo': ['arco-justo'],
      'Paso a paso: el borde de una figura mixta': ['borde-mixto'],
      'Paso a paso: el hueco cuadrado': ['marco-hueco'],
      'Paso a paso: el hueco de un anillo': ['anillo-justo'],
      'Paso a paso: rectángulo y medio círculo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar en π, usar el radio, restar áreas y recorrer solo el borde de afuera.',
  });

  // ================================================================================================= 3 · volumen y capacidad
  const dimensiones = (v, K) => {
    let h = K.caja([110, 172], 18, 4, 3, v.c, 'fa');
    h += K.f(v.l, K.t(166, 170, 'largo', 's tg', 'start') + K.t(58, 170, 'ancho', 's tg', 'end'));
    h += K.f(clip(v.c - 1), K.t(184, 118, 'alto', 's tg', 'start'));
    h += K.f(v.t, `<ellipse class="xf fg" cx="276" cy="162" rx="30" ry="9"/>` + K.r(246, 112, 60, 50, 'fg', 0) + `<ellipse class="xf fg" cx="276" cy="112" rx="30" ry="9"/>` + K.t(276, 192, 'cilindro', 's tm'));
    return h + K.t(170, 22, v.s, 'ta') + K.t(170, 46, v.r, '');
  };
  const pilas = (v, K) => {
    const c = ent(v.c);
    return K.caja([140, 182], 14, 6, 4, c, 'fa') + K.t(260, 40, `capas: ${c}`, 'ta') + K.f(v.r, K.t(260, 80, '6 · 4 = 24', '')) + K.f(v.d, K.t(260, 120, '168 ÷ 24 = 7', 'tg')) + K.t(260, 160, `cubitos: ${24 * c}`, 'b');
  };
  const cil = (K, x, y, rx, H, tono) => `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y)}" rx="${rx}" ry="12"/>` + K.r(x - rx, y - H, 2 * rx, H, tono, 0) + `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y - H)}" rx="${rx}" ry="12"/>`;
  const tarro = (v, K) => cil(K, 90, 160, 50, v.h * 17, 'fa') + K.l(90, 160 - v.h * 17, 140, 160 - v.h * 17, 'lf') + K.t(90, 192, 'radio: 5', 's tf') + K.t(28, 165 - v.h * 8.5, v.et, 'b ta', 'end') +
    columna(K, 254, 48, ['volumen: 150π', 'base: 25π', '150 ÷ 25 = 6', 'altura: 6'], v.n, 32);
  const barquillos = (v, K) => {
    let h = K.p([[24, 40], [94, 40], [59, 160]], 'fg') + K.t(59, 184, 'cono', 's tm');
    h += K.r(124, 40, 70, 120, 'fn', 3) + K.r(124, 160 - v.n * 40, 70, v.n * 40, 'fa', 2) + K.t(159, 184, 'cilindro', 's tm') + K.t(159, 28, '15 cm', 's tm');
    for (let i = 1; i < 3; i++) h += K.l(124, 160 - i * 40, 194, 160 - i * 40, 'lm d');
    return h + columna(K, 268, 56, ['15 ÷ 3 = 5', 'un cono: 5 cm', 'dos: 10 cm'], v.k, 34) + K.f(v.m, K.t(268, 172, 'no es la mitad', 's tf'));
  };
  const piramide = (v, K) => {
    const o = [90, 176], u = 20, I = (x, y, z) => K.iso(o, u, x, y, z), alto = v.h * 16;
    const arriba = q => [q[0], q[1] - alto], c = I(2, 2, 0), P = [c[0], c[1] - alto];
    let h = K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], 'fc') + K.p([I(0, 0, 0), I(4, 0, 0), P], 'fa') + K.p([I(0, 0, 0), I(0, 4, 0), P], 'fg');
    h += K.f(v.p, K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)].map(arriba), 'fn d') + [I(0, 0, 0), I(4, 0, 0), I(0, 4, 0)].map(q => K.l(q[0], q[1], q[0], q[1] - alto, 'lm d')).join(''));
    h += K.t(142, 184, '4', 's tm', 'start') + K.t(38, 184, '4', 's tm', 'end') + K.t(174, 150 - alto / 2, v.et, 's tf', 'start');
    return h + columna(K, 270, 48, ['volumen: 32', 'caja: 3 · 32 = 96', '96 ÷ 16 = 6', 'altura: 6'], v.n, 32);
  };
  const carton = (v, K) => {
    const I = (x, y, z) => K.iso([72, 150], 15, x, y, z);
    let h = K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fc');
    h += K.f(v.a, K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fa')) + K.f(v.b, K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fg')) + K.f(v.c, K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'ff'));
    h += K.t(122, 152, '6', 's tm', 'start') + K.t(42, 164, '3', 's tm', 'end') + K.t(162, 90, '4', 's tm', 'start');
    return h + columna(K, 262, 44, ['tapa: 6 · 3 = 18', 'frente: 6 · 4 = 24', 'costado: 3 · 4 = 12', 'suma: 54', 'piel: 2 · 54 = 108'], v.n, 30);
  };
  const acuario = (v, K) => {
    let h = K.r(20, 40, 130, 120, 'fc', 3) + K.r(20, 160 - v.k * 24, 130, v.k * 24, 'fa', 2);
    for (let i = 1; i < 5; i++) h += K.l(20, 160 - i * 24, 150, 160 - i * 24, 'lm d');
    h += K.t(85, 180, '80 cm', 's tm') + K.t(158, 105, '60 cm', 's tm', 'start') + K.t(85, 26, 'fondo: 50 cm', 's tm');
    return h + columna(K, 270, 48, ['240 000 cm³', '240 000 ÷ 5', 'un quinto: 48 000', 'dos: 96 000', '96 litros'], v.n, 30);
  };

  // Cuatro sólidos con su nombre, que aparecen de a uno; p marca los que terminan en punta.
  const solidos = (v, K) => {
    const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let h = K.f(v.a, el(46, 120, 30, 9, 'fa') + K.p([[16, 120], [76, 120], [46, 50]], 'fa') + K.t(46, 152, 'cono', 's'));
    h += K.f(v.b, K.p([[96, 118], [140, 132], [128, 46]], 'fg') + K.p([[140, 132], [160, 108], [128, 46]], 'fa') + K.t(128, 152, 'pirámide', 's'));
    h += K.f(v.c, K.r(186, 62, 44, 66, 'fc', 2) + K.p([[186, 62], [204, 46], [248, 46], [230, 62]], 'fa') + K.p([[230, 62], [248, 46], [248, 112], [230, 128]], 'fg') + K.t(216, 152, 'prisma', 's'));
    h += K.f(v.d, K.c(298, 92, 30, 'fa') + el(298, 92, 30, 9, 'fn d') + K.t(298, 152, 'esfera', 's'));
    return h + K.f(v.p, K.c(46, 50, 5, 'fk') + K.c(128, 46, 5, 'fk') + K.t(170, 176, 'con punta: cono y pirámide', 's tf'));
  };

  xpDetalla('icf-ma-medida-3', {
    previo: {
      'La tercera parte': [['Antes: sólidos con punta',
        mira('Antes de llenar sólidos, sus nombres: **cono**, **pirámide**, **prisma** y **esfera**.',
          solidos, { a: 0, b: 0, c: 0, d: 0, p: 0 }, 188, [
            ['Un cono tiene base redonda y termina en punta.', { a: 1 }],
            ['Una pirámide tiene base plana y caras que se juntan arriba en punta.', { b: 1 }],
            ['Un prisma tiene dos bases iguales y paredes derechas, como una columna cuadrada.', { c: 1 }],
            ['Una esfera es redonda por todos lados y no tiene caras planas.', { d: 1 }],
            ['Terminan en punta el cono y la pirámide. El prisma y la esfera no.', { p: 1 }],
          ], 'Con punta: cono, de base redonda, y pirámide. Sin punta: prisma, de paredes derechas, y esfera.'),
        xpHaz('fichas', 'Pon el nombre de la forma de cada objeto.', { slots: [{ x: 60, y: 44, w: 100, et: 'un ladrillo' }, { x: 170, y: 44, w: 100, et: 'un balón' }, { x: 280, y: 44, w: 100, et: 'gorro de fiesta' }],
          fichas: ['cono', 'pirámide', 'esfera', 'prisma'], meta: ['prisma', 'esfera', 'cono'], alto: 96, pista: 'Fíjate en cuál termina en punta y cuál es redondo por todos lados.' },
          'Ladrillo: prisma. Balón: esfera. Gorro de fiesta: cono.')],
      ],
    },
    antes: [
      ['Desde cero: largo, ancho y alto',
        mira('Empecemos desde cero. Una hoja es **plana**, pero una caja ocupa **espacio**: tiene tres medidas.',
          dimensiones, { c: 0, l: 0, t: 0, s: 'una figura plana', r: '' }, 200, [
            ['Una superficie plana tiene dos medidas: largo y ancho. Cada lado plano de una caja se llama cara.', { l: 1 }],
            ['Una caja tiene además alto: son tres medidas en direcciones distintas.', { c: 3, s: 'una caja: tres medidas' }],
            ['Se mide en centímetros, cm, o en metros, m. Un metro son 100 cm.', { r: '1 m = 100 cm' }],
            ['El área cuenta cuadritos, en cm². Un 3 arriba, en cm³, habla de cubitos.', { r: 'cm² cuadritos, cm³ cubitos' }],
            ['El 3 pequeño en 5³ se lee «al cubo»: 5 · 5 · 5, que es 125.', { r: '5³ = 5 · 5 · 5 = 125' }, '$5^3 = 125$'],
            ['Y un tarro de tapas redondas y paredes derechas se llama cilindro.', { t: 1, r: '' }],
          ], 'Largo, ancho y alto dan el espacio; «al cubo» multiplica un número tres veces.'),
        casillas('Calcula cada cubo.',
          [['$2^3$', '8'], ['$10^3$', '1 000'], ['$1^3$', '1']], ['8', '1 000', '1', '6', '30', '3'],
          'Al cubo es multiplicar el número tres veces por sí mismo, no por 3.', '2 · 2 · 2 = 8, 10 · 10 · 10 = 1 000 y 1 · 1 · 1 = 1.')],
    ],
    luego: {
      'Por capas': [['Paso a paso: cuántas capas faltan',
        mira('Una caja tiene un fondo de **6 por 4** cubitos y debe llevar **168**. ¿Cuántas **capas** son?',
          pilas, { c: 1, r: 0, d: 0 }, 210, [
            ['La primera capa cubre el fondo.', {}],
            ['Esa capa tiene 6 por 4, o sea 24 cubitos.', { r: 1 }, '$6 \\cdot 4 = 24$'],
            ['Con dos capas hay 48 y con tres, 72. Cada capa suma 24.', { c: 3 }, '$3 \\cdot 24 = 72$'],
            ['En vez de contar de una en una, se pregunta cuántas veces cabe 24 en 168.', { d: 1 }],
            ['168 entre 24 es 7: la caja lleva siete capas.', { c: 7 }, '$168 \\div 24 = 7$'],
            ['Comprueba: 7 capas de 24 son 168.', {}, '$7 \\cdot 24 = 168$'],
          ], 'Capas = volumen pedido dividido entre los cubitos de una capa.'),
        casillas('Una caja tiene fondo de **5 por 5** cubitos y debe llevar **250**. Completa.',
          [[T('cubitos de una capa'), '25'], [T('capas'), '10']], ['25', '10', '5', '20', '275'],
          'Primero cuenta una capa. Después mira cuántas veces cabe en el total.', '5 · 5 = 25 y 250 ÷ 25 = 10.')],
      ['Paso a paso: la altura de un cilindro',
        mira('Un tarro de **radio 5** debe tener un volumen de **150π**. ¿Qué **altura** necesita?',
          tarro, { h: 2, n: 0, et: '?' }, 204, [
            ['En un cilindro, cada capa es un círculo: la base.', { n: 1 }],
            ['La base ocupa π por el radio al cuadrado: 25π.', { n: 2 }, '$\\pi \\cdot 5^2 = 25\\pi$'],
            ['El volumen es esa base repetida a lo alto: base por altura.', {}, '$\\text{base} \\cdot \\text{altura}$'],
            ['Se busca cuántas veces cabe 25 en 150: seis.', { h: 6, n: 3, et: '6' }, '$150 \\div 25 = 6$'],
            ['El tarro debe medir 6 de alto.', { n: 4 }],
            ['No uses 2π por el radio: eso mide el borde, no el área de la base.', {}],
          ], 'Altura = volumen dividido entre el área de la base redonda.'),
        xpHaz('dibujo', 'Un vaso de **radio 4** debe tener **80π** de volumen. Dale su **altura**.',
          { dib: (v, K) => cil(K, 170, 140, 52, v.h * 13, 'fa') + K.t(236, 145, 'radio 4', 's tf', 'start') + K.t(104, 145 - v.h * 6.5, ent(v.h), 'b ta', 'end'),
            v: { h: 1 }, metas: { h: 5 }, alto: 220, manijas: [{ k: 'h', min: 1, max: 9, paso: 1, et: 'altura' }], pista: 'Halla el área de la base redonda y mira cuántas veces cabe.' },
          'La base es 16π y 80 ÷ 16 = 5.')],
      ],
      'La tercera parte': [['Paso a paso: el agua de dos conos',
        mira('Un **cono** es como un barquillo: base redonda y una punta. Vaciemos **dos** conos en un cilindro de **15 cm** de alto.',
          barquillos, { n: 0, k: 0, m: 0 }, 194, [
            ['El cono y el cilindro tienen la misma base y la misma altura.', {}],
            ['Un cono lleno solo ocupa la tercera parte del cilindro.', { k: 1 }],
            ['Al vaciar uno, el agua sube un tercio de 15: llega a 5 cm.', { n: 1, k: 2 }, '$15 \\div 3 = 5$'],
            ['El segundo cono sube otros 5 cm: ya va en 10 cm.', { n: 2, k: 3 }, '$2 \\cdot 5 = 10$'],
            ['Son dos de las tres partes iguales: dos tercios.', {}, '$\\tfrac{2}{3} \\cdot 15 = 10$'],
            ['Cada cono sube un tercio, no la mitad: en la punta cabe muy poco.', { m: 1 }],
          ], 'Cada cono lleno sube el nivel un tercio de la altura del cilindro de igual base y altura.'),
        xpHaz('dibujo', 'Vacía **un** cono lleno en un cilindro de igual base y altura, **21 cm**. Marca el nivel del agua.',
          { dib: (v, K) => K.p([[70, 20], [140, 20], [105, 125]], 'fg') + K.t(105, 142, 'cono', 's tm') + K.r(200, 20, 70, 105, 'fn', 3) + K.r(200, 125 - v.n * 5, 70, v.n * 5, 'fa', 2) + K.t(235, 142, `${ent(v.n)} cm`, 's ta'),
            v: { n: 0 }, metas: { n: 7 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 21, paso: 1, et: 'nivel del agua' }], pista: 'Piensa qué parte del cilindro llena un solo cono.' },
          '21 ÷ 3 = 7 cm.')],
      ['Paso a paso: la altura de una pirámide',
        mira('Una **pirámide** de base cuadrada de lado **4** debe tener volumen **32**. ¿Qué **altura** necesita?',
          piramide, { h: 3, p: 0, n: 0, et: '?' }, 204, [
            ['Una pirámide tiene una base y caras en triángulo que se juntan arriba.', {}],
            ['Su base es un cuadrado de 4 por 4: área 16. Queremos volumen 32.', { n: 1 }, '$4 \\cdot 4 = 16$'],
            ['La caja de igual base y altura guarda tres pirámides: 96.', { p: 1, n: 2 }, '$3 \\cdot 32 = 96$'],
            ['En la caja, base por altura es 96, y la base es 16.', {}, '$16 \\cdot \\text{alto} = 96$'],
            ['96 entre 16 es 6: ese es el alto.', { h: 6, n: 3, et: '6' }, '$96 \\div 16 = 6$'],
            ['Comprueba: un tercio de 16 por 6 es 32.', { n: 4 }, '$\\tfrac{1}{3} \\cdot 16 \\cdot 6 = 32$'],
          ], 'Triplica el volumen para tener la caja y divide entre el área de la base.'),
        casillas('Una pirámide de base cuadrada de lado **5** tiene volumen **100**. Completa.',
          [[T('área de la base'), '25'], [T('volumen de la caja'), '300'], [T('altura'), '12']], ['25', '300', '12', '4', '20', '100'],
          'La caja guarda tres veces la pirámide. Después reparte entre la base.', '25, 3 · 100 = 300 y 300 ÷ 25 = 12.')],
      ],
      'Piel y litros': [['Paso a paso: las caras de una caja',
        mira('Una caja mide **6** de largo, **3** de fondo y **4** de alto. Hallemos cada **cara** y toda la **piel**.',
          carton, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['Una caja tiene seis caras, y cada cara es un rectángulo.', {}],
            ['La tapa usa el largo y el fondo: 6 por 3 son 18.', { a: 1, n: 1 }, '$6 \\cdot 3 = 18$'],
            ['El frente usa el largo y el alto: 6 por 4 son 24.', { b: 1, n: 2 }, '$6 \\cdot 4 = 24$'],
            ['El costado usa el fondo y el alto: 3 por 4 son 12.', { c: 1, n: 3 }, '$3 \\cdot 4 = 12$'],
            ['Las tres caras que se ven suman 54.', { n: 4 }, '$18 + 24 + 12 = 54$'],
            ['Cada una tiene su gemela al otro lado: la piel mide 108.', { n: 5 }, '$2 \\cdot 54 = 108$'],
          ], 'La piel de una caja es dos veces la suma de la tapa, el frente y el costado.'),
        casillas('Una caja mide **7** de largo, **2** de fondo y **3** de alto. Completa.',
          [[T('tapa'), '14'], [T('frente'), '21'], [T('costado'), '6'], [T('toda la piel'), '82']], ['14', '21', '6', '82', '41', '42'],
          'Cada cara usa dos medidas distintas. Al final recuerda que cada cara está dos veces.', '14, 21, 6 y 2 · 41 = 82.')],
      ],
      'Más difícil: pasar unidades de volumen': [['Paso a paso: un acuario a medio llenar',
        mira('Un acuario mide **80 cm** de largo, **50** de fondo y **60** de alto. Tiene agua en **dos quintas partes**.',
          acuario, { k: 0, n: 0 }, 196, [
            ['Primero el volumen total: largo por fondo por alto.', { n: 1 }, '$80 \\cdot 50 \\cdot 60 = 240\\,000$'],
            ['Un quinto es una de 5 partes iguales: se divide entre 5.', { n: 2 }],
            ['240 000 entre 5 da 48 000 centímetros cúbicos.', { k: 1, n: 3 }, '$240\\,000 \\div 5 = 48\\,000$'],
            ['Dos quintos son dos de esas partes: 96 000.', { k: 2, n: 4 }, '$2 \\cdot 48\\,000 = 96\\,000$'],
            ['Cada litro son 1 000 cm³: al dividir se quitan tres ceros.', { n: 5 }, '$96\\,000 \\div 1\\,000 = 96$'],
            ['El acuario tiene 96 litros de agua.', {}],
          ], 'Volumen total, la parte llena y de cm³ a litros dividiendo entre 1 000.'),
        casillas('Un tanque de vidrio de **40 por 20 por 30 cm** está lleno hasta la **mitad**. Completa.',
          [[T('volumen total en cm³'), '24 000'], [T('agua en cm³'), '12 000'], [T('agua en litros'), '12']], ['24 000', '12 000', '12', '120', '2 400', '48 000'],
          'Multiplica las tres medidas, toma la mitad y pasa a litros.', '24 000, la mitad 12 000 y 12 litros.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con volúmenes y capacidades.',
          errores, cuatro([['volumen = una cara', 'tres medidas'], ['cono = cilindro', 'cono = un tercio'], ['1 m³ = 100 litros', '1 m³ = 1 000 litros'], ['triple lado: triple', 'triple lado: 27 veces']]), 226, [
            ['Error 1: multiplicar solo dos medidas. Eso es un área.', { f1: 1 }],
            ['Error 2: olvidar el tercio en el cono y en la pirámide.', { f2: 1 }],
            ['Error 3: creer que un metro cúbico son 100 litros. Son 1 000.', { f3: 1 }],
            ['Error 4: creer que el volumen crece igual que los lados.', { f4: 1 }],
            ['Un cubo de lado 10 guarda 1 000; con lado 30 guarda 27 000.', { r: '27 000 ÷ 1 000 = 27' }, '$30^3 = 27\\,000$'],
            ['Antes de responder, mira la unidad pedida: m², m³ o litros.', { r: '¿m², m³ o litros?' }],
          ], 'Tres medidas, el tercio cuando hay punta y mucho cuidado con las unidades.'),
        casillas('Un cubo de lado **5** se agranda a lado **20**. Completa.',
          [[T('volumen de antes'), '125'], [T('volumen nuevo'), '8 000'], [T('veces que creció'), '64']], ['125', '8 000', '64', '4', '400', '15'],
          'Halla los dos volúmenes con las tres medidas y divide el nuevo entre el de antes.', '125, 8 000 y 8 000 ÷ 125 = 64.')],
      ],
    },
    practica: {
      'Paso a paso: cuántas capas faltan': ['capas-caja'],
      'Paso a paso: la altura de un cilindro': ['cilindro-altura'],
      'Paso a paso: el agua de dos conos': ['cono-agua'],
      'Paso a paso: la altura de una pirámide': ['piramide-altura'],
      'Paso a paso: las caras de una caja': ['caras-caja'],
      'Paso a paso: un acuario a medio llenar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Base por altura, un tercio si hay punta, la piel cara por cara y las unidades siempre revisadas.',
  });
}
;
//#archivo js/explora-det-icf-ma-numeros.js
// Lecciones muy detalladas del mundo «icf-ma-numeros» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-potencias.js
// Lecciones muy detalladas del mundo «icf-ma-potencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven).
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');

  // ============================================================================================ 1 · cuadrado y raíz cuadrada
  const patio = (v, K) => {
    let h = K.f(v.q, K.r(30, 22, 140, 140, 'fc', 2));
    for (let i = 0; i < 100; i++) h += K.f(v.g, K.r(31 + (i % 10) * 14, 23 + Math.floor(i / 10) * 14, 12, 12, 'fa', 2));
    h += K.f(v.l, K.cota(30, 172, 170, 172, 'lado: 10', 'tg'));
    h += K.f(v.a, K.t(256, 50, '10 filas de 10', 's tm') + K.t(256, 80, 'área: 100', 'b ta'));
    h += K.f(v.p, K.t(256, 116, '10 · 10 = 100', 'b tg'));
    return h + K.f(v.e, K.t(256, 148, '· se lee «por»', 's tm') + K.t(256, 168, '= se lee «da»', 's tm'));
  };
  // El cuadrado de lado 17 partido en 10 y 7.
  const partido = (v, K) => {
    let h = K.r(30, 24, 153, 153, 'fc', 2);
    h += K.f(v.c, K.l(120, 24, 120, 177, 'lg gr') + K.l(30, 114, 183, 114, 'lg gr') + K.t(75, 17, '10', 's tg') + K.t(151, 17, '7', 's tg') + K.t(17, 73, '10', 's tg') + K.t(17, 150, '7', 's tg'));
    h += K.f(v.a, K.r(32, 26, 86, 86, 'fa', 3) + K.t(75, 75, '100', 'b'));
    h += K.f(v.b, K.r(122, 26, 59, 86, 'fg', 3) + K.t(151, 75, '70', 'b') + K.r(32, 116, 86, 59, 'fg', 3) + K.t(75, 151, '70', 'b'));
    h += K.f(v.d, K.r(122, 116, 59, 59, 'ff', 3) + K.t(151, 151, '49', 'b'));
    return h + K.t(262, 50, '17 · 17', 'b ta') + K.f(v.s, K.t(262, 88, '100 + 70', '') + K.t(262, 112, '+ 70 + 49', '') + K.t(262, 150, '= 289', 'B tg'));
  };
  // Una recta de 0 a 30 donde se cuelgan resultados.
  const X30 = n => 20 + n * 10;
  const recta30 = K => {
    let h = K.l(20, 112, 320, 112, 'lm');
    for (let i = 0; i <= 30; i++) h += K.l(X30(i), i % 5 ? 109 : 105, X30(i), i % 5 ? 115 : 119, 'lm') + (i % 5 ? '' : K.t(X30(i), 136, i, 's tm'));
    return h;
  };
  const colgar = (v, K) => {
    const bandera = (n, y, s, f, linea, letra) => K.f(f, K.l(X30(n), y + 6, X30(n), 112, `${linea} d`) + K.t(X30(n), y, s, `s ${letra}`) + K.c(X30(n), 112, 5, 'fA'));
    return recta30(K) + bandera(25, 38, '5² = 25', v.a, 'la', 'ta') + bandera(2, 78, '√4 = 2', v.b, 'lg', 'tg') +
      bandera(17, 58, '√289 = 17', v.c, 'lf', 'tf') + K.f(v.d, K.t(170, 164, 'de izquierda a derecha: 2, 17, 25', 's tm'));
  };
  const signosPor = tablero([['iguales', '3 · 2 = 6', 'fo'], ['distintos', '3 · (−2) = −6', 'ff'], ['distintos', '(−3) · 2 = −6', 'ff'], ['iguales', '(−3) · (−2) = 6', 'fo']]);
  // (−2) repetido n veces; par = las parejas; out = el menos de afuera.
  const factores = (v, K) => {
    const n = Math.max(1, ent(v.n)), out = v.out > 0.5, x0 = 170 - (n * 70 - 12) / 2, dentro = (-2) ** n;
    let h = K.t(170, 28, `${out ? '−' : ''}(−2)${SUP(n)}`, 'B ta');
    for (let i = 0; i < n; i++) h += K.r(x0 + i * 70, 46, 58, 36, i < 2 * Math.floor(n / 2) && v.par > 0.5 ? 'fo' : 'fa', 8) + K.t(x0 + i * 70 + 29, 70, '−2', 'b');
    h += K.f(v.par * (n >= 2 ? 1 : 0), K.l(x0 + 29, 90, x0 + 99, 90, 'lo gr') + K.t(x0 + 64, 108, 'pareja: da +', 's to'));
    h += K.t(170, 134, `adentro: ${M(dentro)}`, '');
    return h + K.f(v.res, K.t(170, 162, `con el menos de afuera: ${M(-dentro)}`, 'tg'));
  };
  // Una regla entre dos enteros, partida en décimas; x = dónde va la bandera.
  const decimas = lo => (v, K) => {
    const X = t => 30 + (t - lo) * 280;
    let h = K.t(170, 20, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), 90, X(lo + i / 10), 102, 'lm') + K.t(X(lo + i / 10), 120, i && i < 10 ? `${lo}.${i}` : lo + i / 10, 's tm');
    h += K.l(X(v.x), 52, X(v.x), 96, 'la') + K.p([[X(v.x), 52], [X(v.x) + 18, 59], [X(v.x), 66]], 'fA');
    return h + K.t(170, 150, v.r, 'tg') + K.t(170, 174, v.s, 's tm');
  };
  // Copias de la terraza de 4 m: k = cuántas se ven.
  const terraza = (v, K) => {
    let h = '';
    for (let i = 0; i < 25; i++) h += K.f(clip(v.k - i), K.r(24 + (i % 5) * 28, 24 + Math.floor(i / 5) * 28, 26, 26, i ? 'fa' : 'fg', 3));
    h += K.f(v.u, K.cota(24, 172, 50, 172, '', 'tg') + K.t(24, 192, '4 m', 's tg', 'start'));
    return h + K.t(250, 40, v.a, '') + K.t(250, 74, v.b, '') + K.t(250, 112, v.c, 'tg') + K.t(250, 150, v.d, 'b ta');
  };
  const cancha = (v, K) => {
    let h = K.r(30, 30, 126, 126, 'fa', 3) + K.t(93, 98, '576 m²', 'b');
    h += K.f(v.l, K.t(93, 22, '24 m', 's tg') + K.t(93, 174, '24 m', 's tg'));
    h += K.f(v.b, K.pl([[30, 30], [156, 30], [156, 156], [30, 156], [30, 30]], 'lg gr'));
    return h + columna(K, 254, 52, ['√576 = 24', '4 · 24 = 96 m', '96 · 5 = 480', '480 mil pesos'], v.n, 32);
  };

  xpDetalla('icf-ma-potencias-1', {
    antes: [
      ['Desde cero: los signos y el cuadrado',
        mira('Empecemos desde cero. Un **cuadrado** tiene cuatro lados iguales y esquinas rectas. Contemos las **baldosas** que lo llenan.',
          patio, { q: 0, g: 0, l: 0, a: 0, p: 0, e: 0 }, 200, [
            ['Esto es un cuadrado: cuatro lados iguales y las esquinas rectas.', { q: 1 }],
            ['Lo llenamos de baldosas iguales. Hay tantas filas como columnas.', { g: 1 }],
            ['El lado es lo que mide una orilla. Aquí caben 10 baldosas en cada orilla.', { l: 1 }],
            ['El área es cuántas baldosas lo cubren: 10 filas de 10 son 100.', { a: 1 }],
            ['En vez de sumar 10 diez veces, se multiplica: 10 · 10 = 100.', { p: 1 }, '$10 \\cdot 10 = 100$'],
            ['El punto se lee «por» y el signo igual se lee «da»: a los dos lados hay lo mismo.', { e: 1 }],
          ], 'El lado mide una orilla; el área cuenta las baldosas: en un cuadrado es lado · lado.'),
        casillas('Calcula cada cuenta.', [['$7 + 7 + 7$', '21'], ['$4 \\cdot 7$', '28'], [T('baldosas con lado 30'), '900']], ['21', '28', '900', '11', '60', '120'],
          'Repetir una suma es multiplicar. En un cuadrado se multiplica el lado por sí mismo.', '7 + 7 + 7 = 21, 4 · 7 = 28 y 30 · 30 = 900.')],
    ],
    previo: {
      'La raíz es el lado': [['Paso a paso: cuadrados grandes',
        mira('¿Cuánto es **17 · 17**? Se puede calcular partiendo el cuadrado en pedazos fáciles.',
          partido, { c: 0, a: 0, b: 0, d: 0, s: 0 }, 190, [
            ['Es un cuadrado de lado 17. De memoria es difícil, así que lo partimos.', {}],
            ['Cada lado se parte en 10 y 7. El cuadrado queda en cuatro pedazos.', { c: 1 }, '$17 = 10 + 7$'],
            ['El pedazo grande mide 10 por 10: tiene 100 cuadritos.', { a: 1 }, '$10 \\cdot 10 = 100$'],
            ['Los dos pedazos alargados miden 10 por 7: 70 cada uno.', { b: 1 }, '$10 \\cdot 7 = 70$'],
            ['El pedazo pequeño mide 7 por 7: son 49.', { d: 1 }, '$7 \\cdot 7 = 49$'],
            ['Se juntan los cuatro: 100 + 70 + 70 + 49 da 289.', { s: 1 }, '$17^2 = 289$'],
          ], 'Un cuadrado grande se calcula partiendo el lado en decenas y unidades y sumando los cuatro pedazos.'),
        casillas('Parte el lado 21 en **20 y 1**. Completa.',
          [['$20 \\cdot 20$', '400'], [T('los dos alargados juntos'), '40'], ['$21^2$', '441']], ['400', '40', '441', '20', '42', '421'],
          'Cada alargado mide 20 por 1. Al final no olvides el cuadrito de 1 por 1.', '400 + 20 + 20 + 1 = 441.')],
      ],
      'El signo y la potencia': [['Antes: multiplicar con signos',
        mira('Un número **negativo** lleva un signo − delante, como una deuda. Veamos qué signo sale al **multiplicar**.',
          signosPor, { f: 0, t: 'signo de un producto', r: '' }, 232, [
            ['Positivo por positivo da positivo: tres veces 2 son 6.', { f: 1 }, '$3 \\cdot 2 = 6$'],
            ['Tres veces una deuda de 2 es una deuda de 6: sale negativo.', { f: 2 }, '$3 \\cdot (-2) = -6$'],
            ['El orden no cambia nada: menos por más también da menos.', { f: 3 }, '$(-3) \\cdot 2 = -6$'],
            ['Menos por menos da más: es lo contrario de una deuda.', { f: 4 }, '$(-3) \\cdot (-2) = 6$'],
            ['Signos iguales dan positivo; signos distintos dan negativo.', { r: 'iguales +, distintos −' }],
          ], 'Al multiplicar, dos signos iguales dan positivo y dos signos distintos dan negativo.'),
        casillas('Calcula cada producto con su signo.',
          [['$(-5) \\cdot 3$', '−15'], ['$(-5) \\cdot (-4)$', '20'], ['$(-1) \\cdot (-9)$', '9']], ['−15', '20', '9', '15', '−20', '−9'],
          'Primero multiplica sin signos; luego mira si los dos signos son iguales o distintos.', '(−5) · 3 = −15, (−5) · (−4) = 20 y (−1) · (−9) = 9.')],
      ],
      'Raíces que no son exactas': [['Antes: números con punto',
        mira('Entre dos números enteros hay más números. Se escriben con un **punto**, como **1.5**.',
          decimas(1), { x: 1, t: 'entre 1 y 2', r: '', s: '' }, 188, [
            ['El espacio entre 1 y 2 se parte en 10 pedazos iguales: son las décimas.', {}],
            ['1.5 se lee «uno punto cinco»: un entero y cinco décimas.', { x: 1.5, r: '1.5: justo en la mitad' }],
            ['1.9 tiene nueve décimas: está muy cerca del 2.', { x: 1.9, r: '1.9: casi 2' }],
            ['Para multiplicar 1.2 · 1.2, primero olvida el punto: 12 · 12 es 144.', { r: 'sin puntos: 12 · 12 = 144', s: '' }, '$12 \\cdot 12 = 144$'],
            ['Cada factor tiene una cifra tras el punto, así que el resultado lleva dos.', { x: 1.44, r: '1.2 · 1.2 = 1.44', s: 'dos cifras tras el punto' }, '$1.2^2 = 1.44$'],
          ], 'Las décimas parten cada unidad en 10; al multiplicar se cuentan las cifras tras el punto de los dos factores.'),
        casillas('Calcula.',
          [['$1.5 \\cdot 1.5$', '2.25'], ['$0.5 \\cdot 0.5$', '0.25'], [T('la mitad del camino de 2 a 3'), '2.5']], ['2.25', '0.25', '2.5', '1.0', '22.5'],
          'Multiplica como si no hubiera punto y al final deja dos cifras detrás de él.', '1.5 · 1.5 = 2.25, 0.5 · 0.5 = 0.25 y la mitad de 2 a 3 es 2.5.')],
      ],
    },
    luego: {
      'La raíz es el lado': [['Paso a paso: buscar el lado probando',
        mira('Un auditorio **cuadrado** tiene **676** sillas. ¿Cuántas van en cada fila? Se prueba y se **ajusta**.',
          tablero([['lado 20', '20 · 20 = 400: corto', 'ff'], ['lado 30', '30 · 30 = 900: se pasa', 'ff'], ['lado 24', '24 · 24 = 576: corto', 'fg'], ['lado 26', '26 · 26 = 676: justo', 'fo']]),
          { f: 0, t: '676 sillas en cuadrado', r: '' }, 232, [
            ['Cuadrado quiere decir igual número de filas que de sillas por fila.', {}],
            ['Empieza con un número fácil: con 20 salen 400 sillas, faltan.', { f: 1 }, '$20^2 = 400$'],
            ['Con 30 salen 900: sobran. El lado está entre 20 y 30.', { f: 2 }, '$30^2 = 900$'],
            ['676 termina en 6, así que el lado termina en 4 o en 6. Probamos 24.', { f: 3 }, '$24^2 = 576$'],
            ['576 se queda corto. El siguiente candidato, 26, da justo 676.', { f: 4 }, '$26^2 = 676$'],
            ['El lado buscado es la raíz cuadrada: la raíz de 676 es 26.', { r: '√676 = 26' }, '$\\sqrt{676} = 26$'],
          ], 'Para hallar un lado: acorta con decenas, mira la última cifra y comprueba multiplicando.'),
        casillas('Un mosaico **cuadrado** tiene **484** piezas. Completa.',
          [['$20^2$', '400'], [T('piezas por lado'), '22']], ['400', '22', '24', '242', '40'],
          'Parte de 20 y sube. La última cifra del área te ayuda a elegir cómo termina el lado.', '22 · 22 = 484: van 22 piezas por lado.')],
      ['Paso a paso: colgar cuentas en la recta',
        mira('Una **recta numérica** es como una regla: cada marca es un número. Primero se **calcula** y luego se cuelga el resultado.',
          colgar, { a: 0, b: 0, c: 0, d: 0 }, 180, [
            ['Los números van en orden y crecen hacia la derecha.', {}],
            ['5² se lee «cinco al cuadrado»: 5 · 5 = 25. Va en la marca 25.', { a: 1 }, '$5^2 = 25$'],
            ['√4 pregunta qué número por sí mismo da 4. Es 2, y va en el 2.', { b: 1 }, '$\\sqrt{4} = 2$'],
            ['√289 es 17, porque 17 · 17 da 289. Se cuelga en el 17.', { c: 1 }, '$\\sqrt{289} = 17$'],
            ['Quedan en orden de menor a mayor: 2, 17 y 25.', { d: 1 }],
          ], 'Calcula cada potencia o raíz antes de colgarla: el dibujo no muestra el valor, tú lo hallas.'),
        xpHaz('dibujo', 'Lleva la bandera **A** al valor de $6^2 - 8$ y la **B** al de $\\sqrt{100} + 2$.',
          { dib: (v, K) => recta30(K) + K.l(X30(v.a), 62, X30(v.a), 112, 'la d') + K.l(X30(v.b), 90, X30(v.b), 112, 'lg d'),
            v: { a: 0, b: 0 }, metas: { a: 28, b: 12 }, alto: 150,
            manijas: [{ k: 'a', min: 0, max: 30, paso: 1, r: 12, rot: () => 'A', en: v => [X30(v.a), 50], de: x => (x - 20) / 10 },
              { k: 'b', min: 0, max: 30, paso: 1, r: 12, rot: () => 'B', en: v => [X30(v.b), 82], de: x => (x - 20) / 10 }],
            pista: 'Calcula primero la potencia o la raíz y después haz la resta o la suma. No multipliques por 2.' },
          '6² − 8 = 36 − 8 = 28 y √100 + 2 = 10 + 2 = 12.')],
      ],
      'El signo y la potencia': [['Paso a paso: exponente y menos',
        mira('El número pequeño de arriba es el **exponente**: cuántas veces se multiplica la **base**. Probemos con la base −2.',
          factores, { n: 3, par: 0, out: 0, res: 0 }, 180, [
            ['En (−2)³ la base es −2 y el exponente 3: el −2 se escribe tres veces.', { n: 3 }],
            ['Con exponente 1 hay un solo factor: queda −2.', { n: 1 }, '$(-2)^1 = -2$'],
            ['Con exponente 2, los dos menos forman pareja y dan positivo: 4.', { n: 2, par: 1 }, '$(-2)^2 = 4$'],
            ['Con 3, un menos queda sin pareja: 4 por −2 da −8.', { n: 3 }, '$(-2)^3 = -8$'],
            ['Un menos afuera del paréntesis actúa al final: cambia el signo de lo que salió.', { out: 1 }],
            ['Como adentro salió −8, con el menos de afuera queda 8.', { res: 1 }, '$-(-2)^3 = 8$'],
          ], 'Primero se resuelve la potencia del paréntesis; el menos de afuera cambia el signo al final.'),
        casillas('Calcula cada potencia. La base ahora es 5.',
          [['$(-5)^3$', '−125'], ['$-(-5)^3$', '125'], ['$(-5)^4$', '625']], ['−125', '125', '625', '−625', '−15', '−20'],
          'Cuenta los menos que quedan sin pareja adentro; el de afuera se aplica de último.', '(−5)³ = −125, −(−5)³ = 125 y (−5)⁴ = 625.')],
      ],
      'Raíces que no son exactas': [['Paso a paso: afinar con décimas',
        mira('¿Cuánto vale **√70**? Primero se encierra entre dos enteros y después se afina con **décimas**.',
          decimas(8), { x: 8, t: '8 · 8 = 64 y 9 · 9 = 81', r: '', s: '' }, 188, [
            ['64 se queda corto y 81 se pasa: la raíz de 70 está entre 8 y 9.', {}],
            ['El signo < se lee «es menor que»: 8 es menor que √70, y √70 que 9.', { r: '< se lee «menor que»' }, '$8 < \\sqrt{70} < 9$'],
            ['Probamos la mitad: 8.5 · 8.5 es 72.25, que se pasa de 70.', { x: 8.5, r: '8.5 · 8.5 = 72.25', s: 'se pasa' }, '$8.5^2 = 72.25$'],
            ['Bajamos a 8.3: su cuadrado es 68.89, que se queda corto.', { x: 8.3, r: '8.3 · 8.3 = 68.89', s: 'corto' }, '$8.3^2 = 68.89$'],
            ['Con 8.4 sale 70.56. Está a 0.56 de 70; el 68.89 estaba a 1.11.', { x: 8.4, r: '8.4 · 8.4 = 70.56', s: 'el más cercano' }, '$8.4^2 = 70.56$'],
            ['Gana 8.4. Se escribe con ≈, que se lee «es casi».', { r: '√70 ≈ 8.4' }, '$\\sqrt{70} \\approx 8.4$'],
          ], 'La mejor décima es aquella cuyo cuadrado queda más cerca del número, por encima o por debajo.'),
        casillas('Estima $\\sqrt{40}$ paso a paso.',
          [[T('entero de abajo'), '6'], [T('entero de arriba'), '7'], [T('mejor décima'), '6.3']], ['6', '7', '6.3', '6.8', '5', '20'],
          'Busca los dos cuadrados exactos que encierran a 40. Después prueba una décima y mira si falta o sobra.', '36 < 40 < 49, y 6.3 · 6.3 = 39.69 es lo más cerca de 40.')],
      ],
      'Si el lado crece': [['Paso a paso: del área al lado nuevo',
        mira('Una terraza cuadrada de **4 m** de lado se agranda hasta tener **25 veces** su área. ¿Cuánto medirá el lado?',
          terraza, { k: 1, u: 1, a: '', b: '', c: '', d: '' }, 200, [
            ['La terraza mide 4 por 4: son 16 metros cuadrados, que se escriben 16 m².', { a: 'área: 16 m²' }, '$4 \\cdot 4 = 16$'],
            ['25 veces su área son 25 terrazas como esa, puestas en cuadrado.', { k: 25, b: '25 copias' }],
            ['Caben 5 copias en cada orilla, porque 5 · 5 = 25.', { c: '√25 = 5' }, '$\\sqrt{25} = 5$'],
            ['El lado se multiplica por 5, no por 25: queda de 20 m.', { d: 'lado: 20 m' }, '$5 \\cdot 4 = 20$'],
            ['Comprueba: 20 · 20 son 400, igual que 25 veces 16.', { a: '20 · 20 = 400', b: '25 · 16 = 400' }, '$20^2 = 25 \\cdot 16$'],
          ], 'Si el área se multiplica por un número, el lado se multiplica por la raíz de ese número.'),
        casillas('Un cuadrado de **3 m** de lado se agranda a **49 veces** su área. Completa.',
          [[T('el lado se multiplica por'), '7'], [T('lado nuevo en metros'), '21']], ['7', '21', '49', '147', '24'],
          '¿Qué número al cuadrado da las veces que creció el área? Con ese número se multiplica el lado.', '√49 = 7 y 7 · 3 = 21 m.')],
      ],
      'Más difícil: dos números con el mismo cuadrado': [['Paso a paso: del área a la malla',
        mira('Una cancha **cuadrada** de **576 m²** se rodea con una vuelta de malla a **5 mil** pesos el metro. ¿Cuánto cuesta?',
          cancha, { l: 0, b: 0, n: 0 }, 190, [
            ['Nos dan el área, la superficie. La malla va por el borde.', {}],
            ['Primero el lado: la raíz de 576. Como 24 · 24 = 576, mide 24 m.', { l: 1, n: 1 }, '$\\sqrt{576} = 24$'],
            ['El borde completo se llama perímetro: son los cuatro lados.', { b: 1, n: 2 }, '$4 \\cdot 24 = 96$'],
            ['Cada metro cuesta 5 mil: 96 metros por 5 son 480 mil.', { n: 3 }, '$96 \\cdot 5 = 480$'],
            ['La respuesta es 480 mil pesos. Ojo: 576 entre 4 no es el lado.', { n: 4 }],
          ], 'Orden: del área al lado con la raíz, del lado al perímetro por 4 y de ahí a lo que pidan.'),
        casillas('Al revés: un marco **cuadrado** usa **100 cm** de listón en su borde. Completa.',
          [[T('un lado en cm'), '25'], [T('área en cm²'), '625']], ['25', '625', '50', '400', '10 000'],
          'El borde son cuatro lados iguales: reparte el listón. Después multiplica el lado por sí mismo.', '100 ÷ 4 = 25 cm y 25 · 25 = 625 cm².')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con cuadrados y raíces. Míralos despacio.',
          errores, cuatro([['40² = 80', '40² = 1 600'], ['√900 = 450', '√900 = 30'], ['−2² = 4', '−2² = −4'], ['borde = lado · lado', 'borde = 4 · lado']]), 226, [
            ['Error 1: multiplicar por 2. El cuadrado multiplica el número por sí mismo.', { f1: 1 }],
            ['Error 2: creer que la raíz es la mitad. Es el lado: 30 · 30 = 900.', { f2: 1 }],
            ['Error 3: sin paréntesis, el cuadrado no toma el menos.', { f3: 1 }, '$-2^2 = -4$'],
            ['Error 4: lado por lado es el área; el borde son cuatro lados.', { f4: 1 }],
            ['En una cuenta larga van primero potencias y raíces; luego sumas y restas.', { r: 'potencias y raíces primero' }],
            ['Por ejemplo, 2² más √900: primero 4 y 30, y después se suman.', { r: '2² + √900 = 4 + 30 = 34' }, '$2^2 + \\sqrt{900} = 34$'],
          ], 'Potencias y raíces antes que sumas y restas; y mira si el menos está dentro de un paréntesis.'),
        casillas('Calcula en orden.',
          [['$10^2 - \\sqrt{9}$', '97'], ['$\\sqrt{25} - 3^2$', '−4']], ['97', '−4', '14', '1', '17', '−1'],
          'Resuelve cada potencia y cada raíz por separado; al final haz la resta en el orden en que está.', '100 − 3 = 97 y 5 − 9 = −4.')],
      ],
    },
    practica: {
      'Paso a paso: buscar el lado probando': ['patio-cuadrado'],
      'Paso a paso: colgar cuentas en la recta': ['recta-muda'],
      'Paso a paso: exponente y menos': ['potencia-signo'],
      'Paso a paso: afinar con décimas': ['raiz-bandera'],
      'Paso a paso: del área al lado nuevo': ['cuadrado-justo'],
      'Paso a paso: del área a la malla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cuadrado y raíz van de ida y vuelta; el paréntesis decide el signo y el lado crece con la raíz de las veces.',
  });

  // ================================================================================================== 2 · potencias de diez
  const arranque = (v, K) => {
    let h = '';
    ['7', '70', '700'].forEach((s, i) => {
      h += K.f(v.k - i, caja(K, 22 + i * 112, 26, 72, 36, s, i ? 'fg' : 'fa', 'b'));
      if (i) h += K.f(v.k - i, K.ar(96 + (i - 1) * 112, 44, 132 + (i - 1) * 112, 44, 'lg') + K.t(114 + (i - 1) * 112, 22, '· 10', 's tg'));
    });
    for (let i = 0; i < 3; i++) h += K.f(v.c, caja(K, 62 + i * 64, 86, 48, 34, '10', 'fa', 'b') + (i ? K.t(54 + i * 64, 108, '·', 'b') : ''));
    h += K.f(v.c, K.t(294, 110, '= 10³', 'b ta'));
    h += K.f(v.e, K.t(170, 144, 'base: 10   exponente: 3', 'tg'));
    return h + K.f(v.d, K.t(170, 174, '0.5 es la mitad de 1', ''));
  };
  // Una lista que sube de a un paso: k = cuántos pasos se ven.
  const cadena = (filas, rot) => (v, K) => {
    let h = K.t(170, 18, v.t, 'ta');
    filas.forEach((s, i) => { h += K.f(clip(v.k - i + 1), K.t(104, 48 + i * 30, `${rot} ${i}`, 's tm', 'end') + caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa')); });
    return h + K.t(170, 38 + filas.length * 30 + 14, v.r, 'tg');
  };
  const paso = (v, K) => {
    let h = K.t(170, 18, 'repartir entre diez', 'ta');
    ['600', '60', '6', '0.6', '0.06'].forEach((s, i) => { h += K.f(clip(v.k - i + 1), caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa') + (i ? K.t(232, 33 + i * 30, '÷ 10', 's tm', 'start') : '')); });
    return h + K.t(170, 202, v.r, 'tg');
  };
  const redondeo = (v, K) => {
    let h = K.t(90, 20, 'número', 's tm') + K.t(250, 20, 'a una cifra', 's tm');
    [['3 180', '3 000', 30], ['27', '30', 74]].forEach(([a, b, y], i) => {
      h += caja(K, 40, y, 100, 34, a, 'fc', 'b') + K.f(v[`r${i + 1}`], K.ar(148, y + 17, 192, y + 17, 'la') + caja(K, 200, y, 100, 34, b, 'fa', 'b'));
    });
    return h + K.f(v.m, K.t(170, 136, 'cifras: 3 · 3 = 9', '') + K.t(170, 160, 'ceros: 3 + 1 = 4', 'tg')) + K.f(v.s, K.t(170, 190, '9 y cuatro ceros: 90 000', 'b ta'));
  };
  // Cifras quietas y el punto que se corre k lugares (k < 0 a la izquierda).
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = ent(v.k);
    let h = K.t(170, 22, v.t || '', 'b ta');
    for (let i = -5; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA') + K.t(170, 108, v.r || '', 'tg');
  };
  // Las cifras en casillas; el punto salta de la posición `de` a la posición p, contando los lugares.
  const lugares = (v, K) => {
    const d = String(v.d), W = 30, x0 = 170 - d.length * W / 2, p = ent(v.p), de = ent(v.de), n = Math.abs(p - de), s = Math.sign(p - de);
    let h = K.t(170, 22, v.t, 'ta');
    [...d].forEach((c, i) => { h += caja(K, x0 + i * W + 2, 46, W - 4, 34, c, c === '0' ? 'fc' : 'fa', 'b'); });
    for (let j = 0; j < n; j++) { const x = x0 + (de + s * (j + 0.5)) * W; h += K.arc(x, 90, 15, 180, 360, 'lg') + K.t(x, 124, j + 1, 's tg'); }
    return h + K.c(x0 + v.p * W, 90, 5, 'fA') + K.t(170, 152, v.r, 'b') + K.t(170, 176, v.s, 's tm');
  };
  const peldanos = (lo, hi, b, tb) => (v, K) => {
    const X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = ent(v.k);
    let h = K.t(170, 20, v.t, 'ta') + K.l(X(lo), y, X(hi), y, 'lm');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(b + i), z = X(b + i + 1); h += K.arc((a + z) / 2, y, (z - a) / 2, 0, 180, 'la gr') + K.t((a + z) / 2, y - (z - a) / 2 - 6, '×10', 's ta'); }
    return h + K.f(v.u, K.c(X(b), y, 6, 'fg') + K.t(X(b), y + 44, tb, 's tg')) + K.c(X(b + v.k), y, 6, 'fA');
  };
  const tornillos = tablero([['la cuenta', '(8.4 · 10⁷) ÷ (2 · 10⁴)', 'fc'], ['números', '8.4 ÷ 2 = 4.2'], ['potencias', '10⁷ ÷ 10⁴ = 10³', 'fg'], ['juntos', '4.2 · 10³ = 4 200', 'fo']]);

  xpDetalla('icf-ma-potencias-2', {
    antes: [
      ['Desde cero: factores, ceros y el punto',
        mira('Empecemos desde cero. Los números que se **multiplican** se llaman **factores**. El 10 es un factor muy especial.',
          arranque, { k: 0, c: 0, e: 0, d: 0 }, 188, [
            ['Tenemos 7 monedas en una bolsa. Vamos a multiplicar por 10.', { k: 1 }],
            ['7 · 10 son diez bolsas iguales: 70. Se agrega un cero a la derecha.', { k: 2 }, '$7 \\cdot 10 = 70$'],
            ['Otra vez por 10: 70 pasa a 700, con otro cero más.', { k: 3 }, '$70 \\cdot 10 = 700$'],
            ['Cuando un factor se repite, hay una forma corta: 10 · 10 · 10 es 10³.', { c: 1 }, '$10 \\cdot 10 \\cdot 10 = 10^3$'],
            ['El 10 es la base y el 3 pequeño es el exponente: cuenta los factores.', { e: 1 }],
            ['El punto separa lo entero de las partes: 0.5 es media unidad.', { d: 1 }, '$0.5 + 0.5 = 1$'],
          ], 'En un número entero, cada «· 10» agrega un cero; el exponente cuenta cuántas veces se repite el factor.'),
        casillas('Completa.',
          [['$26 \\cdot 10$', '260'], ['$26 \\cdot 10 \\cdot 10$', '2 600'], [T('exponente de 10 · 10 · 10 · 10'), '4']], ['260', '2 600', '4', '36', '40', '3'],
          'Cada 10 que multiplica agrega un cero. El exponente cuenta cuántos dieces hay.', '26 · 10 = 260, 26 · 100 = 2 600 y hay 4 factores.')],
    ],
    previo: {
      'Hacia lo pequeño': [['Antes: dividir entre diez',
        mira('**Dividir entre 10** es repartir en 10 partes iguales. Hace lo contrario de multiplicar por 10.',
          paso, { k: 0, r: '' }, 214, [
            ['Empezamos con 600 y vamos a repartir entre 10 varias veces.', {}],
            ['600 entre 10 son 60: desaparece un cero.', { k: 1 }, '$600 \\div 10 = 60$'],
            ['60 entre 10 son 6. Ya no quedan ceros que quitar.', { k: 2 }, '$60 \\div 10 = 6$'],
            ['6 entre 10 es 0.6: el punto corre a la izquierda. Son seis décimas.', { k: 3, r: '0.6: seis décimas' }, '$6 \\div 10 = 0.6$'],
            ['Una vez más sale 0.06, que son seis centésimas.', { k: 4, r: '0.06: seis centésimas' }, '$0.6 \\div 10 = 0.06$'],
            ['Un exponente negativo es eso en corto: 10⁻¹ quiere decir 1 entre 10.', { r: '10⁻¹ = 1 ÷ 10' }, '$10^{-1} = 0.1$'],
          ], 'Dividir entre 10 corre el punto un lugar a la izquierda; multiplicar por 10, a la derecha.'),
        casillas('Completa.',
          [['$350 \\div 10$', '35'], ['$35 \\div 10$', '3.5'], ['$0.9 \\cdot 100$', '90']], ['35', '3.5', '90', '9', '0.35'],
          'Entre 10, el punto va un lugar a la izquierda; por 100, dos lugares a la derecha.', '350 ÷ 10 = 35, 35 ÷ 10 = 3.5 y 0.9 · 100 = 90.')],
      ],
    },
    luego: {
      'Desde cero: un uno con ceros': [['Paso a paso: la cadena que crece',
        mira('Un video tiene **3** vistas y cada día se multiplican por **10**. ¿En cuántos días llega a **30 000**?',
          cadena(['3', '30', '300', '3 000', '30 000'], 'día'), { k: 0, t: 'vistas del video', r: '' }, 204, [
            ['El día 0 es el comienzo: todavía hay solo 3 vistas.', {}],
            ['Pasa un día: 3 · 10 son 30 vistas.', { k: 1 }, '$3 \\cdot 10 = 30$'],
            ['El día 2 hay 300. Cada día agrega exactamente un cero.', { k: 2 }, '$30 \\cdot 10 = 300$'],
            ['Día 3: 3 000. Día 4: 30 000, que es la meta.', { k: 4 }, '$3\\,000 \\cdot 10 = 30\\,000$'],
            ['Se cuentan los días que pasaron, no los números de la lista: son 4.', { r: '4 días' }],
            ['En corto: 3 multiplicado cuatro veces por 10.', { r: '3 · 10⁴ = 30 000' }, '$3 \\cdot 10^4 = 30\\,000$'],
          ], 'Cuando algo se multiplica por 10 cada vez, los pasos son los ceros nuevos que aparecen.'),
        xpHaz('dibujo', 'Una página tiene **8** visitas y cada semana se multiplican por **10**. Pon las semanas para llegar a **8 000 000**.',
          { dib: (v, K) => K.t(170, 22, 'meta: 8 000 000', 'b tg') + caja(K, 80, 40, 180, 40, `8 · 10${SUP(ent(v.d))}`, 'fa', 'b') + K.t(170, 100, `semanas: ${ent(v.d)}`, 's tm'),
            v: { d: 0 }, metas: { d: 6 }, alto: 164, manijas: [{ k: 'd', min: 0, max: 8, paso: 1, et: 'semanas' }], pista: 'Compara cuántos ceros tiene la meta: cada semana pone uno.' },
          '8 · 10⁶ = 8 000 000: seis semanas.')],
      ],
      'Multiplicar potencias de diez': [['Paso a paso: estimar redondeando',
        mira('**Estimar** es hallar un valor cercano sin hacer la cuenta exacta. Estimemos **3 180 × 27**.',
          redondeo, { r1: 0, r2: 0, m: 0, s: 0 }, 204, [
            ['El signo × también quiere decir «por». Redondear es cambiar por un número cercano y fácil.', {}],
            ['En 3 180 la segunda cifra es 1, menor que 5: la primera se queda en 3.', { r1: 1 }],
            ['En 27 la segunda cifra es 7, de 5 para arriba: la primera sube a 3.', { r2: 1 }],
            ['Se multiplican las primeras cifras y se juntan todos los ceros.', { m: 1 }, '$3\\,000 \\cdot 30$'],
            ['Un 9 seguido de cuatro ceros: la estimación es 90 000.', { s: 1 }, '$3 \\cdot 3 \\cdot 10^{3+1} = 90\\,000$'],
            ['La cuenta exacta da 85 860. El signo ≈, «es casi», sirve para escribirlo.', {}, '$3\\,180 \\cdot 27 \\approx 90\\,000$'],
          ], 'Redondea cada número a una cifra, multiplica esas cifras y junta los ceros de los dos.'),
        casillas('Estima **6 800 × 11** redondeando cada número a una cifra.',
          [[T('6 800 redondeado'), '7 000'], [T('11 redondeado'), '10'], [T('estimación'), '70 000']], ['7 000', '10', '70 000', '6 000', '20', '7 000 000'],
          'Mira la segunda cifra de cada número para saber si la primera sube. Después junta los ceros.', '7 000 · 10 = 70 000.')],
      ],
      'Hacia lo pequeño': [['Paso a paso: por 0.1 y por 0.01',
        mira('Multiplicar por un número como **0.01** achica: el punto se corre a la **izquierda**.',
          coma, { n: '62.8', k: 0, t: '62.8 cm', r: '' }, 124, [
            ['0.1 es una décima y 0.01 es una centésima: partes de una unidad.', {}],
            ['Por 0.1, el punto corre un lugar a la izquierda: sale 6.28.', { k: -1, t: '62.8 · 0.1' }, '$62.8 \\cdot 0.1 = 6.28$'],
            ['Por 0.01 son dos lugares. Un cero adelante completa el número.', { k: -2, t: '62.8 · 0.01' }, '$62.8 \\cdot 0.01 = 0.628$'],
            ['Truco: corre tantos lugares como cifras hay tras el punto de 0.01.', { r: '0.01 tiene 2: corre 2' }],
            ['Sirve para unidades: un centímetro es 0.01 m, así que quedaron metros.', { r: 'eso mismo, en metros' }],
            ['Si faltan cifras se rellena con ceros: 4 · 0.01 da 0.04.', { n: '4', k: -2, t: '4 · 0.01', r: '0.04' }, '$4 \\cdot 0.01 = 0.04$'],
          ], 'Multiplicar por 0.1, 0.01 o 0.001 corre el punto 1, 2 o 3 lugares a la izquierda.'),
        xpHaz('dibujo', 'Corre el punto para calcular $3.6 \\cdot 0.0001$.',
          { dib: (v, K) => coma({ n: '3.6', k: v.k, t: '3.6 · 0.00<tspan>01</tspan>' }, K), v: { k: 0 }, metas: { k: -4 }, alto: 176,
            manijas: [{ k: 'k', min: -5, max: 3, paso: 1, et: '← corre el punto →' }], pista: 'Cuenta las cifras que hay detrás del punto en el segundo número.' },
          'Cuatro cifras tras el punto: corre cuatro lugares y queda 0.00036.')],
      ],
      'Notación científica': [['Paso a paso: contar los lugares',
        mira('Para el **exponente** se cuentan los lugares que salta el punto hasta quedar tras la **primera cifra** que no es cero.',
          lugares, { d: '7140000', de: 7, p: 7, t: '7 140 000', r: '', s: '' }, 190, [
            ['La notación científica pide un número entre 1 y 10: aquí 7.14.', { s: 'el punto está al final' }],
            ['El punto salta desde el final hasta quedar justo después del 7.', { p: 1, s: '' }],
            ['Son seis saltos, así que 7 140 000 es 7.14 por 10 a la 6.', { r: '7.14 · 10⁶', s: 'grande: exponente positivo' }, '$7\\,140\\,000 = 7.14 \\cdot 10^6$'],
            ['Ahora uno pequeño: cero, punto, cuatro ceros y después 47.', { d: '0000047', de: 1, p: 1, t: '0.0000<tspan>47</tspan>', r: '', s: '' }],
            ['El punto salta a la derecha hasta quedar después del 4: cinco saltos.', { p: 6 }],
            ['Como el número es menor que 1, el exponente va negativo.', { r: '4.7 · 10⁻⁵', s: 'pequeño: exponente negativo' }, '$4.7 \\cdot 10^{-5}$'],
          ], 'Los saltos dan el exponente: positivo si el número es 10 o más, negativo si es menor que 1.'),
        xpHaz('dibujo', 'Escribe **92 000 000** en notación científica: mueve el exponente.',
          { dib: (v, K) => K.t(170, 34, '92 000 000', 'B') + K.t(170, 80, `9.2 · 10${SUP(ent(v.e))}`, 'B ta'),
            v: { e: 0 }, metas: { e: 7 }, alto: 160, manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: 'exponente' }], pista: 'Cuenta cuántas cifras quedan detrás del 9 cuando se escribe el número completo.' },
          'El punto salta 7 lugares: 9.2 · 10⁷.')],
      ],
      'Cuántas veces más': [['Paso a paso: tamaños muy pequeños',
        mira('Un plato pequeño mide unos **0.1 m** y un virus, unos $10^{-7}$ m. ¿Cuántas **veces** más ancho es el plato?',
          peldanos(-8, 0, -7, 'virus'), { k: 0, u: 0, t: 'cada marca es una potencia' }, 150, [
            ['0.1 es una décima de metro: en potencias se escribe 10 a la −1.', { t: 'plato: 10⁻¹ m' }, '$0.1 = 10^{-1}$'],
            ['El virus está en 10 a la −7, mucho más a la izquierda.', { u: 1, t: 'virus: 10⁻⁷ m' }],
            ['Cada salto de una marca a la siguiente multiplica por 10.', { k: 1, t: 'un salto: diez veces' }],
            ['Desde el −7 hasta el −1 hay que dar 6 saltos.', { k: 6, t: '6 saltos' }, '$-1 - (-7) = 6$'],
            ['Seis saltos son 10 a la 6: el plato es un millón de veces más ancho.', { t: '10⁶: un millón de veces' }, '$10^{-1} \\div 10^{-7} = 10^6$'],
          ], 'Pasa los dos tamaños a potencias de diez y cuenta los saltos desde el menor hasta el mayor.'),
        xpHaz('dibujo', 'Una uña mide **0.01 m** de ancho y un puente, **1 000 m** de largo. Salta desde la uña hasta el puente.',
          { dib: (v, K) => peldanos(-3, 5, -2, 'uña')({ k: v.k, u: 1, t: 'puente: 1 000 m' }, K), v: { k: 0 }, metas: { k: 5 }, alto: 200,
            manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'saltos de × 10' }], pista: 'Escribe 1 000 como potencia de diez y busca esa marca.' },
          '1 000 = 10³; de −2 a 3 hay 5 saltos: 100 000 veces.')],
      ],
      'Más difícil: operar en notación científica': [['Paso a paso: dividir y repartir',
        mira('Una fábrica tiene $8.4 \\cdot 10^7$ tornillos y los empaca en cajas de $2 \\cdot 10^4$. ¿Cuántas **cajas** salen?',
          tornillos, { f: 0, t: 'tornillos entre cajas', r: '' }, 232, [
            ['Repartir es dividir: cuántas veces cabe una caja en el total.', { f: 1 }],
            ['Primero los números solos: 8.4 entre 2 da 4.2.', { f: 2 }, '$8.4 \\div 2 = 4.2$'],
            ['Después las potencias: siete dieces arriba y cuatro abajo.', { r: '7 dieces y 4 dieces' }],
            ['Cuatro se cancelan con cuatro y quedan 3 dieces arriba.', { f: 3, r: '7 − 4 = 3' }, '$10^7 \\div 10^4 = 10^3$'],
            ['Se juntan las dos partes: 4.2 por mil son 4 200 cajas.', { f: 4, r: '' }, '$4.2 \\cdot 10^3 = 4\\,200$'],
          ], 'Al dividir: números entre números y, en las potencias de diez, se restan los exponentes.'),
        casillas('Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$ por partes.',
          [[T('los números'), '3'], [T('exponente de 10'), '6'], [T('resultado'), '3 000 000']], ['3', '6', '3 000 000', '10', '4', '30 000'],
          'Divide primero los dos números; luego resta los exponentes.', '9 ÷ 3 = 3 y 8 − 2 = 6: son 3 · 10⁶.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con las potencias de diez.',
          errores, cuatro([['10³ = 30', '10³ = 1 000'], ['10² · 10⁵ = 10¹⁰', '10² · 10⁵ = 10⁷'], ['0.06 = 6 · 10²', '0.06 = 6 · 10⁻²'], ['36 · 10⁴ es científica', '3.6 · 10⁵ sí lo es']]), 226, [
            ['Error 1: multiplicar 10 por el exponente. Se multiplican varios dieces.', { f1: 1 }],
            ['Error 2: multiplicar los exponentes. Al juntar dieces, se suman.', { f2: 1 }],
            ['Error 3: olvidar el menos. Un número menor que 1 lleva exponente negativo.', { f3: 1 }],
            ['Error 4: dejar 36 adelante. Debe ir un número entre 1 y 10.', { f4: 1 }],
            ['Al bajar 36 a 3.6 se divide entre 10, y el exponente sube uno.', { r: 'baja el número, sube el exponente' }, '$36 \\cdot 10^4 = 3.6 \\cdot 10^5$'],
          ], 'Cuenta dieces, revisa el signo del exponente y deja adelante un número entre 1 y 10.'),
        casillas('Escribe cada resultado.',
          [['$10^4 \\cdot 10^5$', '10⁹'], ['$10^9 \\div 10^3$', '10⁶'], ['$52 \\cdot 10^2$', '5.2 · 10³']], ['10⁹', '10⁶', '5.2 · 10³', '10²⁰', '10³', '5.2 · 10¹'],
          'Al multiplicar se suman, al dividir se restan. En la última, achica el número y compensa con el exponente.', '4 + 5 = 9, 9 − 3 = 6 y 52 · 10² = 5.2 · 10³.')],
      ],
    },
    practica: {
      'Paso a paso: la cadena que crece': ['crece-factor'],
      'Paso a paso: estimar redondeando': ['estima-diez'],
      'Paso a paso: por 0.1 y por 0.01': ['corre-coma'],
      'Paso a paso: contar los lugares': ['coma-cientifica'],
      'Paso a paso: tamaños muy pequeños': ['saltos-de-diez'],
      'Paso a paso: dividir y repartir': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Los ceros y los saltos del punto dan el exponente: se suman al multiplicar y se restan al dividir.',
  });

  // En una explicación detallada cada dibujo lleva una figura: a la cuenta de la explicación de siempre se le pone su recuadro.
  {
    const L = EXPLORA['icf-ma-potencias-2'], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === 'Más difícil: operar en notación científica');
    const cuenta = p.en.dib;
    p.en = { ...p.en, dib: (v, K) => K.r(30, 8, 280, 134, 'fn d', 10) + cuenta(v, K) };
  }

  // ================================================================================================= 3 · el plano cartesiano
  const U = 15, PX = x => 170 + x * U, PY = y => 105 - y * U;
  const red = K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(PX(i), PY(-6), PX(i), PY(6), i ? 'lr' : 'lm') + K.l(PX(-6), PY(i), PX(6), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(6) + 5, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(6) + 9, 'y', 's tm', 'start');
  };
  // Un punto con su rótulo corrido (dx, dy).
  const punto = (K, x, y, s = '', dx = 8, dy = -7, a = 'start', tono = 'fa') => K.c(PX(x), PY(y), 4.5, tono) + (s ? K.t(PX(x) + dx, PY(y) + dy, s, 's ta', a) : '');
  const poli = (K, ps, tono) => K.p(ps.map(([x, y]) => [PX(x), PY(y)]), tono);
  const mapa = (texto, pinta, metas, pista, idea) => xpHaz('dibujo', texto, { dib: (v, K) => red(K) + pinta(K), v: { x: 0, y: 0 }, metas, alto: 210, pista,
    lee: v => `$(${v.x}, ${v.y})$`,
    manijas: [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, r: 9, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / U, (105 - b) / U] }] }, idea);

  const conSigno = (v, K) => {
    const X = t => 142 + t * 20, Y = t => 90 - t * 17;
    let h = K.l(X(-6), 56, X(6), 56, 'lm');
    for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 52 : 46, X(t), t ? 60 : 66, 'lm') + (!t || (t > 0 ? v.d : v.i) > 0.5 ? K.t(X(t), 82, M(t), t ? 's tm' : 's') : '');
    h += K.f(v.m, K.c(X(-4), 56, 6, 'fA') + K.ar(X(0), 36, X(-4), 36, 'lg') + K.t(X(-2), 24, '4 pasos', 's tg'));
    let w = K.l(308, Y(4), 308, Y(-4), 'lm');
    for (let t = -4; t <= 4; t++) w += K.l(304, Y(t), 312, Y(t), 'lm') + (t % 2 ? '' : K.t(298, Y(t) + 4, M(t), 's tm', 'end'));
    return h + K.f(v.v, w) + K.f(v.p, caja(K, 82, 112, 120, 36, '(5, 1)', 'fa', 'b') + K.t(142, 172, 'un par de números', 's tm'));
  };
  const parque = (v, K) => red(K) + K.l(PX(0), PY(0), PX(v.x), PY(0), 'la gr') + K.l(PX(v.x), PY(0), PX(v.x), PY(v.y), 'la gr') + K.c(PX(0), PY(0), 3.5, 'fF') +
    punto(K, v.x, v.y, ent(v.y) === 4 ? '(−5, 4)' : '', 0, -10, 'middle', 'fA') + K.f(v.o, punto(K, 4, -5, '(4, −5)', 8, 10, 'start', 'fg'));
  const desliza = (v, K) => {
    const base = [[1, 3], [3, 3], [1, 5]], ahora = base.map(([x, y]) => [x + v.dx, y + v.dy]);
    return red(K) + poli(K, base, 'fn d') + poli(K, ahora, 'fa') + punto(K, ahora[0][0], ahora[0][1], 'A', -9, 15, 'middle', 'fA');
  };
  const espejo = (v, K) => red(K) + K.f(v.m, K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr')) + poli(K, [[5, -3], [2, -3], [5, -1]], 'fa') + punto(K, 5, -3, 'A (5, −3)', 8, 13) +
    K.f(v.d, K.l(PX(5), PY(-3), PX(5), PY(0), 'lf gr') + K.t(PX(5) + 9, PY(-1.5) + 4, '3', 's tf', 'start')) +
    K.f(v.r, poli(K, [[5, 3], [2, 3], [5, 1]], 'fg') + K.l(PX(5), PY(0), PX(5), PY(3), 'lf gr') + K.t(PX(5) + 9, PY(1.5) + 4, '3', 's tf', 'start') + punto(K, 5, 3, '(5, 3)', 8, -5, 'start', 'fg'));
  const esquinas = (v, K) => red(K) + K.pl([[4, -3], [4, 2], [-1, 2]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 4, -3, 'A', 10, 14) + punto(K, 4, 2, 'B', 10, -7) + punto(K, -1, 2, 'C', -10, -7, 'end') +
    K.f(v.b, K.ar(PX(4) + 7, PY(1.7), PX(4) + 7, PY(-2.7), 'lg') + K.t(PX(4) + 16, PY(-1.6), 'bajan 5', 's tg', 'start')) +
    K.f(v.c, K.ar(PX(-1), PY(2), PX(-1), PY(-3), 'lg gr')) + K.f(v.d, punto(K, -1, -3, 'D', -10, 15, 'end', 'fg')) + K.f(v.e, K.l(PX(4), PY(-3), PX(-1), PY(-3), 'lf gr'));
  const paradas = (v, K) => red(K) + punto(K, -2, -4, '(−2, −4)', -8, 4, 'end') + punto(K, -2, 2, '(−2, 2)', -8, -5, 'end') +
    (v.d > 0.1 ? K.l(PX(-2), PY(-4), PX(-2), PY(-4 + v.d), 'lg gr') + K.t(PX(-2) - 12, PY(-2.4), ent(v.d), 'b tg', 'end') : '');
  const terreno = (v, K) => red(K) + poli(K, [[-4, -1], [2, -1], [2, 4], [-4, 4]], 'fa') +
    K.f(v.l, K.l(PX(-4), PY(4), PX(2), PY(4), 'lg gr') + K.t(PX(-3), PY(4) - 7, 'largo: 6', 's tg')) +
    K.f(v.a, K.l(PX(-4), PY(-1), PX(-4), PY(4), 'lf gr') + K.t(PX(-4) - 7, PY(1.5) - 6, 'ancho: 5', 's tf', 'end')) +
    K.f(v.s, K.t(PX(-2), PY(2) + 5, '30', 'B'));

  xpDetalla('icf-ma-potencias-3', {
    antes: [
      ['Desde cero: la recta con signo',
        mira('Empecemos desde cero. En una **recta** cada número tiene su sitio. El **signo** dice hacia qué lado del cero está.',
          conSigno, { d: 0, i: 0, m: 0, v: 0, p: 0 }, 186, [
            ['El cero es el punto de partida: desde ahí se cuentan los pasos.', {}],
            ['A la derecha van los positivos: 1, 2, 3 y así sucesivamente.', { d: 1 }],
            ['A la izquierda van los negativos: llevan un signo menos delante.', { i: 1 }],
            ['El −4 está a cuatro pasos del cero, hacia la izquierda.', { m: 1 }],
            ['En una recta parada, los positivos suben y los negativos bajan.', { v: 1 }],
            ['Un par son dos números entre paréntesis, separados por una coma.', { p: 1 }],
          ], 'El número dice cuántos pasos y el signo hacia dónde: derecha o arriba si es positivo.'),
        xpHaz('dibujo', 'Un submarino se mueve **5 pasos a la izquierda** del cero. Arrastra el punto a su número.',
          { dib: (v, K) => { const X = t => 170 + t * 24; let h = K.l(X(-6), 56, X(6), 56, 'lm'); for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 50 : 42, X(t), t ? 62 : 70, 'lm') + K.t(X(t), 90, M(t), t ? 's tm' : 's'); return h; },
            v: { x: 0 }, metas: { x: -5 }, alto: 110, manijas: [{ k: 'x', min: -6, max: 6, paso: 1, r: 9, en: v => [170 + v.x * 24, 56], de: x => (x - 170) / 24 }], pista: 'Sal del cero y cuenta los pasos hacia el lado de los negativos.' },
          'Cinco pasos a la izquierda del cero es −5.')],
    ],
    luego: {
      'Desde cero: dos números para un lugar': [['Paso a paso: ubicar con signos',
        mira('Un parque está en **(−5, 4)** en el mapa de un barrio. Cada cuadro es una cuadra. Lleguemos desde el **origen**.',
          parque, { x: 0, y: 0, o: 0 }, 210, [
            ['El origen es el cruce de los dos ejes: el punto (0, 0).', {}, '$(0, 0)$'],
            ['El primer número es la x, −5: cinco cuadras a la izquierda.', { x: -5 }],
            ['El segundo es la y, 4: cuatro cuadras hacia arriba.', { y: 4 }, '$(-5, 4)$'],
            ['El parque quedó arriba y a la izquierda, porque x es negativa e y positiva.', {}],
            ['Cambiando el orden, (4, −5), se llega a un lugar muy distinto.', { o: 1 }, '$(4, -5) \\neq (-5, 4)$'],
          ], 'Sal del origen: primero de lado según la x y después arriba o abajo según la y.'),
        mapa('La piscina del barrio está en $(2, -5)$. Arrastra el punto hasta ella.', () => '', { x: 2, y: -5 },
          'El primer número se camina de lado; el segundo, de alto. Su signo dice hacia dónde.', '2 a la derecha y 5 hacia abajo.')]],
      'Moverse en el plano': [['Paso a paso: deslizar una figura',
        mira('**Trasladar** es deslizar una figura sin girarla. Este triángulo se mueve **4 a la izquierda** y **5 hacia abajo**.',
          desliza, { dx: 0, dy: 0 }, 210, [
            ['Una de sus puntas se llama A y está en (1, 3).', {}, '$A = (1, 3)$'],
            ['Todas las puntas harán el mismo camino. Seguimos solo la punta A.', {}],
            ['Primero de lado: a la x de A se le restan 4 y queda −3.', { dx: -4 }, '$1 - 4 = -3$'],
            ['Después de alto: a la y se le restan 5 y queda −2.', { dy: -5 }, '$3 - 5 = -2$'],
            ['A quedó en (−3, −2). La figura tiene la misma forma y tamaño.', {}, '$(-3, -2)$'],
            ['Ojo: los pasos se cuentan desde donde estaba A, no desde el origen.', {}],
          ], 'En una traslación los pasos se suman o se restan a la x y a la y del punto de partida.'),
        mapa('El triángulo se mueve **6 a la derecha** y **3 hacia arriba**. Arrastra el punto suelto adonde queda **A**.',
          K => poli(K, [[-4, -1], [-2, -1], [-4, 1]], 'fa') + punto(K, -4, -1, 'A', -9, 15, 'middle', 'fA'), { x: 2, y: 2 },
          'Empieza a contar en A, no en el cruce de los ejes. Primero de lado y luego de alto.', '−4 + 6 = 2 y −1 + 3 = 2.')]],
      'Signos y reflejos': [['Paso a paso: el espejo acostado',
        mira('**Reflejar** es copiar una figura al otro lado de una línea, como en un espejo. Aquí el espejo es el **eje x**.',
          espejo, { m: 0, d: 0, r: 0 }, 210, [
            ['El triángulo está debajo del eje x. Su punta A está en (5, −3).', {}],
            ['El espejo será la línea acostada, que es el eje x.', { m: 1 }],
            ['A está 3 cuadros por debajo del espejo.', { d: 1 }],
            ['Su reflejo queda 3 cuadros por encima, justo al frente: en (5, 3).', { r: 1 }, '$(5, -3) \\to (5, 3)$'],
            ['La x no cambió, sigue en 5. La y pasó de −3 a 3.', {}],
            ['Con el eje y de espejo pasa al revés: cambia la x y se queda la y.', {}],
          ], 'En el eje x se conserva la x y cambia el signo de la y; en el eje y, al contrario.'),
        mapa('Arrastra el punto suelto al **reflejo** de **A** en el **eje x**, la línea resaltada.',
          K => K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr') + punto(K, -5, -2, 'A', -9, 15, 'middle', 'fA'), { x: -5, y: 2 },
          'El reflejo queda al otro lado de la línea resaltada, a la misma distancia y justo al frente.', 'La x sigue en −5 y la y pasa de −2 a 2.')]],
      'Las esquinas de un rectángulo': [['Paso a paso: la cuarta esquina',
        mira('**A, B y C** son tres esquinas seguidas de un rectángulo. Busquemos la cuarta, **D**, copiando un lado.',
          esquinas, { b: 0, c: 0, d: 0, e: 0 }, 210, [
            ['A está en (4, −3), B en (4, 2) y C en (−1, 2).', {}],
            ['De B hasta A se bajan 5 cuadros, sin moverse de lado.', { b: 1 }, '$2 - 5 = -3$'],
            ['El lado de enfrente es igual: desde C también se bajan 5.', { c: 1 }],
            ['Bajando 5 desde (−1, 2) se llega a D, en (−1, −3).', { d: 1 }, '$D = (-1, -3)$'],
            ['Fíjate: D tiene la x de C y la y de A.', {}],
            ['Comprueba: de A a D se caminan 5 de lado, igual que de B a C.', { e: 1 }],
          ], 'Los lados opuestos de un rectángulo son iguales: repite desde C el camino de B a A.'),
        mapa('A, B y C son tres esquinas seguidas. Arrastra el punto a la **cuarta esquina**.',
          K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 5, 4, 'A', 8, -7) + punto(K, -2, 4, 'B', -9, -7, 'end') + punto(K, -2, 1, 'C', -9, 14, 'end'),
          { x: 5, y: 1 }, 'Mira cuánto se camina de B a A y haz ese mismo camino desde C.', 'De B a A se avanza 7 a la derecha; desde C se llega a (5, 1).')]],
      'Distancia en una misma línea': [['Paso a paso: cruzar el cero',
        mira('Dos paradas están en **(−2, −4)** y **(−2, 2)**. ¿Cuántas cuadras hay de una a otra?',
          paradas, { d: 0 }, 210, [
            ['Las dos tienen la misma x, −2: están en una misma línea parada.', {}],
            ['Solo cambia la y: una en −4, abajo, y la otra en 2, arriba.', {}],
            ['Desde −4 hasta el cero hay 4 cuadras.', { d: 4 }, '$4$'],
            ['Del cero hasta el 2 hay 2 cuadras más: en total son 6.', { d: 6 }, '$4 + 2 = 6$'],
            ['La cuenta corta es el mayor menos el menor: 2 − (−4).', {}, '$2 - (-4) = 6$'],
            ['Restar un negativo es sumar. Y una distancia nunca es negativa.', {}],
          ], 'Resta el número menor al mayor; si uno es negativo y el otro positivo, los dos tramos se suman.'),
        xpHaz('dibujo', 'Mide la distancia de $(-6, -3)$ a $(5, -3)$: alarga la cinta.',
          { dib: (v, K) => red(K) + (v.d > 0.1 ? K.l(PX(-6), PY(-3), PX(-6 + v.d), PY(-3), 'lg gr') : '') + punto(K, -6, -3, '(−6, −3)', 0, 19, 'middle'),
            v: { d: 0 }, metas: { d: 11 }, alto: 250, manijas: [{ k: 'd', min: 0, max: 12, paso: 1, et: 'largo de la cinta' }], pista: 'Cuenta desde un punto hasta el cero y suma lo que falta hasta el otro.' },
          '6 hasta el cero y 5 más: 5 − (−6) = 11.')]],
      'Más difícil: por las calles y a mitad de camino': [['Paso a paso: el área de un terreno',
        mira('Un terreno tiene esquinas en **(−4, −1)**, **(2, −1)**, **(2, 4)** y **(−4, 4)**, en metros. ¿Cuál es su área?',
          terreno, { l: 0, a: 0, s: 0 }, 210, [
            ['El área es cuántos cuadritos cubre: en un rectángulo, largo por ancho.', {}],
            ['El largo va de x = −4 a x = 2: son 4 más 2, o sea 6.', { l: 1 }, '$2 - (-4) = 6$'],
            ['El ancho va de y = −1 a y = 4: son 1 más 4, o sea 5.', { a: 1 }, '$4 - (-1) = 5$'],
            ['Se multiplican las dos medidas: 6 por 5 son 30 cuadritos.', { s: 1 }, '$6 \\cdot 5 = 30$'],
            ['Cada cuadrito mide 1 m de lado, así que son 30 metros cuadrados.', {}, '$30 \\text{ m}^2$'],
            ['Quien resta sin signos, 4 − 2, saca 2 y mide un lado equivocado.', {}],
          ], 'Halla cada lado restando las x o las y con su signo y después multiplica largo por ancho.'),
        casillas('Otro terreno: $(-1, -3)$, $(6, -3)$, $(6, 5)$ y $(-1, 5)$, en metros. Completa.',
          [[T('largo'), '7'], [T('ancho'), '8'], [T('área en m²'), '56']], ['7', '8', '56', '5', '2', '15'],
          'Para el largo mira las x; para el ancho, las y. Si un lado cruza el cero, suma los dos tramos.', '6 − (−1) = 7, 5 − (−3) = 8 y 7 · 8 = 56.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes en el plano.',
          errores, cuatro([['(5, 1): 5 hacia arriba', '(5, 1): 5 de lado'], ['de −3 a 2 hay 1', 'de −3 a 2 hay 5'], ['mover desde (0, 0)', 'mover desde el punto'], ['espejo x: cambia x', 'espejo x: cambia y']]), 226, [
            ['Error 1: leer el primer número como altura. El primero va de lado.', { f1: 1 }],
            ['Error 2: restar sin signos. Entre −3 y 2 se suman los dos tramos.', { f2: 1 }],
            ['Error 3: contar una traslación desde el origen. Se cuenta desde el punto.', { f3: 1 }],
            ['Error 4: en el espejo del eje x, la x se queda y cambia la y.', { f4: 1 }],
            ['Antes de responder, haz la caminata con el dedo: de lado y luego de alto.', { r: 'primero x, después y' }],
          ], 'Primero x y después y; los pasos se cuentan desde el punto y con su signo.'),
        casillas('Completa.',
          [[T('distancia de x = −5 a x = 1'), '6'], [T('reflejo de (6, 1) en el eje x'), '(6, −1)'], [T('(1, 1) sube 3'), '(1, 4)']], ['6', '(6, −1)', '(1, 4)', '4', '(−6, 1)', '(4, 1)'],
          'Suma los dos tramos si cruzas el cero; el eje x cambia la y; subir cambia la y.', '1 − (−5) = 6; el reflejo es (6, −1) y al subir queda (1, 4).')],
      ],
    },
    practica: {
      'Paso a paso: ubicar con signos': ['ubica-punto'],
      'Paso a paso: deslizar una figura': ['traslada-punto'],
      'Paso a paso: el espejo acostado': ['refleja-punto'],
      'Paso a paso: la cuarta esquina': ['cuarto-vertice'],
      'Paso a paso: cruzar el cero': ['mide-tramo'],
      'Paso a paso: el área de un terreno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cada punto es un par: x de lado, y de alto. Con eso se mueven, reflejan, miden y encierran figuras.',
  });
}
;
//#archivo js/explora-det-icf-ma-proporcion.js
// Lecciones muy detalladas del mundo «icf-ma-proporcion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const dec = x => String(Math.round(x * 10) / 10);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por» y el «entre» salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  // Dos filas de cantidades en columnas; las de arriba aparecen según f y las de abajo según g.
  const tabla = (nx, ny, xs, ys) => (v, K) => {
    const w = 244 / xs.length;
    let h = K.t(170, 22, v.t, 'ta') + K.t(44, 63, nx, 's ta') + K.t(44, 107, ny, 's tg');
    xs.forEach((a, i) => {
      const x = 88 + i * w;
      h += K.r(x + 2, 40, w - 4, 36, 'fc', 6) + K.r(x + 2, 84, w - 4, 36, 'fc', 6);
      h += K.f(clip(v.f - i), caja(K, x + 2, 40, w - 4, 36, a, 'fa')) + (v.f - i < 0.5 ? K.t(x + w / 2, 63, '?', 'tm') : '');
      h += K.f(clip(v.g - i), caja(K, x + 2, 84, w - 4, 36, ys[i], 'fg')) + (v.g - i < 0.5 ? K.t(x + w / 2, 107, '?', 'tm') : '');
    });
    return h + K.t(170, 148, v.r, '') + K.t(170, 174, v.s, 'tg');
  };

  // ============================================================================================ 1 · razones y escalas
  const platos = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach((x, i) => { h += K.c(x, 130, 42, 'fn') + K.t(x, 187, `plato ${i + 1}`, 's tm'); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(44 + i * 23, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(56, 117 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 9, 'fg');
    }
    for (let i = 0; i < 4; i++) h += K.f(v.q, K.r(33 + i * 69, 43, 68, 26, 'fn', 8));
    return h + K.t(170, 212, v.r, 'b tg');
  };
  const grupitos = (v, K) => {
    const g = ent(v.g);
    let h = K.t(20, 24, '12 fichas azules', 's ta', 'start') + K.t(20, 86, '18 fichas doradas', 's tg', 'start');
    [[12, 44, 'fA'], [18, 106, 'fG']].forEach(([n, y, tono]) => {
      for (let i = 0; i < n; i++) h += K.c(30 + i * 16, y, 6, tono);
      for (let k = 0; k < g; k++) h += K.r(22 + k * (n / g) * 16 + 1, y - 12, (n / g) * 16 - 2, 24, 'fn', 8);
    });
    return h + K.t(170, 150, v.r, 'b') + K.t(170, 178, v.s, 'tg');
  };
  const punto = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    const d = String(v.d);
    for (let i = 0; i < 6; i++) h += caja(K, 52 + i * 40, 48, 36, 44, d[i], 'fc', 'b');
    h += K.c(50 + v.p * 40, 100, 6, 'fF') + K.t(50 + v.p * 40, 122, 'punto', 's tf');
    return h + K.t(170, 152, v.r, 'b tg') + K.t(170, 178, v.s, 's tm');
  };
  const jarras = lista => (v, K) => {
    let h = '';
    lista.forEach(([a, b, corto, igual], i) => {
      const x = 10 + i * 66, alto = 90 * a / (a + b);
      let j = K.r(x, 42, 56, 90, 'fa', 6) + K.r(x, 132 - alto, 56, alto, 'fg', 4) + K.t(x + 28, 150, `${a} : ${b}`, 's');
      if (i === 0) j += K.t(x + 28, 28, 'modelo', 's ta');
      j += K.f(clip(v.s - i), K.t(x + 28, 168, `= ${corto}`, 's tg') + (i ? K.t(x + 28, 30, igual ? '✓' : '✗', igual ? 'b to' : 'b tf') : ''));
      h += K.f(clip(v.f - i), j);
    });
    return h + K.t(170, 196, v.r, 's');
  };
  // Barra de partes iguales repartida según la razón r: p = ya partida, k = ver lo que vale cada parte, g1…g3 = total de cada
  // dueño (q = mostrar «¿?» mientras no se sabe), c = cortes marcados.
  const reparto = (r, nombres, vale) => (v, K) => {
    const n = r.reduce((a, b) => a + b, 0), w = 300 / n;
    let h = K.t(170, 16, v.t, 'ta'), acum = 0;
    if (v.p < 0.5) h += K.r(20, 48, 300, 40, 'fc', 5) + K.t(170, 73, v.todo, 'b');
    r.forEach((q, i) => {
      const x = 20 + acum * w, tono = ['fa', 'fg', 'ff'][i], cls = ['ta', 'tg', 'tf'][i], medio = x + q * w / 2;
      if (v.p > 0.5) {
        for (let j = 0; j < q; j++) h += K.r(x + j * w + 1, 48, w - 2, 40, tono, 3) + K.f(v.k, K.t(x + (j + 0.5) * w, 73, String(vale), 's'));
        h += K.l(x + 3, 98, x + q * w - 3, 98, ['la', 'lg', 'lf'][i]) + K.t(medio, 116, nombres[i], `s ${cls}`);
        const f = v[`g${i + 1}`] || 0;
        h += K.f(f, K.t(medio, 140, String(q * vale), `b ${cls}`)) + (f < 0.5 && v.q > 0.5 ? K.t(medio, 140, '¿?', 'tm') : '');
      }
      acum += q;
      if (i < r.length - 1) h += K.f(clip((v.c || 0) - i), K.l(20 + acum * w, 40, 20 + acum * w, 96, 'lf gr') + K.t(20 + acum * w, 36, `corte ${acum * vale}`, 's tf'));
    });
    return h + K.t(170, 170, v.r, 'tg');
  };
  const mapa = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 28, 300, 52, 'fc', 8) + K.l(60, 52, 280, 52, 'lg gr') + K.c(60, 52, 7, 'fA') + K.c(280, 52, 7, 'fG') + K.t(170, 71, '8 cm en el mapa', 's');
    [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'fo']].forEach(([s, tono], i) => { h += K.f(clip(v.f - i), caja(K, 30, 90 + i * 38, 280, 31, s, tono)); });
    return h + K.t(170, 226, v.r, 's tm');
  };

  xpDetalla('icf-ma-proporcion-1', {
    antes: [
      ['Desde cero: repartir y dividir',
        mira('Empecemos desde cero. **Dividir** es repartir en partes iguales. Su signo es ÷ y se lee «entre» o «dividido».',
          platos, { m: 0, q: 0, t: '12 empanadas', r: '' }, 222, [
            ['Hay 12 empanadas y tres platos. Queremos que a cada plato le toque lo mismo.', {}],
            ['Se van poniendo de a una, un plato tras otro, hasta que no quede ninguna.', { m: 1, t: 'repartir en 3 platos' }],
            ['Cada plato recibe 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['Se comprueba con «por», el signo ·: 3 platos de 4 son 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
            ['Dividir también pregunta cuántas veces cabe. En 12 caben cuatro grupos de 3.', { m: 0, q: 1, t: '¿cuántas veces cabe 3?', r: '4 veces' }],
          ], 'Dividir es repartir en partes iguales o contar cuántas veces cabe un número en otro.'),
        casillas('Hay 30 colores para repartir por igual entre 5 niños. Completa las dos cuentas.',
          [['colores para cada niño', '6'], ['los 5 niños juntan', '30']], ['6', '30', '25', '35', '5'],
          'Busca el número que, repetido 5 veces, llega a 30.', '30 ÷ 5 = 6, y se comprueba con 5 · 6 = 30.')],
      ['Grupos iguales con dos colores',
        mira('Con **dos** cantidades se pueden armar grupos iguales. El signo **:** las escribe juntas y se lee «a».',
          grupitos, { g: 0, r: '12 : 18', s: 'se lee «12 a 18»' }, 192, [
            ['Tienes 12 fichas azules y 18 doradas. Se escribe 12 : 18, en ese orden.', {}, '$12 : 18$'],
            ['Armemos 2 grupos iguales: cada uno lleva 6 azules y 9 doradas.', { g: 2, r: '6 : 9', s: 'dos grupos iguales' }, '$12 \\div 2 = 6$'],
            ['Con 6 grupos, en cada uno quedan 2 azules y 3 doradas.', { g: 6, r: '2 : 3', s: 'seis grupos iguales' }, '$18 \\div 6 = 3$'],
            ['Quiere decir lo mismo: por cada 2 azules hay 3 doradas.', { s: 'por cada 2 azules, 3 doradas' }, '$12 : 18 = 2 : 3$'],
            ['Eso es simplificar: dividir los dos números entre el mismo número.', { s: 'simplificar: dividir los dos' }],
            ['Como 2 y 3 ya no se dividen entre un mismo número, ahí se para.', { s: '2 : 3 es la forma más corta' }],
          ], 'Simplificar es dividir los dos números entre el mismo, hasta que no se pueda más.'),
        casillas('Simplifica cada pareja hasta la forma más corta.',
          [['20 : 35', '4 : 7'], ['21 : 14', '3 : 2'], ['16 : 4', '4 : 1']], ['4 : 7', '3 : 2', '4 : 1', '1 : 4', '7 : 4'],
          'Divide los dos entre el número más grande que sirva a ambos. No cambies el orden.', '20 : 35 entre 5, 21 : 14 entre 7 y 16 : 4 entre 4.')],
    ],
    previo: {
      'Desde cero: unidades de medida': [['Por 10, por 100 y por 1 000',
        mira('Antes de cambiar medidas: multiplicar por **10, 100 o 1 000** mueve el punto, que separa los enteros de los pedazos.',
          punto, { d: '004200', p: 3, t: 'el número 4.2', r: '4.2', s: 'los ceros de las puntas no cambian nada' }, 190, [
            ['En 4.2 hay 4 enteros y 2 décimas. Los ceros de las puntas sobran.', {}, '$4.2$'],
            ['Por 10, el punto pasa un lugar a la derecha: 42.', { p: 4, t: '4.2 · 10', r: '42', s: '' }, '$4.2 \\cdot 10 = 42$'],
            ['Por 100 son dos lugares, tantos como ceros: 420.', { p: 5, t: '4.2 · 100', r: '420' }, '$4.2 \\cdot 100 = 420$'],
            ['Dividir hace lo contrario. Miremos 6 700, con el punto al final.', { d: '006700', p: 6, t: 'el número 6 700', r: '6 700' }],
            ['Entre 100 el punto pasa dos lugares a la izquierda: 67.', { p: 4, t: '6 700 ÷ 100', r: '67' }, '$6\\,700 \\div 100 = 67$'],
            ['Entre 1 000 son tres lugares: queda 6.7.', { p: 3, t: '6 700 ÷ 1 000', r: '6.7' }, '$6\\,700 \\div 1\\,000 = 6.7$'],
          ], 'Multiplicar mueve el punto a la derecha y dividir, a la izquierda: tantos lugares como ceros.'),
        casillas('Mueve el punto y escribe cada resultado.',
          [['7.4 · 100', '740'], ['930 ÷ 100', '9.3'], ['5 100 ÷ 1 000', '5.1']], ['740', '74', '9.3', '93', '5.1', '51'],
          'Cuenta los ceros y decide hacia qué lado va el punto.', '7.4 · 100 = 740, 930 ÷ 100 = 9.3 y 5 100 ÷ 1 000 = 5.1.')]],
    },
    luego: {
      'Comparar dividiendo': [['Paso a paso: ¿saben igual?',
        mira('Una pintura lleva **6** de amarillo por **8** de azul. ¿Qué tarros dan el **mismo color**? Se simplifica y se compara.',
          jarras([[6, 8, '3 : 4', true], [9, 12, '3 : 4', true], [15, 20, '3 : 4', true], [7, 9, '7 : 9', false], [8, 6, '4 : 3', false]]),
          { f: 1, s: 0, r: 'primero amarillo, después azul' }, 208, [
            ['El modelo es 6 : 8. Dividiendo los dos entre 2 queda 3 : 4.', { s: 1 }, '$6 : 8 = 3 : 4$'],
            ['En 9 : 12 se divide entre 3 y sale 3 : 4. Mismo color.', { f: 2, s: 2 }, '$9 : 12 = 3 : 4$'],
            ['En 15 : 20 se divide entre 5. También es 3 : 4.', { f: 3, s: 3 }, '$15 : 20 = 3 : 4$'],
            ['7 : 9 es el modelo con 1 más en cada uno. El signo ≠ se lee «no es igual».', { f: 4, s: 4, r: 'sumar lo mismo cambia el color' }, '$7 : 9 \\ne 3 : 4$'],
            ['8 : 6 usa los mismos números al revés: da 4 : 3, otro color.', { f: 5, s: 5, r: 'el orden importa' }, '$8 : 6 = 4 : 3$'],
            ['Revisa todos los tarros: solo sirven los que dan 3 : 4.', { r: 'iguales: los que dan 3 : 4' }],
          ], 'Dos mezclas quedan iguales si al simplificarlas dan la misma razón y en el mismo orden.'),
        toca('Una mezcla va en razón **10 : 4**. Toca la que queda **igual**.', ['15 : 6', '12 : 6', '4 : 10', '13 : 7'], 0,
          'Simplifica el modelo y después cada opción. Cuida el orden.', '10 : 4 es 5 : 2, y 15 : 6 entre 3 también es 5 : 2.')]],
      'Partes iguales': [['Paso a paso: una mezcla completa',
        mira('Ahora piden una cantidad **total**. Una masa lleva **7** tazas de harina por cada **2** de azúcar y se necesitan **45** tazas.',
          reparto([7, 2], ['harina', 'azúcar'], 5), { p: 0, k: 0, g1: 0, g2: 0, q: 1, c: 0, t: '45 tazas en razón 7 : 2', todo: '45 tazas', r: '' }, 182, [
            ['El total es todo junto: harina más azúcar suman 45 tazas.', { r: 'total: 45' }],
            ['Un grupo tiene 7 y 2: son 9 partes iguales.', { p: 1, r: '7 + 2 = 9 partes' }, '$7 + 2 = 9$'],
            ['Las 45 tazas se reparten entre las 9 partes: cada una vale 5.', { k: 1, r: '45 ÷ 9 = 5' }, '$45 \\div 9 = 5$'],
            ['La harina tiene 7 partes: 7 · 5 son 35 tazas.', { g1: 1, r: '7 · 5 = 35' }, '$7 \\cdot 5 = 35$'],
            ['El azúcar tiene 2 partes: 2 · 5 son 10 tazas.', { g2: 1, r: '2 · 5 = 10' }, '$2 \\cdot 5 = 10$'],
            ['Comprueba: 35 y 10 suman 45. Si no diera el total, algo falló.', { r: '35 + 10 = 45' }, '$35 + 10 = 45$'],
          ], 'Suma los números de la razón, divide el total entre esa suma y multiplica por cada número.'),
        casillas('Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos.',
          [['partes iguales', '11'], ['vasos en una parte', '5'], ['vasos de agua', '30'], ['vasos de jugo', '25']], ['11', '5', '30', '25', '6', '9'],
          'Primero junta las partes. Después reparte los 55 vasos.', '6 + 5 = 11 partes de 5: 30 de agua y 25 de jugo.')],
      ['Paso a paso: tres partes y dos cortes',
        mira('Con **tres** partes es igual. Se reparten **90** minutos de radio en razón **2 : 3 : 4** y se marcan **dos cortes**.',
          reparto([2, 3, 4], ['música', 'noticias', 'charla'], 10), { p: 0, k: 0, g1: 0, g2: 0, g3: 0, q: 0, c: 0, t: '90 minutos en razón 2 : 3 : 4', todo: '90 minutos', r: '' }, 182, [
            ['La barra es todo el tiempo. Con 2 : 3 : 4 hay 9 partes.', { p: 1, r: '2 + 3 + 4 = 9' }, '$2 + 3 + 4 = 9$'],
            ['Cada parte vale 90 entre 9: son 10 minutos.', { k: 1, r: '90 ÷ 9 = 10' }, '$90 \\div 9 = 10$'],
            ['Los tres tramos miden 20, 30 y 40 minutos, en ese orden.', { g1: 1, g2: 1, g3: 1, r: 'tramos: 20, 30 y 40' }],
            ['Un corte es el punto donde acaba un tramo. El primero va en 20.', { c: 1, r: 'primer corte: 20' }],
            ['El segundo se cuenta desde el comienzo: 20 más 30 da 50.', { c: 2, r: '20 + 30 = 50' }, '$20 + 30 = 50$'],
            ['No va en 30. Y del 50 al 90 quedan los 40 del último.', { r: '90 − 50 = 40' }, '$90 - 50 = 40$'],
          ], 'Los cortes se miden desde el comienzo: el segundo es la suma de los dos primeros tramos.'),
        casillas('Se reparten **70** kilómetros de una carrera en razón **3 : 1 : 3**.',
          [['una parte', '10'], ['primer corte', '30'], ['segundo corte', '40']], ['10', '30', '40', '70', '7'],
          'Cuenta las partes. El segundo corte incluye lo que va antes de él.', '70 ÷ 7 = 10: tramos 30, 10 y 30; cortes en 30 y 40.')],
      ['Paso a paso: partir de una parte',
        mira('A veces no dan el total sino **lo de una persona**. Tres hermanas ahorran en razón **5 : 2 : 3** y Bea puso **14** mil.',
          reparto([5, 2, 3], ['Ana', 'Bea', 'Cami'], 7), { p: 1, k: 0, g1: 0, g2: 0, g3: 0, q: 1, c: 0, t: 'Ana, Bea y Cami: 5 : 2 : 3', todo: '', r: '' }, 182, [
            ['El orden manda: a Ana le tocan 5 partes, a Bea 2 y a Cami 3.', {}],
            ['Los 14 mil de Bea son solo sus 2 partes.', { g2: 1, r: 'Bea: 2 partes = 14' }],
            ['Por eso se divide entre 2, no entre 10. Cada parte vale 7.', { k: 1, r: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
            ['Con el valor de una parte salen las demás. Ana: 5 · 7 = 35.', { g1: 1, r: '5 · 7 = 35' }, '$5 \\cdot 7 = 35$'],
            ['Cami: 3 · 7 = 21 mil pesos.', { g3: 1, r: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
            ['El total es la suma de las tres: 70 mil.', { r: '35 + 14 + 21 = 70' }, '$35 + 14 + 21 = 70$'],
          ], 'Si dan lo de uno, divídelo entre SU número de la razón; así sale cuánto vale una parte.'),
        casillas('Dani, Eli y Fer aportan en razón **2 : 3 : 4**. **Fer** puso **20** mil.',
          [['una parte', '5'], ['puso Dani', '10'], ['puso Eli', '15'], ['total', '45']], ['5', '10', '15', '45', '20', '9'],
          'Fer es la tercera persona: mira cuántas partes le tocan.', '20 ÷ 4 = 5: Dani 10, Eli 15 y en total 45 mil.')]],
      'La escala': [['Paso a paso: del mapa a los kilómetros',
        mira('Un mapa está a escala **1 : 25 000** y dos pueblos quedan a **8 cm**. Vamos de centímetros a kilómetros en tres pasos.',
          mapa, { f: 0, t: 'escala 1 : 25 000', a: '8 · 25 000 = 200 000 cm', b: '200 000 ÷ 100 = 2 000 m', c: '2 000 ÷ 1 000 = 2 km', r: '' }, 236, [
            ['1 : 25 000 dice que 1 cm del mapa son 25 000 cm de verdad.', { r: '1 cm → 25 000 cm' }],
            ['Son 8 cm, así que se repite 8 veces: 200 000 cm.', { f: 1, r: 'paso 1: multiplicar' }, '$8 \\cdot 25\\,000 = 200\\,000$'],
            ['Cada 100 cm hacen 1 metro. Se divide entre 100.', { f: 2, r: 'paso 2: a metros' }, '$200\\,000 \\div 100 = 2\\,000$'],
            ['Cada 1 000 metros hacen 1 kilómetro. Se divide entre 1 000.', { f: 3, r: 'paso 3: a kilómetros' }, '$2\\,000 \\div 1\\,000 = 2$'],
            ['La distancia real es 2 km. La flecha → quiere decir «equivale a».', { r: '8 cm → 2 km' }],
          ], 'Multiplica los centímetros por la escala, divide entre 100 para metros y entre 1 000 para kilómetros.'),
        casillas('Escala **1 : 40 000**. En el mapa hay **9 cm** entre dos fincas.',
          [['centímetros reales', '360 000'], ['metros', '3 600'], ['kilómetros', '3.6']], ['360 000', '36 000', '3 600', '360', '3.6', '36'],
          'Primero multiplica. Después divide dos veces, una por cada cambio de unidad.', '9 · 40 000 = 360 000 cm, que son 3 600 m o 3.6 km.')]],
      'Más difícil: la parte y el total': [['Paso a paso: escribir la solución',
        mira('Un reparto se puede **escribir en cuatro renglones**. Una pintura mezcla rojo y blanco en razón **4 : 5**: se quieren **63** litros.',
          tablero([['partes', '4 + 5 = 9'], ['una parte', '63 ÷ 9 = 7'], ['rojo', '4 · 7 = 28', 'ff'], ['blanco', '5 · 7 = 35', 'fg']]),
          { f: 0, t: 'rojo : blanco = 4 : 5, 63 litros', r: '' }, 232, [
            ['Primer renglón: cuántas partes iguales hay en total.', { f: 1 }, '$4 + 5 = 9$'],
            ['Segundo renglón: cuántos litros vale cada parte.', { f: 2 }, '$63 \\div 9 = 7$'],
            ['Tercer renglón: el rojo tiene 4 partes de 7 litros.', { f: 3 }, '$4 \\cdot 7 = 28$'],
            ['Cuarto renglón: el blanco tiene 5 partes de 7 litros.', { f: 4 }, '$5 \\cdot 7 = 35$'],
            ['Cada renglón usa uno anterior. Al final comprueba que la suma dé el total.', { r: '28 + 35 = 63' }, '$28 + 35 = 63$'],
          ], 'Orden fijo: contar partes, hallar una parte y multiplicar por lo de cada color.'),
        casillas('Naranja y verde van en razón **5 : 3** y se quieren **48** litros. Llena los renglones.',
          [['partes en total', '8'], ['una parte', '6'], ['naranja', '30'], ['verde', '18']], ['8', '6', '30', '18', '15', '16'],
          'Sigue el mismo orden de los cuatro renglones.', '5 + 3 = 8; 48 ÷ 8 = 6; naranja 30 y verde 18.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con razones y escalas. Revisa cada uno antes de seguir.',
          errores, { m1: '2 : 5 igual a 3 : 6', b1: '2 : 5 igual a 4 : 10', f1: 0, m2: '42 en 2 : 5, ÷ 2', b2: '42 en 2 : 5, ÷ 7', f2: 0, m3: '500 cm son 50 m', b3: '500 cm son 5 m', f3: 0, m4: 'escala: 3 + 200', b4: 'escala: 3 · 200', f4: 0 }, 196, [
            ['Error 1: sumar lo mismo a los dos. La razón se conserva al multiplicar.', { f1: 1 }, '$2 : 5 = 4 : 10$'],
            ['Error 2: dividir el total entre un solo número de la razón.', { f2: 1 }],
            ['Con 2 : 5 hay 7 partes, así que 42 se divide entre 7.', {}, '$42 \\div 7 = 6$'],
            ['Error 3: pasar mal de centímetros a metros. Se divide entre 100.', { f3: 1 }, '$500 \\div 100 = 5$'],
            ['Error 4: sumar la escala. En escala 1 : 200 cada centímetro se multiplica.', { f4: 1 }, '$3 \\cdot 200 = 600$'],
            ['Un truco: el resultado debe tener sentido. Una sala no mide kilómetros.', {}],
          ], 'Multiplica para conservar la razón, divide entre todas las partes y revisa las unidades.'),
        casillas('Resuelve sin caer en las trampas.',
          [['partes en 4 : 7', '11'], ['900 cm en metros', '9'], ['plano 1 : 100, 6 cm, en metros', '6']], ['11', '7', '9', '90', '6', '600'],
          'Para las partes, suma. Para las unidades, divide entre 100.', '4 + 7 = 11; 900 cm = 9 m; 6 · 100 = 600 cm = 6 m.')]],
    },
    practica: {
      'Paso a paso: ¿saben igual?': ['mismo-sabor'],
      'Paso a paso: una mezcla completa': ['mezcla-total'],
      'Paso a paso: tres partes y dos cortes': ['corta-reparto'],
      'Paso a paso: partir de una parte': ['una-parte'],
      'Paso a paso: del mapa a los kilómetros': ['escala-real'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Dividir y simplificar, comparar mezclas, repartir en partes, usar escalas y revisar unidades.',
  });

  // ============================================================================================ 2 · porcentajes y cambios
  const rejillaCien = (v, K) => {
    const k = ent(v.k);
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(16 + (i % 10) * 15, 14 + Math.floor(i / 10) * 15, 13, 13, i < k ? 'fA' : 'fc', 2);
    return h + K.t(250, 44, v.a, 'B ta') + K.t(250, 92, v.b, 'b') + K.t(250, 134, v.c, 's tg') + K.t(170, 190, v.r, 'tg');
  };
  // ¿Cuántas veces cabe? Tres enteros; p = ver cada uno partido en medios.
  const medios = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) {
      const x = 20 + i * 103;
      h += K.r(x, 40, 94, 38, 'fa', 5) + K.t(x + 47, 98, 'un entero', 's tm');
      if (v.p > 0.5) h += K.l(x + 47, 40, x + 47, 78, 'lg gr') + K.t(x + 24, 64, '0.5', 's') + K.t(x + 71, 64, '0.5', 's');
    }
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  // Barra del total partida en n trozos; k = porcentaje pintado; u = ver cuánto vale cada trozo.
  const tramos = (total, n) => (v, K) => {
    const w = 300 / n, k = Math.max(0, Math.min(100, v.k));
    let h = K.t(170, 24, v.t, 'ta') + K.r(20, 48, 300, 44, 'fc', 3) + K.r(20, 48, 3 * k, 44, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(20 + i * w, 48, 20 + i * w, 92, 'lm');
    for (let i = 0; i < n; i++) h += K.f(v.u, K.t(20 + (i + 0.5) * w, 75, String(total / n), 's'));
    h += K.t(20, 112, '0 %', 's tm', 'start') + K.t(320, 112, '100 %', 's tm', 'end');
    return h + K.t(170, 140, v.r1, 'b') + K.t(170, 168, v.r2, 'tg');
  };
  const piezas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.t(34, 62, '10 %', 's ta') + K.t(34, 122, '1 %', 's tg');
    for (let i = 0; i < 2; i++) h += K.r(66 + i * 92, 40, 82, 36, 'fn d', 8) + K.f(clip(v.a - i), caja(K, 66 + i * 92, 40, 82, 36, '70', 'fa', 'b'));
    for (let i = 0; i < 4; i++) h += K.r(66 + i * 66, 102, 56, 32, 'fn d', 8) + K.f(clip(v.b - i), caja(K, 66 + i * 66, 102, 56, 32, '7', 'fg'));
    return h + K.t(170, 164, v.r1, 'b') + K.t(170, 190, v.r2, 'tg');
  };
  const dosPrecios = (v, K) => {
    const s = v.s || 1.5;
    let h = K.t(170, 22, v.t, 'ta') + K.t(56, 59, 'antes', 's tm', 'end') + K.t(56, 107, 'ahora', 's tm', 'end');
    h += K.r(64, 40, v.a * s, 30, 'fa', 4) + K.t(72 + v.a * s, 60, String(ent(v.a)), '', 'start');
    h += K.r(64, 88, v.b * s, 30, 'fg', 4) + K.t(72 + v.b * s, 108, String(ent(v.b)), '', 'start');
    h += K.l(64 + v.a * s, 34, 64 + v.a * s, v.b < v.a ? 84 : 124, 'lm d');
    return h + K.t(170, 148, v.r1, 'b') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-2', {
    antes: [
      ['Desde cero: partir en cien partes',
        mira('Empecemos desde cero. Un cuadrado partido en **100** cuadritos iguales. «**Por ciento**», signo **%**, quiere decir de cada cien.',
          rejillaCien, { k: 0, a: '', b: '', c: '', r: 'el cuadrado entero: 100 cuadritos' }, 204, [
            ['El cuadrado completo es el total. Pintarlo todo es el 100 %.', { k: 100, a: '100 %', b: '1', c: 'todo' }, '$100\\,\\% = 1$'],
            ['Si pintas 7 cuadritos de los 100, pintaste el 7 %.', { k: 7, a: '7 %', b: '0.07', c: '7 de 100', r: '7 de cada 100' }, '$7\\,\\% = \\tfrac{7}{100}$'],
            ['7/100 se lee «7 de 100»: arriba las partes tomadas y abajo, en cuántas se partió.', {}, '$\\tfrac{7}{100}$'],
            ['Como fracción es 7/100. Como decimal, 0.07: siete centésimas.', { r: '7/100 = 0.07' }, '$\\tfrac{7}{100} = 0.07$'],
            ['La mitad son 50 cuadritos: el 50 % es lo mismo que 1/2.', { k: 50, a: '50 %', b: '1/2', c: '0.50', r: '50/100 = 1/2' }, '$50\\,\\% = \\tfrac{1}{2}$'],
            ['Para simplificar 20/100 divide arriba y abajo entre 20: queda 1/5.', { k: 20, a: '20 %', b: '1/5', c: '0.20', r: '20/100 = 1/5' }, '$\\tfrac{20}{100} = \\tfrac{1}{5}$'],
          ], 'Un porcentaje dice cuántas partes de cien: es una fracción sobre 100 y también un decimal.'),
        casillas('Escribe cada porcentaje de la otra forma que se pide.',
          [['9 % como decimal', '0.09'], ['75 % como fracción', '3/4'], ['60 % como decimal', '0.60']], ['0.09', '0.9', '3/4', '7/5', '0.60', '6.0'],
          'Escribe primero el porcentaje sobre 100. Para la fracción, divide arriba y abajo.', '9/100 = 0.09, 75/100 = 3/4 y 60/100 = 0.60.')],
    ],
    previo: {
      'Del pedazo al total': [['Antes: dividir entre un decimal',
        mira('Pronto habrá que dividir entre un número con punto. Primero la idea: **¿cuántas veces cabe?**',
          medios, { p: 0, t: '3 ÷ 0.5', a: '¿cuántos 0.5 caben en 3?', r: '' }, 188, [
            ['El número 0.5 es medio entero. Preguntamos cuántos medios caben en 3.', {}],
            ['Cada entero tiene 2 medios, así que en 3 caben 6.', { p: 1, a: '3 ÷ 0.5 = 6', r: 'el resultado es mayor que 3' }, '$3 \\div 0.5 = 6$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 5 = 6', r: 'ya no hay punto' }, '$30 \\div 5 = 6$'],
            ['Con dos cifras tras el punto se multiplica por 100. Mira 8 ÷ 0.25.', { a: '8 ÷ 0.25 = 800 ÷ 25', r: 'los dos por 100' }, '$8 \\div 0.25 = 800 \\div 25$'],
            ['800 ÷ 25 es 32, porque 32 · 25 vuelve a dar 800.', { a: '800 ÷ 25 = 32', r: '32 · 25 = 800' }, '$800 \\div 25 = 32$'],
          ], 'Para dividir entre un decimal, multiplica los dos números por 10 o por 100 hasta quitar el punto.'),
        casillas('Quita el punto y divide.',
          [['12 ÷ 0.4', '30'], ['7 ÷ 0.35', '20']], ['30', '3', '20', '2', '48'],
          'Multiplica los dos números por 10 o por 100, según las cifras tras el punto.', '120 ÷ 4 = 30 y 700 ÷ 35 = 20.')]],
      'Los cambios multiplican': [['Un cambio es un factor',
        mira('Un **factor** es un número que multiplica. Todo aumento o descuento se puede escribir como **un solo factor**.',
          dosPrecios, { a: 50, b: 50, t: 'un precio de 50 mil', r1: '', r2: '' }, 190, [
            ['El precio de antes es el 100 %, o sea el factor 1.', { r1: '100 % → 1' }],
            ['Si sube 30 %, pagas 130 %: el factor es 1.30.', { b: 65, t: 'sube 30 %', r1: '130 % → 1.30' }, '$100\\,\\% + 30\\,\\% = 130\\,\\%$'],
            ['Para 50 · 1.3 haz 50 · 13 = 650 y divide entre 10: son 65.', { r1: '50 · 13 = 650', r2: '650 ÷ 10 = 65' }, '$50 \\cdot 1.3 = 65$'],
            ['Si baja 30 %, pagas 70 %: el factor es 0.70.', { b: 35, t: 'baja 30 %', r1: '70 % → 0.70', r2: '' }, '$100\\,\\% - 30\\,\\% = 70\\,\\%$'],
            ['Entonces 50 · 0.7: haz 50 · 7 = 350 y divide entre 10.', { r1: '50 · 7 = 350', r2: '350 ÷ 10 = 35' }, '$50 \\cdot 0.7 = 35$'],
          ], 'Si sube, el factor es 1 más el porcentaje en decimal; si baja, 1 menos ese decimal.'),
        casillas('Escribe el factor que corresponde a cada cambio.',
          [['sube 8 %', '1.08'], ['baja 40 %', '0.60'], ['sube 55 %', '1.55']], ['1.08', '1.8', '0.60', '1.40', '1.55', '0.55'],
          'Piensa qué porcentaje del precio de antes terminas pagando.', '108 %, 60 % y 155 % se escriben 1.08, 0.60 y 1.55.')],
      ['Paso a paso: un precio que sube',
        mira('Una chaqueta de **60** mil **sube 15 %**. Hallemos hasta dónde se estira la barra del precio nuevo.',
          dosPrecios, { a: 60, b: 60, t: '60 mil, sube 15 %', r1: '', r2: '' }, 190, [
            ['El 10 % de 60 es 60 ÷ 10: son 6 mil.', { r1: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['El 5 % es la mitad de eso: 3 mil.', { r1: '5 % de 60 = 3' }, '$6 \\div 2 = 3$'],
            ['El 15 % junta los dos: 9 mil. Ese es el aumento.', { r1: 'aumento: 6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['El precio nuevo es el de antes más el aumento: 69 mil.', { b: 69, r1: '60 + 9 = 69', r2: 'la barra pasa a 69' }, '$60 + 9 = 69$'],
            ['Con factor sale igual: 60 · 1.15 = 69.', { r2: '60 · 1.15 = 69' }, '$60 \\cdot 1.15 = 69$'],
            ['El 9 es solo el pedazo que se pasa. La barra nueva llega a 69.', { r1: 'no es 9: es 69' }],
          ], 'Precio nuevo: halla el aumento y súmalo al precio de antes, o multiplica por el factor.'),
        xpHaz('dibujo', 'Un morral de **140** mil **sube 25 %**. Estira la barra de «ahora» hasta el precio nuevo.',
          { dib: (v, K) => dosPrecios({ a: 140, b: v.b, s: 1.2, t: '140 mil, sube 25 %', r1: '', r2: '' }, K), v: { b: 140 }, metas: { b: 175 }, alto: 210,
            manijas: [{ k: 'b', min: 100, max: 180, paso: 5, et: 'precio nuevo' }], pista: 'El 25 % es la cuarta parte. Súmala al precio de antes.' },
          '140 ÷ 4 = 35 y 140 + 35 = 175 mil.')]],
    },
    luego: {
      'De cada cien': [['Paso a paso: arrastrar un porcentaje',
        mira('En un vivero hay **40** plantas y el **65 %** ya dio flor. ¿Hasta qué número se arrastra la barra?',
          tramos(40, 10), { k: 0, u: 0, t: '65 % de 40 plantas', r1: '', r2: '' }, 182, [
            ['La barra completa son las 40 plantas: el 100 %.', { r1: 'total: 40' }],
            ['Partida en 10 trozos, cada uno es el 10 % y vale 4.', { u: 1, r1: '10 % de 40 = 4' }, '$40 \\div 10 = 4$'],
            ['Seis trozos forman el 60 %: 6 · 4 = 24 plantas.', { k: 60, r1: '60 % = 24' }, '$6 \\cdot 4 = 24$'],
            ['Falta un 5 %: medio trozo, que vale 2 plantas.', { k: 65, r1: '5 % = 2' }, '$4 \\div 2 = 2$'],
            ['En total 24 + 2 = 26. La barra se arrastra hasta 26.', { r2: '65 % de 40 = 26' }, '$24 + 2 = 26$'],
            ['Revisa: 65 % pasa de la mitad, y 26 pasa de 20.', { r1: 'tiene sentido' }],
          ], 'Halla el 10 % y el 5 % del total; súmalos hasta completar el porcentaje pedido.'),
        xpHaz('dibujo', 'Hay **120** cajas y se vendió el **15 %**. Arrastra hasta **cuántas cajas** se vendieron.',
          { dib: (v, K) => tramos(120, 10)({ k: v.x / 1.2, u: 0, t: '15 % de 120 cajas', r1: `${ent(v.x)} cajas`, r2: '' }, K), v: { x: 0 }, metas: { x: 18 }, alto: 210,
            manijas: [{ k: 'x', min: 0, max: 60, paso: 2, et: 'cajas' }], pista: 'Calcula el 10 % de 120 y la mitad de eso.' },
          '10 % son 12 y 5 % son 6: en total 18 cajas.')],
      ['Paso a paso: armar con piezas',
        mira('Un porcentaje se arma con **piezas**: unas del **10 %** y otras del **1 %**. Hagamos el **24 %** de **700**.',
          piezas, { a: 0, b: 0, t: '24 % de 700', r1: '', r2: '' }, 204, [
            ['Una pieza del 10 % es el total entre 10: vale 70.', { a: 1, r1: '10 % = 700 ÷ 10 = 70' }, '$700 \\div 10 = 70$'],
            ['Una pieza del 1 % es el total entre 100: vale 7.', { b: 1, r1: '1 % = 700 ÷ 100 = 7' }, '$700 \\div 100 = 7$'],
            ['En 24 hay dos dieces: se toman dos piezas de 70.', { a: 2, r1: '20 % = 70 + 70 = 140' }, '$2 \\cdot 70 = 140$'],
            ['Y quedan cuatro unos: cuatro piezas de 7.', { b: 4, r1: '4 % = 4 · 7 = 28' }, '$4 \\cdot 7 = 28$'],
            ['Todo junto: 140 más 28 son 168.', { r2: '24 % de 700 = 168' }, '$140 + 28 = 168$'],
            ['Una pieza grande, como el 50 %, que vale 350, aquí se pasa.', { r1: '50 % = 350: demasiado' }],
          ], 'Separa el porcentaje en dieces y unos; cada diez es una pieza del 10 % y cada uno, del 1 %.'),
        xpHaz('fichas', 'Pon las **cuatro** piezas que arman el **13 %** de **900**.',
          { slots: [{ x: 170, y: 40, w: 240, h: 54, n: 4, et: 'cuatro piezas' }], fichas: ['450', '180', '90', '9', '9', '9'], meta: [['90', '9', '9', '9']], alto: 96, pista: 'En 13 hay un diez y tres unos. Mira cuánto vale cada uno.' },
          '90 es el 10 % y tres veces 9 es el 3 %: suman 117.')],
      ['Paso a paso: ¿qué porcentaje es?',
        mira('Ahora al revés: dan la **parte** y el **total**, y piden el porcentaje. En un club de **60** personas, **21** nadan.',
          tramos(60, 10), { k: 0, u: 0, t: '21 de 60 personas', r1: '', r2: '' }, 182, [
            ['El total, 60, es el 100 %. Cada décimo vale 6 personas.', { u: 1, r1: '10 % = 60 ÷ 10 = 6' }, '$60 \\div 10 = 6$'],
            ['Tres trozos son 18 personas: ya llevamos el 30 %.', { k: 30, r1: '30 % = 18 personas' }, '$3 \\cdot 6 = 18$'],
            ['Para 21 faltan 3: medio trozo, que es el 5 %.', { k: 35, r1: '3 personas = 5 %' }, '$21 - 18 = 3$'],
            ['Entonces las 21 personas son 30 % más 5 %: el 35 %.', { r2: '21 de 60 = 35 %' }, '$30 + 5 = 35$'],
            ['Otro camino: 21/60, dividiendo arriba y abajo entre 3, es 7/20.', { r1: '21/60 = 7/20' }, '$\\tfrac{21}{60} = \\tfrac{7}{20}$'],
            ['Multiplica arriba y abajo por 5: 35/100, o sea 35 %.', { r1: '7/20 = 35/100' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
          ], 'Para hallar el porcentaje, cuenta cuántos 10 % y 5 % caben en la parte, o lleva la fracción a base 100.'),
        xpHaz('dibujo', 'De **120** pasajeros, **66** van sentados. Arrastra hasta el **porcentaje**.',
          { dib: (v, K) => tramos(120, 10)({ k: v.k, u: 1, t: '66 de 120 pasajeros', r1: `${ent(v.k)} %`, r2: '' }, K), v: { k: 0 }, metas: { k: 55 }, alto: 210,
            manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'porcentaje' }], pista: 'Cada trozo vale 12 pasajeros. Cuenta cuántos trozos caben en 66.' },
          'Cinco trozos son 60 y faltan 6, medio trozo: 55 %.')]],
      'Del pedazo al total': [['Paso a paso: hallar el total',
        mira('**42** sillas rojas son el **35 %** de las sillas de un teatro. ¿Cuántas sillas hay en **total**?',
          tramos(120, 20), { k: 0, u: 0, t: '42 sillas son el 35 %', r1: '', r2: '' }, 182, [
            ['Esta vez el total no se conoce. Solo sabes cuánto es el 35 %.', { k: 35, r1: '35 % = 42' }],
            ['Parte la barra en trozos de 5 %. El 35 % son siete trozos.', { r1: '35 ÷ 5 = 7 trozos' }, '$35 \\div 5 = 7$'],
            ['Los siete trozos valen 42, así que cada uno vale 6.', { u: 1, r1: '42 ÷ 7 = 6' }, '$42 \\div 7 = 6$'],
            ['La barra completa, el 100 %, tiene 20 trozos de 5 %.', { k: 100, r1: '100 ÷ 5 = 20 trozos' }, '$100 \\div 5 = 20$'],
            ['El total es 20 trozos de 6: 120 sillas.', { r2: '20 · 6 = 120' }, '$20 \\cdot 6 = 120$'],
            ['Comprueba: el 35 % de 120 es 36 más 6, o sea 42.', { k: 35, r1: '36 + 6 = 42' }, '$36 + 6 = 42$'],
          ], 'Halla cuánto vale el 5 % a partir de la parte y multiplica por 20 para tener el total.'),
        casillas('**22** niños son el **55 %** de un grupo. Halla el total.',
          [['trozos de 5 % en 55 %', '11'], ['niños en un trozo', '2'], ['total del grupo', '40']], ['11', '2', '40', '20', '55', '12'],
          'Divide 55 entre 5. Después reparte los 22 niños entre esos trozos.', '11 trozos de 2 niños; 20 trozos son 40 niños.')]],
      'Más difícil: el porcentaje de un porcentaje': [['Paso a paso: rebaja y envío',
        mira('Un ventilador vale **600** mil. Le hacen **10 %** de descuento y al precio rebajado le suman **5 %** de envío.',
          tablero([['descuento', '0.10 · 600 = 60'], ['rebajado', '600 − 60 = 540'], ['envío', '0.05 · 540 = 27'], ['se paga', '540 + 27 = 567', 'fo']]),
          { f: 0, t: '600 mil: baja 10 % y sube 5 %', r: '' }, 232, [
            ['Primero el descuento: 10 % de 600 son 60 mil.', { f: 1 }, '$0.10 \\cdot 600 = 60$'],
            ['El precio rebajado es lo de antes menos el descuento.', { f: 2 }, '$600 - 60 = 540$'],
            ['El envío se calcula sobre 540, no sobre 600. Son 27.', { f: 3 }, '$0.05 \\cdot 540 = 27$'],
            ['Se paga el precio rebajado más el envío: 567 mil.', { f: 4 }, '$540 + 27 = 567$'],
            ['Quitar solo un 5 % a 600 daría 570. No es lo mismo.', { r: '567, no 570' }, '$567 \\ne 570$'],
          ], 'En cambios seguidos, cada porcentaje se calcula sobre el valor que dejó el paso anterior.'),
        casillas('Un mueble de **400** mil tiene **25 %** de descuento; luego suman **10 %** de armado.',
          [['descuento', '100'], ['rebajado', '300'], ['armado', '30'], ['se paga', '330']], ['100', '300', '30', '330', '40', '340'],
          'El segundo porcentaje se saca del precio ya rebajado.', '400 − 100 = 300; el 10 % de 300 es 30: se pagan 330.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con porcentajes. Míralos despacio.',
          errores, { m1: '15 % de 80 es 65', b1: '15 % de 80 es 12', f1: 0, m2: '12 de 48 es 12 %', b2: '12 de 48 es 25 %', f2: 0, m3: 'total: 18 · 0.3', b3: 'total: 18 ÷ 0.3', f3: 0, m4: '+50, −50 %: 100', b4: '+50, −50 %: 75', f4: 0 }, 196, [
            ['Error 1: restar el porcentaje. El 15 % de 80 se multiplica: 12.', { f1: 1 }, '$0.15 \\cdot 80 = 12$'],
            ['Error 2: creer que la parte ya es el porcentaje. Compárala con el total.', { f2: 1 }, '$\\tfrac{12}{48} = \\tfrac{1}{4}$'],
            ['Error 3: multiplicar cuando 18 es el 30 % y se busca el total.', { f3: 1 }, '$18 \\div 0.3 = 60$'],
            ['Error 4: creer que subir y bajar lo mismo deja el precio igual.', { f4: 1 }],
            ['100 sube 50 % y queda en 150; la mitad de 150 es 75.', {}, '$150 \\cdot 0.5 = 75$'],
            ['Quedan 25 menos que al inicio: el precio final es 25 % menor.', {}, '$100 - 75 = 25$'],
          ], 'El porcentaje multiplica a su total; subir y bajar el mismo porcentaje deja un precio menor.'),
        casillas('Resuelve sin caer en las trampas.',
          [['25 % de 36', '9'], ['30 es el 60 %: total', '50'], ['100 sube 30 % y baja 30 %', '91']], ['9', '11', '50', '18', '91', '100'],
          'La segunda pide el total: divide. En la tercera, la bajada se saca del precio ya subido.', '9; 30 ÷ 0.6 = 50 y 130 · 0.7 = 91.')]],
    },
    practica: {
      'Paso a paso: arrastrar un porcentaje': ['parte-barra'],
      'Paso a paso: armar con piezas': ['piezas-diez'],
      'Paso a paso: ¿qué porcentaje es?': ['porcentaje-barra'],
      'Paso a paso: hallar el total': ['total-barra'],
      'Paso a paso: un precio que sube': ['precio-nuevo'],
      'Paso a paso: rebaja y envío': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'De cada cien, piezas del 10 % y del 1 %, hallar el total, factores y cambios uno tras otro.',
  });

  // ============================================================================================ 3 · regla de tres
  const unoymedio = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) h += K.r(26 + i * 96, 40, 92, 38, 'fc', 4) + K.t(72 + i * 96, 96, 'un entero', 's tm');
    h += K.f(v.p, K.r(28, 43, 140, 32, 'fa', 4) + K.t(98, 64, '1.5', 'b') + K.r(172, 43, 140, 32, 'fg', 4) + K.t(242, 64, '1.5', 'b'));
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  const trabajo = (v, K) => {
    const u = 16, a = v.a, b = v.b, y = 180;
    let h = K.t(170, 20, v.t, 'ta') + K.r(70, y - b * u, a * u, b * u, 'fa', 2);
    for (let i = 1; i < a - 0.02; i++) h += K.l(70 + i * u, y - b * u, 70 + i * u, y, 'lm');
    for (let j = 1; j < b - 0.02; j++) h += K.l(70, y - j * u, 70 + a * u, y - j * u, 'lm');
    h += K.t(62, y - b * u / 2 + 4, `${ent(b)} h`, 's tg', 'end') + K.t(70 + a * u / 2, 198, `${ent(a)} bombas`, 's ta');
    return h + K.t(170, 224, v.r, 'tg');
  };
  const equipo = (v, K) => {
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(v.m - i), K.t(84, 61 + i * 29, `sastre ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 5; j++) h += K.f(clip(v.h - j), K.t(115 + j * 45, 34, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(v.m - i) * clip(v.h - j), caja(K, 94 + j * 45, 44 + i * 29, 42, 25, v.p > 0.5 ? '3' : '', 'fa', 's'));
    return h + K.t(170, 214, v.r, 'tg');
  };
  const doble = (v, K) => {
    let h = K.t(90, 22, v.na, 'ta') + K.t(250, 22, v.nb, 'tg');
    h += caja(K, 30, 34, 120, 34, v.a1, 'fa', 'b') + caja(K, 190, 34, 120, 34, v.b1, 'fg', 'b');
    h += K.f(v.f, K.ar(70, 72, 70, 108, 'la gr') + K.t(80, 95, '× 2', 's ta', 'start') + K.ar(230, 72, 230, 108, 'lg gr') + K.t(240, 95, v.op, 's tg', 'start') + caja(K, 30, 112, 120, 34, v.a2, 'fa', 'b') + caja(K, 190, 112, 120, 34, v.b2, 'fg', 'b'));
    return h + K.t(170, 178, v.r, 'b');
  };
  const cruz = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    h += K.f(v.k, K.l(112, 66, 228, 100, 'la gr') + K.l(112, 100, 228, 66, 'lg gr'));
    h += caja(K, 62, 38, 50, 34, v.a, 'fa', 'b') + caja(K, 62, 94, 50, 34, v.b, 'fg', 'b') + caja(K, 228, 38, 50, 34, v.c, 'fg', 'b') + caja(K, 228, 94, 50, 34, v.d, 'fa', 'b');
    h += K.l(58, 83, 116, 83, 'lm') + K.l(224, 83, 282, 83, 'lm') + K.f(1 - v.k, K.t(170, 89, '=', 'B'));
    return h + K.t(170, 158, v.r1, 'b') + K.t(170, 186, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-3', {
    antes: [
      ['Desde cero: dos cosas que cambian juntas',
        mira('Empecemos desde cero. Una **cantidad** es algo que se cuenta o se mide: empanadas, pesos, horas. Miremos dos que van juntas.',
          tabla('empanadas', 'pesos', ['1', '2', '3', '6'], ['2 000', '4 000', '6 000', '12 000']), { f: 1, g: 1, t: 'cuántas y cuánto pagas', r: '', s: '' }, 188, [
            ['Una empanada cuesta 2 000 pesos. Esa es una pareja de cantidades.', { r: '1 empanada → 2 000' }],
            ['Con 2 empanadas pagas dos veces 2 000: son 4 000.', { f: 2, g: 2, r: '2 · 2 000 = 4 000' }, '$2 \\cdot 2\\,000 = 4\\,000$'],
            ['El punto · significa «por». Tres empanadas son 3 · 2 000.', { f: 3, g: 3, r: '3 · 2 000 = 6 000' }, '$3 \\cdot 2\\,000 = 6\\,000$'],
            ['Con 6 empanadas pagas 12 000. Al cambiar una cantidad, cambia la otra.', { f: 4, g: 4, r: '6 · 2 000 = 12 000' }],
            ['Al revés, con ÷, «entre»: 12 000 ÷ 2 000 dice que alcanza para 6.', { r: '12 000 ÷ 2 000 = 6', s: '«por» multiplica, «entre» divide' }, '$12\\,000 \\div 2\\,000 = 6$'],
          ], 'Dos cantidades relacionadas forman parejas: al cambiar una, cambia la otra.'),
        casillas('Una arepa cuesta **1 500** pesos. Completa.',
          [['pagas por 4 arepas', '6 000'], ['arepas con 9 000 pesos', '6']], ['6 000', '4 500', '6', '9', '5 500'],
          'Para pagar, multiplica. Para saber cuántas alcanzan, divide.', '4 · 1 500 = 6 000 y 9 000 ÷ 1 500 = 6.')],
    ],
    previo: {
      'Así lo pregunta el examen': [['La letra x y la multiplicación en cruz',
        mira('Una **x** es el nombre de un número que aún no conoces. Con dos fracciones iguales se halla **multiplicando en cruz**.',
          cruz, { k: 0, t: '3 kilos cuestan 12 mil; ¿y 5?', a: '3', b: '5', c: '12', d: 'x', r1: '', r2: '' }, 200, [
            ['La raya de fracción separa arriba y abajo. 3 es a 5 como 12 es a x.', {}, '$\\tfrac{3}{5} = \\tfrac{12}{x}$'],
            ['Multiplica en cruz: 3 por x, que se escribe 3x, es igual a 5 por 12.', { k: 1, r1: '3 · x = 5 · 12' }, '$3 \\cdot x = 5 \\cdot 12$'],
            ['Queda 3 · x = 60. Si 3 veces x es 60, entonces x = 60 ÷ 3.', { r1: '3 · x = 60', r2: 'x = 60 ÷ 3 = 20' }, '$x = 20$'],
            ['Así se escribe una directa: las dos fracciones comparan en el mismo orden.', { r2: '5 kilos: 20 mil' }],
            ['En una inversa se igualan productos: 2 grifos en 9 horas, 3 grifos en x.', { k: 0, t: 'inversa: grifos y horas', a: '2', b: '3', c: 'x', d: '9', r1: '3 · x = 2 · 9', r2: '' }, '$3 \\cdot x = 2 \\cdot 9$'],
            ['En la inversa una fracción va al revés: 2/3 = x/9, no 2/3 = 9/x.', {}, '$\\tfrac{2}{3} = \\tfrac{x}{9}$'],
            ['Así x = 6 horas. Elegir mal el tipo daña toda la cuenta.', { k: 1, r2: 'x = 18 ÷ 3 = 6' }, '$18 \\div 3 = 6$'],
          ], 'La x es el dato que falta. En la inversa se voltea una fracción antes de multiplicar en cruz.'),
        casillas('Es una proporción **directa**: $\\tfrac{2}{7} = \\tfrac{6}{x}$.',
          [['7 · 6', '42'], ['valor de x', '21']], ['42', '12', '21', '84', '14'],
          'Multiplica en cruz y luego divide entre el número que acompaña a x.', '2 · x = 42, así que x = 21.')]],
    },
    luego: {
      'Desde cero: lo que vale uno': [['Paso a paso: el unitario con punto',
        mira('**4** kilos de mango cuestan **14** mil. ¿Cuánto valen **10** kilos? El valor de uno puede salir con **punto**.',
          tabla('kilos', 'miles', ['4', '1', '10'], ['14', '3.5', '35']), { f: 1, g: 1, t: 'mango a precio fijo', r: '', s: '' }, 188, [
            ['Lo que sabes: 4 kilos valen 14 mil.', { r: '4 kilos → 14 mil' }],
            ['Para un kilo se divide el precio entre 4.', { f: 2, r: '14 ÷ 4' }, '$14 \\div 4$'],
            ['4 cabe 3 veces en 14, y 3 · 4 es 12. Sobran 2.', { r: '14 = 12 + 2' }, '$14 - 12 = 2$'],
            ['Esos 2 son la mitad de 4: se escribe 3.5, tres mil quinientos.', { g: 2, r: '14 ÷ 4 = 3.5', s: 'un kilo: 3.5 mil' }, '$14 \\div 4 = 3.5$'],
            ['Diez kilos: 10 · 3.5, que mueve el punto un lugar. Son 35.', { f: 3, g: 3, r: '10 · 3.5 = 35', s: '10 kilos: 35 mil' }, '$10 \\cdot 3.5 = 35$'],
          ], 'Divide para hallar lo que vale uno, aunque salga con punto, y multiplica por lo que te piden.'),
        casillas('**8** litros de pintura cuestan **52** mil. Halla el precio de uno y el de **6**.',
          [['un litro, en miles', '6.5'], ['seis litros, en miles', '39']], ['6.5', '6', '39', '36', '312'],
          'En 52, el 8 cabe varias veces y sobra algo: mira qué parte de 8 es lo que sobra.', '52 ÷ 8 = 6.5 y 6 · 6.5 = 39 mil.')]],
      'Crecen juntas': [['Dividir entre un número con punto',
        mira('Para llenar tablas a veces se divide entre un número como **1.5**. Preguntemos cuántas veces cabe.',
          unoymedio, { p: 0, t: '3 ÷ 1.5', a: '¿cuántas veces cabe 1.5 en 3?', r: '' }, 188, [
            ['El número 1.5 es un entero y medio.', {}],
            ['En 3 enteros cabe exactamente dos veces: 1.5 más 1.5.', { p: 1, a: '3 ÷ 1.5 = 2', r: '1.5 + 1.5 = 3' }, '$3 \\div 1.5 = 2$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 15 = 2', r: 'ya no hay punto' }, '$30 \\div 15 = 2$'],
            ['Otra cuenta: 18 ÷ 1.5 se convierte en 180 ÷ 15.', { a: '18 ÷ 1.5 = 180 ÷ 15', r: 'los dos por 10' }, '$18 \\div 1.5 = 180 \\div 15$'],
            ['Y 180 ÷ 15 es 12. Comprueba: 12 · 1.5 = 18.', { a: '180 ÷ 15 = 12', r: '12 · 1.5 = 18' }, '$180 \\div 15 = 12$'],
          ], 'Multiplica los dos números por 10 para quitar el punto y divide como siempre.'),
        casillas('Quita el punto y divide.',
          [['21 ÷ 3.5', '6'], ['12 ÷ 0.5', '24']], ['6', '60', '24', '7', '8'],
          'Multiplica los dos números por 10 antes de dividir.', '210 ÷ 35 = 6 y 120 ÷ 5 = 24.')],
      ['Paso a paso: llenar una tabla',
        mira('Las copias tienen **precio fijo**: 4 copias valen 6 mil. Hay que completar los **huecos** de una tabla.',
          tabla('copias', 'miles', ['4', '10', '12', '1'], ['6', '15', '18', '1.5']), { f: 1, g: 1, t: 'copias a precio fijo', r: '', s: '' }, 188, [
            ['La primera columna está completa: de ahí sale el valor de una.', { r: '6 ÷ 4 = 1.5' }, '$6 \\div 4 = 1.5$'],
            ['Falta el precio de 10 copias: se multiplica, 10 · 1.5 = 15.', { f: 2, g: 2, r: 'abajo falta: multiplica', s: '10 · 1.5 = 15' }, '$10 \\cdot 1.5 = 15$'],
            ['Ahora falta cuántas copias se pagan con 18 mil.', { g: 3, r: 'arriba falta: divide', s: '18 ÷ 1.5' }],
            ['Se divide: 18 ÷ 1.5 es 180 ÷ 15, o sea 12 copias.', { f: 3, s: '180 ÷ 15 = 12' }, '$18 \\div 1.5 = 12$'],
            ['La columna de una sola copia es justo el unitario: 1.5.', { f: 4, g: 4, r: 'una copia', s: '1 · 1.5 = 1.5' }],
            ['En cada columna, abajo dividido entre arriba da siempre 1.5.', { r: '15 ÷ 10 = 1.5', s: '18 ÷ 12 = 1.5' }],
          ], 'En una tabla directa: abajo es arriba por el unitario, y arriba es abajo entre el unitario.'),
        casillas('Los jugos tienen precio fijo: **2** jugos cuestan **7** mil.',
          [['un jugo, en miles', '3.5'], ['8 jugos, en miles', '28'], ['jugos con 35 mil', '10']], ['3.5', '5', '28', '56', '10', '12'],
          'Halla el unitario. Para hallar cuántos jugos, divide el dinero entre ese valor.', '7 ÷ 2 = 3.5; 8 · 3.5 = 28 y 35 ÷ 3.5 = 10.')]],
      'Una sube y la otra baja': [['Paso a paso: repartir el mismo trabajo',
        mira('**9** bombas llenan una piscina en **4** horas. El **trabajo total** se mide en horas de bomba y no cambia.',
          trabajo, { a: 9, b: 4, t: 'una piscina', r: '' }, 234, [
            ['Cada cuadrito es una bomba trabajando una hora.', {}],
            ['Son 9 columnas de 4: 36 horas de bomba en total.', { r: '9 · 4 = 36' }, '$9 \\cdot 4 = 36$'],
            ['Con 12 bombas los 36 cuadritos se acomodan más bajitos.', { a: 12, b: 3, r: '36 ÷ 12 = 3 horas' }, '$36 \\div 12 = 3$'],
            ['Con solo 6 bombas hay menos columnas y quedan más altas.', { a: 6, b: 6, r: '36 ÷ 6 = 6 horas' }, '$36 \\div 6 = 6$'],
            ['Menos bombas, más horas. Siempre se divide el total entre las bombas.', { r: 'el área sigue siendo 36' }],
          ], 'Inversa: multiplica la primera pareja para tener el total y divídelo entre la nueva cantidad.'),
        xpHaz('dibujo', '**7** obreros hacen un muro en **8** días. Mueve los días para **4** obreros.',
          { dib: (v, K) => K.t(170, 20, `4 obreros · ${ent(v.b)} días`, 'ta') + K.r(110, 175 - v.b * 9, 120, v.b * 9, 'fa', 3) + K.t(100, 179 - v.b * 4.5, `${ent(v.b)}`, 's tg', 'end') + K.t(170, 193, '4 obreros', 's ta'),
            v: { b: 2 }, metas: { b: 14 }, alto: 250, manijas: [{ k: 'b', min: 1, max: 16, paso: 1, et: 'días' }], pista: 'Halla primero cuántos días de obrero tiene el muro.' },
          '7 · 8 = 56 y 56 ÷ 4 = 14 días.')]],
      'Lo que hace uno en una hora': [['Paso a paso: del equipo a las horas',
        mira('**3** sastres cosen **36** camisas en **4** horas. ¿Cuántas horas necesitan **5** sastres para **75** camisas?',
          equipo, { m: 3, h: 4, p: 0, r: '36 camisas en total' }, 224, [
            ['Cada casilla es un sastre trabajando una hora.', {}],
            ['Son 3 filas por 4 horas: 12 casillas.', { r: '3 · 4 = 12 casillas' }, '$3 \\cdot 4 = 12$'],
            ['Las 36 camisas se reparten: cada casilla hace 3.', { p: 1, r: '36 ÷ 12 = 3' }, '$36 \\div 12 = 3$'],
            ['Con 5 sastres, en una hora salen 5 · 3 = 15 camisas.', { m: 5, h: 1, r: '5 · 3 = 15 por hora' }, '$5 \\cdot 3 = 15$'],
            ['Para 75 camisas: 75 ÷ 15 son 5 horas.', { h: 5, r: '75 ÷ 15 = 5 horas' }, '$75 \\div 15 = 5$'],
            ['Comprueba: 25 casillas de 3 camisas dan 75.', { r: '25 · 3 = 75' }, '$25 \\cdot 3 = 75$'],
          ], 'Primero lo de uno en una hora; luego lo del equipo nuevo en una hora; al final divide lo pedido.'),
        casillas('**4** recolectores llenan **60** cajas en **3** horas. Ahora trabajan **2** y deben llenar **70**.',
          [['cajas de uno en una hora', '5'], ['cajas de los 2 en una hora', '10'], ['horas para 70 cajas', '7']], ['5', '15', '10', '30', '7', '14'],
          'Cuenta primero las casillas, recolectores por horas, y reparte entre ellas las 60.', '60 ÷ 12 = 5; 2 · 5 = 10; 70 ÷ 10 = 7 horas.')]],
      'Más difícil: ¿directa o inversa?': [['Paso a paso: la prueba del doble',
        mira('Para saber el tipo, **duplica** la primera cantidad (× 2) y mira qué le pasa a la segunda.',
          doble, { f: 0, na: 'kilos de arroz', nb: 'pesos', a1: '3', b1: '9 000', a2: '6', b2: '18 000', op: '× 2', r: '' }, 192, [
            ['Tres kilos de arroz cuestan 9 000 pesos.', {}],
            ['Con el doble, 6 kilos, pagas 18 000: también el doble. Directa.', { f: 1, r: 'directa: las dos × 2' }],
            ['Ahora un grupo alquila una cancha: 5 amigos ponen 12 000 cada uno.', { f: 0, na: 'amigos', nb: 'cada uno pone', a1: '5', b1: '12 000', a2: '10', b2: '6 000', op: '÷ 2', r: '' }],
            ['Con 10 amigos cada uno pone la mitad. Eso es inversa.', { f: 1, r: 'inversa: una × 2, otra ÷ 2' }],
            ['Si lees 20 páginas diarias en vez de 10, tardas la mitad: inversa.', { na: 'páginas al día', nb: 'días', a1: '10', b1: '30', a2: '20', b2: '15', r: 'inversa' }],
            ['Edad y estatura: al doble de años no mides el doble. No es ninguna.', { f: 0, na: 'edad', nb: 'estatura', a1: '8 años', b1: '¿?', r: 'no es proporcional' }],
          ], 'Duplica una: si la otra se duplica, es directa; si queda en la mitad, es inversa.'),
        toca('Toca la pareja que es **inversa**.', ['Boletas compradas y dinero que pagas.', 'Camiones iguales y viajes de cada uno para mover la misma arena.', 'Baldosas puestas y piso cubierto.'], 1,
          'Duplica la primera cantidad de cada opción y mira la segunda.', 'Con el doble de camiones, cada uno hace la mitad de viajes.')],
      ['Paso a paso: resolver una inversa',
        mira('Una impresora de **20** hojas por minuto tarda **15** minutos en un trabajo. ¿Cuánto tarda una de **30**?',
          tablero([['producto', '20 · 15 = 300'], ['con 30', '300 ÷ 30 = 10', 'fg'], ['el tiempo', 'baja: de 15 a 10', 'fo']]),
          { f: 0, t: 'el mismo trabajo, otra impresora', r: '' }, 192, [
            ['Más hojas por minuto significa terminar antes: es inversa.', { r: 'inversa' }],
            ['Lo que no cambia es el producto: las hojas del trabajo.', { f: 1 }, '$20 \\cdot 15 = 300$'],
            ['Con la nueva impresora se divide ese total entre 30.', { f: 2 }, '$300 \\div 30 = 10$'],
            ['El tiempo baja de 15 a 10 minutos, como se esperaba.', { f: 3 }],
            ['Inversamente proporcional quiere decir justo esto: una sube y la otra baja.', { r: 'una sube, la otra baja' }],
          ], 'Inversa: halla el producto fijo, divídelo entre el dato nuevo y revisa si sube o baja.'),
        casillas('Una llave de **12** litros por minuto llena un tanque en **15** minutos. Otra echa **9**.',
          [['litros del tanque', '180'], ['minutos con la otra', '20'], ['el tiempo', 'sube']], ['180', '135', '20', '11', 'sube', 'baja'],
          'El tanque es el producto. Luego piensa: ¿con menos chorro tarda más o menos?', '12 · 15 = 180 y 180 ÷ 9 = 20: el tiempo sube.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con la regla de tres.',
          errores, { m1: '6 personas: 48 · 6', b1: '6 personas: 48 ÷ 6', f1: 0, m2: 'más gente: más días', b2: 'más gente: menos días', f2: 0, m3: '3 → 12, 5 → 14', b3: '3 → 12, 5 → 20', f3: 0, m4: 'doble edad y talla', b4: 'no es proporcional', f4: 0 }, 196, [
            ['Error 1: en un trabajo fijo, multiplicar al final en vez de dividir.', { f1: 1 }],
            ['Si son 48 días de trabajo y 6 personas, tardan 8 días.', {}, '$48 \\div 6 = 8$'],
            ['Error 2: olvidar el sentido. Más gente para lo mismo tarda menos.', { f2: 1 }],
            ['Error 3: sumar lo mismo a los dos. Primero halla lo de uno.', { f3: 1 }, '$12 \\div 3 \\cdot 5 = 20$'],
            ['Error 4: usar regla de tres en cosas que no son proporcionales.', { f4: 1 }],
            ['Antes de responder, pregúntate si el número debía subir o bajar.', {}],
          ], 'Decide el tipo, haz la operación que corresponde y revisa que el resultado tenga sentido.'),
        casillas('Resuelve sin caer en las trampas.',
          [['72 días de trabajo entre 8 personas', '9'], ['2 panes valen 3 000; 6 valen', '9 000'], ['10 pintan en 6 días; 20 pintan en', '3']], ['9', '576', '9 000', '7 000', '3', '12'],
          'En las de trabajo fijo, piensa si debe dar más o menos que antes.', '72 ÷ 8 = 9; 1 500 · 6 = 9 000; 60 ÷ 20 = 3 días.')]],
    },
    practica: {
      'Paso a paso: el unitario con punto': ['precio-unidad'],
      'Paso a paso: llenar una tabla': ['tabla-directa'],
      'Paso a paso: repartir el mismo trabajo': ['rectangulo-trabajo'],
      'Paso a paso: del equipo a las horas': ['cuadros-trabajo'],
      'Paso a paso: la prueba del doble': ['crece-o-baja'],
      'Paso a paso: resolver una inversa': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Lo que vale uno, tablas, trabajo fijo, equipos por horas, la prueba del doble y la x en cruz.',
  });

  // ============================================================================================ 4 · tasas
  // Una vía de D kilómetros con dos viajeros: pa y pb son el kilómetro en que va cada uno.
  const via = (D, na, nb) => (v, K) => {
    const X = k => 30 + Math.max(0, Math.min(D, k)) / D * 280;
    let h = K.t(170, 22, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm') + K.t(30, 150, 'km 0', 's tm') + K.t(310, 150, `km ${D}`, 's tm');
    h += K.c(X(v.pa), 88, 8, 'fA') + K.t(X(v.pa), 66, `${na} ${ent(v.pa)}`, 's ta');
    h += K.c(X(v.pb), 104, 8, 'fG') + K.t(X(v.pb), 130, `${nb} ${ent(v.pb)}`, 's tg');
    return h + K.t(170, 178, v.r, 'b');
  };
  const moto = (v, K) => {
    const X = k => 30 + k / 150 * 280;
    let h = K.t(170, 24, v.t, 'ta') + K.l(30, 86, 310, 86, 'lm');
    for (let k = 0; k <= 150; k += 50) h += K.l(X(k), 80, X(k), 92, 'lm') + K.t(X(k), 112, `${k} km`, 's tm');
    h += K.l(X(0), 86, X(v.x), 86, 'la gr') + K.c(X(v.x), 70, 9, 'fA') + K.f(clip(v.x / 50), K.t(X(v.x), 52, `${dec(v.x / 50)} h`, 's ta'));
    return h + caja(K, 40, 128, 260, 32, v.a, 'fc') + K.t(170, 182, v.r, 'tg');
  };
  const cabe = (v, K) => {
    const u = 300 / 140;
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 40, 140 * u, 36, 'fc', 4);
    h += K.f(v.a, K.r(20, 40, 80 * u, 36, 'fa', 4) + K.t(20 + 40 * u, 63, 'un 80', 's'));
    for (let i = 0; i < 3; i++) h += K.f(v.c, K.r(20 + (80 + i * 20) * u, 40, 20 * u, 36, 'fg', 3) + K.t(20 + (90 + i * 20) * u, 63, '20', 's'));
    h += K.f(v.b * (1 - clip(v.c)), K.r(20 + 80 * u, 40, 60 * u, 36, 'fg', 3) + K.t(20 + 110 * u, 63, 'sobran 60', 's'));
    h += K.t(20, 96, '0', 's tm', 'start') + K.t(320, 96, '140', 's tm', 'end');
    return h + caja(K, 40, 108, 260, 32, v.m, 'fc') + K.t(170, 170, v.r, 'tg');
  };
  const viajes = (v, K) => {
    let h = K.t(130, 24, 'km', 's tm') + K.t(210, 24, 'km/h', 's tm') + K.t(290, 24, 'horas', 's tm');
    [['moto', ['125', '50', '2.5'], 0, v.a], ['a pie', ['14', '4', '3.5'], 2, v.b], ['bus', ['260', '65', '4'], 1, v.c]].forEach(([n, d, falta, ver], i) => {
      const y = 36 + i * 42;
      h += K.t(44, y + 22, n, 's');
      d.forEach((s, j) => { const hueco = j === falta && ver < 0.5; h += caja(K, 94 + j * 80, y, 72, 34, hueco ? '¿?' : s, j === falta ? (hueco ? 'fn d' : 'fo') : 'fc'); });
    });
    return h + K.t(170, 188, v.r, 'tg');
  };
  const media = (v, K) => {
    let h = K.t(170, 20, 'dos tramos iguales', 'ta') + K.r(20, 32, 149, 28, 'fa', 4) + K.r(171, 32, 149, 28, 'fg', 4) + K.t(94, 51, '180 km a 90', 's') + K.t(245, 51, '180 km a 45', 's');
    h += K.t(170, 84, 'el tiempo de cada tramo', 's tm') + K.r(20, 94, 300, 30, 'fn d', 4);
    h += K.f(v.a, K.r(20, 94, 99, 30, 'fa', 4) + K.t(69, 114, '2 h', 'b')) + K.f(v.b, K.r(121, 94, 199, 30, 'fg', 4) + K.t(220, 114, '4 h', 'b'));
    return h + K.t(170, 152, v.m, 'b') + K.t(170, 180, v.r, 'tg');
  };

  xpDetalla('icf-ma-proporcion-4', {
    antes: [
      ['Desde cero: distancia, tiempo y «por»',
        mira('Empecemos desde cero: la **distancia** es cuánto camino hay y el **tiempo**, cuánto se demora. Sigamos una moto.',
          moto, { x: 0, t: 'la moto sale', a: 'km: kilómetro   h: hora', r: '' }, 192, [
            ['La distancia se mide en kilómetros, km: unas diez cuadras cada uno.', {}],
            ['El tiempo se mide en horas, h. Aquí la moto avanza 50 km en una.', { x: 50, t: 'pasó 1 hora', a: '50 km en 1 h' }],
            ['Si sigue igual, en 2 horas lleva dos veces 50: son 100 km.', { x: 100, t: 'pasaron 2 horas', a: '2 · 50 = 100' }, '$2 \\cdot 50 = 100$'],
            ['En 3 horas lleva 150 km. Cada hora agrega lo mismo.', { x: 150, t: 'pasaron 3 horas', a: '3 · 50 = 150' }, '$3 \\cdot 50 = 150$'],
            ['Se escribe 50 km/h. La raya / se lee «por cada».', { a: '50 km/h', r: '50 kilómetros por cada hora' }],
            ['Esa rapidez se llama velocidad. Con más velocidad avanzas más en cada hora.', { r: 'velocidad: km por cada hora' }],
          ], 'La velocidad dice cuántos kilómetros se avanzan en cada hora; se escribe km/h.'),
        casillas('Una lancha va a **40 km/h**. ¿Cuánto lleva recorrido?',
          [['en 1 hora, en km', '40'], ['en 3 horas, en km', '120'], ['en 5 horas, en km', '200']], ['40', '43', '120', '200', '45'],
          'Cada hora suma otra vez la misma distancia.', '40, luego 3 · 40 = 120 y 5 · 40 = 200 km.')],
    ],
    previo: {
      'Distancia, velocidad y tiempo': [['Antes: divisiones que no son exactas',
        mira('Los tiempos no siempre salen enteros. Veamos **140 ÷ 80**: cuántas veces cabe 80 en 140.',
          cabe, { a: 0, b: 0, c: 0, t: '140 ÷ 80', m: '¿cuántas veces cabe 80?', r: '' }, 186, [
            ['El 80 cabe una vez completa dentro de 140.', { a: 1, m: 'una vez, y sobra' }],
            ['Sobran 60. No alcanzan para otro 80 entero.', { b: 1, m: '140 − 80 = 60' }, '$140 - 80 = 60$'],
            ['El 80 se parte en 4 cuartos de 20. En los 60 hay tres.', { c: 1, m: '60 son 3 cuartos de 80' }, '$60 \\div 20 = 3$'],
            ['Tres cuartos se escribe 0.75. El resultado es 1.75.', { m: '140 ÷ 80 = 1.75', r: '1 vez y 3 cuartos' }, '$140 \\div 80 = 1.75$'],
            ['Si fueran horas, 1.75 h es 1 hora y 45 minutos.', { r: '0.75 h son 45 minutos' }, '$\\tfrac{3}{4} \\text{ de } 60 = 45$'],
          ], 'Lo que sobra se escribe como parte del divisor: la mitad es .5, un cuarto .25 y tres cuartos .75.'),
        casillas('Divide y escribe lo que sobra como parte con punto.',
          [['90 ÷ 60', '1.5'], ['110 ÷ 40', '2.75']], ['1.5', '1.3', '2.75', '2.3', '2.5'],
          'Mira cuántas veces cabe completo y qué parte del divisor es lo que sobra.', '90 ÷ 60 es 1 y medio; 110 ÷ 40 es 2 y tres cuartos.')]],
    },
    luego: {
      'Distancia, velocidad y tiempo': [['Paso a paso: el dato que falta',
        mira('Un viaje tiene **distancia, velocidad y tiempo**. Con dos datos se halla el tercero, y la operación cambia.',
          viajes, { a: 0, b: 0, c: 0, r: 'tres viajes con un hueco' }, 196, [
            ['Distancia es velocidad por tiempo. A la moto le falta la distancia.', { r: 'moto: falta la distancia' }],
            ['Haz 50 · 2.5: dos veces 50 y media vez 50. Son 125 km.', { a: 1, r: '100 + 25 = 125' }, '$50 \\cdot 2.5 = 125$'],
            ['A quien va a pie le falta el tiempo: distancia entre velocidad.', { r: 'tiempo: 14 ÷ 4' }],
            ['El 4 cabe 3 veces en 14 y sobra la mitad de 4: 3.5 horas.', { b: 1, r: '14 ÷ 4 = 3.5' }, '$14 \\div 4 = 3.5$'],
            ['Al bus le falta la velocidad: distancia entre tiempo.', { r: 'velocidad: 260 ÷ 4' }],
            ['260 ÷ 4 son 65 km/h. Comprueba: 65 · 4 = 260.', { c: 1, r: '260 ÷ 4 = 65' }, '$260 \\div 4 = 65$'],
          ], 'Distancia: velocidad por tiempo. Tiempo: distancia entre velocidad. Velocidad: distancia entre tiempo.'),
        casillas('Completa el dato que falta en cada viaje.',
          [['80 km/h por 1.5 h: km', '120'], ['48 km a 12 km/h: horas', '4'], ['150 km en 2 h: km/h', '75']], ['120', '95', '4', '36', '75', '300'],
          'Fíjate en qué dato falta: uno se multiplica, los otros dos se dividen.', '80 · 1.5 = 120; 48 ÷ 12 = 4; 150 ÷ 2 = 75.')],
      ['Paso a paso: la velocidad media',
        mira('La **velocidad media** es **toda** la distancia entre **todo** el tiempo. Un viaje: 180 km a 90 km/h y 180 km a 45 km/h.',
          media, { a: 0, b: 0, m: '', r: '' }, 192, [
            ['Los dos tramos miden lo mismo, pero no duran lo mismo.', {}],
            ['Primero: 180 km a 90 por hora son 2 horas.', { a: 1, m: '180 ÷ 90 = 2' }, '$180 \\div 90 = 2$'],
            ['Segundo: 180 km a 45 por hora son 4 horas.', { b: 1, m: '180 ÷ 45 = 4' }, '$180 \\div 45 = 4$'],
            ['En total son 360 km y 6 horas.', { m: '360 km en 6 h' }, '$2 + 4 = 6$'],
            ['La velocidad media es 360 ÷ 6: 60 km/h.', { m: '360 ÷ 6 = 60', r: 'media: 60 km/h' }, '$360 \\div 6 = 60$'],
            ['La mitad entre 90 y 45 sería 67.5, y está mal: vas lento más rato.', { r: 'no es 67.5' }],
          ], 'Velocidad media: suma las distancias, suma los tiempos y divide una suma entre la otra.'),
        casillas('Dos tramos de **240** km: uno a **80** km/h y otro a **120** km/h.',
          [['horas del primero', '3'], ['horas del segundo', '2'], ['velocidad media', '96']], ['3', '2', '96', '100', '5', '4'],
          'Halla el tiempo de cada tramo. Después usa los 480 km completos.', '3 + 2 = 5 horas y 480 ÷ 5 = 96 km/h.')]],
      'Juntos o detrás': [['Paso a paso: dos que se acercan',
        mira('Dos buses salen al tiempo desde las dos puntas de una vía de **270 km**: uno a **50** y otro a **40** km/h.',
          via(270, 'bus A', 'bus B'), { pa: 0, pb: 270, t: 'salida', r: '' }, 190, [
            ['Al comienzo están separados por toda la vía: 270 km.', { r: 'distancia: 270 km' }],
            ['En 1 hora el bus A avanza 50 y el bus B avanza 40.', { pa: 50, pb: 230, t: 'pasó 1 hora' }],
            ['La separación bajó 90 km: las velocidades se suman.', { r: '50 + 40 = 90 por hora' }, '$50 + 40 = 90$'],
            ['A las 2 horas ya acortaron 180 km y faltan 90.', { pa: 100, pb: 190, t: 'pasaron 2 horas', r: '270 − 180 = 90' }, '$270 - 180 = 90$'],
            ['A las 3 horas se juntan: los dos van en el km 150.', { pa: 150, pb: 150, t: 'pasaron 3 horas', r: '¡se encuentran!' }],
            ['Directo: la vía entre lo que acortan cada hora.', { r: '270 ÷ 90 = 3 horas' }, '$270 \\div 90 = 3$'],
          ], 'De frente: suma las velocidades y divide la separación entre esa suma.'),
        xpHaz('dibujo', 'Vía de **350 km**: salen de frente a **60** y **40** km/h. Mueve el reloj hasta el **encuentro**.',
          { dib: (v, K) => via(350, 'A', 'B')({ pa: 60 * v.t, pb: 350 - 40 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 3.5 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Suma las velocidades y reparte los 350 km.' },
          '60 + 40 = 100 por hora y 350 ÷ 100 = 3.5 horas.')],
      ['Paso a paso: uno persigue a otro',
        mira('Un camión lleva **50 km** de **ventaja** y va a **50** km/h. Un carro sale tras él a **70** km/h.',
          via(250, 'carro', 'camión'), { pa: 0, pb: 50, t: 'la ventaja es 50 km', r: '' }, 190, [
            ['Ventaja es lo que el de adelante ya tiene recorrido de más.', { r: '50 − 0 = 50 km' }],
            ['En 1 hora el carro avanza 70 y el camión 50.', { pa: 70, pb: 100, t: 'pasó 1 hora' }],
            ['Ahora los separan 30 km. Se descontaron 20: las velocidades se restan.', { r: '70 − 50 = 20 por hora' }, '$70 - 50 = 20$'],
            ['A las 2 horas solo quedan 10 km de diferencia.', { pa: 140, pb: 150, t: 'pasaron 2 horas', r: '150 − 140 = 10' }],
            ['Se necesitan 50 ÷ 20, que son 2.5 horas.', { pa: 175, pb: 175, t: 'a las 2.5 horas', r: '50 ÷ 20 = 2.5' }, '$50 \\div 20 = 2.5$'],
            ['Los dos están en el km 175: lo alcanzó.', { r: '70 · 2.5 = 175' }, '$70 \\cdot 2.5 = 175$'],
          ], 'Detrás: resta las velocidades y divide la ventaja entre esa resta.'),
        xpHaz('dibujo', 'Hay **120 km** de ventaja. El de adelante va a **65** km/h y el de atrás a **95**. Pon el reloj cuando **lo alcanza**.',
          { dib: (v, K) => via(600, 'atrás', 'adelante')({ pa: 95 * v.t, pb: 120 + 65 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 4 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Calcula cuántos kilómetros descuenta cada hora.' },
          '95 − 65 = 30 por hora y 120 ÷ 30 = 4 horas.')],
      ['Paso a paso: salir más tarde',
        mira('Un camión sale a **50** km/h. **Tres horas después** sale un carro por la misma vía a **80** km/h.',
          via(450, 'carro', 'camión'), { pa: 0, pb: 0, t: 'sale el camión', r: '' }, 190, [
            ['Aquí no dan la ventaja: toca calcularla.', {}],
            ['Mientras el carro espera, el camión anda solo 3 horas.', { pb: 150, t: 'pasan 3 horas', r: '3 · 50 = 150 km' }, '$3 \\cdot 50 = 150$'],
            ['Esos 150 km son la ventaja cuando arranca el carro.', { t: 'sale el carro', r: 'ventaja: 150 km' }],
            ['Desde ahí se descuentan 30 km cada hora.', { r: '80 − 50 = 30' }, '$80 - 50 = 30$'],
            ['El carro tarda 150 ÷ 30: son 5 horas en alcanzarlo.', { pa: 400, pb: 400, t: '5 horas después', r: '150 ÷ 30 = 5' }, '$150 \\div 30 = 5$'],
            ['Ojo: son 5 horas del carro. El camión lleva 8 andando.', { r: '3 + 5 = 8' }, '$3 + 5 = 8$'],
          ], 'Primero halla la ventaja: velocidad del primero por las horas que salió antes. Luego divide entre la resta.'),
        casillas('Una bicicleta sale a **18** km/h. **3 horas después** sale una moto a **45** km/h.',
          [['ventaja, en km', '54'], ['descuenta cada hora', '27'], ['horas de la moto', '2']], ['54', '135', '27', '63', '2', '5'],
          'La ventaja sale de lo que avanzó la bicicleta sola.', '3 · 18 = 54; 45 − 18 = 27; 54 ÷ 27 = 2 horas.')]],
      'Más difícil: cambiar las dos unidades': [['Paso a paso: comprar con otra moneda',
        mira('El **euro** es una moneda de Europa. Supón que uno vale **4 500** pesos. ¿Con **300** euros alcanza para algo de **1 200 000**?',
          tablero([['en pesos', '300 · 4 500'], ['son', '1 350 000'], ['¿alcanza?', 'sí: es más', 'fo'], ['sobran', '150 000', 'fg']]),
          { f: 0, t: '1 euro → 4 500 pesos', r: '' }, 232, [
            ['La tasa de cambio dice cuántos pesos vale una moneda extranjera.', { r: 'tasa: pesos por cada euro' }],
            ['Para pasar a pesos se multiplica la cantidad por la tasa.', { f: 1 }, '$300 \\cdot 4\\,500$'],
            ['Haz 3 · 4 500 = 13 500 y agrega dos ceros.', { f: 2 }, '$300 \\cdot 4\\,500 = 1\\,350\\,000$'],
            ['Compara con el precio: 1 350 000 es más que 1 200 000.', { f: 3 }],
            ['Lo que sobra es la resta de los dos valores en pesos.', { f: 4, r: '1 350 000 − 1 200 000' }, '$1\\,350\\,000 - 1\\,200\\,000 = 150\\,000$'],
          ], 'Pasa todo a la misma moneda multiplicando por la tasa; después compara y resta.'),
        casillas('Supón que un dólar vale **4 100** pesos. Tienes **200** dólares y algo cuesta **700 000** pesos.',
          [['tus dólares en pesos', '820 000'], ['¿alcanza?', 'sí'], ['pesos que sobran', '120 000']], ['820 000', '82 000', 'sí', 'no', '120 000', '12 000'],
          'Primero multiplica por la tasa. Solo se comparan pesos con pesos.', '200 · 4 100 = 820 000, y sobran 120 000.')],
      ['Paso a paso: horas con minutos',
        mira('Un trote de **14** km dura **1 hora y 45 minutos**. ¿A qué velocidad media fue?',
          tablero([['minutos', '45 ÷ 60 = 0.75'], ['tiempo', '1 + 0.75 = 1.75'], ['sin punto', '1 400 ÷ 175'], ['velocidad', '8 km/h', 'fo']]),
          { f: 0, t: '14 km en 1 h 45 min', r: '' }, 232, [
            ['Antes de dividir, el tiempo debe quedar todo en horas.', { r: 'minutos → horas' }],
            ['45 minutos de los 60 de una hora son 0.75 horas.', { f: 1 }, '$45 \\div 60 = 0.75$'],
            ['Se suma la hora completa: el viaje duró 1.75 horas.', { f: 2 }, '$1 + 0.75 = 1.75$'],
            ['Para 14 ÷ 1.75 multiplica los dos números por 100.', { f: 3, r: 'los dos por 100' }, '$14 \\div 1.75 = 1\\,400 \\div 175$'],
            ['175 cabe 8 veces en 1 400: la velocidad es 8 km/h.', { f: 4, r: '8 · 175 = 1 400' }, '$1\\,400 \\div 175 = 8$'],
          ], 'Pasa los minutos a horas dividiendo entre 60, suma las horas y solo entonces divide.'),
        casillas('Una caminata de **9** km dura **2 horas y 15 minutos**.',
          [['15 min en horas', '0.25'], ['tiempo total en horas', '2.25'], ['velocidad en km/h', '4']], ['0.25', '0.15', '2.25', '2.15', '4', '5'],
          'Divide los minutos entre 60. Para la última cuenta, multiplica los dos números por 100.', '15 ÷ 60 = 0.25; 900 ÷ 225 = 4 km/h.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tasas y velocidades.',
          errores, { m1: '30 min = 0.30 h', b1: '30 min = 0.5 h', f1: 0, m2: 'tiempo: vel. ÷ km', b2: 'tiempo: km ÷ vel.', f2: 0, m3: 'media: sumar y ÷ 2', b3: 'media: km ÷ horas', f3: 0, m4: 'de frente: restar', b4: 'de frente: sumar', f4: 0 }, 196, [
            ['Error 1: pegar los minutos tras el punto. Media hora es 0.5.', { f1: 1 }, '$30 \\div 60 = 0.5$'],
            ['Error 2: dividir al revés. El tiempo es distancia entre velocidad.', { f2: 1 }],
            ['Error 3: promediar las velocidades. Usa distancia total y tiempo total.', { f3: 1 }],
            ['Error 4: restar cuando van de frente. Se acercan sumando.', { f4: 1 }],
            ['Solo cuando uno persigue al otro las velocidades se restan.', {}],
            ['Revisa siempre las unidades: km/h pide el tiempo en horas, no en minutos.', {}],
          ], 'Minutos entre 60, tiempo es distancia entre velocidad, la media usa totales y de frente se suma.'),
        casillas('Resuelve sin caer en las trampas.',
          [['2 h 30 min en horas', '2.5'], ['de frente a 30 y 45: acercan', '75'], ['uno de 45 persigue a uno de 30: descuenta', '15']], ['2.5', '2.3', '75', '37', '15', '90'],
          'Piensa en cada caso si las velocidades ayudan juntas o una compite con la otra.', '2.5 horas; 30 + 45 = 75; 45 − 30 = 15.')]],
    },
    practica: {
      'Paso a paso: el dato que falta': ['tres-viajes'],
      'Paso a paso: la velocidad media': ['media-viaje'],
      'Paso a paso: dos que se acercan': ['reloj-encuentro'],
      'Paso a paso: uno persigue a otro': ['reloj-caza'],
      'Paso a paso: salir más tarde': ['sale-despues'],
      'Paso a paso: comprar con otra moneda': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Tasas, tiempos con punto, el dato que falta, velocidad media, encuentros, persecuciones y cambio de moneda.',
  });
}
;
//#archivo js/explora-det-icf-sc-economia.js
// Lecciones muy detalladas del mundo «icf-sc-economia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-fuentes.js
// Lecciones muy detalladas del mundo «icf-sc-fuentes» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-geografia.js
// Lecciones muy detalladas del mundo «icf-sc-geografia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-historia.js
// Lecciones muy detalladas del mundo «icf-sc-historia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-modelos.js
// Lecciones muy detalladas del mundo «icf-sc-modelos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-mundo.js
// Lecciones muy detalladas del mundo «icf-sc-mundo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-participacion.js
// Lecciones muy detalladas del mundo «icf-sc-participacion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-perspectivas.js
// Lecciones muy detalladas del mundo «icf-sc-perspectivas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-sistemico.js
// Lecciones muy detalladas del mundo «icf-sc-sistemico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ag.js
// Lecciones muy detalladas del mundo «pu-ag» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ap.js
// Lecciones muy detalladas del mundo «pu-ap» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ar.js
// Lecciones muy detalladas del mundo «pu-ar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cd.js
// Lecciones muy detalladas del mundo «pu-cd» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cj.js
// Lecciones muy detalladas del mundo «pu-cj» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cm.js
// Lecciones muy detalladas del mundo «pu-cm» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// pu-cm-2 «Fracciones», pu-cm-3 «Decimales y porcentajes» y pu-cm-4 «Potencias, raíces y estimación», para quien casi no sabe
// nada: antes de cada ejercicio hay un ejemplo resuelto despacio, con números que no son los del ejercicio.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas comunes
  // Barra de ancho w cortada en d partes, con las primeras n llenas.
  const tira = (K, x, y, w, h, d, n, cls = 'fa') => {
    let s = '';
    for (let i = 0; i < d; i++) s += K.r(x + i * w / d, y, w / d, h, i < n ? cls : 'fn', 2);
    return s;
  };
  // Tres errores: a la izquierda lo que está mal y a la derecha lo que está bien.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
    return K.l(14, 32, 326, 32, 'ls') + K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(64, v.m1, v.b1, v.f1) + fila(116, v.m2, v.b2, v.f2) + fila(168, v.m3, v.b3, v.f3);
  };
  // Recta de marcas 0..n con una ficha en v.p que salta desde v.de; `rot` escribe la marca donde cae.
  const salto = (K, X, y, de, p, rot) => {
    let h = '';
    if (Math.abs(p - de) > 0.4) {
      const pts = [];
      for (let i = 0; i <= 20; i++) pts.push([X(de + (p - de) * i / 20), y - 10 - Math.sin(Math.PI * i / 20) * 34]);
      h += K.pl(pts, 'lg') + K.c(X(de), y, 5, 'fn');
    }
    return h + K.c(X(p), y, 8, 'fo') + (rot ? K.t(X(p), y + 44, rot, 'to') : '');
  };

  // ======================================================================================================= pu-cm-2
  // Doce galletas repartidas en v.g platos (con v.u, mal repartidas).
  const platos = (v, K) => {
    const g = Math.max(1, R(v.g)), mal = R(v.u) === 1, n = mal ? [6, 3, 3] : Array(g).fill(12 / g), m = n.length, w = (320 - (m - 1) * 10) / m;
    let h = K.t(170, 24, v.t || '', 'ta');
    n.forEach((k, i) => {
      const x = 10 + i * (w + 10), cols = m === 1 ? 6 : k === 4 ? 2 : 3, filas = Math.ceil(k / cols);
      h += K.r(x, 40, w, 76, 'fn', 14);
      for (let j = 0; j < Math.floor(k); j++) h += K.c(x + w / 2 - (cols - 1) * 11 + (j % cols) * 22, 78 - (filas - 1) * 11 + Math.floor(j / cols) * 22, 8, mal ? 'ff' : 'fg');
      h += K.t(x + w / 2, 134, `${Math.floor(k)}`, 'b');
    });
    return h + K.t(170, 164, v.r || '', 'b tg');
  };
  // Tabla de 18 cm: los cortes disparejos (u = 0) se corren hasta quedar parejos (u = 1); v.n partes tomadas.
  const tabla = (v, K) => {
    const mal = [2, 7, 9, 14, 16], c = [0, ...mal.map((x, i) => x + v.u * (3 * (i + 1) - x)), 18], X = q => 30 + q * 280 / 18;
    let h = K.t(170, 24, v.t || '', 'ta');
    for (let i = 0; i < 6; i++) {
      h += K.r(X(c[i]), 46, X(c[i + 1]) - X(c[i]), 40, i < R(v.n) ? 'fa' : 'fn', 3);
      h += K.t((X(c[i]) + X(c[i + 1])) / 2, 106, `${R(c[i + 1] - c[i])}`, 's');
    }
    return h + K.cota(30, 120, 310, 120, 'toda la tabla: 18 cm') + K.t(170, 164, v.r || '', 'b tg');
  };
  // Múltiplos de 4 y de 6: el primero que se repite es 12.
  const multiplos = (v, K) => {
    let h = K.t(170, 22, v.t || '', 'ta');
    [[4, R(v.a), 36], [6, R(v.b), 82]].forEach(([k, n, y]) => {
      h += K.t(12, y + 20, `de ${k}`, 's tm', 'start');
      for (let i = 0; i < n; i++) h += K.r(55 + i * 44, y, 38, 30, R(v.m) && k * (i + 1) === 12 ? 'fg' : 'fa', 7) + K.t(74 + i * 44, y + 20, `${k * (i + 1)}`);
    });
    return h + K.t(95, 142, v.i || '', 'b') + K.t(245, 142, v.d || '', 'b') + K.t(170, 170, v.r || '', 's tm');
  };
  // Recta de 0.2 a 0.4 para meterse entre 1/4 y 1/3.
  const entre = (v, K) => {
    const X = q => 30 + (q - 0.2) * 1400, a = X(0.25), b = X(1 / 3), s = R(v.s);
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 90, 310, 90, 'lm') + K.l(a, 90, b, 90, 'lg gr');
    [[a, '1/4'], [b, '1/3']].forEach(([x, t]) => { h += K.l(x, 80, x, 100) + K.t(x, 70, t, 'b'); });
    if (s === 1) h += K.t(a, 122, '3/12', 's') + K.t(b, 122, '4/12', 's');
    if (s === 2) h += K.t(a, 122, '6/24', 's') + K.t(b, 122, '8/24', 's') + K.c(X(7 / 24), 90, 7, 'fo') + K.t(X(7 / 24), 122, '7/24', 'to');
    if (R(v.p)) h += K.c(X(2 / 7), 90, 7, 'fo') + K.t(X(2 / 7), 122, '2/7', 'to');
    return h + K.t(170, 158, v.r || '', 'b tg');
  };
  // Barra de 16 partes que se llena con pedazos hasta la marca de 13/16.
  const pedazosF = (v, K) => {
    const X = q => 26 + q * 18, a = R(v.a), b = R(v.b), c = R(v.c);
    let h = K.t(170, 20, v.t || '', 'ta') + tira(K, 26, 60, 288, 40, 16, 0);
    for (let i = 0; i < a; i++) h += K.r(X(i), 60, 18, 40, 'fa', 2);
    for (let i = 0; i < b; i++) h += K.r(X(8 + i), 60, 18, 40, 'fg', 2);
    for (let i = 0; i < c; i++) h += K.r(X(12 + i), 60, 18, 40, 'fo', 2);
    if (a === 8) h += K.t(X(4), 85, '1/2', 'b');
    if (b === 4) h += K.t(X(10), 85, '1/4', 'b');
    if (c === 1) h += K.t(X(12.5), 124, '1/16', 'to');
    return h + K.l(X(13), 48, X(13), 110, 'lf gr') + K.t(X(13), 40, '13/16', 'tf') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Jarra antes (7/9) y ahora (1/3, que se corta en novenos con v.k = 3).
  const jarra = (v, K) => {
    const k = Math.max(1, R(v.k)), g = R(v.g);
    let h = K.t(40, 34, 'antes: 7/9', 's', 'start') + tira(K, 40, 42, 260, 30, 9, 7);
    if (g) for (let i = 3; i < 7; i++) h += K.r(40 + i * 260 / 9, 42, 260 / 9, 30, 'ff', 2);
    h += K.t(40, 98, k === 3 ? 'ahora: 3/9' : 'ahora: 1/3', 's', 'start') + tira(K, 40, 106, 260, 30, 3 * k, k, 'fg');
    return h + K.l(40 + 260 / 3, 36, 40 + 260 / 3, 142, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Recta en doceavos, de 0 a 18/12.
  const doceavos = (v, K) => {
    const X = k => 22 + k * 16.4;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(18), 100, 'lm');
    for (let k = 0; k <= 18; k++) h += K.l(X(k), 95, X(k), 105, k % 6 ? 'lm' : '');
    [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, v.de, v.p, `${R(v.p)}/12`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // Un grupo en 9 partes iguales: 4 de ellas son 24 personas.
  const grupo = (v, K) => {
    const val = R(v.val), X = i => 26 + i * 32;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(28, 58, 152, 58, 'lg') + K.l(28, 54, 28, 64, 'lg') + K.l(152, 54, 152, 64, 'lg') + K.t(90, 48, '24 personas', 'tg');
    for (let i = 0; i < 9; i++) {
      h += K.r(X(i), 68, 32, 38, i < 4 ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < 4)) h += K.t(X(i) + 16, 93, '6', 'b');
    }
    return h + K.cota(26, 116, 314, 116, val === 2 ? 'total: 54 personas' : '¿cuántas en total?') + K.t(170, 160, v.r || '', 'b tg');
  };
  // Terreno de 20 lotes: v.s columnas sembradas; v.m marca primero lo sembrado y después su cuarta parte.
  const terreno = (v, K) => {
    const s = R(v.s), m = R(v.m);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) h += K.r(80 + c * 36 + 1, 34 + f * 28 + 1, 34, 26, c < s ? (m >= 2 && f === 3 ? 'fg' : 'fa') : 'fn', 4);
    if (m >= 1) h += K.l(79, 33, 224, 33, 'lg gr') + K.l(224, 33, 224, 147, 'lg gr') + K.l(224, 147, 79, 147, 'lg gr') + K.l(79, 147, 79, 33, 'lg gr');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Producto de fracciones escrito en grande, con los números que se tachan (v.k).
  const tachar = (v, K) => {
    const m = R(v.m), k = R(v.k), res = R(v.res);
    const fr = (x, n, d, tn, td, cls = '') => K.t(x, 70, n, `b ${cls}`) + K.l(x - 14, 80, x + 14, 80) + K.t(x, 102, d, `b ${cls}`)
      + (tn ? K.l(x - 11, 72, x + 11, 54, 'lf gr') : '') + (td ? K.l(x - 11, 104, x + 11, 86, 'lf gr') : '');
    const op = (x, s) => K.t(x, 86, s, 'b');
    let h = K.t(170, 24, v.t || '', 'ta');
    if (m === 0) {
      h += fr(52, '2', '3', 0, k) + op(88, '·') + fr(124, '3', '7', k, 0);
      if (res >= 1) h += op(162, '=') + fr(200, '6', '21', 0, 0);
      if (res >= 2) h += op(240, '=') + fr(282, '2', '7', 0, 0, 'to');
    } else {
      h += fr(34, '3', '4', 0, k) + op(66, '·') + fr(98, '4', '5', k, k) + op(130, '·') + fr(162, '5', '9', k, 0);
      if (res >= 1) h += op(198, '=') + fr(232, '3', '9', 0, 0);
      if (res >= 2) h += op(268, '=') + fr(304, '1', '3', 0, 0, 'to');
    }
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Coro de 20 personas: tres filas de la ciudad y una de veredas; en verde, quienes cantan en la tarde.
  const coro = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(160, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) {
      const canta = f < 3 ? a && c < 2 : b && c < 3;
      h += K.r(60 + c * 40 + 1, 34 + f * 26 + 1, 38, 24, canta ? 'fo' : f < 3 ? 'fa' : 'fg', 4);
    }
    return h + K.t(300, 78, 'ciudad', 's ta') + K.t(300, 130, 'veredas', 's tg') + K.t(170, 166, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de fracciones, veamos qué es **repartir** en partes iguales.', { dib: platos, v: { g: 1, u: 0, t: '', r: '' }, alto: 180 }, [
          ['Un entero es una cosa completa. Aquí, un paquete con 12 galletas.', { g: 1, t: 'el entero: 12 galletas' }],
          ['Repartir es separarlo en grupos. Entre 2 personas, cada una recibe 6.', { g: 2, t: 'entre 2 personas', r: '12 ÷ 2 = 6' }],
          ['El signo ÷ se lee «entre»: doce entre dos es igual a seis.', { r: '12 ÷ 2 = 6' }],
          ['Entre 3 personas, a cada una le tocan menos: 4 galletas.', { g: 3, t: 'entre 3 personas', r: '12 ÷ 3 = 4' }],
          ['El punto · significa «por». Al revés: 3 platos de 4 son 3 · 4 = 12.', { r: '3 · 4 = 12' }],
          ['Ojo: esto es repartir, pero no en partes iguales. A uno le tocaron 6 y a otros 3.', { u: 1, t: 'mal repartido', r: 'partes distintas' }],
        ], 'Repartir en partes iguales es dividir (÷): a todos les toca lo mismo.'),
        xpHaz('casillas', 'Reparte en partes iguales. ¿Cuánto le toca a cada uno?',
          { filas: [{ tex: '$18 \\div 3$', r: '6' }, { tex: '$28 \\div 4$', r: '7' }], fichas: ['6', '15', '7', '24', '9'], pista: 'Busca qué número, repetido 3 o 4 veces, da el total.' },
          '$18 \\div 3 = 6$ porque $3 \\cdot 6 = 18$, y $28 \\div 4 = 7$ porque $4 \\cdot 7 = 28$.'),
        xpMira('barras', 'Cada parte de un entero tiene **nombre**, según en cuántas partes iguales se corta. Escúchalos.', {}, [
          ['Cortado en 2 partes iguales, cada parte es un medio.', { barras: [{ n: 1, d: 2 }] }, '$\\tfrac12 \\text{: un medio}$'],
          ['Cortado en 3, cada parte es un tercio.', { barras: [{ n: 1, d: 3 }] }, '$\\tfrac13 \\text{: un tercio}$'],
          ['En 4, un cuarto. En 5, un quinto. En 6, un sexto.', { barras: [{ n: 1, d: 5 }] }, '$\\tfrac15 \\text{: un quinto}$'],
          ['Después vienen séptimo, octavo, noveno y décimo.', { barras: [{ n: 1, d: 10 }] }, '$\\tfrac{1}{10} \\text{: un décimo}$'],
          ['«Dos quintos»: arriba va el 2, las partes que tomas; abajo, el 5, en cuántas se cortó.', { barras: [{ n: 2, d: 5 }] }, '$\\tfrac25 \\text{: dos quintos}$'],
          ['Desde 11 partes se agrega «avos»: onceavos, doceavos, quinceavos.', { barras: [{ n: 5, d: 12 }] }, '$\\tfrac{5}{12} \\text{: cinco doceavos}$'],
        ], 'El nombre de la fracción dice cuántas partes se toman y en cuántas se cortó el entero.'),
        xpHaz('casillas', 'Escribe con números cada fracción que está en palabras.',
          { filas: [{ tex: '$\\text{dos tercios}$', r: '2/3' }, { tex: '$\\text{tres cuartos}$', r: '3/4' }, { tex: '$\\text{siete décimos}$', r: '7/10' }], fichas: ['2/3', '3/2', '3/4', '4/3', '7/10', '10/7'], pista: 'Primero va el número de partes que se toman; abajo, en cuántas se cortó.' },
          'Arriba, las partes que se toman; abajo, las partes en que se cortó el entero.')],
    ],
    previo: {
      'Comparar y sumar': [['Desde cero: el mismo denominador',
        xpMira('dibujo', 'Para juntar cuartos con sextos hace falta un corte que sirva a los dos. Para hallarlo usamos **múltiplos**.', { dib: multiplos, v: { a: 0, b: 0, m: 0, t: '', i: '', d: '', r: '' }, alto: 184 }, [
          ['Un múltiplo de 4 sale al multiplicar 4 por 1, por 2, por 3, y así.', { a: 6, t: 'múltiplos' }],
          ['Los múltiplos de 6 se hacen igual: 6, 12, 18, 24 y siguen.', { b: 6 }],
          ['El 12 aparece en las dos filas. Es el primer número que se repite.', { m: 1, r: 'el más pequeño que comparten: 12' }],
          ['Por eso cuartos y sextos se pueden convertir en doceavos.', { t: 'denominador común: 12' }],
          ['Un cuarto: abajo se pasó de 4 a 12, por 3. Arriba también por 3: 3/12.', { i: '1/4 = 3/12' }],
          ['Un sexto: de 6 a 12 es por 2. Arriba también por 2: 2/12.', { d: '1/6 = 2/12', r: 'ahora son pedazos del mismo tamaño' }],
        ], 'Denominador común: un número que sea múltiplo de los dos denominadores. Arriba se multiplica por lo mismo que abajo.'),
        xpHaz('casillas', '¿Cuál es el **denominador común más pequeño** de cada pareja?',
          { filas: [{ tex: '$\\tfrac13 \\text{ y } \\tfrac15$', r: '15' }, { tex: '$\\tfrac14 \\text{ y } \\tfrac{1}{10}$', r: '20' }], fichas: ['8', '15', '14', '20', '40'], pista: 'Escribe los múltiplos del número mayor y para en el primero que también sea del otro.' },
          'Para tercios y quintos sirve 15; para cuartos y décimos, 20.')]],
    },
    luego: {
      'Partes iguales': [['Paso a paso: cortar parejo',
        xpMira('dibujo', 'Una tabla de **18 cm** tiene que quedar cortada en sextos para tomar cinco. Pero alguien marcó mal los cortes.', { dib: tabla, v: { u: 0, n: 0, t: '', r: '' }, alto: 180 }, [
          ['Los números de abajo dicen cuánto mide cada pedazo, en centímetros.', { t: 'cortes disparejos' }],
          ['Unos miden 2 cm y otros 5 cm. Así ningún pedazo es un sexto.', { r: '2 no es igual a 5' }],
          ['Sextos son 6 partes iguales. Largo de cada una: 18 entre 6, que da 3.', { r: '18 ÷ 6 = 3 cm' }],
          ['Corremos los cortes a 3, 6, 9, 12 y 15 cm. Ahora todos miden 3.', { u: 1, t: 'cortes parejos' }],
          ['Ya podemos tomar cinco sextos: cinco pedazos de la tabla.', { n: 5, t: 'tomamos 5/6' }],
          ['Cinco pedazos de 3 cm son 15 cm. Quedó sin tomar un sexto.', { r: '5 · 3 = 15 cm' }],
        ], 'Primero largo total ÷ número de partes; después se toman las partes que dice el numerador.'),
        xpHaz('casillas', 'Una cuerda de **32 cm** se corta en octavos. ¿Cuánto mide un octavo? ¿Y tres octavos?',
          { filas: [{ tex: '$\\tfrac18$', r: '4 cm' }, { tex: '$\\tfrac38$', r: '12 cm' }], fichas: ['4 cm', '8 cm', '12 cm', '28 cm', '3 cm'], pista: 'Reparte los 32 cm en 8 partes iguales y luego junta tres.' },
          '$32 \\div 8 = 4$ cm cada octavo, y tres octavos son $3 \\cdot 4 = 12$ cm.')]],
      'Fracciones equivalentes': [['Paso a paso: hallar una gemela',
        xpMira('barras', 'Piden una fracción que mida lo mismo que **6/14** pero con **más** de 14 partes. Vamos en dos pasos.', {}, [
          ['Esta es 6/14: la barra cortada en 14 partes y 6 tomadas.', { barras: [{ n: 6, d: 14, label: '6/14' }] }, '$\\tfrac{6}{14}$'],
          ['Paso 1, simplificar: 6 y 14 se pueden dividir entre 2. Queda 3/7.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 3, d: 7, label: '3/7' }] }, '$\\tfrac{6 \\div 2}{14 \\div 2} = \\tfrac37$'],
          ['Paso 2: multiplicamos arriba y abajo de 3/7 por 3. Sale 9/21.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{3 \\cdot 3}{7 \\cdot 3} = \\tfrac{9}{21}$'],
          ['9/21 tiene 21 partes, más de 14, y termina justo donde 6/14.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ['No es la única: por 4 sale 12/28, que también vale lo mismo.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }, { n: 12, d: 28, label: '12/28' }] }, '$\\tfrac37 = \\tfrac{9}{21} = \\tfrac{12}{28}$'],
        ], 'Simplifica y después multiplica arriba y abajo por el mismo número hasta tener las partes que te piden.'),
        xpHaz('casillas', 'Simplifica la primera. A la segunda escríbela con **27 partes**.',
          { filas: [{ tex: '$\\tfrac{10}{16}$', r: '5/8' }, { tex: '$\\tfrac29$', r: '6/27' }], fichas: ['5/8', '8/10', '6/27', '2/27', '20/27'], pista: 'En la segunda, mira por cuánto hay que multiplicar el 9 para llegar a 27.' },
          '$\\tfrac{10}{16} = \\tfrac58$ dividiendo entre 2, y $\\tfrac29 = \\tfrac{6}{27}$ multiplicando por 3.')]],
      'Comparar y sumar': [
        ['Paso a paso: meterse en medio',
          xpMira('dibujo', '¿Se puede hallar una fracción **entre** 1/4 y 1/3, o sea, mayor que 1/4 y menor que 1/3? Sí. Mira cómo.', { dib: entre, v: { s: 0, p: 0, t: 'buscamos una fracción en medio', r: '' }, alto: 174 }, [
            ['En la recta, lo amarillo es la zona entre un cuarto y un tercio.', {}],
            ['En doceavos son 3/12 y 4/12. Entre 3 y 4 no cabe otro número entero.', { s: 1 }],
            ['Probemos otro corte, séptimos. El candidato es 2/7.', { s: 0, p: 1, t: 'probemos con 2/7' }],
            ['Cruzado: 2 de arriba por 4 de abajo da 8; 1 por 7 da 7. Gana 2/7.', { r: '8 y 7: 2/7 es mayor que 1/4' }],
            ['Con 1/3: 2 · 3 = 6 para 2/7 y 1 · 7 = 7 para 1/3. Gana 1/3.', { r: '6 y 7: 2/7 es menor que 1/3' }],
            ['Otro camino: partes el doble de finas. Entre 6/24 y 8/24 está 7/24.', { s: 2, p: 0, t: 'otro camino: veinticuatroavos', r: 'hay muchas respuestas' }],
          ], 'Prueba una fracción y compárala en cruz con las dos; o usa un corte más fino y escoge una de en medio.'),
          xpHaz('casillas', 'Pon en cada pareja una fracción que caiga **en medio**. Compara en cruz.',
            { filas: [{ tex: '$\\tfrac15 \\text{ y } \\tfrac14$', r: '2/9' }, { tex: '$\\tfrac23 \\text{ y } \\tfrac34$', r: '5/7' }], fichas: ['1/6', '2/9', '5/7', '4/5', '5/8'], pista: 'Prueba una ficha: debe ganarle a la primera y perder con la segunda.' },
            '$\\tfrac15 < \\tfrac29 < \\tfrac14$ y $\\tfrac23 < \\tfrac57 < \\tfrac34$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Hay pedazos sueltos: 1/2, 1/3, 1/4, 1/8 y 1/16. ¿Cuáles **tres** llenan justo **13/16** de la barra?', { dib: pedazosF, v: { a: 0, b: 0, c: 0, t: 'meta: llegar a la raya roja', r: '' }, alto: 172 }, [
            ['La barra está en 16 partes. La raya roja está en la parte 13.', {}],
            ['Pasamos cada pedazo a dieciseisavos: 1/2 son 8, 1/4 son 4 y 1/8 son 2.', { r: '1/2 = 8/16   1/4 = 4/16' }],
            ['El tercio no sirve: 16 no se reparte en 3 partes enteras. Se descarta.', { r: '1/3 no cabe exacto' }],
            ['Ponemos el medio: 8 partes. Faltan 5 para llegar a 13.', { a: 8, r: 'faltan 13 − 8 = 5' }],
            ['Agregamos un cuarto: 4 partes más y vamos en 12. Falta 1.', { b: 4, r: 'faltan 5 − 4 = 1' }],
            ['El último es 1/16. En total 8 + 4 + 1 = 13 partes. ¡Justo!', { c: 1, r: '8 + 4 + 1 = 13' }],
          ], 'Pasa todos los pedazos al mismo denominador y busca los que sumen exactamente lo que pide la meta.'),
          xpHaz('fichas', 'La barra está en **18 partes**. Pon **dos** pedazos que juntos lleguen justo a 11/18.',
            { slots: [{ x: 105, y: 100, w: 70 }, { x: 235, y: 100, w: 70 }], fichas: ['1/2', '1/3', '1/9', '1/6'], alto: 130,
              fondo: K => tira(K, 26, 30, 288, 34, 18, 0) + K.l(26 + 11 * 16, 20, 26 + 11 * 16, 72, 'lf gr') + K.t(26 + 11 * 16, 14, '11/18', 'tf') + K.t(170, 106, '+', 'b'),
              cumple: q => q.flat().sort().join() === '1/2,1/9', sol: ['1/2', '1/9'], pista: 'Convierte cada pedazo a partes de 18 y busca dos que sumen 11.' },
            '$\\tfrac12 + \\tfrac19 = \\tfrac{9}{18} + \\tfrac{2}{18} = \\tfrac{11}{18}$.')],
        ['Paso a paso: restar lo gastado',
          xpMira('dibujo', 'Una jarra estaba llena hasta **7/9** y ahora marca **1/3**. ¿Qué fracción se gastó? Se resta.', { dib: jarra, v: { k: 1, g: 0, r: '' }, alto: 182 }, [
            ['Arriba, cómo estaba la jarra. Abajo, cómo quedó.', {}],
            ['Lo gastado es lo de antes menos lo de ahora: 7/9 menos 1/3.', { r: '7/9 − 1/3 = ?' }],
            ['Para restar se necesitan pedazos iguales. Cada tercio se corta en 3.', { k: 3, r: '1/3 = 3/9' }],
            ['De 7 novenos quedaron 3. En naranja están los 4 que ya no están.', { g: 1, r: '7/9 − 3/9 = 4/9' }],
            ['Comprueba sumando: lo que queda, 3/9, más lo gastado, 4/9, da 7/9.', { r: '3/9 + 4/9 = 7/9' }],
            ['Error: restar arriba y abajo da 6/6, la jarra entera. Imposible gastar tanto.', { r: 'nunca se restan los de abajo' }],
          ], 'Para restar: el mismo denominador y se restan solo los numeradores. El denominador no cambia.'),
          xpHaz('casillas', 'Pasa a partes del mismo tamaño y resta.',
            { filas: [{ tex: '$\\tfrac{9}{10} - \\tfrac12$', r: '4/10' }, { tex: '$\\tfrac45 - \\tfrac12$', r: '3/10' }], fichas: ['4/10', '3/10', '8/8', '3/3', '13/10'], pista: 'En décimos: un medio son cinco décimos y cuatro quintos son ocho.' },
            '$\\tfrac{9}{10} - \\tfrac{5}{10} = \\tfrac{4}{10}$ y $\\tfrac{8}{10} - \\tfrac{5}{10} = \\tfrac{3}{10}$.')],
        ['Paso a paso: saltar en doceavos',
          xpMira('dibujo', 'En esta recta cada marca es **un doceavo**. Sumar es saltar a la derecha y restar, a la izquierda.', { dib: doceavos, v: { de: 0, p: 0, t: '12 marcas hacen 1 entero', r: '' }, alto: 190 }, [
            ['Con 12 marcas se llega al 1. Pasado el 1 hay más de un entero.', {}],
            ['Para 1/6 + 1/4, primero a doceavos: 1/6 es 2/12 y 1/4 es 3/12.', { de: 2, p: 2, t: '1/6 + 1/4', r: '1/6 = 2/12   1/4 = 3/12' }],
            ['La ficha sale de la marca 2 y salta 3 marcas a la derecha: cae en 5.', { p: 5, r: '2/12 + 3/12 = 5/12' }],
            ['Ahora 5/6 − 1/4. Salimos de 10/12 y retrocedemos 3 marcas.', { de: 10, p: 7, t: '5/6 − 1/4', r: '10/12 − 3/12 = 7/12' }],
            ['Y 2/3 + 3/4: salimos de 8/12 y avanzamos 9 marcas.', { de: 8, p: 17, t: '2/3 + 3/4', r: '8/12 + 9/12 = 17/12' }],
            ['17/12 pasa del 1: es un entero, 12/12, y 5 doceavos más. Es correcto.', { r: '17/12 = 12/12 + 5/12' }],
          ], 'Convierte a doceavos: la primera fracción dice dónde sales y la segunda cuántas marcas saltas.'),
          xpHaz('dibujo', 'La ficha sale de 1/4, que es la marca 3. Llévala al resultado de **1/4 + 5/6**.',
            { alto: 176, v: { k: 3 }, manijas: [{ k: 'k', min: 0, max: 18, et: 'marca donde cae' }], metas: { k: 13 },
              dib: (v, K) => {
                const X = k => 22 + k * 16.4; let h = K.l(22, 56, X(18), 56, 'lm') + K.t(170, 20, '1/4 + 5/6', 'b ta');
                for (let k = 0; k <= 18; k++) h += K.l(X(k), 51, X(k), 61, k % 6 ? 'lm' : '');
                [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 78, t, 's tm'); });
                return h + K.c(X(v.k), 56, 8, 'fo') + K.t(170, 104, `estás en ${Math.round(v.k)}/12`, 'to');
              } },
            '$\\tfrac56 = \\tfrac{10}{12}$: desde 3 saltas 10 marcas y caes en $\\tfrac{13}{12}$.')]],
      'La fracción de una cantidad': [
        ['Paso a paso: de la parte al total',
          xpMira('dibujo', 'Ahora al revés: **24 personas** son **4/9** de un grupo. ¿Cuántas personas hay en todo el grupo?', { dib: grupo, v: { val: 0, t: '', r: '' }, alto: 172 }, [
            ['El denominador 9 dice que el grupo entero son 9 partes iguales.', { t: 'el entero: 9 partes' }],
            ['El numerador 4 dice que las 24 personas ocupan 4 de esas partes.', { t: '4 partes son 24' }],
            ['Entonces en una sola parte hay 24 entre 4: son 6 personas.', { val: 1, r: '24 ÷ 4 = 6' }],
            ['Todas las partes son iguales: en cada una de las 9 hay 6.', { val: 2, t: 'las 9 partes' }],
            ['El total son 9 partes de 6, o sea 54 personas.', { r: '9 · 6 = 54' }],
            ['Comprueba: 54 entre 9 es 6, y por 4 da 24. Cuadra.', { r: '4/9 de 54 = 24' }],
          ], 'Si conoces la parte: divídela entre el numerador para hallar una parte y multiplica por el denominador.'),
          xpHaz('casillas', '¿Cuál es el **total**? Primero halla cuánto vale una sola parte.',
            { filas: [{ tex: '$18 \\text{ son } \\tfrac27$', r: '63' }, { tex: '$40 \\text{ son } \\tfrac58$', r: '64' }], fichas: ['63', '25', '64', '36', '126'], pista: 'Divide la cantidad entre el número de arriba y multiplica por el de abajo.' },
            '$18 \\div 2 = 9$ y $9 \\cdot 7 = 63$; $40 \\div 5 = 8$ y $8 \\cdot 8 = 64$.')],
        ['Paso a paso: una parte de otra',
          xpMira('dibujo', 'Un terreno tiene 20 lotes. Se siembran **4/5** y **un cuarto de lo sembrado** es papa. ¿Dónde está la papa?', { dib: terreno, v: { s: 0, m: 0, t: '20 lotes iguales', r: '' }, alto: 186 }, [
            ['El terreno está en 5 columnas de 4 lotes cada una.', {}],
            ['Sembrar 4/5 es ocupar 4 de las 5 columnas: 16 lotes.', { s: 4, t: 'sembrado: 4/5', r: '16 lotes sembrados' }],
            ['La papa es un cuarto de lo sembrado. Miramos solo esos 16, no los 20.', { m: 1, t: 'miramos solo lo sembrado' }],
            ['Un cuarto de 16 es 16 entre 4: la papa ocupa 4 lotes.', { m: 2, t: 'papa: 1/4 de lo sembrado', r: '16 ÷ 4 = 4 lotes' }],
            ['Respecto a todo el terreno son 4 de 20: 4/20, o sea 1/5.', { r: '4/20 = 1/5 del terreno' }],
            ['Atajo: «de» es multiplicar. Arriba por arriba y abajo por abajo.', { t: '«de» quiere decir por', r: '1/4 · 4/5 = 4/20' }],
          ], 'Una parte **de** otra parte se multiplica: numerador por numerador y denominador por denominador.'),
          xpHaz('rejilla', 'En este terreno de 20 lotes se siembran 3/5. Marca **la mitad de lo sembrado**.',
            { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 6, sol: [0, 1, 2, 5, 6, 7], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ lotes}$`, lleno: c => c.filter(x => x === 1).length >= 6, pista: 'Primero cuenta cuántos lotes son 3/5 de 20 y después saca su mitad.' },
            '$\\tfrac35$ de 20 son 12 lotes y la mitad es 6: $\\tfrac12 \\cdot \\tfrac35 = \\tfrac{3}{10}$.')],
        ['Paso a paso: tachar al multiplicar',
          xpMira('dibujo', 'Al multiplicar fracciones hay un atajo para no hacer cuentas grandes: **tachar** lo que se repite arriba y abajo.', { dib: tachar, v: { m: 0, k: 0, res: 0, t: '', r: '' }, alto: 156 }, [
            ['Multiplicamos arriba por arriba y abajo por abajo: sale 6/21.', { res: 1, r: '2 · 3 = 6   3 · 7 = 21' }],
            ['6/21 se simplifica entre 3 y queda 2/7.', { res: 2 }],
            ['Ese 3 estaba abajo y arriba: se podía tachar desde el comienzo.', { k: 1, t: 'un 3 arriba y un 3 abajo', r: '3 ÷ 3 = 1' }],
            ['Ahora una cadena de tres fracciones. Busca números repetidos.', { m: 1, k: 0, res: 0, t: 'tres fracciones', r: '' }],
            ['El 4 está abajo y arriba, y el 5 también. Los tachamos.', { k: 1, t: 'se tachan los 4 y los 5' }],
            ['Solo quedan el 3 de arriba y el 9 de abajo: 3/9, que es 1/3.', { res: 2, r: 'quedó 3/9 = 1/3' }],
          ], 'En un producto, un número de arriba y el mismo de abajo se tachan: dividir los dos entre él no cambia el valor.'),
          xpHaz('casillas', 'Multiplica tachando lo que se repita.',
            { filas: [{ tex: '$\\tfrac56 \\cdot \\tfrac{6}{11}$', r: '5/11' }, { tex: '$\\tfrac47 \\cdot \\tfrac78$', r: '4/8' }], fichas: ['5/11', '4/8', '11/17', '11/15', '6/13'], pista: 'Tacha el número que está arriba en una y abajo en la otra, y mira lo que queda.' },
            'Se tachan los 6 y queda $\\tfrac{5}{11}$; se tachan los 7 y queda $\\tfrac48 = \\tfrac12$.')],
        ['Paso a paso: varios grupos',
          xpMira('dibujo', 'En un coro, **3/4** son de la ciudad. En la tarde cantan 2/5 de ellos y 3/5 de los demás. ¿Qué parte del coro canta?', { dib: coro, v: { a: 0, b: 0, t: 'coro de 20 cuadros', r: '' }, alto: 178 }, [
            ['Tres de las cuatro filas son de la ciudad: 3/4 del coro.', { r: 'ciudad: 3/4' }],
            ['«Los demás» es lo que falta para el entero: 1 − 3/4 = 1/4, de veredas.', { r: '4/4 − 3/4 = 1/4' }],
            ['De la ciudad cantan 2/5. Ese «de» es por: 2/5 · 3/4 = 6/20 del coro.', { a: 1, r: '2/5 · 3/4 = 6/20' }],
            ['De las veredas cantan 3/5: 3/5 · 1/4 = 3/20 del coro.', { b: 1, r: '3/5 · 1/4 = 3/20' }],
            ['Las dos ya son partes del coro entero, así que se pueden sumar.', { r: '6/20 + 3/20 = 9/20' }],
            ['No sumes 2/5 con 3/5: cada una habla de un grupo distinto.', { r: 'cada fracción, con su grupo' }],
          ], 'Pasa cada fracción a parte del total (multiplicando) y solo después suma. «Los demás» es 1 menos lo conocido.'),
          xpHaz('casillas', 'En un taller, 2/3 son mujeres. Usan gafas 1/2 de las mujeres y 1/4 de los hombres. ¿Qué parte del taller usa gafas?',
            { filas: [{ tex: '$\\text{mujeres con gafas}$', r: '1/3' }, { tex: '$\\text{hombres con gafas}$', r: '1/12' }, { tex: '$\\text{total con gafas}$', r: '5/12' }], fichas: ['1/3', '1/12', '5/12', '3/4', '1/4', '2/15'], pista: 'Los hombres son lo que falta para el entero. Multiplica cada fracción por su grupo y luego suma.' },
            'Mujeres $\\tfrac13$ y hombres $\\tfrac{1}{12}$. En total $\\tfrac{4}{12} + \\tfrac{1}{12} = \\tfrac{5}{12}$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Se pinta **1/3** de una pared en la mañana y **2/9** en la tarde. Aquí están los errores más comunes.', { dib: errores, v: { m1: '1/3 + 2/9 = 3/12', b1: '3/9 + 2/9 = 5/9', f1: 0, m2: 'falta 5/9', b2: '1 − 5/9 = 4/9', f2: 0, m3: '1/2 + 4/5', b3: '1/2 · 4/5', f3: 0 }, alto: 192 }, [
            ['Error 1: sumar arriba con arriba y abajo con abajo.', { f1: 1 }],
            ['Bien: primero el mismo denominador. En novenos, 3/9 más 2/9 da 5/9.', {}],
            ['Error 2: responder lo pintado cuando preguntan lo que falta.', { f2: 1 }],
            ['La pared entera es 9/9. Falta 9/9 menos 5/9, o sea 4/9.', {}],
            ['Error 3: sumar cuando dice «de». La mitad de 4/5 se multiplica.', { f3: 1 }],
            ['Antes de operar pregunta: ¿junto pedazos, o saco una parte de una parte?', {}],
          ], 'Para sumar, mismo denominador. «Lo que falta» es 1 menos lo hecho. «De» es multiplicar.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$\\tfrac12 + \\tfrac38$', r: '7/8' }, { tex: '$1 - \\tfrac{3}{11}$', r: '8/11' }, { tex: '$\\tfrac13 \\text{ de } \\tfrac67$', r: '2/7' }], fichas: ['7/8', '4/10', '8/11', '3/11', '2/7', '7/10'], pista: 'En octavos para la primera; el 1 en onceavos para la segunda; multiplica en la tercera.' },
            '$\\tfrac48 + \\tfrac38 = \\tfrac78$, $\\tfrac{11}{11} - \\tfrac{3}{11} = \\tfrac{8}{11}$ y $\\tfrac13 \\cdot \\tfrac67 = \\tfrac27$.')]],
    },
    practica: {
      'Paso a paso: cortar parejo': ['corta-iguales'],
      'Paso a paso: hallar una gemela': ['fraccion-gemela'],
      'Paso a paso: meterse en medio': ['entre-fracciones'],
      'Paso a paso: armar con pedazos': ['piezas-exactas'],
      'Paso a paso: restar lo gastado': ['resta-falta'],
      'Paso a paso: saltar en doceavos': ['lanza-fraccion'],
      'Paso a paso: de la parte al total': ['total-escondido'],
      'Paso a paso: una parte de otra': ['parte-de-parte'],
      'Paso a paso: varios grupos': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Repartir, nombrar, igualar, comparar, sumar, restar, multiplicar fracciones y hallar la parte o el total.',
  });

  // ======================================================================================================= pu-cm-3
  // Cinco cifras en casillas y un punto decimal que se corre (v.p: cuántas cifras quedan a su izquierda).
  const punto = (v, K) => {
    const d = [0, 3, 5, 0, 0], p = R(v.p);
    let h = K.t(170, 30, v.t || '', 'ta');
    d.forEach((c, i) => {
      const sirve = i < p ? d.slice(0, i + 1).some(Boolean) || i === p - 1 : d.slice(i).some(Boolean);
      h += K.f(sirve ? 1 : 0.3, K.r(40 + i * 50, 48, 40, 48, sirve ? 'fa' : 'fn', 8) + K.t(60 + i * 50, 80, `${c}`, 'b'));
    });
    return h + K.c(35 + v.p * 50, 97, 5, 'fF') + K.t(170, 136, v.r || '', 'b tg');
  };
  // Sesenta sillas en 10 columnas: cada columna es el 10 %.
  const sillas = (v, K) => {
    const k = R(v.k);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let c = 0; c < 10; c++) for (let f = 0; f < 6; f++) h += K.r(30 + c * 28 + 2, 34 + f * 22 + 2, 24, 18, c * 6 + f < k ? (c * 6 + f < 18 ? 'fa' : 'fg') : 'fn', 4);
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Barra de 0 % a 100 % llena hasta v.p, con la fracción y el decimal escritos arriba.
  const idiomas = (v, K) => K.t(170, 28, v.f || '', 'b ta') + K.t(170, 56, v.d || '', 'b') + K.r(30, 74, 280, 32, 'fn', 6) + K.r(30, 74, 2.8 * v.p, 32, 'fa', 6)
    + [0, 25, 50, 75, 100].map(q => K.l(30 + 2.8 * q, 108, 30 + 2.8 * q, 116, 'lm')).join('') + K.t(30, 132, '0 %', 's tm') + K.t(170, 132, '50 %', 's tm') + K.t(310, 132, '100 %', 's tm')
    + K.t(170, 166, v.r || '', 'b tg');
  // Recta de 0 % a 100 % con marcas de 5 en 5.
  const marcas5 = (v, K) => {
    const X = k => 22 + k * 14.8;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(20), 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 95, X(k), 105, k % 10 ? 'lm' : '');
    [[0, '0 %'], [10, '50 %'], [20, '100 %']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, 0, v.p, `${R(v.p) * 5} %`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // La parte (12 de 80 canciones) y debajo la barra de porcentaje.
  const cuanto = (v, K) => {
    const a = R(v.a);
    let h = K.t(30, 30, 'todo: 80 canciones', 's', 'start') + K.r(30, 40, 280, 30, 'fn', 5);
    if (a) h += K.r(30, 40, 42, 30, 'fa', 5) + K.t(30, 90, 'parte: 12 de salsa', 's ta', 'start');
    h += K.r(30, 104, 280, 28, 'fn', 5) + K.r(30, 104, 2.8 * v.p, 28, 'fg', 5) + K.t(30, 148, '0 %', 's tm') + K.t(310, 148, '100 %', 's tm');
    if (R(v.p) > 0) h += K.t(38 + 2.8 * v.p, 123, `${R(v.p)} %`, 'tg', 'start');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Total de 300 que se llena con pedazos fáciles hasta el 61 %.
  const faciles = (v, K) => {
    const X = q => 30 + 2.8 * q;
    let h = K.t(30, 24, 'total: 300', 's', 'start') + K.r(30, 60, 280, 36, 'fn', 4) + K.r(30, 60, 2.8 * v.a, 36, 'fa', 3) + K.r(X(50), 60, 2.8 * v.b, 36, 'fg', 3) + K.r(X(60), 60, 2.8 * v.c, 36, 'fo', 3);
    if (R(v.a) === 50) h += K.t(X(25), 83, '150', 'b');
    if (R(v.b) === 10) h += K.t(X(55), 83, '30');
    return h + K.l(X(61), 48, X(61), 108, 'lf') + K.t(X(61), 40, '61 %', 'tf') + K.t(170, 134, v.r || '', 'b tg') + K.t(170, 160, v.n || '', 's tm');
  };
  // Diez partes de 10 %: las k que quedaron valen 56 mil.
  const morral = (v, K) => {
    const k = R(v.k), val = R(v.val), X = i => 30 + i * 28;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 10; i++) {
      h += K.r(X(i), 60, 28, 36, i < k ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < k)) h += K.t(X(i) + 14, 83, '8', 'b');
    }
    if (k === 7) h += K.l(32, 50, X(7) - 2, 50, 'lg') + K.t(128, 42, 'quedó: 56 mil', 'tg');
    return h + K.cota(30, 108, 310, 108, val === 2 ? 'antes: 80 mil' : 'antes: ¿cuánto?') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Precio de antes y precio nuevo: lo que sobra hay que quitarlo del nuevo.
  const regreso = (v, K) => {
    const s = 280 / 250, n = v.n, q = R(v.q);
    let h = K.t(30, 34, 'antes: 100', 's', 'start') + K.r(30, 42, 100 * s, 28, 'fa', 4);
    h += K.t(30, 96, `ahora: ${R(n)}`, 's', 'start') + K.r(30, 104, Math.min(100, n) * s, 28, 'fa', 4);
    if (n > 100) h += K.r(30 + 100 * s, 104, (n - 100) * s, 28, q ? 'ff' : 'fg', 4);
    if (q && n > 140) h += K.t(30 + (100 + (n - 100) / 2) * s, 123, `sobran ${R(n - 100)}`, 's');
    return h + K.l(30 + 100 * s, 38, 30 + 100 * s, 138, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un precio que sube y baja; la raya marca los 100 del comienzo.
  const cambios = (v, K) => {
    const s = 280 / 150, q = R(v.q), p = v.p;
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 56, (q ? 90 : p) * s, 38, 'fa', 5);
    if (q) h += K.r(30 + 90 * s, 56, 60 * s, 38, 'ff', 5) + K.t(30 + 120 * s, 80, 'se va 60', 's');
    return h + K.l(30 + 100 * s, 46, 30 + 100 * s, 106, 'lg gr') + K.t(30 + 100 * s, 40, '100', 'tg') + K.t(30, 122, `precio: ${R(q ? 90 : p)}`, 'b', 'start') + K.t(170, 154, v.r || '', 'b tg');
  };
  // Porcentaje de un porcentaje: colegio, los del bus y, de esos, los que toman dos.
  const cascada = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(30, 24, 'colegio: 600', 's', 'start') + K.r(30, 32, 280, 28, 'fn', 4);
    if (a) h += K.t(30, 80, a === 2 ? 'en bus: 420' : 'en bus: 70 %', 's ta', 'start') + K.r(30, 88, 196, 28, 'fa', 4);
    if (b) h += K.t(30, 136, b === 2 ? 'dos buses: 168' : 'dos buses: 40 % de esos', 's tg', 'start') + K.r(30, 144, 78.4, 28, 'fg', 4);
    return h + K.t(170, 196, v.r || '', 'b tg');
  };
  // Club: niños y adultos; de los adultos, la cuarta parte nada.
  const club = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 36, 112, 34, 'fg', 4) + K.t(86, 58, 'niños 40 %', 's') + K.r(142, 36, 168, 34, a ? 'fa' : 'fn', 4) + K.t(226, 58, a ? 'adultos 60 %' : 'el resto', 's');
    h += K.r(30, 94, 280, 30, 'fn', 4);
    if (b) h += K.r(142, 94, 42, 30, 'fo', 4) + K.t(163, 142, 'nadan', 's to');
    return h + K.t(170, 172, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-3', {
    antes: [
      ['Desde cero: el punto decimal',
        xpMira('cien', 'Empecemos desde cero con los **decimales**: números con un punto, para escribir pedazos de un entero.', {}, [
          ['Un entero, como un litro de jugo, es esta cuadrícula completa.', { k: 100 }, '$1 \\text{ entero}$'],
          ['Está partida en 100 casillas. Una sola es un centésimo: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Una fila de 10 casillas es un décimo del entero: 0.1.', { k: 10 }, '$\\tfrac{1}{10} = 0.1$'],
          ['En 0.07, el 7 está en el segundo lugar: son 7 casillas.', { k: 7 }, '$0.07 = \\tfrac{7}{100}$'],
          ['En 0.7, el 7 está en el primer lugar: son 7 filas, 70 casillas.', { k: 70 }, '$0.7 = \\tfrac{7}{10} = \\tfrac{70}{100}$'],
          ['Agregar un cero al final no cambia nada: 0.7 es igual a 0.70.', { k: 70 }, '$0.7 = 0.70$'],
        ], 'Primer lugar tras el punto: décimos; segundo: centésimos. $0.7 = 0.70$, pero $0.07$ es diez veces menor.'),
        xpHaz('cien', 'La cuadrícula es 1 entero. Pinta **0.09** de ella.', { meta: 9 }, '$0.09 = \\tfrac{9}{100}$: nueve casillas, menos que una fila.'),
        xpMira('dibujo', 'Un truco que usaremos todo el tiempo: **multiplicar o dividir por 10 y por 100** es correr el punto.', { dib: punto, v: { p: 2, t: '', r: '' }, alto: 152 }, [
          ['Este es 3.5: tres enteros y cinco décimos. Los ceros claros no cuentan.', { t: 'el número 3.5', r: '3.5' }],
          ['Por 10, el punto se corre un lugar a la derecha: queda 35.', { p: 3, t: 'por 10: un lugar a la derecha', r: '3.5 · 10 = 35' }],
          ['Por 100, se corre dos lugares desde donde estaba: queda 350.', { p: 4, t: 'por 100: dos lugares', r: '3.5 · 100 = 350' }],
          ['Dividir hace lo contrario. Partimos otra vez de 35.', { p: 3, t: 'partimos de 35', r: '35' }],
          ['Entre 100, el punto se corre dos lugares a la izquierda: 0.35.', { p: 1, t: 'entre 100: dos lugares', r: '35 ÷ 100 = 0.35' }],
        ], 'Por 10 o por 100: el punto va a la derecha, un lugar por cada cero. Al dividir, a la izquierda.'),
        xpHaz('casillas', 'Corre el punto y halla cada resultado.',
          { filas: [{ tex: '$0.8 \\cdot 100$', r: '80' }, { tex: '$6 \\div 100$', r: '0.06' }], fichas: ['80', '8', '0.06', '0.6', '800'], pista: 'Son dos lugares: a la derecha si multiplicas, a la izquierda si divides.' },
          '$0.8 \\cdot 100 = 80$ y $6 \\div 100 = 0.06$.')],
    ],
    luego: {
      'De cada 100': [['Paso a paso: cuando no son 100',
        xpMira('dibujo', 'En un auditorio hay **60 sillas**, no 100. ¿Cuántas son el **35 %**? Se arma con partes fáciles.', { dib: sillas, v: { k: 0, t: '60 sillas', r: '' }, alto: 198 }, [
          ['El signo % se lee «por ciento». Aquí no son 100 sillas, sino 60.', {}],
          ['Por eso 35 % no son 35 sillas: es una parte de las 60.', { r: '35 % no es 35 sillas' }],
          ['El 10 % es una de 10 partes iguales. 60 entre 10 son 6 sillas: una columna.', { k: 6, t: '10 %: una columna', r: '60 ÷ 10 = 6' }],
          ['El 30 % son tres veces el 10 %: tres columnas, 18 sillas.', { k: 18, t: '30 %: tres columnas', r: '3 · 6 = 18' }],
          ['El 5 % es la mitad del 10 %: media columna, 3 sillas.', { k: 21, t: 'y 5 % más: media columna', r: '6 ÷ 2 = 3' }],
          ['En total, 18 más 3: el 35 % de 60 son 21 sillas.', { t: '35 % de 60', r: '18 + 3 = 21' }],
        ], 'Halla el 10 % dividiendo entre 10; con él y con su mitad (5 %) se arman muchos porcentajes.'),
        xpHaz('rejilla', 'Ahora son **20 sillas**. Marca las que forman el **15 %**.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 3, sol: [0, 1, 2], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ sillas}$`, lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Primero el 10 % de 20 y después la mitad de eso. Junta los dos.' },
          'El 10 % de 20 son 2 y el 5 % es 1: el 15 % son $2 + 1 = 3$ sillas.')]],
      'Fracción, decimal y porcentaje': [
        ['Paso a paso: los tres idiomas',
          xpMira('dibujo', 'Para saber en qué **porcentaje** va un número, se escribe «de cada 100». Con fracciones y con decimales.', { dib: idiomas, v: { p: 0, f: '', d: '', r: '' }, alto: 182 }, [
            ['Empecemos con 34/40. Primero simplifica entre 2: queda 17/20.', { f: '34/40 = 17/20' }],
            ['Se busca el 100 abajo: 20 · 5 = 100, y arriba 17 · 5 = 85.', { d: '17/20 = 85/100', p: 85 }],
            ['85 de cada 100 es el 85 %, y en decimal 0.85.', { r: '0.85 = 85 %' }],
            ['Un decimal con una cifra: 0.8 es igual a 0.80, o sea 80 %.', { f: '0.8 = 0.80', d: '80 centésimos', p: 80, r: '0.8 = 80 %' }],
            ['Cuidado: 0.08 son 8 centésimos. Es apenas el 8 %.', { f: '0.08', d: '8 centésimos', p: 8, r: '0.08 = 8 %' }],
            ['Regla: de decimal a porcentaje se multiplica por 100.', { r: '0.08 · 100 = 8' }],
          ], 'Fracción: llévala a denominador 100. Decimal: multiplícalo por 100. El resultado es el porcentaje.'),
          xpHaz('casillas', 'Escribe cada número como porcentaje.',
            { filas: [{ tex: '$\\tfrac{11}{20}$', r: '55 %' }, { tex: '$0.04$', r: '4 %' }, { tex: '$0.9$', r: '90 %' }], fichas: ['55 %', '11 %', '4 %', '40 %', '90 %', '9 %'], pista: 'Para 20, multiplica arriba y abajo por 5. Para los decimales, corre el punto dos lugares.' },
            '$\\tfrac{11}{20} = \\tfrac{55}{100}$, $0.04 = 4\\,\\%$ y $0.9 = 90\\,\\%$.')],
        ['Paso a paso: saltos de 5 en 5',
          xpMira('dibujo', 'En esta recta **cada marca vale 5 %**. Para ubicar un número: pásalo a porcentaje y cuenta marcas.', { dib: marcas5, v: { p: 0, t: 'cada marca: 5 %', r: '' }, alto: 190 }, [
            ['De 0 % a 100 % hay 20 marcas, porque 100 entre 5 es 20.', { r: '100 ÷ 5 = 20 marcas' }],
            ['¿Dónde va 7/10? Es 70 de cada 100: el 70 %.', { t: '7/10 = 70 %', r: '7/10 = 70/100' }],
            ['Contamos desde 0: 70 entre 5 son 14 marcas.', { p: 14, r: '70 ÷ 5 = 14 marcas' }],
            ['Ahora 6/24. Simplificada es 1/4, o sea 25 %: son 5 marcas.', { p: 5, t: '6/24 = 1/4 = 25 %', r: '25 ÷ 5 = 5 marcas' }],
            ['Y 0.95 es 95 %: 19 marcas, una antes del final.', { p: 19, t: '0.95 = 95 %', r: '95 ÷ 5 = 19 marcas' }],
          ], 'Primero pasa el número a porcentaje y después divídelo entre 5: esas son las marcas desde 0.'),
          xpHaz('dibujo', 'Cada marca vale 5 %. Lleva la ficha al porcentaje de **36/60**.',
            { alto: 170, v: { k: 0 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'marcas desde 0' }], metas: { k: 12 },
              dib: (v, K) => {
                const X = k => 22 + k * 14.8; let h = K.t(170, 20, '36/60', 'b ta') + K.l(22, 52, X(20), 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 47, X(k), 57, k % 10 ? 'lm' : '');
                return h + K.t(22, 76, '0 %', 's tm') + K.t(170, 76, '50 %', 's tm') + K.t(X(20), 76, '100 %', 's tm') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `marca ${Math.round(v.k)}`, 'to');
              } },
            '$\\tfrac{36}{60} = \\tfrac{6}{10} = 60\\,\\%$, y $60 \\div 5 = 12$ marcas.')]],
      'El porcentaje de una cantidad': [
        ['Paso a paso: ¿qué porcentaje es?',
          xpMira('dibujo', 'En una lista de **80 canciones**, **12** son de salsa. ¿Qué **porcentaje** de la lista es salsa?', { dib: cuanto, v: { a: 0, p: 0, r: '' }, alto: 186 }, [
            ['El todo es lo completo: las 80 canciones.', {}],
            ['La parte es lo que se compara con el todo: las 12 de salsa.', { a: 1, r: '12 de 80' }],
            ['Se divide la parte entre el todo: 12 entre 80 da 0.15.', { r: '12 ÷ 80 = 0.15' }],
            ['El porcentaje sale multiplicando por 100: es el 15 %.', { p: 15, r: '0.15 · 100 = 15' }],
            ['Comprueba por partes: el 10 % de 80 son 8 y el 5 % son 4.', { r: '8 + 4 = 12' }],
            ['Otro camino: 12/80 simplificada es 3/20, y eso es 15 de cada 100.', { r: '12/80 = 3/20 = 15/100' }],
            ['Ojo: 12 es la cantidad de canciones; 15 % es el porcentaje.', { r: '12 canciones = 15 %' }],
          ], 'Porcentaje que es: parte ÷ todo, y el resultado por 100. La cantidad y el porcentaje son cosas distintas.'),
          xpHaz('casillas', '¿Qué porcentaje es? Divide la parte entre el todo.',
            { filas: [{ tex: '$21 \\text{ de } 35$', r: '60 %' }, { tex: '$9 \\text{ de } 36$', r: '25 %' }], fichas: ['60 %', '21 %', '25 %', '9 %', '14 %'], pista: 'Simplifica la fracción parte sobre todo y llévala a «de cada 100».' },
            '$21 \\div 35 = 0.6$, el $60\\,\\%$; $9 \\div 36 = 0.25$, el $25\\,\\%$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Cualquier porcentaje se arma juntando **pedazos fáciles**. Vamos por el **61 %** de **300**.', { dib: faciles, v: { a: 0, b: 0, c: 0, r: '', n: '' }, alto: 174 }, [
            ['El 50 % es la mitad: 150. El 25 % es la cuarta parte: 75.', { r: '50 % = 150   25 % = 75' }],
            ['El 10 % es el total entre 10: 30. El 5 % es su mitad: 15.', { r: '10 % = 30   5 % = 15' }],
            ['El 1 % es el total entre 100: 3.', { r: '1 % = 3' }],
            ['Para 61 % empezamos con el 50 %, que son 150.', { a: 50, r: '150', n: 'van 50 %' }],
            ['Sumamos el 10 %, otros 30. Ya vamos en el 60 %.', { b: 10, r: '150 + 30', n: 'van 60 %' }],
            ['Falta el 1 %, que es 3. El 61 % de 300 son 183.', { c: 1, r: '150 + 30 + 3 = 183', n: '50 % + 10 % + 1 % = 61 %' }],
          ], 'Halla cuánto vale cada pedazo (50, 25, 10, 5, 1 %) y junta los que sumen el porcentaje pedido.'),
          xpHaz('fichas', 'El total es **500**. Pon **tres** cantidades que juntas sean el **16 %**.',
            { slots: [{ x: 70, y: 70, w: 66 }, { x: 170, y: 70, w: 66 }, { x: 270, y: 70, w: 66 }], fichas: ['250', '50', '25', '5', '100', '16'], alto: 110,
              fondo: K => K.t(170, 28, '16 % de 500', 'b ta') + K.t(120, 75, '+', 'b') + K.t(220, 75, '+', 'b'),
              cumple: q => q.flat().sort().join() === '25,5,50', sol: ['50', '25', '5'], pista: 'Calcula cuánto son el 10 %, el 5 % y el 1 % de 500.' },
            '$10\\,\\% + 5\\,\\% + 1\\,\\%$ son $50 + 25 + 5 = 80$, el $16\\,\\%$ de 500.')]],
      'Subir y bajar': [
        ['Paso a paso: el precio de antes',
          xpMira('dibujo', 'Un morral bajó el **30 %** y ahora cuesta **56 mil** pesos. ¿Cuánto costaba **antes**?', { dib: morral, v: { k: 10, val: 0, t: '', r: '' }, alto: 170 }, [
            ['El precio de antes es el 100 %. Lo partimos en 10 partes de 10 %.', { t: 'antes: 100 %' }],
            ['Bajó 30 %: se van 3 partes y quedan 7. Esas 7 valen 56 mil.', { k: 7, t: 'quedó el 70 %' }],
            ['Cada parte vale 56 entre 7: son 8 mil pesos.', { val: 1, r: '56 ÷ 7 = 8 mil' }],
            ['El precio de antes eran las 10 partes, cada una de 8 mil.', { val: 2, r: '10 · 8 = 80 mil' }],
            ['Atajo: lo que quedó se divide entre su decimal, 0.70.', { t: 'el atajo', r: '56 ÷ 0.70 = 80' }],
            ['Para dividir entre 0.70: divide entre 70 y multiplica por 100.', { t: 'dividir entre un decimal', r: '56 ÷ 70 · 100 = 80' }],
            ['Sumarle 30 % a 56 no sirve: ese 30 % era de los 80, no de los 56.', { r: '80 · 0.70 = 56' }],
          ], 'Precio de antes = precio rebajado ÷ la parte que quedó. Si bajó 30 %, quedó 70 %: se divide entre 0.70.'),
          xpHaz('casillas', 'Un gorro bajó 40 % y quedó en 30 mil. Una bufanda bajó 10 % y quedó en 54 mil. ¿Cuánto costaban **antes**, en miles?',
            { filas: [{ tex: '$\\text{gorro}$', r: '50' }, { tex: '$\\text{bufanda}$', r: '60' }], fichas: ['50', '42', '60', '59.4', '18'], pista: 'Primero di qué porcentaje quedó en cada caso y divide entre su decimal.' },
            '$30 \\div 0.60 = 50$ y $54 \\div 0.90 = 60$ mil.')],
        ['Paso a paso: deshacer un aumento',
          xpMira('dibujo', 'Si un precio sube, ¿qué **descuento** lo devuelve al de antes? No es el mismo porcentaje. Míralo con 100.', { dib: regreso, v: { n: 100, q: 0, r: '' }, alto: 182 }, [
            ['Imaginemos que algo costaba 100 y sube un 100 %: ahora cuesta 200.', { n: 200 }],
            ['Para volver a 100 hay que quitar los 100 que sobran.', { q: 1, r: 'quitar 100 de 200' }],
            ['100 de 200 es la mitad. El descuento es del 50 %, no del 100 %.', { r: '100 ÷ 200 = 0.50 = 50 %' }],
            ['Otro caso: sube 150 %, de 100 pasa a 250.', { n: 250, q: 0, r: '100 + 150 = 250' }],
            ['Sobran 150 y se quitan de 250: 150 entre 250 es 0.60.', { q: 1, r: '150 ÷ 250 = 0.60' }],
            ['El descuento es 60 %. Siempre se divide entre el precio nuevo.', { r: 'descuento: 60 %' }],
          ], 'Descuento que deshace = lo que sobra ÷ precio nuevo. Supón que costaba 100 y haz la cuenta.'),
          xpHaz('casillas', 'Algo costaba 100 y **bajó 75 %**: quedó en 25. ¿Cuánto le falta y qué porcentaje debe **subir** para volver?',
            { filas: [{ tex: '$\\text{le faltan}$', r: '75' }, { tex: '$\\text{debe subir}$', r: '300 %' }], fichas: ['75', '25', '300 %', '75 %', '25 %'], pista: 'Ahora el precio de partida es 25: compara lo que falta con 25.' },
            'Faltan 75, y $75 \\div 25 = 3$: hay que subir el $300\\,\\%$, tres veces lo que quedó.')],
        ['Paso a paso: dos cambios seguidos',
          xpMira('dibujo', 'Un precio de 100 **sube 50 %** y después **baja 40 %**. ¿Termina más caro o más barato?', { dib: cambios, v: { p: 100, q: 0, t: 'al comienzo: 100', r: '' }, alto: 170 }, [
            ['Partimos de 100 pesos, para que sea fácil leer el porcentaje.', {}],
            ['Sube 50 %: se agrega la mitad. Es multiplicar por 1.5.', { p: 150, t: 'sube 50 %', r: '100 · 1.5 = 150' }],
            ['Ahora baja 40 %, pero de 150, no de 100. El 40 % de 150 es 60.', { q: 1, t: 'baja 40 % de 150', r: '0.40 · 150 = 60' }],
            ['Quedan 90. Es lo mismo que multiplicar 150 por 0.6.', { p: 90, q: 0, t: 'resultado', r: '150 · 0.6 = 90' }],
            ['En una sola cuenta: de cada 100 pesos quedan 90.', { r: '100 · 1.5 · 0.6 = 90' }],
            ['Sumar 50 menos 40 daría 10 de más. Está mal: los factores se multiplican.', { r: '1.5 · 0.6 = 0.9' }],
          ], 'Cada cambio es un factor: subir 50 % es $\\times 1.5$ y bajar 40 % es $\\times 0.6$. Se multiplican.'),
          xpHaz('casillas', 'De cada 100 pesos, ¿cuántos quedan?',
            { filas: [{ tex: '$\\text{baja 50 \\% y sube 50 \\%}$', r: '75' }, { tex: '$\\text{sube 10 \\% y sube 10 \\%}$', r: '121' }], fichas: ['75', '100', '121', '120', '150'], pista: 'Haz el primer cambio y calcula el segundo sobre lo que quedó.' },
            '$100 \\cdot 0.5 \\cdot 1.5 = 75$ y $100 \\cdot 1.1 \\cdot 1.1 = 121$.')],
        ['Paso a paso: un porcentaje de otro',
          xpMira('dibujo', 'En un colegio de **600**, el **70 %** va en bus y el **40 % de ellos** toma dos buses. ¿Qué porcentaje del colegio es?', { dib: cascada, v: { a: 0, b: 0, r: '' }, alto: 208 }, [
            ['El primer total es el colegio entero: 600 estudiantes.', {}],
            ['El 70 % del colegio va en bus. Esa es una parte del total.', { a: 1, r: '0.70 · 600' }],
            ['Son 420 estudiantes en bus. Ellos son el segundo total.', { a: 2, r: '0.70 · 600 = 420' }],
            ['El 40 % que toma dos buses se saca de los 420: son 168.', { b: 2, r: '0.40 · 420 = 168' }],
            ['Respecto al colegio: 168 entre 600 da 0.28, el 28 %.', { r: '168 ÷ 600 = 0.28' }],
            ['Atajo: multiplicar los dos decimales da lo mismo.', { r: '0.70 · 0.40 = 0.28' }],
            ['Para multiplicarlos: 7 por 4 son 28 y se ponen dos decimales.', { r: '0.7 · 0.4 = 0.28' }],
          ], 'Cada porcentaje tiene su propio total: pregunta «¿de qué?». Un porcentaje de otro se multiplica.'),
          xpHaz('casillas', 'En una finca hay 200 aves: el 60 % son gallinas y el 25 % de las gallinas son negras.',
            { filas: [{ tex: '$\\text{gallinas}$', r: '120' }, { tex: '$\\text{gallinas negras}$', r: '30' }, { tex: '$\\text{negras del total}$', r: '15 %' }], fichas: ['120', '50', '30', '15 %', '25 %', '85 %'], pista: 'La segunda se saca de las gallinas; la última compara con las 200 aves.' },
            '$0.60 \\cdot 200 = 120$, $0.25 \\cdot 120 = 30$ y $30 \\div 200 = 15\\,\\%$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Estos tres errores con porcentajes son muy comunes. Míralos despacio para no caer.', { dib: errores, v: { m1: '0.07 = 70 %', b1: '0.07 = 7 %', f1: 0, m2: '+20 − 20: igual', b2: '1.2·0.8 = 0.96', f2: 0, m3: '60 · 0.8 = 48', b3: '60 ÷ 1.2 = 50', f3: 0 }, alto: 192 }, [
            ['Error 1: leer 0.07 como 70 %. Son 7 centésimos: el 7 %.', { f1: 1 }],
            ['Error 2: creer que subir 20 % y bajar 20 % deja el precio igual.', { f2: 1 }],
            ['Queda en 0.96: se pierde un 4 %, porque la bajada fue de un precio mayor.', {}],
            ['Otro caso: algo subió 20 % y cuesta 60. Esos 60 son el 120 %.', {}],
            ['Error 3: quitarle 20 % a 60. Da 48, y 48 más su 20 % no es 60.', { f3: 1 }],
            ['Se divide entre 1.2, o sea 60 entre 12 y por 10: antes costaba 50.', {}],
          ], 'El valor de antes se halla dividiendo entre el factor, haya subido o bajado.'),
          xpHaz('casillas', 'A un bulto le quedan 12 kg de arroz, que son el 80 % de lo que traía. Completa.',
            { filas: [{ tex: '$\\text{el bulto traía}$', r: '15 kg' }, { tex: '$0.02$', r: '2 %' }], fichas: ['15 kg', '9.6 kg', '14.4 kg', '2 %', '20 %'], pista: 'Buscas el todo: ¿se multiplica o se divide? El resultado debe ser mayor que 12.' },
            '$12 \\div 0.80 = 15$ kg, y $0.02$ son 2 centésimas: $2\\,\\%$.')],
        ['Paso a paso: del pedazo al total',
          xpMira('dibujo', 'En un club, el **40 %** son niños y el resto, adultos. El **25 % de los adultos** nada: son **45** personas. ¿Cuántos socios hay?', { dib: club, v: { a: 0, b: 0, t: 'todo el club: 100 %', r: '' }, alto: 186 }, [
            ['«El resto» es lo que falta para el 100 %: 100 menos 40.', { a: 1, r: '100 % − 40 % = 60 %' }],
            ['Nada el 25 % de los adultos: una cuarta parte de ese 60 %.', { b: 1, r: '25 % de 60 %' }],
            ['Un porcentaje de otro se multiplica: da 0.15 del club.', { r: '0.25 · 0.60 = 0.15' }],
            ['Entonces el 15 % de todos los socios son las 45 personas.', { t: '15 % del club = 45', r: '15 % son 45' }],
            ['Conozco la parte y busco el todo: divido. Son 300 socios.', { r: '45 ÷ 0.15 = 300' }],
            ['Comprueba: de 300, el 60 % son 180 adultos y el 25 % de 180 es 45.', { r: '300 → 180 → 45' }],
          ], 'Encadena los porcentajes multiplicando para saber qué parte del total es; luego divide la cantidad entre esa parte.'),
          xpHaz('casillas', 'En un cine, el 70 % compra crispetas y el 50 % de ellos compra gaseosa: 84 personas compran las dos cosas.',
            { filas: [{ tex: '$\\text{parte del total}$', r: '35 %' }, { tex: '$\\text{personas en el cine}$', r: '240' }], fichas: ['35 %', '120 %', '240', '42', '168'], pista: 'Multiplica los dos porcentajes y después divide las 84 personas entre ese decimal.' },
            '$0.70 \\cdot 0.50 = 0.35$ y $84 \\div 0.35 = 240$ personas.')]],
    },
    practica: {
      'Paso a paso: cuando no son 100': ['rejilla-otra'],
      'Paso a paso: los tres idiomas': ['cuelga-porcientos'],
      'Paso a paso: saltos de 5 en 5': ['lanza-porciento'],
      'Paso a paso: ¿qué porcentaje es?': ['que-porcentaje'],
      'Paso a paso: armar con pedazos': ['pedazos-porciento'],
      'Paso a paso: el precio de antes': ['etiqueta-vieja'],
      'Paso a paso: deshacer un aumento': ['vuelta-al-precio'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: un porcentaje de otro': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Decimales, de cada 100, las tres formas, partes y totales, subir, bajar, deshacer y encadenar porcentajes.',
  });

  // ======================================================================================================= pu-cm-4
  // v.k fichas «10» unidas con + (v.op = 0) o con · (v.op = 1).
  const unidas = (v, K) => {
    const k = Math.max(1, R(v.k)), x0 = 170 - (k * 56 + (k - 1) * 30) / 2;
    let h = K.t(170, 26, v.t || '', 'ta');
    for (let i = 0; i < k; i++) {
      h += K.r(x0 + i * 86, 46, 56, 44, R(v.op) ? 'fa' : 'fg', 9) + K.t(x0 + i * 86 + 28, 75, '10', 'b');
      if (i) h += K.t(x0 + i * 86 - 15, 75, R(v.op) ? '·' : '+', 'b');
    }
    return h + K.t(170, 128, v.r || '', 'b tg') + K.t(170, 154, v.n || '', 's tm');
  };
  // Un patio de 3 m de lado repetido k × k veces.
  const patios = (v, K) => {
    const k = Math.max(1, R(v.k));
    let h = K.t(170, 18, v.t || '', 'ta');
    for (let i = 0; i < k * k; i++) h += K.r(130 + (i % k) * 27, 30 + Math.floor(i / k) * 27, 27, 27, i ? 'fa' : 'fg', 2);
    return h + K.t(130 + k * 13.5, 48 + k * 27, `lado: ${3 * k} m`, 's') + K.t(58, 80, `${k * k}`, 'B') + K.t(58, 104, k === 1 ? 'patio de 9 m²' : 'patios de 9 m²', 's tm') + K.t(170, 205, v.r || '', 'b tg');
  };
  // v.a sietes arriba y v.b abajo; las primeras v.x parejas se cancelan.
  const cancela = (v, K) => {
    const a = R(v.a), b = R(v.b), x = R(v.x), x0 = 170 - (Math.max(a, b) * 42 - 8) / 2;
    let h = K.t(170, 20, v.t || '', 'ta');
    [[a, 34], [b, 94]].forEach(([n, y]) => {
      for (let i = 0; i < n; i++) {
        h += K.f(i < x ? 0.35 : 1, K.r(x0 + i * 42, y, 34, 32, 'fa', 7) + K.t(x0 + i * 42 + 17, y + 22, '7', 'b'));
        if (i < x) h += K.l(x0 + i * 42 + 5, y + 27, x0 + i * 42 + 29, y + 5, 'lf gr');
      }
    });
    return h + K.l(x0 - 8, 80, 340 - x0 + 8, 80) + K.t(170, 162, v.r || '', 'b tg');
  };
  // Recta de 5 a 8 con los cuadrados encima: para acorralar la raíz de 45.
  const acorrala = (v, K) => {
    const X = q => 30 + (q - 5) * 280 / 3;
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 96, 310, 96, 'lm');
    if (R(v.k)) h += K.l(X(6), 96, X(7), 96, 'lg gr');
    for (let i = 0; i <= 30; i++) h += K.l(X(5 + i / 10), i % 10 ? 93 : 88, X(5 + i / 10), i % 10 ? 99 : 104, 'lm');
    [5, 6, 7, 8].forEach(n => { h += K.t(X(n), 122, `${n}`) + K.t(X(n), 76, `${n * n}`, 's tg'); });
    if (v.p >= 5) h += K.c(X(v.p), 96, 7, 'fo') + K.t(X(v.p), 52, v.p.toFixed(1), 'to');
    return h + K.t(170, 154, v.r || '', 'b tg') + K.t(170, 176, 'arriba, en amarillo: n · n', 's tm');
  };
  // Recta de 0 a 1 con marcas cada 0.05.
  const decimal = (v, K) => {
    const X = q => 30 + q * 280;
    let h = K.t(170, 26, v.t || '', 'ta') + K.l(30, 94, 310, 94, 'lm');
    for (let i = 0; i <= 20; i++) h += K.l(X(i / 20), i % 10 ? 90 : 86, X(i / 20), i % 10 ? 98 : 102, 'lm');
    h += K.t(30, 122, '0') + K.t(170, 122, '0.5') + K.t(310, 122, '1');
    if (v.s) h += K.c(X(v.p), 94, 7, 'fo') + K.t(X(v.p), 68, v.s, 'to');
    return h + K.t(170, 156, v.r || '', 'b tg');
  };
  // Dos números que se redondean antes de multiplicar.
  const redondea = (v, K) => {
    const a = R(v.a), caja = (x, y, s, cls) => K.r(x, y, 100, 38, cls, 8) + K.t(x + 50, y + 26, s, 'b');
    let h = K.t(170, 20, v.t || '', 'ta') + caja(40, 32, v.x, 'fa') + K.t(170, 58, '·', 'b') + caja(200, 32, v.y, 'fa');
    if (a >= 1) h += K.ar(90, 74, 90, 96, 'lg') + caja(40, 100, v.i, 'fg');
    if (a >= 2) h += K.ar(250, 74, 250, 96, 'lg') + K.t(170, 126, '·', 'b') + caja(200, 100, v.d, 'fg');
    return h + K.t(170, 166, v.r || '', 'b tg') + K.t(170, 192, v.n || '', 's');
  };
  // Recta de 0 a 20 con la ficha que espera en el 6.
  const enteros = (v, K) => {
    const X = k => 20 + k * 15;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(20, 100, 320, 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 96, X(k), 104, 'lm') + (k % 2 ? '' : K.t(X(k), 122, `${k}`, 's tm'));
    return h + salto(K, X, 100, 6, v.p) + K.t(170, 160, v.r || '', 'b tg');
  };
  // Cuatro doses y seis cincos que se emparejan.
  const parejas = (v, K) => {
    const x = R(v.x), s = R(v.s);
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 4; i++) h += K.r(37 + i * 46, 34, 36, 32, i < x ? 'fo' : 'fa', 8) + K.t(55 + i * 46, 56, '2', 'b');
    for (let i = 0; i < 6; i++) h += K.r(37 + i * 46, 94, 36, 32, i < x ? 'fo' : s && i >= 4 ? 'ff' : 'fg', 8) + K.t(55 + i * 46, 116, '5', 'b');
    for (let i = 0; i < x; i++) h += K.l(55 + i * 46, 66, 55 + i * 46, 94, 'lg gr');
    return h + K.t(170, 156, v.r || '', 'b tg') + K.t(170, 180, v.n || '', 's tm');
  };
  // Un cuadrado: el área adentro y, con v.p, el borde resaltado.
  const borde = (v, K) => {
    const p = R(v.p);
    let h = K.t(170, 20, v.t || '', 'ta') + K.r(120, 50, 100, 100, 'fa', 2) + K.t(170, 106, v.a || '', 'b');
    if (p) h += [[120, 50, 220, 50], [220, 50, 220, 150], [220, 150, 120, 150], [120, 150, 120, 50]].map(l => K.l(...l, 'lg gr')).join('');
    if (v.l) h += K.t(170, 44, v.l, 's') + K.t(170, 166, v.l, 's') + K.t(112, 105, v.l, 's', 'end') + K.t(228, 105, v.l, 's', 'start');
    return h + K.t(170, 190, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-4', {
    antes: [
      ['Desde cero: sumar y multiplicar repetido',
        xpMira('dibujo', 'Empecemos desde cero. **Sumar** un número varias veces y **multiplicarlo** varias veces son cosas muy distintas.', { dib: unidas, v: { k: 2, op: 1, t: '', r: '', n: '' }, alto: 168 }, [
          ['El punto · significa «por». Cada número que se multiplica es un factor.', { t: 'dos factores', r: '10 · 10 = 100' }],
          ['Primero, sumar repetido: tres veces el diez, unidos con más.', { k: 3, op: 0, t: 'sumar repetido', r: '10 + 10 + 10 = 30' }],
          ['Eso se escribe corto: 3 · 10, tres veces diez.', { r: '3 · 10 = 30' }],
          ['Multiplicar repetido es otra cosa: los tres dieces unidos con «por».', { op: 1, t: 'multiplicar repetido', r: '10 · 10 · 10 = 1 000' }],
          ['Se escribe corto con un número pequeño arriba: es una potencia.', { r: '10³ = 1 000', n: '10 es la base; 3, el exponente' }],
          ['10³ se lee «diez a la tres». Da mil, no treinta.', { n: 'la base se repite; el exponente cuenta' }],
        ], 'Sumar repetido es multiplicar; multiplicar repetido es una potencia: base repetida tantas veces como diga el exponente.'),
        xpHaz('casillas', 'Mira bien el signo: una cuenta suma y la otra multiplica.',
          { filas: [{ tex: '$20 + 20$', r: '40' }, { tex: '$20^2$', r: '400' }], fichas: ['40', '22', '400', '200', '4'], pista: 'El exponente 2 dice: dos veintes unidos con «por».' },
          '$20 + 20 = 40$, pero $20^2 = 20 \\cdot 20 = 400$.')],
    ],
    luego: {
      'Multiplicar repetido': [['Paso a paso: rondas que multiplican',
        xpMira('potencia', 'Una noticia corre: en cada **ronda**, quien se acaba de enterar la cuenta a **6** personas nuevas.', { base: 6 }, [
          ['Al comienzo la sabe 1 sola persona. Todavía no hay rondas.', { base: 6, e: 0 }, '$6^0 = 1$'],
          ['Ronda 1: esa persona se la cuenta a 6. Hay 6 enterados nuevos.', { base: 6, e: 1 }, '$6^1 = 6$'],
          ['Ronda 2: cada uno de esos 6 la cuenta a otros 6. Son 36 nuevos.', { base: 6, e: 2 }, '$6 \\cdot 6 = 36$'],
          ['Ronda 3: los 36 la cuentan a 6 cada uno. Son 216 nuevos.', { base: 6, e: 3 }, '$6 \\cdot 6 \\cdot 6 = 216$'],
          ['El número de la ronda es el exponente: la ronda de los 216 es la 3.', { base: 6, e: 3 }, '$6^3 = 216$'],
          ['No es sumar: sumar 6 en cada ronda apenas llegaría a 18.', { base: 6, e: 3 }, '$6 + 6 + 6 = 18$'],
        ], 'En cada ronda se multiplica por lo mismo. Contar rondas es hallar el exponente.'),
        xpHaz('potencia', 'En un reto, cada persona invita a **4** nuevas por ronda. Arrastra hasta la ronda en que entran **256**.', { base: 4, meta: 4, max: 5 },
          '$4 \\cdot 4 \\cdot 4 \\cdot 4 = 256 = 4^4$: la cuarta ronda.')]],
      'Al cuadrado: un área': [['Paso a paso: veces el área',
        xpMira('dibujo', 'Un patio cuadrado mide **3 m** de lado. Quieren otro con **25 veces** esa área. ¿Cuánto debe medir el lado?', { dib: patios, v: { k: 1, t: '', r: '' }, alto: 214 }, [
          ['El área es lo que cubre el piso: 3 · 3 = 9 metros cuadrados, 9 m².', { k: 1, t: 'el patio de partida', r: '3 · 3 = 9 m²' }],
          ['Con el doble de lado caben 4 patios como el primero, no 2.', { k: 2, t: 'lado por 2', r: '2 · 2 = 4 veces' }],
          ['Con el triple de lado caben 9: el área crece al cuadrado.', { k: 3, t: 'lado por 3', r: '3 · 3 = 9 veces' }],
          ['Para 25 veces: ¿qué número multiplicado por sí mismo da 25? El 5.', { k: 3, t: 'queremos 25 veces', r: '5 · 5 = 25' }],
          ['El lado se multiplica por 5: 3 · 5 = 15 metros.', { k: 5, t: 'lado por 5', r: 'lado nuevo: 15 m' }],
          ['Comprueba: 15 · 15 = 225 m², que son 25 veces los 9 m².', { r: '15² = 225 = 25 · 9' }],
        ], 'Para que el área crezca 25 veces, el lado crece 5: el número que por sí mismo da las veces.'),
        xpHaz('casillas', 'Un tapete de 5 m de lado pasa a tener 4 veces el área. Otro de 4 m, 9 veces el área. ¿Cuánto mide cada lado nuevo?',
          { filas: [{ tex: '$\\text{el de 5 m}$', r: '10 m' }, { tex: '$\\text{el de 4 m}$', r: '12 m' }], fichas: ['10 m', '20 m', '12 m', '36 m', '13 m'], pista: 'Primero busca qué número por sí mismo da las veces; por ese se multiplica el lado.' },
          '$5 \\cdot 2 = 10$ m, porque $2 \\cdot 2 = 4$; y $4 \\cdot 3 = 12$ m, porque $3 \\cdot 3 = 9$.')]],
      'Contar factores': [
        ['Paso a paso: grupos y sueltos',
          xpMira('potencia', 'Ahora las dos leyes juntas: un grupo que **se repite** y después otra potencia que **se agrega**.', { base: 5 }, [
            ['Este grupo es 5 a la 3: tres cincos multiplicados.', { base: 5, grupos: [3] }, '$5^3$'],
            ['El exponente 2 por fuera dice: ese grupo completo, dos veces.', { base: 5, grupos: [3, 3] }, '$(5^3)^2$'],
            ['Después se multiplica por 5 a la 2: dos cincos más, sueltos.', { base: 5, grupos: [3, 3, 2] }, '$(5^3)^2 \\cdot 5^2$'],
            ['Juntos son 3 y 3 y 2: ocho cincos en total.', { base: 5, grupos: [3, 3, 2], junta: true }, '$(5^3)^2 \\cdot 5^2 = 5^8$'],
            ['En números: primero se multiplica el grupo y luego se suma el suelto.', { base: 5, grupos: [3, 3, 2], junta: true }, '$3 \\cdot 2 + 2 = 8$'],
            ['Sumar 3, 2 y 2 daría 7: está mal, porque el grupo se repite.', { base: 5, grupos: [3, 3, 2] }, '$3 + 2 + 2 \\neq 8$'],
            ['Y un número sin exponente tiene exponente 1: 5 es 5 a la 1.', { base: 5, grupos: [1] }, '$5 = 5^1$'],
          ], 'Multiplica el exponente de adentro por el de afuera y después suma el de la potencia suelta.'),
          xpHaz('casillas', 'Cuenta los factores y escribe cada resultado como una sola potencia.',
            { filas: [{ tex: '$(2^2)^3 \\cdot 2^3$', r: '2⁹' }, { tex: '$(7^3)^3 \\cdot 7$', r: '7¹⁰' }], fichas: ['2⁸', '2⁹', '7⁷', '7¹⁰', '7⁹'], pista: 'Multiplica los exponentes del paréntesis y suma el del factor suelto. Un 7 solo vale por uno.' },
            '$2 \\cdot 3 + 3 = 9$ y $3 \\cdot 3 + 1 = 10$.')],
        ['Paso a paso: la misma potencia',
          xpMira('potencia', 'Un mismo número se puede escribir como potencia de **bases distintas**. Veamos con el 81.', { base: 9 }, [
            ['81 es 9 · 9: dos factores 9, o sea 9 a la 2.', { base: 9, grupos: [1, 1] }, '$81 = 9^2$'],
            ['Cada 9 se puede partir en 3 · 3. Ahora hay dos grupos de dos treses.', { base: 3, grupos: [2, 2] }, '$9 = 3^2$'],
            ['En total son cuatro treses: 81 es 3 a la 4.', { base: 3, grupos: [2, 2], junta: true }, '$81 = 3^4$'],
            ['Al revés: 729 son seis treses multiplicados.', { base: 3, grupos: [2, 2, 2], junta: true }, '$729 = 3^6$'],
            ['Juntando los treses de dos en dos salen tres nueves.', { base: 9, grupos: [1, 1, 1], junta: true }, '$729 = 9^3$'],
            ['Con la base más grande hacen falta menos factores.', { base: 9, grupos: [1, 1, 1] }, '$9^3 = 3^6$'],
          ], 'Para cambiar de base, parte cada factor (o júntalos): $9 = 3^2$, así que $9^3 = 3^6$.'),
          xpHaz('casillas', 'Escribe **625** con las dos bases.',
            { filas: [{ tex: '$625 \\text{ con base } 25$', r: '25²' }, { tex: '$625 \\text{ con base } 5$', r: '5⁴' }], fichas: ['25²', '25⁴', '5²', '5⁴', '5⁵'], pista: '¿Cuántos 25 multiplicados dan 625? Y cada 25 son dos cincos.' },
            '$625 = 25 \\cdot 25 = 25^2$ y, como $25 = 5^2$, también es $5^4$.')],
        ['Paso a paso: dividir potencias',
          xpMira('dibujo', 'Falta dividir. La raya de una fracción significa **dividir**: arriba cinco sietes y abajo tres.', { dib: cancela, v: { a: 5, b: 3, x: 0, t: '7⁵ ÷ 7³', r: '' }, alto: 174 }, [
            ['Arriba está 7 a la 5 y abajo 7 a la 3, con todos sus factores.', {}],
            ['Un 7 de arriba dividido entre un 7 de abajo da 1: se cancelan.', { x: 1, r: '7 ÷ 7 = 1' }],
            ['Cancelamos las tres parejas que se pueden formar.', { x: 3 }],
            ['Arriba quedan 2 sietes: 7 a la 2. Se restaron los exponentes.', { r: '5 − 3 = 2, queda 7²' }],
            ['¿Y si arriba y abajo hay lo mismo? Todo se cancela y queda 1.', { a: 3, x: 3, t: '7³ ÷ 7³', r: '7³ ÷ 7³ = 1' }],
            ['Por eso 7 a la 0 vale 1: es restar 3 menos 3.', { r: '7⁰ = 1' }],
          ], 'Al dividir potencias de la misma base, los exponentes se restan. Si son iguales, el resultado es 1.'),
          xpHaz('casillas', 'Cancela factores y halla cada resultado.',
            { filas: [{ tex: '$\\dfrac{5^7}{5^4}$', r: '5³' }, { tex: '$\\dfrac{(2^3)^2}{2^6}$', r: '1' }], fichas: ['5³', '5¹¹', '1', '2¹', '0'], pista: 'Resuelve primero el grupo de arriba y después resta los exponentes.' },
            '$7 - 4 = 3$ factores quedan; y $(2^3)^2 = 2^6$, que entre $2^6$ da 1.')]],
      'Raíces': [
        ['Paso a paso: acorralar una raíz',
          xpMira('dibujo', '¿Cuánto mide el lado de un cuadrado de área **45**? Es la raíz de 45, que se escribe $\\sqrt{45}$. No es exacta.', { dib: acorrala, v: { k: 0, p: 0, t: 'buscamos √45', r: '' }, alto: 188 }, [
            ['En amarillo, encima de cada número, está su cuadrado.', {}],
            ['6 · 6 = 36 no alcanza y 7 · 7 = 49 se pasa: está entre 6 y 7.', { k: 1, r: '36 y 49 encierran al 45' }],
            ['De 45 a 49 faltan 4; de 36 a 45 hay 9. Está más cerca del 7.', { p: 6.5, r: 'va más allá de 6.5' }],
            ['Entre 6 y 7 hay décimas: 6.1, 6.2, 6.3… Probemos 6.7.', { p: 6.7, r: '6.7 · 6.7 = 44.89' }],
            ['44.89 es casi 45. El signo ≈ se lee «aproximadamente igual».', { r: '√45 ≈ 6.7' }],
            ['Para estimar una raíz: dos cuadrados vecinos y mirar de cuál está más cerca.', {}],
          ], 'Encierra el número entre dos cuadrados exactos y prueba décimas multiplicándolas por sí mismas.'),
          xpHaz('dibujo', 'Estima la raíz de **55**: mueve el punto a la décima cuyo cuadrado quede más cerca de 55.',
            { alto: 172, v: { k: 60 }, manijas: [{ k: 'k', min: 60, max: 90, et: 'tu estimación', rot: v => (v.k / 10).toFixed(1) }], metas: { k: 74 },
              dib: (v, K) => {
                const X = q => 30 + (q - 60) * 280 / 30; let h = K.t(170, 20, '¿√55?', 'b ta') + K.l(30, 66, 310, 66, 'lm');
                for (let i = 60; i <= 90; i++) h += K.l(X(i), i % 10 ? 63 : 58, X(i), i % 10 ? 69 : 74, 'lm');
                [6, 7, 8, 9].forEach(n => { h += K.t(X(n * 10), 92, `${n}`) + K.t(X(n * 10), 46, `${n * n}`, 's tg'); });
                return h + K.c(X(v.k), 66, 7, 'fo');
              } },
            '$7.4^2 = 54.76$, a un paso de 55; en cambio $7.5^2 = 56.25$.')],
        ['Paso a paso: con decimales',
          xpMira('dibujo', 'Potencias y raíces también se hacen con **decimales**. El cuidado está en el lugar del punto.', { dib: decimal, v: { p: 0, s: '', t: '', r: '' }, alto: 170 }, [
            ['Para 0.2 al cuadrado, multiplica primero sin el punto: 2 · 2 = 4.', { t: '0.2² = 0.2 · 0.2', r: '2 · 2 = 4' }],
            ['Cada factor tiene una cifra decimal; el resultado lleva dos: 0.04.', { p: 0.04, s: '0.04', r: '0.2 · 0.2 = 0.04' }],
            ['El cuadrado de 0.2 es más pequeño que 0.2: quedó más cerca del 0.', { r: '0.04 es menor que 0.2' }],
            ['La raíz de 0.64 pregunta: ¿qué número por sí mismo da 0.64?', { p: 0.64, s: '0.64', t: '√0.64', r: '? · ? = 0.64' }],
            ['8 · 8 = 64 y se necesitan dos decimales: 0.8 · 0.8 = 0.64.', { p: 0.8, s: '0.8', r: '√0.64 = 0.8' }],
            ['La raíz de un número entre 0 y 1 es más grande que el número.', { r: '0.8 es mayor que 0.64' }],
          ], 'Al cuadrado se duplican las cifras decimales; en la raíz se reducen a la mitad. Comprueba multiplicando.'),
          xpHaz('casillas', 'Cuida el punto decimal.',
            { filas: [{ tex: '$1.2^2$', r: '1.44' }, { tex: '$\\sqrt{0.01}$', r: '0.1' }], fichas: ['1.44', '2.4', '14.4', '0.1', '0.01'], pista: 'Haz la cuenta sin punto y luego cuenta las cifras decimales. En la raíz, comprueba multiplicando.' },
            '$1.2 \\cdot 1.2 = 1.44$ y $0.1 \\cdot 0.1 = 0.01$.')],
        ['Paso a paso: estimar un producto',
          xpMira('dibujo', '**Estimar** es calcular un valor aproximado, sin la cuenta exacta. Veamos con 387 por 22.', { dib: redondea, v: { a: 0, x: '387', y: '22', i: '', d: '', t: '', r: '', n: '' }, alto: 204 }, [
            ['Redondear es cambiar un número por uno cercano y cómodo: una cifra y ceros.', { t: 'redondear a una cifra' }],
            ['387 está más cerca de 400 que de 300: se redondea a 400.', { a: 1, i: '400' }],
            ['22 está más cerca de 20 que de 30: se redondea a 20.', { a: 2, d: '20' }],
            ['Multiplica las cifras, 4 · 2 = 8, y pon los ceros de los dos: tres.', { r: '400 · 20 = 8 000', n: 'cifras: 4 · 2   ceros: 2 + 1' }],
            ['10³ es un 1 con tres ceros. Entonces 8 000 se escribe 8 · 10³.', { r: '8 000 = 8 · 10³', n: '10³ = 1 000' }],
            ['Ojo: en 500 · 40, 5 · 4 = 20 trae otro cero: 20 000 = 2 · 10⁴.', { t: 'un cero extra', x: '512', y: '38', i: '500', d: '40', r: '500 · 40 = 20 000', n: '20 000 = 2 · 10⁴' }],
          ], 'Redondea a una cifra, multiplica las cifras y junta los ceros. El exponente del 10 dice cuántos ceros son.'),
          xpHaz('casillas', 'Redondea cada número a una cifra y estima.',
            { filas: [{ tex: '$296 \\cdot 31$', r: '9 · 10³' }, { tex: '$61 \\cdot 48$', r: '3 · 10³' }], fichas: ['9 · 10³', '9 · 10⁴', '3 · 10³', '3 · 10²', '6 · 10⁴'], pista: 'Escribe los dos redondeados, multiplica sus cifras y cuenta todos los ceros.' },
            '$300 \\cdot 30 = 9\\,000$ y $60 \\cdot 50 = 3\\,000$.')],
        ['Paso a paso: saltar al valor',
          xpMira('dibujo', 'Una ficha espera en el **6**. Hay que llevarla al valor de una potencia o de una raíz.', { dib: enteros, v: { p: 6, t: 'la ficha espera en 6', r: '' }, alto: 170 }, [
            ['Primero se calcula el valor; después se mira hacia qué lado queda.', {}],
            ['3 a la 2 es 3 · 3 = 9: queda a la derecha del 6.', { p: 9, t: '3²', r: '3 · 3 = 9' }],
            ['6 a la 0 vale 1, no 0 ni 6: queda a la izquierda.', { p: 1, t: '6⁰', r: '6⁰ = 1' }],
            ['La raíz de 100 es el número que por sí mismo da 100: 10.', { p: 10, t: '√100', r: '10 · 10 = 100' }],
            ['2 a la 3 es 2 · 2 · 2 = 8, no 2 · 3.', { p: 8, t: '2³', r: '2 · 2 · 2 = 8' }],
            ['Saberse cuadrados ayuda: 13 · 13 da 169 y 15 · 15 da 225.', { p: 13, t: '√169', r: '13 · 13 = 169' }],
          ], 'Potencia: multiplica la base tantas veces como diga el exponente (con 0, vale 1). Raíz: busca el lado.'),
          xpHaz('dibujo', 'La ficha espera en el 6. Llévala al valor de la raíz de **196**.',
            { alto: 166, v: { k: 6 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'valor' }], metas: { k: 14 },
              dib: (v, K) => {
                const X = k => 20 + k * 15; let h = K.t(170, 20, '√196', 'b ta') + K.l(20, 52, 320, 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 48, X(k), 56, 'lm') + (k % 2 ? '' : K.t(X(k), 76, `${k}`, 's tm'));
                return h + K.c(X(6), 52, 5, 'fn') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `estás en ${Math.round(v.k)}`, 'to');
              } },
            '$14 \\cdot 14 = 196$, así que $\\sqrt{196} = 14$.')],
        ['Paso a paso: parejas de 2 y 5',
          xpMira('dibujo', '¿Cuántas **cifras** tiene $2^4 \\cdot 5^6$? Las cifras son los dígitos con que se escribe un número.', { dib: parejas, v: { x: 0, s: 0, t: 'cuatro doses y seis cincos', r: '', n: '' }, alto: 188 }, [
            ['No hay que calcular todo. En un producto se puede cambiar el orden.', {}],
            ['Un 2 con un 5 hacen 10, y multiplicar por 10 es agregar un cero.', { x: 1, r: '2 · 5 = 10' }],
            ['Con cuatro doses se arman cuatro parejas: cuatro dieces.', { x: 4, t: 'cuatro parejas', r: '10⁴ = 10 000' }],
            ['Sobran dos cincos sin pareja.', { s: 1, n: 'sobran: 5 · 5 = 25' }],
            ['Se multiplica lo que sobró por los dieces: 25 · 10 000.', { r: '25 · 10 000 = 250 000' }],
            ['250 000 se escribe con seis dígitos: tiene 6 cifras.', { n: '2 y 5, y detrás 4 ceros: 6 cifras' }],
          ], 'Junta cada 2 con un 5 para formar dieces; lo que sobre multiplica a un 1 con ceros.'),
          xpHaz('casillas', 'Ahora con $2^5 \\cdot 5^3$.',
            { filas: [{ tex: '$\\text{doses que sobran}$', r: '2' }, { tex: '$\\text{ceros de los dieces}$', r: '3' }, { tex: '$\\text{cifras del resultado}$', r: '4' }], fichas: ['2', '3', '4', '5', '8'], pista: 'Cuenta cuántas parejas se arman; calcula lo que sobra y pégale los ceros.' },
            'Tres parejas y sobran dos doses: $4 \\cdot 1\\,000 = 4\\,000$, de 4 cifras.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Los tres errores más comunes con potencias. Míralos antes de seguir.', { dib: errores, v: { m1: '10⁴ = 40', b1: '10⁴ = 10 000', f1: 0, m2: '(2³)² = 2⁵', b2: '(2³)² = 2⁶', f2: 0, m3: '8⁰ = 0', b3: '8⁰ = 1', f3: 0 }, alto: 192 }, [
            ['Error 1: multiplicar la base por el exponente.', { f1: 1 }],
            ['10 a la 4 son cuatro dieces multiplicados: diez mil, no cuarenta.', {}],
            ['Error 2: sumar los exponentes cuando es potencia de potencia.', { f2: 1 }],
            ['El grupo de tres doses está dos veces: se multiplica, son seis.', {}],
            ['Error 3: creer que con exponente 0 el resultado es 0.', { f3: 1 }],
            ['Ante la duda, escribe los factores uno por uno y cuéntalos.', {}],
          ], 'Potencia de potencia: los exponentes se multiplican. Misma base multiplicada: se suman. Exponente 0: da 1.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$(5^4)^2$', r: '5⁸' }, { tex: '$9^0$', r: '1' }, { tex: '$10^2$', r: '100' }], fichas: ['5⁶', '5⁸', '0', '1', '20', '100'], pista: 'Cuenta grupos iguales en la primera y factores en la última.' },
            '$4 \\cdot 2 = 8$ factores; $9^0 = 1$; y $10^2 = 10 \\cdot 10 = 100$.')],
        ['Paso a paso: del área al borde',
          xpMira('dibujo', 'El **perímetro** es la medida del borde: la suma de los cuatro lados. Hallémoslo conociendo solo el área.', { dib: borde, v: { p: 0, t: 'tapete cuadrado', a: '', l: '', r: '' }, alto: 198 }, [
            ['Este tapete cuadrado cubre 40 metros cuadrados de piso.', { a: '40 m²' }],
            ['El lado es la raíz del área. 40 está entre 36 y 49.', { l: '√40', r: 'el lado está entre 6 y 7' }],
            ['Probamos 6.3: por sí mismo da 39.69, muy cerca de 40.', { l: '≈ 6.3 m', r: '6.3 · 6.3 = 39.69' }],
            ['El borde son cuatro lados iguales.', { p: 1, t: 'el borde: cuatro lados' }],
            ['Cuatro por 6.3 son 25.2: el perímetro es cerca de 25 metros.', { r: '4 · 6.3 = 25.2 m' }],
            ['El área se mide en m² y es lo de adentro; el perímetro, en m, es el borde.', { r: 'área adentro, perímetro afuera' }],
          ], 'De área a perímetro en un cuadrado: saca la raíz para tener el lado y multiplícalo por 4.'),
          xpHaz('casillas', 'Un cuadrado tiene **20 m²** de área. Estima su lado y su perímetro.',
            { filas: [{ tex: '$\\text{lado}$', r: '4.5 m' }, { tex: '$\\text{perímetro}$', r: '18 m' }], fichas: ['4.5 m', '5 m', '10 m', '18 m', '80 m'], pista: 'Busca un número que por sí mismo dé casi 20 y luego suma los cuatro lados.' },
            '$4.5^2 = 20.25$, casi 20; el borde mide $4 \\cdot 4.5 = 18$ m.')]],
    },
    practica: {
      'Paso a paso: rondas que multiplican': ['crece-factor'],
      'Paso a paso: veces el área': ['cuadrado-justo'],
      'Paso a paso: grupos y sueltos': ['exponentes-justos'],
      'Paso a paso: la misma potencia': ['misma-potencia'],
      'Paso a paso: acorralar una raíz': ['raiz-bandera'],
      'Paso a paso: con decimales': ['cuelga-decimales'],
      'Paso a paso: estimar un producto': ['estima-diez'],
      'Paso a paso: saltar al valor': ['lanza-potencia'],
      'Paso a paso: parejas de 2 y 5': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Potencias, áreas, leyes contando factores, raíces, decimales, estimación y los errores que más se repiten.',
  });
}
;
//#archivo js/explora-det-pu-cn.js
// Lecciones muy detalladas del mundo «pu-cn» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-co.js
// Lecciones muy detalladas del mundo «pu-co» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-dt.js
// Lecciones muy detalladas del mundo «pu-dt» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ec.js
// Lecciones muy detalladas del mundo «pu-ec» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-es.js
// Lecciones muy detalladas del mundo «pu-es» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-fu.js
// Lecciones muy detalladas del mundo «pu-fu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-gr.js
// Lecciones muy detalladas del mundo «pu-gr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-in.js
// Lecciones muy detalladas del mundo «pu-in» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lf.js
// Lecciones muy detalladas del mundo «pu-lf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lo.js
// Lecciones muy detalladas del mundo «pu-lo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-nu.js
// Lecciones muy detalladas del mundo «pu-nu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-op.js
// Lecciones muy detalladas del mundo «pu-op» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pb.js
// Lecciones muy detalladas del mundo «pu-pb» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pr.js
// Lecciones muy detalladas del mundo «pu-pr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-rf.js
// Lecciones muy detalladas del mundo «pu-rf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-se.js
// Lecciones muy detalladas del mundo «pu-se» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-vo.js
// Lecciones muy detalladas del mundo «pu-vo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
