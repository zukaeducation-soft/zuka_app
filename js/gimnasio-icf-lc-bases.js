// Gimnasio de Lectura Crítica del Preicfes, mundo bases, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const TIENDA = {
    forma: 'revista', titulo: 'El cuaderno del fiado',
    ficha: { revista: 'Órbita', numero: 'N.º 19 · Junio', seccion: 'Barrio', bajada: 'Por qué la tienda de la esquina no se queda sola.', autor: 'Redacción Órbita',
      esc: { lugar: 'tienda', gente: [{ x: 90, ropa: 'p', pelo: 'canas', delantal: true, cara: 'feliz', brazos: 'pecho' }, { x: 230, ropa: 't', pelo: 'largo', piel: 1 }], cosas: [{ t: 'libro', x: 150, y: 104 }] } },
    partes: [
      'En la tienda de don Aurelio, en Barranquilla, hay un cuaderno de tapa azul con los nombres de medio barrio.',
      'Allí anota lo que fía. Fiar es vender algo hoy confiando en que el cliente lo pagará después. Don Aurelio fía porque conoce a todos desde niños.',
      'Los supermercados quedan a diez minutos y tienen precios más bajos. Sin embargo, la tienda sigue llena.',
      'La razón es sencilla: en la tienda no solo se compra, también se confía. Quien se queda sin plata a fin de mes sabe que allí no le van a negar el arroz.',
    ],
  };
  reto('leer-1', ['icf-lc-bases-1', 'icf-lc-bases-2'], 2, 'El cuaderno del fiado', 'Tema, idea y palabra',
    'Un artículo corto de revista sobre una tienda de barrio. Halla su idea, entiende una palabra y sigue sus pistas.', [
      ['La idea justa', 'La idea principal vale para todo el texto, sin quedarse en un detalle ni exagerar.', 'lc-titular', 'Arma el titular con la idea del artículo. Sobran fichas.',
        { doc: TIENDA, casillas: ['Tema', 'Qué se dice'], answer: ['La tienda de don Aurelio', 'sigue llena porque allí se confía'], extra: ['El cuaderno azul', 'tiene precios más bajos'], detalles: ['El cuaderno azul'] },
        'El artículo cuenta que la tienda no se queda sola, aunque el supermercado sea más barato, porque allí se confía. El cuaderno es un detalle y los precios bajos son del supermercado.',
        ['La idea justa sirve para el primer párrafo y para el último.', 'Fíjate de quién son los precios bajos: no son de la tienda.'], 'La tienda vive de la confianza.'],
      ['La palabra fiar', 'La explicación de una palabra suele estar en la oración de al lado.', 'lc-lupa', '¿Qué quiere decir «fía» en esta oración?',
        { doc: TIENDA, frase: 'Allí anota lo que fía.', palabra: 'fía', opciones: ['vende hoy para cobrar después', 'regala sin cobrar nunca', 'vende más barato que los demás'], answer: 0 },
        'La oración siguiente lo explica: fiar es vender confiando en que el cliente pagará después.',
        ['La oración que sigue en el mismo párrafo explica la palabra.', 'Descarta lo que choque con que el cliente paga más tarde.'], 'Fiar = vender ahora y cobrar después.'],
      ['Hacia dónde apunta', 'Una palabra como «allí» o un verbo sin sujeto se aclaran buscando hacia atrás.', 'lc-voces', '¿A qué apunta cada palabra en negrilla?',
        { doc: TIENDA, voces: [{ nombre: 'el cuaderno', rol: 'objeto' }, { nombre: 'la tienda', rol: 'lugar' }, { nombre: 'don Aurelio', rol: 'tendero' }],
          citas: [{ t: '«**Allí** anota lo que fía.»', de: 0 }, { t: '«Sabe que **allí** no le van a negar el arroz.»', de: 1 }, { t: '«Fía porque **conoce** a todos desde niños.» ¿Quién?', de: 2 }] },
        'El primer «allí» es el cuaderno, donde se anota; el segundo es la tienda, donde no niegan el arroz; quien conoce a todos es don Aurelio.',
        ['La misma palabra puede apuntar a cosas distintas: lee la oración de antes en cada caso.', 'Se anota en un objeto; el arroz se compra en un lugar.'], '«Allí» cambia de sentido según la oración anterior.'],
      ['La prueba', 'Una idea se sostiene con oraciones que se pueden señalar.', 'lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.',
        { doc: TIENDA, afirmacion: 'La tienda le gana al supermercado en algo distinto del precio.', prueban: ['también se confía', 'no le van a negar el arroz'] },
        'El último párrafo dice que en la tienda también se confía y que a quien se queda sin plata no le niegan el arroz. Eso no tiene que ver con el precio.',
        ['Ve al párrafo que da la razón de que la tienda siga llena.', 'Descarta lo que hable de los supermercados.'], 'La confianza es la ventaja de la tienda.'],
    ],
    'La tienda sigue llena porque allí se confía; fiar es vender confiando en que pagarán después.', 'Primero el tema y la idea; después, cada palabra en su oración.');

  const RIO = {
    forma: 'reportaje', titulo: 'La quebrada que volvió',
    ficha: { antetitulo: 'Reportaje', bajada: 'Diez años de trabajo de un barrio.', autor: 'Redacción', lugar: 'Medellín',
      esc: { lugar: 'rio', gente: [{ x: 90, ropa: 'c', pelo: 'corto', cara: 'feliz', brazos: 'senala' }], cosas: [{ t: 'arbol', x: 260 }, { t: 'pajaro', x: 200, y: 40 }] } },
    partes: [
      { sub: 'Antes', t: 'Hace diez años, la quebrada del barrio olía mal. Las casas botaban allí la basura, [[por eso]] nadie se acercaba.' },
      '[[Primero]], un grupo de jóvenes sacó llantas y plásticos los domingos. [[Luego]], la junta consiguió canecas para cada cuadra. [[Finalmente]], la alcaldía construyó un tubo para que las aguas sucias no llegaran a la quebrada.',
      { sub: 'Hoy', t: '[[Aunque]] todavía hay vecinos que botan bolsas, hoy en la quebrada hay peces pequeños. [[Además]], los niños vuelven a jugar en la orilla.' },
      'Por eso, la junta pide que el cuidado no dependa de unos pocos: quiere que cada cuadra tenga un turno de limpieza.',
    ],
  };
  reto('leer-2', ['icf-lc-bases-3', 'icf-lc-bases-4'], 3, 'La quebrada que volvió', 'Conectores y mapa',
    'Un reportaje corto sobre un barrio que limpió su quebrada. Une sus ideas, arma su mapa y saca lo importante.', [
      ['Las bisagras', 'Cada conector dice cómo se unen dos ideas: causa, orden, choque o suma.', 'lc-puente', 'Lleva cada conector a su unión. Sobran dos.',
        { doc: RIO, extra: ['porque', 'por ejemplo'] },
        'Que nadie se acercara resulta de la basura («por eso»); los pasos van en orden; los peces llegan pese a las bolsas («aunque») y los niños se suman («además»).',
        ['Mira qué une cada hueco: una causa con su resultado, pasos en orden, un choque o una suma.', 'Los pasos de la limpieza van del primero al del medio y al último.'], 'Por eso · Primero · Luego · Finalmente · Aunque · Además'],
      ['El mapa', 'Ponle un verbo a cada párrafo: así se ve qué hace en el texto.', 'lc-esquema', '¿Qué hace cada párrafo? Sobra una ficha.',
        { doc: RIO, casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }], answer: ['describe el problema', 'cuenta los pasos de la solución', 'muestra el resultado', 'propone lo que sigue'], extra: ['da un ejemplo de otra ciudad'] },
        'El reportaje va del problema a los pasos de la limpieza, al resultado y a la propuesta de la junta. No hay ejemplos de otra ciudad.',
        ['Los subtítulos «Antes» y «Hoy» ayudan con dos párrafos.', 'El último párrafo empieza con «Por eso» y dice lo que pide la junta.'], 'Problema, solución, resultado y propuesta.'],
      ['Lo que importa', 'Con «aunque» se concede algo; lo importante viene después.', 'lc-detective', '¿Cómo está la quebrada hoy? Marca las pistas y elige.',
        { doc: RIO, pistas: ['hay peces pequeños', 'los niños vuelven a jugar'], conclusiones: ['La quebrada está mucho mejor que antes.', 'Los vecinos siguen botando toda su basura en la quebrada.', 'La quebrada ya está completamente limpia.'], answer: 0,
          porque: { 1: 'Dice lo contrario: solo algunos botan bolsas.', 2: 'Exagera: todavía hay bolsas.' } },
        'Los peces y los niños en la orilla muestran que la quebrada mejoró; las bolsas que quedan impiden decir que está del todo limpia.',
        ['Lo que va con «aunque» se concede; lo que importa viene después.', 'Descarta la opción que exagera y la que dice lo contrario del texto.'], 'Mejoró, aunque no del todo.'],
      ['El titular', 'El titular dice el tema y lo que pasa con él en todo el texto.', 'lc-titular', 'Arma el titular del reportaje. Sobran fichas.',
        { doc: RIO, casillas: ['Tema', 'Qué se dice'], answer: ['La quebrada del barrio', 'revivió gracias al trabajo de todos'], extra: ['Las llantas viejas', 'sigue oliendo mal'], detalles: ['Las llantas viejas'] },
        'El reportaje cuenta cómo la quebrada pasó de oler mal a tener peces gracias a jóvenes, junta y alcaldía. Las llantas son un detalle y «sigue oliendo mal» es lo de antes.',
        ['El tema está en el título; lo que se dice es el cambio de antes a hoy.', 'Descarta lo que describía la quebrada hace diez años.'], 'De basurero a quebrada viva.'],
    ],
    'Por eso, primero, luego, finalmente, aunque y además ordenan la historia: la quebrada mejoró gracias a todos, aunque falta cuidarla.', 'Une las ideas con su conector, arma el mapa y quédate con lo que viene después de «aunque».');
}
