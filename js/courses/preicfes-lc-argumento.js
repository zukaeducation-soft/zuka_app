// Preicfes · Lectura Crítica · mundo 3 «Tesis y Argumentos» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
// Lectura que se ve como la vida real (spec 2026-12-05-lectura-creativa): la lección 1 es una columna de opinión y la 2, un
// debate; siete juegos lc- distintos por lección (el primero, «Lee a tu ritmo») y, en la evaluación, una A–D y dos juegos lc-.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  // ── Lección 1: columna de opinión ──────────────────────────────────────────────────────────────────────────────────────
  const RECREO = { forma: 'columna', titulo: 'Devuélvannos el recreo',
    ficha: { autor: 'Camila Duarte', cargo: 'Profesora de un colegio público de Tunja', seccion: 'Opinión' },
    partes: [
      'En muchos colegios el recreo se ha ido encogiendo sin que nadie lo decidiera en voz alta. Primero fueron cinco minutos para un anuncio; después, diez para recuperar una clase. Hoy hay jornadas de siete horas con un descanso que apenas alcanza para hacer la fila de la tienda. Sostengo que recortar el recreo no le gana tiempo al aprendizaje: se lo quita.',
      'La primera razón es que la atención se gasta. Cualquiera que haya dictado una sexta hora sabe que repetir una explicación a un grupo agotado toma más tiempo que darla una sola vez a un grupo despierto. Un estudio en escuelas rurales comparó dos horarios iguales, salvo por un segundo descanso de quince minutos: los cursos que lo tenían terminaron el mismo programa con menos tareas pendientes.',
      'La segunda razón es menos evidente. En el patio se aprende algo que no cabe en el tablero: ponerse de acuerdo sobre unas reglas, perder sin pelear, invitar a quien se quedó solo. Ningún taller de convivencia reemplaza esa práctica diaria, porque nadie aprende a negociar escuchando una charla sobre negociación.',
      { cita: true, t: 'Contar minutos no es lo mismo que aprovecharlos.' },
      'Se dirá que los resultados de las pruebas son bajos y que cada minuto cuenta. Es una preocupación legítima; la comparto. Pero si de una hora de clase solo se aprovecha la mitad, quitar el descanso para añadir otra hora igual es echar agua en un balde roto.',
      'También se dirá que en el recreo ocurren los conflictos. Es cierto que ocurren allí; no es cierto que el recreo los cause. Los conflictos llegan de la casa, del salón o del celular, y el patio es el lugar donde se ven. Cerrarlo para que no se vean se parece a romper el termómetro para bajar la fiebre.',
      'No pido recreos eternos. Pido dos descansos de veinte minutos, vigilados y con algo que hacer, y que durante un semestre se midan las tareas, las faltas y los conflictos. Si me equivoco, los datos lo dirán. Si no, habremos recuperado algo que nunca debimos gastar.',
    ] };
  const FRUTA = { forma: 'columna', titulo: 'Fruta en la tienda, por favor',
    ficha: { autor: 'Mariana Ospina', cargo: 'Estudiante de grado 10', seccion: 'Opinión' },
    partes: [
      'En la tienda de mi colegio hay cuarenta clases de paquetes y ni una fruta. Quien quiere comer sano en el descanso tiene que traerlo de la casa.',
      'Creo que la tienda debería vender fruta picada a buen precio. La razón es sencilla: sí la compraríamos. El mes pasado hicimos una encuesta en tres cursos y dos de cada tres estudiantes dijeron que pagarían por un vaso de mango o de papaya.',
      'El tendero dice que la fruta se daña y que nadie la pide. Tiene razón en lo primero, pero no en lo segundo: nadie pide lo que nunca ha visto en la vitrina.',
      'No propongo prohibir los paquetes. Propongo una prueba de un mes con fruta en la vitrina. Si no se vende, me callo; si se vende, ganamos todos.',
    ] };
  const l1 = Object.assign(leccion('icf-lc-argumento-1', 'Tesis y razones', guion(
    ['La tesis', 'Es lo que el autor quiere que aceptes. A veces la anuncia: «sostengo que», «creo que».'],
    ['Las razones', 'Responden por qué. Sin ellas la tesis es solo una opinión.'],
    ['El contraargumento', 'Es lo que dirían otros: «se dirá que…». El autor lo trae para responderlo.'],
    ['El ejemplo y la analogía', 'Un dato prueba; una comparación hace ver. No son lo mismo.']), [
    x('lc-ritmo', 'Lee a tu ritmo esta columna corta y di qué defiende su autora.', { doc: FRUTA, q: '¿Qué defiende la columna?',
      opciones: ['Que la tienda escolar venda fruta a buen precio, porque los estudiantes sí la comprarían.', 'Que se prohíban los paquetes en la tienda del colegio.', 'Que el tendero tiene razón y la fruta no se vende.'], answer: 0,
      porque: { 1: 'La autora dice lo contrario: no propone prohibir los paquetes.', 2: 'Le da razón en que la fruta se daña, no en que nadie la pida.' } },
      'La tesis está en «Creo que la tienda debería vender fruta picada a buen precio», y la razón es que la encuesta muestra que sí la comprarían.',
      'Fíjate en la oración que empieza con un verbo de opinión en primera persona: lo demás la apoya o responde al tendero.'),
    x('lc-titular', 'Arma con dos fichas la tesis de la columna: de qué habla y qué defiende.', { doc: RECREO, rotulo: 'La tesis en dos piezas',
      casillas: ['De qué habla', 'Qué defiende'], answer: ['Recortar el recreo', 'le quita tiempo al aprendizaje'], extra: ['La fila de la tienda', 'mejora los resultados'], detalles: ['La fila de la tienda'] },
      'La columna habla del recreo recortado y defiende que recortarlo le quita tiempo al aprendizaje. La fila es un detalle y «mejora los resultados» dice lo contrario de la autora.',
      'Busca la oración del primer párrafo donde la autora toma posición con un verbo en primera persona y pártela en dos.'),
    x('lc-lupa', 'La autora usa una comparación. Suelta en la frase lo que quiere decir «balde roto» en esta columna.', { doc: RECREO,
      frase: 'Quitar el descanso para añadir otra hora igual es echar agua en un balde roto.', palabra: 'balde roto',
      opciones: ['una clase que solo se aprovecha a medias', 'un balde que el colegio tiene que comprar', 'un recreo sin vigilancia'], answer: 0,
      porque: { 1: 'Nadie habla de comprar baldes: es una comparación, no una cosa real.', 2: 'La frase habla de añadir horas de clase, no del recreo.' } },
      'Si de una hora solo se aprovecha la mitad, añadir otra igual es como echar agua a un balde con un hueco. Es una analogía: hace ver la idea, pero no la prueba.',
      'Lee lo que dice justo antes, en la misma oración: ¿qué se pierde como el agua que se escapa por un hueco?'),
    x('lc-voces', 'Una columna también trae lo que dirían otros. Lleva cada idea a quien la sostiene.', { doc: RECREO,
      voces: [{ nombre: 'Camila Duarte', rol: 'Autora de la columna' }, { nombre: 'Quienes la critican', rol: 'Contraargumento' }],
      citas: [{ t: 'Cada minuto cuenta para subir los resultados.', de: 1 }, { t: 'Recortar el recreo no le gana tiempo al aprendizaje.', de: 0 }, { t: 'En el recreo es donde ocurren los conflictos.', de: 1 }, { t: 'Los datos dirán si me equivoco.', de: 0 }] },
      '«Se dirá que» y «También se dirá» presentan lo que piensan quienes critican: los minutos y los conflictos. La tesis y la apuesta por medir son de la autora.',
      'Busca las dos oraciones que empiezan anunciando lo que otros dirían: lo que viene después no lo piensa la autora, lo responde.'),
    x('lc-evidencia', 'Toca en la columna las frases que prueban la afirmación: todas y solo esas.', { doc: RECREO,
      afirmacion: 'Para la autora, en el recreo también se aprende.', prueban: ['En el patio se aprende algo', 'Ningún taller de convivencia'] },
      'La segunda razón dice que en el patio se aprende lo que no cabe en el tablero y que ningún taller reemplaza esa práctica. Las demás frases hablan del cansancio o de los minutos.',
      'Busca la razón que la autora llama «menos evidente» y mira qué se aprende fuera del salón.'),
    x('lc-esquema', 'Arma el mapa de la columna: arrastra a cada parte lo que hace en el argumento.', { doc: RECREO,
      casillas: [{ parte: 0, rotulo: 'Párrafo 1' }, { parte: 1, rotulo: 'Párrafo 2' }, { parte: 4, rotulo: 'Párrafo 4' }, { parte: 6, rotulo: 'Último párrafo' }],
      answer: ['presenta el problema y la tesis', 'da una razón con un estudio', 'responde a una objeción', 'propone algo que se puede medir'], extra: ['narra un recreo de su infancia'] },
      'Abre con el problema y la tesis, la apoya con un estudio, responde a quien cuenta minutos y cierra con una propuesta que se puede comprobar. Ningún párrafo narra su infancia.',
      'Lee cómo empieza cada parte: «Sostengo», «La primera razón», «Se dirá», «Pido». Cada comienzo delata su papel.'),
    x('lc-detective', 'Marca las pistas del último párrafo y elige qué se puede concluir sobre la autora.', { doc: RECREO,
      pistas: ['durante un semestre se midan', 'los datos lo dirán'],
      conclusiones: ['Si la prueba saliera mal, la autora tendría que revisar su tesis.', 'La autora no cambiaría de idea, digan lo que digan los datos.', 'La autora quiere quitar la sexta hora de clase.'], answer: 0,
      porque: { 1: 'Ella misma dice que los datos podrían mostrar que se equivoca.', 2: 'No propone quitar clases, sino cambiar los descansos.' } },
      'Pide medir durante un semestre y dice que los datos dirán si se equivoca: acepta que una prueba en contra la obligaría a revisar lo que sostiene.',
      'Busca en el último párrafo qué pide comprobar y qué dice que pasaría si no tuviera razón.'),
  ]), { forma: 'columna' });

  // ── Lección 2: debate ──────────────────────────────────────────────────────────────────────────────────────────────────
  const SIEMBRA = { forma: 'debate', titulo: '¿Sembrar mil árboles en un día?',
    ficha: { pregunta: '¿Sirven las jornadas de siembra masiva?', lados: ['Sí sirven', 'No así'] },
    partes: [
      { lado: 'm', quien: 'Moderadora', t: 'Bienvenidos al debate del foro ambiental del colegio. Cada equipo presenta su postura y luego responde al otro. Empieza el equipo que defiende las jornadas de siembra masiva.' },
      { lado: 'a', quien: 'Equipo Sí', t: 'Cada año miles de voluntarios siembran mil árboles en una mañana. Esas jornadas sirven, porque reúnen a la comunidad y enseñan a cuidar la montaña. En nuestra última siembra participaron trescientas personas, y muchas nunca habían cogido una pala. Una niña que planta un árbol mira distinto el bosque toda la vida.' },
      { lado: 'b', quien: 'Equipo No', t: 'Nadie duda de las buenas intenciones. Pero un equipo de la universidad volvió, tres años después, a veintidós lugares donde se había hecho una siembra masiva. De cada cien árboles seguían vivos veintiocho. En los seis lugares donde una familia o una escuela se encargó de regar, vivían sesenta y cuatro. La diferencia estaba en que alguien volviera.' },
      { lado: 'a', quien: 'Equipo Sí', t: 'Veintidós lugares no son todo el país. Además, aunque muchos árboles mueran, la siembra educa. Si de cada cien sobreviven veintiocho, igual quedan árboles que antes no estaban.' },
      { lado: 'b', quien: 'Equipo No', t: 'Hay un segundo problema. Para sembrar rápido se escogen árboles de una sola especie, traídos de otra parte. Un grupo de árboles iguales no es un bosque, del mismo modo que una bodega llena de ladrillos no es una casa. Y si la niña vuelve al año siguiente y encuentra un palo seco, también aprende algo, pero no lo que queríamos enseñarle.' },
      { lado: 'm', quien: 'Moderadora', t: 'Para cerrar, cada equipo dice qué propone.' },
      { lado: 'a', quien: 'Equipo Sí', t: 'Seguir con las jornadas y pedir a cada colegio que adopte un pedazo de lo sembrado.' },
      { lado: 'b', quien: 'Equipo No', t: 'Contar cuántos árboles viven a los tres años, no cuántos se plantaron, y usar especies nativas con un responsable por cada árbol.' },
    ] };
  const CANCHA = { forma: 'debate', ficha: { pregunta: '¿Abrir la cancha del colegio los sábados?', lados: ['A favor', 'En contra'] },
    partes: [
      { lado: 'm', quien: 'Moderador', t: 'Hoy discutimos si la cancha del colegio debe abrirse los sábados para los jóvenes del barrio.' },
      { lado: 'a', quien: 'Equipo A favor', t: 'En el barrio no hay otro lugar seguro para jugar, y los sábados muchos se quedan en la esquina sin nada que hacer. Cuando la junta abrió la cancha en vacaciones, hubo menos peleas en el parque, según la policía del cuadrante.' },
      { lado: 'b', quien: 'Equipo En contra', t: 'La idea es buena, y nadie aquí está en contra del deporte. Pero alguien tiene que cuidar. El año pasado se robaron dos arcos y nadie respondió. Sin un responsable, el colegio pagará los daños y los estudiantes se quedarán sin cancha entre semana.' },
      { lado: 'a', quien: 'Equipo A favor', t: 'Entonces que la junta de acción comunal firme un compromiso y ponga un cuidador los sábados.' },
      { lado: 'b', quien: 'Equipo En contra', t: 'Con un cuidador, un horario fijo y alguien que responda por los arcos, estaríamos de acuerdo.' },
    ] };
  const CHISTE = { forma: 'comic', titulo: 'Un año después', ficha: { serie: 'Los de once' },
    partes: [
      { esc: { lugar: 'bosque', gente: [{ x: 80, ropa: 't', pelo: 'largo', piel: 1, cara: 'feliz', brazos: 'arriba' }, { x: 236, ropa: 'a', cara: 'feliz', brazos: 'saluda' }] },
        globos: [{ t: 'Mayo: jornada de siembra.', tipo: 'cartucho' }, { t: '¡Mil árboles en una mañana!', quien: 0 }, { t: '¡Somos un bosque!', quien: 1 }] },
      { esc: { lugar: 'parque', gente: [{ x: 80, ropa: 't', pelo: 'largo', piel: 1, cara: 'triste', brazos: 'senala' }, { x: 236, ropa: 'a', cara: 'sorpresa' }] },
        globos: [{ t: 'Un año después, en el mismo lugar.', tipo: 'cartucho' }, { t: 'Casi todos están secos.', quien: 0 }, { t: 'Aquí nadie volvió a regar…', quien: 1 }] },
      { esc: { lugar: 'aula', gente: [{ x: 80, ropa: 't', pelo: 'largo', piel: 1, cara: 'serio', brazos: 'piensa' }, { x: 236, ropa: 'a', cara: 'serio', brazos: 'cruza' }] },
        globos: [{ t: '¡Entonces todas las siembras del país son inútiles!', quien: 1 }, { t: 'Espera.', quien: 0 }] },
    ] };
  const l2 = Object.assign(leccion('icf-lc-argumento-2', 'Fortalecer y debilitar', guion(
    ['Fortalecer', 'Un dato nuevo fortalece si hace más creíble la tesis.'],
    ['Debilitar', 'La debilita si muestra una excepción importante, una causa distinta o que la prueba falla.'],
    ['Ni lo uno ni lo otro', 'Muchos datos son ciertos y no pesan nada.'],
    ['Generalizar', 'De pocos casos no se concluye sobre todos: mira cuántos y cómo se escogieron.']), [
    x('lc-ritmo', 'Lee a tu ritmo este debate corto y di qué separa de verdad a los dos equipos.', { doc: CANCHA, q: '¿Qué separa de verdad a los dos equipos?',
      opciones: ['Quién cuidaría la cancha y respondería por los daños.', 'Si el deporte les hace bien a los jóvenes del barrio.', 'Si la policía del cuadrante dice la verdad.'], answer: 0,
      porque: { 1: 'Los dos equipos aceptan que la idea es buena; no discuten eso.', 2: 'Nadie pone en duda lo que dijo la policía.' } },
      'El equipo en contra dice que «la idea es buena» y pide un responsable; al final, con un cuidador, estarían de acuerdo. El choque era quién cuida.',
      'Mira en qué cede cada equipo y qué pide el que se opone para cambiar de opinión.'),
    x('lc-voces', 'Lleva cada idea al equipo que la defiende en el debate.', { doc: SIEMBRA,
      voces: [{ nombre: 'Equipo Sí', rol: 'Defiende las siembras masivas' }, { nombre: 'Equipo No', rol: 'Las critica' }],
      citas: [{ t: 'La siembra educa aunque muchos árboles mueran.', de: 0 }, { t: 'Lo que cambia la supervivencia es que alguien vuelva.', de: 1 }, { t: 'Una sola especie no hace un bosque.', de: 1 }, { t: 'Cada colegio debería adoptar un pedazo de lo sembrado.', de: 0 }] },
      'El Equipo Sí defiende que la siembra educa y propone que los colegios adopten lo sembrado; el Equipo No trae el estudio del cuidado y el problema de la especie única.',
      'Relee los turnos por color: cada equipo repite su idea central al responder y al proponer.'),
    x('lc-evidencia', 'Toca la frase en que un equipo pone en duda que el estudio valga para todos los casos.', { doc: SIEMBRA,
      afirmacion: 'El Equipo Sí advierte que el estudio no permite hablar de todo el país.', prueban: ['Veintidós lugares no son todo el país'] },
      'Al decir que veintidós lugares no son todo el país, el Equipo Sí señala el alcance del estudio: de pocos casos no se concluye sobre todos.',
      'Busca la respuesta del Equipo Sí que menciona cuántos lugares se estudiaron.'),
    x('lc-vineta', 'Un globo quedó vacío. Arrastra lo que responde la muchacha para frenar la conclusión de su amigo.', { modo: 'globo', doc: CHISTE, vineta: 2, globo: 1,
      opciones: ['Espera: aquí se secaron, pero eso no prueba que pase igual en todas las siembras.', 'Espera: tienes razón, nunca más hay que sembrar.', 'Espera: los árboles se secan porque no les gusta la lluvia.'], answer: 0 },
      'El amigo saca una conclusión sobre todo el país a partir de un solo lugar. Lo razonable es frenar la generalización: un caso no basta para hablar de todos.',
      'Mira de cuántos lugares habla la historieta y de cuántos habla el amigo en su última frase.'),
    x('lc-balanza', 'Suelta cada dato donde va: ¿hace más creíble la tesis, la debilita o no la toca?', { doc: SIEMBRA,
      tesis: 'Las siembras masivas no hacen bosque si nadie vuelve a cuidar los árboles.',
      datos: [{ t: 'En otros diez lugares cuidados por una escuela sobrevivió más de la mitad.', efecto: 'fortalece' }, { t: 'Los lugares cuidados tenían además un riego del municipio que los otros no tenían.', efecto: 'debilita' }, { t: 'Las fotos de la jornada tuvieron miles de reproducciones.', efecto: 'neutro' }, { t: 'Donde se dejó de regar, los árboles se secaron en un año.', efecto: 'fortalece' }] },
      'Que el cuidado vuelva a funcionar y que al quitarlo mueran apoyan la tesis; un riego aparte ofrece otra causa y la debilita; las fotos no cambian cuántos árboles viven.',
      'Supón que cada dato es cierto y pregúntate: ¿creería más o menos que fue el cuidado lo que salvó a los árboles?'),
    x('lc-detective', 'Marca las dos cifras del estudio y elige la conclusión que se sostiene sin decir de más.', { doc: SIEMBRA,
      pistas: ['De cada cien árboles seguían vivos veintiocho', 'vivían sesenta y cuatro'],
      conclusiones: ['Donde alguien cuidó vivieron más del doble, aunque el estudio solo mira veintidós lugares.', 'En todo el país sobreviven veintiocho de cada cien árboles sembrados.', 'Los árboles cuidados vivieron porque eran de especies nativas.'], answer: 0,
      porque: { 1: 'El estudio habla de veintidós lugares, no de todo el país.', 2: 'El debate no dice qué especies había en los lugares cuidados.' } },
      'De veintiocho a sesenta y cuatro hay más del doble, y la conclusión se queda en lo que se midió: veintidós lugares, no el país entero.',
      'Compara las dos cifras y fíjate de cuántos lugares salieron antes de aceptar una conclusión sobre todos.'),
    x('lc-esquema', 'Arma el mapa del debate: ¿qué hace cada turno con la postura del otro?', { doc: SIEMBRA,
      casillas: [{ parte: 1, rotulo: 'Equipo Sí, primer turno' }, { parte: 2, rotulo: 'Equipo No, primer turno' }, { parte: 3, rotulo: 'Equipo Sí, respuesta' }, { parte: 4, rotulo: 'Equipo No, respuesta' }],
      answer: ['defiende las jornadas con su experiencia', 'trae un estudio que las pone en duda', 'objeta el alcance del estudio', 'suma otro problema con una analogía'], extra: ['cambia de tema sin responder'] },
      'El Equipo Sí parte de su experiencia, el No responde con un estudio, el Sí le discute el alcance y el No añade la especie única con la bodega de ladrillos.',
      'En cada turno pregúntate qué trae: una experiencia, un estudio, una objeción o una comparación.'),
  ]), { forma: 'debate' });

  // ── Evaluación ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const PANTALLA = {
    id: 'icf-partituras', title: 'Tocar sin partitura',
    paras: [
      'Hace un año, la banda de nuestro municipio reemplazó las carpetas de partituras por tabletas. El director explicó que se ahorraría papel y que nadie volvería a perder una hoja en un desfile. Tenía razón en ambas cosas. Aun así, creo que fue un error hacerlo del todo y de una vez.',
      'Mi razón no es la nostalgia. En el papel, cada músico anotaba: aquí respirar, aquí esperar al bombo, aquí Rosita entra tarde. Esas marcas pasaban de mano en mano durante años y eran la memoria de la banda. La tableta permite anotar, es cierto, pero al cambiar de versión se borran, y los jóvenes, que no vieron las viejas, no saben qué se perdió.',
      'Además, hay una cuestión práctica. En los ensayos del semestre hicimos una lista de interrupciones. De cuarenta y una, veintiséis fueron por baterías, pantallas bloqueadas o luz del sol. Con papel, el viento también nos interrumpía, pero nadie esperó nunca diez minutos a que se cargara el viento.',
      'Los defensores del cambio recuerdan que tres compañeros con baja visión ahora agrandan las notas y tocan con los demás. Es el mejor argumento que he oído, y no pienso discutirlo: para ellos la tableta no es un lujo, es la puerta de entrada. Lo que discuto es que esa puerta obligue a todos a salir por la misma ventana.',
      'Propongo que convivan. Tabletas para quien las necesita y para ensayar obras nuevas; carpetas para los desfiles y para guardar las marcas. Costaría menos que renovar todos los aparatos dentro de tres años, como ya se anunció. Y si alguien piensa que exagero con lo de la memoria, que venga el domingo: en el compás cuarenta, donde decía «esperar al bombo», nadie espera.',
      'Las herramientas nuevas no obligan a botar las viejas. Obligan a preguntarse qué hacía cada una que no habíamos notado.',
    ],
  };
  const Q = preg(PANTALLA, 'lectura');
  const ROPA = { forma: 'blog', titulo: 'Un año sin comprar ropa nueva',
    ficha: { blog: 'Vida en verde', autor: 'Sara Mejía', fecha: '2 de mayo', etiquetas: ['moda', 'consumo'], comentarios: 31, megusta: 120 },
    partes: [
      'Hace un año decidí no comprar ropa nueva y hoy sé que fue una buena decisión.',
      'Creo que todos deberíamos comprar menos ropa, porque casi no usamos la mayoría de lo que compramos. Conté mis prendas: de ochenta, usaba veinte.',
      'Algunos dirán que la ropa de segunda es fea. Yo encontré en una feria de trueque la chaqueta que más me elogian.',
      'No pido dejar de vestirse bien. Pido revisar el armario antes de ir al centro comercial.',
    ] };
  const JORNADA = { forma: 'periodico', titulo: 'Estudiantes prefieren la jornada única',
    ficha: { medio: 'El Diario Escolar', fecha: 'Lunes 4 de mayo', ciudad: 'Pereira', seccion: 'Educación' },
    partes: [
      'Nueve de cada diez estudiantes prefieren la jornada única, según una encuesta publicada ayer.',
      'La encuesta se hizo en un solo colegio. Solo respondieron los cuarenta miembros del club de deportes, que entrenan en la tarde.',
      'El rector anunció que pedirá la jornada única para toda la ciudad.',
    ] };
  return mundo('icf-lc-argumento', 'Tesis y Argumentos', 'lectura', [l1, l2], [
    ['icf-lc-argumento-1', 'La tesis es lo que el autor quiere que aceptes, no el tema.', Q('La tesis del autor es que:', ['Las tabletas no deberían existir', 'Fue un error reemplazar por completo y de una vez las partituras de papel', 'El papel es mejor que cualquier aparato', 'El director mintió sobre el ahorro'], 1, 'Reconoce ventajas y critica que se hiciera «del todo y de una vez».', 'Busca la oración que empieza con «creo que».')],
    ['icf-lc-argumento-1', 'La tesis tiene dos piezas: de qué se habla y qué se defiende de eso.', x('lc-titular', 'Arma la tesis de este blog: de qué habla y qué defiende.', { doc: ROPA, rotulo: 'La tesis del blog',
      casillas: ['De qué habla', 'Qué defiende'], answer: ['Comprar ropa', 'deberíamos hacerlo menos'], extra: ['La chaqueta de la feria', 'es muy divertido'], detalles: ['La chaqueta de la feria'] },
      'La autora habla de comprar ropa y defiende que todos deberíamos comprar menos. La chaqueta es un ejemplo para responder a una objeción.',
      'Busca la oración que empieza con un verbo de opinión y deja por fuera los ejemplos.')],
    ['icf-lc-argumento-1', 'El contraargumento es lo que diría otro; el autor lo trae para responderlo.', x('lc-esquema', 'Arma el mapa del blog: ¿qué hace cada parte?', { doc: ROPA,
      casillas: [{ parte: 1, rotulo: 'Segunda parte' }, { parte: 2, rotulo: 'Tercera parte' }, { parte: 3, rotulo: 'Última parte' }],
      answer: ['da su tesis con una razón', 'responde a una objeción', 'aclara lo que propone'], extra: ['cuenta un viaje'] },
      'En la segunda parte está la tesis con su razón (las prendas que no usa), en la tercera responde a quienes dicen que la ropa de segunda es fea y al final aclara qué pide.',
      'Mira dónde aparece «Creo que», dónde «Algunos dirán» y dónde «No pido… Pido».')],
    ['icf-lc-argumento-2', 'Un dato fortalece si hace más creíble la razón.', Q('¿Cuál dato fortalecería más la razón del párrafo 2?', ['Las tabletas pesan menos que las carpetas', 'La banda tiene treinta músicos', 'Después de una actualización, ningún músico recuperó sus anotaciones', 'El director estudió en otra ciudad'], 2, 'La razón es que las marcas se borran: confirmarlo la fortalece.', 'Recuerda de qué trata el párrafo 2: ¿qué se pierde?')],
    ['icf-lc-argumento-2', 'Una causa distinta debilita; un dato que no toca la tesis no pesa.', x('lc-balanza', 'Suelta cada dato donde va según lo que le hace a la tesis.', {
      tesis: 'Las clases de música mejoran las notas de matemáticas.',
      datos: [{ t: 'En un colegio, los estudiantes de la banda sacaron mejores notas de matemáticas que los demás.', efecto: 'fortalece' }, { t: 'Los de la banda ya tenían mejores notas antes de entrar a ella.', efecto: 'debilita' }, { t: 'La banda ensaya los martes y los jueves.', efecto: 'neutro' }] },
      'Las mejores notas de la banda apoyan la tesis; si ya las tenían antes, la música no sería la causa; los días de ensayo no pesan.',
      'Pregúntate qué vino primero en cada dato: ¿la música o las buenas notas?')],
    ['icf-lc-argumento-2', 'De pocos casos, y escogidos, no se concluye sobre todos.', x('lc-detective', 'Marca las pistas sobre cómo se hizo la encuesta y elige la conclusión justa.', { doc: JORNADA,
      pistas: ['en un solo colegio', 'Solo respondieron los cuarenta miembros'],
      conclusiones: ['La encuesta no permite hablar por todos los estudiantes de la ciudad.', 'Toda la ciudad quiere la jornada única.', 'Al club de deportes no le gusta entrenar en la tarde.'], answer: 0,
      porque: { 1: 'Se preguntó a cuarenta estudiantes de un club, no a la ciudad.', 2: 'La noticia no dice qué opinan de entrenar en la tarde.' } },
      'Cuarenta estudiantes de un mismo club, en un solo colegio, no representan a toda la ciudad: el rector generaliza de más.',
      'Fíjate en dónde y a quiénes se les preguntó antes de aceptar lo que anuncia el rector.')],
  ]);
})());
