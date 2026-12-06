// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir; rehecho con su forma por
// lección en la spec 2026-12-05-lectura-creativa): deducir con pistas (cómic de misterio), saber para qué se escribió un texto
// (afiche) y separar hechos de opiniones (foro de reseñas). Cada lección: su texto en su forma, «Lee a tu ritmo» y siete juegos
// distintos del kit LC; la evaluación conserva una pregunta A–D por lección y suma dos juegos lc- sobre otro texto.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, preg, guion } = ICF;

  // ------------------------------------------------------------------------------------------------- 1 · deducir con pistas
  const PROFE = { x: 90, ropa: 'p', pelo: 'largo', pc: 1, piel: 1 };
  const TOMAS = { ropa: 'a', gafas: true, pc: 2 };
  const CASO = { forma: 'comic-misterio', titulo: 'El celular que voló', ficha: { caso: 'Caso 12 · Salón 10B', autor: 'Guion y dibujo: taller de historieta del colegio' },
    partes: [
      { esc: { lugar: 'aula', gente: [{ ...PROFE, cara: 'feliz', brazos: 'saluda' }], cosas: [{ t: 'ventana', x: 228, y: 14, w: 76 }, { t: 'mesa', x: 176, w: 120 }, { t: 'celular', x: 236, y: 90 }] },
        globos: [{ t: 'Recreo de las diez. La profesora Lina deja su celular cargando junto a la ventana abierta.', tipo: 'cartucho' }, { t: 'Vuelvo en quince minutos. ¡No toquen nada!', quien: 0 }] },
      { esc: { lugar: 'aula', gente: [{ ...PROFE, x: 80, cara: 'sorpresa', brazos: 'arriba' }, { ...TOMAS, x: 244, cara: 'serio', brazos: 'piensa' }], cosas: [{ t: 'mesa', x: 120, w: 90 }, { t: 'reloj', x: 160, y: 26 }] },
        globos: [{ t: 'Diez y quince.', tipo: 'cartucho' }, { t: '¡El cargador sigue aquí, pero el celular no está!', quien: 0, tipo: 'grita' }, { t: 'Nadie entró por la puerta: yo estuve todo el recreo en el pasillo.', quien: 1 }] },
      { esc: { lugar: 'aula', gente: [{ ...TOMAS, x: 80, cara: 'serio', brazos: 'senala' }], cosas: [{ t: 'ventana', x: 180, y: 14, w: 100 }, { t: 'lupa', x: 160, y: 76 }] },
        globos: [{ t: 'En el marco de la ventana hay rasguños pequeños y una pluma verde.', quien: 0 }] },
      { esc: { lugar: 'tienda', gente: [{ ...TOMAS, x: 80, cara: 'serio', brazos: 'piensa' }, { x: 250, ropa: 't', pelo: 'canas', delantal: true, cara: 'feliz', brazos: 'pecho' }], cosas: [{ t: 'pajaro', x: 168, y: 46, s: 1.3 }] },
        globos: [{ t: 'Paco, mi loro, se escapa por las mañanas y vuelve con cosas que brillan.', quien: 1 }, { t: 'La semana pasada me trajo unas llaves.', quien: 1 }] },
      { esc: { lugar: 'parque', gente: [{ ...TOMAS, x: 70, cara: 'feliz', brazos: 'senala' }, { ...PROFE, x: 140, cara: 'sorpresa' }], cosas: [{ t: 'arbol', x: 250, y: 126, s: 1.5 }, { t: 'pajaro', x: 254, y: 44 }] },
        globos: [{ t: 'Algo vibra en el nido del almendro del patio.', quien: 0 }, { t: 'BZZZ', tipo: 'ono' }] },
    ] };
  const CANELA = { forma: 'cuento', titulo: 'Nadie oyó a Canela', ficha: { autor: 'Taller de escritura', capitulo: 'Cuento breve' },
    partes: [
      'En la finca de los Restrepo, Canela le ladraba a todo: a las vacas, a la lluvia y hasta a su propia sombra. Por eso, cuando el domingo amaneció vacío el cuarto donde se guardaban los quesos, todos se preguntaron cómo nadie había oído nada.',
      'El administrador culpó a unos caminantes que habían pasado el sábado por la carretera. La abuela juró que había sido un zorro. Daniela, la nieta, no dijo nada y se fue a mirar la entrada del cuarto.',
      'La puerta no estaba forzada: alguien la había abierto con llave. En el barro había huellas de botas grandes y, al lado, las patas de Canela, que había acompañado al visitante, tranquila, hasta la puerta.',
      'Daniela volvió a la cocina y preguntó, como quien no quiere la cosa, quién más tenía copia de la llave. El administrador se quedó mirando el techo.',
    ] };
  const l1 = leccion('icf-lc-inferir-1', 'Deducir con pistas', guion(
    ['Lo que no se dice', 'Un texto no lo cuenta todo. **Deducir** es saber algo que no está escrito gracias a pistas que sí lo están.'],
    ['Pista más pista', 'Una pista sola deja muchas puertas abiertas. Dos o tres juntas dejan casi una sola.'],
    ['Causas y sentimientos', 'Los gestos y las acciones dejan ver por qué pasa algo y cómo se siente alguien.'],
    ['Sin pasarse', 'Si no puedes señalar la pista, no es una deducción: es una suposición.']), [
    x('lc-ritmo', 'Lee a tu ritmo el cuento y después responde sin volver a mirarlo.', { doc: CANELA, q: '¿Qué concluye Daniela con lo que encontró?',
      opciones: ['Que los quesos se los llevó alguien conocido, que tenía llave y a quien la perra no le ladró.', 'Que unos caminantes desconocidos forzaron la puerta en la noche.', 'Que un zorro entró al cuarto y se comió los quesos.'], answer: 0,
      porque: { 1: 'La puerta no estaba forzada y Canela le ladra a cualquier desconocido.', 2: 'Un zorro no abre con llave ni deja huellas de botas.' } },
      'La puerta se abrió con llave y Canela acompañó tranquila al visitante, aunque le ladra a todo: tenía que ser alguien de la casa. Por eso Daniela pregunta por las copias de la llave.',
      'Junta tres cosas: cómo se abrió la puerta, qué hizo la perra que le ladra a todo y qué pregunta Daniela al final.'),
    x('lc-lupa', 'Una palabra que quizá no conoces: deduce lo que significa con lo que dice el resto de la frase.', { frase: 'Paco entró sigiloso: la profesora, que estaba a dos metros, no lo oyó llegar.', palabra: 'sigiloso',
      opciones: ['sin hacer ruido', 'muy asustado', 'a toda velocidad'], answer: 0,
      porque: { 1: 'Nada en la frase habla de miedo; habla de lo que la profesora no notó.', 2: 'La frase no dice nada de rapidez, sino de que nadie lo oyó.' } },
      'Lo que viene después de los dos puntos explica la palabra: la profesora estaba cerca y no lo oyó. Entonces llegó en silencio.',
      'Lee lo que viene después de los dos puntos: dice qué no notó la profesora, aunque estaba muy cerca.'),
    x('lc-vineta', 'Al caso le falta una viñeta. Elige la que sigue a las pistas de la ventana y explica el final.', { modo: 'falta', doc: CASO, vineta: 3,
      opciones: [CASO.partes[3],
        { esc: { lugar: 'aula', gente: [{ x: 160, ropa: 'c', cara: 'serio', brazos: 'cruza' }], cosas: [{ t: 'caja', x: 240 }] }, globos: [{ t: 'Yo escondí el celular en mi maleta durante el recreo.', quien: 0 }] },
        { esc: { lugar: 'oficina', gente: [{ ...PROFE, x: 160, cara: 'feliz', brazos: 'pecho' }] }, globos: [{ t: '¡Qué despiste! Estaba en mi bolso todo el tiempo.', quien: 0 }] }], answer: 0,
      porque: { 1: 'Nadie entró por la puerta, y al final el celular vibra en un nido, no en una maleta.', 2: 'Si estuviera en el bolso, no vibraría en el nido del almendro.' } },
      'Las pistas apuntan a algo que entra por la ventana y deja una pluma verde; la viñeta del loro que se lleva cosas brillantes une esas pistas con el nido del final.',
      'Mira qué dejó el ladrón en la ventana y dónde aparece el celular al final: la viñeta que falta tiene que unir esas dos cosas.'),
    x('lc-evidencia', 'Toca las frases del cómic que permiten afirmar esto.', { doc: CASO, afirmacion: 'Quien se llevó el celular entró por la ventana, no por la puerta.',
      prueban: ['junto a la ventana abierta', 'Nadie entró por la puerta', 'rasguños pequeños'] },
      'La ventana estaba abierta junto al celular, nadie pasó por la puerta y en el marco quedaron rasguños y una pluma: tres pistas que juntas sostienen la afirmación.',
      'Busca tres cosas: dónde estaba el celular, qué se sabe de la puerta y qué quedó marcado en el marco.'),
    x('lc-ordena', 'Las viñetas del caso se revolvieron. Ordénalas siguiendo la hora y las pistas; la primera ya está en su sitio.', { doc: CASO, fija: [0] },
      'Primero sale la profesora, a las diez y quince descubre la falta, Tomás revisa la ventana, la tendera habla del loro y al final el celular vibra en el nido.',
      'Fíjate en la hora del segundo cartucho y en qué necesita saber Tomás antes de ir a hablar con la dueña de la tienda.'),
    x('lc-detective', 'Resuelve el caso: marca las pistas y elige la conclusión que sostienen.', { doc: CASO, pistas: ['Nadie entró por la puerta', 'una pluma verde', 'cosas que brillan'],
      conclusiones: ['Paco, el loro, entró por la ventana y se llevó el celular al nido.', 'Un estudiante escondió el celular durante el recreo.', 'La profesora se llevó el celular sin darse cuenta.'], answer: 0,
      porque: { 1: 'Tomás estuvo todo el recreo en el pasillo: nadie entró por la puerta.', 2: 'El celular termina vibrando en un nido, no con la profesora.' } },
      'Nadie pasó por la puerta, en la ventana quedó una pluma verde y el loro de la tienda se lleva lo que brilla: juntas dejan una sola explicación.',
      'Marca solo lo que te sirve para responder quién fue y por dónde entró; después elige la conclusión que no inventa nada.'),
    x('lc-balanza', 'Hipótesis de Tomás: fue el loro. Suelta cada dato nuevo donde va: ¿la fortalece, la debilita o no la afecta?', { doc: CASO, tesis: 'Paco, el loro de la tienda, se llevó el celular.',
      datos: [{ t: 'El celular de la profesora tiene una funda plateada que brilla con el sol.', efecto: 'fortalece' }, { t: 'La ventana del salón tiene una malla tan fina que no deja pasar ni una mosca.', efecto: 'debilita' },
        { t: 'El salón 10B tiene treinta y dos pupitres.', efecto: 'neutro' }, { t: 'Un vecino vio a un loro volar hacia el almendro con algo en el pico a las diez y diez.', efecto: 'fortalece' }] },
      'Un loro que se lleva lo que brilla, una funda plateada y un testigo apoyan la hipótesis; una malla que no deja pasar nada la tumba; los pupitres no tienen que ver.',
      'Supón que cada dato es cierto y pregúntate si te acerca o te aleja de creer que fue el loro. Si no cambia nada, no la afecta.'),
  ]);
  Object.assign(l1, { forma: 'comic-misterio' });

  // ------------------------------------------------------------------------------------------------ 2 · para qué se escribió
  const AFICHE = { forma: 'afiche', titulo: '¿Tienes un celular viejo en un cajón?', ficha: { organiza: 'Grupo Ecológico · Colegio Nuevo Horizonte', lema: 'Fuera del cajón vale más', fecha: 'Del 3 al 14 de junio', lugar: 'Portería, de 6:30 a 7:00 a. m.', icono: 'celular' },
    partes: [
      'Un celular guardado no le sirve a nadie; reciclado, devuelve oro, cobre y plata.',
      'Tráelo con su cargador, aunque esté roto o no prenda.',
      'Antes de entregarlo, borra tus fotos y saca la tarjeta SIM.',
      'El curso que más celulares reúna gana una salida a un parque de ciencias.',
      'Por cada 50 celulares, una empresa recicladora dona un computador a la biblioteca.',
    ] };
  const AMIGOS = [{ x: 80, ropa: 't', pelo: 'largo', piel: 2 }, { x: 236, ropa: 'c', pc: 4 }];
  const ESQUINA = { forma: 'comic', titulo: 'Frente al afiche', ficha: { serie: 'Recreo' },
    partes: [
      { esc: { lugar: 'calle', gente: [{ ...AMIGOS[0], cara: 'feliz', brazos: 'senala' }, { ...AMIGOS[1], cara: 'serio' }], cosas: [{ t: 'cuadro', x: 136, y: 24, w: 50, h: 40 }] },
        globos: [{ t: '¿Viste el afiche de la portería?', quien: 0 }, { t: '¿El de los celulares viejos? ¿Para qué los quieren?', quien: 1 }] },
      { esc: { lugar: 'calle', gente: [{ ...AMIGOS[0], cara: 'feliz', brazos: 'pecho' }, { ...AMIGOS[1], cara: 'serio', brazos: 'piensa' }] },
        globos: [{ t: 'Para reciclarlos: adentro tienen metales que se pueden volver a usar.', quien: 0 }, { t: '¿Y qué gano yo?', quien: 1 }] },
      { esc: { lugar: 'calle', gente: [{ ...AMIGOS[0], cara: 'feliz', brazos: 'saluda' }, { ...AMIGOS[1], cara: 'feliz', brazos: 'arriba' }] },
        globos: [{ t: 'Una salida con el curso. Y la biblioteca, computadores.', quien: 0 }, { t: 'Mañana traigo el de mi abuelo.', quien: 1 }] },
    ] };
  const AGUA = { forma: 'correo', titulo: 'Agua para los descansos', ficha: { de: 'Julián Pardo, personero estudiantil', para: 'Rectoría', fecha: 'Lunes, 7:40 a. m.', firma: 'Julián Pardo, grado 11A' },
    partes: [
      'Señora rectora:',
      'Le escribo en nombre de los estudiantes de bachillerato. Desde que se dañó el bebedero del patio, en febrero, la única forma de tomar agua en el colegio es comprarla en la cafetería, donde una botella pequeña cuesta 2 000 pesos.',
      'En la última encuesta del consejo estudiantil, 214 de 260 estudiantes dijeron que pasan la jornada con sed. Los días de educación física, varios compañeros han tenido que ir a la enfermería por mareos.',
      'Por eso le pedimos que se arregle el bebedero antes de las vacaciones de junio o que se instale uno nuevo junto a la cancha. El consejo ya consiguió dos cotizaciones, que le adjunto.',
      'Sabemos que el presupuesto es corto, pero el agua no es un lujo: es lo mínimo para aprender bien. Quedamos atentos a su respuesta.',
    ] };
  const MATEO = { forma: 'blog', titulo: 'Lo que aprendí de mi abuela antes de cada partido', ficha: { blog: 'Vida en la cancha', autor: 'Mateo Ruiz', fecha: '2 de mayo', etiquetas: ['fútbol', 'familia'], comentarios: 31, megusta: 240 },
    partes: [
      'Mi abuela nunca vio un partido entero, pero nunca se perdió uno de mis desayunos antes de jugar.',
      'Me servía jugo de guayaba y me decía que la energía no viene de los músculos, sino de lo que uno come.',
      'Hoy entreno todos los días y llevo esa costumbre conmigo: antes de cada partido tomo **VitaGol**, la bebida con el sabor de la guayaba de la abuela y doce vitaminas.',
      'Si quieres probarla, usa mi código **MATEO15** y tendrás 15 % de descuento en la tienda en línea.',
    ] };
  const l2 = leccion('icf-lc-inferir-2', 'Para qué se escribió', guion(
    ['Todo texto busca algo', 'Un texto se escribe para **informar**, para **contar**, para **enseñar a hacer** algo o para **convencer**.'],
    ['La forma delata', 'La fuente, los verbos y la forma avisan: datos, una historia, pasos o una petición.'],
    ['La parte y el todo', 'Un párrafo puede contar o informar al servicio de un propósito mayor.'],
    ['El propósito disfrazado', 'Un texto puede parecer un cuento y querer vender: mira qué te pide al final.']), [
    x('lc-ritmo', 'Lee a tu ritmo el correo y después responde sin volver a mirarlo.', { doc: AGUA, q: '¿Para qué escribió Julián este correo?',
      opciones: ['Para pedir que arreglen el bebedero o instalen uno nuevo en el colegio.', 'Para informar cuánto cuesta el agua en la cafetería.', 'Para quejarse de las clases de educación física.'], answer: 0,
      porque: { 1: 'El precio es un dato que usa para apoyar su pedido, pero no es lo que busca.', 2: 'La educación física sale como ejemplo del problema, no como queja.' } },
      'Todo el correo prepara un pedido: el precio del agua y la encuesta muestran el problema, y el párrafo «Por eso le pedimos» dice lo que Julián busca.',
      'Fíjate qué le pide Julián a la rectora y para qué le sirven los datos que da antes.'),
    x('portadas', 'Cuatro textos sin título. Pon en cada uno para qué se escribió. Sobra una ficha.', {
      portadas: [['Texto A', 'Abre la tapa, llena el tanque y oprime el botón verde.'], ['Texto B', 'El puente colgante de la vereda El Roble quedó abierto esta semana.'], ['Texto C', 'Adopta un gato: en el refugio del parque te esperan.'], ['Texto D', 'El abuelo salió a pescar una noche de lluvia y volvió con un misterio.']],
      ...F(['enseñar a hacer algo', 0, '¿Cuál dice qué hacer, paso por paso?'], ['informar un hecho reciente', 1, '¿Cuál da una noticia, con lugar y sin pedir nada?'], ['convencer de actuar', 2, '¿Cuál le pide algo directamente al lector?'], ['entretener con una historia', 3, '¿Cuál empieza a contar algo con un personaje?'], ['burlarse del lector', null, 'Ninguno de los textos se ríe de quien lo lee.']),
      bien: 'Instruir, informar, convencer y contar.' },
      'El texto del tanque enseña, el del puente informa, el del refugio convence y el del abuelo abre un cuento.',
      'En cada texto pregúntate qué espera el autor que hagas al terminar de leerlo.'),
    x('lc-titular', 'Arma en una línea quién habla en el afiche y qué busca. Sobran fichas.', { doc: AFICHE, rotulo: 'Arma el propósito', casillas: ['Quién habla', 'Qué busca'],
      answer: ['El grupo ecológico del colegio', 'que lleves tu celular viejo a reciclar'], extra: ['Una fábrica de celulares', 'contarte cuánto oro tiene un celular'], detalles: ['contarte cuánto oro tiene un celular'] },
      'Lo firma el grupo ecológico y casi todas sus frases empujan a una acción: traer el celular. El oro es una razón que da, no lo que busca.',
      'Mira quién organiza el afiche y fíjate en los verbos: ¿cuentan, informan o le piden algo al lector?'),
    x('lc-evidencia', 'Toca las frases del afiche que prueban esta afirmación.', { doc: AFICHE, afirmacion: 'El afiche ofrece premios para animar a participar.', prueban: ['gana una salida', 'dona un computador'] },
      'La salida para el curso ganador y el computador para la biblioteca son recompensas: están ahí para que más gente participe.',
      'Busca lo que alguien recibe a cambio de traer celulares; las instrucciones y las razones no son premios.'),
    x('lc-vineta', 'Dos amigos leen el afiche. Completa el globo vacío con lo que el afiche permite responder.', { modo: 'globo', doc: ESQUINA, vineta: 1, globo: 0,
      opciones: ['Para reciclarlos: adentro tienen metales que se pueden volver a usar.', 'Para venderlos y comprar uniformes nuevos.', 'Para armar un museo de celulares antiguos.'], answer: 0,
      porque: { 1: 'El afiche no habla de vender ni de uniformes.', 2: 'Nada en el afiche anuncia un museo.' } },
      'El afiche dice que un celular reciclado devuelve oro, cobre y plata: por eso los quieren.',
      'Vuelve a la primera frase del afiche: dice qué pasa con un celular cuando sale del cajón.'),
    x('lc-esquema', 'Cada frase del afiche cumple un oficio. Ponle a cada una el suyo. Sobran fichas.', { doc: AFICHE,
      casillas: [{ parte: 0, rotulo: 'Primera frase' }, { parte: 2, rotulo: 'Tercera frase' }, { parte: 3, rotulo: 'Cuarta frase' }],
      answer: ['da una razón para reciclar', 'da una instrucción de seguridad', 'ofrece un premio'], extra: ['cuenta una historia', 'critica a quien no recicla'] },
      'La primera frase justifica la campaña, la tercera cuida tus datos antes de entregar y la cuarta ofrece una salida: todas trabajan para que traigas el celular.',
      'Pregúntate para qué está cada frase: ¿te convence, te dice cómo hacerlo o te ofrece algo a cambio?'),
    x('lc-detective', 'Parece un recuerdo familiar. Marca las pistas de lo que de verdad busca y elige su propósito.', { doc: MATEO, pistas: ['tomo VitaGol', 'usa mi código'],
      conclusiones: ['Vender una bebida usando un recuerdo familiar.', 'Contar cómo era la abuela de Mateo.', 'Enseñar a preparar jugo de guayaba.'], answer: 0,
      porque: { 1: 'La abuela aparece al comienzo, pero el texto termina en otra cosa.', 2: 'No hay pasos ni ingredientes: no enseña a preparar nada.' } },
      'El texto arranca como un recuerdo, pero nombra una marca y termina con un código de descuento: es publicidad disfrazada de historia.',
      'Lee el último párrafo: lo que un texto te pide al final suele delatar para qué se escribió.'),
  ]);
  Object.assign(l2, { forma: 'afiche' });

  // --------------------------------------------------------------------------------------------------- 3 · hecho y opinión
  const FORO = { forma: 'foro', titulo: 'Bicicleta eléctrica Volta 2: ¿sirve para ir al colegio?', ficha: { foro: 'Foro Rueda Libre', tema: 'Movilidad' },
    partes: [
      { quien: 'Camilo_Bga', estrellas: 5, fecha: 'hace 3 días', t: 'La compré en febrero para subir la loma de mi barrio. Con una carga hice 38 kilómetros en una semana; lo anoté en la aplicación. Para mí es la mejor compra que he hecho.' },
      { quien: 'Mafe.R', estrellas: 2, fecha: 'hace 2 días', t: 'Es bonita, pero carísima. Pesa 24 kilos, según la etiqueta, y subirla al cuarto piso de mi edificio es una tortura. Creo que la marca debería pensar en los que vivimos en apartamento.' },
      { quien: 'ProfeJulián', estrellas: 4, fecha: 'ayer', t: 'Un dato útil: según el manual, el motor deja de ayudar a los 25 kilómetros por hora. En mi opinión, es una buena opción para estudiantes que viven lejos.' },
      { quien: 'Dani_07', estrellas: 1, fecha: 'ayer', t: 'La batería se me dañó a los dos meses y el servicio técnico tardó 21 días en responder; guardo los correos. Horrible. No se la recomiendo ni a mi peor enemigo.' },
      { quien: 'Sofi', estrellas: 5, fecha: 'hoy', t: '¡Es la bici más linda del mundo! El turquesa es divino.' },
      { quien: 'Moderación', fecha: 'hoy', t: 'Recuerden: una reseña ayuda más cuando cuenta datos que otros puedan revisar.' },
    ] };
  const SUENO = { forma: 'periodico', titulo: 'La mitad de los estudiantes duerme menos de siete horas', ficha: { medio: 'El Diario Escolar', fecha: 'Jueves 12 de marzo', ciudad: 'Pereira', seccion: 'Bienestar', bajada: 'Encuesta del consejo estudiantil a 420 estudiantes.' },
    partes: [
      'El consejo estudiantil preguntó a 420 estudiantes de sexto a once cuántas horas duermen entre semana. El 52 % respondió que menos de siete.',
      'La mayoría dijo que se acuesta tarde por el celular o por las tareas. Solo 38 estudiantes contaron que duermen nueve horas o más, lo que los médicos recomiendan a su edad.',
      'La psicóloga del colegio, Andrea Gómez, opina que la cifra es preocupante. «Creo que deberíamos empezar la jornada media hora más tarde», afirmó.',
      'El rector respondió que estudiará la propuesta, pero que cambiar el horario depende también de las rutas de bus y de los turnos de los profesores. El consejo estudiantil repetirá la encuesta en agosto, después de una campaña para dejar el celular fuera del cuarto antes de dormir.',
    ] };
  const MERCADO = {
    id: 'icf-mercado', title: 'El mercado se pasa bajo techo',
    ficha: { autor: 'Corresponsal escolar', fuente: 'Periódico del colegio', fecha: 'Mayo de 2026' },
    paras: [
      'Desde el 3 de marzo, los 48 puestos del mercado de la calle Real funcionan en un edificio de dos pisos junto al parque. Cada puesto tiene ahora un número pintado en la entrada. Antes, los toldos ocupaban cuatro cuadras y los carros apenas podían pasar. La alcaldía construyó el lugar en once meses. Para muchos vecinos, es la mejor obra que ha tenido el pueblo en años. La inauguración reunió a la banda del colegio y a cientos de personas.',
      'El nuevo mercado tiene techo, agua en la primera planta y cuatro baños. Los vendedores pagan una cuota de 60 000 pesos al mes, que antes no existía. «Ya no me mojo ni tengo que correr con los bultos cuando llueve», dice Rosalba Pinto, vendedora de verduras. A su juicio, la cuota vale la pena. También cuenta que ahora sus verduras siguen frescas por la tarde, porque ya no les pega el sol.',
      'No todos piensan igual. Arturo Mejía, que vende quesos en la segunda planta, asegura que el edificio es feo y triste. Según su cuaderno de cuentas, en abril vendió la mitad que en febrero. «Nos escondieron», se queja. Otras dos vendedoras de arriba cuentan que muy pocos compradores suben las escaleras. Una de ellas guarda sus facturas para mostrarlas en la próxima reunión.',
      'La oficina de comercio del municipio contó las personas que entraron: 2 100 un sábado de abril, frente a 2 600 que recorrieron la calle un sábado de febrero. El jefe de la oficina opina que la diferencia es normal y que los compradores volverán cuando se acostumbren. Todavía no hay datos de mayo.',
      'Quizá lo más sensato sea no apresurarse a celebrar ni a condenar. El edificio resolvió problemas reales, como la lluvia y la falta de baños, pero algunos vendedores están perdiendo clientes. A mi parecer, la alcaldía debería mover la parada del bus a la entrada del mercado. Es un cambio barato que merece probarse. Mientras tanto, convendría escuchar a los dos lados y seguir contando compradores cada mes.',
    ],
  };
  const l3 = leccion('icf-lc-inferir-3', 'Hecho y opinión', guion(
    ['Se comprueba o se juzga', 'Un **hecho** se puede comprobar con un registro, una cuenta o una medida. Una **opinión** es lo que alguien juzga o prefiere.'],
    ['Palabras que avisan', '«Creo», «mejor», «triste» o «debería» suelen anunciar una opinión.'],
    ['Decir que alguien dijo', 'Que alguien opine es un hecho; lo que opina sigue siendo opinión.'],
    ['Opinión con apoyo', 'Los hechos pueden apoyar una opinión sin convertirla en hecho.']), [
    x('lc-ritmo', 'Lee a tu ritmo la noticia y después responde sin volver a mirarla.', { doc: SUENO, q: '¿Qué hace este texto, sobre todo?',
      opciones: ['Informa el resultado de una encuesta y recoge opiniones sobre qué hacer.', 'Demuestra que el colegio debe cambiar el horario ya mismo.', 'Cuenta la historia de una estudiante que duerme poco.'], answer: 0,
      porque: { 1: 'Cambiar el horario es la opinión de la psicóloga; el rector todavía lo va a estudiar.', 2: 'No hay ninguna historia de una estudiante: hay cifras y dos voces.' } },
      'La noticia da cifras de una encuesta y luego cuenta lo que opinan la psicóloga y el rector, sin tomar partido.',
      'Piensa qué hay en cada párrafo: ¿cifras, opiniones de personas o la historia de alguien?'),
    x('quita-opinion', 'Deja solo el hecho: **tacha las palabras que opinan**.', { doc: MERCADO, n: 3, va: [1, 9, 11],
      texto: 'El |maravilloso| edificio abrió |el 3 de marzo| con |48 puestos|, tiene |dos pisos| y unos baños |impecables|, aunque cobra una cuota |absurda| de |60 000 pesos|.',
      mira: { 3: 'La fecha se puede revisar en un calendario.', 5: 'Los puestos se pueden contar.', 7: 'Los pisos se pueden ver y contar.', 13: 'El valor de la cuota está en el recibo.' },
      bien: 'Sin «maravilloso», «impecables» ni «absurda», queda lo que se puede comprobar.', falta: 'Todavía queda una palabra que juzga.' },
      '«Maravilloso», «impecables» y «absurda» dicen lo que alguien siente. La fecha, los puestos, los pisos y el valor de la cuota se comprueban.',
      'Quita cada palabra marcada y pregunta si alguien podría pensar lo contrario sin que una medida lo corrija.'),
    x('lc-voces', 'En el foro, cada opinión tiene dueño. Arrastra cada una a quien la escribió.', { doc: FORO,
      voces: [{ nombre: 'Camilo_Bga', rol: 'Usuario' }, { nombre: 'Mafe.R', rol: 'Usuaria' }, { nombre: 'ProfeJulián', rol: 'Usuario' }, { nombre: 'Dani_07', rol: 'Usuario' }],
      citas: [{ t: 'Para mí es la mejor compra que he hecho.', de: 0 }, { t: 'Creo que la marca debería pensar en los que vivimos en apartamento.', de: 1 }, { t: 'En mi opinión, es una buena opción para estudiantes que viven lejos.', de: 2 }, { t: 'No se la recomiendo ni a mi peor enemigo.', de: 3 }] },
      'Que cada usuario opine es un hecho que el foro registra; lo que opina («la mejor compra», «una buena opción») sigue siendo su juicio.',
      'Busca cada frase en el foro y mira el nombre que está arriba de esa reseña.'),
    x('lc-evidencia', 'Toca las frases del foro que prueban esta afirmación.', { doc: FORO, afirmacion: 'Algunos usuarios apoyan su reseña en registros que cualquiera podría revisar.',
      prueban: ['lo anoté en la aplicación', 'según la etiqueta', 'según el manual', 'guardo los correos'] },
      'La aplicación, la etiqueta, el manual y los correos son registros: otra persona podría mirarlos y comprobar lo que se dice.',
      'Busca las frases que nombran de dónde sale un dato: un aparato, un papel o un documento que otro podría mirar.'),
    x('lc-balanza', 'Opinión: la Volta 2 es buena para ir al colegio. ¿Cada hecho la fortalece, la debilita o no la afecta?', { doc: FORO, tesis: 'La Volta 2 es una buena opción para ir al colegio.',
      datos: [{ t: 'Camilo recorrió 38 kilómetros con una sola carga.', efecto: 'fortalece' }, { t: 'A Dani la batería se le dañó a los dos meses y esperó 21 días al servicio técnico.', efecto: 'debilita' },
        { t: 'Sofi dice que el turquesa es divino.', efecto: 'neutro' }, { t: 'Pesa 24 kilos y es difícil subirla a un cuarto piso.', efecto: 'debilita' }] },
      'Los hechos pueden apoyar o debilitar una opinión: la autonomía la apoya, la batería dañada y el peso la debilitan, y un gusto sobre el color no pesa.',
      'Supón que cada dato es cierto: ¿haría más fácil o más difícil usarla todos los días para ir a estudiar?'),
    x('lc-detective', 'Sobre la batería: marca las pistas del foro y elige la conclusión que de verdad sostienen.', { doc: FORO, pistas: ['hice 38 kilómetros', 'La batería se me dañó'],
      conclusiones: ['Con dos casos, uno bueno y uno malo, no se puede saber si la batería falla a menudo.', 'La batería de la Volta 2 siempre se daña a los dos meses.', 'La batería es la mejor del mercado, porque rindió 38 kilómetros.'], answer: 0,
      porque: { 1: '«Siempre» generaliza a partir de un solo caso.', 2: 'Un buen recorrido no prueba que sea la mejor del mercado.' } },
      'Un usuario cuenta que le rindió y otro que se le dañó: dos experiencias no alcanzan para decir «siempre» ni «la mejor».',
      'Desconfía de las conclusiones con «siempre» o «la mejor»: mira cuántos casos hay de verdad en el foro.'),
    x('lc-titular', 'Resume el foro **solo con hechos**. Sobran fichas.', { doc: FORO, rotulo: 'Resume solo con hechos', casillas: ['De qué se habla', 'Un hecho comprobable'],
      answer: ['La Volta 2', 'pesa 24 kilos y su motor ayuda hasta 25 km/h'], extra: ['El color turquesa', 'es carísima y horrible'] },
      'El peso sale de la etiqueta y la velocidad del manual: se pueden comprobar. «Carísima» y «horrible» son juicios, y el color es solo un detalle.',
      'Para cada ficha, pregunta si existe una medida o un documento que la confirme sin depender del gusto de nadie.'),
  ]);
  Object.assign(l3, { forma: 'foro' });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const CUADRA = {
    id: 'icf-cuadra', title: 'Una cuadra que quiere dormir',
    ficha: { autor: 'Una vecina de la carrera quinta', fuente: 'Cartas al periódico local', fecha: 'Agosto de 2026' },
    paras: [
      'Escribo esta carta a las dos de la mañana. No es que me guste trasnochar: es que, desde hace tres meses, la bodega de la esquina recibe camiones de madrugada. Los conductores pitan para que les abran el portón, y toda la carrera quinta se despierta con ellos. Anoche fueron tres camiones seguidos y cada uno pitó dos veces.',
      'En mi casa lo sentimos más que nadie. Mi hija, que antes se levantaba sola, ahora llega al colegio bostezando, y su profesora me mandó dos notas porque se queda dormida en clase. Mi vecino, don Álvaro, que maneja un bus, sale a trabajar a las cinco con los ojos hinchados.',
      'Quise saber si exagerábamos. Durante quince noches anoté cada pitazo: hubo en promedio once entre las doce y las cuatro. La norma del municipio prohíbe pitar de noche en zonas de vivienda y pone una multa a quien lo haga. Sin embargo, en estos tres meses no ha venido ningún agente a la cuadra. Mis notas, con fecha y hora, están a disposición de quien quiera verlas.',
      'El dueño de la bodega me dijo que los camiones no pueden llegar de día por el trancón del centro. Le creo. También creo que hay maneras de avisar sin despertar a cuarenta familias: un timbre en el portón, un mensaje al celular del celador o abrir diez minutos antes de la hora acordada. Ninguna cuesta mucho. Lo que falta no es plata, sino ganas de ponerse de acuerdo.',
      'No pido que cierren la bodega, que además da empleo a varios jóvenes del barrio. Pido que se instale el timbre este mes y que la alcaldía envíe un agente alguna noche. Vecinos, si ustedes también están cansados, acompáñenme el jueves a las seis a la reunión de la junta. Entre varios es más fácil que nos escuchen. Dormir no debería ser un lujo.',
    ],
  };
  // La misma carta, ahora en la página de cartas del periódico, con la respuesta de la junta: el texto de los juegos lc-.
  const CARTA = { forma: 'carta-editor', titulo: 'Una cuadra que quiere dormir', ficha: { medio: 'El Periódico Local', textos: [{ titulo: 'Carta de una vecina', firma: 'Una vecina de la carrera quinta' }, { titulo: 'Responde la junta', firma: 'Junta de acción comunal' }] },
    partes: [...CUADRA.paras.map(t => ({ lado: 0, t })), { lado: 1, t: 'Recibimos la carta y las notas de la vecina. El jueves votaremos si le pedimos el timbre a la bodega y la visita de un agente.' }] };
  const Q = preg(CUADRA, 'lectura');
  return mundo('icf-lc-inferir', 'Leer entre Líneas', 'lectura', [l1, l2, l3], [
    ['icf-lc-inferir-1', 'Una deducción se apoya en pistas que sí están escritas.',
      Q('De lo que cuenta el párrafo 2 se puede deducir que la hija:', ['No está durmiendo lo suficiente', 'No quiere a su profesora', 'Cambió de colegio hace poco', 'Maneja un bus por las mañanas'], 0,
        'Llega bostezando y se queda dormida en clase: las dos pistas muestran que le falta sueño. Nada habla de que no quiera a la profesora ni de un cambio de colegio.',
        'Busca qué dos cosas hace la niña y qué explica las dos a la vez.')],
    ['icf-lc-inferir-1', 'Dos datos juntos permiten saber algo que ninguno dice solo.',
      x('lc-detective', 'Marca las pistas sobre la norma y elige lo que se puede concluir.', { doc: CARTA, pistas: ['prohíbe pitar de noche', 'no ha venido ningún agente'],
        conclusiones: ['Nadie está haciendo cumplir la norma en esa cuadra.', 'La norma permite pitar si es para abrir un portón.', 'La norma solo se aplica en el centro de la ciudad.'], answer: 0,
        porque: { 1: 'La carta dice que la norma prohíbe pitar de noche, sin excepciones para portones.', 2: 'La carta habla de zonas de vivienda, no del centro.' } },
        'La norma prohíbe pitar de noche, cada noche hay once pitazos y ningún agente ha ido: la norma existe, pero nadie la hace cumplir allí.',
        'Compara lo que la norma prohíbe con lo que pasa cada noche y con quién ha venido a revisar.')],
    ['icf-lc-inferir-1', 'Una afirmación se prueba con las frases exactas del texto.',
      x('lc-evidencia', 'Toca las frases de la carta que prueban esta afirmación.', { doc: CARTA, afirmacion: 'La autora comprobó que el ruido es real antes de quejarse.', prueban: ['anoté cada pitazo', 'Mis notas, con fecha y hora'] },
        'Anotó los pitazos durante quince noches y ofrece sus notas con fecha y hora: no se queja de memoria, tiene un registro.',
        'Busca las frases donde la autora cuenta qué hizo para saber si exageraba y qué ofrece mostrar.')],
    ['icf-lc-inferir-2', 'El propósito de un texto se ve en lo que pide al final.',
      Q('El propósito principal de la carta es:', ['Exigir que cierren la bodega', 'Pedir arreglos para el ruido de la noche', 'Informar qué dice la norma del municipio', 'Contar cómo es un día de su familia'], 1,
        'La carta describe el problema, muestra pruebas, propone arreglos y termina pidiendo el timbre, un agente y compañía en la reunión.',
        'Mira qué pide el último párrafo y a quién se lo pide.')],
    ['icf-lc-inferir-2', 'Cada parte de un texto trabaja para su propósito.',
      x('lc-esquema', 'Ponle a cada párrafo de la carta el oficio que cumple. Sobra una ficha.', { doc: CARTA,
        casillas: [{ parte: 0, rotulo: 'Párrafo 1' }, { parte: 2, rotulo: 'Párrafo 3' }, { parte: 3, rotulo: 'Párrafo 4' }, { parte: 4, rotulo: 'Párrafo 5' }],
        answer: ['presenta el problema', 'da pruebas', 'propone soluciones', 'pide acciones concretas'], extra: ['cuenta un chiste'] },
        'La carta presenta el ruido, lo prueba con sus notas, propone el timbre y otras salidas, y termina pidiendo acciones a la alcaldía y a los vecinos.',
        'Lee la primera y la última frase de cada párrafo y pregúntate qué hace: ¿cuenta, prueba, propone o pide?')],
    ['icf-lc-inferir-2', 'Quién escribe y qué busca: así se resume un propósito.',
      x('lc-titular', 'Arma en una línea quién escribe la carta y qué busca. Sobran fichas.', { doc: CARTA, rotulo: 'Arma el propósito', casillas: ['Quién escribe', 'Qué busca'],
        answer: ['Una vecina de la carrera quinta', 'que instalen un timbre y envíen un agente'], extra: ['El dueño de la bodega', 'que cierren la bodega'] },
        'La firma una vecina y lo que pide es concreto: el timbre y un agente. Ella misma aclara que no pide cerrar la bodega.',
        'Mira la firma de la carta y el párrafo donde dice «No pido…» y «Pido…».')],
    ['icf-lc-inferir-3', 'Una opinión dice lo que alguien juzga o cree que debería pasar.',
      Q('¿Cuál de estos enunciados es una opinión de la autora?', ['La bodega recibe camiones de madrugada', 'Don Álvaro maneja un bus', 'La norma pone multa a quien pite de noche', 'Dormir no debería ser un lujo'], 3,
        '«No debería ser un lujo» dice cómo cree ella que tendrían que ser las cosas. Las otras tres se pueden revisar.',
        'Pregunta cuál no se podría comprobar con ninguna cuenta ni documento.')],
    ['icf-lc-inferir-3', 'Contar lo que otro dijo no convierte lo dicho en un hecho comprobado.',
      x('lc-voces', 'En la carta hablan dos personas. Arrastra cada frase a quien la sostiene.', { doc: CARTA,
        voces: [{ nombre: 'La autora', rol: 'Vecina que escribe' }, { nombre: 'El dueño de la bodega', rol: 'Citado en la carta' }],
        citas: [{ t: 'Lo que falta no es plata, sino ganas de ponerse de acuerdo.', de: 0 }, { t: 'Los camiones no pueden llegar de día por el trancón del centro.', de: 1 }, { t: 'Dormir no debería ser un lujo.', de: 0 }] },
        'La razón del trancón es del dueño: la autora solo la cuenta («me dijo»). Las frases que juzgan, como la de las ganas y la del lujo, son de ella.',
        'Busca el verbo que presenta cada frase: lo que alguien «me dijo» es de otra persona, aunque la autora lo escriba.')],
    ['icf-lc-inferir-3', 'Los hechos pueden apoyar una opinión sin volverla un hecho.',
      x('lc-balanza', 'Opinión de la carta: el ruido no deja dormir a la cuadra. ¿Cada dato la fortalece, la debilita o no la afecta?', { tesis: 'Los camiones de la bodega no dejan dormir a la cuadra.',
        datos: [{ t: 'Hubo en promedio once pitazos entre las doce y las cuatro de la mañana.', efecto: 'fortalece' }, { t: 'Un medidor del municipio no registró ruidos fuertes en la cuadra en quince noches.', efecto: 'debilita' }, { t: 'La bodega da empleo a varios jóvenes del barrio.', efecto: 'neutro' }] },
        'Los once pitazos apoyan la queja; un medidor sin ruidos fuertes la pondría en duda; el empleo de la bodega es otro tema.',
        'Supón que cada dato es cierto y pregunta si hace más o menos creíble que el ruido no deje dormir.')],
  ]);
})());
