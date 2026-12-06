// Preicfes · Sociales y Ciudadanas · mundo 10 «Modelos para Decidir» (spec 2026-11-25-preicfes-estructura; juegos sc- de la spec
// 2026-12-06-sociales-mapas). Casos escritos para Zuka; los datos con fuente se dicen en el ejercicio.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  // ── Lección 1: conceptos básicos ────────────────────────────────────────────────────────────────────────────────────────
  const l1 = leccion('icf-sc-modelos-1', 'Conceptos básicos', guion(
    ['Para qué un concepto', 'Deja ver una parte de la realidad.'],
    ['Estado, gobierno y nación', 'Una organización, quienes la dirigen y un grupo que se siente unido.'],
    ['Poder y legitimidad', 'Influir en otros; y que reconozcan el derecho a mandar.'],
    ['Sociedad y cultura', 'Clase, etnia, género; y modos de vivir que se aprenden.']), [
    x('sc-poder', 'Arrastra cada ejemplo a la palabra que lo nombra: Estado, gobierno o nación.', { modo: 'ramas', salas: [
      { t: 'Estado', sub: 'la organización que permanece', icono: 'capitolio' }, { t: 'Gobierno', sub: 'quienes dirigen por un tiempo', icono: 'persona' },
      { t: 'Nación', sub: 'un pueblo que se siente unido', icono: 'grupo' }], fichas: [
      { t: 'El presidente y sus ministros de este período', sala: 1 }, { t: 'Las leyes, los jueces y la Policía que siguen cuando cambia el presidente', sala: 0 },
      { t: 'El pueblo wayuu, con su lengua y su historia', sala: 2 }, { t: 'El alcalde elegido para cuatro años', sala: 1 },
      { t: 'La organización que cobra impuestos en todo el territorio', sala: 0 }, { t: 'El pueblo kurdo, repartido entre varios países', sala: 2 }] },
      'Quien dirige por un tiempo es el gobierno; lo que permanece y manda en el territorio, el Estado; un pueblo unido por su historia, la nación, tenga o no Estado propio.',
      'Pregunta si cada ficha cambia en las próximas elecciones (gobierno), si sigue igual (Estado) o si habla de un pueblo (nación).'),
    x('sc-puerta', 'Lleva cada caso a la puerta del concepto que lo explica.', { puertas: [{ t: 'Etnocentrismo', sub: 'juzgar con la medida propia' }, { t: 'Relativismo cultural', sub: 'entender desde la otra cultura' },
      { t: 'Movilidad social', sub: 'cambiar de posición' }, { t: 'Soberanía', sub: 'nadie decide desde afuera' }, { t: 'Legitimidad', sub: 'reconocer el derecho a mandar' }], casos: [
      { nombre: 'Un turista', t: 'Dice que la comida de la costa es rara y que lo normal es lo de su tierra.', p: 0, persona: { pelo: 'corto', ropa: 'p', gafas: true } },
      { nombre: 'Una antropóloga', t: 'Estudia por qué un pueblo entierra así a sus muertos, sin burlarse ni juzgar.', p: 1, persona: { pelo: 'largo', ropa: 'l' } },
      { nombre: 'Daniela', t: 'Es hija de un recolector de café y acaba de graduarse de ingeniera.', p: 2, persona: { pelo: 'largo', ropa: 'c', piel: 1, cara: 'feliz' } },
      { nombre: 'El Congreso', t: 'Aprueba las leyes del país sin que otro país tenga que autorizarlas.', p: 3, persona: { pelo: 'canas', ropa: 'a' } },
      { nombre: 'Los vecinos', t: 'Cumplen las órdenes de la alcaldesa porque la eligieron en las urnas.', p: 4, persona: { pelo: 'corto', ropa: 't', piel: 2 } }] },
      'Juzgar lo ajeno con lo propio es etnocentrismo; entenderlo desde adentro, relativismo; cambiar de posición, movilidad; decidir sin jefes de afuera, soberanía; obedecer porque se reconoce, legitimidad.',
      'En cada caso pregunta qué está pasando: alguien juzga, alguien entiende, alguien sube, alguien decide solo o alguien es aceptado.'),
    x('sc-ubica', 'Colombia es una nación diversa. Arrastra cada pueblo al departamento donde vive buena parte de él. Una ficha no es de Colombia.', {
      base: 'colombia', fichas: [{ t: 'Pueblo wayuu', a: 'CO-LAG' }, { t: 'San Basilio de Palenque', a: 'CO-BOL' }, { t: 'Pueblo raizal, de habla creole', a: 'CO-SAP' },
        { t: 'Pueblo ticuna, junto al río Amazonas', a: 'CO-AMA' }, { t: 'Pueblo nasa', a: 'CO-CAU' }],
      extra: [{ t: 'Pueblo kurdo' }] },
      'Los wayuu viven en la península de La Guajira; Palenque está en Bolívar; los raizales, en el archipiélago; los ticuna, en el sur amazónico; los nasa, en las montañas del Cauca.',
      'Piensa en el paisaje de cada pueblo: un desierto junto al mar, un pueblo cimarrón cerca de Cartagena, unas islas, la selva del sur y la cordillera del suroccidente.'),
    x('sc-fuente', 'Lee estos artículos de la Constitución y decide qué afirmaciones prueban.', { modo: 'prueba', fuente: { tipo: 'constitucion', titulo: 'Constitución Política de Colombia',
      ficha: { autor: 'Asamblea Nacional Constituyente', fecha: '1991', lugar: 'Bogotá' },
      texto: ['Art. 1. Colombia es un Estado social de derecho, organizado en forma de República unitaria, (…) democrática, participativa y pluralista.',
        'Art. 7. El Estado reconoce y protege la diversidad étnica y cultural de la Nación colombiana.',
        'Art. 10. El castellano es el idioma oficial de Colombia. Las lenguas y dialectos de los grupos étnicos son también oficiales en sus territorios.'] },
      afirmaciones: [{ t: 'Las lenguas de los grupos étnicos son oficiales en sus territorios.', prueba: true }, { t: 'La Constitución reconoce que la nación colombiana es diversa.', prueba: true },
        { t: 'El castellano es el único idioma oficial en todo el país.', prueba: false }, { t: 'La mayoría de los colombianos habla una lengua indígena.', prueba: false }] },
      'El artículo 10 hace oficiales las lenguas étnicas en sus territorios y el 7 protege la diversidad; nada dice cuánta gente habla esas lenguas.',
      'Busca la palabra «también» del artículo 10: cambia lo que se puede afirmar del castellano.'),
    x('sc-grafica', 'Lee cómo se reconocen los colombianos y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Autorreconocimiento étnico en Colombia (% de la población)', unidad: '%',
      etiquetas: ['Indígena', 'Negro, afro, raizal o palenquero', 'Ningún grupo', 'No informa'], series: [{ nombre: 'Población', valores: [4.4, 6.7, 87.6, 1.3] }],
      fuente: 'DANE, Censo Nacional de Población y Vivienda 2018 (cifras redondeadas)',
      afirmaciones: [{ t: 'Se reconocen afrodescendientes más personas que indígenas.', v: 'apoya' }, { t: 'Uno de cada diez colombianos se reconoce indígena.', v: 'contradice' },
        { t: 'La gran mayoría no se reconoce en un grupo étnico.', v: 'apoya' }, { t: 'Los indígenas viven sobre todo en la Amazonía.', v: 'nodice' }] },
      'Afro 6,7 % supera a indígena 4,4 %; uno de cada diez sería 10 %; casi nueve de cada diez no se reconocen en un grupo. Dónde viven no sale en la gráfica.',
      'Convierte «uno de cada diez» en porcentaje y compáralo con la barra. Lo que habla de lugares no se puede leer en estas barras.'),
    x('sc-red', 'Ubica cada obstáculo de Yuliana en su capa y traza la única flecha de causa a efecto.', { problema: 'Yuliana, joven indígena de una vereda, quiere ser médica',
      dimensiones: ['Clase social', 'Etnia', 'Género'], efectos: [
        { t: 'Su familia no puede pagar una universidad lejos', d: 0 }, { t: 'En la universidad nadie habla su lengua', d: 1 },
        { t: 'Le dicen que la medicina «no es para mujeres»', d: 2 }, { t: 'Debe trabajar mientras estudia', d: 0 }],
      aristas: [[0, 3]] },
      'Plata y trabajo son de clase; la lengua, de etnia; el prejuicio, de género. Como no hay dinero para pagar, ella debe trabajar: esa es la flecha.',
      'Una misma persona vive varias capas a la vez. Para la flecha, busca el obstáculo que obliga a hacer otra cosa.'),
    x('sc-actores', 'Un colegio de Uribia propone clases en dos lenguas. Lee lo que busca cada actor y marca si acepta la propuesta.', { modo: 'acepta', lugar: 'aula',
      propuesta: 'En los primeros grados, las clases serán en wayuunaiki y en castellano, con maestros wayuu del territorio.',
      actores: [{ nombre: 'Autoridad tradicional wayuu', rol: 'quiere que los niños no pierdan su lengua', persona: { pelo: 'canas', ropa: 'l', piel: 1 } },
        { nombre: 'Secretaría de Educación', rol: 'apoya solo si los maestros tienen título para enseñar', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
        { nombre: 'Padre recién llegado', rol: 'quiere que su hijo estudie solo en castellano', persona: { pelo: 'corto', ropa: 'a', cara: 'serio' } },
        { nombre: 'Maestra wayuu', rol: 'enseña en las dos lenguas desde hace años', persona: { pelo: 'largo', ropa: 't', piel: 1, cara: 'feliz' } }],
      acepta: ['si', 'condicion', 'no', 'si'] },
      'La autoridad y la maestra ganan con la propuesta; la Secretaría pone una condición; el padre quiere lo contrario. Es el artículo 10 llevado al aula.',
      'Toma el rol de cada actor como su regla: un «solo si» es una condición y un «solo en castellano» choca con la propuesta.'),
  ]);

  // ── Lección 2: modelos y decisiones públicas ────────────────────────────────────────────────────────────────────────────
  const LOGICAS = [{ t: 'Liberal', sub: 'confía en el mercado' }, { t: 'De bienestar', sub: 'mercado con reparto' }, { t: 'Socialista', sub: 'propiedad pública' }, { t: 'Comunitaria', sub: 'decide la comunidad' }];
  const l2 = leccion('icf-sc-modelos-2', 'Modelos y decisiones públicas', guion(
    ['Modelo', 'Una idea simplificada que ayuda a comparar.'],
    ['Cuatro lógicas', 'Liberal, de bienestar, socialista y comunitaria.'],
    ['Valores', 'Cada una pone primero un valor y recibe críticas.'],
    ['Mezclas', 'Casi ningún país usa un modelo puro.']), [
    x('sc-puerta', 'Lleva cada medida a la lógica que tiene detrás.', { puertas: LOGICAS, casos: [
      { nombre: 'Propuesta 1', t: 'Bajar impuestos y dejar que varias empresas compitan por dar el servicio.', p: 0, persona: { pelo: 'corto', ropa: 'p', gafas: true } },
      { nombre: 'Propuesta 2', t: 'Cobrar más impuesto a quien más gana para dar salud gratis a todos.', p: 1, persona: { pelo: 'largo', ropa: 'a' } },
      { nombre: 'Propuesta 3', t: 'El Estado compra la fábrica de leche y fija el precio de venta.', p: 2, persona: { pelo: 'canas', ropa: 'l' } },
      { nombre: 'Propuesta 4', t: 'La asamblea de la vereda decide los turnos del agua.', p: 3, persona: { pelo: 'largo', ropa: 't', piel: 2 } },
      { nombre: 'Propuesta 5', t: 'Una pensión pública para todos los mayores, pagada con impuestos.', p: 1, persona: { pelo: 'corto', ropa: 'c', piel: 1 } }] },
      'Competencia y pocos impuestos, lógica liberal; impuestos para servicios universales, bienestar; empresa del Estado, socialista; decisión en asamblea, comunitaria.',
      'Pregunta quién decide y quién es dueño en cada medida: el mercado, el Estado que reparte, el Estado dueño o la comunidad.'),
    x('sc-ubica', 'Cada país es un ejemplo, mezclado, de una lógica. Suelta cada ficha en su país.', {
      base: 'mundo', fichas: [{ t: 'Suecia: impuestos altos y servicios para todos', a: 'SWE' }, { t: 'Cuba: el Estado planifica casi toda la economía', a: 'CUB' },
        { t: 'Ecuador: el «buen vivir» en su Constitución', a: 'ECU' }, { t: 'Bolivia: Estado plurinacional', a: 'BOL' },
        { t: 'Estados Unidos: salud sobre todo privada', a: 'USA' }] },
      'Suecia es el ejemplo clásico de bienestar; Cuba, de economía planificada; Ecuador y Bolivia incluyeron ideas comunitarias e indígenas en sus constituciones; en Estados Unidos pesa el mercado.',
      'Ubica primero Suramérica para las dos constituciones andinas; luego el Caribe, el norte de Europa y Norteamérica.'),
    x('sc-mercado', 'El municipio permite que tres empresas nuevas presten el servicio de buses. Mueve la curva que cambia.', { modo: 'corre', bien: 'viajes en bus',
      hecho: 'El municipio permite que tres empresas nuevas presten el servicio de buses.', curva: 'oferta', dir: 1 },
      'Con más empresas hay más viajes ofrecidos a cada precio: la oferta se corre a la derecha y el precio tiende a bajar. Es la apuesta de la lógica liberal.',
      'Pregunta si cambió lo que la gente quiere comprar o lo que las empresas están dispuestas a vender.'),
    x('sc-grafica', 'Tres países imaginarios pagan la salud de modo distinto. Lee la gráfica y pon cada afirmación en su caja.', { tipo: 'barras',
      titulo: 'Parte del gasto en salud que pagan los hogares de su bolsillo (%)', unidad: '%', etiquetas: ['País A (liberal)', 'País B (bienestar)', 'País C (mixto)'],
      series: [{ nombre: 'De su bolsillo', valores: [45, 12, 25] }], fuente: 'datos de práctica',
      afirmaciones: [{ t: 'En el país de bienestar los hogares pagan la menor parte de su bolsillo.', v: 'apoya' }, { t: 'En el país A los hogares pagan casi la mitad de su salud.', v: 'apoya' },
        { t: 'El país mixto es el que más cobra a los hogares.', v: 'contradice' }, { t: 'En el país B la gente vive más años.', v: 'nodice' }] },
      'B tiene la barra más baja y A casi llega a 50; C queda en medio. La gráfica no mide cuántos años vive la gente.',
      'Compara la altura de las barras; para «cuánto vive la gente» pregunta si alguna barra mide eso.'),
    x('sc-camino', 'Ordena cómo funciona un presupuesto participativo. Sobra un paso que no corresponde.', { titulo: 'El barrio decide en qué se gasta',
      pasos: ['La alcaldía anuncia cuánto dinero se repartirá', 'Los barrios proponen proyectos en asambleas', 'Técnicos revisan que cada proyecto sea posible',
        'Los vecinos votan los proyectos', 'Se ejecutan los ganadores y se rinde cuentas'],
      extra: ['Un ministro escoge los proyectos desde la capital'] },
      'Primero se sabe cuánto hay, luego se proponen, se revisan, se votan y se hacen. Mezcla lógica comunitaria con un Estado que pone la plata.',
      'Piensa quién decide en un presupuesto participativo: si son los vecinos, ¿qué paso les quita la decisión?'),
    x('sc-causa', 'Ordena causas y consecuencias de la reforma de pensiones de Chile. Sobra un hecho que solo coincidió.', { modo: 'ramas',
      hecho: 'Chile cambia su sistema de pensiones por cuentas individuales manejadas por empresas privadas (1981)',
      causas: ['El gobierno confía en el mercado para manejar el ahorro', 'Se busca que cada quien ahorre para su propia vejez'],
      consecuencias: ['La pensión depende de lo que cada persona logró ahorrar', 'Décadas después, muchos reciben pensiones bajas y hay protestas'],
      trampas: ['Ese año empieza a transmitir un canal de videos musicales'] },
      'La confianza en el mercado y el ahorro individual explican la reforma; la pensión atada al ahorro propio trajo, con los años, pensiones bajas y reclamos.',
      'Las causas van antes y explican por qué se hizo; las consecuencias vienen después. Lo que solo pasó ese año no explica nada.'),
    x('sc-actores', 'El concejo propone que el municipio sea dueño de los buses. Lee lo que busca cada actor y marca si acepta.', { modo: 'acepta', lugar: 'calle',
      propuesta: 'El municipio será dueño de los buses; el pasaje bajará para estudiantes y mayores, y quienes tienen carro pagarán un impuesto más alto.',
      actores: [{ nombre: 'Empresa privada de buses', rol: 'solo acepta si la dejan seguir prestando el servicio', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
        { nombre: 'Estudiantes', rol: 'quieren pasajes más baratos', persona: { pelo: 'largo', ropa: 'c', piel: 1 } },
        { nombre: 'Dueños de carro', rol: 'aceptan pagar más solo si arreglan las vías', persona: { pelo: 'canas', ropa: 'a' } },
        { nombre: 'Asociación de mayores', rol: 'apoya todo lo que baje su costo de vida', persona: { pelo: 'canas', ropa: 'l', piel: 2 } }],
      acepta: ['no', 'si', 'condicion', 'si'] },
      'La empresa queda por fuera y rechaza; estudiantes y mayores ganan; los dueños de carro ponen una condición. Una medida pública reparte ganancias y costos.',
      'Lee el rol como la regla de cada actor y compárala con lo que dice la propuesta, palabra por palabra.'),
  ]);

  // ── Evaluación ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const AGUA = {
    id: 'icf-acueducto-alto', title: 'El agua de Cerro Alto',
    paras: [
      'Cerro Alto tiene cuatro mil habitantes y un acueducto construido a mano por sus abuelos. Lo maneja una junta de vecinos elegida cada dos años. Cobra una tarifa baja e igual para todos y, cuando falta plata, se llama a convite: un día de trabajo por familia. «Aquí el agua no es de nadie, por eso la cuidamos todos», dice la fundadora.',
      'En 2023 la sequía bajó el caudal y los nuevos conjuntos de casas aumentaron el consumo. Hubo semanas con agua un día sí y otro no. La alcaldía, elegida el año anterior con una votación alta, propuso entregar el servicio a una empresa privada por veinte años. La empresa prometió arreglar las tuberías, poner contadores y cobrar según lo que gaste cada casa. «El que gasta más debe pagar más; así nadie desperdicia», explicó su representante.',
      'El contrato era legal: cumplía todas las normas. Pero en la audiencia casi nadie lo apoyó. «Ustedes fueron elegidos para dirigir, no para entregar lo que hicimos nosotros», dijo un vecino. Una concejala propuso otra salida: que el municipio fuera el dueño y que las casas de mayor valor pagaran una tarifa más alta para subsidiar a las de menor valor. Un grupo de jóvenes recordó que en la vereda de abajo vive una comunidad indígena que considera sagrado el nacimiento y que nadie la había consultado.',
      'Un profesor hizo un cuadro en el tablero. En cada columna puso una propuesta; en cada fila, una pregunta: quién decide, quién es dueño, quién paga y quién queda por fuera. «No les voy a decir cuál es mejor», advirtió. «Les pido que no comparen los nombres, sino las respuestas».',
      'Después de cinco meses acordaron que la junta siguiera administrando, con contadores y cobro según el consumo, una tarifa menor para los hogares de menos ingresos y apoyo técnico del municipio. La comunidad indígena quedó con un puesto y con derecho a opinar sobre el nacimiento. El profesor borró el tablero y dejó solo las preguntas. «Esas sirven para el próximo problema», dijo.',
    ],
  };
  const Q = preg(AGUA, 'sociales');
  return mundo('icf-sc-modelos', 'Modelos para Decidir', 'sociales', [l1, l2], [
    ['icf-sc-modelos-1', 'Legal y legítimo no son lo mismo.', Q('El contrato con la empresa era legal, pero en la audiencia se mostró que le faltaba:', ['Soberanía', 'Legitimidad', 'Movilidad social', 'Territorio'], 1, 'Cumplía las normas, pero casi nadie lo reconocía como aceptable.', 'Compara lo que dice la norma con lo que aceptó la gente.')],
    ['icf-sc-modelos-1', 'El poder puede venir del miedo o del reconocimiento; solo el segundo es legítimo.', x('sc-poder', 'Arrastra cada caso al tipo de poder que muestra.', { modo: 'ramas', salas: [
      { t: 'Poder por la fuerza', sub: 'obedecen por miedo', icono: 'espada' }, { t: 'Poder legítimo', sub: 'reconocen el derecho a mandar', icono: 'balanza' }], fichas: [
      { t: 'Una banda cobra «vacuna» a los tenderos', sala: 0 }, { t: 'La junta del acueducto elegida cada dos años', sala: 1 },
      { t: 'Los vecinos cumplen las reglas que votaron en asamblea', sala: 1 }, { t: 'Un grupo armado impone horarios en una vereda', sala: 0 },
      { t: 'La autoridad tradicional respetada por su comunidad', sala: 1 }] },
      'Cobrar «vacuna» o imponer horarios con armas es fuerza; elegir, votar reglas o respetar a una autoridad tradicional es legitimidad.',
      'Pregunta por qué obedece la gente en cada caso: por miedo o porque reconoce que esa autoridad puede mandar.')],
    ['icf-sc-modelos-1', 'Estado, gobierno, nación y soberanía son ideas distintas.', x('sc-puerta', 'Lleva cada frase de Cerro Alto a la idea que usa.', {
      puertas: [{ t: 'Estado', sub: 'la organización que permanece' }, { t: 'Gobierno', sub: 'quien dirige por un tiempo' }, { t: 'Cultura', sub: 'modos de vivir y creer' }, { t: 'Movilidad social', sub: 'cambiar de posición' }],
      casos: [
        { nombre: 'Un vecino', t: 'La alcaldía de turno fue elegida para dirigir, no para regalar lo de todos.', p: 1, persona: { pelo: 'corto', ropa: 't' } },
        { nombre: 'La juez', t: 'Las normas sobre servicios públicos siguen vigentes aunque cambie el alcalde.', p: 0, persona: { pelo: 'largo', ropa: 'a', gafas: true } },
        { nombre: 'Un joven indígena', t: 'Para su comunidad, el nacimiento del agua es un lugar sagrado.', p: 2, persona: { pelo: 'corto', ropa: 'l', piel: 1 } },
        { nombre: 'La fundadora', t: 'Su nieta, hija de campesinos, hoy es ingeniera del acueducto.', p: 3, persona: { pelo: 'canas', ropa: 'c' } }] },
      'La alcaldía de turno es el gobierno; las normas que siguen, el Estado; lo sagrado del nacimiento, cultura; la nieta ingeniera, movilidad.',
      'Pregunta en cada caso si se habla de quien dirige ahora, de lo que permanece, de creencias o de cambiar de lugar en la sociedad.')],
    ['icf-sc-modelos-2', 'Cada lógica responde distinto quién decide y quién paga.', Q('La forma en que la junta manejaba el acueducto al comienzo corresponde sobre todo a una lógica:', ['Liberal', 'De bienestar', 'Colonial', 'Comunitaria'], 3, 'Decisión de vecinos, convite y cuidado común.', 'Mira quién decide y cómo se trabaja.')],
    ['icf-sc-modelos-2', 'Cada propuesta pone primero un valor distinto: comunidad, mercado o igualdad.', x('sc-actores', 'Cerro Alto discute su acueducto. ¿Quién dice cada frase?', { modo: 'intereses', lugar: 'parque', actores: [
      { nombre: 'Junta de vecinos', rol: 'maneja el acueducto desde hace décadas', persona: { pelo: 'canas', ropa: 't' } },
      { nombre: 'Empresa privada', rol: 'quiere el contrato por veinte años', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
      { nombre: 'Concejala', rol: 'propone que el municipio sea el dueño', persona: { pelo: 'largo', ropa: 'a' } },
      { nombre: 'Comunidad indígena', rol: 'cuida el nacimiento del agua', persona: { pelo: 'largo', ropa: 'l', piel: 1 } }],
      frases: [{ t: 'Cuando falta plata, cada familia pone un día de trabajo.', de: 0 }, { t: 'Quien gasta más agua debe pagar más; así nadie desperdicia.', de: 1 },
        { t: 'Las casas de mayor valor pueden pagar más para ayudar a las otras.', de: 2 }, { t: 'Antes de tocar el nacimiento, tienen que consultarnos.', de: 3 }] },
      'El convite es comunitario; cobrar por consumo es la lógica del mercado; subsidiar con tarifas es bienestar; pedir consulta defiende la cultura y el territorio.',
      'Asocia cada frase con el valor que defiende: trabajo común, mercado, reparto o lugar sagrado.')],
    ['icf-sc-modelos-2', 'En el mercado, un cambio en lo que la gente quiere mueve la demanda y el precio.', x('sc-mercado', 'Lee el hecho y marca el nuevo punto de equilibrio.', { modo: 'lee', bien: 'agua en botella',
      hecho: 'Durante la sequía muchas familias quieren comprar agua en botella para beber.', curva: 'demanda', dir: 1 },
      'Si más gente quiere comprar, la demanda se corre a la derecha: el precio sube y se vende más. Por eso la sequía no afecta a todos igual.',
      'Primero decide qué curva se mueve y hacia dónde; después busca dónde se cruza con la que no cambió.')],
  ]);
})());
