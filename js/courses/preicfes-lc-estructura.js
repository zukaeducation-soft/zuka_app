// Preicfes · Lectura Crítica · mundo 2 «Cómo se Arma un Texto» (spec 2026-11-25-preicfes-estructura; rehecho con la spec
// 2026-12-05-lectura-creativa): función de los párrafos en un blog, conectores en un folleto y voces en una entrevista. Siete
// juegos lc- distintos por lección, el primero «Lee a tu ritmo»; la evaluación conserva una pregunta A–D por lección sobre otro
// texto y suma dos juegos. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  // ------------------------------------------------------------------------------------------------ 1 · función de cada párrafo
  const BLOG = {
    forma: 'blog', titulo: 'Por qué dejé de comprar ropa rápida',
    ficha: { blog: 'Closet en pausa', autor: 'Valentina Ortiz', fecha: 'Domingo 9 de marzo', etiquetas: ['moda', 'consumo', 'agua'], comentarios: 18, megusta: 214 },
    partes: [
      'Hace un año, mi closet no cerraba. Cada mes compraba dos o tres camisetas baratas en el centro comercial, me las ponía un par de veces y las olvidaba en el fondo de un cajón. Me encantaba estrenar los viernes. Pensaba que así estaba a la moda.',
      'Después supe que eso tiene un nombre: moda rápida. Es la ropa que se diseña, se fabrica y se vende en pocas semanas, a precios muy bajos, para que la cambiemos pronto por la colección siguiente.',
      'Según un informe ambiental, para fabricar una sola camiseta de algodón se gastan unos 2 700 litros de agua, lo que una persona bebe en dos años y medio. Si la uso tres veces y la boto, es como abrir la ducha y salir del baño sin bañarme.',
      'Mi primo Andrés dice que exagero. «La ropa barata es la única que muchos podemos pagar», me dijo el domingo. Tiene razón en algo: no todo el mundo puede gastar en una chaqueta de marca.',
      'Sin embargo, dejar la moda rápida no es comprar caro. Este año compré solo tres prendas, dos de ellas en una tienda de segunda mano del barrio, y gasté menos que antes. Doña Marta, la dueña, me contó que muchas prendas le llegan con la etiqueta puesta.',
      'Si quieren probar, empiecen por algo pequeño. Antes de comprar, pregúntense si se pondrían esa prenda treinta veces. Si la respuesta es no, déjenla en el gancho. Y si ya tienen ropa que no usan, cámbienla con sus amigos: es la forma más barata de estrenar.',
    ],
  };
  const CELULAR_BLOG = {
    forma: 'blog', titulo: 'Lo que aprendí al estudiar con el celular en otro cuarto',
    ficha: { blog: 'Apuntes de once', autor: 'Camila Rojas', fecha: 'Jueves 12 de junio', etiquetas: ['estudio', 'celular'], comentarios: 9, megusta: 87 },
    partes: [
      'Durante el primer periodo saqué dos en química y no entendía por qué. Estudiaba tres horas cada tarde, o eso creía.',
      'Un día anoté cada vez que miraba el celular: fueron cuarenta y dos veces en una sola tarde. Cada mirada duraba poco, pero después me costaba varios minutos volver a lo que estaba leyendo.',
      'Entonces hice una prueba sencilla. Dejé el celular cargando en la sala y me senté a estudiar con un reloj de cocina. Trabajaba veinticinco minutos y descansaba cinco.',
      'Al principio sentía que me estaba perdiendo de algo. A la segunda semana ya no lo extrañaba, y terminaba las tareas en la mitad del tiempo.',
      'En el segundo periodo saqué cuatro. No me volví más inteligente de un día para otro: solo dejé de partir mi atención en pedazos.',
    ],
  };
  const BIBLIO_BLOG = {
    forma: 'blog', titulo: 'Por qué volví a la biblioteca del barrio',
    ficha: { blog: 'Desde la esquina', autor: 'Samuel Díaz', fecha: 'Martes 4 de febrero', etiquetas: ['estudio', 'barrio'], comentarios: 5, megusta: 42 },
    partes: [
      'La biblioteca del barrio se convirtió en mi lugar favorito para estudiar. Allí hay silencio, buena luz y mesas grandes. Las paredes están pintadas de un verde muy bonito.',
      'También tienen internet gratis y libros que en mi casa no tengo. La bibliotecaria me ayuda a buscar lo que necesito. El edificio queda al lado de una panadería que vende pan de bono. Por eso ahora hago allí casi todas mis tareas.',
    ],
  };

  const l1 = Object.assign(leccion('icf-lc-estructura-1', 'Función de cada párrafo', guion(
    ['Todo párrafo trabaja', 'Un párrafo recuerda, define, da un dato, presenta lo que piensa otro, le responde o recomienda. Su oficio se ve frente a los demás.'],
    ['Las primeras palabras', '«Después supe», «Sin embargo» o «Si quieren probar» anuncian lo que viene.'],
    ['Sostener o adornar', 'Un dato que prueba la idea la sostiene; un detalle bonito que no prueba nada solo adorna.'],
    ['Función no es tema', 'Dos párrafos pueden hablar del mismo tema y hacer cosas distintas: uno objeta y el otro responde.']), [
    x('lc-ritmo', 'Lee la entrada del blog a tu ritmo y responde.', { doc: CELULAR_BLOG, q: '¿Cuál es la idea central de la entrada?',
      opciones: ['Que estudiar sin el celular cerca le ayudó a concentrarse y a mejorar sus notas.', 'Que un reloj de cocina es el mejor invento para estudiar química.', 'Que nadie debería tener celular antes de terminar el colegio.'], answer: 0,
      porque: { 1: 'El reloj es solo la herramienta de la prueba que hizo.', 2: 'Exagera: la autora habla de su experiencia, no de prohibirlo a todos.' } },
      'La entrada cuenta un problema (las malas notas), lo que lo causaba (mirar el celular), la prueba que hizo y el resultado: con el celular lejos se concentró y mejoró.',
      'Piensa en cómo empieza y cómo termina la entrada: lo que cambió entre el primer periodo y el segundo es la idea central.'),
    x('lc-esquema', 'Ponle a cada párrafo del blog su oficio. Sobra una ficha.', { doc: BLOG,
      casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }, { parte: 4 }, { parte: 5 }],
      answer: ['recuerda cómo compraba antes', 'define qué es la moda rápida', 'da un dato y lo compara', 'presenta la objeción de otro', 'responde a esa objeción', 'recomienda qué hacer'],
      extra: ['cuenta la historia de una fábrica'] },
      'El blog va de la experiencia de la autora a la definición, al dato del agua con su comparación, a la objeción del primo, a la respuesta y al consejo final. Nadie cuenta la historia de una fábrica.',
      'Lee solo las primeras palabras de cada párrafo: «Hace un año», «eso tiene un nombre», «Según un informe», «dice que exagero», «Sin embargo» y «Si quieren probar».'),
    x('lc-ordena', 'Se desordenaron los párrafos del blog. El primero está en su puesto: ordena los demás.', { doc: BLOG, fija: [0] },
      'Primero el recuerdo; luego el nombre de lo que hacía, el dato que muestra el problema, la objeción del primo, la respuesta que empieza con «Sin embargo» y el consejo.',
      'Busca las palabras que miran hacia atrás: «eso tiene un nombre» recoge lo anterior, «dice que exagero» responde a un dato y «Sin embargo» contesta a alguien.'),
    x('lc-tijera', 'La idea de esta entrada es que la biblioteca es un buen lugar para estudiar. Tacha las **dos** oraciones que solo adornan.', { doc: BIBLIO_BLOG,
      sobran: ['pintadas de un verde', 'panadería que vende pan de bono'] },
      'El silencio, la luz, el internet, los libros y la ayuda de la bibliotecaria prueban que es buen lugar para estudiar. El color de las paredes y la panadería del lado son detalles que no prueban nada.',
      'Pregunta a cada oración: si la quito, ¿la idea pierde una razón? Las que no quitan ninguna razón solo adornan.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: BLOG,
      afirmacion: 'La ropa de moda rápida se usa poco antes de dejarla.', prueban: ['me las ponía un par de veces', 'para que la cambiemos pronto'] },
      'La autora cuenta que se ponía las camisetas un par de veces, y la definición dice que esa ropa se vende para cambiarla pronto. El dato del agua habla del costo, no del uso.',
      'Busca dónde se habla de cuántas veces se usa una prenda o de cuánto dura antes de cambiarla.'),
    x('lc-detective', '¿Para qué cuenta la autora lo que piensa su primo? Marca las pistas y elige.', { doc: BLOG,
      pistas: ['Tiene razón en algo', 'dejar la moda rápida no es comprar caro'],
      conclusiones: ['Para presentar una objeción y responderla antes de dar su consejo.', 'Para mostrar que su primo sabe más de ropa que ella.', 'Para cambiar de tema y hablar de su familia.'], answer: 0,
      porque: { 1: 'La autora le da razón solo «en algo» y luego le responde.', 2: 'El párrafo sigue hablando de la moda rápida, no de la familia.' } },
      'La autora concede que la ropa barata es la que muchos pueden pagar, y enseguida responde que dejar la moda rápida no es comprar caro. Contar la objeción le sirve para contestarla.',
      'Lee el párrafo del primo junto con el que sigue: mira qué concede la autora y qué dice después de «Sin embargo».'),
    x('lc-voces', '¿Quién sostiene cada idea? Lleva cada frase a su voz.', { doc: BLOG,
      voces: [{ nombre: 'Valentina', rol: 'autora del blog' }, { nombre: 'Andrés', rol: 'su primo' }, { nombre: 'Doña Marta', rol: 'tienda de segunda mano' }, { nombre: 'Un informe', rol: 'fuente del dato' }],
      citas: [{ t: 'Dejar la moda rápida no es comprar caro.', de: 0 }, { t: 'La ropa barata es la única que muchos podemos pagar.', de: 1 }, { t: 'Muchas prendas llegan con la etiqueta puesta.', de: 2 }, { t: 'Una camiseta de algodón gasta unos 2 700 litros de agua.', de: 3 }] },
      'Las comillas son de Andrés; «me contó» presenta lo de doña Marta; «según un informe» da el dato del agua, y la respuesta a la objeción es de la autora.',
      'Busca la marca que acompaña cada idea: comillas, «me contó» o «según». Lo que no tiene marca lo afirma quien escribe el blog.'),
  ]), { forma: 'blog' });

  // ------------------------------------------------------------------------------------------------ 2 · conectores y relaciones
  const FOLLETO = {
    forma: 'folleto', titulo: 'Tu celular viejo vale oro',
    ficha: { lema: 'Lo que guardas en el cajón puede volver a servir', icono: 'celular', contacto: 'Consejo estudiantil · Sala 12 · Recreo de las diez' },
    partes: [
      { sub: '¿Qué pasa?', icono: 'alerta', t: 'Casi todas las casas tienen un celular viejo guardado en un cajón. Parece inofensivo; [[no obstante]], dentro de cada aparato hay metales como el oro, el cobre y el cobalto, que se sacan de minas y se agotan.' },
      { sub: '¿Por qué importa?', icono: 'gota', t: 'Cuando un celular termina en la basura, su batería puede soltar sustancias tóxicas que llegan al suelo y al agua, [[ya que]] los rellenos sanitarios no están hechos para ese tipo de residuos. [[Por lo tanto]], botarlo con el resto de la basura es la peor opción.' },
      { sub: '¿Qué proponemos?', icono: 'check', t: 'El consejo estudiantil pondrá una caja de recolección en la portería durante todo octubre. Los aparatos irán a una empresa autorizada que separa sus piezas y recupera los metales. [[Además]], el curso que más celulares reúna ganará una salida pedagógica.' },
      { sub: 'Antes de traerlo', icono: 'mano', t: 'Puedes traer celulares, cargadores y audífonos, aunque no funcionen. La caja no recibe pilas sueltas ni bombillos: para ellos hay otros puntos en la ciudad. [[Ahora bien]], antes de entregar tu celular, borra tus fotos y tus datos y saca la tarjeta SIM. La empresa recicla el aparato, pero no se encarga de la información que dejes en él.' },
      { sub: 'En pocas palabras', icono: 'estrella', t: '[[En resumen]], un celular en un cajón no le sirve a nadie, y en la basura hace daño. En la caja de la portería vuelve a ser útil.' },
    ],
  };
  const BICI_FOLLETO = {
    forma: 'folleto', titulo: 'Semana de la bici al colegio',
    ficha: { lema: 'Que la portería se llene de bicicletas', icono: 'estrella', contacto: 'Coordinación de convivencia' },
    partes: [
      { sub: 'La idea', icono: 'megafono', t: 'Del 14 al 18 de marzo, el colegio invita a todos los estudiantes a llegar en bicicleta. Queremos que la portería se llene de bicis en lugar de carros.' },
      { sub: 'Por qué', icono: 'corazon', t: 'Pedalear veinte minutos en la mañana despierta el cuerpo antes de clase. Además, cada bici que llega es un carro menos en la fila de la entrada, donde cada mañana se forma un trancón.' },
      { sub: 'Cómo', icono: 'pin', t: 'Habrá parqueadero vigilado en la cancha cubierta y un taller gratis para inflar llantas y ajustar frenos. Quienes no tengan bicicleta pueden pedir una prestada en la biblioteca, con el carné del colegio.' },
      { sub: 'Cuidado', icono: 'alerta', t: 'El casco es obligatorio. Por eso, el lunes en el primer descanso, la Policía de Tránsito dará una charla corta sobre cómo circular por la ciclorruta.' },
      { sub: 'Premio', icono: 'check', t: 'El curso con más estudiantes en bici durante la semana ganará una mañana de deporte en el parque.' },
    ],
  };
  const CADENA = {
    forma: 'folleto', titulo: '¿Por qué se inunda la calle del colegio?',
    ficha: { lema: 'Una bolsa en el piso es el primer paso', icono: 'gota', contacto: 'Grupo ambiental del colegio' },
    partes: [
      { icono: 'mano', t: 'Todo empieza con un empaque: alguien deja una bolsa o un vaso desechable tirado en la calle.' },
      { icono: 'gota', t: 'Luego llega el primer aguacero, y el agua arrastra esa basura hasta la alcantarilla de la esquina.' },
      { icono: 'alerta', t: 'Como cientos de empaques llegan al mismo lugar, la alcantarilla se tapa y el agua ya no tiene por dónde salir.' },
      { icono: 'casa', t: 'Por eso, cada vez que llueve fuerte, la calle del colegio se convierte en un río.' },
      { icono: 'check', t: 'La cadena se rompe en el primer paso: si cada empaque va a la caneca, el agua vuelve a correr.' },
    ],
  };
  const yo = (o = {}) => ({ x: 150, ropa: 'c', pelo: 'corto', pc: 4, ...o });
  const CEL_COMIC = {
    forma: 'comic', titulo: 'El viaje del celular viejo', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'casa', gente: [yo({ cara: 'feliz', brazos: 'senala' })], cosas: [{ t: 'caja', x: 250, y: 118 }, { t: 'celular', x: 250, y: 92 }] },
        globos: [{ t: '¡Listo! Este celular viejo, a la basura.', quien: 0 }] },
      { esc: { lugar: 'calle', cosas: [{ t: 'caja', x: 160, y: 112, s: 1.3 }, { t: 'nube', x: 90, y: 36 }] },
        globos: [{ t: 'En el relleno, la batería se rompe y suelta un líquido tóxico.', tipo: 'cartucho' }] },
      { esc: { lugar: 'rio', gente: [yo({ cara: 'sorpresa', brazos: 'arriba' })], cosas: [{ t: 'signo', x: 262, y: 70, texto: '!' }] },
        globos: [{ t: 'Meses después, el agua de la quebrada ya no se puede tomar.', tipo: 'cartucho' }, { t: '¿Eso salió de mi celular?', quien: 0 }] },
    ],
  };

  const l2 = Object.assign(leccion('icf-lc-estructura-2', 'Conectores y relaciones', guion(
    ['Bisagras', '«No obstante» opone; «ya que» da la causa; «por lo tanto», la consecuencia; «además» suma; «en resumen» recoge.'],
    ['Causa o consecuencia', '«Ya que» y «porque» van antes de la causa; «por eso» y «por lo tanto», antes de lo que resulta.'],
    ['Matizar', '«Ahora bien» no niega lo anterior: le pone un límite.'],
    ['Una cadena', 'Cuando cada hecho causa el siguiente, el orden del texto es el orden de las causas.']), [
    x('lc-ritmo', 'Lee el folleto a tu ritmo y responde.', { doc: BICI_FOLLETO, q: '¿Cuál es el propósito principal del folleto?',
      opciones: ['Invitar a los estudiantes a llegar en bicicleta durante una semana y explicar cómo hacerlo.', 'Vender cascos y bicicletas a los estudiantes del colegio.', 'Informar que los carros quedan prohibidos para siempre en el colegio.'], answer: 0,
      porque: { 1: 'El folleto presta bicicletas y repara llantas gratis: no vende nada.', 2: 'Exagera: habla de una semana y no prohíbe los carros.' } },
      'El título, el lema y la primera sección invitan a llegar en bici; las demás explican por qué, cómo, qué cuidado tener y qué se gana.',
      'Un folleto casi siempre dice en el título y en la primera sección qué quiere que hagas; lo demás lo explica.'),
    x('lc-lupa', 'En el folleto, ¿qué quiere decir «Ahora bien»?', { doc: FOLLETO,
      frase: 'Ahora bien, antes de entregar tu celular, borra tus fotos y tus datos y saca la tarjeta SIM.', palabra: 'Ahora bien',
      opciones: ['pero hay que tener en cuenta algo', 'por esa razón', 'por ejemplo'], answer: 0,
      porque: { 1: 'Borrar los datos no resulta de lo anterior: es un cuidado que se añade.', 2: 'Lo que sigue no es un caso de lo anterior.' } },
      'Antes se dijo que puedes traer el celular; «Ahora bien» no lo niega, pero pone una condición: borra primero tus datos.',
      'Pon cada opción en lugar de la expresión y mira si la oración sigue diciendo lo mismo frente a la anterior.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: FOLLETO,
      afirmacion: 'Entregar el celular no basta: hay algo que le toca hacer a cada estudiante.', prueban: ['borra tus fotos y tus datos', 'no se encarga de la información'] },
      'Una oración pide borrar fotos y datos y la otra explica por qué: la empresa no se encarga de la información. El límite que pone «Ahora bien» no borra la invitación.',
      'Busca la sección que habla de lo que debes hacer antes de traer tu celular y lo que la empresa no hace.'),
    x('lc-vineta', 'A la historia le falta una viñeta. Elige la que une lo que hizo el muchacho con lo que pasó al final.', { modo: 'falta', doc: CEL_COMIC, vineta: 1,
      opciones: [CEL_COMIC.partes[1],
        { esc: { lugar: 'oficina', cosas: [{ t: 'celular', x: 160, y: 100, s: 1.3 }, { t: 'lupa', x: 220, y: 90 }] }, globos: [{ t: 'Una empresa autorizada separa las piezas y recupera los metales.', tipo: 'cartucho' }] },
        { esc: { lugar: 'tienda', gente: [yo({ x: 170, cara: 'feliz' })], cosas: [{ t: 'celular', x: 240, y: 96 }] }, globos: [{ t: 'Al otro día, el muchacho se compra un celular nuevo.', tipo: 'cartucho' }] }], answer: 0,
      porque: { 1: 'Si el celular hubiera ido a la empresa, el agua no se habría dañado.', 2: 'Comprar otro celular no explica por qué se dañó la quebrada.' } },
      'Botar el celular es la causa; el agua dañada, la consecuencia. En medio falta el paso que las une: en el relleno la batería se rompe y suelta lo que la contamina.',
      'Mira qué cambia entre la primera viñeta y la última y pregúntate qué tuvo que pasar en el camino.'),
    x('lc-puente', 'Lleva cada conector a su unión. Sobran dos.', { doc: FOLLETO, extra: ['por ejemplo', 'a menos que'] },
      'Que los metales se agoten choca con «parece inofensivo» («no obstante»); los rellenos explican el daño («ya que»); de ahí resulta que botarlo es lo peor («Por lo tanto»); el premio se suma («Además»); el cuidado de los datos limita la invitación («Ahora bien») y el final recoge todo («En resumen»).',
      'Antes de mover una ficha, di qué hace la segunda idea: ¿choca, explica la causa, resulta, suma, pone un límite o recoge?'),
    x('lc-ordena', 'Se desordenaron los pasos del folleto. El primero está en su puesto: arma la cadena de causas.', { doc: CADENA, fija: [0] },
      'Cada paso causa el siguiente: el empaque en la calle, el aguacero que lo arrastra, la alcantarilla tapada, la calle inundada y, al final, cómo romper la cadena.',
      'Busca las palabras que encadenan: «Luego», «Como…», «Por eso». El último paso propone cómo cortar la cadena.'),
    x('lc-detective', 'Marca las pistas. Según el folleto, la caja recibe todo esto, **EXCEPTO**:', { doc: FOLLETO,
      pistas: ['no recibe pilas sueltas ni bombillos', 'aunque no funcionen'],
      conclusiones: ['Pilas sueltas de linternas y controles.', 'Celulares que ya no prenden.', 'Cargadores y audífonos viejos.'], answer: 0,
      porque: { 1: 'El folleto acepta los celulares «aunque no funcionen».', 2: 'Los cargadores y los audífonos aparecen en la lista de lo que puedes traer.' } },
      'Las pilas aparecen en el folleto, pero para decir que la caja no las recibe. Los celulares dañados, los cargadores y los audífonos sí se reciben.',
      'En un EXCEPTO, una palabra puede aparecer en el texto y aun así ser la respuesta: mira si el folleto la acepta o la niega.'),
  ]), { forma: 'folleto' });

  // ------------------------------------------------------------------------------------------------ 3 · voces del texto
  const ENTREVISTA = {
    forma: 'entrevista', titulo: 'Laura, la árbitra que pita desde los dieciséis',
    ficha: { entrevistado: 'Laura Mosquera', cargo: 'Árbitra de la liga juvenil, 19 años', autor: 'Santiago Rincón', bajada: 'Pita partidos juveniles en Cali y quiere llegar a la primera división.' },
    partes: [
      { quien: 'P', t: '¿Cómo llegó al arbitraje?' },
      { quien: 'R', t: 'Por accidente. Tenía dieciséis años y jugaba de defensa en un equipo del barrio. Un sábado el árbitro no llegó y el entrenador me pasó el pito. Pité el partido entero y, al final, los dos equipos me dieron la mano. Ese día supe que me gustaba más ordenar el juego que jugarlo.' },
      { quien: 'P', t: '¿Qué le dijo su familia?' },
      { quien: 'R', t: 'Mi mamá se asustó, pero mi papá fue el que más me apoyó. Me dijo que un árbitro es como el reloj de una cancha: nadie lo mira cuando funciona y todos lo culpan cuando falla. Al año siguiente me inscribí en el curso de la liga.' },
      { quien: 'P', t: '¿Es difícil pitar siendo mujer y tan joven?' },
      { quien: 'R', t: 'A veces. Algunos jugadores me gritan que vuelva a la cocina, y hay padres de familia que dicen que una muchacha no sabe de fuera de lugar. Mi instructora me enseñó a no contestar: «Tu respuesta es la próxima decisión correcta», me repite. Así que respiro, miro la jugada y pito.' },
      { quien: 'P', t: '¿Cuál ha sido su partido más difícil?' },
      { quien: 'R', t: 'Una final en la que expulsé al capitán del equipo local en el minuto ochenta. Las tribunas me silbaron hasta el final. Esa noche no dormí. Al otro día vi el video y la decisión era correcta; el capitán mismo me escribió para pedirme disculpas.' },
      { quien: 'P', t: '¿Qué sigue?' },
      { quien: 'R', t: 'Quiero llegar a la primera división. Mientras tanto estudio Educación Física en la universidad y entreno cuatro veces por semana, porque un árbitro corre casi diez kilómetros por partido.' },
    ],
  };
  const MATEO = {
    forma: 'entrevista', titulo: 'Mateo, el cocinero que no bota nada',
    ficha: { entrevistado: 'Mateo Rentería', cargo: 'Cocinero, 17 años', autor: 'la redacción', bajada: 'Cocina en Buenaventura con lo que otros dejan en la basura.' },
    partes: [
      { quien: 'P', t: '¿Cómo empezó a cocinar?' },
      { quien: 'R', t: 'Mi abuela tenía un puesto de comida en la galería de Buenaventura. Yo le ayudaba a pelar plátanos desde los ocho años y, sin darme cuenta, aprendí sus recetas de memoria.' },
      { quien: 'P', t: '¿Qué es lo que más le gusta preparar?' },
      { quien: 'R', t: 'Platos con lo que otros botan. Con las cáscaras de la piña hago un refresco, y con las espinas del pescado, un caldo. Mi abuela decía que en la cocina pobre no se pierde nada, y tenía razón.' },
      { quien: 'P', t: '¿Qué quiere hacer después del colegio?' },
      { quien: 'R', t: 'Estudiar cocina y abrir un restaurante donde se aproveche todo. Ya tengo el nombre: se va a llamar La Galería, por ella. Quiero que la gente pruebe que lo que sobra también sabe bien.' },
    ],
  };
  const PAPA_COMIC = {
    forma: 'comic', titulo: 'El pito de Laura', ficha: { serie: 'Historias de cancha' },
    partes: [
      { esc: { lugar: 'casa', gente: [{ x: 90, ropa: 'c', pelo: 'largo', pc: 4, piel: 2, cara: 'feliz', brazos: 'senala' }, { x: 236, ropa: 'a', pelo: 'canas', piel: 2, cara: 'serio', brazos: 'piensa' }] },
        globos: [{ t: 'Papá, quiero ser árbitra. ¿Usted qué piensa?', quien: 0 }] },
      { esc: { lugar: 'casa', gente: [{ x: 90, ropa: 'c', pelo: 'largo', pc: 4, piel: 2, cara: 'sorpresa' }, { x: 236, ropa: 'a', pelo: 'canas', piel: 2, cara: 'feliz', brazos: 'pecho' }] },
        globos: [{ t: 'Hágale, mija. Un árbitro es como el reloj de la cancha: nadie lo mira cuando funciona.', quien: 1 }] },
      { esc: { lugar: 'parque', gente: [{ x: 160, ropa: 'c', pelo: 'largo', pc: 4, piel: 2, cara: 'feliz', brazos: 'arriba' }] },
        globos: [{ t: 'Al año siguiente, Laura se inscribió en el curso de la liga.', tipo: 'cartucho' }] },
    ],
  };
  const FINAL = {
    forma: 'reportaje', titulo: 'La final de los silbidos',
    ficha: { antetitulo: 'Crónica', bajada: 'Un fin de semana en la vida de una árbitra joven.', autor: 'Redacción', lugar: 'Cali' },
    partes: [
      'El sábado a las tres de la tarde, la cancha del barrio estaba llena para la final juvenil.',
      'En el minuto ochenta, el capitán local derribó por detrás a un delantero que iba solo hacia el arco, y Laura le mostró la tarjeta roja.',
      'Desde ese momento, las tribunas la silbaron cada vez que tocó el pito, hasta el pitazo final.',
      'Esa noche, ya en su casa, no pudo dormir pensando en la jugada.',
      'A la mañana siguiente vio el video y comprobó que había acertado; horas después, el capitán le escribió para pedirle disculpas.',
    ],
  };

  const l3 = Object.assign(leccion('icf-lc-estructura-3', 'Voces del texto', guion(
    ['¿Quién habla?', 'En una entrevista hablan quien pregunta y quien responde, pero la respuesta deja oír a otros: un papá, una instructora, los que gritan.'],
    ['Citar o contar', '«Tu respuesta es la próxima decisión correcta» es cita directa. «Mi papá me dijo que…» es indirecta: la cuenta otro.'],
    ['Imágenes', '«Como el reloj de una cancha» no habla de relojes: dice algo del árbitro.'],
    ['Cómo es alguien', 'Lo que una persona hace cuando la presionan dice cómo es, aunque nadie lo diga.']), [
    x('lc-ritmo', 'Lee la entrevista a tu ritmo y responde.', { doc: MATEO, q: '¿Qué muestra principalmente la entrevista?',
      opciones: ['Que Mateo aprendió a cocinar con su abuela y quiere una cocina que no desperdicie nada.', 'Que la galería de Buenaventura es el mejor lugar para comer pescado.', 'Que Mateo ya es dueño de un restaurante famoso.'], answer: 0,
      porque: { 1: 'La galería es donde aprendió, no lo que se quiere mostrar.', 2: 'El restaurante es un plan: todavía no lo ha abierto.' } },
      'Las tres respuestas hablan de lo mismo: aprendió con su abuela, cocina con lo que otros botan y sueña con un restaurante que aproveche todo.',
      'Junta lo que responde Mateo a las tres preguntas: ¿qué tienen en común?'),
    x('lc-voces', '¿Quién sostiene cada frase? Lleva cada una a su voz.', { doc: ENTREVISTA,
      voces: [{ nombre: 'Laura', rol: 'árbitra' }, { nombre: 'Su papá', rol: 'familia' }, { nombre: 'Algunos jugadores', rol: 'en la cancha' }, { nombre: 'Su instructora', rol: 'liga' }, { nombre: 'El periodista', rol: 'pregunta' }],
      citas: [{ t: 'Me gusta más ordenar el juego que jugarlo.', de: 0 }, { t: 'Un árbitro es como el reloj de una cancha.', de: 1 }, { t: 'Vuelva a la cocina.', de: 2 }, { t: 'Tu respuesta es la próxima decisión correcta.', de: 3 }, { t: '¿Es difícil pitar siendo mujer y tan joven?', de: 4 }] },
      'Las preguntas son del periodista; las respuestas, de Laura. Dentro de ellas, «me dijo que» trae a su papá, «me gritan que» a los jugadores y las comillas a la instructora.',
      'Dentro de una respuesta pueden hablar otros: busca «me dijo que», «me gritan que» y las comillas.'),
    x('lc-vineta', 'Laura cuenta con sus palabras lo que le dijo su papá. Elige el globo con el que él lo diría.', { doc: PAPA_COMIC, vineta: 1, globo: 0,
      opciones: ['Hágale, mija. Un árbitro es como el reloj de la cancha: nadie lo mira cuando funciona.', 'Eso no es para usted, mija. Mejor siga jugando de defensa.', 'Mañana le compro unos guayos nuevos para el partido.'], answer: 0,
      porque: { 1: 'Laura dice que su papá fue el que más la apoyó.', 2: 'El papá habla de ser árbitra, no de jugar.' } },
      'En la entrevista, «me dijo que un árbitro es como el reloj de una cancha» es cita indirecta; en el globo, el papá lo dice con sus propias palabras y con el apoyo que Laura cuenta.',
      'Vuelve a la respuesta sobre la familia: ¿el papá la apoyó o se asustó? ¿Qué comparación usó?'),
    x('lc-lupa', 'Una imagen de la entrevista: elige lo que quiere decir.', { doc: ENTREVISTA,
      frase: 'Me dijo que un árbitro es como el reloj de una cancha: nadie lo mira cuando funciona y todos lo culpan cuando falla.', palabra: 'como el reloj de una cancha',
      opciones: ['solo se nota cuando se equivoca', 'lleva la cuenta de los goles', 'siempre llega tarde a los partidos'], answer: 0,
      porque: { 1: 'La comparación no habla de contar goles, sino de cuándo se fijan en él.', 2: 'Nada en la frase habla de puntualidad.' } },
      'Después de los dos puntos está la explicación: a un buen árbitro nadie lo mira, y al que falla todos lo culpan. Solo se nota cuando se equivoca.',
      'Lee lo que viene después de los dos puntos: allí la misma frase explica la imagen.'),
    x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: ENTREVISTA,
      afirmacion: 'Laura se toma en serio su preparación.', prueban: ['me inscribí en el curso de la liga', 'entreno cuatro veces por semana'] },
      'Laura cuenta que se inscribió en el curso de la liga y que entrena cuatro veces por semana. Que los equipos le dieran la mano habla de su primer partido, no de su preparación.',
      'Busca en las respuestas lo que Laura hace para mejorar: estudiar, inscribirse, entrenar.'),
    x('lc-detective', '¿Cómo es Laura? Marca las pistas y elige lo que **se puede deducir**.', { doc: ENTREVISTA,
      pistas: ['respiro, miro la jugada y pito', 'vi el video y la decisión era correcta'],
      conclusiones: ['Es una árbitra serena que revisa sus propias decisiones.', 'Pita siempre a favor del equipo local.', 'Piensa dejar el arbitraje por los insultos.'], answer: 0,
      porque: { 1: 'Expulsó al capitán del equipo local: no lo favoreció.', 2: 'Dice que quiere llegar a la primera división.' } },
      'Ante los gritos respira y mira la jugada, y después de la final revisó el video. Nadie dice «es serena», pero lo que hace lo muestra.',
      'No busques un adjetivo en el texto: mira qué hace Laura cuando la presionan y qué hace después de un partido difícil.'),
    x('lc-ordena', 'Se desordenó la crónica de la final. El primer párrafo está en su puesto: ordena los demás.', { doc: FINAL, fija: [0] },
      'La crónica sigue el tiempo: el sábado a las tres, el minuto ochenta, desde ese momento hasta el final, esa noche y la mañana siguiente.',
      'Subraya las marcas de tiempo de cada párrafo («en el minuto ochenta», «desde ese momento», «esa noche», «a la mañana siguiente») y ordénalas.'),
  ]), { forma: 'entrevista' });

  // ------------------------------------------------------------------------------------------------ evaluación
  const BARRO = {
    id: 'icf-barro', title: 'Lo que guarda una vasija',
    paras: [
      'En un taller de Ráquira, Consuelo Vargas amasa el barro con los talones. Su nieta la graba con el celular. «Si no lo pisa, se raja», explica la abuela, y la frase, que parece un consejo de cocina, resume cuatrocientos años de ensayo y error.',
      'Los manuales de ingeniería dicen lo mismo con otras palabras. Al amasar la arcilla salen las burbujas de aire; si quedan atrapadas, se dilatan con el calor del horno y rompen la pieza. Consuelo no usa la palabra «dilatación». Sin embargo, sabe por el sonido del golpe si una vasija va a resistir.',
      'Según la arqueóloga Lucía Peña, ese saber no es menos exacto que el de los libros: «Es una ciencia que se guardó en las manos porque nadie la escribió». Otros investigadores son más prudentes. Advierten que algunas costumbres del taller no mejoran la pieza y se conservan solo por respeto a los mayores.',
      'El problema es que las manos no duran. De los treinta hornos de leña que había en la vereda quedan nueve, ya que el humo fue prohibido cerca del pueblo y un horno eléctrico cuesta más que una cosecha. Además, los jóvenes prefieren trabajos con sueldo fijo.',
      'Por eso la nieta graba. Al principio quería mostrar a su abuela en las redes; ahora, en cambio, anota tiempos, temperaturas y sonidos en una tabla. Los números empezaron a mostrar cosas que la abuela hacía sin decirlas: que amasa más tiempo los días húmedos, por ejemplo, o que cambia de leña cuando el horno silba. No pretende reemplazar el taller por un archivo. Quiere que, si algún día alguien vuelve a encender los hornos, no tenga que empezar otra vez por las vasijas rajadas.',
      'Una vasija guarda agua, pero también guarda decisiones. Escuchar a quien las tomó es más barato que volver a equivocarse durante cuatro siglos.',
    ],
  };
  const BOSTEZO = {
    forma: 'divulgacion', titulo: '¿Por qué bostezamos?',
    ficha: { seccion: 'Cuerpo humano', autor: 'Redacción' },
    partes: [
      'Todos bostezamos: en clase, en el bus, frente a un libro aburrido. Incluso los bebés lo hacen antes de nacer.',
      'Durante años se creyó que bostezar servía para tomar más oxígeno. Sin embargo, en los experimentos, las personas que respiraban aire con más oxígeno bostezaban igual.',
      'Hoy, una explicación muy aceptada es que el bostezo enfría el cerebro: al abrir mucho la boca entra aire fresco, y la sangre que sube a la cabeza baja un poco su temperatura.',
      'Por eso, cuando bosteces en clase, no siempre es aburrimiento: tal vez tu cerebro solo necesita refrescarse.',
    ],
  };
  const MENU = {
    forma: 'periodico', titulo: 'La tienda escolar cambió el menú',
    ficha: { medio: 'Periódico escolar', fecha: 'Viernes 7 de marzo', seccion: 'Colegio' },
    partes: [
      'Desde este mes, la tienda del colegio ya no vende gaseosas, [[ya que]] el consejo de padres pidió opciones más sanas.',
      'Ahora hay jugos naturales, fruta picada y arepas. [[Sin embargo]], los precios subieron un poco, [[así que]] algunos estudiantes prefieren traer su comida de la casa.',
      'La tendera dice que las ventas bajaron la primera semana. [[Ahora bien]], en la segunda ya se vendía más fruta que antes.',
    ],
  };
  const MARIMBA = {
    forma: 'entrevista', titulo: 'Daniela, la que hace marimbas',
    ficha: { entrevistado: 'Daniela Caicedo', cargo: 'Constructora de marimbas, 18 años', autor: 'la redacción', bajada: 'Aprendió el oficio en Guapi y quiere enseñarlo.' },
    partes: [
      { quien: 'P', t: '¿Quién le enseñó a hacer marimbas?' },
      { quien: 'R', t: 'Mi tío Gerardo, en Guapi. Él dice que la chonta hay que cortarla en luna menguante, porque así la madera no se pudre. Yo no sé si eso es cierto, pero le hago caso.' },
      { quien: 'P', t: '¿Es difícil?' },
      { quien: 'R', t: 'Mucho. Afinar una sola tecla me puede tomar una tarde entera. Según mi profesora de música, una marimba bien afinada se reconoce desde la otra cuadra.' },
      { quien: 'P', t: '¿Qué viene ahora?' },
      { quien: 'R', t: 'Quiero enseñar en el colegio, para que las niñas sepan que este oficio también es de ellas.' },
    ],
  };
  const Q = preg(BARRO, 'lectura');
  return mundo('icf-lc-estructura', 'Cómo se Arma un Texto', 'lectura', [l1, l2, l3], [
    ['icf-lc-estructura-1', 'La función de un párrafo se ve frente al anterior.', Q('El párrafo 2 cumple la función de:', ['Contradecir lo que dice la abuela', 'Explicar con otras palabras por qué la frase de la abuela es cierta', 'Narrar la historia de los manuales', 'Proponer un horno nuevo'], 1, 'Empieza con «dicen lo mismo con otras palabras» y explica las burbujas de aire.', 'Lee la primera oración y compárala con la cita del párrafo 1.')],
    ['icf-lc-estructura-1', 'Cada párrafo de un texto cumple un oficio: presentar, descartar, explicar o concluir.', x('lc-esquema', 'Ponle a cada párrafo su oficio. Sobra una ficha.', { doc: BOSTEZO,
      casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }], answer: ['presenta el tema con ejemplos', 'descarta una explicación vieja', 'da la explicación actual', 'saca una conclusión'], extra: ['cuenta la historia de un científico'] },
      'El texto presenta el bostezo con ejemplos, descarta la idea del oxígeno, da la del cerebro que se enfría y concluye con «Por eso». Ningún científico tiene su historia.',
      'Fíjate en las primeras palabras: «Durante años se creyó», «Hoy» y «Por eso» anuncian el oficio.')],
    ['icf-lc-estructura-1', 'Un párrafo puede servir para descartar una idea antes de dar otra.', x('lc-detective', '¿Para qué sirve el párrafo 2 dentro del texto? Marca las pistas y elige.', { doc: BOSTEZO,
      pistas: ['Durante años se creyó', 'bostezaban igual'],
      conclusiones: ['Para mostrar que una idea antigua no se sostiene antes de dar la nueva.', 'Para enseñar a respirar mejor en clase.', 'Para probar que los bebés bostezan antes de nacer.'], answer: 0,
      porque: { 1: 'El texto no da consejos de respiración.', 2: 'Lo de los bebés está en el párrafo 1.' } },
      '«Durante años se creyó» presenta una idea vieja y el experimento la descarta; así queda lugar para la explicación del párrafo 3.',
      'Lee el párrafo 2 junto con el 3: ¿qué pasa con la idea del oxígeno y qué viene después?')],
    ['icf-lc-estructura-2', '«Ya que» introduce la causa de lo que se acaba de decir.', Q('En el párrafo 4, «ya que» introduce:', ['La causa de que queden pocos hornos', 'Una consecuencia de que los jóvenes se vayan', 'Un ejemplo de horno eléctrico', 'Una objeción a la prohibición'], 0, 'Quedan nueve hornos porque el humo se prohibió y el horno eléctrico es caro.', 'Pregunta «¿por qué?» a lo que va antes del conector.')],
    ['icf-lc-estructura-2', 'Cada conector dice qué hace la segunda idea: causa, choque, consecuencia o límite.', x('lc-puente', 'Lleva cada conector a su unión. Sobran dos.', { doc: MENU, extra: ['por ejemplo', 'a menos que'] },
      'Las gaseosas salen porque lo pidió el consejo («ya que»); la subida de precios choca con el menú sano («Sin embargo») y de ella resulta que algunos traen comida («así que»); la segunda semana limita la mala noticia («Ahora bien»).',
      'Para cada hueco, di si la segunda idea explica, choca, resulta o pone un límite a la primera.')],
    ['icf-lc-estructura-2', 'Un conector se entiende cambiándolo por otro de la misma familia.', x('lc-lupa', '¿Qué quiere decir «ya que» en la noticia?', { doc: MENU,
      frase: 'Desde este mes, la tienda del colegio ya no vende gaseosas, ya que el consejo de padres pidió opciones más sanas.', palabra: 'ya que',
      opciones: ['porque', 'aunque', 'después de que'], answer: 0,
      porque: { 1: 'Lo que pidió el consejo no choca con el cambio: lo explica.', 2: 'No se dice cuándo, sino por qué.' } },
      'Lo que pidió el consejo de padres es la razón de que ya no haya gaseosas: «ya que» introduce una causa, como «porque».',
      'Pregunta «¿por qué ya no venden gaseosas?»: si la respuesta viene después del conector, es una causa.')],
    ['icf-lc-estructura-3', '«Según» y las comillas muestran de quién es una idea.', Q('La idea de que el saber del taller «se guardó en las manos» la sostiene:', ['Consuelo Vargas', 'La nieta', 'La arqueóloga Lucía Peña', 'El autor del texto'], 2, 'Viene después de «Según la arqueóloga Lucía Peña», entre comillas.', 'Busca quién está antes de los dos puntos.')],
    ['icf-lc-estructura-3', 'Dentro de una respuesta hablan otros: «dice», «según» y las comillas los delatan.', x('lc-voces', '¿Quién sostiene cada frase?', { doc: MARIMBA,
      voces: [{ nombre: 'Daniela', rol: 'constructora' }, { nombre: 'Su tío Gerardo', rol: 'maestro' }, { nombre: 'Su profesora', rol: 'música' }, { nombre: 'El periodista', rol: 'pregunta' }],
      citas: [{ t: 'La chonta hay que cortarla en luna menguante.', de: 1 }, { t: 'Una marimba bien afinada se reconoce desde la otra cuadra.', de: 2 }, { t: 'Afinar una sola tecla me puede tomar una tarde entera.', de: 0 }, { t: '¿Es difícil?', de: 3 }] },
      '«Él dice que» trae al tío; «según mi profesora», a la profesora; la tarde entera la cuenta Daniela de sí misma, y la pregunta es del periodista.',
      'Busca «dice que» y «según»: cada uno presenta a alguien que no es Daniela.')],
    ['icf-lc-estructura-3', 'Una afirmación sobre alguien se prueba con lo que esa persona cuenta.', x('lc-evidencia', 'Toca las oraciones que **prueban** la afirmación.', { doc: MARIMBA,
      afirmacion: 'Hacer una marimba es un trabajo difícil y lento.', prueban: ['Mucho', 'una tarde entera'] },
      'A la pregunta «¿Es difícil?» Daniela responde «Mucho», y cuenta que una sola tecla le puede tomar una tarde. Lo de la luna menguante es una creencia del tío.',
      'Busca la respuesta a la pregunta sobre lo difícil del oficio.')],
  ]);
})());
