// Preicfes · Lectura Crítica · mundo 6 «Textos Discontinuos» (spec 2026-11-25-preicfes-estructura; rehecho con su forma por
// lección en la spec 2026-12-05-lectura-creativa): infografía, cómic y página web. Los textos viejos dibujados con
// js/games/discontinuo-kit.js (spec 2026-11-30-discontinuos-dibujados; cada párrafo es una pieza { t, f, alt }) siguen en un
// juego por lección y en la evaluación; los demás juegos son del kit LC.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, preg, guion } = ICF;
  // Los párrafos del texto son lo que se lee en cada pieza.
  const dibujado = (d, piezas) => ({ ...d, piezas, paras: piezas.map(z => z.f.map(t => (/[.!?…:»]$/.test(t) ? t : `${t}.`)).join(' ')) });

  const AGUA = dibujado({
    id: 'icf-ducha', title: 'Infografía: ¿En qué se va el agua de tu casa?',
    ficha: { autor: 'Acueducto de Monteclaro', fuente: 'Afiche para las estaciones de bus', fecha: 'Marzo de 2026' },
  }, [
    { t: 'casa', f: ['Una casa de Monteclaro', 'Una persona usa, en promedio, 140 litros al día.', 'Con 50 se puede vivir bien.'], cuartos: [['Baño', 98], ['Ropas', 21], ['Cocina', 14], ['Otros', 7]],
      alt: 'Dibujo de una casa partida por la mitad, con una gota en cada cuarto: la del baño es mucho más grande que las demás.' },
    { t: 'tabla', n: 5, f: ['Litros por persona al día', 'Ducha: 56', 'Sanitario: 42', 'Lavar ropa: 21', 'Cocina y platos: 14', 'Otros: 7', 'Nota: datos de 300 casas con contador, estratos 1 a 6, medidos durante dos meses.', 'No incluye fincas ni industrias.'],
      alt: 'Tabla con los litros que gasta cada uso y, debajo, una nota en letra menor.' },
    { t: 'ducha', f: ['Tu ducha', 'Una ducha de ocho minutos gasta 56 litros.', 'Si la cierras mientras te enjabonas, gasta 28.', 'Lo que ahorras en un mes llena 84 baldes de diez litros.'],
      alt: 'Dibujo de una regadera, un reloj de arena y una cara sonriente; una flecha azul y gruesa baja hasta un balde.' },
    { t: 'alerta', f: ['¿Sabías que una llave que gotea pierde hasta 30 litros al día?', 'Llámanos: la reparación es gratis para los estratos 1 y 2.'],
      alt: 'Recuadro de fondo rojo con una llave que gotea y un calendario con todos los días tachados.' },
    { t: 'etiqueta', lupa: 'descarga', f: ['Sanitario ahorrador', 'Consumo: 4.8 litros por descarga.', 'Los modelos anteriores a 1995 gastan entre 12 y 20.', 'Categoría A, la de mayor ahorro.'],
      alt: 'Etiqueta junto al dibujo de un sanitario, con una lupa sobre la palabra «descarga».' },
    { t: 'pie', f: ['Acueducto de Monteclaro', 'Teléfono: 604 000 14 14', 'El 35 % del agua que sale de nuestra planta se pierde en tuberías viejas antes de llegar a las casas.', 'Plan de cambio de redes: 2026 a 2034.'],
      alt: 'Pie del afiche: el logotipo y el teléfono; lo demás va en letra pequeña y gris, sin recuadro.' },
    { t: 'qr', f: ['Mide tu consumo y compárate con tu cuadra.', 'Escribe tu dirección, cuántas personas son y las lecturas de dos meses seguidos.', 'Verás dos barras: la tuya y el promedio de tus vecinos.', 'Nadie ve el nombre de nadie.'],
      alt: 'Un código QR junto a un celular que muestra dos barras: la tuya y la de tu cuadra.' },
  ]);

  // ------------------------------------------------------------------------------------------------------------ 1 · infografía
  const INFO = { forma: 'infografia', titulo: '¿Cuánta azúcar te tomas?', ficha: { bajada: 'Azúcar añadida en las bebidas que más se venden en la cafetería del colegio', fuente: 'Etiquetas de 12 bebidas revisadas por el grado 11B y encuesta a 300 estudiantes hecha en la cafetería.' },
    partes: [
      { cifra: '25 g', icono: 'alerta', t: 'es lo máximo de azúcar añadida que se recomienda tomar en un día a tu edad.', barra: 50 },
      { cifra: '35 g', icono: 'gota', t: 'trae una gaseosa de 400 ml: más que el máximo de todo un día.', barra: 70 },
      { cifra: '27 g', icono: 'rayo', t: 'tiene una lata de bebida energizante de 250 ml.', barra: 54 },
      { cifra: '22 g', icono: 'hoja', t: 'lleva un jugo de caja que dice «natural» en el empaque.', barra: 44 },
      { cifra: '0 g', icono: 'check', t: 'tiene el agua del bebedero, que además es gratis.', barra: 0 },
      { cifra: '1 de cada 3', icono: 'persona', t: 'estudiantes se toma dos o más bebidas azucaradas al día.', barra: 33 },
    ] };
  const ETIQUETA = { forma: 'reportaje', titulo: 'Leer una etiqueta en treinta segundos', ficha: { antetitulo: 'Consumo', bajada: 'Tres miradas bastan para saber qué trae un paquete.', autor: 'Redacción juvenil', lugar: 'Bucaramanga' },
    partes: [
      { t: 'En la tienda casi nadie lee las etiquetas: la letra es pequeña y la fila avanza. Pero no hace falta leerlo todo. Laura Méndez, nutricionista, enseña a mirar solo tres cosas y en orden.', sub: 'Tres miradas' },
      'Primero, la porción. Los números de la tabla casi nunca son del paquete entero, sino de una parte. Si el paquete trae tres porciones y te lo comes todo, hay que multiplicar por tres.',
      'Segundo, los sellos negros del frente. Avisan que el producto tiene mucha azúcar, mucha sal o mucha grasa. Un solo sello ya dice que conviene comerlo de vez en cuando.',
      { t: 'Tercero, la lista de ingredientes. Va de mayor a menor cantidad: si el azúcar aparece entre los primeros, es de lo que más tiene. «Con práctica, todo esto toma treinta segundos», dice Méndez.', sub: 'Con práctica' },
    ] };
  const l1 = leccion('icf-lc-discontinuo-1', 'Infografías, tablas y etiquetas', guion(
    ['No se lee en fila', 'Primero el título y la imagen grande; después las partes.'],
    ['Cada parte hace algo', 'La cifra da el dato, la barra compara, el recuadro avisa.'],
    ['Tamaño y color', 'Lo grande y lo rojo quieren atención; la letra pequeña también dice cosas.'],
    ['Nota al pie', 'Dice de dónde salen los datos y qué dejan por fuera.']), [
    x('lc-ritmo', 'Lee a tu ritmo el reportaje y después responde sin volver a mirarlo.', { doc: ETIQUETA, q: '¿Qué enseña el reportaje?',
      opciones: ['A mirar en orden la porción, los sellos y los ingredientes para saber qué trae un producto.', 'Que todos los productos con sellos negros están prohibidos.', 'Que la nutricionista Laura Méndez trabaja en una tienda.'], answer: 0,
      porque: { 1: 'Los sellos avisan, pero el texto dice que conviene comer esos productos de vez en cuando, no que estén prohibidos.', 2: 'Es un detalle que el texto ni siquiera dice: solo la presenta como nutricionista.' } },
      'Todo el reportaje explica tres miradas en orden: la porción, los sellos y la lista de ingredientes.',
      'Recuerda qué se repetía en cada párrafo: «primero», «segundo», «tercero». ¿De qué trataban?'),
    x('lc-lupa', 'Una palabra de la infografía: deduce lo que significa con lo que dice el resto de la frase.', { frase: 'La fruta ya trae su azúcar; la azúcar añadida es la que el fabricante le pone de más.', palabra: 'añadida',
      opciones: ['que se le agrega aparte', 'que viene en la fruta', 'que no engorda'], answer: 0,
      porque: { 1: 'La frase separa justamente el azúcar de la fruta de esta otra.', 2: 'Nada en la frase habla de engordar.' } },
      'Después del punto y coma la frase explica la palabra: es la que el fabricante pone de más, aparte de la que trae la fruta.',
      'Lee lo que viene después del punto y coma: dice quién la pone y si ya estaba en la fruta.'),
    x('voz-de-la-fuente', 'Ata cada recurso a lo que logra.', { ayuda: 'Tira un hilo desde cada efecto hasta su recurso.', doc: AGUA, portadas: [['Gotas de distinto tamaño', 'recurso'], ['Fondo rojo', 'recurso'], ['Letra pequeña sin dibujo', 'recurso'], ['Lupa sobre una palabra', 'recurso']],
      ...T(['comparar de un vistazo', 0, '¿Qué cambia de un cuarto a otro?'], ['que parezca urgente', 1, '¿Qué color suele avisar?'], ['que pase casi sin verse', 2, '¿Qué llama menos la atención?'], ['que te fijes en el detalle', 3, '¿Qué señala algo exacto?']), bien: 'La forma también dice.' },
      'El tamaño compara, el rojo urge, la letra pequeña esconde y la lupa señala.', 'Piensa qué mirarías primero y qué último.'),
    x('lc-evidencia', 'Toca las partes de la infografía que permiten afirmar esto.', { doc: INFO, afirmacion: 'Una sola gaseosa pasa el límite de azúcar de todo un día.',
      prueban: ['es lo máximo de azúcar', 'trae una gaseosa'] },
      'Hay que juntar dos cifras: el máximo recomendado para un día (25 g) y lo que trae una gaseosa (35 g).',
      'Para decir que algo pasa un límite, necesitas dos datos: el límite y la cantidad. Busca los dos.'),
    x('lc-titular', 'Arma el titular de la infografía: de qué habla y qué dice. Sobran fichas.', { doc: INFO, rotulo: 'Arma el titular', casillas: ['De qué habla', 'Qué dice de ello'],
      answer: ['Las bebidas azucaradas', 'pueden pasar en una sola porción el azúcar de todo un día'], extra: ['El agua del bebedero', 'son más caras que el agua'], detalles: ['El agua del bebedero'] },
      'Casi todas las cifras comparan bebidas con el máximo diario: ese es el mensaje. El agua es la salida que propone, no el tema.',
      'Mira de qué tratan casi todas las barras y con qué cifra se comparan.'),
    x('lc-esquema', 'Cada parte de la infografía cumple un oficio. Ponle a cada una el suyo. Sobra una ficha.', { doc: INFO,
      casillas: [{ parte: 0, rotulo: 'Primera cifra' }, { parte: 1, rotulo: 'Segunda cifra' }, { parte: 4, rotulo: 'Quinta cifra' }, { parte: 5, rotulo: 'Última cifra' }],
      answer: ['da la medida para comparar', 'muestra un caso que pasa el límite', 'propone una opción sin azúcar', 'cuenta cuántos estudiantes lo viven'], extra: ['vende una marca'] },
      'El máximo sirve de regla, la gaseosa la rompe, el agua es la alternativa y la encuesta muestra que el problema es del colegio.',
      'Pregunta para qué está cada cifra: ¿sirve de regla, de ejemplo, de salida o de prueba de que pasa cerca?'),
    x('lc-balanza', 'Conclusión: muchos estudiantes toman demasiada azúcar. ¿Cada dato la fortalece, la debilita o no la afecta?', { doc: INFO, tesis: 'Muchos estudiantes del colegio toman demasiada azúcar en bebidas.',
      datos: [{ t: 'Con dos bebidas cualesquiera de la lista, menos el agua, ya se pasa del máximo diario.', efecto: 'fortalece' }, { t: 'La encuesta se hizo solo a quienes estaban comprando en la cafetería.', efecto: 'debilita' },
        { t: 'Las etiquetas revisadas venían en colores llamativos.', efecto: 'neutro' }, { t: '1 de cada 3 estudiantes se toma dos o más bebidas azucaradas al día.', efecto: 'fortalece' }] },
      'Las cifras de azúcar y la encuesta apoyan la conclusión; preguntar solo en la cafetería deja fuera a quienes no compran ahí y la debilita; el color no importa.',
      'Mira también la nota de la fuente: dónde se hizo la encuesta puede cambiar cuánto vale el dato.'),
  ]);
  Object.assign(l1, { forma: 'infografia' });

  // ----------------------------------------------------------------------------------------------------------------- 2 · cómic
  const COMIC = dibujado({
    id: 'icf-robot', title: 'Cómic: El robot que quería ayudar',
    ficha: { autor: 'Guion y dibujo: Samuel Ospina', fuente: 'Revista «Viñeta Sur»', fecha: 'Abril de 2026' },
  }, [
    { t: 'vineta', esc: 'regalo', g: ['liso:der'], f: ['¡Feliz día, abuela! Le traje un robot para que no trabaje más.'],
      alt: 'Una abuela amasa arepas en su cocina y no mira a su nieto, que está en la puerta con una caja enorme con un moño. El reloj marca las seis.' },
    { t: 'vineta', esc: 'robot', g: ['cuadrado:izq', 'ono:der'], f: ['BUENOS DÍAS, ROSA. DETECTO UNA TAREA REPETITIVA.', '¡ejem!'],
      alt: 'El robot en primer plano, de ojos redondos y sonrisa pintada, habla en un globo de bordes cuadrados; detrás, pequeña, la abuela levanta el rodillo.' },
    { t: 'vineta', esc: 'amasa', g: ['cartela', 'ono:izq'], f: ['Cuarenta segundos después…', '¡PAM, PAM, PAM!'],
      alt: 'El robot amasa entre líneas de movimiento; una torre de arepas idénticas llega al techo y la abuela, sentada, tiene las manos quietas.' },
    { t: 'vineta', esc: 'ventana', bn: true, g: ['cartela'], f: ['Como todos los días…'],
      alt: 'Viñeta en blanco y negro y sin globos: la abuela mira por la ventana a tres vecinas con canastos en fila; una saluda. Son las seis y un minuto.' },
    { t: 'vineta', esc: 'fila', g: ['cuadrado:izq'], f: ['TRANSACCIÓN COMPLETA. SIGUIENTE.'],
      alt: 'El robot entrega arepas en la puerta sin mirar a las vecinas, que pasan borrosas; una piensa en un corazón partido y dos tazas de café.' },
    { t: 'vineta', esc: 'noche', g: ['liso:izq'], f: ['A ver, mijo, dónde es que se le pone la conversa.'],
      alt: 'De noche, la abuela, con gafas y un destornillador, tiene el robot abierto sobre la mesa; el nieto, en la sombra, se tapa la boca.' },
    { t: 'vineta', esc: 'conversa', g: ['redondo:centro', 'cartela:abajo'], f: ['¿Y cómo sigue la rodilla, doña Nelly?', 'Cuarenta minutos después…'],
      alt: 'Son las seis, otra vez a color: la abuela amasa pocas arepas distintas y el robot, con una taza y un globo redondo, conversa con una vecina.' },
  ]);
  const SARA = { ropa: 'c', pelo: 'largo', pc: 2, piel: 1 };
  const SELFIE = { forma: 'comic', titulo: 'El atardecer', ficha: { serie: 'Los de once', autor: 'Tira de la revista del colegio' },
    partes: [
      { esc: { lugar: 'parque', gente: [{ ...SARA, x: 90, cara: 'feliz', brazos: 'arriba' }, { x: 230, ropa: 'a', pc: 4, cara: 'feliz', brazos: 'senala' }], cosas: [{ t: 'sol', x: 160, y: 40 }, { t: 'celular', x: 70, y: 40 }] },
        globos: [{ t: 'Mirador del barrio, seis de la tarde.', tipo: 'cartucho' }, { t: '¡Mira ese atardecer!', quien: 1 }, { t: 'Espera, primero la foto.', quien: 0 }] },
      { esc: { lugar: 'parque', gente: [{ ...SARA, x: 90, cara: 'cerrados', brazos: 'arriba' }, { x: 230, ropa: 'a', pc: 4, cara: 'serio', brazos: 'cruza' }], cosas: [{ t: 'sol', x: 160, y: 70 }] },
        globos: [{ t: 'Llevas veinte fotos…', quien: 1, tipo: 'susurra' }, { t: 'Una más, que salí con los ojos cerrados.', quien: 0 }] },
      { esc: { lugar: 'parque', noche: true, gente: [{ ...SARA, x: 90, cara: 'sorpresa' }, { x: 230, ropa: 'a', pc: 4, cara: 'serio' }], cosas: [{ t: 'luna', x: 160, y: 30 }] },
        globos: [{ t: 'Diez minutos después.', tipo: 'cartucho' }, { t: '¡Listo! ¿Y el sol?', quien: 0 }, { t: 'Se fue mientras tanto.', quien: 1 }] },
      { esc: { lugar: 'casa', noche: true, gente: [{ ...SARA, x: 90, cara: 'feliz', sentado: true }, { x: 240, ropa: 't', pelo: 'corto', pc: 1, piel: 1, cara: 'feliz', brazos: 'pecho' }], cosas: [{ t: 'celular', x: 120, y: 80 }, { t: 'lampara', x: 170, y: 20 }] },
        globos: [{ t: 'Esa noche.', tipo: 'cartucho' }, { t: '¡Trescientos me gusta!', quien: 0 }, { t: '¿Y a ti te gustó el atardecer?', quien: 1 }, { t: 'Ahora que lo pienso… no lo vi.', quien: 0, tipo: 'piensa' }] },
    ] };
  const CARIC = { forma: 'comic', titulo: 'Conectados', ficha: { serie: 'Caricatura de la semana' },
    partes: [
      { esc: { lugar: 'casa', gente: [{ x: 50, ropa: 't', pelo: 'canas', cara: 'abajo', sentado: true }, { x: 120, ropa: 'p', pelo: 'largo', cara: 'abajo', sentado: true }, { x: 200, ropa: 'c', cara: 'abajo', sentado: true }, { x: 270, ropa: 'a', pelo: 'largo', cara: 'abajo', sentado: true }], cosas: [{ t: 'mesa', x: 40, w: 250 }, { t: 'celular', x: 70, y: 84 }, { t: 'celular', x: 140, y: 84 }, { t: 'celular', x: 220, y: 84 }, { t: 'celular', x: 290, y: 84 }] },
        globos: [{ t: 'En la cena, la familia está más conectada que nunca.', tipo: 'cartucho' }] },
    ] };
  const HISTORIETA = { forma: 'divulgacion', titulo: 'Cómo se lee una historieta', ficha: { seccion: 'Leer mejor', autor: 'Por el taller de lectura', glosario: { viñeta: 'Cada cuadro de una historieta.', cartucho: 'Recuadro donde habla el narrador, no un personaje.' } },
    partes: [
      'Una historieta parece fácil de leer, pero cuenta mucho más de lo que dicen sus palabras. Cada viñeta es un momento, y el espacio en blanco entre dos viñetas es tiempo que pasa sin que nadie lo dibuje: el lector lo imagina.',
      'Los globos también hablan por su forma. Un globo con borde de nube es un pensamiento que nadie más oye; uno con puntas, un grito; uno de línea punteada, un susurro. El cartucho, en cambio, es la voz del narrador, que suele decir dónde y cuándo pasa algo.',
      'Por último, mira los gestos y los objetos. Una cara que cambia de una viñeta a otra, una luz que se apaga o un celular en la mano pueden ser la clave del chiste o de la crítica. Leer una historieta es juntar palabras y dibujos.',
    ] };
  const l2 = leccion('icf-lc-discontinuo-2', 'Cómics y caricaturas', guion(
    ['Viñetas y cartelas', 'La viñeta es el cuadro; la cartela, la voz que narra.'],
    ['Globos', 'El borde dice cómo suena: cuadrado, de máquina; nube, pensamiento.'],
    ['Plano y color', 'Un primer plano acerca; un cambio de color cambia el ánimo.'],
    ['Entre viñetas', 'Lo que no se dibuja lo completa el lector.']), [
    x('lc-ritmo', 'Lee a tu ritmo el artículo y después responde sin volver a mirarlo.', { doc: HISTORIETA, q: '¿Qué idea explica el artículo?',
      opciones: ['Que en una historieta el dibujo, los globos y el espacio entre viñetas también cuentan la historia.', 'Que las historietas son más fáciles de leer que los libros.', 'Que el cartucho es el globo donde grita un personaje.'], answer: 0,
      porque: { 1: 'El artículo dice justo lo contrario: parece fácil, pero cuenta más de lo que dicen las palabras.', 2: 'El cartucho es la voz del narrador; el grito va en un globo con puntas.' } },
      'El artículo explica tres cosas que cuentan sin palabras: el espacio entre viñetas, la forma de los globos y los gestos u objetos.',
      'Piensa qué tenían en común los tres párrafos: todos hablaban de algo de la historieta que no son sus palabras.'),
    x('lc-lupa', 'La caricatura juega con una palabra. Elige lo que significa ahí.', { doc: CARIC, frase: 'En la cena, la familia está más conectada que nunca.', palabra: 'conectada',
      opciones: ['pegada a internet, no a los demás', 'unida y conversando', 'enchufada a la corriente'], answer: 0,
      porque: { 1: 'El dibujo muestra a cada uno mirando su celular, sin hablarse.', 2: 'Es un sentido literal que no explica el chiste del dibujo.' } },
      'El dibujo contradice la frase: todos miran su celular. «Conectada» habla de internet, y la caricatura critica que no se hablen: es ironía.',
      'Compara la frase del cartucho con lo que hace cada persona en el dibujo: ¿se miran entre ellos?'),
    x('lc-vineta', 'Completa el globo vacío de la última viñeta con lo que piensa Sara.', { modo: 'globo', doc: SELFIE, vineta: 3, globo: 3,
      opciones: ['Ahora que lo pienso… no lo vi.', 'Fue el atardecer más lindo de mi vida.', 'Mañana borro todas las fotos.'], answer: 0,
      porque: { 1: 'Sara estuvo tomando fotos y cuando terminó el sol ya se había ido.', 2: 'Nada en la tira muestra que quiera borrar las fotos; acaba de recibir trescientos me gusta.' } },
      'En la viñeta 3 el sol ya se fue mientras ella tomaba fotos: cuando le preguntan si le gustó, cae en cuenta de que no lo vio.',
      'Vuelve a la viñeta 3: ¿qué pasó con el sol mientras Sara tomaba fotos? Eso es lo que recuerda al final.'),
    x('pasos-del-proceso', 'Ordena la historia. La primera parte está en su puesto.', { doc: COMIC, que: 'la historia', de: 'La abuela y el robot', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['El nieto trae el regalo.', 'El robot amasa solo.', 'La abuela queda sin oficio.', 'Ella lo abre de noche.', 'El robot aprende a conversar.'], mira: ['', 'Ocurre apenas se enciende.', 'La muestra la viñeta sin globos.', 'Ocurre con un destornillador.', 'Es el final del cómic.'], bien: 'Regalo, velocidad, vacío, arreglo y conversa.' },
      'Llega el robot, amasa, la abuela queda sin nada que hacer, lo abre y lo cambia.', 'Sigue el reloj y la luz que hay en cada viñeta.'),
    x('lc-evidencia', 'Toca los globos de la tira que prueban esta afirmación.', { doc: SELFIE, afirmacion: 'Sara no alcanzó a ver el atardecer.',
      prueban: ['¿Y el sol?', 'Se fue mientras tanto', 'no lo vi'] },
      'Ella pregunta por el sol, Juan responde que se fue mientras tanto y al final ella misma lo reconoce: tres globos que juntos lo prueban.',
      'Busca el momento en que Sara deja la cámara y lo que se dice justo después; mira también qué piensa al final.'),
    x('lc-balanza', 'Lectura de la tira: para Sara, la foto importó más que el atardecer. ¿Cada dato la fortalece, la debilita o no la afecta?', { doc: SELFIE, tesis: 'Para Sara, la foto importó más que el atardecer.',
      datos: [{ t: 'Sara tomó más de veinte fotos mientras el sol se ocultaba.', efecto: 'fortalece' }, { t: 'Sara le explica a Juan que las fotos son para su abuela, que no puede salir de casa.', efecto: 'debilita' },
        { t: 'El mirador queda en el barrio de Sara.', efecto: 'neutro' }] },
      'Las veinte fotos apoyan la lectura; si fueran para la abuela, la foto tendría otro sentido y la lectura se debilitaría; dónde queda el mirador no cambia nada.',
      'Supón que cada dato es cierto: ¿haría pensar que a Sara le importaba más la foto o tendría otra razón para tomarla?'),
    x('lc-detective', 'Marca las pistas del final y elige qué critica la tira.', { doc: SELFIE, pistas: ['¡Trescientos me gusta!', 'no lo vi'],
      conclusiones: ['Dejar de vivir un momento por estar pendiente de fotografiarlo.', 'Que los atardeceres del barrio sean tan cortos.', 'Que Juan no le ayude a Sara a tomar las fotos.'], answer: 0,
      porque: { 1: 'La tira no se queja del atardecer: el problema es lo que hizo Sara mientras pasaba.', 2: 'Juan no tiene por qué ayudar; él es quien le pide mirar el atardecer.' } },
      'El contraste del final es la clave: muchos me gusta por una foto de algo que ella misma no vio. La tira critica perderse el momento por la pantalla.',
      'Junta lo que celebra Sara con lo que piensa después: el chiste está en el choque entre esas dos cosas.'),
  ]);
  Object.assign(l2, { forma: 'comic' });

  // ----------------------------------------------------------------------------------------------------------- 3 · página web
  const MIXTO = dibujado({
    id: 'icf-mercado', title: 'Los domingos sin carro',
    ficha: { autor: 'Redacción de «El Pedal»', fuente: 'Página doble de un periódico local', fecha: 'Mayo de 2026' },
  }, [
    { t: 'portada', medio: 'El Pedal', f: ['La calle es de todos, al menos seis horas', 'Desde hace un año, la carrera décima de Villaluz se cierra a los carros los domingos de siete a una.', 'Se puede caminar, montar en bicicleta o sentarse en la mitad.', 'Muchos comerciantes se opusieron: sin carros, decían, no habría clientes.', 'Esta página intenta responder si tenían razón, con datos, voces y un mapa que cada lector puede comparar por su cuenta.'],
      alt: 'Portada del periódico, con el titular y un dibujo de la calle: gente caminando y una bicicleta.' },
    { t: 'barras', v: [60, 45, 66, 78], c: ['bien', 'mal', 'bien', 'bien'], f: ['Ventas de los domingos en 40 locales de la décima (en millones)', 'Antes del cierre: 60', 'Primer mes: 45', 'Sexto mes: 66', 'Un año: 78', 'Datos entregados por los comerciantes. Doce locales no respondieron.'],
      alt: 'Gráfica de barras: la del primer mes es roja y la más corta; las otras tres son verdes.' },
    { t: 'opinion', f: ['«Yo fui la primera en pelear contra esto», cuenta Amparo Nieto, dueña de una panadería.', '«El primer mes casi cierro.', 'Después puse dos mesas afuera.', 'Ahora el domingo es mi mejor día y contraté a dos muchachos del barrio para que me ayuden a atender».', 'A los de repuestos no les fue igual.'],
      alt: 'Recuadro con la foto de Amparo ante su panadería, con dos mesas afuera, y una frase debajo de la foto.' },
    { t: 'carta', v: 'papel', cab: true, firma: true, f: ['Carta de un lector', 'Vendo llantas desde hace veinte años.', 'Mi local no está en la gráfica, porque cerré.', 'Un cliente no compra una llanta en bicicleta.', 'No digo que abran la calle; digo que alguien debió sentarse con los que vendemos para carros, y digo que la página de ustedes no me cuenta.', 'Hernando Pabón'],
      alt: 'Carta de un lector, en una columna aparte y firmada.' },
    { t: 'mapa', f: ['Calle cerrada: la décima', 'Ruido: 58 decibeles, quince menos.', 'Paralelas: por aquí pasan los carros ese día.', 'Ruido: 78 decibeles, seis más que antes.'],
      alt: 'Mapa: en la mitad, la calle cerrada, en verde y con un árbol; a los lados, dos paralelas en rojo: en una se ven carros y en la otra, una nube gris.' },
    { t: 'carta', v: 'redaccion', cab: true, f: ['Conclusión de la redacción', 'El cierre le sirvió a la mayoría de los locales que respondieron, a quienes pasean y a los pulmones de la décima.', 'No les sirvió a todos, y parte del ruido se mudó a las cuadras vecinas.', 'Antes de extenderlo, convendría preguntarles a ellas.', 'Y a Hernando.'],
      alt: 'Recuadro final, firmado por la redacción del periódico.' },
  ]);
  const WEB = { forma: 'web', titulo: '¿Ir en bici al colegio? Lo que dicen los datos', ficha: { url: 'www.rutasegura.co/bici-al-colegio', sitio: 'Ruta Segura', nav: ['Inicio', 'Mapas', 'Guías', 'Comunidad'] },
    partes: [
      { t: 'Hoy, 1 de cada 10 estudiantes de la ciudad va en bicicleta al colegio. La meta de la alcaldía es que sean 3 de cada 10 en 2028.' },
      { tipo: 'destacado', t: 'En las calles con ciclorruta, los choques con ciclistas bajaron a la mitad en los últimos tres años.' },
      { t: 'En el mapa, las calles verdes tienen ciclorruta y las rojas todavía no. La mayoría de los colegios del sur queda en zona roja.' },
      { tipo: 'video', t: 'Video: cómo frenar en una bajada sin perder el control (4 min).' },
      { tipo: 'boton', t: 'Únete a «Rodemos juntos»: salimos en grupo cada lunes a las 6:20 desde el parque principal.' },
      { tipo: 'lateral', t: 'Publicidad: cascos Rayo con 30 % de descuento. ¡Cómpralo hoy!' },
      { tipo: 'comentario', quien: 'Andrés', t: 'Voy en bici hace un año y llego más rápido que en bus. Pero en la calle 8, sin ciclorruta, me da miedo.' },
      { tipo: 'comentario', quien: 'Luisa', t: 'En mi colegio no hay dónde dejar la bicicleta. Si no hay parqueadero, no hay cómo.' },
    ] };
  const MUSEO = { forma: 'periodico', titulo: 'El museo ahora te habla al oído', ficha: { medio: 'El Diario Escolar', fecha: 'Lunes 9 de marzo', ciudad: 'Manizales', seccion: 'Cultura', bajada: 'Una guía en el celular reemplaza los folletos de papel.' },
    partes: [
      'Desde este mes, quien visite el Museo de la Ciudad puede escanear un código junto a cada sala y escuchar en su celular una guía de tres minutos. La guía tiene versiones para niños y para adultos, y se puede oír en español o en inglés.',
      'El museo decidió dejar de imprimir folletos porque en un año se botaban unos cuarenta mil. Con la guía, además, cada sala tiene fotos y videos que no cabían en el papel.',
      'No todos están contentos. Algunos visitantes mayores dicen que no saben usar los códigos. Para ellos, el museo dejó en la entrada diez reproductores sencillos que se prestan gratis, con la misma grabación. La directora espera saber en junio, con una encuesta en la salida, si la guía ayuda a entender mejor las salas.',
    ] };
  const l3 = leccion('icf-lc-discontinuo-3', 'Textos que mezclan formatos', guion(
    ['Varias piezas, un tema', 'Titular, gráfica, foto, carta y mapa hablan de lo mismo.'],
    ['Se completan o se contradicen', 'Una carta puede mostrar lo que una gráfica deja fuera.'],
    ['¿Quién no respondió?', 'Mira quién falta en los datos.'],
    ['La conclusión', 'Debe tener en cuenta todas las piezas.']), [
    x('lc-ritmo', 'Lee a tu ritmo la noticia y después responde sin volver a mirarla.', { doc: MUSEO, q: '¿Qué informa principalmente la noticia?',
      opciones: ['Que el museo cambió los folletos por una guía en el celular y cómo atiende a quien no puede usarla.', 'Que el museo cerró sus salas a los visitantes mayores.', 'Que los folletos de papel eran mejores que la guía.'], answer: 0,
      porque: { 1: 'A los mayores el museo les presta reproductores: no los deja por fuera.', 2: 'La noticia cuenta quejas, pero no dice que los folletos fueran mejores.' } },
      'La noticia cuenta el cambio, explica por qué se hizo y qué se hizo con quienes no saben usar los códigos.',
      'Piensa en el cambio que se cuenta al comienzo y en lo que se hizo con quienes se quejaban.'),
    x('mapa-margen', 'Lleva al margen qué hace cada pieza. Sobra una nota.', { doc: MIXTO,
      ...F(['plantea la pregunta', 0, 'Busca lo que la página intenta responder.'], ['da las ventas en números', 1, 'Busca las barras.'], ['trae una voz que cambió de idea', 2, 'Busca a quien peleaba antes.'], ['trae una voz que falta en los datos', 3, 'Busca a quien cerró.'], ['ubica el efecto en la ciudad', 4, 'Busca las líneas de colores.'], ['junta todo con sus límites', 5, 'Busca la opinión de la redacción.'], ['vende bicicletas', null, 'Ninguna pieza vende.']),
      luz: [[1, 'intenta responder'], [2, 'Ventas de los domingos'], [3, 'la primera en pelear'], [4, 'no está en la gráfica'], [5, '#verde'], [6, 'No les sirvió a todos']], bien: 'Pregunta, números, voces, lugar y conclusión.' },
      'El titular pregunta, la gráfica cuantifica, dos voces opinan, el mapa ubica y la redacción concluye.', 'Mira qué aporta cada pieza que las otras no tienen.'),
    x('lc-voces', 'En la página hablan varios. Arrastra cada frase a quien la dice.', { doc: WEB,
      voces: [{ nombre: 'Ruta Segura', rol: 'Sitio que publica' }, { nombre: 'Cascos Rayo', rol: 'Anunciante' }, { nombre: 'Andrés', rol: 'Comentarista' }, { nombre: 'Luisa', rol: 'Comentarista' }],
      citas: [{ t: 'Únete a «Rodemos juntos»: salimos en grupo cada lunes a las 6:20 desde el parque principal.', de: 0 }, { t: '¡Cómpralo hoy!', de: 1 }, { t: 'Voy en bici hace un año y llego más rápido que en bus.', de: 2 }, { t: 'En mi colegio no hay dónde dejar la bicicleta.', de: 3 }] },
      'La invitación es del sitio, el «cómpralo» es del anuncio del lado y las experiencias son de los comentaristas: en una página web no todo lo dice el mismo.',
      'Fíjate en dónde está cada frase: en el cuerpo de la página, en un recuadro de publicidad o debajo, con el nombre de quien comenta.'),
    x('lc-esquema', 'Cada parte de la página cumple un oficio. Ponle a cada una el suyo. Sobra una ficha.', { doc: WEB,
      casillas: [{ parte: 1, rotulo: 'El destacado' }, { parte: 4, rotulo: 'El botón' }, { parte: 5, rotulo: 'El recuadro del lado' }, { parte: 6, rotulo: 'El primer comentario' }],
      answer: ['da un dato que apoya', 'invita a actuar', 'vende algo', 'cuenta una experiencia'], extra: ['explica una palabra difícil'] },
      'El destacado da un dato a favor, el botón invita a salir en grupo, el lateral vende cascos y el comentario cuenta la vida de un ciclista.',
      'Para cada parte, pregúntate qué espera de ti: ¿que creas un dato, que hagas algo, que compres o que escuches a alguien?'),
    x('lc-evidencia', 'Toca las partes de la página que buscan que hagas algo, no solo que te informes.', { doc: WEB, unidad: 'parte', afirmacion: 'La página tiene partes que buscan que el lector haga algo.', prueban: [4, 5] },
      'El botón te invita a unirte al grupo y la publicidad te pide comprar hoy; las demás partes informan o cuentan.',
      'Busca los verbos que le hablan al lector y le piden algo: unirse, comprar.'),
    x('lc-balanza', 'Afirmación: ir en bici al colegio es seguro en esta ciudad. ¿Cada parte la fortalece, la debilita o no la afecta?', { doc: WEB, tesis: 'Ir en bicicleta al colegio es seguro en esta ciudad.',
      datos: [{ t: 'En las calles con ciclorruta, los choques bajaron a la mitad.', efecto: 'fortalece' }, { t: 'La mayoría de los colegios del sur queda en calles sin ciclorruta.', efecto: 'debilita' },
        { t: 'Andrés tiene miedo en la calle 8, que no tiene ciclorruta.', efecto: 'debilita' }, { t: 'El video sobre cómo frenar dura cuatro minutos.', efecto: 'neutro' }] },
      'El dato de los choques solo vale donde hay ciclorruta; los colegios del sur y la calle 8 no la tienen, así que la afirmación general se debilita.',
      'Fíjate en a qué calles se refiere cada dato: el destacado no habla de toda la ciudad.'),
    x('lc-detective', 'Junta las piezas de la página: marca las pistas y elige la conclusión que sostienen.', { doc: WEB, pistas: ['La mayoría de los colegios del sur queda en zona roja', 'me da miedo', 'Si no hay parqueadero'],
      conclusiones: ['Para llegar a la meta faltan ciclorrutas y parqueaderos, no solo ganas de pedalear.', 'La meta de 2028 ya se cumplió en toda la ciudad.', 'Los estudiantes no quieren montar en bicicleta.'], answer: 0,
      porque: { 1: 'Hoy va 1 de cada 10 y la meta es 3 de cada 10: falta mucho.', 2: 'Andrés y Luisa quieren ir en bici; lo que les falta son condiciones.' } },
      'El mapa, el miedo de Andrés y el reclamo de Luisa apuntan a lo mismo: faltan calles seguras y lugares para dejar la bici.',
      'Marca lo que dicen el mapa y los dos comentarios: ¿qué tienen en común sus quejas?'),
  ]);
  Object.assign(l3, { forma: 'web' });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const BIBLIO = dibujado({ id: 'icf-cartel', title: 'Campaña «Devuélvelo»' }, [
    { t: 'cartel', f: ['¿Ya puedo volver a casa?', '1 240 libros están perdidos.', 'Uno puede estar debajo de tu cama.', 'Devuélvelo en mayo: sin multa y sin preguntas.'],
      alt: 'Cartel en la puerta de la biblioteca: un libro con piernas y una maleta, parado bajo la lluvia, y letras amarillas.' },
    { t: 'tabla', n: 5, f: ['Libros sin devolver por tipo', 'Novelas: 520', 'Cómics: 310', 'Cocina: 180', 'Escolares: 160', 'Poesía: 70', 'Total de la colección: 31 000.', 'La biblioteca tiene 9 000 novelas y 1 000 cómics.'],
      alt: 'Tabla pegada al lado del cartel, con una nota al pie.' },
    { t: 'carta', v: 'corcho', cab: true, mancha: true, f: ['Carta de una usuaria', 'Me da pena entrar.', 'Saqué un libro de cocina hace muchos años, cuando mi mamá estaba enferma, y aprendí sus recetas.', 'Después ella murió y no fui capaz de soltarlo.', 'Está manchado de salsa.', '¿Todavía lo reciben?'],
      alt: 'Carta sin firma, clavada en el tablero de corcho, con una mancha de salsa.' },
    { t: 'carta', v: 'azul', cab: true, firma: true, f: ['Respuesta de la bibliotecaria', 'Claro que sí.', 'Y si quiere, cópienos una receta en la última página antes de entregarlo.', 'Un libro manchado es un libro que sirvió.', 'Si prefiere quedárselo, tráiganos otro a cambio: también vale.', 'Aquí nadie le va a preguntar por qué se demoró.', 'La bibliotecaria'],
      alt: 'Respuesta escrita en un papel azul y pegada debajo de la carta.' },
    { t: 'linea', v: [30, 45, 210, 380], f: ['Libros devueltos en mayo, por semana', 'Semana 1: 30', 'Semana 2: 45', 'Semana 3: 210', 'Semana 4: 380', 'Aquí se pegó la carta', 'Total: 665.', 'Gracias.'],
      alt: 'Gráfica de línea puesta en junio sobre el cartel: sube poco al comienzo y mucho al final; una flecha señala el comienzo de la tercera semana.' },
    { t: 'notita', f: ['Devolví seis.', 'Uno no era de aquí, pero llovía y me dio pesar dejarlo afuera.', '¿Y el que está debajo de mi cama?', 'Tráelo.'],
      alt: 'Papel escrito a mano, con el mismo libro con piernas, ya sin maleta, junto a una ventana; en letra de niño, una pregunta; la respuesta es una flecha hacia la puerta, que luego tuvo un corazón.' },
  ]);
  const Q = preg(BIBLIO, 'lectura');
  // Otras tres formas sobre la misma campaña de la biblioteca: los juegos lc- de la evaluación.
  const DEVINFO = { forma: 'infografia', titulo: 'Mayo, el mes de la devolución', ficha: { bajada: 'Lo que dejó la campaña «Devuélvelo»', fuente: 'Registro de préstamos de la biblioteca, mayo.' },
    partes: [
      { cifra: '1 240', icono: 'libro', t: 'libros estaban perdidos al empezar mayo.', barra: 100 },
      { cifra: '665', icono: 'check', t: 'volvieron durante el mes, sin multa.', barra: 54 },
      { cifra: '380', icono: 'calendario', t: 'llegaron solo en la última semana.', barra: 31 },
      { cifra: '31 %', icono: 'grafica', t: 'de los cómics prestados no había vuelto.', barra: 31 },
    ] };
  const NINO = { ropa: 'c', pc: 2, piel: 2 };
  const BIBLIOTECARIA = { ropa: 'p', pelo: 'largo', gafas: true, pc: 1 };
  const DEVCOMIC = { forma: 'comic', titulo: 'El libro de la maleta', ficha: { serie: 'Historias de biblioteca' },
    partes: [
      { esc: { lugar: 'calle', gente: [{ ...NINO, x: 120, cara: 'triste', brazos: 'pecho' }], cosas: [{ t: 'libro', x: 150, y: 80 }, { t: 'puerta', x: 230, w: 60 }] },
        globos: [{ t: '¿Y si me regañan?', quien: 0, tipo: 'piensa' }] },
      { esc: { lugar: 'biblioteca', gente: [{ ...NINO, x: 90, cara: 'serio' }, { ...BIBLIOTECARIA, x: 230, cara: 'feliz' }], cosas: [{ t: 'estante', x: 150, w: 40 }] },
        globos: [{ t: '¿No me van a regañar? Lo tengo desde hace dos años.', quien: 0 }] },
      { esc: { lugar: 'biblioteca', gente: [{ ...NINO, x: 90, cara: 'feliz', brazos: 'arriba' }, { ...BIBLIOTECARIA, x: 230, cara: 'feliz', brazos: 'saluda' }] },
        globos: [{ t: 'Aquí nadie pregunta por qué se demoró. Bienvenido de vuelta.', quien: 1 }] },
    ] };
  const DEVWEB = { forma: 'web', titulo: '«Devuélvelo»: la campaña que trajo 665 libros', ficha: { url: 'www.bibliotecamunicipal.co/devuelvelo', sitio: 'Biblioteca Municipal', nav: ['Inicio', 'Catálogo', 'Noticias'] },
    partes: [
      { t: 'En mayo, la biblioteca recibió 665 libros que llevaban meses o años perdidos.' },
      { tipo: 'destacado', t: 'La mayoría de las devoluciones llegó después de que se pegó en la puerta la carta de una usuaria.' },
      { tipo: 'boton', t: 'Renueva tus préstamos en línea.' },
      { tipo: 'lateral', t: 'Publicidad: forros plásticos para libros, tres por 10 000 pesos.' },
      { tipo: 'comentario', quien: 'Rosa', t: 'Devolví el libro de mi papá. Me alegró que no preguntaran nada.' },
      { tipo: 'comentario', quien: 'Felipe', t: 'Yo creo que la gente devolvió los libros porque se acababa el plazo, no por la carta.' },
    ] };
  return mundo('icf-lc-discontinuo', 'Textos Discontinuos', 'lectura', [l1, l2, l3], [
    ['icf-lc-discontinuo-1', 'En una tabla, mira también la nota al pie.', Q('Según la tabla y su nota, el tipo con mayor **proporción** de libros sin devolver, entre novelas y cómics, es:', ['Las novelas, porque son 520', 'Los cómics: 310 de 1 000', 'Son iguales', 'No se puede saber'], 1, '520 de 9 000 es menos del 6 %; 310 de 1 000 es 31 %.', 'Compara cada número con el total de su tipo.')],
    ['icf-lc-discontinuo-1', 'Para afirmar una proporción hacen falta la parte y el total.',
      x('lc-evidencia', 'Toca las partes de la infografía que permiten afirmar esto.', { doc: DEVINFO, afirmacion: 'Más de la mitad de los libros perdidos volvió en mayo.', prueban: ['libros estaban perdidos', 'volvieron durante el mes'] },
        'Se necesitan el total perdido (1 240) y los que volvieron (665): 665 es más de la mitad de 1 240.',
        'Una «mitad» compara dos números: busca el total y la parte que volvió.')],
    ['icf-lc-discontinuo-1', 'Cada cifra de una infografía cumple un oficio.',
      x('lc-esquema', 'Ponle a cada cifra el oficio que cumple. Sobra una ficha.', { doc: DEVINFO,
        casillas: [{ parte: 0, rotulo: 'Primera cifra' }, { parte: 1, rotulo: 'Segunda cifra' }, { parte: 2, rotulo: 'Tercera cifra' }],
        answer: ['plantea el tamaño del problema', 'muestra el resultado de la campaña', 'señala cuándo llegó buena parte'], extra: ['cuenta una historia personal'] },
        'Los perdidos dan el tamaño del problema, los devueltos el resultado y la última semana dice cuándo llegaron muchos.',
        'Pregunta qué responde cada cifra: ¿cuánto faltaba, cuánto volvió o cuándo volvió?')],
    ['icf-lc-discontinuo-2', 'Compara el dibujo del comienzo con el del final.', Q('Que al final el libro aparezca sin maleta y junto a una ventana sugiere que:', ['Se perdió otra vez', 'Está de viaje', 'Fue vendido', 'Ya volvió a casa'], 3, 'Sin maleta y bajo techo: llegó.', 'Recuerda qué preguntaba en el primer cartel.')],
    ['icf-lc-discontinuo-2', 'En una historieta, el orden lo dan los gestos y lo que se dice.',
      x('lc-vineta', 'Las viñetas se revolvieron. Ordénalas.', { modo: 'orden', doc: DEVCOMIC },
        'Primero el niño duda en la puerta, luego pregunta si lo regañarán y al final la bibliotecaria lo recibe.',
        'Sigue el ánimo del niño: de la preocupación a la alegría.')],
    ['icf-lc-discontinuo-2', 'El lector completa lo que la historieta no dice.',
      x('lc-detective', 'Marca las pistas y elige lo que la historieta deja ver.', { doc: DEVCOMIC, pistas: ['¿Y si me regañan?', 'Aquí nadie pregunta por qué se demoró'],
        conclusiones: ['El miedo a un regaño hacía que la gente no devolviera los libros.', 'El niño se robó el libro a propósito.', 'La biblioteca cobra multas muy altas.'], answer: 0,
        porque: { 1: 'Nada muestra que lo haya querido robar: lo tiene desde hace dos años y lo devuelve.', 2: 'La historieta no habla de multas.' } },
        'El niño teme el regaño y la bibliotecaria le quita ese miedo: lo que frenaba la devolución era la vergüenza.',
        'Junta lo que piensa el niño al comienzo con lo que le responde la bibliotecaria al final.')],
    ['icf-lc-discontinuo-3', 'Una pieza puede explicar a otra.', Q('La flecha de la gráfica sugiere que el aumento de devoluciones se debió a:', ['La lluvia', 'La carta y su respuesta', 'El final del año', 'Las multas'], 1, 'La flecha señala el comienzo de la tercera semana, cuando se pegó la carta.', 'Lee lo que dice la flecha y qué pasa después.')],
    ['icf-lc-discontinuo-3', 'En una página web hablan varias voces.',
      x('lc-voces', 'Arrastra cada frase a quien la dice en la página.', { doc: DEVWEB,
        voces: [{ nombre: 'La biblioteca', rol: 'Publica la página' }, { nombre: 'Rosa', rol: 'Usuaria' }, { nombre: 'Felipe', rol: 'Usuario' }],
        citas: [{ t: 'La mayoría de las devoluciones llegó después de que se pegó en la puerta la carta de una usuaria.', de: 0 }, { t: 'Me alegró que no preguntaran nada.', de: 1 }, { t: 'Yo creo que la gente devolvió los libros porque se acababa el plazo, no por la carta.', de: 2 }] },
        'El destacado es de la biblioteca; los comentarios son de Rosa y de Felipe, que además duda de la explicación de la página.',
        'Mira en qué parte está cada frase: el cuerpo de la página o los comentarios con nombre.')],
    ['icf-lc-discontinuo-3', 'Que algo pase después no prueba que sea la causa.',
      x('lc-balanza', 'Explicación de la página: la carta hizo que volvieran más libros. ¿Cada dato la fortalece, la debilita o no la afecta?', { doc: DEVWEB, tesis: 'La carta de la usuaria hizo que se devolvieran más libros.',
        datos: [{ t: 'Las devoluciones subieron justo la semana en que se pegó la carta.', efecto: 'fortalece' }, { t: 'El plazo para devolver sin multa terminaba el último día de mayo.', efecto: 'debilita' }, { t: 'Los forros plásticos están en promoción.', efecto: 'neutro' }] },
        'La coincidencia con la carta apoya la explicación; el fin del plazo es otra causa posible y la debilita; los forros no tienen que ver.',
        'Piensa si cada dato da otra razón para el aumento o si apunta a la carta.')],
  ]);
})());
