// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja»: el texto es la escena. Los «Tu turno»
// se hacen sobre el texto (subrayar, tachar, poner una nota al margen); solo la práctica del examen trae opciones A–D. Textos
// breves propios, distintos de los de los ejercicios (js/courses/preicfes-lc-bases.js).
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpLec('icf-lc-bases-1', [
    ['Tema e idea principal',
      xpMira('hoja', 'El **tema** dice de qué habla un texto. La **idea principal** dice qué afirma el texto sobre ese tema.', { paras: [['Las abejas visitan miles de flores al día.'], ['Al pasar de una a otra, llevan polen.'], ['Sin ese polen, muchas plantas no darían fruto.']] }, [
        ['El tema es fácil de ver: las abejas.', { luz: [0], nota: { 0: 'tema' } }],
        ['Pero ¿qué dice el texto de las abejas?', {}],
        ['Que llevan polen de una flor a otra.', { luz: [1] }],
        ['Y que sin ese polen muchas plantas no darían fruto.', { luz: [2] }],
        ['La idea principal: las abejas ayudan a que las plantas den fruto.', { luz: [1, 2], nota: { 2: 'idea principal' } }],
      ], 'El tema dice de qué habla el texto; la idea principal, qué dice de ese tema.'),
      xpHaz('hoja', 'Subraya la oración que dice la **idea principal**: las demás son ejemplos.', { modo: 'toca', meta: [0], paras: [['Los perros hacen muchos trabajos.', 'Guían a personas que no ven,', 'buscan gente bajo los escombros', 'y cuidan rebaños.']], pista: 'Esa es un ejemplo. Busca la oración que reúne a todas las demás.' }, 'Los tres trabajos son ejemplos de la primera oración: los perros hacen muchos trabajos.')],
    ['Dónde se esconde la idea',
      xpMira('hoja', 'La idea principal suele estar **al comienzo** o **al final**. Es la oración que recoge a las demás.', { paras: [['Antes, en la vereda, los niños estudiaban con velas.'], ['El año pasado llegaron paneles solares a cada casa.'], ['Ahora hay luz para leer y la tienda abre de noche.'], ['La energía del sol cambió la vida de la vereda.']] }, [
        ['A veces la idea principal va primero y después vienen los ejemplos.', {}],
        ['Otras veces llega al final, después de contar lo que pasó.', {}],
        ['Aquí las tres primeras cuentan los hechos: antes, la llegada y ahora.', { luz: [0, 1, 2] }],
        ['La última los recoge todos: esa es la idea principal.', { luz: [3], nota: { 3: 'idea principal' } }],
        ['Pregúntale a cada oración: ¿esta resume a las otras?', {}],
      ], 'La idea principal suele estar al comienzo o al final: es la oración que recoge a las demás.'),
      xpHaz('hoja', 'Subraya la oración que **recoge** a las demás.', { modo: 'toca', meta: [3], paras: [['El parque tenía basura en los prados.'], ['Los vecinos hicieron una jornada de limpieza.'], ['Sembraron flores y pintaron las bancas.'], ['Entre todos, el parque volvió a ser un lugar bonito.']], pista: 'Esa cuenta un solo hecho. Busca la que dice lo que lograron todos esos hechos juntos.' }, 'La última recoge la basura, la limpieza y las flores: el parque volvió a ser bonito.')],
    ['Ni detalle ni exageración',
      xpMira('hoja', 'Una buena idea principal tiene la **talla justa**: no se queda en un detalle ni dice más que el texto.', { letras: ['texto', '1', '2', '3'], paras: [['Las lluvias dañaron la vía y varias veredas quedaron incomunicadas una semana.'], ['La vía se dañó.'], ['Las lluvias dejaron incomunicadas varias veredas.'], ['Las lluvias destruyeron todo el país.']] }, [
        ['Arriba, el texto. Abajo, tres resúmenes.', { luz: [0] }],
        ['El primero es cierto, pero se queda en una parte: un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['El tercero dice «todo el país»: el texto habla de varias veredas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['El segundo cubre todo el texto sin agregar nada: es el justo.', { luz: [2], nota: { 2: 'justa' } }],
        ['Desconfía de palabras como «todo», «siempre» o «nunca».', {}],
      ], 'La idea justa cubre todo el texto; un detalle se queda corto y una exageración dice más de lo escrito.'),
      xpHaz('hoja', '«El colegio abrió una biblioteca con libros de las familias y los niños leen más». Pon al margen la talla de cada resumen.', { modo: 'margen', rotulos: ['justa', 'dice de más', 'se queda en un detalle'], meta: [2, 0, 1], paras: [['Las familias donaron libros.'], ['Una biblioteca nueva hizo que los niños leyeran más.'], ['Ahora todos los niños del país leen.']], pista: 'Ese resumen no tiene esa talla. Compara cuánto del texto cubre cada uno.' }, 'Los libros donados son un detalle; «todos los niños del país» exagera; la del medio es la justa.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que dice la idea principal de **todo** el texto.', { modo: 'toca', meta: [4], paras: [['Doña Inés vende empanadas en la esquina del colegio.', 'Las hace desde las cuatro de la mañana.'], ['Con ese negocio pagó el estudio de sus tres hijos.'], ['Hoy uno es enfermero y otra, profesora.'], ['Su puesto de empanadas le cambió el futuro a su familia.']], pista: 'Esa oración cuenta un hecho. Busca la que reúne todo lo que pasó.' }, 'La última oración recoge todo: el puesto de empanadas le cambió el futuro a su familia.')],
  ], 'El tema es de qué habla el texto; la idea principal, qué dice de él, con la talla justa.');

  xpAmplia('icf-lc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: de qué habla un texto',
        xpMira('hoja', 'Antes de responder nada, una pregunta sencilla: **¿de qué hablan todas las oraciones?** Eso es el tema.', { paras: [['Título: Gatos de día, gatos de noche'], ['Los gatos duermen casi todo el día.'], ['Cazan de noche, cuando hay silencio.'], ['Por eso, de día, buscan un rincón tibio.']] }, [
          ['Antes de leer, el título ya avisa de qué se va a hablar.', { luz: [0], nota: { 0: 'el aviso' } }],
          ['Tres oraciones. ¿De qué hablan todas?', { luz: [1, 2, 3] }],
          ['La primera habla de gatos que duermen; la segunda, de gatos que cazan.', { luz: [1, 2] }],
          ['La tercera, de gatos que buscan dónde dormir.', { luz: [3] }],
          ['Todas hablan de lo mismo, como anunciaba el título: los gatos. Ese es el tema.', { luz: [0, 1, 2, 3], nota: { 1: 'tema: los gatos' } }],
        ], 'El tema es de qué hablan todas las oraciones. El título suele anunciarlo antes de leer.'),
        xpHaz('hoja', 'Pon al margen el **tema** de cada grupo de oraciones.', { modo: 'margen', rotulos: ['la lluvia', 'un partido', 'las abejas'], meta: [0, 2, 1], paras: [['Ayer llovió toda la tarde.', 'Las calles se llenaron de charcos.'], ['Las abejas visitan las flores.', 'Con el néctar hacen miel.'], ['El partido terminó dos a uno.', 'El gol llegó en el último minuto.']], pista: 'Ese no es el tema de ese grupo. Mira de qué hablan sus dos oraciones.' }, 'Cada grupo habla de una sola cosa: la lluvia, las abejas y un partido.'),
        xpHaz('hoja', 'Una oración se coló. Subraya la que **no habla del tema**.', { modo: 'toca', meta: [2], paras: [['El río Magdalena es el principal río de Colombia.'], ['Atraviesa el país de sur a norte.'], ['Mi primo tiene una bicicleta roja.'], ['Desemboca en el mar Caribe, cerca de Barranquilla.']], pista: 'Esa sí habla del río. Busca la que habla de otra cosa.' }, 'Todas hablan del río Magdalena, menos la de la bicicleta.')],
    ],
    despues: [
      ['Más difícil: la idea que no está escrita',
        xpMira('hoja', 'A veces **ninguna oración** dice la idea principal. Entonces hay que armarla con lo que tienen en común todas.', { paras: [['En marzo, la quebrada se secó.'], ['En abril, se murieron los peces.'], ['En mayo, los vecinos tuvieron que comprar agua.']] }, [
          ['Ninguna de las tres resume a las otras.', {}],
          ['Hay que juntarlas: ¿qué tienen en común?', { luz: [0, 1, 2] }],
          ['Todo empezó cuando la quebrada se secó.', { luz: [0], nota: { 0: 'la causa' } }],
          ['Los peces y la compra de agua son sus consecuencias.', { luz: [1, 2] }],
          ['Idea armada: la sequía de la quebrada trajo problemas al pueblo.', { luz: [0, 1, 2] }],
        ], 'Si ninguna oración dice la idea principal, se arma juntando lo que tienen en común todas.'),
        xpHaz('hoja', '«El bus pasa cada hora. La carretera tiene huecos. El puesto de salud queda a dos horas.» **Tacha** las dos que no sirven como idea principal.', { modo: 'tacha', meta: [1, 2], paras: [['Llegar a los servicios es difícil en la vereda.'], ['El bus es amarillo.'], ['En la vereda nadie se enferma.']], pista: 'Esa sí junta las tres oraciones. Tacha las que no salen del texto.' }, 'La idea armada es que llegar a los servicios es difícil. El color del bus no está y que nadie se enferme es inventado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, la idea principal se pregunta así: «¿Cuál enunciado expresa mejor la idea principal del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La radio comunitaria transmite las noticias de la vereda, avisa cuándo llega el médico y pone la música de las fiestas. Para muchos, es la voz del pueblo.'], ['La radio pone música en las fiestas.'], ['La radio comunitaria es la voz que une al pueblo.'], ['Todas las radios del país son comunitarias.'], ['El médico llega a la vereda.']] }, [
        ['Primero, el tema: la radio comunitaria.', { luz: [0] }],
        ['La A es un detalle: la música es solo una de las tres cosas.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La C exagera: el texto habla de una radio, no de todas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['La D no habla del tema: habla del médico.', { luz: [4], nota: { 4: 'otro tema' } }],
        ['La B recoge todo el texto. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Descarta los detalles, las exageraciones y lo que habla de otro tema: queda la idea justa.'),
      xpHaz('hoja', '«Los manglares frenan las olas y son casa de peces y cangrejos. Sin ellos, la costa quedaría desprotegida.» Toca la idea principal.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Los cangrejos viven en los manglares.'], ['Los manglares protegen la costa y la vida que hay en ella.'], ['Todas las costas del mundo tienen manglares.'], ['Las olas son muy fuertes.']], pista: 'Esa opción es un detalle o dice de más. Busca la que recoge todo el texto.' }, 'Los manglares protegen la costa y a los animales: eso recoge las dos oraciones.')],
    cierre: 'El tema es de qué habla el texto; la idea principal, qué dice de él: al comienzo, al final o armada, con la talla justa.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpLec('icf-lc-bases-2', [
    ['Las pistas alrededor',
      xpMira('hoja', 'El texto deja **pistas** junto a la palabra difícil: la explica, da un ejemplo o dice lo contrario.', { paras: [['La niña era', 'tímida:', 'casi nunca hablaba en clase.'], ['Hay animales', 'nocturnos,', 'como el búho y el murciélago.'], ['El arcoíris es', 'efímero;', 'las montañas, en cambio, duran siempre.']] }, [
        ['Tímida: lo que sigue a los dos puntos la explica.', { luz: [1, 2], nota: { 0: 'explica' } }],
        ['Nocturnos: el búho y el murciélago son ejemplos.', { luz: [4, 5], nota: { 1: 'ejemplo' } }],
        ['Efímero: «en cambio» lo opone a algo que dura siempre.', { luz: [7, 8], nota: { 2: 'contraste' } }],
        ['Así se sabe que efímero es lo que dura poco.', { sello: { 7: 'dura poco' } }],
        ['Ojo: «como» también compara con algo de otra clase: «suave como una almohada».', {}],
        ['Explicación, ejemplo, comparación y contraste: pistas distintas.', {}],
      ], 'Las pistas están alrededor de la palabra: una explicación, un ejemplo o un contraste.'),
      xpHaz('hoja', 'Pon al margen qué tipo de pista ayuda en cada oración.', { modo: 'margen', rotulos: ['contrasta', 'explica', 'da un ejemplo'], meta: [1, 2, 0], paras: [['La fruta estaba', 'madura,', 'es decir, lista para comer.'], ['Hay deportes', 'acuáticos,', 'como la natación y el remo.'], ['Juan es', 'locuaz;', 'su hermano, en cambio, casi no habla.']], pista: 'Esa pista es de otro tipo. Mira la palabra que viene después: «es decir», «como» o «en cambio».' }, '«Es decir» explica, «como» da ejemplos y «en cambio» contrasta.')],
    ['Palabras que apuntan',
      xpMira('hoja', 'Palabras como **lo**, **ella**, **esos** o **uno** no dicen nada solas: **apuntan** a algo dicho antes.', { paras: [['Laura', 'encontró', 'un perro', 'en la calle.'], ['Lo', 'llevó a su casa', 'y le puso agua.']] }, [
        ['¿Qué llevó Laura a su casa? El texto dice «lo».', { luz: [4] }],
        ['Busca hacia atrás algo masculino y singular.', {}],
        ['«Un perro»: es masculino, es uno y se puede llevar.', { luz: [2, 4], sello: { 4: 'el perro' } }],
        ['Ponlo en su lugar: «llevó el perro a su casa». Tiene sentido.', {}],
      ], 'Una palabra que apunta se entiende buscando hacia atrás lo que concuerda en género, número y sentido.'),
      xpHaz('hoja', 'Subraya a qué apunta **«ella»** en «… y ella les dio la bienvenida».', { modo: 'toca', meta: [2], paras: [['Los niños', 'llegaron a la escuela.', 'La maestra', 'los esperaba en la puerta', 'y ella les dio la bienvenida.']], pista: 'Debe ser femenino, singular y poder dar la bienvenida.' }, '«Ella» es femenino y singular, y quien da la bienvenida es la maestra.')],
    ['Probar el significado',
      xpMira('hoja', 'Una palabra puede tener **varios significados**. Se queda el que encaja en la oración.', { paras: [['Me senté en el', 'banco', 'del parque.'], ['Fui al', 'banco', 'a pagar la luz.']] }, [
        ['La misma palabra, dos veces: banco.', { luz: [1, 4] }],
        ['En el parque, un banco es un asiento.', { luz: [0, 1, 2], nota: { 0: 'asiento' } }],
        ['Para pagar, un banco es una entidad de dinero.', { luz: [3, 4, 5], nota: { 1: 'entidad' } }],
        ['La prueba: cambia la palabra por el significado y lee toda la oración.', {}],
      ], 'Se prueba cada significado dentro de la oración: se queda el que no cambia el sentido.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir **«pesado»** en cada oración.', { modo: 'margen', rotulos: ['muy profundo', 'que pesa mucho', 'cansón, aburrido'], meta: [1, 2, 0], paras: [['La maleta estaba', 'pesada.'], ['El viaje fue', 'pesado', 'y largo.'], ['Tenía un sueño', 'pesado', 'y no oyó la alarma.']], pista: 'Ese significado no encaja en esa oración. Ponlo en lugar de la palabra y léela.' }, 'La maleta pesa, el viaje cansa y el sueño es profundo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'No sabes qué es **reciclar**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['En la escuela aprendimos a reciclar:', 'transformar el papel y el plástico usados en cosas nuevas', 'en vez de botarlos.']], pista: 'Ese trozo no dice qué es reciclar. Mira lo que viene justo después de los dos puntos.' }, 'Los dos puntos anuncian la explicación: reciclar es transformar lo usado en cosas nuevas.')],
  ], 'No te detengas: busca la pista alrededor, tira el hilo hacia atrás y prueba el significado en la oración.');

  xpAmplia('icf-lc-bases-2', {
    conecta: 'icf-lc-bases-1',
    desde: [
      ['Desde cero: no te detengas',
        xpMira('hoja', 'Una palabra que no conoces **no es una pared**. Sigue leyendo: casi siempre la explicación está al lado.', { paras: [['El cóndor es un ave', 'carroñera:', 'se alimenta de animales muertos.'], ['La guadua', '(una caña gigante)', 'crece en el Eje Cafetero.']] }, [
          ['En la lección anterior buscamos el tema. Ahora, una palabra rara: carroñera.', { luz: [1] }],
          ['Muchos dejan de leer aquí. No hace falta.', {}],
          ['Sigue leyendo: los dos puntos traen la explicación.', { luz: [2] }],
          ['Carroñera: que se alimenta de animales muertos.', { luz: [1, 2], sello: { 1: 'come animales muertos' } }],
          ['Los paréntesis también aclaran: la guadua es una caña gigante.', { luz: [3, 4], sello: { 4: 'aclara' } }],
        ], 'Ante una palabra rara, sigue leyendo: la explicación suele estar al lado.'),
        xpHaz('hoja', 'No sabes qué es una **vereda**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['Mi tía vive en una vereda,', 'una zona del campo con casas separadas,', 'a una hora del pueblo.']], pista: 'Ese trozo no dice qué es una vereda. Busca el que viene justo después de la palabra.' }, 'Después de la coma viene la explicación: una zona del campo con casas separadas.'),
        xpHaz('hoja', 'Subraya la palabra que el texto explica con **«es decir»**.', { modo: 'toca', meta: [1], paras: [['El río estaba', 'crecido,', 'es decir,', 'tenía mucha más agua que de costumbre.']], pista: 'Esa no es la palabra que se explica. Busca la que va justo antes de «es decir».' }, '«Es decir» explica la palabra anterior: crecido, con mucha más agua que de costumbre.')],
    ],
    despues: [
      ['Más difícil: palabras que no se dicen en serio',
        xpMira('hoja', 'A veces una expresión **no se dice en serio**: no hay que leerla al pie de la letra.', { paras: [['Esa noticia', 'cayó como un baldado de agua fría', 'en la familia.']] }, [
          ['¿Alguien echó agua fría? No.', { luz: [1] }],
          ['Es una forma de decir: la noticia llegó de golpe y dolió.', { sello: { 1: 'sorpresa triste' } }],
          ['La pista es la situación: una noticia y una familia.', { luz: [0, 2] }],
          ['Pregúntate qué sentiría alguien en esa situación.', {}],
        ], 'Si una expresión no tiene sentido al pie de la letra, piensa qué se quiere decir en esa situación.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada expresión.', { modo: 'margen', rotulos: ['lo regañó', 'es muy hábil', 'se puso muy nervioso'], meta: [1, 2, 0], paras: [['Mi abuelo tiene', 'manos de oro', 'para arreglar radios.'], ['Antes del examen,', 'se le hizo un nudo en el estómago.'], ['El profesor', 'le jaló las orejas', 'por llegar tarde.']], pista: 'Esa no es la idea de esa expresión. Piensa en la situación de la oración.' }, 'Manos de oro es ser hábil; el nudo en el estómago son los nervios; jalar las orejas es regañar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta: «En el texto, la palabra… significa». Se prueba cada opción en la oración.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El bosque de niebla es húmedo: las nubes lo atraviesan casi todos los días.'], ['Seco'], ['Con mucha agua en el aire'], ['Muy oscuro'], ['Lleno de animales']] }, [
        ['Los dos puntos traen la pista: las nubes lo atraviesan.', { luz: [0] }],
        ['La A dice lo contrario: con nubes todos los días no es seco.', { luz: [1], nota: { 1: 'contrario' } }],
        ['La C y la D pueden ser ciertas de un bosque, pero no son lo que dice la palabra.', { luz: [3, 4], nota: { 3: 'otra idea', 4: 'otra idea' } }],
        ['La B encaja con la pista: nubes es agua en el aire. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La opción correcta encaja con la pista del texto y no cambia el sentido de la oración.'),
      xpHaz('hoja', '«Tras la sequía, el río quedó exhausto: apenas un hilo de agua bajaba entre las piedras.» Toca lo que significa **exhausto** aquí.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Muy limpio'], ['Casi sin agua'], ['Muy ruidoso'], ['Lleno de peces']], pista: 'Esa opción no encaja con «apenas un hilo de agua». Lee lo que viene después de los dos puntos.' }, 'Después de los dos puntos dice que apenas bajaba un hilo de agua: exhausto es casi sin agua.')],
    cierre: 'Ante una palabra rara, sigue leyendo: busca la pista, tira el hilo hacia atrás y prueba el significado en la oración.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpLec('icf-lc-bases-3', [
    ['Sumar y oponer',
      xpMira('hoja', 'Algunos conectores **suman** una idea y otros la **oponen**.', { paras: [['Ana estudia de día', 'y además', 'trabaja de noche.'], ['Ana estudia mucho;', 'sin embargo,', 'perdió el examen.']] }, [
        ['«Y además» suma: Ana hace las dos cosas.', { luz: [1], nota: { 0: 'suma' } }],
        ['«Sin embargo» opone: se esperaba otra cosa.', { luz: [4], nota: { 1: 'opone' } }],
        ['Quien estudia mucho debería pasar. Por eso sorprende.', { luz: [3, 5] }],
        ['Otros que suman: también, y. Otros que oponen: pero, en cambio.', {}],
      ], '«Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'),
      xpHaz('hoja', 'Pon al margen qué hace el conector de cada oración.', { modo: 'margen', rotulos: ['opone', 'suma'], meta: [1, 0], paras: [['El pan estaba caliente', 'y además', 'era barato.'], ['El pan estaba caliente,', 'pero', 'se había quemado.']], pista: 'Ese conector hace otra cosa. ¿Lo segundo se agrega a lo primero o va en contra?' }, '«Y además» agrega algo bueno; «pero» presenta algo en contra.')],
    ['Ejemplo y orden',
      xpMira('hoja', 'Hay conectores que traen un **ejemplo** y otros que ponen las cosas **en orden**.', { paras: [['Hay frutas de clima frío,', 'por ejemplo,', 'la fresa y la mora.'], ['Primero', 'se lava la fruta;', 'luego', 'se pica;', 'finalmente', 'se sirve.']] }, [
        ['«Por ejemplo» trae casos de lo que se acaba de decir.', { luz: [1, 2], nota: { 0: 'ejemplo' } }],
        ['«Primero», «luego» y «finalmente» ordenan en el tiempo.', { luz: [3, 5, 7], nota: { 1: 'orden' } }],
        ['Con ellos se sabe qué va antes y qué va después.', {}],
        ['Para ordenar razones se usa «en primer lugar» y «en segundo lugar».', {}],
      ], '«Por ejemplo» y «como» traen un caso; «primero», «luego» y «finalmente» ordenan.'),
      xpHaz('hoja', 'Subraya el conector que anuncia un **ejemplo**.', { modo: 'toca', meta: [1], paras: [['Hay deportes de equipo,', 'como', 'el fútbol,', 'y además', 'deportes individuales.']], pista: 'Ese no presenta un caso. Busca la palabra que va justo antes del fútbol.' }, '«Como» presenta el fútbol como ejemplo de deporte de equipo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué hace cada párrafo según el conector con que empieza.', { modo: 'margen', rotulos: ['muestra lo contrario', 'agrega otra razón', 'presenta una consecuencia'], meta: [1, 2, 0], paras: [['Además,', 'la bicicleta no contamina.'], ['Por eso,', 'cada vez más gente la usa.'], ['Sin embargo,', 'faltan ciclorrutas seguras.']], pista: 'Ese no es el oficio de ese conector. Léelo y di si suma, concluye u opone.' }, '«Además» agrega, «por eso» concluye y «sin embargo» opone.')],
  ], 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen, dan ejemplos u ordenan.');

  xpAmplia('icf-lc-bases-3', {
    conecta: 'icf-lc-bases-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Un **conector** es una palabra que une dos ideas y dice **cómo** se relacionan, como una bisagra.', { paras: [['Llovió mucho.', 'Por eso', 'se suspendió el partido.']] }, [
          ['Antes leímos palabras sueltas. Ahora miramos las que unen ideas.', {}],
          ['Dos ideas: llovió y se suspendió el partido.', { luz: [0, 2] }],
          ['En medio hay una bisagra: «por eso».', { luz: [1] }],
          ['Dice que lo segundo pasó a causa de lo primero.', { sello: { 1: 'consecuencia' } }],
          ['Si cambias la bisagra, cambia la relación entre las ideas.', {}],
        ], 'Un conector une dos ideas y dice cómo se relacionan.'),
        xpHaz('hoja', 'Subraya el **conector** que une estas dos ideas.', { modo: 'toca', meta: [1], paras: [['Quería ir al río,', 'pero', 'empezó a llover.']], pista: 'Ese trozo es una idea. Busca la palabra pequeña que las une.' }, '«Pero» une las dos ideas: quería ir y empezó a llover.')],
      ['Por qué y entonces: causa y consecuencia',
        xpMira('hoja', 'Otros conectores dicen **por qué** pasa algo (la causa) o **qué resulta** (la consecuencia).', { paras: [['El puente se cayó', 'porque', 'el río creció.'], ['El río creció;', 'por eso', 'el puente se cayó.']] }, [
          ['La misma historia, contada de dos maneras.', {}],
          ['«Porque» presenta la causa: el río creció.', { luz: [1, 2], nota: { 0: 'causa' } }],
          ['«Por eso» presenta la consecuencia: el puente se cayó.', { luz: [4, 5], nota: { 1: 'consecuencia' } }],
          ['Causa: porque, pues, ya que. Consecuencia: por eso, así que, por lo tanto.', {}],
        ], '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto», la consecuencia.'),
        xpHaz('hoja', 'Pon al margen qué presenta el conector en cada oración.', { modo: 'margen', rotulos: ['la consecuencia', 'la causa'], meta: [1, 0], paras: [['No salimos', 'porque', 'hacía frío.'], ['Hacía frío,', 'así que', 'no salimos.']], pista: 'Ese no es. ¿Lo que sigue al conector dice por qué pasó o qué resultó?' }, '«Porque» da la causa (el frío); «así que» da la consecuencia (no salir).')],
    ],
    despues: [
      ['Más difícil: «aunque» y lo que de verdad importa',
        xpMira('hoja', '**«Aunque»** reconoce algo, pero lo importante viene en la **otra parte** de la oración.', { paras: [['Aunque', 'el camino era largo,', 'llegamos a tiempo.']] }, [
          ['«Aunque» reconoce algo: el camino era largo.', { luz: [0, 1] }],
          ['Pero lo que importa viene después: llegamos a tiempo.', { luz: [2], sello: { 2: 'lo importante' } }],
          ['Es como decir: era largo, pero llegamos.', {}],
          ['«Sin embargo» funciona igual: lo que sigue pesa más.', {}],
        ], 'Con «aunque» o «sin embargo», lo que de verdad dice el autor está en la otra parte.'),
        xpHaz('hoja', 'Subraya la parte que dice **lo que de verdad importa** para quien escribe.', { modo: 'toca', meta: [2], paras: [['Aunque', 'la película era larga,', 'nadie se aburrió.']], pista: 'Esa parte solo se reconoce. Busca lo que viene después de la coma.' }, 'Que la película era larga se reconoce; lo importante es que nadie se aburrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué conector completa una oración o qué relación marca uno.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El café es una bebida muy popular; ___, muchas personas no lo toman de noche.'], ['por eso'], ['además'], ['sin embargo'], ['por ejemplo']] }, [
        ['Primero di tú qué hace la segunda idea: ¿suma, opone o resulta?', { luz: [0] }],
        ['Es popular, pero de noche no lo toman: las ideas chocan.', {}],
        ['La A diría que no tomarlo de noche resulta de ser popular. No.', { luz: [1], nota: { 1: 'no resulta' } }],
        ['La B y la D suman o dan un caso, y aquí las ideas chocan.', { luz: [2, 4], nota: { 2: 'no suma', 4: 'no es caso' } }],
        ['La C opone. Es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Antes de mirar las opciones, di qué hace la segunda idea frente a la primera.'),
      xpHaz('hoja', '«La carretera estaba cerrada; ___, tuvimos que dar la vuelta por el pueblo.» Toca el conector que completa la oración.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['sin embargo'], ['por lo tanto'], ['por ejemplo'], ['además']], pista: 'Ese conector no marca un resultado. ¿Dar la vuelta es consecuencia de que la vía esté cerrada?' }, 'Dar la vuelta es la consecuencia de la carretera cerrada: «por lo tanto».')],
    cierre: 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen u ordenan. Con «aunque», lo importante va después.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpLec('icf-lc-bases-4', [
    ['Primero la pregunta',
      xpMira('hoja', 'Ante un texto largo, se lee **primero la pregunta**: dice dónde buscar y qué buscar.', { paras: [['Según', 'el párrafo 2,', '¿qué hacen', 'los voluntarios', 'los sábados?']] }, [
        ['La pregunta tiene partes que guían.', {}],
        ['«El párrafo 2» dice dónde buscar.', { luz: [1], sello: { 1: 'dónde' } }],
        ['«Los voluntarios» dice de quién se habla.', { luz: [3], sello: { 3: 'de quién' } }],
        ['«Qué hacen los sábados» dice qué se busca.', { luz: [2, 4], sello: { 4: 'qué' } }],
        ['Con eso no hay que releer todo: se va directo al párrafo 2.', {}],
      ], 'Antes de leer las opciones, mira qué pide la pregunta: dónde buscar y qué buscar.'),
      xpHaz('hoja', 'Subraya el trozo de la pregunta que dice **dónde** buscar.', { modo: 'toca', meta: [1], paras: [['¿Qué dice', 'el último párrafo', 'sobre', 'los precios?']], pista: 'Ese trozo dice qué se busca, no dónde. Busca el que nombra una parte del texto.' }, '«El último párrafo» dice dónde buscar; «los precios», qué buscar.')],
    ['Resumir cada parte',
      xpMira('hoja', 'Cada etiqueta del mapa es una **idea pequeña**. Juntas, en orden, son el **resumen** del texto.', { paras: [['1 · empezó con diez mesas'], ['2 · llegaron editoriales de otras ciudades'], ['3 · hoy recibe miles de visitantes'], ['4 · quieren llevarla a los barrios']] }, [
        ['Este es el mapa de un texto sobre una feria del libro.', { luz: [0, 1, 2, 3] }],
        ['Cada etiqueta dice lo que hace un párrafo.', { luz: [0] }],
        ['Se juntan en orden: empezó pequeña y creció.', { luz: [0, 1] }],
        ['Hoy es grande y quiere ir a los barrios.', { luz: [2, 3] }],
        ['Lo que no está en el mapa, como un detalle, no va en el resumen.', {}],
      ], 'Un resumen junta las etiquetas del mapa en orden; los detalles se quedan por fuera.'),
      xpHaz('hoja', 'Este resumen tiene dos oraciones que sobran: **tacha** las dos.', { modo: 'tacha', meta: [1, 3], paras: [['El salón no tenía ventiladores.'], ['La pintura era verde.'], ['Los padres compraron tres en un bazar.'], ['Un padre llevó tamales.'], ['Ahora los niños se concentran mejor.']], pista: 'Esa oración hace falta. Tacha las que son detalles.' }, 'El problema, la compra y el resultado hacen falta; la pintura y los tamales son detalles.')],
    ['El mapa lleva a la respuesta',
      xpMira('hoja', 'Con el mapa no hay que releer todo: se va **directo** al párrafo donde está la respuesta.', { paras: [['1 · el comienzo de la feria'], ['2 · cómo creció'], ['3 · cómo es hoy'], ['4 · los planes']] }, [
        ['Pregunta: ¿qué quieren hacer los organizadores?', {}],
        ['Querer hacer algo es un plan.', {}],
        ['El mapa dice que los planes están en el párrafo 4.', { luz: [3], nota: { 3: 'aquí' } }],
        ['Se lee solo ese párrafo, con calma.', {}],
      ], 'El mapa sirve para ir directo al párrafo de la respuesta.'),
      xpHaz('hoja', 'Con este mapa, ¿en qué párrafo buscas **cuánto costaron** los ventiladores? Tócalo.', { modo: 'toca', meta: [1], paras: [['1 · el calor del salón'], ['2 · el bazar y la compra'], ['3 · los niños ahora']], pista: 'Ese párrafo no habla de comprar. Busca el que habla de la compra.' }, 'El precio está donde se cuenta la compra: el párrafo 2.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pregunta: ¿qué hizo el pueblo **después** de la inundación? Toca el párrafo donde está la respuesta.', { modo: 'toca', meta: [2], paras: [['El río se desbordó en octubre.'], ['El agua entró a cuarenta casas.'], ['Después, los vecinos sembraron árboles en la orilla.'], ['Hoy el río tiene un muro de árboles.']], pista: 'Ese párrafo no cuenta lo que hizo el pueblo. Busca el que empieza con «Después».' }, '«Después» anuncia lo que hicieron los vecinos: sembrar árboles en la orilla.')],
  ], 'Lee primero la pregunta, ponle una etiqueta a cada párrafo y usa el mapa para ir directo a la respuesta.');

  xpAmplia('icf-lc-bases-4', {
    conecta: 'icf-lc-bases-3',
    desde: [
      ['Desde cero: un párrafo a la vez',
        xpMira('hoja', 'Un texto largo asusta, pero no se lee de un tirón: se lee **un párrafo a la vez** y se le pone una etiqueta.', { paras: [['La feria del libro empezó con diez mesas en la plaza.'], ['Al año siguiente llegaron editoriales de otras ciudades.'], ['Hoy recibe miles de visitantes y tiene talleres para niños.'], ['Los organizadores quieren llevarla a los barrios.']] }, [
          ['Los conectores ya nos ayudaron a unir ideas. Ahora, párrafos enteros.', {}],
          ['Lee el primero y ponle una etiqueta: cómo empezó.', { luz: [0], nota: { 0: 'el comienzo' } }],
          ['El siguiente: cómo creció.', { luz: [1], nota: { 1: 'crece' } }],
          ['Luego, cómo es hoy.', { luz: [2], nota: { 2: 'hoy' } }],
          ['Y al final, lo que viene: los planes.', { luz: [3], nota: { 3: 'los planes' } }],
        ], 'Un texto largo se lee párrafo a párrafo, poniéndole a cada uno una etiqueta corta.'),
        xpHaz('hoja', 'Pon al margen la etiqueta de cada párrafo.', { modo: 'margen', rotulos: ['el resultado', 'el problema', 'la solución'], meta: [1, 2, 0], paras: [['El salón no tenía ventiladores y hacía mucho calor.'], ['Los padres hicieron un bazar y compraron tres.'], ['Ahora los niños se concentran mejor en las tardes.']], pista: 'Esa etiqueta no va con ese párrafo. ¿Cuenta lo que pasaba, lo que se hizo o lo que cambió?' }, 'Primero el problema, luego la solución y al final el resultado.')],
    ],
    despues: [
      ['Más difícil: las preguntas EXCEPTO',
        xpMira('hoja', 'En una pregunta **EXCEPTO** se busca cada opción en el texto. La que **no está** es la respuesta.', { paras: [['El mercado vende', 'frutas,', 'verduras', 'y queso.']] }, [
          ['La pregunta: el mercado vende todo esto, EXCEPTO… frutas, verduras, queso o pescado.', {}],
          ['Se busca cada opción. Frutas: sí está.', { luz: [1] }],
          ['Verduras: sí. Queso: también.', { luz: [2, 3] }],
          ['Pescado no aparece: esa es la respuesta.', {}],
          ['En un texto largo, el mapa dice en qué párrafo buscar cada opción.', {}],
        ], 'En una pregunta EXCEPTO se busca cada opción; la que no está en el texto es la respuesta.'),
        xpHaz('hoja', '«(1) El barrio tiene biblioteca. (2) También tiene un parque.» Pon al margen dónde está cada cosa.', { modo: 'margen', rotulos: ['no está', 'párrafo 2', 'párrafo 1'], meta: [2, 1, 0], paras: [['Una biblioteca'], ['Un parque'], ['Un cine']], pista: 'Revisa: ¿el texto nombra eso y en qué parte?' }, 'La biblioteca está en el 1 y el parque en el 2; el cine no está: en una pregunta EXCEPTO, esa sería la respuesta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Con un texto largo, el examen pregunta qué hace un párrafo o dónde está un dato. El mapa responde.', { letras: ['mapa', 'A', 'B', 'C', 'D'], paras: [['1 · cómo nació el club · 2 · quiénes van · 3 · qué leen · 4 · qué les falta'], ['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']] }, [
        ['La pregunta: para saber qué libros leen, ¿a qué párrafo vas?', { luz: [0] }],
        ['La A habla de cómo nació el club, no de los libros.', { luz: [1], nota: { 1: 'el origen' } }],
        ['La B habla de las personas, no de los libros.', { luz: [2], nota: { 2: 'las personas' } }],
        ['La D habla de lo que falta.', { luz: [4], nota: { 4: 'lo que falta' } }],
        ['«Qué leen» está en el párrafo 3. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Ponle etiqueta a cada párrafo y la pregunta te dice a cuál ir.'),
      xpHaz('hoja', 'Mapa: 1 · la idea; 2 · cómo funciona; 3 · los resultados; 4 · los problemas. ¿Dónde se habla de lo que le falta al proyecto? Tócalo.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']], pista: 'Ese párrafo habla de otra cosa. ¿Lo que falta es un resultado o un problema?' }, 'Lo que le falta al proyecto es un problema: párrafo 4.')],
    cierre: 'Lee primero la pregunta, avanza un párrafo a la vez con su etiqueta y usa el mapa para responder, también en las preguntas EXCEPTO.',
  });
}
