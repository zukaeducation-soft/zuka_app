// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-sc-bases.js
// Lecciones muy detalladas del mundo «icf-sc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para quien
// casi no sabe nada. Antes de cada ejercicio hay un ejemplo despacio con otros datos, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 30, c, 7) + K.t(78, y + 20, a, 's') + K.r(150, y, 182, 30, 'fn', 7) + K.t(241, y + 20, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });

  // ------------------------------------------------------------------------------------------------ lección 1: el tiempo
  // Raya del tiempo: v.m marcas [año, rótulo, 1 si va arriba]; v.k cuántas se ven; llave del año v.a al v.b con su rótulo v.d.
  const raya = (v, K) => {
    const X = a => 28 + (a - v.lo) / (v.hi - v.lo) * 284, Y = 112;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(16, Y, 324, Y, 'lm');
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) h += K.l(X(a), Y - 5, X(a), Y + 5, 'lm') + K.t(X(a), Y + 22, a, 's tm');
    if (v.d) h += K.l(X(v.a), 58, X(v.b), 58, 'lg') + K.l(X(v.a), 58, X(v.a), 68, 'lg') + K.l(X(v.b), 58, X(v.b), 68, 'lg') + K.t((X(v.a) + X(v.b)) / 2, 48, v.d, 's tg');
    v.m.slice(0, Math.round(v.k)).forEach(([a, r, arriba]) => { h += K.c(X(a), Y, 6, 'ff') + K.t(X(a), arriba ? Y - 20 : Y + 46, r, 's'); });
    return h;
  };
  const RA = o => ({ dib: raya, v: { t: '', m: [], k: 0, a: o.lo, b: o.lo, d: '', ...o }, alto: 176 });
  // Letras romanas en baldosas: v.l [letra, valor, clase].
  const romano = (v, K) => {
    const w = 60, x0 = 170 - v.l.length * w / 2;
    let h = K.t(170, 24, v.t || '', 'ta');
    v.l.forEach(([letra, val, cls], i) => { const x = x0 + i * w; h += K.f(Math.min(1, v.k - i), K.r(x + 4, 42, w - 8, 50, cls || 'fa', 8) + K.t(x + w / 2, 76, letra, 'B') + K.t(x + w / 2, 114, val, 's')); });
    return h + K.t(170, 150, v.r || '', 'b tg');
  };

  xpDetalla('icf-sc-bases-1', {
    antes: [
      ['Desde cero: hechos y fechas',
        xpMira('dibujo', 'Empecemos desde cero. La historia cuenta **hechos**, cosas que pasaron, y para ordenarlos mira su **fecha**.', TA([['hecho', 'algo que ya pasó'], ['año', 'doce meses seguidos'], ['fecha', 'cuándo pasó algo'], ['Constitución', 'ley principal de un país']]), [
          ['Un hecho es algo que ya pasó: tu nacimiento, una fiesta del barrio o una batalla.', { k: 1, on: 1 }],
          ['Un año son doce meses, de enero a diciembre. Cuando acaba, empieza otro.', { k: 2, on: 2 }],
          ['La fecha de un hecho dice cuándo ocurrió. En historia, muchas veces basta el año.', { k: 3, on: 3 }],
          ['Los años se numeran en fila a partir del año 1. En esta cuenta no hay año 0.', { on: 0, r: 'año 1, 2, 3… hasta hoy' }],
          ['Un hecho importante puede ser estrenar una Constitución: la ley principal de un país.', { k: 4, on: 4, r: '' }],
          ['Con las fechas podemos decir qué pasó primero y qué pasó después.', { on: 0, r: 'primero y después' }],
        ], 'Un hecho es algo que pasó y su fecha dice cuándo. Los años se cuentan en fila desde el año 1.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['se estrenó un puente', '«fue en 1944»', 'manda sobre las leyes'], ['un hecho', 'la fecha', 'la Constitución'], ['la fecha', 'la Constitución', 'un mapa', 'un hecho'], 'Una cosa es lo que ocurrió y otra, el momento en que ocurrió.'),
          'Hecho: lo que pasó. Fecha: cuándo. Constitución: la ley principal.')],
      ['Desde cero: antiguo y reciente',
        xpMira('dibujo', 'Dos palabras clave: algo **antiguo** pasó hace mucho; algo **reciente** pasó hace poco. El número del año lo delata.', RA({ lo: 1900, hi: 2000, cada: 20, m: [[1912, 'tienda', 1], [1968, 'colegio', 1]] }), [
          ['Esta raya representa el paso del tiempo: avanza de izquierda a derecha.', { t: 'el tiempo avanza' }],
          ['En 1912 abrió la primera tienda de un pueblo.', { k: 1, t: 'tienda: 1912' }],
          ['En 1968 abrió el colegio. El número 1968 es más grande que 1912.', { k: 2, t: 'colegio: 1968' }],
          ['Lo más antiguo es lo que tiene el número de año más pequeño.', { t: 'antiguo: número menor' }],
          ['Lo más reciente es lo que tiene el número de año más grande.', { t: 'reciente: número mayor' }],
          ['Entonces la tienda es más antigua y el colegio, más reciente.', { t: 'tienda antes que colegio' }],
        ], 'Año menor: más antiguo, a la izquierda. Año mayor: más reciente, a la derecha.'),
        xpHaz('fichas', 'Tres casas se construyeron en años distintos. Pon cada año donde va.', ficha(['la más antigua', 'la del medio', 'la más reciente'], ['1790', '1874', '1952'], ['1874', '1952', '1790'], 'Compara los números: el menor es el más antiguo.'),
          '1790 es el número menor y 1952, el mayor.')],
      ['Desde cero: leer números romanos',
        xpMira('dibujo', 'Los siglos se escriben con **números romanos**: letras que valen cantidades. Aquí bastan tres: **I**, **V** y **X**.', { dib: romano, v: { t: '', l: [['I', '1'], ['V', '5'], ['X', '10']], k: 0, r: '' }, alto: 170 }, [
          ['La I vale uno, la V vale cinco y la X vale diez.', { k: 3, t: 'tres letras' }],
          ['Si la letra menor va después, se suma: VII es 5 y 1 y 1.', { l: [['V', '5'], ['I', '1'], ['I', '1']], r: 'VII = 7', t: 'sumar' }],
          ['Si la I va antes de la V, se resta: IV es 5 menos 1.', { l: [['I', '−1', 'ff'], ['V', '5']], r: 'IV = 4', t: 'restar' }],
          ['Lo mismo con la X: IX es 10 menos 1, o sea 9.', { l: [['I', '−1', 'ff'], ['X', '10']], r: 'IX = 9' }],
          ['Para el 13 se pone una X y después tres I.', { l: [['X', '10'], ['I', '1'], ['I', '1'], ['I', '1']], k: 4, r: 'XIII = 13', t: 'sumar' }],
          ['Y XIX es una X seguida de IX: 10 más 9, o sea 19.', { l: [['X', '10'], ['I', '−1', 'ff'], ['X', '10']], k: 3, r: 'XIX = 19', t: 'sumar y restar' }],
        ], 'I es 1, V es 5 y X es 10. Una letra menor detrás suma; una I delante de V o X resta.'),
        xpHaz('fichas', 'Pon a cada número romano su valor.', ficha(['XIV', 'XVI', 'XII'], ['14', '16', '12'], ['16', '15', '12', '14', '17'], 'Mira dónde está la I: delante de la V resta; detrás, suma.'),
          'XIV es 10 más 4; XVI, 10 más 6; XII, 10 más 2.')],
    ],
    previo: {
      'El siglo de un año': [['Paso a paso: por qué se suma uno',
        xpMira('dibujo', 'Antes del truco, entendamos **de dónde sale**. Contemos los siglos desde el primero, de cien en cien.', TA([['años 1 a 100', 'siglo I'], ['101 a 200', 'siglo II'], ['201 a 300', 'siglo III'], ['301 a 400', 'siglo IV']]), [
          ['Los primeros cien años, del 1 al 100, forman el siglo I.', { k: 1, on: 1 }],
          ['En el año 150 ya pasó un siglo completo y vas en el segundo, el II.', { k: 2, on: 2, r: '150: pasó 1, vas en el 2' }],
          ['En el año 250 pasaron dos siglos completos: vas en el III.', { k: 3, on: 3, r: '250: pasaron 2, vas en el 3' }],
          ['En el año 350 pasaron tres completos: vas en el IV. Siempre uno más.', { k: 4, on: 4, r: '350: pasaron 3, vas en el 4' }],
          ['Es como la edad: con 15 años cumplidos estás viviendo tu año número 16.', { on: 0, r: 'completos + 1' }],
          ['En un año de tres cifras, la primera dice los siglos completos: 850 es del IX.', { r: '850: 8 + 1 = 9, siglo IX' }],
        ], 'Las primeras cifras cuentan los siglos completos y tú vas en el siguiente: por eso se suma uno.'),
        xpHaz('fichas', 'Pon a cada año de tres cifras su siglo.', ficha(['año 450', 'año 720', 'año 130'], ['V', 'VIII', 'II'], ['VIII', 'IV', 'II', 'V', 'VII', 'I'], 'La primera cifra son los siglos que ya pasaron. ¿En cuál vas?'),
          '4 + 1 = V, 7 + 1 = VIII y 1 + 1 = II.')]],
    },
    luego: {
      'Desde cero: año, década y siglo': [['Paso a paso: dónde empieza y dónde termina',
        xpMira('dibujo', 'Un siglo y una década son tramos con **primer año** y **último año**, y no empiezan igual. Veamos despacio.', RA({ lo: 1200, hi: 1300, cada: 20, m: [[1201, 'empieza', 1], [1300, 'termina', 1]] }), [
          ['El siglo I empezó en el año 1 y terminó en el 100.', { t: 'siglo I: del 1 al 100' }],
          ['El siglo XIII empieza en 1201: un año que termina en 01.', { k: 1, t: 'siglo XIII' }],
          ['Y termina cien años después, en 1300: un año que termina en 00.', { k: 2, a: 1201, b: 1300, d: 'cien años' }],
          ['La década va distinto: la de 1240 empieza en 1240 y termina en 1249.', { a: 1240, b: 1249, d: 'década de 1240', t: 'década de 1240' }],
          ['Cuenta con los dedos desde 1240 hasta 1249: son diez años justos.', { t: '1240 a 1249: diez años' }],
          ['El año 1250 ya abre la década siguiente.', { a: 1250, b: 1259, d: 'década de 1250', t: 'la siguiente' }],
        ], 'Siglo: del año terminado en 01 al terminado en 00. Década: del terminado en 0 al terminado en 9.'),
        xpHaz('fichas', 'Completa cada tramo de tiempo.', ficha(['el siglo XII', 'la década de 1780', 'duración de un siglo'], ['1101 a 1200', '1780 a 1789', '100 años'], ['1780 a 1789', '1100 a 1199', '100 años', '1101 a 1200', '1780 a 1790'], 'El siglo empieza en 01; la década empieza en 0 y acaba en 9.'),
          'Siglo XII: 1101 a 1200. Década de 1780: 1780 a 1789.')]],
      'El siglo de un año': [['Paso a paso: tres años, tres siglos',
        xpMira('dibujo', 'Hagamos el truco con **tres años**, sin prisa: tapa las dos últimas cifras, suma uno y escribe en romanos.', TA([['1273', '?'], ['1645', '?'], ['1688', '?']], { k: 3 }), [
          ['Año 1273. Primero tapa las dos últimas cifras: queda 12.', { on: 1, f: [['1273', 'queda 12'], ['1645', '?'], ['1688', '?']] }],
          ['A 12 se le suma 1 y da 13. En romanos: siglo XIII.', { f: [['1273', '12 + 1: siglo XIII'], ['1645', '?'], ['1688', '?']] }],
          ['Año 1645: quedan 16; más 1 son 17. Es del siglo XVII.', { on: 2, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '?']] }],
          ['Año 1688: también quedan 16. Cae en el mismo siglo que 1645.', { on: 3, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '16 + 1: siglo XVII']] }],
          ['Dos años distintos pueden compartir siglo: cada siglo guarda cien años.', { on: 0, r: 'varios años, un mismo siglo' }],
        ], 'Dos primeras cifras, más uno, en romanos. Años distintos pueden caer en el mismo siglo.'),
        xpHaz('fichas', 'Pon a cada año su siglo.', ficha(['año 1362', 'año 1534', 'año 1127'], ['XIV', 'XVI', 'XII'], ['XVI', 'XI', 'XII', 'XIII', 'XIV', 'XV'], 'Tapa las dos últimas cifras y suma uno a lo que queda.'),
          '13 + 1 = XIV, 15 + 1 = XVI y 11 + 1 = XII.')]],
      'Cuánto tiempo pasó': [['Paso a paso: restar años sin enredarse',
        xpMira('dibujo', 'Restar es hallar **cuánto falta** para ir de un número a otro. Con años se puede hacer por **saltos**.', RA({ lo: 1860, hi: 1940, cada: 20, m: [[1876, 'puente', 0], [1913, 'tren', 0]] }), [
          ['Un puente se hizo en 1876 y el tren llegó en 1913.', { k: 2, t: '¿cuántos años pasaron?' }],
          ['Primer salto: de 1876 hasta 1900. Son 24 años.', { a: 1876, b: 1900, d: '24 años', t: 'primer salto' }],
          ['Segundo salto: de 1900 hasta 1913. Son 13 años.', { a: 1900, b: 1913, d: '13 años', t: 'segundo salto' }],
          ['Sumamos los dos saltos: 24 más 13 son 37 años.', { a: 1876, b: 1913, d: '37 años', t: '24 + 13 = 37' }],
          ['Es lo mismo que restar 1913 menos 1876: el año reciente va primero.', { t: '1913 − 1876 = 37' }],
          ['Si solo te dan una década, la de 1910, el resultado es aproximado: unos 40 años.', { b: 1915, d: 'unos 40 años', t: 'con una década: aproximado' }],
        ], 'Resta el año antiguo al reciente. Si te enredas, salta hasta el año redondo y suma los saltos.'),
        xpHaz('fichas', 'Haz los saltos y pon cuántos años pasaron.', ficha(['de 1887 a 1904', 'de 1790 a 1806', 'de 1668 a 1700'], ['17 años', '16 años', '32 años'], ['16 años', '27 años', '32 años', '17 años', '42 años'], 'Salta primero hasta el año terminado en 00 y luego lo que falte.'),
          '13 + 4 = 17, 10 + 6 = 16 y de 1668 a 1700 hay 32.')]],
      'La línea de tiempo': [['Paso a paso: ordenar años y décadas',
        xpMira('dibujo', 'Un texto no siempre cuenta los hechos en orden. Para armar la línea, busca la **fecha** de cada uno y ubícalo.', RA({ lo: 1800, hi: 1900, cada: 20, m: [[1847, 'imprenta', 1], [1825, 'escuela', 0], [1862, 'molino', 0], [1884, 'puerto', 1]] }), [
          ['La imprenta llegó en 1847. La marcamos en la raya.', { k: 1, t: 'imprenta: 1847' }],
          ['La escuela es «de la década de 1820»: va entre 1820 y 1829.', { k: 2, a: 1820, b: 1829, d: 'años 20', t: 'va antes de la imprenta' }],
          ['«Los años 20» es otra forma de nombrar la década, aquí la de 1820.', { t: 'años 20 = década de 1820' }],
          ['El molino es de 1862: queda después de la imprenta.', { k: 3, d: '', t: 'molino: 1862' }],
          ['El puerto es de la década de 1880: queda de último.', { k: 4, a: 1880, b: 1889, d: 'años 80', t: 'puerto: década de 1880' }],
          ['Orden final, de izquierda a derecha: escuela, imprenta, molino y puerto.', { d: '', t: 'del más antiguo al más reciente' }],
        ], 'Anota la fecha de cada hecho; una década ocupa su tramo. Luego ordena de menor a mayor.'),
        xpHaz('fichas', 'Ordena: la fuente es de 1858, el estadio de la década de 1870 y el hospital de 1834.', ficha(['primero', 'segundo', 'tercero'], ['el hospital', 'la fuente', 'el estadio'], ['la fuente', 'el estadio', 'el hospital'], 'Ubica cada fecha: el número menor va primero.'),
          '1834, luego 1858 y al final la década de 1870.')],
      ['Las épocas de la historia de Colombia',
        xpMira('dibujo', 'Los historiadores parten el tiempo en **épocas** o **periodos**: tramos largos que tienen algo en común y un nombre.', TA([['antes de 1500', 'pueblos originarios'], ['hacia 1500 a 1550', 'la Conquista'], ['hacia 1550 a 1810', 'la Colonia'], ['1810 a 1819', 'la Independencia'], ['después de 1819', 'la República']], { al: 34 }), [
          ['Antes de 1500 aquí vivían pueblos originarios, como los muiscas y los taironas.', { k: 1, on: 1 }],
          ['Al llegar los españoles vino la Conquista: se tomaron estas tierras por la fuerza.', { k: 2, on: 2 }],
          ['Después vino la Colonia: España gobernó estas tierras hasta comienzos del siglo XIX.', { k: 3, on: 3 }],
          ['La Independencia fue la lucha para dejar de depender de España.', { k: 4, on: 4 }],
          ['Luego el país empezó a gobernarse por sí mismo: la República, que llega hasta hoy.', { k: 5, on: 5 }],
          ['«Hacia» avisa que el año es aproximado: las épocas no cambian en un solo día.', { on: 0, r: 'hacia = más o menos' }],
          ['Un hecho también se ubica por su siglo: algo de 1946 es del siglo XX.', { r: '1946: siglo XX' }],
        ], 'Conquista, Colonia, Independencia y República. El año de un hecho dice en qué época cae.'),
        xpHaz('fichas', '¿De qué periodo es cada hecho? Un virreinato era una gran región que España gobernaba por medio de un virrey.', ficha(['virreinato, 1717', 'Pantano de Vargas, 1819', 'voto femenino, 1957'], ['la Colonia', 'la Independencia', 'el siglo XX'], ['el siglo XX', 'la Colonia', 'la Conquista', 'la Independencia'], 'Busca en qué tramo de años cae cada fecha.'),
          '1717 es de la Colonia, la batalla de 1819 de la Independencia y 1957 del siglo XX.')]],
      'Más difícil: los años que terminan en 00': [['Paso a paso: desmentir una fecha',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba que una afirmación es falsa. La prueba es una oración que choca con ella.', { paras: [['«El siglo XX empezó en 1900».'], ['El año 1900 fue el último del siglo XIX.', 'Una escuela del pueblo abrió ese año.', 'El calendario siguió su marcha.']] }, [
          ['Alguien apuesta esto. Primero entiende bien qué está afirmando.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Asegura que 1900 fue el primer año del siglo XX.', { luz: [0] }],
          ['La primera oración de abajo dice que 1900 fue el último año del siglo XIX.', { luz: [1] }],
          ['Un año no puede cerrar el XIX y abrir el XX a la vez: esa es la prueba.', { luz: [1], nota: { 1: 'la prueba' } }],
          ['La de la escuela habla de 1900, pero no dice cuándo empieza el siglo.', { luz: [2] }],
          ['Repetir el mismo año no basta: la prueba tiene que contradecir la apuesta.', { luz: [1] }],
        ], 'Para desmentir, busca la oración que no puede ser cierta al mismo tiempo que la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «la década de 1850 terminó en 1860». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['La década de 1850 trajo un camino nuevo.'], ['Esa década va de 1850 a 1859.'], ['En 1860 se abrió una droguería.']], pista: 'Busca la oración que dice cuál fue el último año de la década.' },
          'Si la década va hasta 1859, no pudo terminar en 1860.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Sobre un texto, una frase puede estar **escrita**, **deducirse** de lo escrito o no tener de dónde salir.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El teatro del pueblo abrió en 1904.'], ['El mercado cubierto abrió en 1932.'], ['El teatro abrió en 1904.'], ['El teatro es más antiguo que el mercado.'], ['El teatro es más bonito que el mercado.']] }, [
          ['Arriba está el texto, marcado con T. Abajo hay tres frases para revisar.', { luz: [0, 1] }],
          ['La a repite lo que está escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de comparar 1904 con 1932.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['Deducir es sacar algo seguro a partir de lo escrito: comparando o restando.', { luz: [3] }],
          ['La c habla de belleza y el texto no dice nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['Restar también es deducir: entre las dos aperturas pasaron 28 años.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de comparar o restar. No está: no hay de dónde sacarlo.'),
        xpHaz('hoja', 'Texto: «El faro se encendió en 1866 y el muelle se terminó en 1890». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['El faro es más antiguo que el muelle.'], ['El faro era el más alto de la costa.'], ['El muelle se terminó en 1890.']], pista: 'Primero busca la frase que está escrita tal cual; luego, la que sale de comparar.' },
          'Comparar los años permite deducir; la altura no aparece; lo del muelle está escrito.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». La pregunta trae varias opciones que cumplen y una sola que **no**: esa se elige.', { letras: ['?', 'a', 'b', 'c', 'd'], paras: [['En el siglo XIX pasó todo esto, EXCEPTO:'], ['La Constitución de Cúcuta, en 1821.'], ['La ley que acabó con la esclavitud, en 1851.'], ['La fundación de Santa Marta, en 1525.'], ['El ferrocarril de Panamá, en 1855.']] }, [
          ['Lee la pregunta: pide lo que NO ocurrió en el siglo XIX.', { luz: [0] }],
          ['La a es de 1821: 18 más 1, siglo XIX. Esta sí cumple.', { luz: [1], nota: { 1: 'sí' } }],
          ['La b es de 1851 y la d de 1855: también son del XIX.', { luz: [2, 4], nota: { 2: 'sí', 4: 'sí' } }],
          ['La c es de 1525: 15 más 1, siglo XVI. No es del XIX.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que no cumple, la c. La llamamos la intrusa.', { luz: [3] }],
          ['Antes de marcar, relee: ¿piden la que cumple o la que no?', { luz: [0] }],
        ], 'Con EXCEPTO, revisa cada opción con su año y elige la única que no cumple.'),
        xpHaz('hoja', 'En la década de 1840 pasó todo esto, **excepto** una cosa. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Abrió una droguería en 1842.'], ['Se pintó el puente en 1847.'], ['Nació la banda de música en 1852.'], ['Se sembró una ceiba en 1840.']], pista: 'La década va de un año terminado en 0 a uno terminado en 9.' },
          '1852 ya es de la década de 1850.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira los **cuatro errores** más comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['1750: siglo XVII', '1750: siglo XVIII', 'ff'], ['1800: siglo XIX', '1800: siglo XVIII', 'ff'], ['década 1870 a 1880', 'década 1870 a 1879', 'ff'], ['1840 − 1905', '1905 − 1840 = 65', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: quedarse con las dos primeras cifras. A 17 le falta sumar uno.', { k: 1 }],
          ['Error dos: sumar uno a un año terminado en 00. El 1800 cierra el XVIII.', { k: 2 }],
          ['Error tres: alargar la década. La de 1870 acaba en 1879.', { k: 3 }],
          ['Error cuatro: restar al revés. El año reciente va primero.', { k: 4 }],
          ['Antes de marcar, revisa las cifras, el 00, la década y la resta.', { r: 'revisa antes de marcar' }],
        ], 'Suma uno, cuida los años en 00, cierra la década en 9 y resta el antiguo al reciente.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['1620 es del siglo XVI.'], ['La década de 1710 llega hasta 1720.'], ['1600 es del siglo XVI.'], ['De 1855 a 1870 pasaron 25 años.']], pista: 'Revisa una por una: la suma, la década, el año en 00 y la resta.' },
          '1600 termina en 00: es el último año del siglo XVI.')]],
    },
    practica: {
      'Paso a paso: dónde empieza y dónde termina': ['ajusta-alcance'],
      'Paso a paso: tres años, tres siglos': ['genero-o-cita'],
      'Paso a paso: ordenar años y décadas': ['pasos-del-proceso'],
      'Las épocas de la historia de Colombia': ['linea-vida'],
      'Paso a paso: desmentir una fecha': ['comprueba-apuesta'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Fechas, números romanos, décadas, siglos, restas, líneas de tiempo, épocas de Colombia y cómo comprobarlo en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el mapa
  // El salón visto desde arriba (v.c = 0) o una costa (v.c = 1).
  const salon = (v, K) => {
    let h = '';
    const k = Math.round(v.k);
    if (v.c < 0.5) {
      if (k >= 1) h += K.r(60, 14, 220, 150, 'fn', 4) + K.r(272, 106, 10, 34, 'ff', 2) + K.t(310, 128, 'puerta', 's');
      if (k >= 2) h += K.r(110, 22, 120, 9, 'fa', 2) + K.t(170, 50, 'tablero', 's');
      if (k >= 3) { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.r(92 + i * 62, 66 + j * 34, 32, 20, 'fg', 4); h += K.t(170, 146, 'pupitres', 's'); }
    } else h = K.r(30, 14, 140, 140, 'fa', 4) + K.r(170, 14, 140, 140, 'fo', 4) + K.l(170, 14, 170, 154, 'lg gr') + K.t(100, 88, 'mar') + K.t(240, 88, 'tierra') + K.t(170, 172, 'la costa', 'tg');
    return h + K.t(170, 194, v.r || '', 'ta');
  };
  // Plano de un pueblo: v.p cuántos lugares se ven; v.on lugar resaltado.
  const LUGARES = [[150, 100, 'plaza'], [150, 36, 'escuela'], [252, 100, 'mercado'], [56, 100, 'parque'], [150, 156, 'hospital'], [252, 40, 'biblioteca']];
  const plano = (v, K) => {
    let h = K.r(8, 6, 324, 190, 'fn', 10);
    LUGARES.forEach(([x, y, t], i) => { h += K.f(Math.min(1, v.p - i), K.c(x, y, 9, Math.round(v.on) === i + 1 ? 'fo' : 'fa') + K.t(x, y + 25, t, 's')); });
    return h + K.l(300, 142, 300, 170, 'lg') + K.l(286, 156, 314, 156, 'lg') + K.t(300, 138, 'N', 's tg') + K.t(300, 186, 'S', 's tm') + K.t(321, 161, 'E', 's tm') + K.t(278, 161, 'O', 's tm');
  };
  // Cuadro de convenciones: v.k cuántas filas; v.on la resaltada.
  const leyenda = (v, K) => {
    let h = K.t(170, 22, 'Convenciones', 'ta');
    ['ciudad', 'capital', 'río', 'carretera', 'frontera'].forEach((t, i) => {
      const y = 46 + i * 32;
      const s = [K.c(80, y, 7, 'fg'),
        K.p([[80, y - 11], [83, y - 3], [91, y - 3], [85, y + 2], [87, y + 10], [80, y + 5], [73, y + 10], [75, y + 2], [69, y - 3], [77, y - 3]], 'ff'),
        K.pl([[56, y + 3], [68, y - 5], [82, y + 4], [94, y - 4], [106, y + 2]], 'la gr'),
        K.l(56, y, 106, y, 'lf gr'),
        K.l(56, y, 70, y, 'lg gr') + K.l(76, y, 90, y, 'lg gr') + K.l(96, y, 106, y, 'lg gr')][i];
      h += K.f(Math.min(1, v.k - i), K.r(40, y - 14, 260, 28, Math.round(v.on) === i + 1 ? 'fo' : 'fn', 7) + s + K.t(140, y + 5, t, '', 'start'));
    });
    return h + K.t(170, 212, v.r || '', 'tg');
  };
  // Regla sobre el mapa: v.cm centímetros medidos con la escala 1 cm = 40 km.
  const medida = (v, K) => {
    const X = i => 26 + i * 36, cm = Math.round(v.cm);
    let h = K.t(170, 20, v.t || '', 'ta') + K.c(X(0), 54, 7, 'ff') + K.t(X(0), 40, 'A', 's');
    if (v.cm > 0.05) h += K.l(X(0), 54, X(v.cm), 54, 'la gr') + K.c(X(v.cm), 54, 7, 'ff') + K.t(X(v.cm), 40, 'B', 's');
    h += K.r(18, 70, 304, 28, 'fg', 4);
    for (let i = 0; i <= 8; i++) h += K.l(X(i), 70, X(i), 78, 'lm') + K.t(X(i), 93, i, 's');
    for (let i = 1; i <= cm; i++) h += K.t(X(i), 118, i * 40, 's ta');
    return h + K.t(170, 138, 'arriba: cm · abajo: km', 's tm') + K.t(170, 166, v.r || '', 'b tg');
  };
  // Esquema de vecinos de Colombia, sin escala: v.m muestra los mares; v.k cuántos países.
  const vecinos = (v, K) => {
    const caja = (x, y, w, t, c) => K.r(x - w / 2, y - 13, w, 26, c, 8) + K.t(x, y + 5, t, 's');
    let h = caja(170, 104, 104, 'Colombia', 'fo');
    h += K.f(v.m, caja(172, 28, 104, 'mar Caribe', 'fa') + caja(52, 104, 90, 'o. Pacífico', 'fa'));
    [[56, 52, 76, 'Panamá'], [284, 76, 88, 'Venezuela'], [280, 146, 72, 'Brasil'], [172, 176, 64, 'Perú'], [62, 156, 78, 'Ecuador']].forEach(([x, y, w, t], i) => { h += K.f(Math.min(1, v.k - i), caja(x, y, w, t, 'fg')); });
    return h + K.t(170, 212, v.r || '', 'ta');
  };

  xpDetalla('icf-sc-bases-2', {
    antes: [
      ['Desde cero: mirar desde arriba',
        xpMira('dibujo', 'Empecemos desde cero. Para entender un mapa, primero aprende a **mirar un lugar desde arriba**.', { dib: salon, v: { k: 0, c: 0, r: '' }, alto: 204 }, [
          ['Imagina tu salón visto desde el techo, como lo vería una mosca.', { k: 1, r: 'visto desde arriba' }],
          ['El tablero se ve como una raya delgada junto a una pared.', { k: 2 }],
          ['Cada pupitre se ve como un cuadrito. El orden de las cosas se conserva.', { k: 3, r: 'pequeño, pero en orden' }],
          ['Un territorio es una porción de tierra con sus aguas: un barrio o un país.', { r: 'territorio' }],
          ['La costa es la orilla donde la tierra se encuentra con el mar.', { c: 1, r: '' }],
          ['Dibujar un territorio desde arriba y en pequeño es hacer un mapa.', { r: 'eso es un mapa' }],
        ], 'Un mapa es un territorio visto desde arriba y dibujado más pequeño, sin perder el orden de las cosas.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['el suelo de tu barrio', 'donde llegan las olas', 'tu barrio en un papel'], ['territorio', 'costa', 'mapa'], ['costa', 'mapa', 'tablero', 'territorio'], 'Una palabra es el lugar real, otra su orilla y otra el dibujo.'),
          'Territorio: la tierra real. Costa: su orilla con el mar. Mapa: el dibujo.')],
    ],
    luego: {
      'Desde cero: qué es un mapa': [['Paso a paso: el título del mapa',
        xpMira('dibujo', 'El **título** es la frase que dice de qué trata el mapa. El mismo país puede tener muchos mapas distintos.', TA([['Ríos', 'por dónde corre el agua'], ['Vías', 'carreteras para viajar'], ['Población', 'dónde vive la gente'], ['Relieve', 'montañas y llanuras']], { t: 'título y para qué sirve' }), [
          ['Un mapa de ríos muestra por dónde corre el agua.', { k: 1, on: 1 }],
          ['Un mapa de vías muestra las carreteras: sirve para planear un viaje.', { k: 2, on: 2 }],
          ['Un mapa de población muestra dónde vive mucha gente y dónde poca.', { k: 3, on: 3 }],
          ['Un mapa de relieve muestra la forma del suelo: montañas y llanuras.', { k: 4, on: 4 }],
          ['Si buscas carreteras en un mapa de ríos, no las vas a encontrar.', { on: 0, r: 'cada mapa escoge qué mostrar' }],
          ['Por eso el título se lee antes que cualquier otra cosa.', { r: 'primero, el título' }],
        ], 'El título avisa qué muestra el mapa: así sabes si te sirve para tu pregunta.'),
        xpHaz('fichas', 'Pon el mapa que escogerías para cada pregunta.', ficha(['quieres ir a pescar', 'vas a viajar en bus', 'cuentas habitantes'], ['Ríos', 'Vías', 'Población'], ['Vías', 'Relieve', 'Población', 'Ríos'], 'Piensa qué dibuja cada mapa. Uno de los cuatro no se usa.'),
          'Para pescar, ríos; para el bus, vías; para los habitantes, población.')]],
      'Los puntos cardinales': [['Paso a paso: orientarse en un pueblo',
        xpMira('dibujo', 'Probemos la rosa en un **plano**, el mapa de un lugar pequeño. Hay que decir **desde dónde** se mira: aquí, desde la plaza.', { dib: plano, v: { p: 0, on: 0 }, alto: 200 }, [
          ['La plaza está en el centro. La rosa dice que el norte está arriba.', { p: 1, on: 1 }],
          ['La escuela está arriba de la plaza: queda al norte.', { p: 2, on: 2 }],
          ['El mercado está a la derecha: al oriente, el lado por donde sale el Sol.', { p: 3, on: 3 }],
          ['El parque está a la izquierda: al occidente, por donde el Sol se oculta.', { p: 4, on: 4 }],
          ['El hospital está abajo de la plaza: queda al sur.', { p: 5, on: 5 }],
          ['La biblioteca está arriba y a la derecha: queda al nororiente.', { p: 6, on: 6 }],
        ], 'Fija desde dónde miras: arriba norte, abajo sur, derecha oriente e izquierda occidente.'),
        xpHaz('dibujo', 'Mirando desde la plaza, arrastra el punto a un lugar que quede al **suroccidente**.', { dib: plano, v: { p: 6, on: 0, x: 200, y: 72 }, alto: 200,
          cumple: v => v.x <= 120 && v.y >= 128, sol: { x: 80, y: 160 },
          manijas: [{ k: ['x', 'y'], min: [20, 18], max: [320, 184], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }],
          dice: v => (v.x <= 120 && v.y >= 128 ? 'Está al suroccidente.' : 'Sur y occidente a la vez: combina las dos direcciones.'), pista: 'El sur está abajo y el occidente, a la izquierda.' },
          'Suroccidente es abajo y a la izquierda de la plaza.')]],
      'Colombia en el mapa': [['Paso a paso: costas y fronteras',
        xpMira('dibujo', 'Un país **limita** con lo que lo toca: con el mar tiene **costa** y con otro país, **frontera**. Veamos uno por uno.', { dib: vecinos, v: { m: 0, k: 0, r: '' }, alto: 222 }, [
          ['Este esquema no tiene escala: solo muestra qué hay a cada lado.', { r: 'esquema sin escala' }],
          ['Al norte está el mar Caribe y al occidente, el océano Pacífico.', { m: 1, r: 'dos mares' }],
          ['Fronteras de tierra: Panamá al noroccidente y Venezuela al oriente.', { k: 2, r: 'dos vecinos' }],
          ['Siguen Brasil al suroriente y Perú al sur.', { k: 4, r: 'cuatro vecinos' }],
          ['Y Ecuador al suroccidente. Por tierra son cinco vecinos en total.', { k: 5, r: 'cinco vecinos por tierra' }],
          ['Los mares no se cuentan como países: allí el país tiene costas.', { r: 'costas y fronteras' }],
          ['Una pregunta con EXCEPTO pide la intrusa: el país que no está en la lista.', { r: 'EXCEPTO: el que no está' }],
        ], 'Dos mares dan las costas; Panamá, Venezuela, Brasil, Perú y Ecuador, las fronteras de tierra.'),
        xpHaz('hoja', 'Todos estos limitan por tierra con Colombia, **excepto** uno. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Perú'], ['Ecuador'], ['Argentina'], ['Venezuela']], pista: 'Repasa los cinco vecinos, empezando por el noroccidente.' },
          'Argentina está lejos, en el sur del continente.')]],
      'Regiones y departamentos': [['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre lugares, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La Loma queda a la orilla de un río.'], ['Por ese río pasan lanchas todo el año.'], ['A La Loma se puede llegar en lancha.'], ['La Loma está junto a un río.'], ['La Loma es un pueblo muy grande.']] }, [
          ['Leemos el texto, marcado con T, y luego revisamos tres frases.', { luz: [0, 1] }],
          ['La b está escrita casi igual: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
          ['La a no está escrita, pero sale de juntar dos datos: río y lanchas.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
          ['Deducir es llegar a algo seguro uniendo lo escrito, sin inventar datos.', { luz: [2] }],
          ['La c habla del tamaño y nadie lo menciona: no está.', { luz: [4], nota: { 4: 'no está' } }],
          ['Que algo pueda ser verdad en la vida real no significa que el texto lo diga.', { luz: [4] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir datos del texto. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «Sol Alto está en la montaña, a 2 900 metros de altura, y allí hace frío». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 0, 1], paras: [['Sol Alto tiene mil habitantes.'], ['En Sol Alto hace frío.'], ['Para ir de la playa a Sol Alto hay que subir.']], pista: 'Busca primero la frase escrita; luego, la que sale de pensar en la altura.' },
          'El frío está escrito, la subida se deduce de la altura y de los habitantes no se dice nada.')],
      ['Casi siempre no es siempre',
        xpMira('hoja', 'Una frase puede sonar igual al texto y decir **otra cosa**. Vigila palabras como «todos», «siempre», «casi» y «algunos».', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la costa casi siempre hace calor.'], ['Algunas ciudades del país tienen puerto.'], ['En la costa siempre hace calor.'], ['Todas las ciudades del país tienen puerto.'], ['Hay ciudades del país con puerto.']] }, [
          ['«Siempre» no deja excepciones; «casi siempre» sí deja algunas.', { luz: [0] }],
          ['La a borró el «casi»: dice más de lo que dice el texto.', { luz: [0, 2], nota: { 2: 'no lo dice' } }],
          ['«Algunas» es una parte. La b la cambió por «todas»: exagera.', { luz: [1, 3], nota: { 3: 'exagera' } }],
          ['La c usa otras palabras, pero dice lo mismo que el texto.', { luz: [1, 4], nota: { 4: 'lo dice' } }],
          ['Hay frases que suenan ciertas y el texto ni las menciona: tampoco cuentan.', { luz: [] }],
          ['La prueba es señalar con el dedo la oración del texto que respalda la frase.', { luz: [1] }],
        ], 'Compara palabra por palabra: «todos» y «siempre» dicen más que «algunos» y «casi siempre».'),
        xpHaz('hoja', 'El texto dice: «Muchos pueblos del Llano crían ganado». Toca la frase que **sí** dice lo mismo.', { modo: 'toca', meta: [1], paras: [['Todos los pueblos del Llano crían ganado.'], ['Bastantes pueblos llaneros crían ganado.'], ['Solo en el Llano se cría ganado.'], ['El mejor ganado es el del Llano.']], pista: '«Muchos» no es «todos» ni «solo», y tampoco compara calidades.' },
          '«Bastantes» conserva la idea de «muchos».')]],
      'Más difícil: dónde queda una cosa respecto a otra': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['sumar la escala', 'se multiplica', 'ff'], ['derecha: occidente', 'derecha: oriente', 'ff'], ['región = depto.', 'son divisiones distintas', 'ff'], ['adivinar símbolos', 'leer las convenciones', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: sumar centímetros y kilómetros. Con la escala se multiplica.', { k: 1 }],
          ['Error dos: cruzar los lados. Con el norte arriba, la derecha es oriente.', { k: 2 }],
          ['Error tres: confundir región natural con departamento, que se abrevia «depto.».', { k: 3 }],
          ['Error cuatro: adivinar un símbolo sin mirar las convenciones.', { k: 4 }],
          ['Y recuerda mirar desde qué lugar te preguntan la dirección.', { r: '¿desde dónde miras?' }],
        ], 'Multiplica con la escala, cuida oriente y occidente, distingue las divisiones y lee las convenciones.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['Con 1 cm = 60 km, 2 cm son 62 km.'], ['Con el norte arriba, la izquierda es el oriente.'], ['El Meta es una región natural, no un departamento.'], ['Con el norte arriba, abajo queda el sur.']], pista: 'Revisa la escala, los lados y las dos clases de división.' },
          'Abajo es el sur. Las otras suman la escala, cruzan los lados o confunden las divisiones.')]],
    },
    previo: {
      'Colombia en el mapa': [['Las convenciones, el idioma del mapa',
        xpMira('dibujo', 'Un **símbolo** es un dibujito que representa algo. Las **convenciones** son el cuadro que dice qué es cada símbolo.', { dib: leyenda, v: { k: 0, on: 0, r: '' }, alto: 222 }, [
          ['En este mapa, un punto representa una ciudad.', { k: 1, on: 1 }],
          ['Una estrella marca la capital, la ciudad donde está el gobierno.', { k: 2, on: 2 }],
          ['Una línea azul que serpentea es un río.', { k: 3, on: 3 }],
          ['Una línea naranja es una carretera.', { k: 4, on: 4 }],
          ['La raya cortada es una frontera: donde termina un país y empieza otro.', { k: 5, on: 5 }],
          ['Cada mapa escoge sus símbolos: por eso se lee su cuadro antes de adivinar.', { on: 0, r: 'lee el cuadro de ese mapa' }],
        ], 'Las convenciones explican los símbolos de ese mapa. Léelas antes de interpretar un dibujo.'),
        xpHaz('fichas', 'Otro mapa usa: ▲ montaña, ✚ hospital, ■ colegio y ● pueblo. Pon el símbolo que buscarías.', ficha(['necesitas un médico', 'vas a clase', 'quieres escalar'], ['✚', '■', '▲'], ['■', '▲', '●', '✚'], 'Relee la lista de símbolos que usa este mapa.'),
          'Hospital ✚, colegio ■ y montaña ▲.')],
      ['Paso a paso: medir con la escala',
        xpMira('dibujo', 'La **escala** dice cuánto mide de verdad cada **centímetro** (cm) del mapa. La distancia real se da en **kilómetros** (km).', { dib: medida, v: { cm: 0, t: '', r: '' }, alto: 178 }, [
          ['Un kilómetro son mil metros. En este mapa, un centímetro vale 40.', { t: 'escala: 1 cm = 40 km' }],
          ['De A hasta B hay un centímetro: 40 kilómetros reales. El punto · se lee «por».', { cm: 1, r: '1 · 40 = 40 km' }],
          ['Con dos centímetros hay dos tramos de 40: 80 kilómetros.', { cm: 2, r: '2 · 40 = 80 km' }],
          ['Con siete centímetros hay siete tramos de 40: 280 kilómetros.', { cm: 7, r: '7 · 40 = 280 km' }],
          ['Multiplicar es eso: repetir el 40 tantas veces como centímetros midas.', { t: 'centímetros · kilómetros' }],
          ['Sumar no sirve: 7 más 40 da 47, y esa no es la distancia.', { r: 'no es 7 + 40' }],
          ['La escala mide en línea recta; por carretera el camino suele ser más largo.', { r: '280 km en línea recta' }],
        ], 'Distancia real = centímetros del mapa por los kilómetros que vale cada uno. Se multiplica.'),
        xpHaz('fichas', 'Ahora la escala es **1 cm = 30 km**. Pon la distancia real de cada medida.', ficha(['2 cm en el mapa', '7 cm en el mapa', '9 cm en el mapa'], ['60 km', '210 km', '270 km'], ['39 km', '210 km', '270 km', '32 km', '60 km'], 'Repite el 30 tantas veces como centímetros haya.'),
          '2 · 30 = 60, 7 · 30 = 210 y 9 · 30 = 270.')],
      ['Cuatro pasos para leer un mapa',
        xpMira('dibujo', 'Ya conoces las cuatro ayudas. Úsalas **en este orden** antes de responder cualquier pregunta sobre un mapa.', TA([['1. título: ¿qué muestra?'], ['2. orientación: ¿dónde está el norte?'], ['3. convenciones: ¿qué es cada símbolo?'], ['4. escala: ¿cuánto mide de verdad?']], { fl: 1 }), [
          ['Primero el título: así sabes si este mapa trata de lo que te preguntan.', { k: 1, on: 1 }],
          ['Segundo, ubica el norte: sin él no sabes hacia dónde queda nada.', { k: 2, on: 2 }],
          ['Tercero, las convenciones: así entiendes cada dibujito.', { k: 3, on: 3 }],
          ['Cuarto, la escala: con ella calculas distancias reales.', { k: 4, on: 4 }],
          ['Cada pregunta se responde con una ayuda: «¿qué tan lejos?» pide la escala.', { on: 4, r: '¿qué tan lejos? escala' }],
          ['Y «¿qué es esta marca?» pide las convenciones.', { on: 3, r: '¿qué marca? convenciones' }],
        ], 'Título, norte, convenciones y escala: en ese orden, y cada pregunta tiene su ayuda.'),
        xpHaz('fichas', 'Pon la ayuda del mapa que resuelve cada duda.', ficha(['¿es de ríos o de vías?', 'ves un cuadrito raro', 'vas a medir un viaje', 'buscas el occidente'], ['el título', 'las convenciones', 'la escala', 'la orientación'], ['la escala', 'la orientación', 'el título', 'las convenciones'], 'Piensa: ¿la duda es sobre el tema, un símbolo, una distancia o una dirección?'),
          'Tema: título. Símbolo: convenciones. Distancia: escala. Dirección: orientación.')]],
      'Regiones y departamentos': [['Paso a paso: dos maneras de dividir',
        xpMira('dibujo', 'Un país grande se parte en trozos para entenderlo y para gobernarlo. Son **dos maneras distintas** de partirlo.', TA([['región natural', 'paisaje y clima parecidos'], ['departamento', 'tiene gobernador'], ['ejemplo: Meta', 'capital: Villavicencio'], ['Distrito Capital', 'Bogotá, aparte']]), [
          ['Una región natural agrupa lugares con paisajes y climas parecidos.', { k: 1, on: 1 }],
          ['La selva forma una región y las montañas, otra: las marca la naturaleza.', { r: 'la marca la naturaleza' }],
          ['Un departamento es una división para gobernar: tiene gobernador y capital.', { k: 2, on: 2, r: '' }],
          ['El Meta es un departamento de los Llanos; su capital es Villavicencio.', { k: 3, on: 3 }],
          ['Bogotá es el Distrito Capital: se organiza aparte y allí está el gobierno nacional.', { k: 4, on: 4 }],
          ['Una misma región natural puede abarcar varios departamentos.', { on: 0, r: 'dos divisiones, un mismo país' }],
        ], 'Regiones: las marca la naturaleza. Departamentos y Distrito Capital: organizan el gobierno.'),
        xpHaz('hoja', 'Toca la única frase que describe una **región natural**.', { modo: 'toca', meta: [1], paras: [['Nariño, con su gobernador y su capital, Pasto.'], ['La Amazonía, tierras de selva y mucha lluvia.'], ['Boyacá, que se gobierna desde Tunja.'], ['El Distrito Capital, sede del gobierno nacional.']], pista: 'Una región natural se reconoce por su paisaje y su clima, no por quién la gobierna.' },
          'La Amazonía se describe por su paisaje y su clima; las demás, por su gobierno.')]],
    },
    practica: {
      'Paso a paso: medir con la escala': ['ajusta-alcance', 'pinta-tipos'],
      'Cuatro pasos para leer un mapa': ['pasos-del-proceso', 'genero-o-cita'],
      'Paso a paso: costas y fronteras': ['sella-parrafo'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'Casi siempre no es siempre': ['todo-o-parte'],
    },
    cierre: 'Título, norte, convenciones y escala; dos mares, cinco vecinos, regiones y departamentos, y leer sin inventar.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: norma y Estado
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 46 + i * 138; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 110, 58, 'fo', 4) + K.t(x + 55, 104, a, 's') + K.t(x + 55, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 24 + i * 152; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 140, 28, 'ff', 7) + K.t(x + 70, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 'tg');
  };
  // Los tres elementos del Estado: v.k cuántos se ven.
  const estado = (v, K) => {
    const caja = (i, cuerpo, t) => { const x = 60 + i * 110; return K.f(Math.min(1, v.k - i), K.r(x - 50, 32, 100, 104, 'fn', 8) + cuerpo(x) + K.t(x, 156, t, 's')); };
    return K.t(170, 20, 'el Estado', 'ta') +
      caja(0, x => K.p([[x - 36, 100], [x - 12, 54], [x + 12, 100]], 'fo') + K.p([[x - 4, 100], [x + 18, 66], [x + 38, 100]], 'fo') + K.pl([[x - 38, 120], [x - 14, 110], [x + 10, 122], [x + 38, 112]], 'la gr'), 'territorio') +
      caja(1, x => [-28, 0, 28].map(d => K.c(x + d, 66, 10, 'fg') + K.r(x + d - 11, 80, 22, 36, 'fg', 8)).join(''), 'población') +
      caja(2, x => K.p([[x - 38, 66], [x, 44], [x + 38, 66]], 'ff') + [-28, -6, 16].map(d => K.r(x + d, 72, 12, 40, 'ff', 2)).join('') + K.r(x - 38, 114, 76, 9, 'ff', 2), 'poder político') +
      K.t(170, 184, v.r || '', 'tg');
  };

  xpDetalla('icf-sc-bases-3', {
    antes: [
      ['Desde cero: vivir con otros',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de leyes, pensemos en algo diario: **vivir con otras personas**.', TA([['convivir', 'compartir con otros'], ['conflicto', 'deseos que chocan'], ['acordar', 'decidir juntos'], ['regla', 'dice qué se puede hacer']]), [
          ['Vives con otros en tu casa, en el salón y en el barrio: eso es convivir.', { k: 1, on: 1 }],
          ['A veces dos quieren cosas que chocan: ambos piden el único computador.', { k: 2, on: 2, r: 'los dos lo quieren ya' }],
          ['Ese choque se llama conflicto. Es normal; importa cómo se resuelve.', { r: 'conflicto no es golpearse' }],
          ['Se puede acordar: hablar hasta decidir algo que ambos acepten.', { k: 3, on: 3, r: '' }],
          ['Y dejar una regla, «media hora cada uno», para no discutir cada día.', { k: 4, on: 4, r: 'media hora cada uno' }],
        ], 'Convivir trae conflictos. Un acuerdo convertido en regla evita discutir cada día.'),
        xpHaz('fichas', 'Dos hermanos y un solo televisor. Pon el nombre de cada momento.', ficha(['se arrebatan el control', 'conversan y deciden', '«turnos por noche»'], ['un conflicto', 'un acuerdo', 'una regla'], ['una regla', 'un conflicto', 'un castigo', 'un acuerdo'], 'Primero chocan, luego conversan y al final queda algo que dice qué hacer.'),
          'El choque es el conflicto, la conversación lleva al acuerdo y de él queda la regla.')],
    ],
    previo: {
      'Tres clases de normas': [['Tres palabras antes de seguir',
        xpMira('dibujo', 'Para distinguir las normas necesitas tres palabras: **conciencia**, **costumbre** y **sanción**. Vamos despacio.', TA([['conciencia', 'tu idea del bien y el mal'], ['costumbre', 'lo que el grupo suele hacer'], ['sanción', 'castigo por no cumplir'], ['multa', 'sanción que se paga']]), [
          ['La conciencia es esa voz interior que te dice si algo está bien o mal.', { k: 1, on: 1 }],
          ['Una costumbre es lo que un grupo suele hacer y espera que tú hagas.', { k: 2, on: 2 }],
          ['Una sanción es el castigo que recibe quien no cumple una norma.', { k: 3, on: 3 }],
          ['Una multa es una clase de sanción: se paga con dinero.', { k: 4, on: 4 }],
          ['Cumplir es hacer lo que la norma pide; incumplir es no hacerlo.', { on: 0, r: 'cumplir o incumplir' }],
        ], 'Conciencia: tu voz interior. Costumbre: lo que el grupo espera. Sanción: el castigo por incumplir.'),
        xpHaz('fichas', 'Pon la palabra que corresponde a cada situación.', ficha(['algo te pesa por dentro', 'pagas por parquear mal', 'todos suelen hacer fila'], ['conciencia', 'multa', 'costumbre'], ['costumbre', 'conciencia', 'territorio', 'multa'], 'Pregunta si ocurre dentro de ti, si se paga o si es algo que el grupo suele hacer.'),
          'Lo de adentro es la conciencia, lo que se paga es multa y la fila es costumbre.')]],
      'La autoridad legítima': [['Fuerza y autoridad',
        xpMira('dibujo', 'Para que una regla se cumpla, alguien debe decidir en los casos concretos. Pero **mandar a la fuerza** no es tener autoridad.', TA([['fuerza', 'obliga por miedo'], ['autoridad', 'su cargo se reconoce'], ['legítima', 'aceptada según las reglas']]), [
          ['Si alguien obliga a otros por ser más fuerte, usa la fuerza.', { k: 1, on: 1 }],
          ['Quien obedece a la fuerza lo hace por miedo, no porque le parezca justo.', { r: 'miedo no es respeto' }],
          ['Una autoridad decide porque ocupa un cargo reconocido: le toca hacerlo.', { k: 2, on: 2, r: '' }],
          ['Un cargo es un puesto con tareas, como árbitro o monitor del curso.', { r: 'cargo: puesto con tareas' }],
          ['Legítima quiere decir aceptada y justificada según las reglas.', { k: 3, on: 3, r: '' }],
          ['El árbitro pita porque lo nombraron para eso, no por ser el más grande.', { on: 0, r: 'el árbitro tiene un cargo' }],
        ], 'La fuerza obliga por miedo; la autoridad decide porque ocupa un cargo reconocido.'),
        xpHaz('hoja', 'Toca el caso en el que alguien actúa como **autoridad** y no por la fuerza.', { modo: 'toca', meta: [1], paras: [['Un muchacho se queda el balón porque es el más grande.'], ['La tesorera, escogida por el curso, recoge los aportes.'], ['Alguien amenaza para entrar primero.']], pista: 'Busca quién tiene un cargo que el grupo reconoce.' },
          'La tesorera fue escogida por el curso y cumple una tarea de su cargo.')]],
    },
    luego: {
      'Desde cero: para qué sirven las reglas': [['Paso a paso: del problema al acuerdo',
        xpMira('dibujo', 'Veamos **cómo se hace algo en orden**, paso a paso: elegir representante del curso.', TA([['1. candidatos: quién se postula'], ['2. campaña: qué proponen'], ['3. votación: cada uno elige'], ['4. conteo: se suman los votos'], ['5. posesión: asume el cargo']], { fl: 1, al: 34 }), [
          ['Primero se inscriben los candidatos: quienes quieren representar al curso.', { k: 1, on: 1 }],
          ['Segundo, la campaña: cada candidato cuenta qué propone.', { k: 2, on: 2 }],
          ['Tercero, la votación: cada estudiante marca su elección en secreto.', { k: 3, on: 3 }],
          ['Cuarto, el conteo: se suman los votos delante de todos.', { k: 4, on: 4 }],
          ['Quinto, quien ganó asume el cargo: eso se llama posesión.', { k: 5, on: 5 }],
          ['El orden importa: no se puede contar lo que aún no se ha votado.', { on: 0, r: 'primero se vota, luego se cuenta' }],
        ], 'En un proceso cada paso necesita el anterior: se ordena preguntando qué debe pasar primero.'),
        xpHaz('fichas', 'En la rifa del curso hubo estos pasos. Ponlos en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['las boletas', 'la venta', 'el sorteo', 'la entrega'], ['la entrega', 'la venta', 'las boletas', 'el sorteo'], 'Piensa qué tiene que existir antes de que se pueda hacer lo siguiente.'),
          'Sin boletas no hay venta; sin venta, no hay sorteo; sin sorteo, no hay a quién entregar.')]],
      'Tres clases de normas': [['Paso a paso: quién hace cada norma',
        xpMira('dibujo', 'Las **normas jurídicas** tienen autor oficial: una autoridad del Estado, que es la organización de todo el país.', TA([['Constitución', 'la ley principal'], ['ley', 'la hace el Congreso'], ['decreto', 'lo firma quien gobierna'], ['acuerdo', 'lo aprueba el concejo']]), [
          ['La Constitución es la ley principal: ninguna otra norma puede ir en su contra.', { k: 1, on: 1 }],
          ['Las leyes las hace el Congreso, formado por personas elegidas con votos.', { k: 2, on: 2 }],
          ['Un decreto lo firma quien gobierna: el presidente, un gobernador o un alcalde.', { k: 3, on: 3, r: 'alcalde: gobierna un municipio' }],
          ['El concejo municipal, elegido con votos, aprueba normas llamadas acuerdos.', { k: 4, on: 4, r: 'concejo: del municipio' }],
          ['Un acuerdo del concejo obliga en el municipio; uno entre amigos no es ley.', { r: 'ojo: dos clases de «acuerdo»' }],
          ['Las normas morales y sociales no tienen autor oficial: salen de la conciencia o la costumbre.', { on: 0, r: 'sin autor oficial' }],
        ], 'Ley, decreto y acuerdo del concejo son normas jurídicas: las dicta una autoridad y obligan.'),
        xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['norma moral', 'norma social', 'norma jurídica'], meta: [1, 2, 0], paras: [['No interrumpir a quien está hablando.'], ['Usar casco al manejar moto.'], ['Cumplir lo que le prometiste en secreto a un amigo.']], pista: '¿Qué pasa si alguien la rompe: mala cara, sanción del Estado o le pesa la conciencia?' },
          'Interrumpir trae mala cara, el casco lo exige la ley y la promesa depende de tu conciencia.')],
      ['Paso a paso: desmentir una afirmación',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba del texto que una afirmación es falsa. Busca la oración que choca con ella.', { paras: [['«Andar en moto sin casco solo trae una mala mirada».'], ['Una norma de tránsito exige el casco.', 'Hay cascos de muchos colores.', 'Quien no lo usa puede recibir una multa.']] }, [
          ['Alguien afirma esto. Primero entiende bien qué asegura.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Dice que lo único que puede pasar es que te miren mal.', { luz: [0] }],
          ['La primera oración de abajo habla de la norma, pero no dice qué pasa si se rompe.', { luz: [1] }],
          ['La de los colores no tiene nada que ver con el castigo.', { luz: [2] }],
          ['La última choca de frente: puede haber multa. Esa es la prueba.', { luz: [3], nota: { 1: 'la prueba' } }],
          ['La mejor prueba habla justo de lo afirmado y dice lo contrario.', { luz: [0, 3] }],
        ], 'Para desmentir, busca la oración sobre lo mismo que no puede ser cierta junto con la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «a quien mastica con la boca abierta lo pueden meter preso». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Comer con la boca cerrada es una costumbre.'], ['Quien no lo hace cae mal, pero ninguna autoridad lo castiga.'], ['Los niños lo aprenden en casa.']], pista: 'Busca la oración que habla del castigo.' },
          'Si ninguna autoridad lo castiga, no lo pueden meter preso.')]],
      'La autoridad legítima': [['Paso a paso: razones que sostienen una idea',
        xpMira('dibujo', 'Una idea es como un **techo**: necesita **razones** que la sostengan. Lo que no la apoya se queda en el patio.', { dib: pilar, v: { i: 'La capitana es autoridad legítima', c: [['la eligió', 'el equipo'], ['sigue el', 'reglamento']], q: ['es la más alta', 'buen celular'], k: 0, p: 0, r: '' }, alto: 224 }, [
          ['La idea: la capitana de un equipo tiene autoridad legítima.', { r: '¿qué la sostiene?' }],
          ['Primera columna: la eligió el equipo. Llegó por un camino aceptado.', { k: 1, r: 'cómo llegó' }],
          ['Segunda columna: sigue el reglamento. Actúa dentro de sus límites.', { k: 2, r: 'cómo actúa' }],
          ['«Es la más alta» no sostiene nada: la estatura no da autoridad.', { p: 1, r: '' }],
          ['«Tiene buen celular» tampoco: no dice cómo llegó ni cómo actúa.', { p: 2 }],
          ['Pregunta siempre: ¿esto dice cómo llegó o si respeta las reglas?', { r: '¿cómo llegó? ¿respeta límites?' }],
        ], 'Sostienen la legitimidad las razones sobre cómo llegó al cargo y si respeta sus límites.'),
        xpHaz('fichas', 'El monitor de la biblioteca es autoridad legítima. Pon las **dos** razones que sostienen esa idea.', { slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et: 'razones que sostienen la idea' }], meta: [['lo nombró el colegio', 'respeta sus límites']], fichas: ['es muy popular', 'respeta sus límites', 'estrena zapatos', 'lo nombró el colegio'], alto: 122, pista: 'Una razón dice cómo llegó al cargo y la otra, cómo actúa.' },
          'Lo nombró el colegio y respeta sus límites. La fama y los zapatos no dan autoridad.')]],
      'El Estado': [['Paso a paso: los tres elementos del Estado',
        xpMira('dibujo', 'El **Estado** es la organización de todo un país. Tiene **tres elementos**. Veamos cada uno con calma.', { dib: estado, v: { k: 0, r: '' }, alto: 196 }, [
          ['Territorio: suelo y subsuelo, mares y cielo del país, hasta sus fronteras.', { k: 1, r: 'el lugar' }],
          ['Población: toda la gente que vive allí, desde un bebé hasta un anciano.', { k: 2, r: 'las personas' }],
          ['Poder político: quienes deciden para todos, como el Congreso, el presidente o los jueces.', { k: 3, r: 'quienes deciden' }],
          ['Truco: pregunta si te hablan de un lugar, de personas o de quien decide.', { r: '¿lugar, gente o decisión?' }],
          ['Una laguna es lugar; una familia, personas; un alcalde, alguien que decide.', { r: 'laguna, familia, alcalde' }],
        ], 'Territorio es el lugar, población es la gente y poder político son las autoridades que deciden.'),
        xpHaz('hoja', 'Pon al margen a qué elemento del Estado pertenece cada cosa.', { modo: 'margen', rotulos: ['territorio', 'población', 'poder político'], meta: [2, 0, 1], paras: [['Las gobernadoras y los gobernadores.'], ['Las islas, los ríos y las llanuras de Colombia.'], ['Los pescadores que viven en la costa.']], pista: 'Separa lo que es lugar, lo que son habitantes y lo que decide para todos.' },
          'Quienes gobiernan son poder político; islas y ríos, territorio; los pescadores, población.')],
      ['Estado, gobierno y Constitución',
        xpMira('dibujo', 'Tres cosas que se confunden: **Estado**, **gobierno** y **Constitución**. Y una organización que no es del Estado.', TA([['Estado', 'la organización entera'], ['gobierno', 'dirige por un tiempo'], ['Constitución', 'reglas y límites al poder'], ['junta comunal', 'vecinos, no es el Estado']]), [
          ['El Estado es el conjunto completo: territorio, población y poder. Permanece.', { k: 1, on: 1 }],
          ['El gobierno lo forman quienes dirigen un tiempo, como el presidente y sus ministros.', { k: 2, on: 2 }],
          ['Hay elecciones y cambia el gobierno, pero el Estado sigue siendo el mismo.', { r: 'cambia uno, sigue el otro' }],
          ['La Constitución dice cómo se ejerce el poder en Colombia y hasta dónde llega.', { k: 3, on: 3, r: '' }],
          ['La junta de acción comunal organiza vecinos, pero no impone multas como el Estado.', { k: 4, on: 4 }],
          ['Cuando un conflicto la supera, se acude a una autoridad, como la inspección de policía.', { on: 0, r: 'se acude al Estado' }],
        ], 'El Estado permanece, los gobiernos cambian y la Constitución pone reglas y límites al poder.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada oración.', { modo: 'margen', rotulos: ['la Constitución', 'el Estado', 'el gobierno'], meta: [1, 2, 0], paras: [['Colombia, con su tierra, su gente y su poder, sigue ahí tras cada elección.'], ['Una gobernadora nueva y su equipo empiezan a dirigir.'], ['Un texto manda que ninguna autoridad se salga de sus funciones.']], pista: 'Una cosa permanece, otra cambia con los votos y otra pone los límites.' },
          'Lo que permanece es el Estado, quien empieza a dirigir es gobierno y el texto es la Constitución.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre reglas, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la biblioteca, quien entrega tarde un libro no puede sacar otro en una semana.'], ['Julián entregó tarde el suyo este lunes.'], ['Julián entregó tarde un libro.'], ['El martes Julián no puede sacar otro libro.'], ['Julián pidió disculpas.']] }, [
          ['El texto, marcado con T, trae una regla y un hecho.', { luz: [0, 1] }],
          ['La a ya está escrita: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de aplicar la regla al caso de Julián.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['El martes cae dentro de la semana de espera: la conclusión es segura.', { luz: [3] }],
          ['La c puede haber pasado, pero el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['No completes la historia con tu imaginación: usa solo lo escrito.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «A la piscina honda solo entran mayores de 15 años. Nico tiene 12». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Nico no puede entrar a la piscina honda.'], ['Nico quiere ser nadador.'], ['Nico tiene 12 años.']], pista: 'Una está escrita, otra junta la regla con la edad y otra habla de algo que no aparece.' },
          'La edad está escrita, la prohibición se deduce y sus sueños no aparecen.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». Varias opciones sí están en el texto y **una no**: esa es la respuesta.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['Reglas: guardar silencio, devolver en ocho días y no comer junto a los libros.'], ['Guardar silencio.'], ['Devolver en ocho días.'], ['Pagar por entrar.'], ['No comer junto a los libros.']] }, [
          ['La pregunta sería: las reglas incluyen todo esto, EXCEPTO una cosa.', { luz: [0] }],
          ['La a está en el texto: guardar silencio.', { luz: [0, 1], nota: { 1: 'está' } }],
          ['La b y la d también aparecen entre las reglas.', { luz: [2, 4], nota: { 2: 'está', 4: 'está' } }],
          ['La c no aparece por ningún lado: el texto no habla de pagos.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que falta en el texto, aunque suene posible.', { luz: [3] }],
        ], 'Con EXCEPTO, busca cada opción en el texto y elige la única que no está.'),
        xpHaz('hoja', 'El aviso dice: «respetar turnos, apagar el motor y no botar basura». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Respetar los turnos'], ['Apagar el motor'], ['Lavar los carros'], ['No botar basura']], pista: 'Compara cada opción con las palabras del aviso.' },
          'El aviso no habla de lavar carros.')]],
      'Más difícil: cuando una autoridad se pasa': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['gana el fuerte', 'falta un camino aceptado', 'ff'], ['toda falta: multa', 'la social no trae multa', 'ff'], ['Estado = gobierno', 'el gobierno es una parte', 'ff'], ['elegido: todo vale', 'también tiene límites', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: creer que el más fuerte ya es autoridad.', { k: 1 }],
          ['Error dos: creer que romper cualquier norma trae multa.', { k: 2 }],
          ['Error tres: decir que Estado y gobierno son lo mismo.', { k: 3 }],
          ['Error cuatro: pensar que quien fue elegido puede hacer lo que quiera.', { k: 4 }],
          ['La Constitución impide que una autoridad ejerza funciones que las normas no le dan.', { r: 'toda autoridad tiene límites' }],
          ['Y una misma conducta puede ser de dos clases: no robar es moral y es ley.', { r: 'no robar: moral y jurídica' }],
        ], 'La fuerza no da autoridad, no todo trae multa, el gobierno es parte del Estado y todos tienen límites.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Quien gana a gritos ya es autoridad.'], ['Una persona elegida puede decidir lo que quiera.'], ['Llegar sin peinarse llama la atención, pero no trae multa.'], ['Romper una costumbre siempre trae multa.']], pista: 'Descarta las que se equivocan sobre la fuerza, los límites o las multas.' },
          'Peinarse es una costumbre: quien no lo hace recibe comentarios, no una multa.')]],
    },
    practica: {
      'Paso a paso: del problema al acuerdo': ['pasos-del-proceso'],
      'Paso a paso: quién hace cada norma': ['genero-o-cita'],
      'Paso a paso: desmentir una afirmación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: los tres elementos del Estado': ['pinta-tipos'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Reglas para convivir, tres clases de normas, autoridad con límites y un Estado con territorio, población y poder político.',
  });
}
;
//#archivo js/explora-det-icf-sc-ciudadania.js
// Lecciones muy detalladas del mundo «icf-sc-ciudadania» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en los mundos anteriores (derechos, mecanismos, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`); los «tu turno» van sobre la
// escena, sin opciones con letras.
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });
  // Un techo (la idea) con tres columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 8 + i * 110; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 104, 58, 'fo', 4) + K.t(x + 52, 104, a, 's') + K.t(x + 52, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };
  const PI = (i, c, q) => ({ dib: pilar, v: { i, c, q, k: 0, p: 0, r: '' }, alto: 224 });
  // Dos preguntas en árbol: v.k cuántas partes se ven; v.on resalta 1 favor, 2 derecho, 3 deber.
  const arbol = (v, K) => {
    const on = Math.round(v.on), hoja = (n, x, y, w, a, b, c) => K.r(x, y, w, 40, on === n ? 'fo' : c, 8) + K.t(x + w / 2, y + 17, a, 's') + K.t(x + w / 2, y + 33, b, 's tm');
    return K.f(Math.min(1, v.k), K.r(60, 8, 220, 30, 'fa', 8) + K.t(170, 28, '¿alguien está obligado?', 's')) +
      K.f(Math.min(1, v.k - 1), K.ar(110, 38, 62, 78, 'lg') + K.t(66, 56, 'no', 's tg') + hoja(1, 10, 80, 104, 'favor', 'se agradece', 'fg')) +
      K.f(Math.min(1, v.k - 2), K.ar(230, 38, 240, 78, 'la') + K.t(256, 60, 'sí', 's ta') + K.r(150, 80, 180, 40, 'fa', 8) + K.t(240, 105, '¿a quién le toca?', 's')) +
      K.f(Math.min(1, v.k - 3), K.ar(200, 120, 160, 146, 'la') + hoja(2, 100, 148, 108, 'derecho', 'me lo deben', 'fn')) +
      K.f(Math.min(1, v.k - 4), K.ar(280, 120, 280, 146, 'la') + hoja(3, 224, 148, 108, 'deber', 'me toca a mí', 'fn')) +
      K.t(170, 214, v.r || '', 's tg');
  };
  // Cajas una dentro de otra: país, departamento, municipio y barrio. v.k cuántas se ven.
  const cajas = (v, K) => {
    const c = [[10, 8, 320, 188, 'fn', 'Colombia: el país'], [34, 38, 272, 150, 'fa', 'un departamento'], [62, 68, 216, 112, 'fg', 'un municipio'], [96, 104, 148, 66, 'fo', 'barrio o vereda']];
    return c.map(([x, y, w, h, cls, t], i) => K.f(Math.min(1, v.k - i), K.r(x, y, w, h, cls, 10) + K.t(170, i < 3 ? y + 20 : y + 38, t, 's'))).join('') + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: derecho, deber o favor
  xpDetalla('icf-sc-ciudadania-1', {
    antes: [
      ['Desde cero: obligado o porque quiere',
        xpMira('dibujo', 'Empecemos desde cero. Todo en esta lección depende de saber si alguien **está obligado** o lo hace porque quiere.', TA([['norma', 'regla: se puede o no'], ['obligado', 'no puede negarse'], ['voluntario', 'lo hace si quiere'], ['exigir', 'pedir lo que te deben']]), [
          ['Una norma es una regla que dice qué se puede, qué se debe o qué no se puede hacer.', { k: 1, on: 1 }],
          ['Estar obligado es no poder negarse: hay una razón que manda hacerlo.', { k: 2, on: 2 }],
          ['Algo voluntario se hace porque uno quiere: nadie puede forzarlo.', { k: 3, on: 3 }],
          ['Exigir es pedir algo con razón, porque alguien tiene que cumplirlo.', { k: 4, on: 4 }],
          ['No puedes exigirle un regalo a tu tía. Sí puedes exigir que en la tienda te den el vuelto.', { on: 0, r: 'regalo no, vuelto sí' }],
        ], 'La pregunta de fondo: ¿alguien está obligado a hacerlo o lo hace porque quiere?'),
        xpHaz('hoja', 'Pon al margen si cada persona está obligada o lo hace por voluntad.', { modo: 'margen', rotulos: ['por voluntad', 'obligado'], meta: [1, 0], paras: [['Don Iván paga el salario a quien trabaja en su tienda.'], ['Doña Rosa reparte mangos de su patio entre los vecinos.']], pista: 'Pregunta si alguien podría reclamarle en caso de que no lo hiciera.' },
          'El salario se le debe al trabajador; los mangos son un gesto.')],
    ],
    luego: {
      'Derecho, deber o favor': [
        ['Paso a paso: las dos preguntas',
          xpMira('dibujo', 'Con **dos preguntas** puedes ordenar cualquier caso. Sigue las flechas del dibujo.', { dib: arbol, v: { k: 0, on: 0, r: '' }, alto: 224 }, [
            ['La primera pregunta es: ¿alguien está obligado a hacer esto?', { k: 1 }],
            ['Si nadie lo está, es un favor y se agradece.', { k: 2, on: 1 }],
            ['Si alguien sí lo está, viene la segunda: ¿a quién le toca?', { k: 3, on: 0 }],
            ['Si otro te lo debe a ti, es tu derecho: puedes exigirlo.', { k: 4, on: 2 }],
            ['Si te toca a ti hacerlo, es tu deber.', { k: 5, on: 3 }],
            ['Tu primo te enseña a cocinar porque quiere: nadie lo obliga. Favor.', { on: 1, r: 'primo que enseña: favor' }],
            ['Tú pagas el pasaje del bus: te toca a ti. Deber.', { on: 3, r: 'pagar el pasaje: deber' }],
          ], '¿Nadie está obligado? Favor. ¿Te lo deben? Derecho. ¿Te toca a ti? Deber.'),
          xpHaz('fichas', 'Eres tú quien vive cada caso. Pon la palabra que le toca.', ficha(['vacuna del plan público', 'no rayar los pupitres', 'te cargan la maleta'], ['derecho', 'deber', 'favor'], ['favor', 'derecho', 'impuesto', 'deber'], 'Haz las dos preguntas: primero si alguien está obligado y luego a quién le toca.'),
            'La vacuna del plan público se te debe, cuidar el pupitre te toca y cargar la maleta es un gesto.')],
        ['Algunos derechos escritos',
          xpMira('dibujo', 'La **Constitución**, la ley principal, escribe muchos derechos. Conoce algunos, uno por uno.', TA([['vida', 'nadie puede quitarla'], ['igualdad', 'sin discriminación'], ['educación', 'poder estudiar'], ['expresión', 'decir lo que piensas'], ['petición', 'pedir y que respondan']], { al: 34 }), [
            ['La vida: nadie puede quitártela. En Colombia no hay pena de muerte.', { k: 1, on: 1 }],
            ['La igualdad: todos reciben la misma protección de la ley, sin discriminación.', { k: 2, on: 2 }],
            ['La educación: poder estudiar y aprender.', { k: 3, on: 3 }],
            ['La libertad de expresión: decir y difundir lo que piensas.', { k: 4, on: 4 }],
            ['La petición: hacer solicitudes respetuosas a las autoridades, que deben responder.', { k: 5, on: 5 }],
            ['Un derecho escrito no depende del ánimo de quien te atiende.', { on: 0, r: 'no depende del ánimo' }],
          ], 'Vida, igualdad, educación, expresión y petición están escritos en la Constitución.'),
          xpHaz('hoja', 'Pon al margen qué derecho se está usando en cada caso.', { modo: 'margen', rotulos: ['igualdad', 'expresión', 'educación'], meta: [1, 2, 0], paras: [['Una joven escribe en un blog lo que opina de las canchas.'], ['Un niño consigue un puesto en la escuela para aprender a leer.'], ['En una oficina atienden por turno, sin preferir a nadie por su apellido.']], pista: 'Pregunta si el caso habla de opinar, de aprender o de recibir el mismo trato.' },
            'Opinar es expresión, aprender a leer es educación y el mismo trato es igualdad.')],
        ['Los deberes de todos',
          xpMira('dibujo', 'La Constitución dice que tener derechos trae **responsabilidades**. Estos son algunos deberes.', TA([['respetar', 'derechos de los demás'], ['participar', 'en la vida del país'], ['proteger', 'la naturaleza'], ['contribuir', 'pagar impuestos'], ['paz', 'ayudar a lograrla']], { al: 34 }), [
            ['Respetar los derechos de los demás y no abusar de los propios.', { k: 1, on: 1 }],
            ['Participar en la vida política y comunitaria, como ir a la reunión del barrio.', { k: 2, on: 2 }],
            ['Proteger los recursos naturales y culturales: ríos, bosques, monumentos.', { k: 3, on: 3 }],
            ['Contribuir es aportar a los gastos del Estado, por ejemplo con impuestos.', { k: 4, on: 4 }],
            ['Y colaborar para lograr y mantener la paz.', { k: 5, on: 5 }],
            ['Un deber no depende de las ganas: se cumple.', { on: 0, r: 'un deber se cumple' }],
          ], 'Tener derechos trae responsabilidades con los demás, con el país y con la naturaleza.'),
          xpHaz('hoja', 'Toca los **dos** deberes.', { modo: 'toca', meta: [1, 3], paras: [['Recibir atención en una urgencia.'], ['No usar tu libertad para molestar al vecino.'], ['Que un compañero te regale un lápiz.'], ['Aportar dinero para los gastos del país.']], pista: 'Busca lo que te toca hacer a ti, no lo que otro te debe ni los gestos.' },
            'No abusar de la libertad y aportar a los gastos te tocan a ti.')],
      ],
      'Un derecho se exige': [
        ['Paso a paso: contar una historia en orden',
          xpMira('dibujo', 'Para ordenar una historia, pregunta **qué tenía que pasar primero** para que lo demás ocurriera.', TA([['1. se pincha la rueda de Leo'], ['2. un vecino ofrece ayudarle'], ['3. entre los dos la arreglan'], ['4. Leo le da las gracias']], { fl: 1 }), [
            ['Primero aparece la necesidad: a Leo se le pincha la rueda.', { k: 1, on: 1 }],
            ['Después alguien responde: un vecino ofrece su ayuda.', { k: 2, on: 2 }],
            ['Luego se hace lo que se ofreció: la arreglan entre los dos.', { k: 3, on: 3 }],
            ['Las gracias van al final: se agradece lo que ya se hizo.', { k: 4, on: 4 }],
            ['Y como el vecino no estaba obligado, fue un favor.', { on: 2, r: 'nadie lo obligaba: favor' }],
          ], 'Cada paso necesita el anterior: primero la necesidad y al final lo que cierra la historia.'),
          xpHaz('fichas', 'Hubo votación para escoger monitor. Pon cada momento en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['abren la votación', 'Mara marca su voto', 'cuentan los votos', 'dicen quién ganó'], ['cuentan los votos', 'dicen quién ganó', 'abren la votación', 'Mara marca su voto'], 'No se puede contar lo que aún no se ha votado.'),
            'Se abre, se vota, se cuenta y al final se anuncia.')],
        ['Paso a paso: desmentir una obligación',
          xpMira('hoja', '**Desmentir** es mostrar con el texto que algo es falso. Aquí alguien confunde un gesto con una obligación.', { letras: ['?', '1', '2', '3'], paras: [['«Andrés está obligado a prestar sus apuntes».'], ['Andrés suele sacar buenas notas.'], ['Él decide si presta o no su cuaderno.'], ['El cuaderno es de pasta verde.']] }, [
            ['La apuesta dice que prestar es obligatorio. Hay que buscar lo que choca con eso.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de Andrés, pero no dice si debe prestar algo.', { luz: [1] }],
            ['La 2 dice que él decide. Quien puede decir que no, no está obligado.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 es un detalle del cuaderno: no prueba nada.', { luz: [3] }],
            ['Desmentir una obligación es mostrar que hay libertad de negarse.', { luz: [0, 2] }],
            ['La prueba habla de lo mismo que la apuesta y no puede ser cierta junto con ella.', { luz: [0, 2] }],
          ], 'Busca la oración sobre lo mismo que muestre si hay o no hay obligación.'),
          xpHaz('hoja', 'Alguien dice: «los vecinos pueden exigirle sal a Nubia». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Nubia vive en la casa de la esquina.'], ['Ella comparte su sal cuando quiere: nadie puede forzarla.'], ['Su cocina es muy grande.']], pista: 'Busca la oración que habla de si ella tiene que dar la sal.' },
            'Si nadie puede forzarla, nadie puede exigírsela.')],
      ],
      'Derechos y deberes van juntos': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea es como un **techo**: la sostienen razones. Mira cómo se sostiene que algo es un **deber**.', PI('Pagar impuestos es deber de Lucía', [['lo manda la', 'Constitución'], ['si no paga', 'hay sanción'], ['sirve a los', 'gastos comunes']], ['paga en el banco', 'le gusta madrugar']), [
            ['El techo es la idea: pagar impuestos es un deber de Lucía.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución lo pone entre los deberes.', { k: 1, r: 'hay una norma' }],
            ['Segunda: si no cumple, le pueden poner una sanción, un castigo.', { k: 2, r: 'incumplir tiene costo' }],
            ['Tercera: con esa plata se pagan gastos de todos.', { k: 3, r: 'para qué sirve' }],
            ['Que pague en un banco es un detalle: pagando en otra parte seguiría siendo deber.', { p: 1, r: '' }],
            ['Que le guste madrugar tampoco sostiene nada.', { p: 2 }],
          ], 'Sostiene lo que muestra por qué algo es derecho, deber o favor; los detalles de la historia no.'),
          xpHaz('fichas', 'Cuidar el gato de una vecina fue un **favor**. Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['nadie lo obligaba', 'ella no podía exigirlo'], ['el gato es negro', 'ella no podía exigirlo', 'fue un martes', 'nadie lo obligaba'], 'Busca lo que habla de obligación y de reclamo; lo demás describe la escena.'),
            'La falta de obligación y de reclamo sostienen; el color y el día adornan.')],
      ],
      'Más difícil: los derechos tienen límites': [
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['Nadie puede usar su libertad para dañar lo que es de otros.'], ['Pedro pintó un letrero en la pared del vecino, sin permiso.'], ['Pedro pintó en una pared ajena sin que lo autorizaran.'], ['Pedro abusó de su libertad.'], ['A Pedro le encanta dibujar paisajes.']] }, [
            ['Arriba, con T, hay una regla y un hecho. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a está escrita casi igual: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero sale de unir la regla con lo que hizo Pedro.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c habla de sus gustos y el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir es juntar piezas del texto; inventar es agregar piezas que no están.', { luz: [] }],
          ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El conductor debe parar en los paraderos. Hoy pasó de largo frente a uno». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Hoy el conductor no cumplió con lo que le tocaba.'], ['El conductor estaba de mal genio.'], ['El conductor tiene que parar en los paraderos.']], pista: 'Una repite la regla, otra la junta con el hecho y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, el incumplimiento se deduce y el mal genio no aparece.')],
        ['Paso a paso: la intrusa de una lista',
          xpMira('hoja', 'En un **EXCEPTO** con dos listas, la intrusa puede estar en el texto, pero en **la otra lista**.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Derechos del aviso: estudiar, opinar y hacer peticiones.'], ['Deberes del aviso: cuidar el agua y respetar turnos.'], ['Estudiar'], ['Opinar'], ['Cuidar el agua'], ['Hacer peticiones']] }, [
            ['La pregunta: según el aviso, son derechos todos estos, EXCEPTO uno.', { luz: [0] }],
            ['Primero ubica la lista que preguntan: la de derechos es la primera.', { luz: [0] }],
            ['La a, la b y la d están en esa lista.', { luz: [0, 2, 3, 5], nota: { 2: 'derecho', 3: 'derecho', 5: 'derecho' } }],
            ['La c también aparece en el texto, pero en la lista de deberes.', { luz: [1, 4], nota: { 4: 'intrusa' } }],
            ['No basta con que esté en el texto: debe estar en el grupo que preguntan.', { luz: [0, 1] }],
          ], 'Con EXCEPTO, revisa en qué grupo pone el texto cada opción.'),
          xpHaz('hoja', 'Texto: «Favores: regar las matas de un vecino o regalar un dulce. Deber: hacer la fila». Todo es favor, **excepto**:', { modo: 'toca', meta: [1], paras: [['Regar las matas del vecino'], ['Hacer la fila'], ['Regalar un dulce']], pista: 'Mira en cuál grupo puso el texto cada una.' },
            'Hacer la fila aparece como deber.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['favor obligado', 'un favor es voluntario', 'ff'], ['derecho sin deber', 'alguien debe cumplirlo', 'ff'], ['libertad sin límite', 'respeta a los demás', 'ff'], ['rogar un derecho', 'se reclama', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que un favor es una obligación. Quien lo hace podía negarse.', { k: 1, on: 1 }],
            ['Error dos: pensar en un derecho sin nadie que deba cumplirlo.', { k: 2, on: 2 }],
            ['Error tres: creer que tener un derecho permite molestar a los demás.', { k: 3, on: 3 }],
            ['Error cuatro: pedir como limosna lo que se puede reclamar.', { k: 4, on: 4 }],
            ['Y mira el caso desde cada lado: lo que uno recibe, a otro le toca hacerlo.', { on: 0, r: 'mira los dos lados' }],
          ], 'Un favor es libre, cada derecho obliga a alguien y toda libertad respeta a los demás.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Un favor se puede reclamar ante un juez.'], ['Tener un derecho permite pisar los de otros.'], ['Cuando una oficina debe contestarte, no te está regalando nada.'], ['Un deber se cumple solo cuando provoca.']], pista: 'Revisa cada una: quién está obligado y hasta dónde llega la libertad.' },
            'Lo que alguien debe hacer no es un regalo; las otras confunden favor, límite y deber.')],
      ],
    },
    practica: {
      
      'Los deberes de todos': ['genero-o-cita', 'pinta-tipos'],
      'Paso a paso: contar una historia en orden': ['pasos-del-proceso'],
      'Paso a paso: desmentir una obligación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa de una lista': ['sella-parrafo'],
    },
    cierre: 'Dos preguntas separan derecho, deber y favor; derechos y deberes van juntos, y cada libertad respeta la de los demás.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el Estado completo
  xpDetalla('icf-sc-ciudadania-2', {
    antes: [
      ['Desde cero: del país a tu calle',
        xpMira('dibujo', 'Empecemos desde cero. El país se divide en partes, **una dentro de otra**, como cajas.', { dib: cajas, v: { k: 0, r: '' }, alto: 224 }, [
          ['Colombia es el país entero: lo que vale para todos se llama nacional.', { k: 1, r: 'nivel nacional' }],
          ['Se divide en 32 departamentos, como Boyacá o Nariño, y además está Bogotá, Distrito Capital.', { k: 2, r: 'nivel departamental' }],
          ['Cada departamento se divide en municipios: Ipiales es un municipio de Nariño.', { k: 3, r: 'nivel municipal' }],
          ['Dentro de un municipio hay barrios en la zona urbana y veredas en el campo.', { k: 4, r: 'barrios y veredas' }],
          ['Los barrios y las veredas pertenecen a su municipio y a sus autoridades.', { r: 'país, departamento, municipio' }],
        ], 'País, departamento y municipio: cada uno está dentro del anterior.'),
        xpHaz('fichas', 'Pon a cada nombre qué parte del territorio es.', ficha(['Cauca', 'Sogamoso, en Boyacá', 'Colombia'], ['departamento', 'municipio', 'país'], ['país', 'vereda', 'departamento', 'municipio'], 'Piensa cuál caja es la más grande y cuál está dentro de un departamento.'),
          'Cauca es departamento, Sogamoso es municipio y Colombia, el país.')],
      ['Desde cero: gobernar, decidir y votar',
        xpMira('dibujo', 'Cuatro palabras que vas a necesitar. Ninguna es difícil si se mira con un ejemplo.', TA([['gobernar', 'dirigir y hacer cumplir'], ['corporación', 'grupo que decide'], ['voto popular', 'la gente escoge'], ['periodo', 'tiempo en el cargo']]), [
          ['Gobernar es dirigir un territorio y poner en marcha lo que se decidió.', { k: 1, on: 1 }],
          ['Una corporación es un grupo de personas que discuten y deciden juntas.', { k: 2, on: 2 }],
          ['Voto popular: los ciudadanos escogen con su voto quién ocupa un cargo.', { k: 3, on: 3 }],
          ['Periodo es el tiempo que alguien dura en un cargo antes de una nueva elección.', { k: 4, on: 4 }],
          ['En cada nivel hay una persona que gobierna y un grupo que decide normas.', { on: 0, r: 'una gobierna, un grupo decide' }],
        ], 'Quien gobierna dirige, la corporación decide en grupo y el voto escoge por un periodo.'),
        xpHaz('hoja', 'Pon al margen la palabra que se ve en cada situación.', { modo: 'margen', rotulos: ['periodo', 'corporación', 'voto popular'], meta: [2, 1, 0], paras: [['Los ciudadanos marcan en secreto a quién prefieren.'], ['Once personas debaten y deciden juntas.'], ['En diciembre se acaba el tiempo de la alcaldesa y llega otro.']], pista: 'Pregunta si se habla de escoger, de un grupo o de un tiempo.' },
          'Marcar es votar, el grupo es corporación y el tiempo en el cargo es el periodo.')],
    ],
    previo: {
      'Las altas cortes': [['Desde cero: jueces, cortes y temas',
        xpMira('dibujo', 'Antes de las cortes, las palabras de la **justicia**: quién decide y qué clases de casos hay.', TA([['juez', 'decide un caso'], ['alta corte', 'lo más alto'], ['penal', 'delitos'], ['civil', 'bienes y contratos'], ['laboral', 'asuntos de trabajo']], { al: 34 }), [
          ['Un juez escucha un caso y decide según la ley. Un tribunal reúne a varios jueces.', { k: 1, on: 1 }],
          ['Las altas cortes están por encima: son lo más alto de la justicia en su tema.', { k: 2, on: 2 }],
          ['Un asunto penal trata de delitos, como un robo.', { k: 3, on: 3 }],
          ['Un asunto civil es un pleito entre personas por bienes, deudas o contratos.', { k: 4, on: 4 }],
          ['Un asunto laboral es un pleito entre quien trabaja y quien lo contrató.', { k: 5, on: 5 }],
        ], 'Penal: delitos. Civil: bienes y contratos. Laboral: trabajo. Las altas cortes están arriba.'),
        xpHaz('hoja', 'Pon al margen qué clase de asunto es cada caso.', { modo: 'margen', rotulos: ['civil', 'laboral', 'penal'], meta: [2, 1, 0], paras: [['Un asalto a una tienda.'], ['Una empleada pide que le paguen sus horas extra.'], ['Dos hermanos discuten por una casa que heredaron.']], pista: 'Pregunta si hay un delito, un trabajo o un pleito por bienes.' },
          'El asalto es penal, las horas extra son laborales y la herencia es civil.')]],
    },
    luego: {
      'Quién manda en cada nivel': [
        ['Paso a paso: ¿de qué nivel es?',
          xpMira('dibujo', 'El truco para el nivel: pregunta **qué territorio** le toca a esa autoridad.', TA([['alcaldesa de Tunja', 'municipal'], ['gobernador del Meta', 'departamental'], ['ministra de Salud', 'nacional'], ['concejo de Ipiales', 'municipal'], ['asamblea del Huila', 'departamental']], { al: 34 }), [
            ['La alcaldesa de Tunja dirige un solo municipio: nivel municipal.', { k: 1, on: 1 }],
            ['El gobernador del Meta dirige todo un departamento: nivel departamental.', { k: 2, on: 2 }],
            ['Una ministra ayuda al presidente con un tema de todo el país: nivel nacional.', { k: 3, on: 3 }],
            ['El concejo de Ipiales decide para ese municipio: nivel municipal.', { k: 4, on: 4 }],
            ['La asamblea del Huila decide para su departamento: nivel departamental.', { k: 5, on: 5 }],
            ['Estar en una ciudad no basta: importa sobre cuánto territorio manda.', { on: 0, r: '¿sobre qué territorio manda?' }],
          ], 'El nivel lo da el territorio: todo el país, un departamento o un municipio.'),
          xpHaz('hoja', 'Toca las **dos** autoridades del nivel departamental.', { modo: 'toca', meta: [1, 3], paras: [['El concejo de Girón'], ['La gobernadora del Valle del Cauca'], ['La ministra de Educación'], ['La asamblea del Tolima']], pista: 'Busca quienes mandan sobre un departamento entero.' },
            'La gobernadora y la asamblea actúan en un departamento.')],
        ['Paso a paso: qué norma y por cuánto tiempo',
          xpMira('dibujo', 'Cada decisión tiene **su nombre**. Aprende las parejas y cuánto duran los cargos.', TA([['Congreso', 'leyes'], ['asamblea', 'ordenanzas'], ['concejo', 'acuerdos'], ['juez', 'sentencias'], ['cargos elegidos', 'periodo de cuatro años']], { al: 34 }), [
            ['Un congresista es miembro del Congreso, que hace leyes para todo el país.', { k: 1, on: 1 }],
            ['Un diputado es miembro de una asamblea, que aprueba ordenanzas para su departamento.', { k: 2, on: 2 }],
            ['Un concejal es miembro de un concejo, que aprueba acuerdos para su municipio.', { k: 3, on: 3 }],
            ['Un juez no aprueba normas para todos: dicta sentencias, que resuelven un caso.', { k: 4, on: 4 }],
            ['Presidente, gobernadores y alcaldes se eligen por voto popular para cuatro años.', { k: 5, on: 5 }],
            ['Congresistas, diputados y concejales también se eligen para cuatro años.', { on: 5 }],
          ], 'Cada corporación tiene su norma, un juez dicta sentencias y los cargos elegidos duran cuatro años.'),
          xpHaz('fichas', 'Pon el nombre que tendría cada decisión.', ficha(['regla para Girón', 'regla para el Huila', 'regla para el país'], ['acuerdo', 'ordenanza', 'ley'], ['sentencia', 'ordenanza', 'ley', 'acuerdo'], 'Mira el territorio de cada regla y recuerda qué corporación decide allí.'),
            'Municipio: acuerdo. Departamento: ordenanza. Todo el país: ley.')],
      ],
      'Las altas cortes': [
        ['Paso a paso: elegir la corte',
          xpMira('hoja', 'Para escoger la corte, pregunta **de qué trata el caso** y contra quién va. Vamos con cuatro.', { paras: [['Alguien cree que una ley de pensiones choca con la Constitución.'], ['Un obrero pelea su indemnización hasta lo más alto.'], ['Una empresa demanda una multa que le puso un ministerio.'], ['Se revisa un fallo de tutela sobre salud.']] }, [
            ['Una ley contra la Constitución: la decide la Corte Constitucional.', { luz: [0], nota: { 0: 'Constitucional' } }],
            ['La indemnización, un pago por un daño en el trabajo, es asunto laboral: Corte Suprema.', { luz: [1], nota: { 1: 'Suprema' } }],
            ['La multa la puso una autoridad y se demanda: Consejo de Estado.', { luz: [2], nota: { 2: 'Consejo de Estado' } }],
            ['Revisar fallos de tutela también es de la Corte Constitucional.', { luz: [3], nota: { 3: 'Constitucional' } }],
            ['Tres preguntas: ¿toca la Constitución?, ¿es penal, civil o laboral?, ¿va contra una autoridad?', { luz: [] }],
          ], 'Constitución y tutelas: Constitucional. Penal, civil y laboral: Suprema. Contra autoridades: Consejo de Estado.'),
          xpHaz('hoja', 'Pon al margen a qué corte puede llegar cada caso.', { modo: 'margen', rotulos: ['Corte Suprema', 'Consejo de Estado', 'Corte Constitucional'], meta: [0, 2, 1], paras: [['Un condenado por fraude pide revisar su sentencia penal.'], ['Alguien dice que una ley rompe la igualdad que ordena la Constitución.'], ['Una familia demanda al Estado porque un carro oficial le dañó la casa.']], pista: 'Busca el delito, la ley frente a la Constitución y el reclamo contra el Estado.' },
            'El delito va a la Suprema, la ley a la Constitucional y el reclamo contra el Estado al Consejo de Estado.')],
      ],
      'Las elecciones y los documentos': [
        ['Paso a paso: las dos entidades electorales',
          xpMira('hoja', 'Dos entidades cuidan las elecciones. Veamos cómo **desmentir** algo que se diga de una de ellas.', { letras: ['?', '1', '2', '3'], paras: [['«La Registraduría solo trabaja el día de las elecciones».'], ['Muchas personas votan en un colegio.'], ['También entrega documentos de identidad durante todo el año.'], ['Las campañas ponen avisos en las calles.']] }, [
            ['La apuesta usa «solo»: asegura que no hace nada más.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de dónde se vota, no del trabajo de la entidad.', { luz: [1] }],
            ['La 2 muestra un trabajo de todo el año: choca con «solo». La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de las campañas: no toca el tema.', { luz: [3] }],
            ['El Consejo Nacional Electoral es otra entidad: revisa, por ejemplo, las cuentas de las campañas.', { luz: [] }],
            ['Ninguna depende del gobierno de turno, para que nadie arregle las elecciones a su favor.', { luz: [] }],
          ], 'Para desmentir, busca la oración sobre la misma entidad que no pueda ser cierta junto con la apuesta.'),
          xpHaz('hoja', 'Alguien dice: «un adulto puede votar con el carné del gimnasio». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Muchas personas tienen carné de un gimnasio.'], ['Para votar, un adulto presenta su cédula de ciudadanía.'], ['Las mesas de votación abren temprano.']], pista: 'Busca la oración que dice qué documento se necesita.' },
            'Si se vota con la cédula, el carné del gimnasio no sirve.')],
      ],
      'Más difícil: cada nivel en su asunto': [
        ['Paso a paso: buscar por los comienzos',
          xpMira('hoja', 'Si solo ves el **comienzo** de cada párrafo, úsalo como un letrero para saber dónde buscar.', { paras: [['En un colegio hay varias personas a cargo…'], ['En cuanto a las clases, cada profesor…'], ['Cuando dos estudiantes pelean, un comité…'], ['Para escoger personero, cada salón…']] }, [
            ['El primer comienzo solo presenta el tema: habrá varias personas a cargo.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En cuanto a las clases» anuncia que allí se habla de enseñar.', { luz: [1], nota: { 1: 'clases' } }],
            ['¿Quién atiende una pelea? Se busca donde se nombra el comité.', { luz: [2], nota: { 2: 'peleas' } }],
            ['¿Cómo se vota por personero? En el que habla de escogerlo.', { luz: [3], nota: { 3: 'elección' } }],
            ['La pregunta puede decir «votar» y el comienzo «escoger»: es la misma idea.', { luz: [3] }],
          ], 'Une cada pregunta con el tema que anuncia el comienzo, aunque use otras palabras.'),
          xpHaz('hoja', 'Toca el comienzo donde buscarías **quién tapa los huecos de las calles**.', { modo: 'toca', meta: [1], paras: [['Sobre las escuelas, cada municipio…'], ['En materia de vías, las del barrio…'], ['Para votar, cada persona…']], pista: 'Huecos y calles: ¿qué comienzo habla de ese tema?' },
            'Las calles son vías.')],
        ['Paso a paso: deducir una consecuencia',
          xpMira('hoja', 'Deducir también es sacar **lo que se sigue** de una tarea: si alguien revisa algo, puede mirar un caso.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El Consejo Nacional Electoral vigila las cuentas de las campañas.'], ['Una candidata hizo campaña para una alcaldía.'], ['Esa entidad vigila las cuentas de campaña.'], ['Esa entidad puede revisar lo que gastó la candidata.'], ['La candidata ganó las elecciones.']] }, [
            ['Arriba, con T, está el texto. Abajo hay tres frases.', { luz: [0, 1] }],
            ['La a repite lo escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero si vigila las cuentas, puede revisar las de ella.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c cuenta un resultado que el texto nunca menciona.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir lleva a algo seguro. «Seguro ganó» es adivinar.', { luz: [3, 4] }],
          ], 'Se deduce lo que se sigue sin falta de lo escrito; lo que habría que adivinar, no está.'),
          xpHaz('hoja', 'Texto: «Las asambleas aprueban ordenanzas. La del Cauca aprobó hoy una norma». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['La norma aprobada hoy es una ordenanza.'], ['Las asambleas aprueban ordenanzas.'], ['Todos los diputados votaron a favor.']], pista: 'Una está escrita, otra junta las dos oraciones y otra no aparece.' },
            'La regla está escrita, el nombre de la norma se deduce y el resultado de la votación no aparece.')],
        ['Paso a paso: el que no está en el grupo',
          xpMira('hoja', 'En un **EXCEPTO**, una opción puede tener un verbo parecido y no ser del grupo. Mira.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Aprueban normas el Congreso, las asambleas y los concejos.'], ['La Registraduría expide documentos y organiza votaciones.'], ['El Congreso'], ['Una asamblea'], ['La Registraduría'], ['Un concejo']] }, [
            ['La pregunta: según el texto, todos estos aprueban normas, EXCEPTO uno.', { luz: [0] }],
            ['La a, la b y la d están en la primera oración.', { luz: [0, 2, 3, 5], nota: { 2: 'sí', 3: 'sí', 5: 'sí' } }],
            ['La Registraduría aparece, pero en otra oración y con otra tarea.', { luz: [1, 4] }],
            ['«Expide documentos» no es aprobar normas: es la intrusa.', { luz: [4], nota: { 4: 'intrusa' } }],
            ['Lleva cada opción a su oración y mira qué se dice de ella.', { luz: [0, 1] }],
          ], 'Cada opción se prueba en su oración: que se nombre no significa que cumpla.'),
          xpHaz('hoja', 'Texto: «Lo electoral: Registraduría y Consejo Nacional Electoral. Lo municipal: concejo». Toca lo que **no** es electoral.', { modo: 'toca', meta: [2], paras: [['La Registraduría'], ['El Consejo Nacional Electoral'], ['El concejo']], pista: 'Mira en qué grupo pone el texto cada una.' },
            'El concejo es del municipio.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = consejo', 'no son lo mismo', 'ff'], ['asamblea: acuerdos', 'aprueba ordenanzas', 'ff'], ['una sola gran corte', 'cada una, su tema', 'ff'], ['alcaldía: cédulas', 'las da la Registraduría', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: confundir concejo, con c, que es del municipio, con un Consejo nacional.', { k: 1, on: 1 }],
            ['Error dos: cruzar las normas. La asamblea hace ordenanzas; el concejo, acuerdos.', { k: 2, on: 2 }],
            ['Error tres: creer que una sola corte decide todo.', { k: 3, on: 3 }],
            ['Error cuatro: pedir la cédula en la alcaldía.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta el territorio, el tema y la tarea.', { on: 0, r: 'territorio, tema y tarea' }],
          ], 'Lee bien cada nombre y une cada institución con su territorio y su tarea.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal aprueba ordenanzas.'], ['La asamblea departamental gobierna un municipio.'], ['El Consejo de Estado expide cédulas.'], ['La norma sobre un parque de Girón se discute en su concejo.']], pista: 'Revisa la norma, el territorio y la tarea de cada una.' },
            'Un asunto de un municipio lo discute su concejo.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de qué nivel es?': ['genero-o-cita'],
      'Paso a paso: qué norma y por cuánto tiempo': ['ajusta-alcance'],
      'Paso a paso: elegir la corte': ['pinta-tipos'],
      'Paso a paso: las dos entidades electorales': ['comprueba-apuesta'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: deducir una consecuencia': ['dice-deduce'],
      'Paso a paso: el que no está en el grupo': ['sella-parrafo'],
    },
    cierre: 'Tres niveles con sus autoridades y normas, tres altas cortes, dos entidades electorales y cada afirmación probada en el texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: un país diverso
  xpDetalla('icf-sc-ciudadania-3', {
    antes: [
      ['Desde cero: pueblo, lengua y costumbre',
        xpMira('dibujo', 'Empecemos desde cero con cinco palabras que sirven para hablar de **lo distinta** que es la gente.', TA([['pueblo', 'gente con historia común'], ['lengua', 'idioma que se habla'], ['costumbre', 'lo que se suele hacer'], ['creencia', 'lo que se cree'], ['cultura', 'todo eso junto']], { al: 34 }), [
          ['Un pueblo es un grupo que comparte una historia y se siente parte de ella.', { k: 1, on: 1 }],
          ['Una lengua es un idioma, como el castellano en el que estás leyendo.', { k: 2, on: 2 }],
          ['Una costumbre es lo que un grupo suele hacer, como sus fiestas o sus comidas.', { k: 3, on: 3 }],
          ['Una creencia es lo que alguien tiene por cierto sobre el mundo o sobre lo sagrado.', { k: 4, on: 4 }],
          ['La cultura junta lengua, costumbres, creencias y saberes de un grupo.', { k: 5, on: 5 }],
          ['Dos personas del mismo país pueden tener culturas distintas.', { on: 0, r: 'un país, varias culturas' }],
        ], 'Lengua, costumbres y creencias forman la cultura de un pueblo.'),
        xpHaz('hoja', 'Pon al margen de qué se habla en cada oración.', { modo: 'margen', rotulos: ['una costumbre', 'una lengua', 'una creencia'], meta: [1, 0, 2], paras: [['Las abuelas conversan en un idioma propio.'], ['Cada diciembre la familia prepara natilla.'], ['Muchos tienen por sagrada esa montaña.']], pista: 'Pregunta si se habla de un idioma, de algo que se hace o de algo que se cree.' },
          'El idioma es una lengua, la natilla de diciembre una costumbre y lo sagrado una creencia.')],
    ],
    previo: {
      'Derechos de los grupos étnicos': [['Desde cero: tierra de uno y de todos',
        xpMira('dibujo', 'Antes de los derechos sobre la tierra, mira la diferencia entre lo **de una persona** y lo **de una comunidad**.', TA([['propiedad privada', 'de una persona'], ['propiedad colectiva', 'de toda la comunidad'], ['título', 'papel que lo prueba'], ['consultar', 'preguntar y escuchar']]), [
          ['Propiedad privada: una cosa tiene dueño propio, como un lote a nombre de alguien.', { k: 1, on: 1 }],
          ['Propiedad colectiva: la tierra es de todo el grupo junto, no de uno solo.', { k: 2, on: 2 }],
          ['Un título es el documento oficial que prueba de quién es una tierra.', { k: 3, on: 3 }],
          ['Consultar es preguntar la opinión y escuchar antes de decidir.', { k: 4, on: 4 }],
          ['Proteger la tierra común ayuda a que un pueblo conserve su forma de vivir.', { on: 0, r: 'tierra y forma de vivir' }],
        ], 'La propiedad colectiva es del grupo; el título la prueba y consultar es escuchar antes.'),
        xpHaz('hoja', 'Pon al margen de quién es cada tierra.', { modo: 'margen', rotulos: ['de una persona', 'de la comunidad'], meta: [1, 0], paras: [['Un bosque que poseen y cuidan juntas todas las familias.'], ['Un lote que don Jairo compró a su nombre.']], pista: 'Pregunta cuántos son los dueños.' },
          'El bosque es de todas las familias; el lote, de don Jairo.')]],
    },
    luego: {
      'Los grupos étnicos': [
        ['Paso a paso: conocer cada grupo',
          xpMira('dibujo', 'Un **grupo étnico** es un pueblo con historia y rasgos propios dentro del país. Conoce cada uno.', TA([['indígenas', 'pueblos originarios'], ['afrocolombianos', 'raíces africanas'], ['raizales', 'San Andrés y Providencia'], ['palenqueros', 'San Basilio, Bolívar'], ['Rrom', 'pueblo gitano']], { al: 34 }), [
            ['Los pueblos indígenas ya vivían aquí antes de la llegada de los europeos, como el arhuaco.', { k: 1, on: 1 }],
            ['Las comunidades negras descienden de africanos; muchas viven en el Pacífico y el Caribe.', { k: 2, on: 2 }],
            ['Los raizales son el pueblo nativo del archipiélago de San Andrés, Providencia y Santa Catalina.', { k: 3, on: 3 }],
            ['Los palenqueros descienden de africanos esclavizados que huyeron y fundaron pueblos libres.', { k: 4, on: 4 }],
            ['San Basilio de Palenque, en Bolívar, conserva esa historia y su propia lengua.', { on: 4, r: 'palenque: pueblo de los que huyeron' }],
            ['El pueblo Rrom, o gitano, tiene tradiciones propias y su lengua es el romaní.', { k: 5, on: 5, r: '' }],
          ], 'Indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: cada uno con su historia.'),
          xpHaz('hoja', 'Pon al margen qué grupo es cada uno.', { modo: 'margen', rotulos: ['palenquero', 'indígena', 'raizal'], meta: [2, 0, 1], paras: [['Una familia isleña con antiguas raíces en Providencia.'], ['Unos tamboreros cuyo pueblo fundaron africanos que escaparon.'], ['El pueblo ticuna, que habita la Amazonía desde antes de la Colonia.']], pista: 'Fíjate en el lugar y en la historia que cuenta cada oración.' },
            'La isla es raizal, la huida a la libertad es palenquera y los ticuna son indígenas.')],
        ['Paso a paso: partir las palabras grandes',
          xpMira('dibujo', 'Una palabra larga se entiende si la **partes en pedazos**. Hagámoslo con las dos de esta lección.', TA([['pluri', 'varios'], ['étnico', 'de pueblos'], ['multi', 'muchos'], ['cultural', 'de formas de vivir']]), [
            ['«Pluri» quiere decir varios, como en «plural».', { k: 1, on: 1 }],
            ['«Étnico» habla de pueblos con identidad propia.', { k: 2, on: 2 }],
            ['Juntas: pluriétnico es que en un mismo país conviven distintos pueblos.', { on: 0, r: 'pluri + étnico' }],
            ['«Multi» quiere decir muchos.', { k: 3, on: 3, r: '' }],
            ['«Cultural» habla de formas de vivir: idiomas, creencias y costumbres.', { k: 4, on: 4 }],
            ['Ninguna de las dos cuenta cuánta gente hay: hablan de lo distinta que es.', { on: 0, r: 'multi + cultural' }],
            ['Y un archipiélago es un grupo de islas cercanas, como el de San Andrés.', { r: 'archipiélago: grupo de islas' }],
          ], 'Pluri y multi hablan de varios o muchos; étnico, de pueblos; cultural, de formas de vivir.'),
          xpHaz('hoja', 'Con esos pedazos, pon al margen la palabra que describe cada cosa.', { modo: 'margen', rotulos: ['multicolor', 'plurilingüe'], meta: [1, 0], paras: [['Un salón donde se usan varios idiomas.'], ['Una mochila tejida con muchos tonos.']], pista: 'Busca en cada palabra el pedazo que dice cuántos y el que dice de qué cosa se habla.' },
            'Varios idiomas: plurilingüe. Muchos tonos: multicolor.')],
      ],
      'Las lenguas': [
        ['Paso a paso: más lenguas y su territorio',
          xpMira('dibujo', 'Cada lengua étnica se une a **un pueblo** y a **un lugar**, donde es oficial. Mira más ejemplos.', TA([['ikun', 'pueblo arhuaco'], ['namtrik', 'pueblo misak'], ['creole', 'pueblo raizal'], ['palenquera', 'San Basilio'], ['castellano', 'todo el país']], { al: 34 }), [
            ['El ikun lo habla el pueblo arhuaco, en la Sierra Nevada de Santa Marta.', { k: 1, on: 1 }],
            ['El namtrik lo habla el pueblo misak, en el Cauca.', { k: 2, on: 2 }],
            ['El creole del archipiélago tiene base en el inglés.', { k: 3, on: 3 }],
            ['La lengua palenquera toma palabras del castellano y guarda raíces africanas.', { k: 4, on: 4 }],
            ['El castellano es oficial en todo el país; en sus territorios lo acompañan las otras.', { k: 5, on: 5 }],
            ['Oficial quiere decir que el Estado la reconoce: sirve ante las autoridades y en la escuela.', { on: 0, r: 'oficial: la reconoce el Estado' }],
          ], 'Una lengua étnica es oficial en el territorio de su pueblo, junto con el castellano.'),
          xpHaz('fichas', 'Pon la lengua que escucharías en cada lugar.', ficha(['en la Sierra Nevada', 'en Providencia', 'en un palenque de Bolívar'], ['ikun', 'creole', 'palenquera'], ['creole', 'palenquera', 'portugués', 'ikun'], 'Piensa qué pueblo vive en cada lugar y qué lengua habla. Una ficha sobra.'),
            'Sierra Nevada: ikun; Providencia: creole; palenque: lengua palenquera.')],
      ],
      'Derechos de los grupos étnicos': [
        ['Paso a paso: tres derechos, tres pistas',
          xpMira('hoja', 'Cada derecho deja una **pista**: quién es el dueño de la tierra o en qué momento se pregunta.', { paras: [['El pueblo misak siembra en tierras que son de todos sus miembros.'], ['Familias negras del Atrato comparten un título sobre sus tierras.'], ['Antes de hacer un puerto, se escucha al pueblo raizal.']] }, [
            ['Pueblo indígena y tierra de toda la comunidad: es un resguardo.', { luz: [0], nota: { 0: 'resguardo' } }],
            ['Comunidad negra y un solo título para sus familias: título colectivo.', { luz: [1], nota: { 1: 'título colectivo' } }],
            ['«Antes de» un proyecto se escucha al grupo: consulta previa.', { luz: [2], nota: { 2: 'consulta previa' } }],
            ['«Previa» quiere decir que va antes: avisar cuando ya está hecho no sirve.', { luz: [2] }],
            ['Las dos clases de tierra tienen algo en común: son de la comunidad, no de una persona.', { luz: [0, 1] }],
          ], 'Resguardo: tierra indígena común. Título colectivo: tierra común de comunidades negras. Consulta: antes.'),
          xpHaz('hoja', 'Pon al margen el derecho de cada caso.', { modo: 'margen', rotulos: ['consulta previa', 'resguardo', 'título colectivo'], meta: [0, 2, 1], paras: [['Los wayuu piden que los oigan antes de instalar molinos de viento en su tierra.'], ['En el Pacífico, cuarenta familias negras figuran juntas como dueñas de un terreno.'], ['Las tierras de los nasa en el Cauca son de toda la comunidad, no de cada familia.']], pista: 'Busca el «antes», y luego mira de qué pueblo es cada tierra.' },
            'Escuchar antes es consulta; la tierra negra común es título colectivo; la emberá, resguardo.')],
        ['Paso a paso: desmentir sobre la consulta',
          xpMira('hoja', 'Para **desmentir**, busca la oración que habla de lo mismo y no puede ser cierta junto a la apuesta.', { letras: ['?', '1', '2', '3'], paras: [['«La consulta previa se hace cuando la obra ya terminó».'], ['La obra del puerto duraría varios años.'], ['Al grupo se le pregunta antes de decidir el proyecto.'], ['Muchas comunidades viven cerca del mar.']] }, [
            ['La apuesta pone la pregunta al final de la obra.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de cuánto duraría, no de cuándo se pregunta.', { luz: [1] }],
            ['La 2 dice que se pregunta antes de decidir: choca de frente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de dónde viven: no toca el momento de preguntar.', { luz: [3] }],
            ['La prueba trata del mismo asunto y dice algo que no cabe con la apuesta.', { luz: [0, 2] }],
          ], 'Contra una apuesta sobre el momento, busca la oración que dice cuándo ocurre de verdad.'),
          xpHaz('hoja', 'Alguien dice: «solo el castellano puede ser oficial». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['En el país se habla mucho castellano.'], ['En sus territorios, las lenguas étnicas también son oficiales.'], ['Muchos jóvenes estudian inglés.']], pista: 'Busca la oración que nombra otra lengua con carácter oficial.' },
            'Si otras lenguas son oficiales en sus territorios, el castellano no es el único.')],
        ['Paso a paso: pistas para saber el grupo',
          xpMira('dibujo', 'Para saber de qué grupo habla un dato, busca la **pista**: una lengua, un lugar o un derecho.', TA([['el namtrik', 'indígenas misak'], ['Santa Catalina', 'raizales'], ['río Atrato', 'comunidades negras'], ['título colectivo', 'comunidades negras'], ['justicia propia', 'pueblos indígenas']], { al: 34 }), [
            ['Pista de lengua: el namtrik señala a los misak, un pueblo indígena.', { k: 1, on: 1 }],
            ['Pista de lugar: Santa Catalina es una isla del archipiélago, tierra de los raizales.', { k: 2, on: 2 }],
            ['A orillas del Atrato, en el Chocó, hay muchas comunidades negras.', { k: 3, on: 3 }],
            ['Pista de derecho: el título colectivo de la tierra se asocia a comunidades negras.', { k: 4, on: 4 }],
            ['Las autoridades indígenas pueden juzgar en su territorio con sus normas, respetando la Constitución.', { k: 5, on: 5 }],
            ['Usa también lo ya visto: el nombre del pueblo, su lugar y su idioma.', { on: 0, r: 'lengua, lugar o derecho' }],
          ], 'Una lengua, un lugar o un derecho te dicen de qué grupo habla cada dato.'),
          xpHaz('hoja', 'Pon al margen de qué grupo habla cada pista.', { modo: 'margen', rotulos: ['palenqueros', 'pueblo Rrom', 'raizales'], meta: [2, 0, 1], paras: [['Rezan y cantan en creole.'], ['Enseñan a los niños la lengua nacida en su palenque.'], ['Familias que se reconocen como gitanas.']], pista: 'Una pista es el creole, otra una lengua de palenque y otra el nombre del pueblo.' },
            'El creole señala a los raizales, el palenque a los palenqueros y «gitanas» al pueblo Rrom.')],
      ],
      'Más difícil: igualdad sin discriminación': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea se sostiene con **razones**. Los adornos de la historia, aunque ciertos, van al patio.', PI('Nadie vale menos por su religión', [['todos somos', 'iguales'], ['la fe no quita', 'derechos'], ['se puede pedir', 'protección']], ['el templo es azul', 'cantan el domingo']), [
            ['El techo es la idea: nadie vale menos por su religión.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución dice que todos nacen libres e iguales.', { k: 1, r: 'una norma' }],
            ['Segunda: prohíbe discriminar por la religión, así que la fe no quita derechos.', { k: 2, r: 'una prohibición' }],
            ['Tercera: quien es discriminado puede pedir protección, por ejemplo con una tutela.', { k: 3, r: 'un camino para reclamar' }],
            ['El color del templo no dice nada sobre el trato que merecen las personas.', { p: 1, r: '' }],
            ['Tampoco el día en que cantan: es parte de la escena.', { p: 2 }],
          ], 'Sostienen las normas, derechos y protecciones; los detalles de la escena solo adornan.'),
          xpHaz('fichas', '«El colegio respeta las creencias». Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['no obliga a nadie a rezar', 'nadie pierde cupo por su fe'], ['tiene un patio grande', 'nadie pierde cupo por su fe', 'las paredes son verdes', 'no obliga a nadie a rezar'], 'Busca lo que tiene que ver con creer o no creer; el edificio no cuenta.'),
            'No obligar a rezar y no negar cupos sostienen; el patio y las paredes adornan.')],
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto sobre derechos, revisa: ¿está **escrito**, se **deduce** o habría que inventarlo?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La consulta previa se hace antes de un proyecto que afecte a un grupo étnico.'], ['Una mina cambiaría la vida en el territorio de un pueblo indígena.'], ['La consulta va antes del proyecto.'], ['Antes de abrir la mina hay que consultar a ese pueblo.'], ['La mina daría muchos empleos.']] }, [
            ['Arriba, con T, hay una regla y un caso. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a repite la regla con otras palabras: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b sale de aplicar la regla al caso de la mina: se deduce.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c puede discutirse en la vida real, pero el texto no habla de empleos.', { luz: [4], nota: { 4: 'no está' } }],
            ['Una frase con «todos» o «siempre» pide aún más cuidado: ¿el texto llega tan lejos?', { luz: [] }],
          ], 'Escrito: lo señalas. Deducido: unes regla y caso. Inventado: no tiene dónde apoyarse.'),
          xpHaz('hoja', 'Texto: «En ese resguardo las escuelas usan la lengua propia. Irene estudia en una de ellas». Marca cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['En la escuela de Irene se usa la lengua propia.'], ['Las escuelas de ese resguardo usan la lengua propia.'], ['Irene es la mejor alumna de su curso.']], pista: 'Una repite el texto, otra junta las dos oraciones y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, lo de Irene se deduce y sus notas no aparecen.')],
        ['Paso a paso: la intrusa que no está',
          xpMira('hoja', 'En un **EXCEPTO**, busca cada opción en el texto. La que **ningún renglón** respalda es la intrusa.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['La ley protege tierras colectivas, la consulta previa y las lenguas propias.'], ['Tierras colectivas'], ['Consulta previa'], ['Viajar gratis en avión'], ['Lenguas propias']] }, [
            ['La pregunta: según el texto, la ley protege todo esto, EXCEPTO:', { luz: [0] }],
            ['La a y la b están nombradas tal cual en el texto.', { luz: [0, 1, 2], nota: { 1: 'está', 2: 'está' } }],
            ['La d también aparece, al final de la oración.', { luz: [0, 4], nota: { 4: 'está' } }],
            ['La c no sale por ningún lado: el texto no habla de aviones.', { luz: [3], nota: { 3: 'intrusa' } }],
            ['No uses lo que supones: usa solo lo que el texto respalda.', { luz: [0] }],
          ], 'La intrusa es la opción que no encuentra ningún apoyo en el texto.'),
          xpHaz('hoja', 'Texto: «En la fiesta del puerto se canta, se baila y se pesca». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Cantar'], ['Bailar'], ['Esquiar'], ['Pescar']], pista: 'Compara cada opción con las palabras del texto.' },
            'El texto no habla de esquiar.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['diversidad: estorbo', 'es riqueza protegida', 'ff'], ['una sola oficial', 'hay lenguas en su zona', 'ff'], ['avisar después', 'consultar antes', 'ff'], ['tierra común: mía', 'es de la comunidad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: ver la diversidad como un estorbo. La Constitución la reconoce y la protege.', { k: 1, on: 1 }],
            ['Error dos: olvidar que las lenguas étnicas son oficiales en sus territorios.', { k: 2, on: 2 }],
            ['Error tres: creer que basta con avisar cuando la obra ya está hecha.', { k: 3, on: 3 }],
            ['Error cuatro: pensar que una persona puede vender sola la tierra de todos.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta de qué grupo se habla y qué derecho está en juego.', { on: 0, r: '¿qué grupo? ¿qué derecho?' }],
          ], 'La diversidad se protege: lenguas, tierras comunes, consulta antes y el mismo valor para todos.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [0], paras: [['Un indígena tiene los derechos de todo colombiano y otros de su pueblo.'], ['Basta contarle el proyecto a la comunidad cuando termine.'], ['Un solo habitante puede vender el resguardo.'], ['Hablar con otro acento permite pagar menos salario.']], pista: 'Descarta las que se equivocan sobre la consulta, la tierra o la igualdad.' },
            'Los derechos de los grupos étnicos se suman a los de todos.')],
      ],
    },
    practica: {
      'Paso a paso: partir las palabras grandes': ['ajusta-alcance'],
      'Paso a paso: tres derechos, tres pistas': ['pinta-tipos'],
      'Paso a paso: desmentir sobre la consulta': ['comprueba-apuesta'],
      'Paso a paso: pistas para saber el grupo': ['genero-o-cita'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa que no está': ['sella-parrafo'],
    },
    cierre: 'Un país de varios pueblos y lenguas, con tierras comunes, consulta previa e igualdad, y cada afirmación probada en el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-constitucion.js
// Lecciones muy detalladas del mundo «icf-sc-constitucion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en lo que ya enseña el mundo base (normas, Estado, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });

  // Las tres ramas en columnas: v.k cuántas partes se ven (1 legislativa, 2 y 3 ejecutiva, 4 judicial, 5 concejo, 6 colaboran).
  const ramas = (v, K) => {
    const col = (i, t, filas, c) => {
      const x = 8 + i * 110;
      return K.r(x, 24, 104, 28, c, 7) + K.t(x + 52, 43, t, 's') + filas.map(([f, desde], j) => K.f(Math.min(1, v.k - desde + 1), K.r(x, 58 + j * 26, 104, 22, 'fn', 6) + K.t(x + 52, 73 + j * 26, f, 's'))).join('');
    };
    return K.t(170, 15, 'tres ramas', 's ta') +
      K.f(Math.min(1, v.k), col(0, 'legislativa', [['Congreso', 1], ['Senado', 1], ['Cámara', 1]], 'fa')) +
      K.f(Math.min(1, v.k - 1), col(1, 'ejecutiva', [['presidente', 2], ['ministros', 2], ['gobernadores', 3], ['alcaldes', 3]], 'fg')) +
      K.f(Math.min(1, v.k - 3), col(2, 'judicial', [['jueces', 4], ['tribunales', 4], ['altas cortes', 4]], 'ff')) +
      K.f(Math.min(1, v.k - 4), K.r(40, 170, 260, 26, 'fo', 7) + K.t(170, 188, 'concejo: normas del municipio', 's')) +
      K.f(Math.min(1, v.k - 5), K.t(170, 216, 'separadas, pero colaboran', 's tg'));
  };
  // Balanza de una tesis: v.a datos que apoyan, v.d que debilitan, v.n que no pesan; v.g inclinación (positiva: gana «apoya»).
  const balanza = (v, K) => {
    const g = v.g, carta = (x, y, s, c) => K.r(x, y, 150, 24, c, 6) + K.t(x + 75, y + 16, s, 's');
    let h = K.t(170, 18, v.t1, 's ta') + K.t(170, 35, v.t2, 's ta') + K.p([[158, 164], [182, 164], [170, 64]], 'fn') + K.l(85, 62 + g, 255, 62 - g, 'lg gr') +
      K.l(85, 62 + g, 85, 78 + g, 'lm') + K.l(255, 62 - g, 255, 78 - g, 'lm') + K.l(10, 78 + g, 160, 78 + g, 'la') + K.l(180, 78 - g, 330, 78 - g, 'lf');
    v.si.forEach((s, i) => { h += K.f(Math.min(1, v.a - i), carta(10, 82 + g + i * 28, s, 'fa')); });
    v.no.forEach((s, i) => { h += K.f(Math.min(1, v.d - i), carta(180, 82 - g + i * 28, s, 'ff')); });
    return h + K.t(78, 178, 'apoya', 'ta') + K.t(262, 178, 'debilita', 'tf') + K.f(v.n, K.r(60, 188, 220, 26, 'fn', 7) + K.t(170, 206, v.nada, 's tm')) + K.t(170, 232, v.r || '', 's tg');
  };
  const BAL = o => ({ dib: balanza, v: { a: 0, d: 0, n: 0, g: 0, r: '', ...o }, alto: 240 });
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    const n = v.c.length, w = n > 2 ? 104 : 130, x0 = 170 - (n * w + (n - 1) * 6) / 2;
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = x0 + i * (w + 6); h += K.f(Math.min(1, v.k - i), K.r(x, 80, w, 58, 'fo', 4) + K.t(x + w / 2, 104, a, 's') + K.t(x + w / 2, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: Estado y ramas
  xpDetalla('icf-sc-constitucion-1', {
    antes: [
      ['Desde cero: poder, autoridad y dinero público',
        xpMira('dibujo', 'Empecemos desde cero. Esta lección habla del **poder** del Estado. Primero, cuatro palabras que vas a oír mucho.', TA([['poder', 'decidir por otros'], ['autoridad', 'decide por su cargo'], ['funcionario', 'trabaja para el Estado'], ['dinero público', 'es de todos']]), [
          ['Tener poder es poder decidir cosas que afectan a otras personas.', { k: 1, on: 1 }],
          ['Una autoridad decide porque ocupa un cargo reconocido, como una alcaldesa o un juez.', { k: 2, on: 2 }],
          ['Un funcionario es una persona que trabaja para el Estado y cumple tareas oficiales.', { k: 3, on: 3 }],
          ['El dinero público es la plata que se reúne para cosas de todos. No es de quien gobierna.', { k: 4, on: 4 }],
          ['Cuando alguien decide por muchos, conviene preguntar quién lo puede frenar.', { on: 0, r: '¿quién lo frena?' }],
        ], 'Quien decide por muchos necesita reglas, límites y alguien que mire lo que hace.'),
        xpHaz('fichas', 'Pon a cada caso la palabra que le corresponde.', ficha(['empleada de un juzgado', 'la caja del municipio', 'ordenar cerrar calles'], ['funcionaria', 'dinero público', 'poder'], ['poder', 'dinero público', 'contrato', 'funcionaria'], 'Pregunta si es una persona que trabaja, una plata o la capacidad de decidir.'),
          'La empleada es funcionaria, la caja guarda dinero público y ordenar es usar el poder.')],
      ['Desde cero: impuesto, presupuesto y contrato',
        xpMira('dibujo', 'Para seguir el camino de una obra necesitas las palabras de la **plata pública**. Vamos una por una.', TA([['impuesto', 'pago para todos'], ['presupuesto', 'plan del gasto'], ['proyecto', 'propuesta sin aprobar'], ['contrato', 'acuerdo que obliga'], ['obra pública', 'se hace para la gente']], { al: 34 }), [
          ['Un impuesto es un pago obligatorio que sirve para los gastos de todos.', { k: 1, on: 1 }],
          ['El presupuesto dice cuánto dinero habrá en el año y en qué se va a gastar.', { k: 2, on: 2 }],
          ['Un proyecto es una propuesta: todavía no vale hasta que quien decide la apruebe.', { k: 3, on: 3 }],
          ['Un contrato es un acuerdo escrito: una empresa hace un trabajo y le pagan por él.', { k: 4, on: 4 }],
          ['Una obra pública es una construcción para la gente, como un acueducto o una calle.', { k: 5, on: 5 }],
          ['Aprobar es decir oficialmente que sí. Sin ese sí, el proyecto se queda en papel.', { on: 0, r: 'aprobar = dar el sí oficial' }],
        ], 'Cada palabra nombra una pieza distinta del manejo del dinero público: no las mezcles.'),
        xpHaz('fichas', 'Pon el nombre que le toca a cada papel o pago.', ficha(['pago por tener casa', 'cuánto irá a salud', 'firman pintor y colegio'], ['un impuesto', 'el presupuesto', 'un contrato'], ['un contrato', 'una ley', 'un impuesto', 'el presupuesto'], 'Uno se paga por obligación, otro reparte la plata del año y otro lo firman dos partes.'),
          'Lo que se paga es impuesto, el reparto del gasto es presupuesto y lo firmado, contrato.')],
    ],
    luego: {
      'Estado social de derecho': [['Paso a paso: las otras palabras del artículo 1',
        xpMira('dibujo', 'El artículo 1 dice más: Colombia es una **República** y tiene otras características. Vamos palabra por palabra.', TA([['República', 'gobernantes sin rey'], ['descentralizada', 'lo local decide'], ['participativa', 'la gente interviene'], ['pluralista', 'caben ideas distintas'], ['dignidad humana', 'nadie es una cosa']], { al: 34 }), [
          ['República: no hay rey; quienes gobiernan ocupan su cargo por un tiempo.', { k: 1, on: 1 }],
          ['Descentralizada: no todo se decide en la capital; departamentos y municipios deciden lo suyo.', { k: 2, on: 2 }],
          ['Democrática y participativa: la gente elige a quien gobierna y puede intervenir en decisiones.', { k: 3, on: 3 }],
          ['Pluralista: caben personas con ideas, creencias y formas de vivir distintas.', { k: 4, on: 4 }],
          ['Respeta la dignidad humana: cada persona vale por sí misma y merece buen trato.', { k: 5, on: 5 }],
          ['Y pone por delante el interés general: lo que conviene a todos pesa más que un capricho.', { on: 0, r: 'primero, el interés general' }],
        ], 'Además de social y de derecho: República descentralizada, participativa y pluralista.'),
        xpHaz('hoja', 'Pon al margen qué palabra del artículo 1 se ve en cada caso.', { modo: 'margen', rotulos: ['pluralista', 'descentralizada', 'participativa'], meta: [2, 0, 1], paras: [['Los vecinos votan en qué gastar una parte del dinero.'], ['En la misma plaza se reúnen iglesias distintas sin prohibirse.'], ['Un municipio fija el horario de su plaza de mercado.']], pista: 'Pregunta si la gente interviene, si caben creencias distintas o si decide lo local.' },
          'Votar el gasto es participar, las iglesias son pluralismo y el horario local, descentralización.')]],
      'Tres ramas': [['Paso a paso: quién es quién en cada rama',
        xpMira('dibujo', 'Cada rama tiene **sus propias personas**. Pongamos nombres en cada una, sin afán.', { dib: ramas, v: { k: 0 }, alto: 224 }, [
          ['La rama legislativa es el Congreso, con dos grupos elegidos por voto: Senado y Cámara.', { k: 1 }],
          ['En la ejecutiva están el presidente y sus ministros, que le ayudan a gobernar cada tema.', { k: 2 }],
          ['También son de la ejecutiva los gobernadores de departamento y los alcaldes de municipio.', { k: 3 }],
          ['En la judicial están los jueces, los tribunales de varios jueces y las altas cortes.', { k: 4 }],
          ['El concejo aprueba normas de un municipio, pero no es el Congreso: es otra corporación.', { k: 5 }],
          ['Las ramas tienen tareas separadas, pero deben colaborar para cumplir los fines del Estado.', { k: 6 }],
        ], 'Cada rama tiene sus integrantes y su tarea: están separadas, pero colaboran.'),
        xpHaz('fichas', 'Pon quién cumple cada papel.', ficha(['parte del Congreso', 'dirige la salud del país', 'resuelve en un juzgado'], ['la Cámara', 'un ministro', 'un juez'], ['un juez', 'la Cámara', 'un concejal', 'un ministro'], 'Recuerda las columnas: una es de leyes, otra de gobierno y otra de pleitos.'),
          'La Cámara es del Congreso, el ministro ayuda a gobernar y el juez resuelve pleitos.')],
      ['Paso a paso: la rama se reconoce por el verbo',
        xpMira('hoja', 'Para saber la rama, mira **qué se está haciendo**: el verbo. Practiquemos con casos nuevos.', { paras: [['La Cámara aprueba una ley de turismo.'], ['Un alcalde organiza la recolección de basuras.'], ['Un juez decide a quién le toca una herencia.'], ['Una ministra pone en marcha un plan de vacunas.']] }, [
          ['«Aprueba una ley»: crea una regla para todos. Eso es legislar.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['«Organiza las basuras»: pone a funcionar un servicio. Eso es gobernar.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['«Decide a quién le toca»: hay un pleito y alguien lo resuelve según la ley. Es juzgar.', { luz: [2], nota: { 2: 'judicial' } }],
          ['«Pone en marcha un plan»: hace que algo se cumpla. También es gobernar.', { luz: [3], nota: { 3: 'ejecutiva' } }],
          ['Tres preguntas: ¿crea la regla, la pone en marcha o resuelve un pleito?', { luz: [0, 1, 2] }],
        ], 'Crear la ley es legislativa; ponerla en marcha, ejecutiva; resolver un pleito con la ley, judicial.'),
        xpHaz('hoja', 'Pon al margen la rama que actúa en cada oración.', { modo: 'margen', rotulos: ['judicial', 'ejecutiva', 'legislativa'], meta: [2, 0, 1], paras: [['El Congreso cambia las reglas sobre arriendos.'], ['Un tribunal resuelve un pleito entre dos vecinos.'], ['Una alcaldesa pone a funcionar comedores escolares.']], pista: 'Fíjate en el verbo: cambia reglas, resuelve un pleito o pone a funcionar.' },
          'Cambiar reglas es legislar, resolver el pleito es juzgar y abrir comedores es gobernar.')]],
      'Los que vigilan': [['Paso a paso: ¿hace el trabajo o lo vigila?',
        xpMira('dibujo', 'Hay entidades que **hacen** y otras que **vigilan**. Una sola pregunta las separa.', TA([['gobernación', 'rama: gobierna'], ['juzgado', 'rama: juzga'], ['personería', 'control: acompaña'], ['Defensoría', 'control: derechos']]), [
          ['La pregunta es esta: ¿hace el trabajo del Estado o revisa a quienes lo hacen?', { r: '¿hace o vigila?' }],
          ['Una gobernación dirige un departamento: hace el trabajo. Es parte de una rama.', { k: 1, on: 1, r: '' }],
          ['Un juzgado es la oficina de un juez: resuelve pleitos. También es parte de una rama.', { k: 2, on: 2 }],
          ['La personería, en cada municipio, ayuda a la gente y mira que se respeten sus derechos.', { k: 3, on: 3 }],
          ['La Defensoría del Pueblo defiende los derechos en todo el país: es órgano de control.', { k: 4, on: 4 }],
          ['Las cortes juzgan: aunque revisen normas, son parte de la rama judicial.', { on: 0, r: 'quien juzga está en una rama' }],
        ], 'Gobernar, legislar y juzgar son tareas de las ramas; vigilar y pedir cuentas, de los órganos de control.'),
        xpHaz('hoja', 'Toca las **dos** tareas que son de **control**.', { modo: 'toca', meta: [1, 3], paras: [['Repartir los mercados de un programa.'], ['Averiguar si un funcionario maltrató a un usuario.'], ['Dictar la decisión en un pleito de familia.'], ['Revisar en qué se gastó la plata de un comedor.']], pista: 'Controlar es mirar lo que otro hizo y pedirle cuentas.' },
          'Averiguar la conducta y revisar el gasto es vigilar; repartir y decidir pleitos es hacer.')],
      ['Paso a paso: buscar por los comienzos',
        xpMira('hoja', 'A veces solo ves el **comienzo** de cada párrafo. Igual puedes saber dónde buscar cada respuesta.', { paras: [['La biblioteca del pueblo abrió en una casa vieja…'], ['Para prestar un libro se pide un carné…'], ['Cuando un libro se pierde, quien lo tenía…'], ['Los sábados, además, hay talleres de lectura…']] }, [
          ['Cada comienzo anuncia un tema, como el letrero de una caja guardada.', { luz: [] }],
          ['¿Dónde busco qué pasa si pierdo un libro? En el que habla de un libro perdido.', { luz: [2], nota: { 2: 'si se pierde' } }],
          ['¿Y qué necesito para llevarme uno? En el que habla de prestar.', { luz: [1], nota: { 1: 'prestar' } }],
          ['La pregunta puede usar otras palabras: «llevarme uno» quiere decir «prestar».', { luz: [1] }],
          ['No hace falta saber la respuesta: solo en cuál párrafo va a estar.', { luz: [] }],
          ['«Además» avisa que el párrafo suma algo nuevo a lo que ya se contó.', { luz: [3] }],
        ], 'El comienzo dice el tema del párrafo: une cada pregunta con la idea, no solo con una palabra copiada.'),
        xpHaz('hoja', 'Toca el comienzo donde buscarías **cuánto cuesta tener un puesto**.', { modo: 'toca', meta: [1], paras: [['La plaza de mercado se construyó hace muchos años…'], ['Cada mes, los comerciantes pagan por su local…'], ['Para mantenerla limpia, cada mañana…'], ['En diciembre los pasillos se llenan…']], pista: 'La pregunta habla de plata: ¿qué comienzo habla de pagar?' },
          'El párrafo que habla de pagar por el local es el que responde cuánto cuesta.')]],
      'Más difícil: ramas y control en un mismo caso': [
        ['Paso a paso: el camino de una decisión',
          xpMira('dibujo', 'Muchas decisiones del Estado van **en cadena**: cada paso necesita el anterior. Mira el camino de una ley.', TA([['1. el Congreso la aprueba'], ['2. el presidente la firma'], ['3. un ciudadano la demanda'], ['4. la Corte Constitucional decide']], { fl: 1 }), [
            ['Primero, el Congreso discute el proyecto de ley y lo aprueba.', { k: 1, on: 1 }],
            ['Después, el presidente la sanciona: la firma, y la ley se publica para que se conozca.', { k: 2, on: 2 }],
            ['Luego, alguien que la cree contraria a la Constitución puede demandarla.', { k: 3, on: 3 }],
            ['Para una ley, esa demanda la estudia y la decide la Corte Constitucional.', { k: 4, on: 4 }],
            ['Palabras como «primero», «antes» y «solo entonces» muestran el orden.', { on: 0, r: 'palabras que dan el orden' }],
            ['Pregunta siempre: ¿qué tuvo que pasar antes para que esto fuera posible?', { r: '¿qué tuvo que pasar antes?' }],
          ], 'Ordena preguntando qué necesita cada paso para poder ocurrir.'),
          xpHaz('fichas', 'Un **pleito** (desacuerdo) llega a un juez, cuya decisión se llama **sentencia**. Ordena.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['llega la demanda', 'oye a las partes', 'dicta sentencia', 'se cumple'], ['dicta sentencia', 'se cumple', 'llega la demanda', 'oye a las partes'], 'El juez no puede decidir sobre algo que no ha llegado ni sin haber escuchado.'),
            'Primero llega el pedido, luego se escucha, después se decide y al final se cumple.')],
        ['Paso a paso: escrito, deducido o inventado',
          xpMira('hoja', 'Con un caso del Estado, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'T', 'a', 'b', 'c'], paras: [['La personería atiende quejas solo los lunes y los jueves.'], ['Rosa únicamente puede ir un jueves.'], ['El personero pidió a un funcionario explicar una demora.'], ['Esa oficina recibe quejas dos días por semana.'], ['Si Rosa va a poner su queja, será un jueves.'], ['El funcionario es nuevo en el cargo.']] }, [
            ['Las oraciones con T son el texto. Abajo hay tres frases para revisar.', { luz: [0, 1, 2] }],
            ['La a dice con otras palabras la primera oración: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
            ['La b no está escrita, pero sale de juntar los días de atención con los de Rosa.', { luz: [0, 1, 4], nota: { 4: 'se deduce' } }],
            ['La c puede ser cierta o falsa: nada en el texto lo cuenta. No está.', { luz: [5], nota: { 5: 'no está' } }],
            ['Ojo: pedir explicaciones es preguntar. Con eso solo no se sabe si alguien obró mal.', { luz: [2] }],
            ['«Solo» y «únicamente» cierran posibilidades: con ellas se puede deducir.', { luz: [0, 1] }],
          ], 'Dice: está escrito. Se deduce: se sigue de lo escrito. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El inspector no puede multar sin oír antes al dueño de la tienda». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 1, 0], paras: [['El dueño de la tienda dijo mentiras.'], ['Si lo multó sin oírlo, el inspector se saltó una regla.'], ['Antes de multar, el inspector tiene que oír al dueño.']], pista: 'Una repite el texto, otra aplica la regla a un caso y otra cuenta algo que nadie dijo.' },
            'La última repite la regla, la del medio la aplica y las mentiras no aparecen.')],
        ['Paso a paso: una tesis en la balanza',
          xpMira('dibujo', 'Una **tesis** es una idea que alguien defiende. Cada dato puede **apoyarla**, **debilitarla** o no pesar.', BAL({ t1: 'Tesis: el mercado campesino ocupa', t2: 'la plaza, pero abarata la comida', si: ['no se puede jugar'], no: ['la comida subió', 'la plaza sigue libre'], nada: 'la plaza es redonda' }), [
            ['Esta tesis tiene dos partes: ocupa la plaza y abarata la comida.', { r: 'dos partes' }],
            ['Los sábados no se puede jugar allí: eso apoya que el mercado ocupa la plaza.', { a: 1, g: 8, r: 'apoya: ocupa la plaza' }],
            ['Si la comida subió desde que hay mercado, choca con «abarata»: la debilita.', { d: 1, g: 0, r: 'choca con «abarata»' }],
            ['Si la plaza sigue libre los sábados, choca con «ocupa»: también la debilita.', { d: 2, g: -8, r: 'choca con «ocupa»' }],
            ['La plaza es redonda: aunque sea cierto, no cambia nada. No pesa.', { n: 1, r: 'no toca la idea' }],
            ['Pregunta: si este dato es cierto, ¿creo más, creo menos o me da igual?', { r: '¿creo más, menos o igual?' }],
          ], 'Apoya lo que hace creíble alguna parte; debilita lo que choca con ella; lo ajeno no pesa.'),
          xpHaz('hoja', '**Tesis:** reunir al barrio toma tiempo, pero calma las peleas. Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El salón comunal está pintado de amarillo.'], ['Después de reunirse, hubo menos quejas entre vecinos.'], ['Se reunieron muchas veces y las peleas aumentaron.']], pista: 'Imagina que cada dato es cierto: ¿crees más en la tesis, menos o te da igual?' },
            'Menos quejas apoya, más peleas debilita y el color del salón no pesa.')],
        ['Paso a paso: la opción que cambia de actor',
          xpMira('hoja', 'En un **EXCEPTO**, la intrusa a veces usa palabras del texto pero cambia **quién** hizo la acción.', { letras: ['T', 'T', 'T', 'a', 'b', 'c', 'd'], paras: [['La personería recibió las quejas de las familias.'], ['La alcaldesa mandó reparar el acueducto.'], ['Un juez ordenó entregar agua mientras tanto.'], ['Las quejas llegaron a la personería.'], ['La alcaldesa dio la orden de reparar.'], ['Un juez decidió algo sobre el agua.'], ['La personería ordenó entregar agua.']] }, [
            ['La pregunta sería: según el texto, todo esto pasó, EXCEPTO una cosa.', { luz: [0, 1, 2] }],
            ['La a se prueba con la primera oración.', { luz: [0, 3], nota: { 3: 'está' } }],
            ['La b se prueba con la segunda, y la c, con la tercera.', { luz: [1, 2, 4, 5], nota: { 4: 'está', 5: 'está' } }],
            ['La d suena bien: habla de la personería y de entregar agua.', { luz: [6] }],
            ['Pero quien ordenó entregar agua fue un juez: cambió el actor. Es la intrusa.', { luz: [2, 6], nota: { 6: 'intrusa' } }],
            ['Revisa siempre dos cosas: qué se hizo y quién lo hizo.', { luz: [] }],
          ], 'Una opción puede usar palabras del texto y ser falsa: comprueba quién hace cada acción.'),
          xpHaz('hoja', 'Texto: «El Senado aprobó la ley y la alcaldía la aplicó». Todo es cierto, **excepto** una frase. Tócala.', { modo: 'toca', meta: [2], paras: [['El Senado le dio el sí a una norma.'], ['La alcaldía puso en marcha la ley.'], ['La alcaldía fue la que aprobó la ley.'], ['Hubo una ley.']], pista: 'Para cada frase, pregunta quién hizo esa acción según el texto.' },
            'La alcaldía aplicó la ley; quien la aprobó fue el Senado.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = Congreso', 'son corporaciones distintas', 'ff'], ['Contraloría condena', 'condena un juez', 'ff'], ['ramas sin trato', 'colaboran entre sí', 'ff'], ['social = fiesta', 'vida digna para todos', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que el concejo del municipio es el Congreso.', { k: 1, on: 1 }],
            ['Error dos: creer que la Contraloría mete presos. Ella cuida la plata; los delitos los juzga un juez.', { k: 2, on: 2 }],
            ['Error tres: pensar que separar el poder es que las ramas no se hablen.', { k: 3, on: 3 }],
            ['Error cuatro: leer «social» como reunión o fiesta. Habla de garantizar una vida digna.', { k: 4, on: 4 }],
            ['Y recuerda: abrir una investigación no es lo mismo que condenar.', { on: 0, r: 'investigar no es condenar' }],
          ], 'Cada autoridad tiene su tarea: no mezcles al concejo con el Congreso ni a quien vigila con quien condena.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal es una parte del Senado.'], ['La Contraloría manda a la cárcel a quien roba.'], ['Las tres ramas tienen prohibido colaborar.'], ['En un pueblo sin agua, un Estado social tiene una tarea pendiente.']], pista: 'Descarta las que mezclan cargos o exageran lo que significa separar.' },
            'La última es la correcta: «social» obliga a atender necesidades básicas.')],
      ],
    },
    practica: {
      'Paso a paso: la rama se reconoce por el verbo': ['pinta-tipos'],
      'Paso a paso: ¿hace el trabajo o lo vigila?': ['genero-o-cita'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: el camino de una decisión': ['pasos-del-proceso'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
      'Paso a paso: una tesis en la balanza': ['balanza-tesis'],
      'Paso a paso: la opción que cambia de actor': ['sella-parrafo'],
    },
    cierre: 'Poder con límites, Estado social de derecho, tres ramas, órganos de control y cómo comprobar cada cosa en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: mecanismos
  xpDetalla('icf-sc-constitucion-2', {
    antes: [
      ['Desde cero: reclamar ante alguien',
        xpMira('dibujo', 'Empecemos desde cero. Antes de las herramientas, entiende **a quién** se le puede reclamar y quién decide.', TA([['reclamar', 'pedir lo que te deben'], ['autoridad', 'tiene cargo del Estado'], ['particular', 'no es autoridad'], ['juez', 'decide según la ley'], ['fallo', 'decisión del juez']], { al: 34 }), [
          ['Reclamar es pedir, con razones, algo que te deben o que te están quitando.', { k: 1, on: 1 }],
          ['A veces se reclama a una autoridad: una oficina o una persona con un cargo del Estado.', { k: 2, on: 2 }],
          ['Un particular es quien no es autoridad: una empresa, un vecino o un colegio privado.', { k: 3, on: 3 }],
          ['Un juez escucha el caso y decide según la ley.', { k: 4, on: 4 }],
          ['Su decisión se llama fallo, y cumplirlo es obligatorio.', { k: 5, on: 5 }],
        ], 'Se reclama a autoridades o a particulares; si hace falta, un juez decide con un fallo.'),
        xpHaz('hoja', 'Toca los **dos** que son particulares.', { modo: 'toca', meta: [0, 2], paras: [['Una tienda de celulares'], ['Una secretaría de gobierno'], ['El dueño de un edificio de apartamentos'], ['Una gobernación']], pista: 'Descarta las oficinas que son parte del Estado.' },
          'La tienda y el dueño del edificio no son autoridades.')],
      ['Desde cero: lo básico de cada persona',
        xpMira('dibujo', 'Hay derechos tan básicos que se llaman **fundamentales**: son de cada persona. Mira algunos.', TA([['vida', 'seguir viviendo'], ['igualdad', 'sin discriminación'], ['libertad', 'moverte y opinar'], ['salud', 'recibir atención'], ['educación', 'sobre todo de niños']], { al: 34 }), [
          ['La vida es el primero: sin ella no se puede disfrutar ningún otro.', { k: 1, on: 1 }],
          ['La igualdad: nadie puede ser tratado peor por quién es.', { k: 2, on: 2 }],
          ['La libertad: moverte, pensar y decir lo que opinas.', { k: 3, on: 3 }],
          ['La salud y la educación, en especial la de niñas y niños, también se protegen así.', { k: 5, on: 0 }],
          ['Un derecho se vulnera cuando ya se está dañando.', { r: 'vulnerar: ya hay daño' }],
          ['Se amenaza cuando está en peligro de dañarse. En ambos casos se puede reclamar.', { r: 'amenazar: viene el daño' }],
        ], 'Fundamentales: vida, igualdad, libertad, salud y educación. Vulnerar es dañar; amenazar, poner en peligro.'),
        xpHaz('hoja', 'Pon al margen si el derecho ya está vulnerado o solo amenazado.', { modo: 'margen', rotulos: ['ya vulnerado', 'amenazado'], meta: [1, 0], paras: [['Un joven recibe mensajes que anuncian que lo van a golpear.'], ['A una niña ya la sacaron del colegio sin razón.']], pista: 'Pregunta si el daño ya ocurrió o todavía puede ocurrir.' },
          'Los mensajes anuncian un daño; la salida del colegio ya es un daño.')],
    ],
    luego: {
      'Las herramientas': [
        ['Paso a paso: ¿de una persona o de todos?',
          xpMira('hoja', 'Entre **tutela** y **acción popular** decide una pregunta: ¿de quién es el derecho que se afecta?', { paras: [['A Nora le publican sus fotos privadas sin permiso.'], ['Se está malgastando la plata de toda la alcaldía.'], ['A un joven lo echan del trabajo por su religión.'], ['Un teatro público no tiene salidas de emergencia.']] }, [
            ['Publicar sus fotos daña la intimidad de Nora, un derecho fundamental: tutela.', { luz: [0], nota: { 0: 'tutela' } }],
            ['La plata de la alcaldía es de todos: cuidarla es colectivo. Camino: acción popular.', { luz: [1], nota: { 1: 'popular' } }],
            ['Echar a alguien por su religión daña la igualdad de esa persona: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Las salidas protegen a cualquiera que entre: seguridad de todos. Acción popular.', { luz: [3], nota: { 3: 'popular' } }],
            ['Que sean varios no basta: tres alumnos golpeados tienen cada uno su propio derecho.', { luz: [] }],
            ['Pregunta: ¿el daño cae sobre alguien con nombre o sobre un bien que todos comparten?', { luz: [] }],
          ], 'Derecho fundamental de alguien: tutela. Bien que comparten todos: acción popular.'),
          xpHaz('hoja', 'Toca los **dos** casos que afectan un derecho **fundamental** de alguien.', { modo: 'toca', meta: [1, 3], paras: [['Un puente público sin barandas pone en riesgo a cualquiera.'], ['A Leo le leen sus cartas privadas sin permiso.'], ['El humo de una ladrillera ensucia el aire de todo el pueblo.'], ['A dos hermanas las encierran contra su voluntad.']], pista: 'Busca los casos donde el daño cae sobre personas concretas y no sobre un bien de todos.' },
            'Leo y las hermanas sufren un daño propio; el puente y el aire son asunto de todos.')],
        ['Paso a paso: la petición por dentro',
          xpMira('dibujo', 'El **derecho de petición** es la herramienta más usada. Veamos sus piezas, una por una.', TA([['quién', 'cualquier persona'], ['cómo', 'escrita o de palabra'], ['tono', 'con respeto'], ['respuesta', 'de fondo'], ['plazo general', '15 días hábiles']], { al: 34 }), [
            ['Cualquier persona puede presentar una petición, y no necesita abogado.', { k: 1, on: 1 }],
            ['Se puede hacer por escrito o de palabra.', { k: 2, on: 2 }],
            ['Tiene que ser respetuosa: se pide sin insultar a nadie.', { k: 3, on: 3 }],
            ['La respuesta debe ser de fondo: contestar justo lo que se preguntó.', { k: 4, on: 4 }],
            ['Por regla general hay quince días hábiles: no cuentan fines de semana ni festivos.', { k: 5, on: 5 }],
            ['De fondo no significa decir que sí: pueden negar, pero explicando por qué.', { on: 4, r: 'pueden negar, con razones' }],
          ], 'Petición: respetuosa, escrita o de palabra, con respuesta de fondo y dentro del plazo.'),
          xpHaz('hoja', 'Pon al margen si cada respuesta contesta de fondo.', { modo: 'margen', rotulos: ['sí es de fondo', 'no es de fondo'], meta: [1, 0], paras: [['Preguntan cuándo arreglan un techo y responden: «Gracias por escribirnos».'], ['Piden un cupo y responden: «No es posible: todos los grupos están llenos».']], pista: 'Pregunta si, después de leer, la persona ya sabe lo que preguntó.' },
            'El agradecimiento no contesta; la negativa explicada sí resuelve lo pedido.')],
        ['Paso a paso: las otras tres herramientas',
          xpMira('dibujo', 'Quedan tres herramientas que van ante un **juez**. Mira para qué sirve cada una.', TA([['acción popular', 'bienes de todos'], ['de cumplimiento', 'norma ignorada'], ['habeas corpus', 'libertad personal'], ['plazo del habeas', '36 horas']]), [
            ['La acción popular defiende lo de todos: ambiente, espacio público, salud de todos y plata pública.', { k: 1, on: 1 }],
            ['La de cumplimiento sirve cuando una ley o una decisión oficial existe y no se obedece.', { k: 2, on: 2 }],
            ['El habeas corpus protege a quien está privado de su libertad de manera ilegal.', { k: 3, on: 3 }],
            ['Es muy urgente: un juez debe resolverlo en treinta y seis horas como máximo.', { k: 4, on: 4 }],
            ['Otra persona puede pedirlo en nombre de quien está encerrado.', { on: 3, r: 'lo puede pedir un familiar' }],
          ], 'Popular: lo de todos. Cumplimiento: norma ignorada. Habeas corpus: libertad, en 36 horas.'),
          xpHaz('hoja', 'Toca el caso que pide una **acción de cumplimiento**.', { modo: 'toca', meta: [1], paras: [['Un señor quiere saber a qué hora atiende la alcaldía.'], ['Una ordenanza, norma del departamento, manda atender primero a los mayores y no la obedecen.'], ['Un joven sigue encerrado sin ninguna razón legal.']], pista: 'Busca el caso donde ya hay una norma y alguien no la obedece.' },
            'La ordenanza existe y la ignoran: se exige que se cumpla.')],
        ['Paso a paso: atar cada caso a su herramienta',
          xpMira('hoja', 'Ahora todo junto. En cada caso, pregunta **qué está pasando de verdad** antes de escoger.', { paras: [['Una vecina quiere que le den una constancia en la alcaldía.'], ['Una resolución manda abrir los sábados y la oficina no lo hace.'], ['A un estudiante le prohíben publicar su opinión.'], ['Un preso cumplió su pena y no lo dejan salir.']] }, [
            ['Solo necesita que le entreguen un papel: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
            ['Ya hay una resolución, que es una decisión escrita, y la ignoran: cumplimiento.', { luz: [1], nota: { 1: 'cumplimiento' } }],
            ['Le quitan la libertad de expresarse, un derecho fundamental suyo: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Está encerrado sin razón legal: habeas corpus.', { luz: [3], nota: { 3: 'habeas corpus' } }],
            ['Cuatro pistas: pedir algo, una norma ignorada, un derecho fundamental o estar encerrado.', { luz: [] }],
          ], 'Pedir: petición. Norma ignorada: cumplimiento. Derecho fundamental: tutela. Encierro ilegal: habeas corpus.'),
          xpHaz('hoja', 'Pon al margen la herramienta de cada caso.', { modo: 'margen', rotulos: ['petición', 'tutela', 'cumplimiento'], meta: [2, 0, 1], paras: [['Un acuerdo, norma que aprueba el concejo, fija horas sin ruido y nadie lo hace cumplir.'], ['Un egresado pide a la universidad pública copia de sus notas.'], ['A una trabajadora la maltratan por venir de otra región.']], pista: 'Identifica primero el que ya tiene una norma; luego, el que solo pide algo.' },
            'Norma ignorada: cumplimiento; una copia: petición; igualdad atacada: tutela.')],
      ],
      'La tutela y su condición': [
        ['Paso a paso: la tutela de principio a fin',
          xpMira('dibujo', 'Sigamos una **tutela** desde que se presenta hasta que se revisa. Un paso a la vez.', TA([['1. se presenta ante un juez'], ['2. el juez decide: máximo 10 días'], ['3. quien no acepta, impugna'], ['4. la Corte puede revisarla']], { fl: 1 }), [
            ['La presenta la persona afectada, o alguien en su nombre, ante un juez.', { k: 1, on: 1 }],
            ['No hace falta abogado ni palabras difíciles: basta contar lo que pasa.', { on: 1, r: 'sin abogado' }],
            ['El juez tiene máximo diez días para decidir. Ese plazo es el de la tutela.', { k: 2, on: 2, r: '' }],
            ['Impugnar es pedir que un juez superior revise el fallo.', { k: 3, on: 3 }],
            ['La Corte Constitucional puede escoger algunos fallos de tutela para revisarlos.', { k: 4, on: 4 }],
            ['La orden del juez se cumple de inmediato, aunque alguien la impugne.', { on: 2, r: 'se cumple de una vez' }],
            ['No confundas plazos: la petición, la tutela y las órdenes tienen tiempos distintos.', { on: 0, r: 'cada cosa, su plazo' }],
          ], 'Ante un juez y sin abogado; se decide en diez días como máximo y la orden se cumple de una vez.'),
          xpHaz('hoja', 'Pon al margen en qué momento de la tutela ocurre cada cosa.', { modo: 'margen', rotulos: ['antes del fallo', 'es el fallo', 'después del fallo'], meta: [2, 0, 1], paras: [['La entidad pide a otro juez que estudie lo decidido.'], ['Una madre cuenta al juez lo que le pasa a su hijo.'], ['El juez ordena proteger el derecho del niño.']], pista: 'Primero se cuenta el problema, luego se ordena algo y solo entonces se puede discutir.' },
            'Contar el caso va antes, la orden es el fallo y pedir revisión viene después.')],
        ['Paso a paso: palabras que ponen límites',
          xpMira('hoja', 'Algunas palabras **ponen un límite**. Sirven para desmentir a quien dice que algo vale «siempre».', { letras: ['?', '1', '2', '3'], paras: [['«Se puede pedir copia de cualquier documento».'], ['Toda persona puede pedir copias de documentos públicos.'], ['Pero la ley mantiene en reserva algunos de ellos.'], ['La respuesta llega dentro de un plazo.']] }, [
            ['Alguien apuesta esto. «Cualquier» no deja ninguna excepción.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La oración 1 parece darle la razón: habla de pedir documentos.', { luz: [1] }],
            ['La 2 empieza con «Pero»: la ley guarda en secreto algunos de ellos.', { luz: [2] }],
            ['Si algunos documentos son secretos, no se pueden pedir todos. La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla del plazo, no de cuáles documentos: no sirve.', { luz: [3] }],
            ['«Solo», «salvo», «excepto» y «sin embargo» también ponen límites.', { luz: [] }],
          ], 'Contra un «siempre» o un «cualquiera», busca la oración que pone el límite.'),
          xpHaz('hoja', 'Alguien dice: «el parque abre a toda hora». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['El parque es de todos los vecinos.'], ['Tiene una cancha y juegos infantiles.'], ['Pero cierra sus puertas a las nueve de la noche.']], pista: 'Busca la oración que pone un límite al horario.' },
            'Si cierra a las nueve, no abre a toda hora.')],
      ],
      'Más difícil: una herramienta lleva a otra': [
        ['Paso a paso: ordenar un caso hasta el fallo',
          xpMira('dibujo', 'Ordenar un caso es preguntar **qué tuvo que pasar antes**. Mira un caso de habeas corpus.', TA([['1. detienen a alguien sin razón'], ['2. su familia pide habeas corpus'], ['3. un juez revisa en pocas horas'], ['4. el juez ordena soltarlo']], { fl: 1 }), [
            ['Primero está el problema: sin problema, nadie reclama nada.', { k: 1, on: 1 }],
            ['Luego alguien pide ayuda: aquí, la familia pide un habeas corpus.', { k: 2, on: 2 }],
            ['Después el juez estudia el pedido: no puede estudiar lo que nadie le llevó.', { k: 3, on: 3 }],
            ['Al final decide: la orden llega después de revisar.', { k: 4, on: 4 }],
            ['«Entonces», «después» y «al final» son pistas del orden.', { on: 0, r: 'palabras que dan el orden' }],
          ], 'Problema, pedido, estudio y decisión: cada paso se apoya en el anterior.'),
          xpHaz('fichas', 'Un caso de acción de cumplimiento. Pon cada hecho en su puesto.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['sale la norma', 'la piden y nada', 'se acude al juez', 'el juez ordena'], ['se acude al juez', 'sale la norma', 'el juez ordena', 'la piden y nada'], 'No se puede ir al juez sin haberle pedido antes a la autoridad que cumpla.'),
            'Primero la norma, luego el reclamo sin respuesta, después el juez y al final la orden.')],
        ['Paso a paso: las razones de un fallo',
          xpMira('dibujo', 'Un fallo es como un **techo**: se sostiene con razones. Los detalles del cuento se quedan en el patio.', { dib: pilar, v: { i: 'El juez ordena limpiar la quebrada', c: [['el ambiente', 'es de todos'], ['hay pruebas', 'del daño'], ['la empresa', 'lo causó']], q: ['cruza una finca', 'fue un martes'], k: 0, p: 0, r: '' }, alto: 224 }, [
            ['El techo es la decisión: el juez ordena a una empresa limpiar una quebrada.', { r: '¿qué la sostiene?' }],
            ['Primera columna: el ambiente sano es de todos. Por eso cabe la acción popular.', { k: 1, r: 'el derecho' }],
            ['Segunda: hay pruebas de que el agua está dañada.', { k: 2, r: 'el daño probado' }],
            ['Tercera: fue esa empresa la que causó el daño, así que le toca repararlo.', { k: 3, r: 'quién responde' }],
            ['Que la quebrada cruce una finca es parte del cuento: no sostiene nada.', { p: 1, r: '' }],
            ['Prueba: si cambias el día de la queja, ¿cambia la decisión? No. Va al patio.', { p: 2, r: 'cambiarlo no cambia nada' }],
          ], 'Sostiene lo que, si faltara, tumbaría la decisión; los detalles de la historia no.'),
          xpHaz('fichas', 'Un juez ordena soltar a un detenido. Pon las **dos** razones que sostienen el fallo.', zona('razones que sostienen la decisión', ['no había orden legal', 'la libertad es un derecho'], ['tenía puesta una gorra', 'la libertad es un derecho', 'ocurrió de noche', 'no había orden legal'], 'Quita cada dato: ¿sin cuáles el juez ya no podría ordenar lo mismo?'),
            'La falta de orden y el derecho a la libertad sostienen; la gorra y la hora son detalles.')],
        ['Paso a paso: a qué apunta cada palabra',
          xpMira('hoja', 'Hay palabras que no repiten un nombre, sino que **apuntan** a él: «este», «aquel». Veamos cómo.', { paras: [['El abogado llamó al alcalde.'], ['Este contestó enseguida.'], ['Aquel quedó con dudas.'], ['La rectora llamó a la enfermera: esta llegó pronto.']] }, [
            ['Primero se nombra al abogado y, después, al alcalde.', { luz: [0] }],
            ['«Este» señala lo nombrado más cerca: el último, el alcalde.', { luz: [0, 1], nota: { 1: 'el alcalde' } }],
            ['«Aquel» señala lo más lejano: el primero que apareció, el abogado.', { luz: [0, 2], nota: { 2: 'el abogado' } }],
            ['Comprueba poniendo el nombre: «el alcalde contestó» tiene sentido.', { luz: [1] }],
            ['En femenino pasa igual: «esta» es la última nombrada, la enfermera.', { luz: [3], nota: { 3: 'la enfermera' } }],
            ['Y «aquella» sería la primera nombrada, la rectora.', { luz: [3] }],
          ], '«Este» y «esta» apuntan a lo nombrado más cerca; «aquel» y «aquella», a lo más lejano.'),
          xpHaz('hoja', 'Texto: «Julián le escribió al personero. Aquel esperó; este respondió». Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 3], paras: [['Quien esperó fue Julián.'], ['Quien esperó fue el personero.'], ['Quien respondió fue Julián.'], ['Quien respondió fue el personero.']], pista: 'Mira cuál nombre quedó más cerca y cuál más lejos de las dos palabras.' },
            '«Aquel» es Julián, el más lejano; «este», el personero, el más cercano.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['tutela para todo', 'derechos fundamentales', 'ff'], ['pedir es obligar', 'la petición pide respuesta', 'ff'], ['popular: solo mía', 'protege a todos', 'ff'], ['habeas: papeles', 'cuida la libertad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: usar la tutela para cualquier cosa, como cobrar una deuda.', { k: 1, on: 1 }],
            ['Error dos: creer que una petición obliga a decir que sí. Obliga a responder.', { k: 2, on: 2 }],
            ['Error tres: pensar que la acción popular defiende solo a quien la pone.', { k: 3, on: 3 }],
            ['Error cuatro: usar el habeas corpus para pedir documentos. Es para la libertad.', { k: 4, on: 4 }],
            ['Antes de escoger, pregunta de quién es el derecho y si hay otro camino.', { on: 0, r: '¿de quién? ¿hay otro camino?' }],
          ], 'Cada herramienta tiene su problema: no uses una para lo que resuelve otra.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['La tutela sirve para cobrar cualquier deuda.'], ['El habeas corpus sirve para pedir copias.'], ['La acción popular protege solo a quien la presenta.'], ['Un «no» bien explicado sí contesta una petición.']], pista: 'Revisa para qué sirve cada herramienta.' },
            'La petición exige respuesta de fondo, no un sí; las demás usan mal una herramienta.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de una persona o de todos?': ['genero-o-cita'],
      'Paso a paso: atar cada caso a su herramienta': ['voz-de-la-fuente'],
      'Paso a paso: la tutela de principio a fin': ['ajusta-alcance'],
      'Paso a paso: palabras que ponen límites': ['comprueba-apuesta'],
      'Paso a paso: ordenar un caso hasta el fallo': ['pasos-del-proceso'],
      'Paso a paso: las razones de un fallo': ['pilares'],
      'Paso a paso: a qué apunta cada palabra': ['tira-referente'],
    },
    cierre: 'Mira de quién es el derecho, escoge la herramienta, respeta sus plazos y comprueba cada afirmación en el texto.',
  });
}
;
//#archivo js/explora-det-icf-cn-organelos.js
// Lecciones muy detalladas del mundo «icf-cn-organelos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Dentro de la Célula», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const { celula, vegetal, bacteria, pasos, malBien, mito, cloro, nucleo, el, aro, via } = OGX;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos columnas «parte → oficio» que van apareciendo: v.k cuántos renglones.
  const oficios = (filas, t1, t2) => (v, K) => K.t(86, 18, t1, 's tm') + K.t(254, 18, t2, 's tm') + filas.map(([a, b, tono], i) => {
    const y = 44 + i * 38;
    return K.f((v.k || 0) - i, K.r(12, y - 15, 148, 30, tono || 'fa', 9) + K.t(86, y + 5, a, 's') + K.ar(164, y, 176, y, 'lm') + K.r(180, y - 15, 148, 30, 'fc', 9) + K.t(254, y + 5, b, 's'));
  }).join('') + (v.t ? K.t(170, 44 + filas.length * 38 + 6, v.t, 's ta') : '');
  // Escala de tamaños: barras cada vez más cortas, con su medida en micrómetros.
  const escala = (v, K) => [['célula de hoja', '50 µm', 176, 'fo'], ['glóbulo rojo', '7 µm', 80, 'ff'], ['bacteria', '2 µm', 38, 'fg'], ['virus de gripa', '0.1 µm', 8, 'fv']].map(([n, m, w, c], i) => {
    const y = 36 + i * 36;
    return K.f((v.k || 0) - i, K.t(98, y + 5, n, 's', 'end') + K.r(106, y - 9, w, 18, c, 6) + K.t(112 + w, y + 5, m, 's tm', 'start'));
  }).join('') + (v.t ? K.t(170, 184, v.t, 's ta') : '');
  // Cuántos caben en fila: v.n trozos dentro de una barra de 240 que representa `grande` micrómetros.
  const enFila = (grande, chico) => (v, K) => {
    const W = 240, u = W * chico / grande;
    let h = K.r(50, 44, W, 40, 'fa', 20) + K.t(170, 30, `célula grande: ${grande} µm`, 's ta') + K.l(50, 96, 290, 96, 'lm') + K.l(50, 90, 50, 102, 'lm') + K.l(290, 90, 290, 102, 'lm');
    for (let i = 0; i < Math.round(v.n || 0); i++) h += K.r(50 + i * u + 1, 54, u - 2, 20, 'fg', 8) + K.t(50 + i * u + u / 2, 69, i + 1, 's');
    return h + K.t(170, 122, `cada bacteria: ${chico} µm`, 's tg') + (v.t ? K.t(170, 154, v.t, 'ta') : '');
  };
  // Una mitocondria pequeña por célula, para comparar cuántas tiene cada una.
  const cuantas = (v, K) => [['músculo', 12, 'ff', 62], ['piel', 4, 'fg', 170], ['glóbulo rojo', 0, 'fc', 278]].map(([n, k, c, x], i) => {
    let h = K.r(x - 48, 28, 96, 112, 'fn', 22) + K.t(x, 160, n, 's');
    for (let j = 0; j < k; j++) h += mito(K, x - 24 + (j % 2) * 48, 40 + Math.floor(j / 2) * 18, 0.7);
    return K.f((v.k || 0) - i, h + K.t(x, 178, k > 8 ? 'muchas' : k ? 'algunas' : 'ninguna', 's ta'));
  }).join('') + (v.t ? K.t(170, 202, v.t, 's tm') : '');
  // Barras del oxígeno gastado en cada actividad.
  const gasto = (v, K) => [['quieto', 2], ['barrer', 4], ['bailar', 8]].map(([n, q], i) => {
    const x = 70 + i * 100, h = q * 14;
    return K.f((v.k || 0) - i, K.r(x - 26, 136 - h, 52, h, ['fa', 'fg', 'ff'][i], 6) + K.t(x, 128 - h, `${q} por min`, 's') + K.t(x, 156, n, 's'));
  }).join('') + K.l(20, 138, 320, 138, 'lm') + (v.t ? K.t(170, 182, v.t, 's ta') : '');
  // Una planta con luz y burbujas dibujada en plano: tres vasos con distinta cantidad.
  const vasos = (v, K) => [['A', 22, 'cerca'], ['B', 11, 'media'], ['C', 4, 'lejos']].map(([n, q, d], i) => {
    const x = 60 + i * 110;
    let h = K.r(x - 36, 52, 72, 84, 'fa', 9) + K.pl([[x, 134], [x - 6, 110], [x + 6, 90], [x, 70]], 'lo gr');
    for (let j = 0; j < q; j++) h += K.c(x - 26 + (j * 19) % 52, 60 + (j * 13) % 66, 2.8, 'fc');
    return K.f((v.k || 0) - i, h + K.t(x, 28, `vaso ${n}`, 's tm') + K.t(x, 156, `${q} burbujas`, 's') + K.f(v.d, K.t(x, 176, `lámpara ${d}`, 's tg')));
  }).join('') + (v.t ? K.t(170, 200, v.t, 's ta') : '');
  // La hoja con las flechas de los dos gases, de día o de noche.
  const gases = (v, K) => {
    const noche = v.noche > 0.5;
    let h = noche ? K.c(170, 22, 13, 'fc') + K.t(212, 27, 'noche', 's tm') : K.c(170, 22, 12, 'fG') + K.t(212, 27, 'sol', 's tg');
    h += via('M90 98 C130 56 210 56 250 98 C210 140 130 140 90 98 Z', 'xf fo') + K.l(96, 98, 244, 98, 'lo');
    h += K.f(v.o, (noche ? K.ar(30, 78, 88, 92, 'la gr') : K.ar(88, 92, 30, 78, 'la gr')) + K.t(44, 66, 'oxígeno', 's ta') + K.t(44, 120, noche ? 'entra' : 'sale', 's'));
    h += K.f(v.c, (noche ? K.ar(252, 92, 310, 78, 'lg gr') : K.ar(310, 78, 252, 92, 'lg gr')) + K.t(296, 66, 'CO₂', 's tg') + K.t(296, 120, noche ? 'sale' : 'entra', 's'));
    return h + (v.t ? K.t(170, 164, v.t, 's ta') : '');
  };
  // Tijeras sobre un collar de piezas: v.c cortes.
  const collar = (v, K) => {
    let h = K.t(170, 24, 'cadena de 8 piezas', 's tm');
    const c = Math.round(v.c || 0), cortes = [3, 1, 5, 0, 2, 4, 6].slice(0, c);
    for (let i = 0; i < 7; i++) if (!cortes.includes(i)) h += K.l(40 + i * 37 + 12, 66, 40 + (i + 1) * 37 - 12, 66, 'gr');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 66, 12, 'fg');
    for (const i of cortes) h += K.l(40 + i * 37 + 18.5, 44, 40 + i * 37 + 18.5, 88, 'lf d');
    return h + (v.t ? K.t(170, 124, v.t, 'ta') : '');
  };

  // ================================================================================================== 1 · las partes
  xpDetalla('icf-cn-organelos-1', {
    antes: [
      ['Desde cero: ¿de qué está hecho un ser vivo?',
        xpMira('dibujo', 'Empecemos muy abajo. Un ser vivo grande, como tú, está armado de piezas **cada vez más pequeñas**.', { dib: pasos([
          [170, 24, 200, 'una persona', 'fa', 1], [170, 68, 200, 'un órgano: el corazón', 'fa', 2], [170, 112, 200, 'un tejido: el músculo', 'fa', 3], [170, 156, 200, 'una célula', 'fo', 4]],
          [[170, 40, 170, 52, 'lm', 2], [170, 84, 170, 96, 'lm', 3], [170, 128, 170, 140, 'lm', 4]]), v: { k: 0, t: '', ty: 192 }, alto: 204 }, [
          ['Tu cuerpo tiene partes con trabajos distintos.', { k: 1 }],
          ['Un órgano es una de esas partes, como el corazón, que bombea la sangre.', { k: 2 }],
          ['El órgano está hecho de tejidos: grupos de células que trabajan juntas.', { k: 3 }],
          ['Y cada tejido está hecho de células, tan pequeñas que no se ven a simple vista.', { k: 4 }],
          ['Una bacteria es distinta: todo su cuerpo es una sola célula.', { t: 'hay seres de una sola célula' }],
        ], 'Los seres vivos están hechos de células: algunos de una, otros de muchísimas.'),
        xpHaz('fichas', 'Pon de menor a mayor: célula, órgano y tejido.', { slots: fila('menor', 'en medio', 'mayor'), fichas: ['célula', 'tejido', 'órgano', 'planeta'], meta: ['célula', 'tejido', 'órgano'], alto: 96, pista: 'El órgano reúne tejidos y el tejido reúne células.' }, 'Célula, tejido y órgano: cada nivel junta varios del anterior.')],
    ],
    luego: {
      'Organelos con oficio': [['Paso a paso: ponerle nombre a cada parte',
        xpMira('dibujo', 'Para nombrar una célula dibujada, **mira la forma y el lugar** de cada parte.', { dib: celula, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, l: '', t: '' }, alto: 210 }, [
          ['Primero el borde: esa línea que encierra todo es la membrana.', { l: 'mem' }],
          ['La esfera grande de adentro suele ser el núcleo.', { l: 'mem nuc' }],
          ['Las formas alargadas con pliegues por dentro son mitocondrias.', { l: 'mem nuc mit' }],
          ['Los puntitos negros representan los ribosomas, mucho más pequeños.', { l: 'mem nuc mit rib' }],
          ['Y todo el relleno donde está lo demás es el citoplasma.', { l: 'mem nuc mit rib cit' }],
        ], 'Borde: membrana. Esfera: núcleo. Pliegues: mitocondria. Relleno: citoplasma.'),
        xpHaz('hoja', 'Pon el nombre según la **forma** que se describe.', { modo: 'margen', rotulos: ['mitocondria', 'membrana', 'ribosoma'], meta: [1, 2, 0], paras: [['Línea que encierra toda la célula'], ['Puntito diminuto que arma proteínas'], ['Cápsula con pliegues por dentro']], pista: 'Una es el borde, otra un punto y otra tiene pliegues.' }, 'El borde es la membrana, el punto un ribosoma y la cápsula plegada una mitocondria.')],
        ['Paso a paso: cada tarea con su parte',
        xpMira('dibujo', 'Piensa en la célula como un **taller**: cada tarea tiene su encargado.', { dib: oficios([['membrana', 'portería', 'fa'], ['núcleo', 'archivo de planos', 'fv'], ['mitocondria', 'planta de energía', 'ff'], ['ribosoma', 'armador', 'fg']], 'parte', 'en el taller'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La membrana decide qué entra y qué sale, como una portería.', { k: 1 }],
          ['El núcleo guarda casi todo el ADN, como un archivo de planos.', { k: 2 }],
          ['La mitocondria saca energía utilizable del alimento.', { k: 3 }],
          ['El ribosoma arma proteínas, uniendo aminoácidos en fila.', { k: 4 }],
          ['Ojo: la mitocondria también tiene un poquito de ADN propio. Casi todo está en el núcleo.', { t: 'casi todo el ADN: en el núcleo' }],
        ], 'Membrana controla, núcleo guarda, mitocondria da energía y ribosoma arma proteínas.'),
        xpHaz('hoja', 'Una célula necesita **dejar entrar** agua. Toca la parte que se encarga.', { modo: 'toca', meta: [2], paras: [['El núcleo'], ['El ribosoma'], ['La membrana'], ['La mitocondria']], pista: 'El agua tiene que atravesar lo que rodea la célula.' }, 'El paso de sustancias lo controla la membrana.')]],
      'Animal y vegetal': [['Paso a paso: de animal a vegetal',
        xpMira('dibujo', 'Vamos a **construir** una célula de hoja agregando piezas a lo que ya conoces.', { dib: vegetal, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, par: 0, vac: 0, clo: 0, l: '', t: '' }, alto: 212 }, [
          ['Empieza con lo común: membrana, citoplasma, núcleo y mitocondrias.', { l: 'mem nuc mit', t: 'lo que comparten' }],
          ['Agrega por fuera una pared hecha de celulosa, una fibra firme.', { par: 1, l: 'par mem', t: 'pared' }],
          ['Agrega una vacuola grande: guarda agua y empuja hacia la pared.', { vac: 1, l: 'par vac', t: 'vacuola' }],
          ['Agrega cloroplastos, porque esta célula está en una hoja y recibe luz.', { clo: 1, l: 'par vac clo', t: 'cloroplastos' }],
          ['No le pongas flagelo, que es una cola para nadar, ni otro núcleo: no los necesita.', { t: 'solo lo que le sirve' }],
        ], 'Una célula de hoja = lo común + pared + vacuola grande + cloroplastos.'),
        xpHaz('fichas', 'La vacuola está llena de agua. ¿Qué pasa si la mata se seca?', { slots: fila('vacuola', 'la mata'), fichas: ['pierde agua', 'se marchita', 'crece', 'brilla'], meta: ['pierde agua', 'se marchita'], alto: 96, pista: 'Si la bolsa de agua se vacía, deja de empujar la pared.' }, 'Sin agua la vacuola no empuja la pared y la planta se marchita.')]],
      'La bacteria: sin núcleo': [['Paso a paso: qué tan pequeño es',
        xpMira('dibujo', 'Las células se miden en **micrómetros**, µm: en 1 milímetro caben **1 000**.', { dib: escala, v: { k: 0, t: '' }, alto: 196 }, [
          ['Una célula de hoja mide unas 50 micrómetros de ancho.', { k: 1 }],
          ['Un glóbulo rojo mide unas 7.', { k: 2 }],
          ['Una bacteria típica mide unas 2.', { k: 3 }],
          ['Un virus de la gripa mide cerca de 0.1: veinte veces menos que la bacteria.', { k: 4 }],
          ['Ningún virus es una célula, y para verlos hace falta un microscopio electrónico.', { t: 'virus: no es célula' }],
        ], 'Célula vegetal > glóbulo rojo > bacteria > virus.'),
        xpMira('dibujo', '¿Cuántas cosas pequeñas caben en fila a lo ancho de una grande? Se **divide**.', { dib: enFila(30, 5), v: { n: 0, t: '' }, alto: 170 }, [
          ['Una célula grande mide 30 micrómetros y una bacteria grande, 5.', {}],
          ['Se ponen bacterias una al lado de la otra.', { n: 3 }],
          ['Con tres van 15 micrómetros: falta la mitad.', { n: 3, t: '3 × 5 = 15' }],
          ['Con seis se llena justo el ancho.', { n: 6, t: '30 ÷ 5 = 6' }],
        ], 'Cuántos caben: el ancho grande entre el ancho pequeño, en la misma unidad.'),
        xpHaz('casillas', 'Divide el ancho grande entre el pequeño.', { filas: [{ tex: '$40 \\div 8$', r: '5' }, { tex: '$45 \\div 3$', r: '15' }], fichas: ['5', '15', '32', '48', '8'], pista: 'Piensa cuántas veces cabe el segundo número en el primero.' }, '$40 \\div 8 = 5$ y $45 \\div 3 = 15$.')],
      ['Paso a paso: si una parte falla',
        xpMira('dibujo', 'Si una parte **deja de funcionar**, se detiene justo su tarea. Así se descubre quién hace qué.', { dib: oficios([['sin cloroplastos', 'no hay azúcar de luz', 'fo'], ['sin mitocondrias', 'casi sin energía', 'ff'], ['sin ribosomas', 'no hay proteínas', 'fg'], ['sin vacuola', 'se ablanda', 'fa']], 'falla', 'efecto'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Si fallan los cloroplastos, la célula ya no fabrica azúcar con la luz.', { k: 1 }],
          ['Si fallan las mitocondrias, se queda con muy poca energía utilizable.', { k: 2 }],
          ['Sin ribosomas no se arman proteínas nuevas.', { k: 3 }],
          ['Sin vacuola, la célula de una planta guarda mal el agua y pierde firmeza.', { k: 4 }],
          ['Pregunta siempre: ¿cuál es el efecto? Luego busca quién hacía esa tarea.', { t: 'del efecto a la parte' }],
        ], 'Del efecto que se observa se deduce qué parte dejó de funcionar.'),
        xpHaz('fichas', 'Una célula ya **no controla** lo que entra y otra no fabrica **proteínas**. ¿Qué falló en cada una?', { slots: fila('no controla', 'sin proteínas'), fichas: ['membrana', 'ribosomas', 'vacuola', 'pared'], meta: ['membrana', 'ribosomas'], alto: 96, pista: 'Una es la portería y la otra el armador.' }, 'Falló la membrana en la primera y los ribosomas en la segunda.')]],
      'Más difícil: células que se salen de la regla': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes sobre la célula.', { dib: malBien([['solo plantas: ADN', 'toda célula: ADN'], ['bacteria con núcleo', 'bacteria sin núcleo'], ['plantas sin mitocondrias', 'plantas con ambas'], ['un virus es célula', 'no es una célula']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que solo algunas células tienen ADN.', { f1: 1 }],
          ['Error 2: ponerle núcleo a una bacteria. Su ADN está suelto en el citoplasma.', { f2: 1 }],
          ['Error 3: creer que las plantas no tienen mitocondrias. Tienen cloroplastos y mitocondrias.', { f3: 1 }],
          ['Error 4: llamar célula a un virus: no tiene ribosomas ni se multiplica solo.', { f4: 1 }],
          ['Revisa cada afirmación contra las partes de cada clase de célula.', {}],
        ], 'Bacteria: sin núcleo. Planta: mitocondrias y cloroplastos. Virus: no es célula.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['La bacteria guarda su ADN en el núcleo'], ['Las plantas tienen mitocondrias'], ['La bacteria tiene ribosomas'], ['Los animales tienen pared']], pista: 'Recuerda qué falta en la bacteria y en la célula animal.' }, 'Las plantas tienen mitocondrias y las bacterias, ribosomas.')]],
    },
    practica: {
      'Paso a paso: ponerle nombre a cada parte': ['og-arma-celula'],
      'Paso a paso: cada tarea con su parte': ['og-quien-hace'],
      'Paso a paso: de animal a vegetal': ['og-convierte'],
      'Paso a paso: qué tan pequeño es': ['og-caben'],
      'Paso a paso: si una parte falla': ['og-apaga'],
      'Más difícil: células que se salen de la regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ============================================================================================= 2 · respiración celular
  xpDetalla('icf-cn-organelos-2', {
    antes: [
      ['Desde cero: ¿por qué comemos y respiramos?',
        xpMira('dibujo', '**Energía** es lo que permite hacer cosas. Tus células la gastan **todo el tiempo**.', { dib: pasos([
          [90, 34, 140, 'moverte', 'fa', 1], [250, 34, 140, 'pensar', 'fa', 2], [90, 82, 140, 'crecer y sanar', 'fa', 3], [250, 82, 140, 'darte calor', 'fa', 3], [170, 140, 200, 'comida + aire', 'fg', 4]],
          [[170, 124, 120, 102, 'lg gr', 5], [170, 124, 220, 102, 'lg gr', 5]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Cuando caminas, tus músculos gastan energía.', { k: 1 }],
          ['Cuando piensas, tu cerebro también la gasta.', { k: 2 }],
          ['Crecer, curar una herida y mantener el calor cuesta energía.', { k: 3 }],
          ['Esa energía sale de la comida, y para sacarla casi siempre se usa aire.', { k: 4 }],
          ['El proceso que une las dos cosas dentro de cada célula es lo que vas a aprender.', { k: 5 }],
        ], 'Las células gastan energía y la sacan del alimento, casi siempre con oxígeno.'),
        xpHaz('hoja', 'Toca lo que **gasta energía** en el cuerpo.', { modo: 'toca', meta: [0, 1, 3], paras: [['Latir el corazón'], ['Reparar una herida'], ['Una uña ya cortada'], ['Soñar mientras duermes']], pista: 'Piensa en lo que está vivo y trabajando.' }, 'El corazón, la reparación y el cerebro que sueña gastan energía.')],
    ],
    luego: {
      'La respiración celular': [['Paso a paso: armar la reacción',
        xpMira('dibujo', 'Una **reacción** se escribe con lo que **entra** a un lado y lo que **sale** al otro.', { dib: pasos([
          [60, 40, 96, 'glucosa', 'fg', 1], [180, 40, 96, 'oxígeno', 'fa', 2], [60, 128, 96, 'CO₂', 'fc', 3], [180, 128, 96, 'agua', 'fv', 4], [290, 128, 84, 'energía', 'fo', 5]],
          [[120, 66, 120, 100, 'la gr', 3]]), v: { k: 0, t: '', ty: 176 }, alto: 188 }, [
          ['Arriba, lo que la célula gasta. Primero, su azúcar: la glucosa.', { k: 1 }],
          ['Junto a ella, el oxígeno que llega con la sangre.', { k: 2 }],
          ['La flecha quiere decir «se convierte en». Abajo sale dióxido de carbono.', { k: 3 }],
          ['De la misma reacción sale también agua.', { k: 4 }],
          ['Y queda libre energía. Ojo: la luz no participa en la respiración.', { k: 5, t: 'la luz no participa' }],
        ], 'Entra: glucosa y oxígeno. Sale: CO₂, agua y energía.'),
        xpHaz('hoja', 'Toca los **productos** de la respiración.', { modo: 'toca', meta: [1, 3], paras: [['Glucosa'], ['Dióxido de carbono'], ['Oxígeno'], ['Agua']], pista: 'Los productos son lo que queda al final, no lo que se gasta.' }, 'Los productos son CO₂ y agua, además de la energía.')]],
      'La mitocondria y el ATP': [['Paso a paso: la moneda de energía',
        xpMira('dibujo', 'El **ATP** es una molécula pequeña que **entrega energía** cuando la célula la usa y después se vuelve a cargar.', { dib: pasos([
          [80, 44, 130, 'ATP cargado', 'fo', 1, 'tres fosfatos'], [260, 44, 130, 'un trabajo', 'fg', 2, 'moverse, armar'], [170, 134, 150, 'ATP gastado', 'fc', 3, 'quedan dos']],
          [[148, 44, 192, 44, 'lg gr', 2], [250, 70, 214, 110, 'lm', 3], [126, 110, 90, 70, 'la gr', 4]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Su nombre completo es adenosín trifosfato: lleva tres grupos llamados fosfatos.', { k: 1 }],
          ['Cuando suelta el último fosfato, entrega energía para un trabajo.', { k: 2 }],
          ['Queda una molécula gastada, con dos fosfatos.', { k: 3 }],
          ['La respiración vuelve a pegarle el fosfato usando la energía de la glucosa.', { k: 4, t: 'se recarga una y otra vez' }],
          ['Funciona como una pila recargable que la célula carga y gasta sin parar.', { k: 4, t: 'como una pila recargable' }],
        ], 'ATP: se gasta para trabajar y se recarga con la energía de la respiración.'),
        xpHaz('fichas', 'Pon cómo está la molécula en cada momento.', { slots: fila('antes del trabajo', 'después'), fichas: ['cargada', 'gastada', 'hecha luz'], meta: ['cargada', 'gastada'], alto: 96, pista: 'Antes de trabajar guarda energía; después ya la entregó.' }, 'Antes está cargada; después queda gastada y se vuelve a cargar.')],
      ['Paso a paso: el viaje del oxígeno',
        xpMira('dibujo', 'El oxígeno hace un **viaje** desde el aire hasta el organelo que lo usa.', { dib: pasos([
          [80, 36, 120, 'nariz y boca', 'fa', 1], [260, 36, 120, 'pulmones', 'fa', 2, 'bolsitas de aire'], [260, 112, 120, 'sangre', 'ff', 3, 'glóbulos rojos'], [80, 112, 120, 'célula', 'fo', 4, 'y su mitocondria']],
          [[142, 36, 198, 36, 'la gr', 2], [260, 62, 260, 86, 'la gr', 3], [198, 112, 142, 112, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['El aire entra por la nariz o la boca.', { k: 1 }],
          ['En los pulmones el oxígeno pasa a la sangre a través de bolsitas muy delgadas.', { k: 2 }],
          ['Los glóbulos rojos lo llevan por todo el cuerpo.', { k: 3 }],
          ['El oxígeno atraviesa la membrana y entra a la célula.', { k: 4 }],
          ['Dentro, la mitocondria lo usa. El CO₂ hace el camino de vuelta.', { t: 'el CO₂ regresa y se exhala' }],
        ], 'Aire, pulmones, sangre, célula y mitocondria; el CO₂ vuelve al revés.'),
        xpHaz('fichas', 'Pon el viaje de **regreso** del CO₂.', { slots: fila('sale de', 'viaja por', 'se exhala por'), fichas: ['célula', 'sangre', 'pulmones', 'estómago'], meta: ['célula', 'sangre', 'pulmones'], alto: 96, pista: 'Es el camino del oxígeno recorrido al contrario.' }, 'Sale de la célula, viaja por la sangre y sale por los pulmones.')],
      ['Paso a paso: quién necesita más',
        xpMira('dibujo', 'Las células que **trabajan más** tienen **más mitocondrias**.', { dib: cuantas, v: { k: 0, t: '' }, alto: 212 }, [
          ['Una célula del músculo se contrae muchas veces: tiene muchas mitocondrias.', { k: 1 }],
          ['Una célula de la piel gasta menos y tiene menos.', { k: 2 }],
          ['El glóbulo rojo maduro no tiene ninguna: ni siquiera gasta el oxígeno que carga.', { k: 3 }],
          ['Antes de decidir, pregunta: ¿cuánto trabaja esta célula y cada cuánto descansa?', { t: 'mide el trabajo' }],
          ['Una que se mueve sin parar necesita muchas; una que casi solo guarda cosas, pocas.', { t: 'guardar gasta poco' }],
        ], 'Más trabajo, más mitocondrias; el glóbulo rojo maduro no tiene.'),
        xpHaz('fichas', 'Un ala de colibrí bate muy rápido. Pon cuántas mitocondrias tienen sus músculos y cuántas una célula de uña muerta.', { slots: fila('ala de colibrí', 'uña muerta'), fichas: ['muchísimas', 'ninguna', 'dos'], meta: ['muchísimas', 'ninguna'], alto: 96, pista: 'Compara el trabajo: lo muerto no gasta nada.' }, 'El músculo del ala, muchísimas; la uña muerta no respira.')]],
      'Más esfuerzo, más respiración': [['Paso a paso: leer el gasto de un corredor',
        xpMira('dibujo', 'Si sabes cuánto se gasta **en un minuto**, puedes saber **qué se estaba haciendo**.', { dib: gasto, v: { k: 0, t: '' }, alto: 194 }, [
          ['Una tabla dice cuánto oxígeno se gasta cada minuto: quieto, 2 porciones.', { k: 1 }],
          ['Barriendo, 4 porciones por minuto.', { k: 2 }],
          ['Bailando, 8 porciones por minuto.', { k: 3 }],
          ['Una persona gastó 40 en 10 minutos: primero se reparte entre los minutos.', { t: '40 ÷ 10 = 4 por minuto' }],
          ['Cuatro por minuto es lo de barrer.', { t: '4 por minuto: barría' }],
        ], 'Divide lo gastado entre los minutos y busca ese valor en la tabla.'),
        xpHaz('fichas', 'Con la misma tabla, alguien gastó **48** en **6** minutos. Pon lo de un minuto y la actividad.', { slots: fila('por minuto', 'actividad'), fichas: ['8', 'bailaba', '42', 'barría', 'estaba quieto'], meta: ['8', 'bailaba'], alto: 96, pista: 'Reparte las porciones entre los minutos.' }, '$48 \\div 6 = 8$: bailaba.')]],
      'Más difícil: contar moléculas': [['Plantas, hongos y sin oxígeno',
        xpMira('dibujo', 'No solo respiran los animales. Y cuando **falta oxígeno**, algunas células **fermentan**.', { dib: pasos([
          [70, 34, 112, 'plantas', 'fo', 1, 'día y noche'], [200, 34, 112, 'hongos', 'fg', 2, 'como la levadura'], [70, 110, 112, 'músculo', 'ff', 4, 'ácido láctico'], [200, 110, 112, 'levadura', 'fg', 5, 'alcohol y CO₂']], []),
          v: { k: 0, t: '', ty: 164 }, alto: 176 }, [
          ['Las plantas respiran todo el día y toda la noche: sus células también gastan energía.', { k: 1 }],
          ['Los hongos, como la levadura, también respiran.', { k: 2 }],
          ['Fermentar es sacar un poco de energía de la glucosa sin usar oxígeno.', { k: 3 }],
          ['En un esfuerzo fuerte, el músculo suma fermentación y produce ácido láctico.', { k: 4 }],
          ['La levadura sin oxígeno produce alcohol y CO₂: el gas infla la masa del pan.', { k: 5 }],
          ['Fermentar rinde mucho menos energía que respirar con oxígeno.', { t: 'con oxígeno rinde mucho más' }],
        ], 'Plantas, animales y hongos respiran; sin oxígeno suficiente, algunas células fermentan.'),
        xpHaz('hoja', 'Pon al margen qué proceso ocurre.', { modo: 'margen', rotulos: ['fermentación', 'respiración con oxígeno'], meta: [1, 0], paras: [['Una mata de cacao por la noche, con aire'], ['Granos de cacao amontonados y sin aire, con levaduras']], pista: 'Mira en cuál de los dos hay oxígeno disponible.' }, 'Con aire respira; sin aire las levaduras fermentan.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **respirar**.', { dib: malBien([['respirar = inhalar', 'pasa en las células'], ['planta: solo de noche', 'planta: siempre'], ['sale oxígeno', 'sale CO₂'], ['crea energía', 'la transforma']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: confundir inhalar aire con la respiración celular.', { f1: 1 }],
          ['Inhalar trae el oxígeno; la reacción ocurre dentro de cada célula.', {}],
          ['Error 2: creer que las plantas respiran solo de noche.', { f2: 1 }],
          ['Error 3: decir que respirando se produce oxígeno: se gasta, y sale CO₂.', { f3: 1 }],
          ['Error 4: la energía no se crea; estaba guardada en la glucosa y se pasa al ATP.', { f4: 1 }],
        ], 'Respiración celular: en la célula, siempre, gasta oxígeno y suelta CO₂.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['La energía venía guardada en la glucosa'], ['La respiración celular ocurre en los pulmones solamente'], ['Al respirar la célula suelta oxígeno'], ['Una mata respira también al mediodía']], pista: 'Recuerda dónde pasa, cuándo pasa y qué se suelta.' }, 'La energía venía en la glucosa y la planta respira a toda hora.')]],
    },
    practica: {
      'Paso a paso: armar la reacción': ['og-ecuacion'],
      'Paso a paso: el viaje del oxígeno': ['og-camino-o2'],
      'Paso a paso: quién necesita más': ['og-reparte-mito'],
      'Paso a paso: leer el gasto de un corredor': ['og-corredor'],
      'Más difícil: contar moléculas': ['og-mete'],
      'Plantas, hongos y sin oxígeno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ===================================================================================================== 3 · fotosíntesis
  xpDetalla('icf-cn-organelos-3', {
    antes: [
      ['Desde cero: ¿qué come una planta?',
        xpMira('dibujo', 'Una planta crece sin comer arroz ni carne. ¿De **dónde** saca lo que la hace crecer?', { dib: pasos([
          [90, 40, 150, 'árbol joven', 'fo', 1, 'pesaba 2 kg'], [250, 40, 150, '5 años después', 'fo', 2, 'pesaba 76 kg'], [90, 120, 150, 'la tierra', 'fg', 3, 'casi igual'], [250, 120, 150, 'se le dio', 'fa', 4, 'solo agua']],
          [[168, 40, 172, 40, 'lm', 2]]), v: { k: 0, t: '', ty: 174 }, alto: 186 }, [
          ['Un científico sembró un arbolito de sauce que pesaba unos 2 kilos.', { k: 1 }],
          ['Después de cinco años pesaba más de 70 kilos.', { k: 2 }],
          ['La tierra de la matera casi no había perdido peso.', { k: 3 }],
          ['Él solo la había regado. Pensó que todo venía del agua.', { k: 4 }],
          ['Hoy sabemos que casi toda la materia viene del agua y de un gas del aire.', { t: 'del agua y del aire' }],
        ], 'La planta no come tierra: fabrica su materia con agua y con gas del aire.'),
        xpHaz('hoja', 'Toca de dónde sale **casi toda** la materia de un árbol.', { modo: 'toca', meta: [1, 2], paras: [['De la tierra que se come'], ['Del dióxido de carbono del aire'], ['Del agua que absorbe'], ['De la luz, que es materia']], pista: 'La luz aporta energía, no peso. Piensa en los dos ingredientes materiales.' }, 'La materia viene sobre todo del CO₂ y del agua.')],
    ],
    luego: {
      'La receta de la fotosíntesis': [['Paso a paso: cada entrada por su puerta',
        xpMira('dibujo', 'Cada ingrediente tiene **su puerta** en la planta.', { dib: oficios([['agua', 'por la raíz', 'fa'], ['sales minerales', 'por la raíz', 'fg'], ['CO₂', 'por la hoja', 'fc'], ['luz', 'la capta la hoja', 'fg']], 'qué', 'por dónde'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El agua del suelo entra por los pelitos de la raíz.', { k: 1 }],
          ['Con ella vienen sales minerales, como las de nitrógeno.', { k: 2 }],
          ['El CO₂ del aire entra por los estomas de las hojas.', { k: 3 }],
          ['La luz no es materia: la hoja la capta para usar su energía.', { k: 4 }],
          ['La glucosa no entra: la fabrica la planta. El oxígeno no entra por este proceso: sale.', { t: 'glucosa y oxígeno: salidas' }],
        ], 'Raíz: agua y sales. Hoja: CO₂ y luz.'),
        xpHaz('fichas', 'Si se tapan los estomas de una hoja, pon qué **deja de entrar** y qué **no cambia** por la raíz.', { slots: fila('ya no entra', 'sigue entrando'), fichas: ['CO₂', 'agua', 'glucosa'], meta: ['CO₂', 'agua'], alto: 96, pista: 'Los estomas son poros del aire; la raíz sigue en el suelo.' }, 'Sin estomas abiertos no entra CO₂; el agua sigue por la raíz.')]],
      'El cloroplasto y la clorofila': [['Paso a paso: qué células son verdes',
        xpMira('dibujo', 'No todas las células de una planta hacen fotosíntesis: solo las que tienen **cloroplastos**.', { dib: oficios([['hoja', 'sí, muchísimos', 'fo'], ['tallo verde', 'sí', 'fo'], ['raíz', 'no: sin luz', 'fg'], ['semilla seca', 'no está activa', 'fg']], 'parte', '¿fotosíntesis?'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Las hojas son las campeonas: sus células tienen muchos cloroplastos.', { k: 1 }],
          ['Un tallo verde también los tiene.', { k: 2 }],
          ['La raíz crece a oscuras y no es verde: no hace fotosíntesis.', { k: 3 }],
          ['Una semilla guardada vive de sus reservas, sin hacer fotosíntesis.', { k: 4 }],
          ['La pista: si es verde y recibe luz, casi seguro tiene cloroplastos.', { t: 'verde y con luz' }],
        ], 'Fotosíntesis: en las partes verdes que reciben luz.'),
        xpHaz('hoja', 'Toca las partes de un cactus y un nabo que hacen fotosíntesis.', { modo: 'toca', meta: [0, 2], paras: [['El tallo verde del cactus'], ['La raíz blanca del nabo'], ['La hoja verde del nabo'], ['Una raíz del cactus']], pista: 'Busca lo verde que está al sol.' }, 'El tallo del cactus y la hoja del nabo.')]],
      'La luz marca el ritmo': [['Paso a paso: contar burbujas',
        xpMira('dibujo', 'Contar **burbujas** de oxígeno es una forma de medir qué tan rápido va la fotosíntesis.', { dib: vasos, v: { k: 0, d: 0, t: '' }, alto: 212 }, [
          ['En el vaso A se cuentan 22 burbujas por minuto.', { k: 1 }],
          ['En el B, 11.', { k: 2 }],
          ['En el C, apenas 4.', { k: 3 }],
          ['Los vasos son iguales; solo cambió la distancia de la lámpara.', { t: 'una sola variable' }],
          ['Más burbujas: más luz, o sea, la lámpara más cerca.', { d: 1, t: 'más burbujas: más cerca' }],
        ], 'Cuando solo cambia la luz, el vaso con más burbujas es el más iluminado.'),
        xpHaz('fichas', 'Tres vasos dieron 5, 19 y 12 burbujas. Pon la distancia de cada lámpara.', { slots: fila('el de 5', 'el de 19', 'el de 12'), fichas: ['lejos', 'cerca', 'media', 'apagada'], meta: ['lejos', 'cerca', 'media'], alto: 96, pista: 'Ordena las cuentas: la mayor va con la lámpara más cercana.' }, '19 cerca, 12 media y 5 lejos.')]],
      'De día y de noche': [['Paso a paso: las flechas de los gases',
        xpMira('dibujo', 'Dibuja la hoja y apunta los **gases**: depende de si hay **luz**.', { dib: gases, v: { noche: 0, o: 0, c: 0, t: '' }, alto: 176 }, [
          ['Con mucho sol, la fotosíntesis gasta CO₂ más rápido que la respiración lo produce.', { c: 1, t: 'de día: entra CO₂' }],
          ['Por eso, en total, entra CO₂ y sale oxígeno.', { o: 1, t: 'de día: sale oxígeno' }],
          ['Ahora es de noche: la fotosíntesis se apaga.', { noche: 1, o: 0, c: 0, t: 'de noche' }],
          ['Solo queda la respiración, que toma oxígeno.', { noche: 1, o: 1, t: 'entra oxígeno' }],
          ['Y suelta dióxido de carbono.', { noche: 1, o: 1, c: 1, t: 'sale CO₂' }],
        ], 'De día con sol: entra CO₂ y sale O₂. De noche: al revés.'),
        xpHaz('hoja', 'Una planta se mete a un armario cerrado. Toca lo que pasa **en el aire** del armario.', { modo: 'toca', meta: [1, 2], paras: [['Sube el oxígeno'], ['Sube el CO₂'], ['Baja el oxígeno'], ['Nada cambia']], pista: 'A oscuras solo respira: piensa qué gas gasta y cuál suelta.' }, 'A oscuras gasta oxígeno y suelta CO₂.')]],
      'Más difícil: un ciclo con la respiración': [['Qué hace la planta con el azúcar',
        xpMira('dibujo', 'La **glucosa** fabricada no se queda quieta: la planta la usa de **varias formas**.', { dib: pasos([
          [170, 28, 120, 'glucosa', 'fg', 1], [62, 112, 112, 'respiración', 'ff', 2, 'energía'], [170, 112, 100, 'almidón', 'fa', 3, 'reserva'], [282, 112, 108, 'celulosa', 'fo', 4, 'paredes']],
          [[140, 46, 72, 86, 'lg gr', 2], [170, 46, 170, 86, 'lg gr', 3], [200, 46, 272, 86, 'lg gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['Primero, la hoja tiene glucosa recién hecha.', { k: 1 }],
          ['Una parte la gasta en respiración para tener energía.', { k: 2 }],
          ['Otra la une en almidón y la guarda, como en la papa o la yuca.', { k: 3 }],
          ['Otra forma celulosa, con la que se construyen las paredes: la madera tiene mucha.', { k: 4 }],
          ['Para fabricar proteínas usa además las sales minerales del suelo.', { t: 'las sales ayudan a construir' }],
        ], 'La glucosa sirve para energía, reserva (almidón) y construcción (celulosa).'),
        xpHaz('fichas', 'Una zanahoria **guarda** alimento y un tronco **crece** firme. Pon qué molécula forma cada cosa.', { slots: fila('reserva', 'pared'), fichas: ['almidón', 'celulosa', 'oxígeno'], meta: ['almidón', 'celulosa'], alto: 96, pista: 'Una es alimento guardado; la otra, material de construcción.' }, 'La reserva es almidón y las paredes son de celulosa.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre la **fotosíntesis**.', { dib: malBien([['come tierra', 'fabrica su alimento'], ['no respira', 'respira siempre'], ['la raíz hace azúcar', 'lo hace lo verde'], ['libera CO₂ al sol', 'libera oxígeno']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: decir que la planta come tierra.', { f1: 1 }],
          ['Error 2: pensar que una planta que hace fotosíntesis ya no respira.', { f2: 1 }],
          ['Error 3: poner la fotosíntesis en una raíz enterrada.', { f3: 1 }],
          ['Error 4: cambiar los gases: la fotosíntesis gasta CO₂ y libera oxígeno.', { f4: 1 }],
          ['Escribe la receta antes de responder: así no confundes entradas y salidas.', {}],
        ], 'Escribe la receta: CO₂ + agua + luz → glucosa + oxígeno.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La glucosa se fabrica a partir de CO₂ y agua'], ['La planta saca azúcar del suelo'], ['De noche una mata sigue respirando'], ['La luz sale como producto']], pista: 'Revisa qué entra, qué sale y qué pasa de noche.' }, 'La glucosa se hace con CO₂ y agua, y de noche respira.')]],
    },
    practica: {
      'Paso a paso: cada entrada por su puerta': ['og-entradas'],
      'Paso a paso: qué células son verdes': ['og-cloroplastos'],
      'Paso a paso: contar burbujas': ['og-lampara'],
      'Paso a paso: las flechas de los gases': ['og-dia-noche'],
      'Más difícil: un ciclo con la respiración': ['og-ciclo'],
      'Qué hace la planta con el azúcar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ================================================================================================== 4 · alimento y enzimas
  xpDetalla('icf-cn-organelos-4', {
    antes: [
      ['Desde cero: ¿qué trae un plato?',
        xpMira('dibujo', 'Un **nutriente** es una sustancia de la comida que el cuerpo **usa**. Mira un almuerzo.', { dib: oficios([['arroz y papa', 'carbohidratos', 'fg'], ['fríjol y pollo', 'proteínas', 'ff'], ['aguacate', 'grasas', 'fa'], ['ensalada', 'vitaminas y fibra', 'fo']], 'alimento', 'aporta sobre todo'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El arroz y la papa aportan sobre todo carbohidratos.', { k: 1 }],
          ['El fríjol y el pollo, sobre todo proteínas.', { k: 2 }],
          ['El aguacate, sobre todo grasas.', { k: 3 }],
          ['La ensalada trae vitaminas, minerales y fibra, que ayuda al intestino.', { k: 4 }],
          ['Casi todo alimento mezcla varios nutrientes, y el agua también cuenta.', { t: 'y no olvides el agua' }],
        ], 'Cada alimento mezcla nutrientes, pero uno suele destacar.'),
        xpHaz('hoja', 'Pon al margen el nutriente que **más** aporta cada uno.', { modo: 'margen', rotulos: ['grasas', 'carbohidratos', 'proteínas'], meta: [1, 2, 0], paras: [['Pan'], ['Garbanzos con atún'], ['Aceite de oliva']], pista: 'Piensa cuál es harina, cuál construye y cuál es aceitoso.' }, 'Pan: carbohidratos. Garbanzos con atún: proteínas. Aceite: grasas.')],
    ],
    luego: {
      'Tres grupos de alimentos': [['Paso a paso: armar las cadenas',
        xpMira('dibujo', 'Cada nutriente grande se arma con **sus propias piezas**.', { dib: oficios([['almidón', 'glucosas', 'fg'], ['proteína', 'aminoácidos', 'ff'], ['grasa', 'glicerol y ácidos', 'fa']], 'molécula grande', 'piezas'), v: { k: 0, t: '' }, alto: 164 }, [
          ['El almidón es una cadena muy larga de glucosas.', { k: 1 }],
          ['Una proteína es una cadena de aminoácidos en un orden preciso.', { k: 2 }],
          ['Una grasa une un glicerol con tres ácidos grasos: tiene forma distinta.', { k: 3 }],
          ['Las piezas no se mezclan: en el almidón no hay aminoácidos.', { t: 'cada cadena, su pieza' }],
        ], 'Almidón: glucosas. Proteína: aminoácidos. Grasa: glicerol y ácidos grasos.'),
        xpHaz('fichas', 'Al cortar del todo cada molécula, pon qué piezas aparecen.', { slots: fila('del almidón', 'de la grasa'), fichas: ['glucosas', 'ácidos grasos', 'aminoácidos'], meta: ['glucosas', 'ácidos grasos'], alto: 96, pista: 'Los aminoácidos solo salen de una clase de molécula que aquí no está.' }, 'Del almidón salen glucosas; de la grasa, ácidos grasos y glicerol.')],
      ['Paso a paso: servir un plato',
        xpMira('dibujo', 'Para armar un plato, **suma** lo que aporta cada porción.', { dib: pasos([
          [62, 36, 112, '2 de yuca', 'fg', 1, 'C: 2 × 5 = 10'], [200, 36, 112, '1 de atún', 'ff', 2, 'P: 6'], [62, 110, 112, '1 de maní', 'fa', 3, 'C 1 · P 2 · G 4'], [226, 110, 130, 'total', 'fo', 4, 'C 11 · P 8 · G 4']], []),
          v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En este juego, una porción de yuca da 5 de carbohidratos: dos dan 10.', { k: 1 }],
          ['Una de atún da 6 de proteína.', { k: 2 }],
          ['Una de maní da 1 de carbohidratos, 2 de proteína y 4 de grasa.', { k: 3 }],
          ['Se suma cada columna por separado: 11, 8 y 4.', { k: 4 }],
          ['Si te piden un total, empieza por el nutriente que solo viene de un alimento.', { t: 'empieza por el más fácil' }],
        ], 'Suma cada nutriente por separado; empieza por el que viene de un solo alimento.'),
        xpHaz('casillas', 'Con esas porciones, calcula los totales de **3 de atún** y **2 de maní**.', { filas: [{ tex: 'Proteína', r: '22' }, { tex: 'Grasa', r: '8' }], fichas: ['22', '8', '18', '12', '4'], pista: 'Atún: 6 de proteína y 0 de grasa. Maní: 2 de proteína y 4 de grasa.' }, '$3 \\cdot 6 + 2 \\cdot 2 = 22$ y $2 \\cdot 4 = 8$.')]],
      'Cortar para absorber': [['Paso a paso: el viaje de una proteína',
        xpMira('dibujo', 'Sigamos una proteína de la carne desde el plato hasta **tu músculo**.', { dib: pasos([
          [62, 36, 112, 'en la boca', 'fa', 1, 'se mastica'], [188, 36, 112, 'estómago', 'ff', 2, 'pepsina corta'], [188, 110, 112, 'intestino', 'fg', 3, 'aminoácidos'], [62, 110, 112, 'sangre', 'ff', 4, 'los lleva'], [292, 110, 80, 'célula', 'fo', 5, 'arma']],
          [[120, 36, 130, 36, 'la gr', 2], [188, 62, 188, 84, 'la gr', 3], [130, 110, 120, 110, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En la boca solo se tritura: la proteína sigue entera.', { k: 1 }],
          ['En el estómago, que es ácido, una sustancia llamada pepsina empieza a cortarla.', { k: 2 }],
          ['En el intestino delgado quedan aminoácidos sueltos.', { k: 3 }],
          ['Los aminoácidos atraviesan la pared y viajan por la sangre.', { k: 4 }],
          ['En la célula, los ribosomas los unen en proteínas tuyas.', { k: 5 }],
        ], 'Cortar en el estómago e intestino, absorber y volver a armar en la célula.'),
        xpMira('dibujo', 'Para cortar una cadena se necesitan **tantos cortes como trozos, menos uno**.', { dib: collar, v: { c: 0, t: '' }, alto: 140 }, [
          ['Esta cadena de ocho piezas es un solo trozo.', {}],
          ['Un corte la deja en dos trozos.', { c: 1, t: '1 corte: 2 trozos' }],
          ['Tres cortes bien puestos dan cuatro parejas.', { c: 3, t: '3 cortes: 4 trozos' }],
          ['Siete cortes dejan las ocho piezas sueltas.', { c: 7, t: '7 cortes: 8 piezas' }],
        ], 'Cortes = trozos que quieres − 1.'),
        xpHaz('casillas', 'Calcula los cortes de una cadena.', { filas: [{ tex: 'Cadena de 10 en piezas sueltas', r: '9' }, { tex: 'Cadena de 20 en trozos de 4', r: '4' }], fichas: ['9', '4', '10', '5', '16'], pista: 'Primero cuenta cuántos trozos quedan y luego resta uno.' }, '10 trozos piden 9 cortes; 5 trozos piden 4.')]],
      'Las enzimas y su forma': [['Paso a paso: cada enzima, su molécula',
        xpMira('dibujo', 'Muchas enzimas se llaman por la molécula que cortan y terminan en **-asa**.', { dib: oficios([['amilasa', 'almidón', 'fg'], ['pepsina', 'proteínas', 'ff'], ['lipasa', 'grasas', 'fa'], ['lactasa', 'lactosa', 'fo']], 'enzima', 'corta'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La amilasa, en la saliva, corta almidón. Amilo quiere decir almidón.', { k: 1 }],
          ['La pepsina, del estómago, corta proteínas. Su nombre es una excepción.', { k: 2 }],
          ['La lipasa corta grasas, que son un tipo de lípidos.', { k: 3 }],
          ['La lactasa corta lactosa, el azúcar de la leche.', { k: 4 }],
          ['Cada una encaja solo con su molécula, por la forma de su hueco.', { t: 'forma contra forma' }],
        ], 'Amilasa: almidón. Pepsina: proteína. Lipasa: grasa. Lactasa: lactosa.'),
        xpHaz('fichas', 'Una enzima llamada **sacarasa** y otra **proteasa**. ¿Qué cortará cada una?', { slots: fila('sacarasa', 'proteasa'), fichas: ['sacarosa', 'proteínas', 'grasas', 'agua'], meta: ['sacarosa', 'proteínas'], alto: 96, pista: 'El comienzo del nombre se parece al de la molécula.' }, 'La sacarasa corta sacarosa y la proteasa, proteínas.')]],
      'El calor y la acidez': [['Paso a paso: frío, calor y hervor',
        xpMira('dibujo', 'El frío **frena** una enzima; el calor fuerte la **daña**. No es lo mismo.', { dib: oficios([['en la nevera', 'lenta', 'fa'], ['vuelve a 37 °C', 'normal', 'fo'], ['se hierve', 'pierde la forma', 'ff'], ['se enfría después', 'sigue dañada', 'ff']], 'historia', 'actividad'), v: { k: 0, t: '' }, alto: 202 }, [
          ['En la nevera, las moléculas se mueven poco: la enzima trabaja despacio.', { k: 1 }],
          ['Si vuelve a 37 grados, recupera su ritmo: su forma no cambió.', { k: 2 }],
          ['Al hervir, la proteína se desenrolla y pierde su hueco.', { k: 3 }],
          ['Enfriarla ya no la arregla, como la clara cocida no vuelve a ser líquida.', { k: 4 }],
          ['Por eso la fiebre muy alta es peligrosa: puede afectar tus proteínas.', { t: 'calor fuerte: peligro' }],
        ], 'Frío: se recupera. Hervor: casi nunca se recupera.'),
        xpHaz('hoja', 'Pon al margen cómo queda la enzima al volver a 37 °C.', { modo: 'margen', rotulos: ['trabaja', 'ya no trabaja'], meta: [1, 0], paras: [['Pasó diez minutos en agua hirviendo'], ['Pasó la noche en el congelador']], pista: 'Una de las dos historias daña la forma.' }, 'Hervida no trabaja; la congelada vuelve a trabajar.')],
      ['Paso a paso: la acidez también manda',
        xpMira('dibujo', 'Un medio puede ser **ácido**, **neutro** o **básico**. Se mide con un número llamado **pH**.', { dib: oficios([['pH menor que 7', 'ácido', 'ff'], ['pH igual a 7', 'neutro', 'fc'], ['pH mayor que 7', 'básico', 'fa'], ['estómago: pH 2', 'muy ácido', 'ff']], 'número', 'medio'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Un pH menor que 7 quiere decir ácido, como el jugo de limón.', { k: 1 }],
          ['El 7 es neutro, como el agua pura.', { k: 2 }],
          ['Mayor que 7 es básico, como el agua con bicarbonato.', { k: 3 }],
          ['El estómago es muy ácido, y allí trabaja la pepsina.', { k: 4 }],
          ['La amilasa de la saliva prefiere un medio casi neutro y el ácido la frena.', { t: 'cada enzima, su pH' }],
        ], 'Cada enzima trabaja mejor a cierta temperatura y cierto pH.'),
        xpHaz('fichas', 'La saliva con amilasa llega al estómago. Pon el pH de allí y qué le pasa a la enzima.', { slots: fila('pH', 'amilasa'), fichas: ['muy ácido', 'se frena', 'neutro', 'mejora'], meta: ['muy ácido', 'se frena'], alto: 96, pista: 'Recuerda en qué medio prefiere trabajar la amilasa.' }, 'En el medio muy ácido del estómago la amilasa se frena.')]],
      'Más difícil: leer un experimento': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **enzimas**.', { dib: malBien([['se gasta al usarse', 'queda igual'], ['corta cualquier cosa', 'corta la suya'], ['hervida: se recupera', 'casi nunca vuelve'], ['grasa de aminoácidos', 'proteína de ellos']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que la enzima se gasta en la reacción.', { f1: 1 }],
          ['Error 2: creer que cualquier enzima corta cualquier molécula.', { f2: 1 }],
          ['Error 3: suponer que una enzima hervida se arregla al enfriar.', { f3: 1 }],
          ['Error 4: confundir las piezas de grasas y proteínas.', { f4: 1 }],
          ['Ante un experimento, mira qué cambió y qué se midió.', {}],
        ], 'La enzima no se gasta, es específica y el calor fuerte la daña.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['La lipasa corta almidón'], ['Una enzima puede actuar muchas veces'], ['Las enzimas se hacen más rápidas al hervir'], ['La proteína se arma con aminoácidos']], pista: 'Revisa la molécula de cada enzima y lo que le hace el calor.' }, 'La enzima actúa muchas veces y las proteínas son de aminoácidos.')]],
    },
    practica: {
      'Paso a paso: armar las cadenas': ['og-cadena'],
      'Paso a paso: servir un plato': ['og-plato'],
      'Paso a paso: el viaje de una proteína': ['og-digestion'],
      'Paso a paso: cada enzima, su molécula': ['og-encaja'],
      'Paso a paso: frío, calor y hervor': ['og-temperatura'],
      'Más difícil: leer un experimento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });
}
