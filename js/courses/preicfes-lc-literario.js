// Preicfes · Lectura Crítica · mundo 4 «Textos Literarios» (spec 2026-11-25-preicfes-estructura; rehecho con su forma por lección
// en la spec 2026-12-05-lectura-creativa): cuento, fábula y canción. Cuentos y versos escritos para Zuka; cada lección con «Lee a
// tu ritmo» y siete juegos distintos (cinco o seis del kit LC).
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, P, preg, guion } = ICF;

  // ---------------------------------------------------------------------------------------------- 1 · narrador y personajes
  const RELOJ = {
    id: 'icf-relojero', title: 'El relojero que atrasaba',
    ficha: { autor: 'Cuento de Mariela Quintana', fuente: 'Libro «Oficios de pueblo»', fecha: 'Primera edición, 2026' },
    paras: [
      'En el pueblo todos sabían que don Aurelio atrasaba los relojes. Uno le llevaba el suyo para que le cambiara la correa y, a la semana, descubría que había perdido cuatro minutos. Nadie se quejaba. Cobraba poco, hablaba menos, trabajaba todos los días del año, y el que necesitaba la hora exacta miraba la torre de la iglesia, que él mismo cuidaba.',
      'Yo tenía once años y barría su taller los sábados. Creía que se equivocaba por viejo. Una tarde lo vi abrir el reloj de la señora Dominga, que iba perfecto, y correrle la aguja hacia atrás con una pinza. Se dio cuenta de que lo miraba. No se puso rojo. Solo dijo: «Pásame el trapo».',
      'Desde entonces llevé la cuenta. Al boticario le quitó tres minutos; al alcalde, diez. A mi papá, que siempre andaba corriendo, le quitó un cuarto de hora, y en la casa notamos que se quedaba a terminar el café. A la señora Dominga, que esperaba cada tarde una carta de su hijo, le quitaba dos minutos cada mes, como quien no quiere la cosa.',
      'Me demoré años en preguntarle. Él tenía ya las manos torpes y yo le sostenía las piezas. «La gente viene porque siente que el tiempo se le va», me dijo. «Yo no sé devolverlo. Pero puedo hacer que llegue un poquito después.» Luego se quedó mirando la lupa, como si se hubiera gastado todas las palabras del año.',
      'El día de su entierro, la torre dio las cuatro. Vi a la gente levantar la muñeca para comprobar la hora y quedarse quieta, confundida: en cada reloj faltaba algo. Entonces la señora Dominga se rio. Después el boticario. Nos fuimos contagiando, al lado de la fosa, sin saber bien de qué nos reíamos, hasta que la campana calló.',
      'Yo heredé la pinza. No arreglo relojes: soy maestra. Pero los viernes, cuando faltan cuatro minutos para la salida y los niños están callados leyendo, me subo en la silla y, despacio, corro hacia atrás la aguja del salón.',
    ],
  };
  // El mismo cuento, ahora en su forma: el texto de los juegos lc- de la lección.
  const CUENTO = { forma: 'cuento', titulo: RELOJ.title, ficha: { autor: 'Mariela Quintana', capitulo: 'Del libro «Oficios de pueblo»', esc: { lugar: 'tienda', gente: [{ x: 110, ropa: 'p', pelo: 'canas', gafas: true, delantal: true, cara: 'serio', brazos: 'piensa' }, { x: 220, ropa: 'c', pelo: 'largo', pc: 2, cara: 'sorpresa' }], cosas: [{ t: 'reloj', x: 160, y: 26 }, { t: 'mesa', x: 70, w: 110 }, { t: 'lupa', x: 120, y: 84 }] } },
    partes: RELOJ.paras };
  const PUESTO = { forma: 'cuento', titulo: 'Puesto 14', ficha: { autor: 'Taller de escritura', capitulo: 'Cuento breve' },
    partes: [
      'Soy el puesto 14 del bus que sube a la vereda El Carmen. Estoy junto a la ventana, tengo el cojín roto y una calcomanía de un equipo que ya nadie recuerda. Desde aquí lo veo todo, aunque nadie me mire a mí.',
      'Los lunes se sienta en mí una muchacha de uniforme azul. Abre un cuaderno, repasa fórmulas y mueve los labios sin hacer ruido. Los viernes, en cambio, apoya la frente en el vidrio y no abre nada: mira las montañas como si fueran a irse.',
      'Un martes no vino. Ni el miércoles. Al jueves subió con una carpeta nueva y una sonrisa que no le cabía en la cara. Le dijo al conductor que había pasado el examen de la universidad, que se iba a vivir a la ciudad.',
      'Esa tarde, antes de bajarse, pasó la mano por mi cojín roto, despacio, como quien se despide de un perro viejo. Desde entonces se sienta en mí un señor que ronca. No me quejo. Pero los viernes, cuando el bus pasa frente a las montañas, juraría que todavía la siento mirar.',
    ] };
  const l1 = leccion('icf-lc-literario-1', 'Narrador y personajes', guion(
    ['¿Quién cuenta?', 'Un narrador en primera persona participa o mira: «yo barría». Uno en tercera cuenta desde afuera: «él barría».'],
    ['El autor no es el narrador', 'Quien firma el libro inventa la voz que cuenta.'],
    ['Conocer por lo que hacen', 'Un personaje se conoce por sus actos: correr una aguja puede ser un acto de cariño.'],
    ['El cambio', 'Al final, algo o alguien ya no es como al comienzo.']), [
    x('lc-ritmo', 'Lee a tu ritmo el cuento y después responde sin volver a mirarlo.', { doc: PUESTO, q: '¿Quién cuenta esta historia y qué cuenta?',
      opciones: ['Un puesto del bus, que cuenta cómo una estudiante que viajaba en él se fue a estudiar a la ciudad.', 'La estudiante, que cuenta cómo pasó el examen de la universidad.', 'El conductor del bus, que cuenta su vida en la vereda.'], answer: 0,
      porque: { 1: 'La estudiante es un personaje: el que dice «yo» es otro y la mira desde abajo.', 2: 'El conductor solo escucha la noticia; nunca dice «yo».' } },
      'El narrador dice «soy el puesto 14»: un objeto que cuenta en primera persona lo que vio de la muchacha hasta que se fue.',
      'Recuerda la primera frase del cuento: dice quién habla. Después piensa en quién se fija ese narrador.'),
    x('lc-lupa', 'Una expresión del cuento: deduce lo que significa con lo que dice la frase.', { doc: CUENTO, frase: 'A la señora Dominga, que esperaba cada tarde una carta de su hijo, le quitaba dos minutos cada mes, como quien no quiere la cosa.', palabra: 'como quien no quiere la cosa',
      opciones: ['con disimulo, sin que se notara', 'de mala gana, sin querer hacerlo', 'por error, sin darse cuenta'], answer: 0,
      porque: { 1: 'Don Aurelio lo hace a propósito y con cuidado: no hay desgano.', 2: 'El cuento muestra que lo hace a propósito, con una pinza.' } },
      'Le quita apenas dos minutos al mes: lo hace poquito a poco, para que nadie lo note. Eso es hacer algo con disimulo.',
      'Fíjate en cuánto le quita y cada cuánto: ¿alguien podría darse cuenta de un cambio tan pequeño?'),
    x('lc-voces', 'En el cuento hay quien cuenta, quien actúa y quien escribe. Arrastra cada frase a quien la dice.', { doc: CUENTO,
      voces: [{ nombre: 'La narradora', rol: 'Cuenta la historia' }, { nombre: 'Don Aurelio', rol: 'Personaje' }, { nombre: 'Mariela Quintana', rol: 'Autora del libro' }],
      citas: [{ t: 'Yo tenía once años y barría su taller los sábados.', de: 0 }, { t: 'Yo no sé devolverlo.', de: 1 }, { t: 'Pásame el trapo.', de: 1 }, { t: 'No arreglo relojes: soy maestra.', de: 0 }] },
      'La narradora es la niña que barría y hoy es maestra; don Aurelio habla entre comillas. La autora firma el libro, pero ninguna frase es suya: ella inventó la voz que cuenta.',
      'Las comillas marcan lo que dice un personaje; el «yo» que cuenta es la narradora. ¿Quién firma el libro y habla dentro del cuento?'),
    x('lc-evidencia', 'Toca las frases que prueban esta afirmación sobre don Aurelio.', { doc: CUENTO, afirmacion: 'Don Aurelio no se avergonzaba de atrasar los relojes.', prueban: ['No se puso rojo', 'Pásame el trapo'] },
      'Al verse descubierto no se sonroja y sigue trabajando como si nada: un personaje se conoce por lo que hace.',
      'Busca el momento en que la niña lo descubre con la pinza y mira cómo reacciona él.'),
    x('lc-ordena', 'Los párrafos del cuento se revolvieron. Ordénalos; el primero ya está en su sitio.', { doc: CUENTO, fija: [0] },
      'El cuento va de la rareza al descubrimiento, luego a la cuenta de minutos, a la razón, a la despedida y, al final, a quien hereda el gesto.',
      'Sigue la edad de la narradora: niña que barre, joven que pregunta, maestra que recuerda.'),
    x('lc-esquema', 'Cada párrafo cumple un oficio en el cuento. Ponle a cada uno el suyo. Sobra una ficha.', { doc: CUENTO,
      casillas: [{ parte: 0, rotulo: 'Párrafo 1' }, { parte: 1, rotulo: 'Párrafo 2' }, { parte: 3, rotulo: 'Párrafo 4' }, { parte: 5, rotulo: 'Párrafo 6' }],
      answer: ['presenta al personaje y su rareza', 'la narradora descubre que es a propósito', 'el personaje explica su razón', 'la narradora continúa el gesto'], extra: ['describe el pueblo con detalle'] },
      'Primero se presenta la rareza, luego la niña la descubre, don Aurelio da su razón y al final ella, ya maestra, repite el gesto: ese es el cambio del cuento.',
      'Di qué pasa en cada párrafo, no solo a quién nombra.'),
    x('lc-detective', 'Marca las pistas y elige por qué don Aurelio atrasaba los relojes.', { doc: CUENTO, pistas: ['se quedaba a terminar el café', 'el tiempo se le va'],
      conclusiones: ['Para regalarle a la gente un poco de calma frente a la prisa.', 'Porque era viejo y ya no veía bien las agujas.', 'Para cobrar más por arreglar los relojes.'], answer: 0,
      porque: { 1: 'Eso creía la niña al comienzo, pero lo ve hacerlo a propósito con una pinza.', 2: 'El cuento dice que cobraba poco.' } },
      'El padre, que andaba corriendo, empezó a quedarse a terminar el café, y don Aurelio explica que la gente siente que el tiempo se le va: atrasa los relojes para darles calma.',
      'Junta lo que cambió en el papá de la narradora con lo que dice don Aurelio cuando por fin le preguntan.'),
  ]);
  Object.assign(l1, { forma: 'cuento' });

  // ------------------------------------------------------------------------------------------------- 2 · figuras y sentido
  const RIO = {
    id: 'icf-canoa', title: 'La canoa de los que no volvieron',
    ficha: { autor: 'Relato de Ramiro Palacios', fuente: 'Antología de cuentos del Pacífico', fecha: 'Segunda edición, 2026' },
    paras: [
      'El río era un viejo que hablaba dormido. Eso decía mi abuela, y cuando la corriente rezongaba contra las piedras nos mandaba callar: «Déjenlo, que está contando». Nosotros nos reíamos. Pero de noche, con la casa a oscuras y el agua diciendo cosas debajo del piso, ninguno se reía.',
      'Mi abuela tenía una canoa amarrada al muelle que nadie usaba y que nadie se atrevía a pedir prestada. Estaba pintada de azul, llevaba siempre un remo y, cada viernes, ella le ponía adentro una hogaza y una vela apagada. Era la canoa de los que no volvieron. No había una tumba para mi abuelo ni para los otros siete; había esa cáscara azul, esperando como un perro a la puerta de una tienda.',
      'Un año llovieron mil noches en una. El río se tragó la cancha, el corral y la mitad de la escuela. Los hombres gritaban órdenes que el agua borraba antes de que llegaran. Alguien dijo que había que soltar la canoa, porque golpeaba contra el muelle y lo iba a arrancar. Mi abuela no contestó. Se metió al agua hasta la cintura, con su vestido flotando alrededor como una flor oscura, y la desamarró ella misma.',
      'Yo creí que iba a llorar. Le pasó la mano por el borde, como se despide a un hijo que viaja, y encendió la vela. Es mentira que una vela pueda arder bajo semejante aguacero; yo la vi arder. La canoa dio una vuelta, buscó la corriente y se fue, alumbrando poquito, hasta que dobló la curva.',
      'A los tres días, río abajo, la encontró una familia que llevaba dos noches subida en un techo. En ella salieron los cinco. Nos la devolvieron en agosto, despintada y con olor a barro, con un banco nuevo que el papá le había clavado en agradecimiento.',
      'Mi abuela la amarró en el mismo sitio. El viernes puso la hogaza, pero no puso la vela. «Ya volvieron», dijo. Esa noche el río habló como siempre, y por primera vez me pareció que no contaba, sino que escuchaba.',
    ],
  };
  const FABULA = { forma: 'fabula', titulo: 'La rana del megáfono', ficha: { autor: 'Fábula escrita para Zuka', esc: { lugar: 'rio', cosas: [{ t: 'planta', x: 90, y: 110 }, { t: 'pajaro', x: 240, y: 60, s: 1.4 }, { t: 'sol', x: 280, y: 26 }] } },
    partes: [
      'En una laguna de tierra caliente vivía una rana que croaba como un trueno con hambre. Le gustaba oírse: desde el lirio más alto daba órdenes a los peces, a los patos y hasta a los mosquitos, y como nadie le contestaba, creía que todos la obedecían.',
      'Una tortuga de mil inviernos, que tomaba el sol con la paciencia de las piedras, le habló una tarde sin abrir los ojos: «Gritar no te hace más grande, rana; solo más fácil de encontrar». La rana se rio tan fuerte que tembló el juncal.',
      'Esa misma tarde llegó a la orilla una garza flaca y blanca, silenciosa como un pensamiento malo. Caminaba despacio entre los juncos, con el pico listo, buscando algo que se moviera o que sonara.',
      'La rana la vio y, para mostrar quién mandaba, infló la garganta y gritó: «¡Fuera de mi agua!». La garza estiró el cuello como una flecha y en dos pasos llegó hasta el lirio. La rana saltó al barro justo a tiempo y se escondió bajo la tortuga, que no se movió ni un poco.',
      'Desde entonces la rana croa solo cuando tiene algo que decir, y la laguna descubrió que su voz, usada a tiempo, también era bonita: anunciaba la lluvia antes que nadie. Los patos, que antes se tapaban los oídos, ahora se acercaban a escucharla, y hasta la tortuga, sin abrir los ojos, sonreía un poco cuando la oía.',
      { moraleja: true, t: 'La voz más fuerte no es la que más vale, sino la que habla a tiempo.' },
    ] };
  const FTIRA = { forma: 'comic', titulo: 'La rana del megáfono, en tres cuadros', ficha: { serie: 'Fábulas en viñetas' },
    partes: [
      { esc: { lugar: 'rio', cosas: [{ t: 'planta', x: 150, y: 110, s: 1.3 }, { t: 'sol', x: 280, y: 26 }] }, globos: [{ t: 'La rana grita órdenes desde su lirio.', tipo: 'cartucho' }, { t: '¡CROAC!', tipo: 'ono' }] },
      { esc: { lugar: 'rio', cosas: [{ t: 'pajaro', x: 160, y: 70, s: 1.6 }, { t: 'planta', x: 280, y: 110 }] }, globos: [{ t: 'Una garza la oye desde la otra orilla y se acerca sin ruido.', tipo: 'cartucho' }] },
      { esc: { lugar: 'rio', noche: true, cosas: [{ t: 'planta', x: 150, y: 110 }, { t: 'luna', x: 270, y: 30 }, { t: 'nube', x: 80, y: 30 }] }, globos: [{ t: 'Esa noche, la rana solo croa para anunciar la lluvia.', tipo: 'cartucho' }] },
    ] };
  const LUCIERNAGA = { forma: 'fabula', titulo: 'La luciérnaga que guardaba su luz', ficha: { autor: 'Fábula breve' },
    partes: [
      'En un monte vivía una luciérnaga que no quería encender su luz. «Si la gasto ahora, se me acaba», decía, y pasaba las noches apagada, guardándola como un tesoro bajo las alas.',
      'Las otras luciérnagas volaban encendidas sobre el potrero y dibujaban caminos para los grillos perdidos. Ella las miraba desde una hoja y pensaba que eran unas derrochonas.',
      'Una noche sin luna, un escarabajo pequeño se perdió entre la hierba alta y empezó a llorar. Las demás estaban lejos, al otro lado de la quebrada. La luciérnaga dudó un rato largo; al fin, temblando, encendió su luz.',
      'El escarabajo encontró el camino, y la luciérnaga descubrió algo que nadie le había dicho: su luz no se gastaba al usarla. Al contrario, cada noche brillaba un poco más.',
      { moraleja: true, t: 'Lo que guardamos por miedo no crece; lo que compartimos, sí.' },
    ] };
  const l2 = leccion('icf-lc-literario-2', 'Figuras y sentido', guion(
    ['Personificación', 'Dar a una cosa rasgos de persona: «el río hablaba dormido».'],
    ['Símil y metáfora', 'El símil compara con «como»; la metáfora dice que una cosa es otra.'],
    ['Hipérbole', 'Exagera para que se sienta: «llovieron mil noches en una».'],
    ['Símbolo', 'Un objeto que carga con algo más: la canoa, los que no volvieron.']), [
    x('lc-ritmo', 'Lee a tu ritmo la fábula y después responde sin volver a mirarla.', { doc: LUCIERNAGA, q: '¿Qué enseña la fábula?',
      opciones: ['Que lo que compartimos crece, y lo que guardamos por miedo no.', 'Que las luciérnagas solo brillan en las noches sin luna.', 'Que hay que gastar todo lo que uno tiene sin pensar.'], answer: 0,
      porque: { 1: 'La noche sin luna es solo el momento de la historia, no la enseñanza.', 2: 'La fábula no habla de derrochar: habla de compartir lo que uno sabe hacer.' } },
      'La luciérnaga guardaba su luz por miedo a gastarla y, al compartirla para ayudar, descubrió que brillaba más: esa es la enseñanza.',
      'Piensa en lo que temía la luciérnaga al comienzo y en lo que descubrió al final.'),
    x('lc-lupa', 'Una imagen de la fábula: elige lo que quiere decir.', { doc: FABULA, frase: 'Una tortuga de mil inviernos, que tomaba el sol con la paciencia de las piedras, le habló una tarde sin abrir los ojos.', palabra: 'con la paciencia de las piedras',
      opciones: ['muy quieta y sin ningún afán', 'muy enojada con la rana', 'con mucha rapidez'], answer: 0,
      porque: { 1: 'La tortuga habla tranquila, sin abrir los ojos: no hay enojo.', 2: 'Las piedras no se mueven: la imagen es lo contrario de la rapidez.' } },
      'Una piedra no se mueve ni tiene prisa: la comparación pinta a la tortuga quieta y tranquila, como quien sabe esperar.',
      'Piensa en cómo es una piedra y qué tendría en común con alguien que toma el sol sin abrir los ojos.'),
    x('pinta-tipos', 'Pinta cada frase con la figura que usa.', { doc: RIO, plumas: ['personificación', 'símil', 'hipérbole'],
      ...P(['El río hablaba dormido.', 0, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Esperando como un perro a la puerta.', 1, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Llovieron mil noches en una.', 2, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Su vestido flotaba como una flor oscura.', 1, '¿Da rasgos de persona, compara con «como» o exagera?'], ['El río se tragó la cancha.', 0, '¿Da rasgos de ser vivo, compara con «como» o exagera?']), bien: 'Hablar y tragar, «como» y exagerar.' },
      'Hablar y tragar son de seres vivos, «como» introduce un símil y mil noches en una exagera.', 'Busca primero la palabra «como»; después, acciones de persona o exageraciones.'),
    x('lc-vineta', 'La fábula en tres cuadros: falta el del medio. Elige el que cuenta lo que pasa entre el grito y el final.', { modo: 'falta', doc: FTIRA, vineta: 1,
      opciones: [FTIRA.partes[1],
        { esc: { lugar: 'rio', cosas: [{ t: 'nube', x: 160, y: 40, s: 1.4 }] }, globos: [{ t: 'Empieza a llover sobre la laguna.', tipo: 'cartucho' }] },
        { esc: { lugar: 'rio', cosas: [{ t: 'planta', x: 160, y: 110 }] }, globos: [{ t: 'La tortuga se va a dormir al fondo del agua.', tipo: 'cartucho' }] }], answer: 0,
      porque: { 1: 'La lluvia llega al final, cuando la rana ya aprendió a croar a tiempo.', 2: 'La tortuga no se va: la rana se esconde debajo de ella.' } },
      'Entre el grito y la rana que aprende hace falta la causa del cambio: la garza que oye el grito y se acerca.',
      'Pregúntate qué tuvo que pasar para que la rana dejara de gritar: ¿quién la oyó?'),
    x('lc-esquema', 'Cada parte de la fábula cumple un oficio. Ponle a cada una el suyo. Sobra una ficha.', { doc: FABULA,
      casillas: [{ parte: 0, rotulo: 'Comienzo' }, { parte: 1, rotulo: 'La tortuga' }, { parte: 3, rotulo: 'La garza' }, { parte: 5, rotulo: 'Al final' }],
      answer: ['presenta al personaje y su defecto', 'da un consejo que no se escucha', 'muestra lo que cuesta el defecto', 'deja la enseñanza'], extra: ['describe el paisaje de la laguna'] },
      'La fábula presenta a la rana gritona, la tortuga le advierte, la garza muestra el peligro de gritar y la moraleja cierra con la enseñanza.',
      'Recuerda cómo se arma una fábula: un personaje con un defecto, un aviso, una consecuencia y una enseñanza.'),
    x('lc-balanza', 'Lectura: la fábula critica a quien quiere mandar a gritos. ¿Cada dato la fortalece, la debilita o no la afecta?', { doc: FABULA, tesis: 'La fábula critica a quien quiere mandar a gritos.',
      datos: [{ t: 'La rana da órdenes a gritos y cree que todos la obedecen.', efecto: 'fortalece' }, { t: 'Si al final la rana siguiera gritando y se volviera la reina de la laguna.', efecto: 'debilita' },
        { t: 'La laguna queda en tierra caliente.', efecto: 'neutro' }, { t: 'La moraleja dice que la voz más fuerte no es la que más vale.', efecto: 'fortalece' }] },
      'La conducta de la rana y la moraleja apoyan esa lectura; un final en que gritar le diera el poder la contradiría; el clima no pesa.',
      'Supón que cada dato es cierto: ¿muestra que gritar sale mal o que sale bien?'),
    x('lc-detective', 'Marca las pistas y elige qué atrajo a la garza.', { doc: FABULA, pistas: ['solo más fácil de encontrar', 'en dos pasos llegó hasta el lirio'],
      conclusiones: ['El grito de la rana fue lo que atrajo a la garza.', 'La tortuga llamó a la garza para castigar a la rana.', 'La garza quería hacerse amiga de la rana.'], answer: 0,
      porque: { 1: 'La tortuga solo advierte; no llama a nadie y hasta protege a la rana.', 2: 'La garza llega «con el pico listo»: no busca amistad.' } },
      'La tortuga avisó que gritar hace más fácil ser encontrada, y justo después del grito la garza llega hasta el lirio: el aviso se cumple.',
      'Junta el consejo de la tortuga con lo que pasa apenas la rana grita.'),
  ]);
  Object.assign(l2, { forma: 'fabula' });

  // ---------------------------------------------------------------------------------------------- 3 · poemas y canciones
  const CANTO = {
    id: 'icf-barrendera', title: 'Canto de la que barre la plaza',
    ficha: { autor: 'Poema de Jacinta Mora', fuente: 'Libro «Oficios del alba»', fecha: 'Tercera edición, 2026' },
    paras: [
      'A las cuatro, cuando la ciudad es un animal que ronca, yo salgo con mi escoba a peinarle la espalda. Tengo un río de hojas, tengo un mar de papeles, tengo una luna vieja que me alumbra a medias. Nadie me ve llegar. Solo el perro sin dueño, que también trabaja de noche y no cobra, me saluda con la cola y camina a mi lado hasta la fuente.',
      'Barro el beso que anoche se cayó de una banca. Barro el boleto roto del que perdió su tren. Barro la flor que un hombre compró para una puerta que no se abrió. Barro, y lo que barro pesa. La gente cree que la basura son cáscaras; yo digo que son cartas que nadie terminó, y que mi recogedor las lee antes de que el camión se las lleve.',
      'Mi madre barrió esta plaza y la suya también. Me dejaron la escoba y un secreto: no se barre hacia afuera, se barre hacia el centro, como quien junta a los hijos para contarles algo. Por eso a las seis, en medio de la plaza, tengo un montón pequeño que parece un nido. Me siento junto a él. Respiro. Y por un minuto la ciudad es mía, limpia y callada como una iglesia sin misa.',
      'Después llegan ellos. Llegan los zapatos con prisa, los carros con hambre, las palomas con su burocracia. El primer cigarrillo cae, siempre, a las seis y diez. No me enojo. Si la plaza amaneciera limpia para siempre, ¿quién sabría que existo? Mi oficio es como el de la luna: se borra cada día y cada noche vuelve a comenzar.',
      'Un niño me preguntó si no me cansaba de barrer lo mismo. Le dije que nunca es lo mismo: que hoy había una pluma azul, ayer un botón, mañana quién sabe. Le di el botón. Se lo puso en el ojo como un monóculo y miró la plaza entera por el hueco. «Está linda», dijo. Y yo, que no lloro, barrí un rato el mismo sitio.',
      'Cuando me muera, no me hagan estatua. Las estatuas no barren y las palomas no las respetan. Que alguien, a las cuatro, junte las hojas hacia el centro. Que se siente. Que respire. Y si un perro sin dueño se le acuesta al lado, sabrá que estoy ahí, peinándole la espalda a la ciudad dormida.',
    ],
  };
  const CORO = 'Rueda, rueda, ruedita,\nque la ciudad se despierta;\nrueda, rueda, ruedita,\nque nadie llegue tarde a su sueño.';
  const POEMA = { forma: 'poema', titulo: 'Canción del bus de las cinco', ficha: { autor: 'Los Faroles', tipo: 'cancion', album: 'Barrio arriba' },
    partes: [
      'Sale el bus de las cinco\ncon un ronquido de gato,\ncon la luna todavía\ncolgada de la ventana.',
      'Va la señora del pan\ncon su canasta caliente,\nva el señor de la obra\ncon las manos de cemento,\nva la niña de uniforme\nrepasando la lección.',
      { coro: true, t: CORO },
      'Suena un bolero viejo\nen la radio del chofer,\ny en el vidrio empañado\nalguien dibuja un sol.',
      'Cuando me bajo en la esquina\nya no soy la que subió:\nme prestaron un saludo,\nme regalaron un día.',
      { coro: true, t: CORO },
    ] };
  const ABUELA = { forma: 'poema', titulo: 'Mi abuela siembra', ficha: { autor: 'Taller de poesía del colegio', tipo: 'poema' },
    partes: [
      'Mi abuela siembra en tarros de pintura\nque recoge en la esquina de la obra:\ncilantro en uno, ají en el otro,\ny en el más grande, una mata de tomate\nque se asoma a la calle como un vecino curioso.',
      'Cada mañana les habla antes del café.\nLes cuenta el precio de la papa,\nla pelea del vecino con su perro,\nlas noticias que oyó en la radio.\nDice que las plantas, como la gente,\ncrecen mejor cuando alguien las mira.',
      'Yo me reía de ella. Ahora, cuando paso,\nveo que el balcón más pobre de la cuadra\nes el único que tiene flores en enero,\ny que los niños del barrio, al volver de la escuela,\nse paran a mirar el tomate rojo\ncomo quien mira por una ventana abierta.',
      'Mi abuela no tiene finca ni jardín.\nTiene tarros, paciencia y una certeza:\nque donde hay tierra y alguien que la cuida\ncabe un pedazo de campo,\naunque sea en un tercer piso.',
    ] };
  const l3 = leccion('icf-lc-literario-3', 'Poemas y canciones', guion(
    ['La voz poética', 'En un poema habla una voz, que no es el poeta: aquí, una barrendera.'],
    ['Repetir para decir', 'Repetir «barro» al comienzo de las frases da ritmo y peso: es una anáfora.'],
    ['Imágenes', 'Una imagen hace ver o sentir: «la ciudad es un animal que ronca».'],
    ['El tema y el tono', 'El tema es de qué habla en el fondo; el tono, con qué sentimiento.']), [
    x('lc-ritmo', 'Lee a tu ritmo el poema y después responde sin volver a mirarlo.', { doc: ABUELA, q: '¿De qué habla el poema, en el fondo?',
      opciones: ['De cómo el cuidado paciente de la abuela lleva un pedazo de campo a la ciudad.', 'De cómo sembrar tomates en tarros de pintura.', 'De la pelea del vecino con su perro.'], answer: 0,
      porque: { 1: 'Los tarros y el tomate son el ejemplo, pero el poema habla de algo más.', 2: 'Es un detalle de lo que la abuela les cuenta a las plantas.' } },
      'El poema muestra a la abuela cuidando sus matas y termina en su certeza: donde alguien cuida la tierra cabe un pedazo de campo, aunque sea en un tercer piso.',
      'No te quedes en un detalle: recuerda qué dice la última estrofa sobre la abuela y su balcón.'),
    x('lc-lupa', 'Una imagen de la canción: elige lo que quiere decir.', { doc: POEMA, frase: 'Va el señor de la obra con las manos de cemento.', palabra: 'con las manos de cemento',
      opciones: ['con las manos endurecidas y manchadas por el trabajo', 'con unas manos hechas de piedra', 'con las manos frías por el clima'], answer: 0,
      porque: { 1: 'Es una imagen, no un hecho: nadie tiene manos de piedra.', 2: 'La canción no habla del frío: el señor trabaja en una obra.' } },
      'El señor trabaja en una obra: la imagen junta sus manos con el material de su oficio para mostrar que están duras y manchadas.',
      'Fíjate en el oficio del señor: ¿qué tendrían que ver sus manos con el cemento?'),
    x('lc-evidencia', 'Toca los versos que prueban esta afirmación sobre la canción.', { doc: POEMA, afirmacion: 'La canción presenta a los pasajeros uno tras otro, empezando los versos con la misma palabra.', prueban: ['Va la señora', 'va el señor', 'va la niña'] },
      'Repetir «va» al comienzo de los versos da ritmo y hace desfilar a los pasajeros como en una fila: es una anáfora.',
      'Busca los versos que nombran a la gente del bus y mira con qué palabra empiezan.'),
    x('talla-idea', 'Tres interpretaciones de la estrofa 4: pon cada una en su talla.', { doc: CANTO, p: 4, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['El primer cigarrillo cae a las seis y diez.', 0, 'Es cierto, pero ¿qué quiere decir con eso?'], ['Que su trabajo se deshaga cada día también le da sentido.', 1, 'Compárala con la pregunta y con la luna.'], ['Le gustaría que la gente ensuciara más.', 2, '¿Alguna oración pide más basura?']),
      luz: [[4, '¿quién sabría que existo?'], [4, 'cada noche vuelve a comenzar']], bien: 'Como la luna, vuelve a empezar.' },
      'La hora es un detalle; no pide más basura: acepta que su oficio recomienza y que eso la hace existir.', 'La idea justa explica la pregunta y la comparación con la luna.'),
    x('lc-esquema', 'Cada estrofa de la canción cumple un oficio. Ponle a cada una el suyo. Sobra una ficha.', { doc: POEMA,
      casillas: [{ parte: 0, rotulo: 'Estrofa 1' }, { parte: 1, rotulo: 'Estrofa 2' }, { parte: 2, rotulo: 'Estrofa 3' }, { parte: 4, rotulo: 'Estrofa 5' }],
      answer: ['presenta el lugar y la hora', 'hace desfilar a los pasajeros', 'es el coro que se repite', 'cuenta cómo cambió la voz'], extra: ['se queja del precio del pasaje'] },
      'La canción abre con el bus de madrugada, nombra a los pasajeros, repite el coro y cierra con la voz que ya no es la misma.',
      'Mira qué hace cada estrofa: ¿sitúa, nombra, se repite o cuenta un cambio?'),
    x('lc-titular', 'Arma el tema y el tono de la canción. Sobran fichas.', { doc: POEMA, rotulo: 'Tema y tono', casillas: ['Tema', 'Tono'],
      answer: ['El viaje en bus de cada madrugada', 'tierno y esperanzado'], extra: ['Un accidente de tránsito', 'triste y enojado'] },
      'Habla del viaje compartido de cada madrugada y lo hace con cariño: un saludo prestado, un sol dibujado, un día regalado.',
      'El tema es de qué habla; el tono, con qué sentimiento. Fíjate en lo que la voz dice que le dieron en el bus.'),
    x('lc-detective', 'Marca las pistas y elige lo que la canción deja ver.', { doc: POEMA, pistas: ['alguien dibuja un sol', 'me regalaron un día'],
      conclusiones: ['El viaje compartido le da ánimo a la voz para empezar el día.', 'La voz detesta madrugar y viajar en bus.', 'El chofer del bus es el padre de la voz.'], answer: 0,
      porque: { 1: 'Nada se queja del madrugón: al bajarse dice que le regalaron un día.', 2: 'La canción no dice nada del chofer, salvo su radio.' } },
      'Un sol dibujado en el vidrio y la frase «me regalaron un día» muestran que el viaje la anima: no se nombra la alegría, se deja ver.',
      'Junta el detalle del vidrio empañado con lo que la voz dice al bajarse en la esquina.'),
  ]);
  Object.assign(l3, { forma: 'poema' });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const MUDANZA = {
    id: 'icf-mudanza', title: 'Inventario',
    paras: [
      'El camión llegó a las siete, cuando la casa todavía olía a sueño. Papá había hecho una lista en un cuaderno cuadriculado: una nevera, dos camas, siete cajas de loza, un televisor que solo obedecía a golpes. Iba tachando a medida que los hombres subían las cosas. Le temblaba un poco el lápiz, pero era por el frío, dijo.',
      'Yo tenía mi propia lista, en la cabeza. La mancha del techo con forma de caballo. El escalón que se quejaba. El clavo donde mamá colgaba el delantal y que nadie, en dos años, se había atrevido a quitar. Esas cosas no cabían en el camión. Las repasé una por una, como quien cuenta ovejas, hasta que me sonó la voz de papá: «¿Ya está todo?».',
      'Le dije que sí. Entonces él caminó hasta la cocina, se quedó frente al clavo y levantó la mano. Pensé que iba a arrancarlo. Colgó la gorra un momento, la volvió a tomar, y apagó la luz aunque ya era de día.',
      'En el camión íbamos los tres apretados: el conductor, papá y yo, con la jaula del canario en las piernas. El canario, que no cantaba desde hacía dos años, empezó a cantar al pasar el puente. El conductor se rio bajito, sin decir nada. Papá miró por la ventana todo el camino, como si la carretera fuera un libro difícil.',
      'La casa nueva era blanca, recta y sin historia. Las paredes daban eco. Mientras bajaban la nevera, papá sacó del bolsillo un martillo pequeño y una cosa envuelta en un pañuelo. Buscó un sitio al lado de la estufa, midió con los dedos, dudó. Después dio tres golpes cortos.',
      'En el cuaderno, debajo del televisor, encontré años después un renglón sin tachar, escrito con otra letra o con la misma letra de otro día: «Un clavo».',
    ],
  };
  const MUDA = { forma: 'cuento', titulo: MUDANZA.title, ficha: { autor: 'Cuento escrito para Zuka', esc: { lugar: 'calle', gente: [{ x: 110, ropa: 't', pelo: 'corto', cara: 'serio', brazos: 'pecho' }, { x: 200, ropa: 'c', pc: 2, cara: 'triste' }], cosas: [{ t: 'caja', x: 260 }, { t: 'edificio', x: 30, w: 50 }] } },
    partes: MUDANZA.paras };
  const POEX = { forma: 'poema', titulo: 'Inventario de la casa vieja', ficha: { autor: 'Poema escrito para Zuka', tipo: 'poema' },
    partes: [
      'Me llevo la mancha del techo\nque tenía forma de caballo;\nme llevo el escalón que se quejaba\ncada vez que yo llegaba tarde.',
      'Me llevo el clavo de la cocina,\nel olor del pan a las seis,\nla voz que me llamaba a comer\ndesde el fondo del patio.',
      'Lo demás, que lo suba el camión:\nla nevera, las camas, la loza.\nLo que de verdad pesa\nno cabe en ninguna caja.',
    ] };
  const Q = preg(MUDANZA, 'lectura');
  return mundo('icf-lc-literario', 'Textos Literarios', 'lectura', [l1, l2, l3], [
    ['icf-lc-literario-1', 'El narrador en primera persona participa en lo que cuenta.', Q('El narrador del cuento es:', ['El conductor del camión', 'El padre', 'Un hijo o una hija que vivió la mudanza', 'Alguien que no conoció a la familia'], 2, '«Yo tenía mi propia lista»: cuenta en primera persona y llama «papá» al otro personaje.', 'Busca quién dice «yo» y cómo llama al hombre de la lista.')],
    ['icf-lc-literario-1', 'Narrador, personajes y quien no habla: cada voz en su lugar.',
      x('lc-voces', 'Arrastra cada frase a quien la dice en el cuento.', { doc: MUDA,
        voces: [{ nombre: 'Quien narra', rol: 'Hijo o hija que cuenta' }, { nombre: 'Papá', rol: 'Personaje' }, { nombre: 'El conductor', rol: 'Personaje' }],
        citas: [{ t: 'Yo tenía mi propia lista, en la cabeza.', de: 0 }, { t: '¿Ya está todo?', de: 1 }, { t: 'Le dije que sí.', de: 0 }] },
        'Quien dice «yo» es quien narra; la pregunta entre comillas es de papá. El conductor no dice nada: se ríe bajito, sin hablar.',
        'Busca el «yo» del narrador y las frases entre comillas; fíjate en si el conductor llega a hablar.')],
    ['icf-lc-literario-1', 'A un personaje se le conoce por sus gestos.',
      x('lc-detective', 'Marca los gestos del padre y elige lo que dejan ver.', { doc: MUDA, pistas: ['Le temblaba un poco el lápiz', 'apagó la luz aunque ya era de día'],
        conclusiones: ['Al padre le duele dejar la casa, aunque no lo diga.', 'El padre está enfermo por el frío.', 'El padre está feliz de irse por fin.'], answer: 0,
        porque: { 1: 'El frío es la excusa que él da («dijo»), no lo que muestran sus gestos.', 2: 'Nada en sus gestos muestra alegría: mira por la ventana todo el camino.' } },
        'Un lápiz que tiembla y una luz que se apaga de día son gestos de despedida: el padre siente la mudanza aunque la disimule.',
        'Lee los gestos del padre como pistas: ¿qué hace alguien que apaga la luz de una casa que deja para siempre?')],
    ['icf-lc-literario-2', 'Un símbolo es un objeto que carga con algo más.', Q('El clavo representa en el cuento:', ['El costo de la mudanza', 'La pereza de la familia', 'La fuerza del padre', 'La presencia de la madre, que la familia no quiere perder'], 3, 'Era donde ella colgaba el delantal y nadie se atrevía a quitarlo; el padre lo lleva a la casa nueva.', '¿Quién usaba el clavo y por qué nadie lo quitó?')],
    ['icf-lc-literario-2', 'Un símil compara con «como» para hacer sentir.',
      x('lc-lupa', 'Una comparación del cuento: elige lo que quiere decir.', { doc: MUDA, frase: 'Las repasé una por una, como quien cuenta ovejas, hasta que me sonó la voz de papá.', palabra: 'como quien cuenta ovejas',
        opciones: ['despacio, una tras otra, casi como en un sueño', 'con rabia, porque no quería irse', 'muy rápido, para terminar pronto'], answer: 0,
        porque: { 1: 'La comparación no habla de rabia: contar ovejas es algo lento y tranquilo.', 2: 'Contar ovejas es lo contrario de apurarse.' } },
        'Se cuentan ovejas para dormirse: la comparación muestra un repaso lento, uno por uno, casi soñado, hasta que la voz del padre lo despierta.',
        'Piensa para qué cuenta ovejas la gente y cómo lo hace.')],
    ['icf-lc-literario-2', 'Un símbolo se apoya en lo que el texto cuenta del objeto.',
      x('lc-balanza', 'Lectura: el clavo representa a la madre. ¿Cada dato la fortalece, la debilita o no la afecta?', { doc: MUDA, tesis: 'En el cuento, el clavo representa a la madre.',
        datos: [{ t: 'Era el clavo donde la mamá colgaba el delantal.', efecto: 'fortalece' }, { t: 'El padre lleva un clavo envuelto en un pañuelo a la casa nueva.', efecto: 'fortalece' }, { t: 'La casa nueva tiene las paredes blancas.', efecto: 'neutro' }, { t: 'Si el padre hubiera arrancado el clavo y lo hubiera botado sin mirarlo.', efecto: 'debilita' }] },
        'Que fuera el clavo del delantal y que el padre lo lleve envuelto apoyan el símbolo; botarlo sin mirarlo lo debilitaría; el color de las paredes no importa.',
        'Pregunta, para cada dato, si muestra que el clavo carga el recuerdo de la mamá.')],
    ['icf-lc-literario-3', 'El título puede tener más de un sentido.', Q('El título «Inventario» se refiere a:', ['Solo a los objetos del camión', 'A un almacén', 'A la lista de las cosas y, también, a lo que no se puede empacar', 'A los pasajeros del camión'], 2, 'Hay dos listas, la del cuaderno y la de la cabeza, y el último renglón las une: «Un clavo».', 'Cuenta cuántas listas hay en el cuento.')],
    ['icf-lc-literario-3', 'Repetir al comienzo de los versos da ritmo y peso.',
      x('lc-evidencia', 'Toca los versos que prueban esta afirmación.', { doc: POEX, afirmacion: 'La voz repite la misma expresión al comienzo de varios versos.', prueban: ['Me llevo la mancha', 'me llevo el escalón', 'Me llevo el clavo'] },
        '«Me llevo» abre tres versos: la repetición arma la lista de lo que la voz se lleva y le da ritmo.',
        'Busca la expresión que vuelve una y otra vez al empezar un verso.')],
    ['icf-lc-literario-3', 'El tema de un poema no se nombra: se deja ver.',
      x('lc-detective', 'Marca los versos clave y elige el tema del poema.', { doc: POEX, pistas: ['Lo que de verdad pesa', 'no cabe en ninguna caja'],
        conclusiones: ['Para la voz, los recuerdos valen más que los muebles.', 'La voz quiere vender los muebles de la casa.', 'El camión de la mudanza era demasiado pequeño.'], answer: 0,
        porque: { 1: 'La voz deja los muebles al camión, pero no dice que los venda.', 2: '«No cabe en ninguna caja» es una imagen, no una queja por el tamaño del camión.' } },
        'Lo que la voz se lleva son recuerdos, y cierra diciendo que lo que pesa de verdad no cabe en cajas: los recuerdos valen más que las cosas.',
        'Compara lo que la voz se lleva con lo que deja al camión, y lee el último par de versos.')],
  ]);
})());
