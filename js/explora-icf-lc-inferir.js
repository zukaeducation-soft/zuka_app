// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja». Los «Tu turno» se hacen sobre
// el texto; solo la práctica del examen trae opciones A–D. Textos breves propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------- 1 · deducir con pistas
  xpLec('icf-lc-inferir-1', [
    ['Pista más pista',
      xpMira('hoja', 'Una pista sola deja muchas puertas abiertas. **Dos o tres juntas** dejan casi una sola.', { paras: [['El perro ladra junto a la puerta.'], ['Trae la correa en el hocico.'], ['Son las cinco, la hora de su paseo.']] }, [
        ['Un perro que ladra puede tener hambre o susto.', { luz: [0] }],
        ['Si además trae la correa, quedan menos posibilidades.', { luz: [0, 1] }],
        ['Y como es la hora del paseo, ya casi no hay duda.', { luz: [0, 1, 2] }],
        ['Deducción: el perro quiere salir a la calle.', { nota: { 2: 'quiere salir' } }],
      ], 'Varias pistas juntas hacen mucho más segura una deducción.'),
      xpHaz('hoja', 'Toca las **dos** pistas que juntas muestran que alguien acaba de cocinar.', { modo: 'toca', meta: [0, 1], paras: [['La olla todavía está caliente.'], ['En el aire huele a cilantro.'], ['La cocina tiene baldosas blancas.'], ['El reloj de la pared es antiguo.']], pista: 'Esa no cambia si alguien cocina o no. Busca lo que solo pasa cuando se acaba de cocinar.' }, 'La olla caliente y el olor muestran que hace poco se cocinó; las baldosas y el reloj no dicen nada de eso.')],
    ['Causas y sentimientos',
      xpMira('hoja', 'Los **gestos** y las **acciones** dejan ver cómo se siente alguien y por qué pasa algo.', { paras: [['Camila miró el reloj por quinta vez.'], ['Movía el pie sin parar.'], ['Cuando oyó su nombre, respiró hondo.']] }, [
        ['Ninguna oración dice cómo se siente Camila.', {}],
        ['Pero mira el reloj una y otra vez: está esperando algo.', { luz: [0] }],
        ['Mueve el pie sin parar: no está tranquila.', { luz: [1] }],
        ['Al oír su nombre respira hondo: le toca a ella.', { luz: [2] }],
        ['Deducción: Camila está nerviosa porque espera su turno.', { nota: { 1: 'nerviosa' } }],
      ], 'Los gestos y las acciones muestran sentimientos que el texto no nombra.'),
      xpHaz('hoja', 'Pon al margen cómo se siente cada persona.', { modo: 'margen', rotulos: ['siente orgullo', 'siente tristeza', 'siente miedo'], meta: [2, 0, 1], paras: [['Al ver la sombra,', 'Leo se tapó hasta la cabeza.'], ['Mostró el diploma a todos', 'y no paraba de sonreír.'], ['Guardó la foto de su abuela', 'y se quedó mirando el piso.']], pista: 'Ese sentimiento no explica lo que hace. Mira sus gestos.' }, 'Taparse muestra miedo, mostrar el diploma orgullo y mirar el piso con la foto, tristeza.')],
    ['Sin pasarse',
      xpMira('hoja', 'Una deducción dice **solo lo que las pistas permiten**. Si inventa, es una suposición.', { letras: ['texto', '1', '2'], paras: [['La vecina sale cada mañana con una caja de herramientas.'], ['Quizá su trabajo es arreglar cosas.'], ['Es la mejor electricista del país.']] }, [
        ['Hay una sola pista: la caja de herramientas.', { luz: [0] }],
        ['Se puede pensar que en su trabajo usa herramientas.', { luz: [1], nota: { 1: 'se deduce' } }],
        ['Que sea la mejor del país no sale de ninguna parte.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['Antes de aceptar una idea, señala la pista que la apoya.', { luz: [0, 1] }],
      ], 'Si no puedes señalar la pista, no es una deducción: es una suposición.'),
      xpHaz('hoja', '«El niño llegó con las rodillas raspadas y la bicicleta torcida.» **Tacha** las dos ideas que se pasan.', { modo: 'tacha', meta: [1, 2], paras: [['Parece que se cayó de la bicicleta.'], ['Nunca volverá a montar.'], ['Lo atropelló un camión rojo.']], pista: 'Esa sí tiene dos pistas que la apoyan. Tacha las que nadie puede señalar en el texto.' }, 'La caída tiene pistas; que no vuelva a montar y el camión rojo son inventos.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** pistas que muestran que esta familia se está mudando.', { modo: 'toca', meta: [0, 1], paras: [['La sala estaba llena de cajas marcadas.'], ['Los cuadros ya no colgaban en las paredes.'], ['El gato dormía junto a la ventana.'], ['Era un martes por la tarde.']], pista: 'Eso puede pasar cualquier día en cualquier casa. Busca lo que solo se ve cuando alguien se va.' }, 'Las cajas marcadas y las paredes sin cuadros apuntan a una mudanza.')],
  ], 'Deducir es saber lo que no está escrito a partir de pistas que sí lo están, sin pasarse.');

  xpAmplia('icf-lc-inferir-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: lo que no se dice',
        xpMira('hoja', 'Un texto no lo cuenta todo. A veces hay que **leer entre líneas**.', { paras: [['Juan entró a la casa empapado.'], ['Traía los zapatos llenos de barro.'], ['Dejó un paraguas roto junto a la puerta.']] }, [
          ['En la lección de las voces viste quién dice cada cosa. Hoy: lo que nadie dice.', {}],
          ['El texto no dice en ningún lado que haya llovido.', {}],
          ['Pero Juan entró empapado, con barro y con un paraguas.', { luz: [0, 1, 2] }],
          ['Con esas pistas se sabe que afuera llovió.', { nota: { 2: 'llovió' } }],
          ['Eso es deducir: saber algo no escrito gracias a pistas que sí lo están.', {}],
        ], 'Deducir es saber algo que no está escrito gracias a pistas que sí lo están.'),
        xpHaz('hoja', 'Toca las **pistas** de que van a celebrar un cumpleaños.', { modo: 'toca', meta: [0, 1, 3], paras: [['En la mesa había una torta con nueve velas.'], ['Del techo colgaban globos.'], ['La casa queda en la carrera quinta.'], ['Todos esperaban escondidos para gritar.']], pista: 'La dirección no cambia si hay fiesta o no. Toca lo que solo pasa en una celebración.' }, 'La torta, los globos y la gente escondida anuncian un cumpleaños sorpresa.'),
        xpHaz('hoja', 'Pon al margen lo que se **deduce** de cada escena.', { modo: 'margen', rotulos: ['es de madrugada', 'tiene mucho frío', 'va a viajar'], meta: [1, 0, 2], paras: [['Ana tiritaba', 'y se frotaba los brazos.'], ['Los faroles seguían encendidos', 'y empezaban a cantar los gallos.'], ['Cerró la maleta', 'y revisó el pasaje.']], pista: 'Esa idea no sale de esas pistas. Piensa en qué momento o situación pasa algo así.' }, 'Tiritar muestra frío, los gallos con faroles la madrugada y la maleta con el pasaje, un viaje.')],
    ],
    despues: [
      ['Más difícil: decir lo contrario',
        xpMira('hoja', 'A veces las pistas muestran que alguien quiere decir **lo contrario** de lo que dice.', { paras: [['Andrés llegó una hora tarde.'], ['La profesora miró el reloj y arrugó la frente.'], ['«¡Qué puntual!», le dijo.']] }, [
          ['La frase dice una cosa: que Andrés es puntual.', { luz: [2] }],
          ['Pero llegó una hora tarde.', { luz: [0] }],
          ['Y ella arruga la frente mientras mira el reloj.', { luz: [1] }],
          ['Las pistas muestran que quiso decir lo contrario.', { nota: { 2: 'al revés' } }],
          ['Es una ironía: un reclamo vestido de elogio.', {}],
        ], 'Cuando las pistas chocan con las palabras, alguien puede estar diciendo lo contrario.'),
        xpHaz('hoja', '«—Qué rico almuerzo —dijo Nico…» Toca la pista que muestra que **no** le gustó.', { modo: 'toca', meta: [1], paras: [['—Qué rico almuerzo —dijo Nico,'], ['y empujó el plato lleno hacia el centro.'], ['Era la una de la tarde.']], pista: 'Busca lo que hace con la comida, no lo que dice ni la hora.' }, 'Si le gustara, comería: empujar el plato lleno muestra lo contrario de sus palabras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta así: «De la información anterior **se puede deducir** que…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que abrieron la ciclorruta, el parqueadero de bicicletas del colegio no alcanza.'], ['Más estudiantes llegan en bicicleta.'], ['Todos los estudiantes tienen bicicleta.'], ['La ciclorruta está pintada de azul.'], ['El colegio cerró el parqueadero.']] }, [
        ['La pista: el parqueadero de bicicletas ya no alcanza.', { luz: [0] }],
        ['La B dice «todos»: la pista no llega tan lejos.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['La C habla de un color que nadie menciona.', { luz: [3], nota: { 3: 'sin pista' } }],
        ['La D choca con el texto: el parqueadero se usa.', { luz: [4], nota: { 4: 'contradice' } }],
        ['La A sale de la pista: es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Descarta lo que exagera, lo que no tiene pista y lo que contradice el texto.'),
      xpHaz('hoja', '«Don Luis ahora abre a las cinco y pone un termo de tinto en la puerta.» ¿Qué se puede deducir?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Ya no vende pan.'], ['Quiere atraer a quienes madrugan.'], ['Todo el barrio toma tinto.'], ['Va a cerrar la tienda.']], pista: 'Esa opción no tiene pista o dice de más. Piensa para quién sirve abrir temprano con tinto.' }, 'Abrir temprano y ofrecer tinto muestra que busca clientes madrugadores.')],
    cierre: 'Deducir es juntar pistas: lo que se ve en los gestos y los hechos, sin inventar ni exagerar.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · para qué se escribió
  xpLec('icf-lc-inferir-2', [
    ['La forma delata',
      xpMira('hoja', 'La **fuente**, los **verbos** y la **forma** avisan para qué se escribió.', { paras: [['Fuente: manual de la licuadora'], ['1. Desconecta el aparato antes de limpiarlo.'], ['Fuente: columna de opinión'], ['Creo que el barrio merece un parque.']] }, [
        ['La fuente avisa antes de leer: un manual enseña a usar algo.', { luz: [0] }],
        ['Sus verbos dan órdenes y los pasos van numerados.', { luz: [1] }],
        ['Una columna de opinión quiere defender una idea.', { luz: [2] }],
        ['«Creo» y «merece» delatan que busca convencer.', { luz: [3] }],
      ], 'La fuente, los verbos y la forma adelantan para qué se escribió un texto.'),
      xpHaz('hoja', 'Toca la oración que delata que este texto quiere **convencer**.', { modo: 'toca', meta: [2], paras: [['El parque mide media hectárea.'], ['Tiene dos canchas y un columpio.'], ['¡Firma para que no lo vendan!']], pista: 'Esa solo da un dato. Busca la que te pide algo.' }, '«¡Firma!» le pide al lector que actúe; las otras dos solo describen.')],
    ['Cuatro propósitos',
      xpMira('hoja', 'Casi todo texto busca una de cuatro cosas: **informar**, **contar**, **instruir** o **convencer**.', { paras: [['El dengue se transmite por la picadura de un zancudo.'], ['Mi abuelo tuvo dengue y pasó una semana en cama.'], ['Voltea las vasijas donde se acumule agua.'], ['¡Cuida hoy mismo tu patio!']] }, [
        ['Informar es dar datos sin pedirte nada.', { luz: [0], nota: { 0: 'informa' } }],
        ['Contar es narrar lo que le pasó a alguien.', { luz: [1], nota: { 1: 'cuenta' } }],
        ['Instruir es decir cómo se hace algo.', { luz: [2], nota: { 2: 'instruye' } }],
        ['Convencer es pedirte que pienses o hagas algo.', { luz: [3], nota: { 3: 'convence' } }],
      ], 'Informa quien da datos, cuenta quien narra, instruye quien da pasos y convence quien pide.'),
      xpHaz('hoja', 'Pon al margen lo que hace cada texto.', { modo: 'margen', rotulos: ['instruye', 'informa', 'cuenta'], meta: [1, 2, 0], paras: [['Las plantas fabrican su alimento en las hojas.'], ['Aquella tarde, Rita perdió su sombrero.'], ['Lava, pela y pica la fruta.']], pista: 'Ese rótulo no va ahí. ¿Da un dato, narra algo o dice qué hacer?' }, 'Las hojas son un dato, el sombrero una historia y lavar la fruta, un paso.')],
    ['La parte y el todo',
      xpMira('hoja', 'Un texto puede **contar** o **informar** en una parte para lograr **otra cosa** en conjunto.', { paras: [['Mi prima se cayó por culpa del andén roto.'], ['En la cuadra hay siete huecos más.'], ['La alcaldía tiene que arreglarlo ya.']] }, [
        ['La primera oración cuenta un caso.', { luz: [0], nota: { 0: 'cuenta' } }],
        ['La segunda da un dato.', { luz: [1], nota: { 1: 'informa' } }],
        ['La última pide algo.', { luz: [2], nota: { 2: 'pide' } }],
        ['El caso y el dato sirven para apoyar la petición.', { luz: [0, 1] }],
        ['Por eso el propósito de todo el texto es convencer.', { luz: [2] }],
      ], 'El propósito de todo el texto es aquello a lo que sirven sus partes.'),
      xpHaz('hoja', '«El caño trae basura. Mi hijo vio allí un pez muerto. ¡Limpiémoslo el sábado!» **Tacha** lo que no es el propósito.', { modo: 'tacha', meta: [0, 2], paras: [['Enseñar cómo viven los peces.'], ['Lograr que limpien el caño.'], ['Contar la vida de un niño.']], pista: 'Ese sí es lo que busca el texto. Tacha los que solo tocan un detalle.' }, 'El pez y el niño son parte del argumento: el texto quiere que limpien el caño.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que muestra **para qué** se escribió todo el texto.', { modo: 'toca', meta: [2], paras: [['Cada año, muchos perros quedan en la calle.'], ['Manchas pasó dos inviernos bajo un puente.'], ['Antes de comprar un perro, adopta uno.']], pista: 'Esa cuenta o informa. Busca la que le pide algo a quien lee.' }, 'El dato y la historia de Manchas apoyan la petición: adoptar.')],
  ], 'Para saber el propósito, mira la fuente, los verbos y, sobre todo, lo que el texto busca lograr en conjunto.');

  xpAmplia('icf-lc-inferir-2', {
    conecta: 'icf-lc-inferir-1',
    desde: [
      ['Desde cero: todo texto busca algo',
        xpMira('hoja', 'Nadie escribe porque sí: detrás de cada texto hay un **para qué**.', { paras: [['Receta: pica dos tomates.'], ['Noticia: ayer subió el río.'], ['Aviso: ¡cierra la llave!']] }, [
          ['En la lección de las pistas dedujiste lo que no estaba escrito.', {}],
          ['Hoy se deduce para qué escribió cada autor.', {}],
          ['La receta quiere que hagas algo paso a paso.', { luz: [0] }],
          ['La noticia quiere que sepas lo que pasó.', { luz: [1] }],
          ['El aviso quiere que actúes enseguida.', { luz: [2] }],
        ], 'Todo texto se escribe para algo: informar, contar, enseñar a hacer o convencer.'),
        xpHaz('hoja', 'Pon al margen qué quiere cada texto.', { modo: 'margen', rotulos: ['que lo apoyes', 'que oigas una historia', 'que sepas hacer algo'], meta: [2, 0, 1], paras: [['Corta el papel y dóblalo por la mitad.'], ['Compra en la tienda del barrio: ¡apóyala!'], ['Había una vez un sapo que quería volar.']], pista: 'Ese no es el propósito de ese texto. ¿Te enseña, te pide o te cuenta?' }, 'Doblar enseña a hacer, «apóyala» pide algo y el sapo abre una historia.'),
        xpHaz('hoja', 'Toca los textos que solo quieren **informar**.', { modo: 'toca', meta: [0, 2], paras: [['El museo abre de martes a domingo.'], ['¡No te pierdas el mejor museo!'], ['La entrada cuesta 5 000 pesos.'], ['Una noche, el celador del museo vio un dragón.']], pista: 'Ese te anima a ir o te cuenta una historia. Busca los que solo dan un dato.' }, 'El horario y el precio son datos; el otro invita y el último narra.')],
    ],
    despues: [
      ['Más difícil: el propósito disfrazado',
        xpMira('hoja', 'Un texto puede **parecer** un cuento o una noticia y querer **vender** o convencer.', { paras: [['Pedro siempre llegaba cansado al trabajo.'], ['Un día probó el colchón Nube.'], ['Hoy duerme feliz. ¡Pide el tuyo!']] }, [
          ['Al comienzo parece un cuento sobre Pedro.', { luz: [0, 1] }],
          ['Pero mira cómo termina.', { luz: [2] }],
          ['«Pide el tuyo» le habla directo a quien lee.', { nota: { 2: 'la petición' } }],
          ['Es publicidad: la historia está ahí para vender.', { nota: { 1: 'quiere vender' } }],
        ], 'Aunque empiece como cuento, mira el final: ahí se ve lo que de verdad busca.'),
        xpHaz('hoja', 'Toca la parte que delata que esta «noticia» es en realidad **publicidad**.', { modo: 'toca', meta: [1], paras: [['Expertos recuerdan la importancia de tomar agua.'], ['Por eso las botellas Manantial son su única opción.'], ['El cuerpo la necesita todos los días.']], pista: 'Eso podría salir en una noticia. Busca la parte que empuja a comprar una marca.' }, 'Nombrar una marca como «única opción» muestra que quieren vender.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es el **propósito principal** del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Lavarse las manos evita enfermedades. Moja, enjabona y frota veinte segundos. ¡Hazlo antes de comer!'], ['Contar la historia del jabón.'], ['Lograr que la gente se lave bien las manos.'], ['Vender una marca de toallas.'], ['Describir una cocina.']] }, [
        ['El texto informa, da pasos y termina pidiendo algo.', { luz: [0] }],
        ['La A habla de una historia que nadie cuenta.', { luz: [1], nota: { 1: 'no está' } }],
        ['La C y la D hablan de cosas que ni se nombran.', { luz: [3, 4] }],
        ['La B recoge el dato, los pasos y la petición.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'El propósito principal debe explicar todas las partes del texto, no solo una.'),
      xpHaz('hoja', '«El colibrí bate las alas muy rápido y puede quedarse quieto en el aire.» ¿Para qué se escribió?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['Para convencer de comprar un colibrí.'], ['Para enseñar a cazar aves.'], ['Para contar un recuerdo de infancia.'], ['Para informar cómo es el colibrí.']], pista: 'El texto no pide nada ni narra un recuerdo. ¿Qué hace con los datos?' }, 'Solo describe cómo vuela el ave: su propósito es informar.')],
    cierre: 'Informar, contar, instruir o convencer: la fuente, los verbos y el final delatan el propósito.',
  });

  // --------------------------------------------------------------------------------------------------- 3 · hecho y opinión
  xpLec('icf-lc-inferir-3', [
    ['Palabras que avisan',
      xpMira('hoja', 'Algunas palabras **avisan** que viene una opinión.', { paras: [['Para mí, el mango es la mejor fruta.'], ['Deberían sembrar más árboles.'], ['La finca produce mango en junio.']] }, [
        ['«Para mí» avisa que viene un juicio personal.', { luz: [0] }],
        ['«La mejor» califica: otra persona puede pensar distinto.', { nota: { 0: 'opinión' } }],
        ['«Deberían» dice cómo tendrían que ser las cosas.', { luz: [1], nota: { 1: 'opinión' } }],
        ['La tercera dice cuándo produce: eso se puede revisar.', { luz: [2], nota: { 2: 'hecho' } }],
      ], '«Creo», «mejor», «deberían» o «lamentablemente» suelen anunciar una opinión.'),
      xpHaz('hoja', 'Toca las **palabras que avisan** una opinión.', { modo: 'toca', meta: [1, 4], paras: [['La obra,', 'lamentablemente,', 'empezó en abril.'], ['El puente', 'debería', 'tener barandas.']], pista: 'Eso dice qué cosa es o cuándo pasó. Busca la palabra que juzga o pide.' }, '«Lamentablemente» juzga y «debería» dice cómo tendría que ser el puente.')],
    ['Lo que alguien dijo',
      xpMira('hoja', 'Que alguien opine algo **es un hecho**; lo que opina **sigue siendo opinión**.', { paras: [['El alcalde habló el lunes en la radio.'], ['«Este es el parque más lindo del país».']] }, [
        ['Que habló el lunes se puede revisar en la grabación.', { luz: [0], nota: { 0: 'hecho' } }],
        ['Las comillas guardan la voz de otra persona.', { luz: [1] }],
        ['Lo que dijo es un juicio suyo.', { luz: [1], nota: { 1: 'opinión' } }],
        ['Que lo diga una autoridad no lo vuelve un hecho.', { luz: [0, 1] }],
      ], 'Reportar una opinión no la convierte en un hecho.'),
      xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', rotulos: ['opinión citada', 'hecho que se reporta'], meta: [1, 0], paras: [['La entrenadora declaró tras el partido:'], ['«Jugamos como reinas».']], pista: 'Piensa cuál se puede comprobar con una grabación y cuál es un juicio.' }, 'Que declaró es comprobable; «como reinas» es lo que ella opina.')],
    ['Opinión con apoyo',
      xpMira('hoja', 'Los **hechos** pueden apoyar una opinión sin convertirla en hecho.', { paras: [['Conviene poner un semáforo en la esquina.'], ['En un año hubo seis choques allí.'], ['Además, la esquina es muy fea.']] }, [
        ['La primera es una opinión: dice qué conviene.', { luz: [0], nota: { 0: 'opinión' } }],
        ['La segunda es un hecho que la apoya.', { luz: [1], nota: { 1: 'apoyo' } }],
        ['La tercera es otra opinión y no apoya el semáforo.', { luz: [2], nota: { 2: 'no apoya' } }],
        ['Con buenos hechos, una opinión pesa más.', { luz: [0, 1] }],
      ], 'Una opinión con hechos pesa más, pero sigue siendo opinión.'),
      xpHaz('hoja', 'Toca el **hecho** que apoya la idea de arreglar la gotera del salón.', { modo: 'toca', meta: [1], paras: [['El salón es feísimo.'], ['Ayer se mojaron tres computadores.'], ['A nadie debería gustarle ese salón.']], pista: 'Esa es un juicio. Busca algo que se pueda contar y que muestre el daño.' }, 'Los tres computadores mojados se pueden comprobar y muestran por qué arreglarla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** oraciones que se pueden comprobar.', { modo: 'toca', meta: [0, 2], paras: [['La feria fue el sábado.'], ['Estuvo espectacular.'], ['Se vendieron 80 boletas.'], ['Ojalá la repitan pronto.']], pista: 'Esa dice cómo le pareció a alguien o qué desea. Busca fechas y cuentas.' }, 'La fecha y las boletas se revisan; «espectacular» y «ojalá» son juicios y deseos.')],
  ], 'Un hecho se comprueba; una opinión se juzga. Las palabras que califican o piden la delatan.');

  xpAmplia('icf-lc-inferir-3', {
    conecta: 'icf-lc-inferir-2',
    desde: [
      ['Desde cero: se comprueba o se juzga',
        xpMira('hoja', 'Hay oraciones que se **comprueban** y oraciones que se **discuten**.', { paras: [['La cancha mide 28 metros de largo.'], ['La cancha es la más bonita.']] }, [
          ['En la lección del propósito viste textos que informan y textos que convencen.', {}],
          ['Esta oración se revisa con un metro.', { luz: [0], nota: { 0: 'hecho' } }],
          ['Esta otra depende del gusto de cada quien.', { luz: [1], nota: { 1: 'opinión' } }],
          ['Si ninguna medida o registro puede decidirlo, es una opinión.', { luz: [1] }],
          ['Los hechos sirven para informar; las opiniones suelen querer convencer.', {}],
        ], 'Un hecho se puede comprobar; una opinión dice lo que alguien juzga o prefiere.'),
        xpHaz('hoja', 'Toca las oraciones que son **hechos**.', { modo: 'toca', meta: [0, 2], paras: [['El colegio tiene 12 salones.'], ['Las clases de arte son aburridas.'], ['El recreo dura 30 minutos.'], ['El uniforme es horrible.']], pista: 'Esa depende de quién la diga. Busca lo que se puede contar o medir.' }, 'Los salones se cuentan y el recreo se mide con un reloj.'),
        xpHaz('hoja', 'Ahora **tacha** las opiniones.', { modo: 'tacha', meta: [1, 3], paras: [['El bus pasa a las 6:15.'], ['Es el peor bus de la ciudad.'], ['El pasaje cuesta 2 900 pesos.'], ['Viajar en él es un fastidio.']], pista: 'Eso se puede revisar con un reloj o un recibo. Tacha lo que juzga.' }, '«El peor» y «un fastidio» juzgan; la hora y el pasaje se comprueban.')],
    ],
    despues: [
      ['Más difícil: la opinión disfrazada',
        xpMira('hoja', 'Algunas opiniones se **visten de hecho** para que nadie las discuta.', { paras: [['Es un hecho que el fútbol es el mejor deporte.'], ['En el curso, 18 de 30 prefieren el fútbol.'], ['Todo el mundo sabe que es el más emocionante.']] }, [
          ['Empezar con «es un hecho» no vuelve hecho un juicio.', { luz: [0], nota: { 0: 'opinión' } }],
          ['Los 18 de 30 sí se pueden contar en el curso.', { luz: [1], nota: { 1: 'hecho' } }],
          ['«Todo el mundo sabe» presiona, pero no prueba nada.', { luz: [2], nota: { 2: 'opinión' } }],
          ['Y ojo: algo comprobable puede resultar falso; por eso se revisa.', { luz: [1] }],
        ], 'Una opinión puede vestirse de hecho: pregunta qué cuenta o registro la probaría.'),
        xpHaz('hoja', 'Toca el único **hecho**.', { modo: 'toca', meta: [1], paras: [['Sin duda, es la canción más bella.'], ['La canción dura tres minutos.'], ['Cualquiera sabe que su letra es genial.']], pista: 'Esa suena segura, pero juzga. Busca lo que se puede medir.' }, 'La duración se mide; «sin duda» y «cualquiera sabe» no prueban nada.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál de los siguientes enunciados es una **opinión**?».', { letras: ABCD, paras: [['La biblioteca abrió en 2019.'], ['Tiene tres mil libros.'], ['Es el lugar más agradable del pueblo.'], ['Cierra los domingos.']] }, [
        ['La A se revisa en un documento: es un hecho.', { luz: [0] }],
        ['La B se puede contar libro por libro.', { luz: [1] }],
        ['La D se comprueba yendo un domingo.', { luz: [3] }],
        ['La C juzga con «más agradable»: es la opinión.', { luz: [2], nota: { 2: 'opinión' } }],
      ], 'Descarta lo que se puede contar, medir o revisar: lo que queda juzgando es la opinión.'),
      xpHaz('hoja', '¿Cuál de estos enunciados es un **hecho**? Tócalo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Cada empanada cuesta 2 000 pesos.'], ['Comer empanada alegra la tarde.'], ['Deberían hacerlas más grandes.'], ['Son las más ricas del barrio.']], pista: 'Esa depende del gusto o dice cómo deberían ser. Busca lo que se comprueba.' }, 'El precio se revisa al pagar; las demás son gustos o deseos.')],
    cierre: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.',
  });
}
