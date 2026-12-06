// Preicfes · Lectura Crítica · mundo 1 «Lo que Dice el Texto» (spec 2026-11-20-curso-preicfes; rehecho con la spec
// 2026-12-05-lectura-creativa): la primera competencia de la prueba, identificar y entender los contenidos locales (datos, ideas
// de cada párrafo, palabras y referencias). Datos e ideas se leen en una noticia de periódico; palabras y referencias, en un
// correo. Siete juegos lc- distintos por lección, el primero «Lee a tu ritmo»; la evaluación conserva una pregunta A–D por
// lección sobre otro texto y suma dos juegos. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg } = ICF;

  // ------------------------------------------------------------------------------------------------ 1 · datos e ideas
  const SENSOR = {
    forma: 'periodico', titulo: 'Estudiantes de Quibdó crean un sensor que avisa cuando el río va a crecer',
    ficha: { medio: 'El Diario del Pacífico', fecha: 'Jueves 16 de octubre', ciudad: 'Quibdó', seccion: 'Educación',
      bajada: 'El aparato, hecho con piezas recicladas, ganó el primer puesto en una feria nacional de robótica escolar.' },
    partes: [
      'Un grupo de cinco estudiantes de grado décimo de un colegio público de Quibdó ganó el primer puesto en la feria nacional de robótica escolar con un sensor que mide el nivel del río Atrato y envía una alerta a los celulares de los vecinos cuando el agua sube demasiado.',
      'El aparato cabe en una caja de zapatos. Funciona con un panel solar pequeño, una tarjeta electrónica de bajo costo y un sensor de distancia que apunta al agua desde un puente. Cada diez minutos mide cuánto ha subido el río y, si pasa de una marca, manda un mensaje de texto a una lista de teléfonos. Según los estudiantes, todo costó menos de trescientos mil pesos, porque buena parte de las piezas salió de computadores dañados.',
      '«Cada año el río se mete a las casas de noche, cuando todos duermen. Queríamos que la gente tuviera una hora para sacar sus cosas», contó Daniela Palacios, de dieciséis años, la encargada de programar el aparato.',
      'El profesor de tecnología, Jhon Fredy Mosquera, explicó que el proyecto empezó como una tarea de clase hace dos años. «Al principio el sensor se mojaba y se apagaba. Lo rediseñaron cuatro veces», dijo.',
      'El jurado destacó que el sensor ya se probó durante tres meses en un barrio de la orilla, donde avisó a tiempo de dos crecientes. Con el premio, el colegio recibirá equipos para su laboratorio, y los estudiantes viajarán a una feria internacional el próximo año.',
      'La alcaldía anunció que estudiará instalar diez sensores como este en otros puntos del río. Los estudiantes, por su parte, quieren añadir una pantalla que muestre el nivel del agua en la plaza del barrio.',
    ],
  };
  const BIBLIOTECA = {
    forma: 'periodico', titulo: 'La biblioteca abrirá hasta las diez de la noche en época de exámenes',
    ficha: { medio: 'Vanguardia Escolar', fecha: 'Lunes 3 de noviembre', ciudad: 'Bucaramanga', seccion: 'Ciudad', bajada: 'La medida empieza la próxima semana y durará un mes.' },
    partes: [
      'La biblioteca pública del centro ampliará su horario hasta las diez de la noche durante noviembre, la época de exámenes finales de colegios y universidades.',
      'La directora explicó que muchos estudiantes no tienen en casa un lugar tranquilo ni buena conexión a internet. «En las tardes hay fila para entrar; con el nuevo horario, nadie tendrá que irse a la mitad de un repaso», dijo.',
      'Para la noche habrá vigilancia, café gratis y préstamo de computadores por turnos de dos horas. Las salas del segundo piso se reservarán para los grupos que necesiten estudiar en voz alta. Para entrar en la noche bastará con mostrar el carné del colegio o de la universidad. Si la medida funciona, la biblioteca estudiará mantenerla todo el año.',
    ],
  };
  const RESUMEN_SENSOR = {
    forma: 'periodico', titulo: 'Resumen para la cartelera',
    ficha: { medio: 'Cartelera del colegio', fecha: 'Viernes 17 de octubre', seccion: 'Lo que pasó esta semana' },
    partes: [
      'Cinco estudiantes de Quibdó crearon un sensor que mide el nivel del río Atrato.',
      'El sensor funciona con un panel solar y con piezas de computadores dañados.',
      'El aparato evita que el río se desborde.',
      'En las pruebas, avisó a tiempo de dos crecientes.',
      'La alcaldía ya instaló diez sensores en otros puntos del río.',
    ],
  };

  const l1 = Object.assign(leccion('icf-lc-literal-1', 'Datos e ideas del texto', [
    sc(6, 'Casi la mitad de la prueba se responde volviendo al texto. La primera habilidad es saber **qué dice**: sus datos, quién habla y cuál es la idea de cada párrafo.', { title: 'Volver al texto' }),
    sc(7, 'Antes de leer, el titular, la bajada y la sección de una noticia anuncian el tema. «Estudiantes crean un sensor…», en la sección de Educación, promete informar un logro.', { title: 'La ficha avisa' }),
    sc(7, 'Cada párrafo hace algo: da la noticia, explica cómo funciona algo, cita a alguien o anuncia lo que viene. Ponerle una etiqueta a cada uno arma el **esqueleto** del texto.', { title: 'El esqueleto' }),
    sc(7, 'Ejemplo: «El café se cultiva entre 1 200 y 2 000 metros» es un dato que el texto **dice**. «En la costa no se cultiva café» **se deduce**. «El café colombiano es el mejor» **no lo dice**, aunque suene bien.', { title: 'Dice, se deduce, no lo dice' }),
    sc(6, 'En una pregunta EXCEPTO, se busca cada opción en el texto. La que no aparece, o la que lo contradice, es la respuesta.', { title: 'La trampa del EXCEPTO' }),
  ], [
    x('lc-ritmo', 'Lee la noticia a tu ritmo y responde.', { doc: BIBLIOTECA, q: '¿Qué informa principalmente la noticia?',
      opciones: ['Que la biblioteca abrirá de noche durante los exámenes para que los estudiantes tengan dónde estudiar.', 'Que la biblioteca regala café a todos sus visitantes durante el año.', 'Que los estudiantes de Bucaramanga no tienen internet en sus casas.'], answer: 0,
      porque: { 1: 'El café es solo para la noche, en noviembre.', 2: 'Exagera: la directora habla de «muchos», no de todos.' } },
      'El titular y la primera oración dan la noticia: el nuevo horario en época de exámenes. El café y el internet son detalles que la explican.',
      'El titular y la primera oración casi siempre dicen la noticia; luego descarta lo que agranda un detalle.'),
    x('lc-titular', 'Arma un titular sin promesas de más. Sobran fichas.', { doc: SENSOR, casillas: ['Quiénes', 'Qué lograron'],
      answer: ['Cinco estudiantes de Quibdó', 'ganaron una feria con un sensor que avisa las crecientes'], extra: ['Todos los colegios del Chocó', 'acabaron con las inundaciones del Atrato'] },
      'La noticia habla de cinco estudiantes de un colegio y de un sensor que avisa; no dice que acabe con las inundaciones ni habla de todos los colegios.',
      'Desconfía de las fichas que agrandan: «todos» o «acabaron con» prometen más de lo que pasó.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: SENSOR,
      afirmacion: 'El aparato es sencillo y barato.', prueban: ['cabe en una caja de zapatos', 'costó menos de trescientos mil pesos'] },
      'Una oración da el tamaño (una caja de zapatos) y otra el precio (menos de trescientos mil pesos). Lo demás describe cómo funciona.',
      'Busca el párrafo que describe el aparato y marca lo que habla de su tamaño y de su precio.'),
    x('lc-esquema', 'Ponle un verbo a cada párrafo de la noticia. Sobra una ficha.', { doc: SENSOR,
      casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }, { parte: 4 }, { parte: 5 }],
      answer: ['da la noticia principal', 'describe cómo funciona el aparato', 'cita a una estudiante', 'cuenta cómo empezó el proyecto', 'dice qué destacó el jurado y qué ganaron', 'anuncia lo que viene'],
      extra: ['critica a la alcaldía'] },
      'La noticia va de lo más importante (el premio) a cómo funciona el aparato, la voz de Daniela, la historia del proyecto, el premio y lo que sigue. Nadie critica a la alcaldía.',
      'Una noticia pone lo más importante al principio. Lee la primera oración de cada párrafo y busca el verbo que dice qué hace.'),
    x('lc-voces', '¿Quién sostiene cada frase? Lleva cada una a su voz.', { doc: SENSOR,
      voces: [{ nombre: 'Daniela Palacios', rol: 'estudiante' }, { nombre: 'Jhon Fredy Mosquera', rol: 'profesor' }, { nombre: 'El jurado', rol: 'quien premió' }, { nombre: 'El periodista', rol: 'quien escribe' }],
      citas: [{ t: 'Queríamos que la gente tuviera una hora para sacar sus cosas.', de: 0 }, { t: 'Lo rediseñaron cuatro veces.', de: 1 }, { t: 'El sensor ya se probó durante tres meses.', de: 2 }, { t: 'El aparato cabe en una caja de zapatos.', de: 3 }] },
      'Las comillas con «contó» son de Daniela; las de «dijo», del profesor; «el jurado destacó» presenta la prueba de tres meses, y lo que no tiene dueño lo dice el periodista.',
      'Busca las comillas y los verbos como «contó», «dijo» o «destacó»: dicen de quién es cada idea. Lo que no tiene dueño es de quien escribe.'),
    x('lc-tijera', 'Este resumen para la cartelera tiene **dos** frases que la noticia no dice. Táchalas.', { doc: RESUMEN_SENSOR, sobran: ['evita que el río se desborde', 'ya instaló diez sensores'] },
      'El sensor avisa, no evita las crecientes, y la alcaldía solo anunció que estudiará instalar más. Las otras tres frases están en la noticia.',
      'Busca cada frase en la noticia y mira el verbo: ¿dice lo mismo o promete más de lo que pasó?'),
    x('lc-detective', 'Dice, se deduce o no lo dice. Marca las pistas y elige lo que **se puede deducir**.', { doc: SENSOR,
      pistas: ['una hora para sacar sus cosas', 'avisó a tiempo de dos crecientes'],
      conclusiones: ['Con el sensor, las familias pueden salvar sus cosas antes de que llegue el agua.', 'El sensor impide que el río se desborde.', 'El río Atrato solo crece durante el día.'], answer: 0,
      porque: { 1: 'El texto nunca dice eso: el sensor mide y avisa.', 2: 'Contradice a Daniela: el río se mete de noche.' } },
      'Daniela dice que querían dar una hora para sacar las cosas, y el jurado cuenta que el sensor avisó a tiempo: juntas, esas pistas permiten deducirlo.',
      'Junta lo que dice Daniela sobre para qué sirve el aviso con lo que pasó en las pruebas; descarta lo que el texto contradice.'),
  ]), { forma: 'periodico' });

  // ------------------------------------------------------------------------------------------ 2 · palabras y referencias
  const SALIDA = {
    forma: 'correo', titulo: 'Salida a Villa de Leyva: lo que hay que saber',
    ficha: { de: 'Profesora Adriana Gómez', para: 'Grado 11A y familias', asunto: 'Salida a Villa de Leyva: lo que hay que saber', fecha: 'Martes, 7:40', firma: 'Adriana Gómez, directora de grupo' },
    partes: [
      'Hola a todos:',
      'Les escribo para confirmar la salida pedagógica a Villa de Leyva, que será el viernes 21. Visitaremos el museo de fósiles y el observatorio (un lugar donde los muiscas medían el tiempo con piedras), dos lugares que hemos estudiado en ciencias. Los esperamos a las 5:30 de la mañana en la puerta principal del colegio; el bus sale a las 6:00 en punto, [[así que]] nadie podrá subir después de esa hora.',
      'El costo total es de 85 000 pesos. Quienes ya dieron el primer pago deben cancelar el saldo antes del miércoles 19. Ese dinero cubre el transporte, las entradas y el almuerzo; [[sin embargo]], cada estudiante debe llevar su propia merienda. Quien tenga dificultades para pagar puede hablar conmigo en privado: el colegio tiene un fondo para estos casos.',
      'Para el viaje, traigan ropa cómoda, gorra y bloqueador: en el desierto de la Candelaria el sol es fuerte. [[Además]], conviene llevar una chaqueta, [[porque]] en la tarde baja la temperatura. Los celulares están permitidos, pero el colegio no responde por ellos.',
      'El regreso está previsto para las siete de la noche. Si hay algún retraso en la carretera, les avisaré por el grupo de familias, para que nadie tenga que esperar en la calle.',
      'Les recuerdo que el permiso firmado es obligatorio. Sin él, el estudiante se queda en el colegio con otro grupo. Lo pueden enviar con su hijo o subirlo a la plataforma como «documento de salida».',
      'Cualquier duda, pueden escribirme a este correo. Gracias por su apoyo.',
    ],
  };
  const TORNEO = {
    forma: 'correo', titulo: 'Cambio en el torneo del sábado',
    ficha: { de: 'Entrenador Wilson Rentería', para: 'Equipo juvenil de baloncesto', asunto: 'Cambio en el torneo del sábado', fecha: 'Jueves, 18:15', firma: 'Wilson' },
    partes: [
      'Hola, equipo:',
      'El torneo del sábado no será en el coliseo del centro, porque lo están arreglando después del aguacero de la semana pasada. Jugaremos en la cancha cubierta del colegio San José, que queda a dos cuadras del parque.',
      'La hora no cambia: el primer partido empieza a las nueve, así que nos vemos allí a las ocho para calentar. Traigan el uniforme azul, porque el otro equipo juega de blanco, y no olviden la botella de agua. Los papás que quieran ir pueden entrar sin pagar; las graderías tienen techo. El bus del colegio saldrá del parque a las 7:30 para quienes no tengan cómo llegar.',
      'Si alguno no puede ir, avíseme hoy mismo para llamar a un suplente. ¡Nos vemos el sábado!',
    ],
  };
  const PERMISO_COMIC = {
    forma: 'comic', titulo: '¿Sin qué no se sube?', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'aula', gente: [{ x: 80, ropa: 'p', pelo: 'largo', gafas: true, cara: 'serio', brazos: 'senala' }, { x: 236, ropa: 'a', pelo: 'corto', cara: 'serio' }], cosas: [{ t: 'pizarra', x: 110, y: 14, w: 100, h: 50, texto: 'Viernes 21' }] },
        globos: [{ t: 'Lleven el permiso y la gorra. Sin él no pueden subir al bus.', quien: 0 }] },
      { esc: { lugar: 'aula', gente: [{ x: 80, ropa: 'p', pelo: 'largo', gafas: true, cara: 'serio' }, { x: 236, ropa: 'a', pelo: 'corto', cara: 'sorpresa', brazos: 'arriba' }] },
        globos: [{ t: '¿Sin la gorra no podemos subir?', quien: 1 }] },
      { esc: { lugar: 'aula', gente: [{ x: 80, ropa: 'p', pelo: 'largo', gafas: true, cara: 'feliz', brazos: 'pecho' }, { x: 236, ropa: 'a', pelo: 'corto', cara: 'feliz' }] },
        globos: [{ t: 'Ah, ya entendí.', quien: 1 }, { t: 'No, Juan: «él» es el permiso; la gorra sería «ella».', quien: 0 }] },
    ],
  };

  const l2 = Object.assign(leccion('icf-lc-literal-2', 'Palabras y referencias', [
    sc(6, 'Muchas preguntas piden el sentido de una palabra **en esa oración**. El diccionario da varias; el texto escoge una.', { title: 'La palabra en su lugar' }),
    sc(7, 'Ejemplo: «cancelar una cita» es anularla; «cancelar una deuda» es pagarla. Se prueba cada opción dentro de la oración y se queda la que no cambia el sentido.', { title: 'Probar en la oración' }),
    sc(7, 'Palabras como «este», «ella», «lo», «esas» o «él» **apuntan** a algo dicho antes. Para saber a qué, se busca hacia atrás lo que concuerda en género, número y sentido.', { title: 'Hilos hacia atrás' }),
    sc(7, 'Los conectores dicen cómo se unen dos ideas: «sin embargo» contrasta, «así que» saca una consecuencia, «porque» da la causa y «además» suma.', { title: 'Bisagras entre ideas' }),
    sc(6, 'Los signos también hablan: las comillas citan o presentan un nombre, los paréntesis aclaran y los dos puntos anuncian una explicación.', { title: 'Lo que hacen los signos' }),
  ], [
    x('lc-ritmo', 'Lee el correo a tu ritmo y responde.', { doc: TORNEO, q: '¿Para qué escribe principalmente el entrenador?',
      opciones: ['Para avisar que el torneo cambia de lugar y dar las indicaciones de ese día.', 'Para contar que el coliseo se dañó con un aguacero.', 'Para pedir que el equipo compre un uniforme azul.'], answer: 0,
      porque: { 1: 'El aguacero explica el cambio, pero no es el propósito del correo.', 2: 'Pide traer el uniforme, no comprarlo.' } },
      'El correo avisa del cambio de cancha y da hora, uniforme y qué hacer si alguien no puede ir. El aguacero es la causa del cambio, no el propósito.',
      'Piensa en lo que cambió y en lo que pide el entrenador; el aguacero y el uniforme son partes, no el propósito de todo el correo.'),
    x('lc-lupa', '¿Qué quiere decir «cancelar el saldo» en este correo?', { doc: SALIDA, frase: 'Quienes ya dieron el primer pago deben cancelar el saldo antes del miércoles 19.', palabra: 'cancelar el saldo',
      opciones: ['pagar lo que falta del costo', 'anular la inscripción al viaje', 'pedir que devuelvan el dinero'], answer: 0 },
      'Quienes ya dieron un primer pago tienen que completar el resto: «cancelar» aquí es pagar, no anular.',
      'Fíjate en quiénes deben hacerlo: los que ya dieron el primer pago. ¿Qué les queda por hacer con el dinero?'),
    x('lc-voces', '¿A qué apunta cada palabra en negrilla? Lleva cada frase a su lugar.', { doc: SALIDA,
      voces: [{ nombre: 'el permiso firmado', rol: 'documento' }, { nombre: 'los celulares', rol: 'objetos' }, { nombre: 'el museo y el observatorio', rol: 'lugares' }, { nombre: 'los 85 000 pesos', rol: 'dinero' }],
      citas: [{ t: '«**Sin él**, el estudiante se queda en el colegio.»', de: 0 }, { t: '«El colegio no responde por **ellos**.»', de: 1 }, { t: '«**dos lugares** que hemos estudiado en ciencias»', de: 2 }, { t: '«**Ese dinero** cubre el transporte.»', de: 3 }] },
      '«Él» es masculino y singular: el permiso. «Ellos», plural, son los celulares. Los «dos lugares» son el museo y el observatorio, y «ese dinero», el costo del viaje.',
      'Para cada palabra, mira la oración anterior y busca lo que concuerda en género y número y tiene sentido en la frase.'),
    x('lc-puente', 'Lleva cada conector a su unión en el correo. Sobran dos.', { doc: SALIDA, extra: ['por ejemplo', 'mientras'] },
      'Que nadie suba tarde resulta de la hora fija («así que»); llevar merienda choca con que el almuerzo esté pagado («sin embargo»); la chaqueta se suma («además») y el frío es la causa («porque»).',
      'Antes de mirar las fichas, di qué hace la segunda idea en cada unión: ¿resulta de la primera, choca con ella, se suma o la explica?'),
    x('lc-esquema', 'Cada signo hace un trabajo en el correo. Pon el suyo. Sobra una ficha.', { doc: SALIDA,
      casillas: [{ parte: 1, rotulo: 'los paréntesis' }, { parte: 3, rotulo: 'los dos puntos' }, { parte: 5, rotulo: 'las comillas' }],
      answer: ['aclaran qué es un lugar', 'anuncian la razón de lo que se pide', 'presentan el nombre de un archivo'], extra: ['citan las palabras de otra persona'] },
      'Los paréntesis explican qué es el observatorio; los dos puntos anuncian por qué hay que llevar gorra y bloqueador, y las comillas dan el nombre con que se sube el permiso.',
      'Mira qué queda dentro de cada signo o después de él, y pregúntate si aclara, explica o nombra. En este correo nadie más habla.'),
    x('lc-vineta', 'Completa el último globo: ¿qué le responde la profesora a Juan?', { modo: 'globo', doc: PERMISO_COMIC, vineta: 2, globo: 1,
      opciones: ['No, Juan: «él» es el permiso; la gorra sería «ella».', 'Sí: sin gorra nadie sube al bus.', 'No: lo que necesitan para subir es la merienda.'], answer: 0,
      porque: { 1: '«Él» es masculino y la gorra es femenina: no concuerdan.', 2: 'La merienda ni siquiera se nombró.' } },
      '«Él» es masculino y singular, como «el permiso»; «la gorra» es femenina. Juan unió la palabra con lo que no concuerda.',
      'Mira si la palabra que apunta es masculina o femenina, y busca hacia atrás el objeto que concuerda con ella.'),
    x('lc-detective', 'Camilo pagó todo, trajo gorra y permiso, y llegó a las 6:10. Marca la pista y elige qué pasará.', { doc: SALIDA,
      pistas: ['el bus sale a las 6:00 en punto'],
      conclusiones: ['Se quedará sin viajar, porque el bus ya habrá salido.', 'Viajará, porque ya pagó todo.', 'Lo esperarán en la puerta hasta que llegue.'], answer: 0,
      porque: { 1: 'Pagar no cambia la hora de salida del bus.', 2: 'El correo dice lo contrario.' } },
      'El correo dice que el bus sale a las 6:00 en punto y que nadie podrá subir después. Camilo llegó diez minutos tarde.',
      'Pon a prueba cada opción con la oración que habla de la hora del bus: ¿cuál resiste?'),
  ]), { forma: 'correo' });

  // ---------------------------------------------------------------------------------------------------- evaluación
  const MURALES = {
    id: 'icf-murales', title: 'Las paredes que cuentan el barrio',
    paras: [
      'Hace diez años, la calle principal del barrio era una fila de muros grises con avisos de «se vende» y grafitis sin firma. Hoy, los buses turísticos se detienen allí para que los visitantes fotografíen más de cuarenta murales pintados por artistas del sector. Lo que empezó como una jornada de limpieza organizada por la junta de acción comunal se convirtió en uno de los recorridos más visitados de la ciudad.',
      'Los murales no son decoración al azar. Cada uno cuenta un episodio de la historia del barrio: la llegada de las primeras familias desplazadas del campo, la construcción del acueducto comunitario con trabajo de los propios vecinos, los partidos de fútbol en el potrero que hoy es una cancha. «Pintar es nuestra manera de que no se olvide lo que costó levantar esto», explica Yeison Mosquera, uno de los artistas.',
      'El recorrido trajo beneficios visibles. Abrieron cafeterías y tiendas de recuerdos, varios jóvenes trabajan como guías y algunos artistas reciben encargos de otras ciudades. La junta calcula que unas trescientas personas obtienen hoy algún ingreso relacionado con los visitantes, y que la calle es más segura porque siempre hay gente en ella.',
      'Sin embargo, no todos están contentos. Algunos vecinos se quejan del ruido, de la basura y de los visitantes que toman fotos de sus casas sin pedir permiso. Otros temen que el éxito haga subir los arriendos y que las familias de siempre terminen yéndose, como ha ocurrido en barrios de otras ciudades que se pusieron de moda.',
      'Para evitarlo, la junta propuso reglas: horarios para los recorridos, guías obligatorios del propio barrio y un aporte de cada visitante para mantener los murales y apoyar a las familias con arriendos más altos. La propuesta todavía se discute, pero deja clara una idea: un barrio puede abrir sus paredes al turismo sin dejar de pertenecer a quienes lo construyeron.',
    ],
  };
  const Q = preg(MURALES, 'lectura');
  const TREN = {
    forma: 'periodico', titulo: 'El tren de cercanías tendrá dos estaciones nuevas',
    ficha: { medio: 'Diario de la Sabana', fecha: 'Miércoles 12 de marzo', ciudad: 'Mosquera', seccion: 'Región' },
    partes: [
      'El tren que une a los municipios de la Sabana con Bogotá tendrá dos estaciones nuevas dentro de tres años.',
      'Según la empresa, el viaje durará cuarenta minutos, la mitad de lo que hoy tarda un bus en hora pico.',
      'Los vecinos de las nuevas estaciones temen que suban los arriendos.',
    ],
  };
  const CELULARES = {
    forma: 'periodico', titulo: 'Un colegio pide guardar el celular durante las clases',
    ficha: { medio: 'El Diario Escolar', fecha: 'Lunes 2 de junio', ciudad: 'Pereira', seccion: 'Educación' },
    partes: [
      'Desde este mes, un colegio de Pereira pide guardar los celulares durante las clases.',
      '«En dos semanas, la atención mejoró», aseguró el rector.',
      'Una estudiante de once opinó lo contrario: «Lo usábamos para buscar palabras en el diccionario».',
      'Los expertos consultados por este diario creen que todavía es pronto para medir los resultados.',
    ],
  };
  const CANCHA_CORREO = {
    forma: 'correo', titulo: 'Préstamo de la cancha',
    ficha: { de: 'Junta de acción comunal', para: 'Equipo Los Halcones', asunto: 'Préstamo de la cancha', fecha: 'Viernes, 17:20', firma: 'La junta' },
    partes: [
      'Hola, Halcones:',
      'La junta aprobó prestarles la cancha los domingos. Les pedimos que la dejen limpia y que entreguen la llave al celador; él la guardará durante la semana.',
    ],
  };
  const REUNION = {
    forma: 'correo', titulo: 'Reunión de padres',
    ficha: { de: 'Coordinación académica', para: 'Familias de grado 10', asunto: 'Reunión de padres del jueves', fecha: 'Lunes, 8:00', firma: 'Coordinación académica' },
    partes: [
      'Estimadas familias:',
      'La reunión será el jueves a las seis de la tarde, [[porque]] muchos padres trabajan en la mañana.',
      'Hablaremos de las notas del periodo; [[además]], presentaremos el plan de la salida.',
      'El salón es pequeño, [[por eso]] pedimos que asista un solo acudiente por estudiante.',
    ],
  };

  return mundo('icf-lc-literal', 'Lo que Dice el Texto', 'lectura', [l1, l2], [
    ['icf-lc-literal-1', 'La idea central reúne lo que dicen todos los párrafos, sin quedarse en un detalle.',
      Q('¿Cuál de los siguientes enunciados resume mejor el texto?', ['Los murales atraen muchos turistas, pero la basura es el mayor problema del barrio', 'Un barrio convirtió sus muros en un recorrido turístico que trae beneficios y tensiones, y busca reglas para seguir siendo de sus vecinos', 'Los artistas del barrio reciben encargos de otras ciudades', 'Las juntas de acción comunal organizan jornadas de limpieza'], 1,
        'El texto recorre el origen de los murales, su sentido, sus beneficios, las quejas y la propuesta de reglas. Las demás opciones toman un solo detalle de un párrafo.',
        'El resumen tiene que valer para el principio y el final del texto, no solo para un párrafo.')],
    ['icf-lc-literal-1', 'Una afirmación se prueba con la oración que da el dato.',
      x('lc-evidencia', 'Toca la oración que **prueba** la afirmación.', { doc: TREN, afirmacion: 'El tren ahorrará tiempo a los viajeros.', prueban: ['la mitad de lo que hoy tarda'] },
        'La segunda oración compara: cuarenta minutos en tren frente al doble en bus. El temor por los arriendos no habla del tiempo.',
        'Busca la oración que compara la duración del viaje con lo que se tarda hoy.')],
    ['icf-lc-literal-1', 'Comillas y verbos como «aseguró» u «opinó» dicen quién sostiene cada idea.',
      x('lc-voces', '¿Quién sostiene cada idea? Lleva cada frase a su voz.', { doc: CELULARES,
        voces: [{ nombre: 'El rector', rol: 'directivo' }, { nombre: 'Una estudiante de once', rol: 'en contra' }, { nombre: 'Los expertos', rol: 'consultados' }],
        citas: [{ t: 'En dos semanas, la atención mejoró.', de: 0 }, { t: 'Lo usábamos para buscar palabras en el diccionario.', de: 1 }, { t: 'Todavía es pronto para medir los resultados.', de: 2 }] },
        '«Aseguró el rector» presenta la primera idea; «opinó lo contrario» y las comillas, la de la estudiante; «creen» presenta la de los expertos.',
        'Busca el verbo de decir que acompaña cada idea: aseguró, opinó o creen. Él dice de quién es.')],
    ['icf-lc-literal-2', 'Una referencia se entiende buscando hacia atrás lo que concuerda con ella.',
      Q('En el párrafo 5, la expresión «para evitarlo» se refiere a evitar que:', ['Los buses turísticos dejen de llegar', 'Las familias de siempre tengan que irse del barrio', 'Los artistas pinten nuevos murales', 'La junta pierda el control de la cancha'], 1,
        'El párrafo anterior termina con el temor de que suban los arriendos y las familias se vayan; las reglas buscan evitar eso.',
        'Lee la última idea del párrafo 4: «lo» recoge lo que se acaba de decir.')],
    ['icf-lc-literal-2', 'Un pronombre apunta a lo que concuerda y tiene sentido en la oración.',
      x('lc-lupa', '¿Qué guardará el celador? Elige lo que quiere decir «la guardará».', { doc: CANCHA_CORREO, frase: 'Les pedimos que la dejen limpia y que entreguen la llave al celador; él la guardará durante la semana.', palabra: 'la guardará',
        opciones: ['guardará la llave', 'guardará la cancha', 'guardará la basura'], answer: 0 },
        'El celador recibe la llave y la guarda: lo último femenino que se nombró antes de «él» es la llave. La cancha no se guarda en un bolsillo.',
        'Busca lo último femenino y singular que se nombró antes, y prueba si tiene sentido que el celador lo guarde.')],
    ['icf-lc-literal-2', 'El conector dice qué hace la segunda idea: causa, suma o consecuencia.',
      x('lc-puente', 'Lleva cada conector a su unión. Sobran dos.', { doc: REUNION, extra: ['sin embargo', 'por ejemplo'] },
        'Que muchos trabajen en la mañana es la causa de la hora («porque»); el plan de la salida se suma a las notas («además»), y pedir un solo acudiente resulta del salón pequeño («por eso»).',
        'En cada unión, pregúntate si la segunda idea explica la primera, se le suma o resulta de ella.')],
  ]);
})());
