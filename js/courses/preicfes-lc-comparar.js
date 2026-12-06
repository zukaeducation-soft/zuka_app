// Preicfes · Lectura Crítica · mundo 8 «Comparar Textos» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
// Lectura que se ve como la vida real (spec 2026-12-05-lectura-creativa): la lección 1 son dos reseñas de un videojuego y la 2,
// una carta al editor con su respuesta; siete juegos lc- distintos por lección y, en la evaluación, una A–D y dos juegos lc-.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  // ── Lección 1: dos reseñas ─────────────────────────────────────────────────────────────────────────────────────────────
  const CUMBRE = { forma: 'resenas', titulo: 'Dos miradas a «Cumbre»',
    ficha: { textos: [{ titulo: 'Una montaña que se siente', autor: 'Daniela Mosquera', medio: 'Pixel Andino', estrellas: 5 }, { titulo: 'Bella, pero se repite', autor: 'Felipe Arango', medio: 'Revista Control', estrellas: 3 }] },
    partes: [
      { lado: 0, t: '«Cumbre», el juego de un pequeño estudio de Medellín, pone al jugador a subir un nevado con una mochila y una cuerda. No hay enemigos ni puntos: solo el frío, el cansancio y el paisaje.' },
      { lado: 0, t: 'Los paisajes parecen pintados a mano: los frailejones, la niebla y la luz del amanecer están dibujados con un cuidado que pocas veces se ve.' },
      { lado: 0, t: 'Lo mejor es que el juego no te apura. Si te cansas, tu personaje se sienta, saca un termo y mira el valle. Durante esos minutos no pasa nada, y justamente por eso uno se queda mirando. Habrá quien diga que eso es lentitud; para mí es respirar.' },
      { lado: 0, t: 'Jugué las ocho horas de un tirón, con el celular en silencio. Es el primer juego en mucho tiempo que me dio ganas de apagar la pantalla para salir a caminar.' },
      { lado: 1, t: 'Nadie puede negar que «Cumbre» es hermoso: cada roca y cada nube parecen hechas a mano.' },
      { lado: 1, t: 'El problema es lo que se hace entre una vista y otra. Subir consiste en repetir el mismo gesto: agarrar, tirar, descansar. A la tercera hora, la montaña empieza a sentirse como una escalera eléctrica muy bonita: el paisaje cambia, pero lo que uno hace no.' },
      { lado: 1, t: 'Las pausas para mirar el valle, que a algunos les encantarán, a mí me parecieron una manera de tapar que hay poco que hacer.' },
      { lado: 1, t: 'Aun así, lo recomiendo a quien quiera un juego tranquilo. No se lo recomendaría a quien busque retos: aquí la única dificultad es no dormirse. Y quien lo compre para jugar con amigos se va a aburrir: es un viaje para uno solo.' },
    ] };
  const FESTIVAL = { forma: 'resenas', titulo: 'Dos miradas al Festival de Bandas',
    ficha: { textos: [{ titulo: 'Una noche para recordar', autor: 'Juliana Peña', medio: 'Periódico escolar', estrellas: 5 }, { titulo: 'Buena música, mal sonido', autor: 'Andrés Quiroga', medio: 'Blog Rock en el patio', estrellas: 3 }] },
    partes: [
      { lado: 0, t: 'El Festival de Bandas llenó el coliseo como nunca. Las seis bandas tocaron canciones propias, y la de grado once cerró con una cumbia que puso a bailar hasta al rector.' },
      { lado: 0, t: 'Hubo fallas de sonido, es cierto, pero el público las tapó cantando. Lo que más se oyó al salir fue que el año entrante haya dos noches en lugar de una. Fue una noche para recordar.' },
      { lado: 1, t: 'Las bandas sonaron mejor que nunca: se nota que ensayaron todo el semestre y que se atrevieron a componer. La banda de décimo, con una canción sobre el bus del colegio, fue la sorpresa de la noche.' },
      { lado: 1, t: 'Lástima que el sonido no estuviera a la altura. Los micrófonos chillaban y en la mitad de las canciones no se entendía la letra. Con un buen equipo, habría sido el mejor festival en años.' },
    ] };
  const l1 = Object.assign(leccion('icf-lc-comparar-1', 'Dos textos, un tema', guion(
    ['¿Qué comparten?', 'El tema, un dato o una preocupación.'],
    ['¿En qué se diferencian?', 'El propósito, el tono, el tipo de texto y las pruebas que usan.'],
    ['Cómo se relacionan', 'Uno puede ampliar, ejemplificar, matizar o discutir al otro.'],
    ['Responder por los dos', 'Una afirmación sobre ambos debe valer en los dos.']), [
    x('lc-ritmo', 'Lee a tu ritmo estas dos reseñas y di en qué coinciden.', { doc: FESTIVAL, q: '¿En qué coinciden las dos reseñas?',
      opciones: ['En que las bandas tocaron muy bien, aunque el sonido falló.', 'En que fue el mejor festival en la historia del colegio.', 'En que las fallas de sonido arruinaron la noche.'], answer: 0,
      porque: { 1: 'La segunda dice que «habría sido» el mejor con otro equipo: no lo fue.', 2: 'La primera dice que el público tapó las fallas cantando.' } },
      'Las dos elogian a las bandas y las dos mencionan las fallas de sonido. Lo que cambia es cuánto pesan: para Juliana poco, para Andrés bastante.',
      'Busca qué dice cada reseña de las bandas y qué dice del sonido; quédate con lo que vale para las dos.'),
    x('lc-voces', 'Lleva cada idea a la reseña que la sostiene.', { doc: CUMBRE,
      voces: [{ nombre: 'Daniela Mosquera', rol: 'Cinco estrellas' }, { nombre: 'Felipe Arango', rol: 'Tres estrellas' }],
      citas: [{ t: 'Las pausas dejan mirar el paisaje sin prisa.', de: 0 }, { t: 'Subir es repetir el mismo gesto.', de: 1 }, { t: 'Dan ganas de salir a caminar.', de: 0 }, { t: 'Las pausas disimulan que hay poco que hacer.', de: 1 }] },
      'Daniela celebra las pausas y las ganas de caminar; Felipe critica la repetición y ve en las pausas un truco. Las dos voces miran las mismas pausas de forma opuesta.',
      'Fíjate en las estrellas de cada reseña: una celebra lo que la otra critica.'),
    x('lc-lupa', 'Suelta en la frase lo que quiere decir «tapar» en la segunda reseña.', { doc: CUMBRE,
      frase: 'A mí me parecieron una manera de tapar que hay poco que hacer.', palabra: 'tapar',
      opciones: ['disimular', 'cerrar con una tapa', 'proteger del frío'], answer: 0,
      porque: { 1: 'No habla de un objeto: habla de lo que el juego deja ver o no.', 2: 'El frío está en la montaña del juego, no en esta frase.' } },
      'Para Felipe, las pausas esconden que el juego tiene pocas acciones: tapar es disimular un defecto.',
      'Lee lo que viene después: ¿qué esconderían las pausas, según Felipe?'),
    x('lc-evidencia', 'Toca en las dos reseñas las frases que prueban la afirmación: todas y solo esas.', { doc: CUMBRE,
      afirmacion: 'Los dos críticos coinciden en que el juego es muy bello.', prueban: ['Los paisajes parecen pintados a mano', 'Nadie puede negar que'] },
      'Daniela dice que los paisajes parecen pintados a mano y Felipe concede que nadie puede negar que es hermoso: en la belleza coinciden.',
      'Busca una frase en cada columna: lo que comparten suele aparecer en las dos.'),
    x('lc-titular', 'Arma con dos fichas la comparación: qué comparten y en qué chocan.', { doc: CUMBRE, rotulo: 'La comparación',
      casillas: ['Lo que comparten', 'En lo que chocan'], answer: ['el juego es muy bello', 'si las pausas valen la pena'], extra: ['el precio del juego', 'el juego tiene enemigos'] },
      'Los dos ven la belleza; lo que los separa es la calma: para Daniela es lo mejor, para Felipe un relleno. Nadie habla del precio y el juego no tiene enemigos.',
      'Busca la idea que aparece en las dos columnas y luego la que una celebra y la otra critica.'),
    x('lc-esquema', 'Arma el mapa de la segunda reseña: ¿qué hace cada párrafo con lo que dice la primera?', { doc: CUMBRE,
      casillas: [{ parte: 4, rotulo: 'Párrafo 1' }, { parte: 5, rotulo: 'Párrafo 2' }, { parte: 6, rotulo: 'Párrafo 3' }, { parte: 7, rotulo: 'Párrafo 4' }],
      answer: ['concede lo que la otra reseña celebra', 'expone su crítica con una comparación', 'discute lo que más valora la otra reseña', 'matiza con una recomendación'], extra: ['cuenta cuántas horas jugó'] },
      'Felipe concede la belleza, critica la repetición con la escalera eléctrica, discute las pausas que Daniela ama y termina recomendándolo a quien quiera calma. Las horas las cuenta Daniela.',
      'Lee el comienzo de cada párrafo de Felipe: «Nadie puede negar», «El problema», «que a algunos les encantarán», «Aun así».'),
    x('lc-detective', 'Marca una pista en cada reseña y elige la conclusión que vale para las dos.', { doc: CUMBRE,
      pistas: ['el juego no te apura', 'lo recomiendo a quien quiera un juego tranquilo'],
      conclusiones: ['Las dos reseñas recomendarían el juego a quien busque algo tranquilo.', 'Las dos reseñas dicen que el juego es aburrido.', 'Las dos reseñas recomiendan el juego a quien busque retos difíciles.'], answer: 0,
      porque: { 1: 'Daniela no lo encuentra aburrido: jugó ocho horas seguidas.', 2: 'Felipe dice justo que no se lo recomendaría a quien busque retos.' } },
      'Daniela celebra que el juego no apure y Felipe lo recomienda a quien quiera calma. Una afirmación sobre las dos solo vale si ninguna la contradice.',
      'Antes de elegir, prueba cada conclusión contra las dos columnas: si una la niega, descártala.'),
  ]), { forma: 'resenas' });

  // ── Lección 2: carta al editor y respuesta ─────────────────────────────────────────────────────────────────────────────
  const ALMENDROS = { forma: 'carta-editor', titulo: 'Los almendros de la avenida',
    ficha: { medio: 'El Diario de la Ciudad', textos: [{ titulo: 'No talen los almendros', firma: 'Lucía Becerra, vecina de la avenida' }, { titulo: 'Responde la redacción', firma: 'La redacción' }] },
    partes: [
      { lado: 0, t: 'Señor editor: su periódico publicó el domingo que la alcaldía quiere ampliar la avenida Los Almendros a seis carriles y retirar ciento ocho árboles. Yo he barrido las hojas de once de ellos durante treinta años, y quiero contarles lo que la nota no contó.' },
      { lado: 0, t: 'No escribo por nostalgia. A las dos de la tarde, bajo su sombra, el termómetro marca ocho grados menos que en la esquina sin árboles. Por ahí caminan cada día mil setecientos niños hacia tres colegios.' },
      { lado: 0, t: 'La alcaldía promete sembrar trescientos árboles en el parque del sur. Pero los niños no caminan por el sur, y un árbol nuevo tarda quince años en dar la sombra que hoy tenemos.' },
      { lado: 0, t: 'Tampoco quiero que todo quede igual. Propongo probar seis meses un carril solo para buses, pintado en el piso, que no exige talar. La pintura, a diferencia de los almendros, se puede borrar si nos equivocamos.' },
      { lado: 1, t: 'Agradecemos la carta de la señora Becerra. Tiene razón en algo que nuestra nota no dijo: el parque del sur queda lejos de la avenida y de sus colegios.' },
      { lado: 1, t: 'Consultamos a la Secretaría de Movilidad. La avenida mueve treinta mil vehículos al día y fue diseñada para doce mil; las ambulancias del hospital pierden en ella un cuarto de hora por viaje.' },
      { lado: 1, t: 'Según la Secretaría, un carril de buses aliviaría el tráfico, pero no alcanzaría para las ambulancias, que necesitan un carril libre en las horas pico.' },
      { lado: 1, t: 'Seguiremos el tema. El concejo decidirá en junio, y antes de la votación publicaremos completas las dos propuestas, con sus costos, para que los lectores las comparen.' },
    ] };
  const CICLO = { forma: 'carta-editor', titulo: 'La ciclorruta de la calle 10',
    ficha: { medio: 'El Diario Escolar', textos: [{ titulo: 'Una ciclorruta que nadie usa', firma: 'Ramiro Díaz, comerciante' }, { titulo: 'Responde la redacción', firma: 'La redacción' }] },
    partes: [
      { lado: 0, t: 'Señor editor: desde que pintaron la ciclorruta de la calle 10, mis clientes no tienen dónde parquear y las ventas bajaron. Yo paso todo el día en el almacén y casi no veo bicicletas. Antes la calle se llenaba de carros que paraban a comprar. Pido que la quiten.' },
      { lado: 1, t: 'Entendemos la preocupación del señor Díaz por sus ventas. Contamos durante una semana: por la ciclorruta pasan en promedio cuatrocientas bicicletas al día, la mayoría entre las seis y las siete de la mañana, cuando el almacén todavía está cerrado.' },
      { lado: 1, t: 'Sobre el parqueo, tiene razón en que la cuadra perdió espacios, y la alcaldía estudia abrir zonas de cargue a media cuadra. Mientras tanto, publicaremos las cifras de ventas que nos envíen los comerciantes de la cuadra.' },
    ] };
  const l2 = Object.assign(leccion('icf-lc-comparar-2', 'Posturas que se cruzan', guion(
    ['La tesis de cada uno', 'Di en una frase qué propone cada texto.'],
    ['Cómo responde', 'Un texto puede refutar, conceder, matizar o usar un dato del otro.'],
    ['Qué pruebas usa', 'Cifras, experiencia, autoridad, ejemplos.'],
    ['Qué no responde', 'A veces lo más revelador es el argumento que nadie contestó.']), [
    x('lc-ritmo', 'Lee a tu ritmo esta carta y su respuesta, y di cómo responde el periódico.', { doc: CICLO, q: '¿Cómo responde la redacción a la carta?',
      opciones: ['Reconoce la preocupación, pero muestra con un conteo que la ciclorruta sí se usa, a horas en que él no la ve.', 'Le da toda la razón y pide quitar la ciclorruta.', 'Lo acusa de mentir para vender más.'], answer: 0,
      porque: { 1: 'No pide quitarla: trae datos de que sí se usa.', 2: 'No lo acusa de nada; dice que entiende su preocupación.' } },
      'La redacción concede la preocupación y responde con datos: cuatrocientas bicicletas al día, casi todas antes de que abra el almacén. Por eso el comerciante no las ve.',
      'Compara la prueba que usa el comerciante (lo que ve desde su almacén) con la que usa el periódico.'),
    x('lc-voces', 'Lleva cada idea a quien la sostiene.', { doc: ALMENDROS,
      voces: [{ nombre: 'Lucía Becerra', rol: 'Escribe la carta' }, { nombre: 'La redacción', rol: 'Responde' }, { nombre: 'La Secretaría de Movilidad', rol: 'Fuente consultada' }],
      citas: [{ t: 'Bajo los árboles hay ocho grados menos.', de: 0 }, { t: 'La nota no dijo que el parque del sur queda lejos.', de: 1 }, { t: 'Un carril de buses no alcanzaría para las ambulancias.', de: 2 }, { t: 'La pintura se puede borrar si nos equivocamos.', de: 0 }] },
      'Lucía trae el termómetro y la idea de la pintura; la redacción admite lo que su nota no dijo; la Secretaría pone el límite del carril de buses.',
      'Distingue a quien escribe, a quien responde y a quien el periódico cita como fuente.'),
    x('lc-titular', 'Arma con dos fichas el cruce: la tesis de la carta y el dato con que pesa la respuesta.', { doc: ALMENDROS, rotulo: 'Las dos posturas',
      casillas: ['Tesis de la carta', 'Dato que trae la respuesta'], answer: ['no talar y probar un carril de buses', 'las ambulancias pierden un cuarto de hora'], extra: ['sembrar en el parque del sur', 'la señora barre hojas'] },
      'Lucía propone no talar y probar un carril pintado; la respuesta pone en la balanza el tiempo que pierden las ambulancias. La siembra es la promesa de la alcaldía y barrer, un detalle.',
      'Busca qué propone la carta en su último párrafo y qué cifra nueva trae la respuesta.'),
    x('lc-evidencia', 'Toca las frases en que un texto le concede algo al otro lado: todas y solo esas.', { doc: ALMENDROS,
      afirmacion: 'Cada texto le concede algo a la otra postura.', prueban: ['Tampoco quiero que todo quede igual', 'Tiene razón en algo que nuestra nota no dijo', 'un carril de buses aliviaría el tráfico'] },
      'Lucía acepta que el tráfico es un problema; la redacción le da la razón sobre el parque del sur y reconoce que los buses aliviarían algo, antes de poner su límite.',
      'Busca las frases que empiezan reconociendo algo: «Tampoco», «Tiene razón» y un «aliviaría… pero».'),
    x('lc-balanza', 'Suelta cada dato donde va según lo que le hace a la propuesta de la carta.', { doc: ALMENDROS,
      tesis: 'Un carril de buses pintado puede resolver el tráfico sin talar los almendros.',
      datos: [{ t: 'En otra avenida de la ciudad, un carril de buses pintado redujo a la mitad los tiempos de viaje en seis meses.', efecto: 'fortalece' }, { t: 'Las ambulancias no pueden avanzar por un carril de buses lleno en las horas pico.', efecto: 'debilita' }, { t: 'Los almendros florecen dos veces al año.', efecto: 'neutro' }] },
      'Un caso parecido que funcionó la fortalece; que las ambulancias sigan atascadas la debilita; las flores no dicen nada del tráfico.',
      'Supón cierto cada dato y pregúntate si el carril de buses saldría ganando o perdiendo frente al tráfico.'),
    x('lc-esquema', 'Arma el mapa de la respuesta: ¿qué hace cada párrafo con la carta?', { doc: ALMENDROS,
      casillas: [{ parte: 4, rotulo: 'Respuesta, párrafo 1' }, { parte: 5, rotulo: 'Respuesta, párrafo 2' }, { parte: 6, rotulo: 'Respuesta, párrafo 3' }, { parte: 7, rotulo: 'Respuesta, párrafo 4' }],
      answer: ['concede un punto a la carta', 'trae cifras de una fuente oficial', 'responde a la propuesta de la carta', 'anuncia cómo seguirá el tema'], extra: ['ataca a quien escribió la carta'] },
      'La respuesta concede lo del parque, trae las cifras de la Secretaría, contesta al carril de buses y anuncia la votación. En ningún momento ataca a la señora.',
      'Lee el comienzo de cada párrafo: «Tiene razón», «Consultamos», «un carril de buses», «Seguiremos».'),
    x('lc-detective', 'Marca las pistas de la carta y elige qué dejó sin responder el periódico.', { doc: ALMENDROS,
      pistas: ['ocho grados menos', 'mil setecientos niños'],
      conclusiones: ['La respuesta no dice qué pasará con el calor que soportarán los niños que caminan por la avenida.', 'La respuesta demuestra que los almendros no dan sombra.', 'La respuesta pide talar todos los árboles de la ciudad.'], answer: 0,
      porque: { 1: 'Nunca discute el dato del termómetro: simplemente no lo toca.', 2: 'Habla solo de esta avenida y no toma partido por talar.' } },
      'La respuesta discute el tráfico, las ambulancias y el carril de buses, pero no dice nada de la sombra ni de los niños: ese argumento de la carta quedó sin contestar.',
      'Haz la lista de lo que dice la carta y tacha lo que la respuesta contesta: mira qué queda.'),
  ]), { forma: 'carta-editor' });

  // ── Evaluación ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const FOTOS = {
    id: 'icf-dos-fotos', title: 'Dos textos sobre las fotos',
    paras: [
      'TEXTO 1: «Treinta mil». Mi teléfono dice que tengo treinta mil fotos. Las revisé anoche y descubrí que no recuerdo casi ninguna. Hay once de un mismo plato de sopa. Hay un atardecer repetido cuarenta veces, como si el sol hubiera tenido tos. De mi abuela, que murió antes de los teléfonos, tengo tres: en las tres la miro y la oigo.',
      'TEXTO 1: No creo que la culpa sea de la máquina. La culpa es de la facilidad. Cuando cada foto costaba, uno miraba antes de disparar. Ahora disparamos para no tener que mirar: ya lo veremos después. Y después nunca llega, porque después está lleno de fotos nuevas.',
      'TEXTO 1: Esta semana borré veintinueve mil novecientas. No fue valentía, fue curiosidad. Quería saber cuáles me dolía perder. Fueron setenta y dos. Las imprimí. Ocupan menos que un libro y por primera vez en años sé dónde están.',
      'TEXTO 2: «Guardar por si acaso». Un grupo de investigadores pidió a cien personas que recorrieran un museo. Unas fotografiaron los objetos; otras solo los miraron. Al día siguiente, quienes habían tomado fotos recordaban menos detalles de lo fotografiado. Pero cuando se les pidió acercar la cámara a una parte del objeto, recordaban tan bien como los demás. No era la cámara lo que hacía olvidar: era usarla sin atención.',
      'TEXTO 2: El estudio tiene límites. Se hizo con estudiantes, en un solo museo, y midió el recuerdo a las veinticuatro horas. No sabemos qué pasa a los diez años, cuando la memoria se gasta y una foto cualquiera, hasta la de un plato de sopa, puede devolvernos una tarde entera.',
      'TEXTO 2: Quizá por eso conviene no elegir entre mirar y fotografiar. Conviene hacer las dos cosas en orden: primero lo uno, después lo otro. Y tener cuidado antes de borrar. La memoria no avisa qué va a necesitar.',
    ],
  };
  const Q = preg(FOTOS, 'lectura');
  const ALBA = { forma: 'foro', titulo: 'Opiniones del celular Alba 5', ficha: { foro: 'Compara y compra', tema: 'Celular Alba 5' },
    partes: [
      { quien: 'Camilo_23', estrellas: 5, t: 'La batería me dura dos días completos. La cámara de noche no es la mejor, pero por ese precio no se puede pedir más.' },
      { quien: 'Vale.R', estrellas: 2, t: 'Se me calienta cuando juego, y de noche la cámara saca fotos llenas de puntos. Eso sí, la batería es una maravilla: dura muchísimo.' },
    ] };
  const MOVIL = { forma: 'debate', ficha: { pregunta: '¿Celulares en el salón?', lados: ['Sí', 'No'] },
    partes: [
      { lado: 'a', quien: 'Equipo Sí', t: 'El celular sirve para buscar información y hacer cuentas en clase.' },
      { lado: 'b', quien: 'Equipo No', t: 'Es cierto que sirve, pero en la práctica la mayoría lo usa para las redes sociales.' },
      { lado: 'a', quien: 'Equipo Sí', t: 'Entonces que el profesor diga cuándo se usa y cuándo se guarda.' },
      { lado: 'b', quien: 'Equipo No', t: 'Eso suena bien, aunque nadie ha dicho quién vigilará que se cumpla.' },
    ] };
  const HORARIO = { forma: 'carta-editor', titulo: 'El horario del parque',
    ficha: { medio: 'El Diario Escolar', textos: [{ titulo: 'Abran el parque más temprano', firma: 'Rosa Díaz, lectora' }, { titulo: 'Responde la redacción', firma: 'La redacción' }] },
    partes: [
      { lado: 0, t: 'Señor editor: el parque abre a las ocho, y quienes trotamos antes del trabajo tenemos que hacerlo por la calle.' },
      { lado: 1, t: 'Preguntamos a la administración. El parque abre a las ocho porque antes no hay vigilantes. Si la alcaldía contrata un turno más, podría abrir a las cinco y media.' },
    ] };
  return mundo('icf-lc-comparar', 'Comparar Textos', 'lectura', [l1, l2], [
    ['icf-lc-comparar-1', 'Los dos textos comparten una idea de fondo.', Q('Los dos textos coinciden en que:', ['Las cámaras deben prohibirse', 'El problema no es la máquina, sino usarla sin atención', 'Hay que borrar casi todas las fotos', 'Los museos son aburridos'], 1, 'El 1 dice «la culpa es de la facilidad», no de la máquina; el 2, que no era la cámara sino usarla sin atención.', 'Busca qué dice cada uno sobre la culpa de la máquina.')],
    ['icf-lc-comparar-1', 'Una afirmación sobre ambos debe valer en los dos textos.', x('lc-evidencia', 'Toca en las dos opiniones las frases que prueban la afirmación.', { doc: ALBA,
      afirmacion: 'Las dos opiniones coinciden en que la batería es buena.', prueban: ['La batería me dura dos días completos', 'la batería es una maravilla'] },
      'Camilo dice que la batería le dura dos días y Vale, que es una maravilla: aunque les den estrellas muy distintas, en eso coinciden.',
      'Busca en cada opinión lo que dice de la batería, aunque esté al final.')],
    ['icf-lc-comparar-1', 'Comparar es ver lo común y lo que cada uno valora distinto.', x('lc-titular', 'Arma la comparación con dos fichas.', { doc: ALBA, rotulo: 'Dos opiniones, un celular',
      casillas: ['En lo que coinciden', 'En lo que difieren'], answer: ['buena batería y cámara de noche floja', 'cuánto les pesa ese defecto'], extra: ['el color del celular', 'los dos lo devolvieron'] },
      'Los dos ven buena batería y una cámara nocturna floja; Camilo la perdona por el precio y a Vale, junto con el calor, le pesa tanto que pone dos estrellas.',
      'Mira qué dicen los dos de la cámara de noche y cuántas estrellas pone cada uno.')],
    ['icf-lc-comparar-2', 'Un texto puede advertir sobre lo que propone el otro.', Q('La frase «tener cuidado antes de borrar» del texto 2 puede leerse como:', ['Un matiz a lo que hizo el autor del texto 1', 'Una repetición del texto 1', 'Una burla del museo', 'Una orden de no fotografiar'], 0, 'El autor del 1 borró casi todo; el 2 advierte que la memoria no avisa qué va a necesitar.', 'Recuerda qué hizo el autor del texto 1 con sus fotos.')],
    ['icf-lc-comparar-2', 'Un texto puede conceder, refutar o dejar algo sin responder.', x('lc-esquema', 'Arma el mapa del debate: ¿qué hace cada turno con el anterior?', { doc: MOVIL,
      casillas: [{ parte: 0, rotulo: 'Equipo Sí, primero' }, { parte: 1, rotulo: 'Equipo No, primero' }, { parte: 2, rotulo: 'Equipo Sí, respuesta' }, { parte: 3, rotulo: 'Equipo No, respuesta' }],
      answer: ['da una razón a favor', 'concede y responde con lo que pasa en la práctica', 'propone una regla que recoge la objeción', 'señala lo que la propuesta no resuelve'], extra: ['cuenta una anécdota personal'] },
      'El Sí da una razón, el No la concede y la discute con la práctica, el Sí propone una regla y el No muestra lo que esa regla no resuelve: quién vigila.',
      'Busca las palabras que delatan cada movimiento: «Es cierto que… pero», «Entonces», «aunque nadie».')],
    ['icf-lc-comparar-2', 'La respuesta a una carta puede explicar sin refutar.', x('lc-evidencia', 'Toca la frase en que la respuesta explica por qué el parque abre tarde.', { doc: HORARIO,
      afirmacion: 'La respuesta explica por qué el parque abre a las ocho.', prueban: ['porque antes no hay vigilantes'] },
      'La respuesta no discute lo que pide la lectora: explica la causa (no hay vigilantes) y dice qué haría falta para abrir antes.',
      'Busca en la respuesta la frase que trae una causa.')],
  ]);
})());
