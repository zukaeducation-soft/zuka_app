// Preicfes · Inglés · mundo base «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): el vocabulario de todos los días para
// quien no sabe inglés, después de «Primeros Pasos». Comida y compras; cuerpo y salud; ropa y clima; pueblo, viaje y ratos
// libres. Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): doce cortos por lección que repiten sus palabras nuevas, dos
// para el gimnasio y la A–D. Instrucciones, pistas y explicaciones en español; las frases, en inglés muy sencillo y en
// presente. La evaluación usa otro texto.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, opc, preg, guion } = ICF;
  const TR = 'Traduce esta frase', OYE = 'Escucha y arma lo que oíste', CF = 'Completa la frase', CC = 'Completa la conversación';
  const LEE = { aviso: 'Lee el aviso y responde', mensaje: 'Lee el mensaje y responde', nota: 'Lee la nota y responde', texto: 'Lee el texto y responde' };
  const arma = (modo, dice, frase, extra, explain, hint, otras) => x('en-arma', modo === 'escucha' ? OYE : TR, { modo, ...(dice ? { dice } : {}), frase, ...(otras ? { otras } : {}), extra }, explain, hint);
  const parejas = (pares, explain, hint) => x('en-parejas', 'Toca las parejas', { pares }, explain, hint);
  const imagen = (palabra, opciones, answer, explain, hint) => x('en-imagen', `¿Cuál es «${palabra}»?`, { palabra, opciones, answer }, explain, hint);
  const hueco = (q, lines, extra, es, explain, hint) => x('en-hueco', q, { lines, extra, es }, explain, hint);
  const charla = (turnos, opciones, answer, explain, hint, mas = {}) => x('en-dialogo', '¿Qué respondes?', { ...mas, turnos, opciones, answer }, explain, hint);
  const lee = (texto, q, opciones, answer, explain, hint, mas = {}) => x('en-lee', LEE[texto.tipo], { texto, q, opciones, answer, ...mas }, explain, hint);
  const habla = (frase, es, explain, hint) => x('en-habla', 'Dilo en voz alta', { frase, es }, explain, hint);

  // ── 1 · Food and shopping: el sábado de mercado de Andrés y su mamá ────────────────────────────────────────────────────
  const l1 = Object.assign(leccion('icf-en-palabras-1', 'Food and shopping', guion(
    ['La comida', '**Apple** es manzana; **bread**, pan; **milk**, leche; **rice**, arroz, y **eggs**, huevos.'],
    ['Cuántas cosas', '**A** o **an** es una cosa; **some** es unos o un poco de; **a bag of rice** es una bolsa de arroz.'],
    ['En la tienda', '**How much** pregunta el precio; **cheap** es barato y **expensive**, caro.'],
    ['Pedir con cortesía', '**I would like** es «quisiera» y **Can I have…?** es «¿me da…?». Cierra con **please**.']), [
    imagen('bread', ['bread', 'rice', 'cheese', 'egg'], 0,
      '«Bread» es pan; «rice», arroz; «cheese», queso, y «egg», huevo.', 'Se compra en la panadería y se come en el desayuno.'),
    parejas([['apple', 'manzana'], ['milk', 'leche'], ['rice', 'arroz'], ['eggs', 'huevos'], ['juice', 'jugo']],
      'Son las compras de la semana: manzanas, leche, arroz, huevos y jugo.', 'Escucha cada palabra; «juice» suena «yus».'),
    arma('escucha', null, 'We need a bottle of milk and some rice.', ['an', 'bag', 'needs'],
      '«A bottle of milk» es una botella de leche y «some rice», un poco de arroz.', 'Escucha qué recipiente nombra antes de la leche y qué palabra va antes del arroz.'),
    hueco(CF, ['I need [[an]] apple and [[some]] eggs.'], ['a', 'much', 'one'],
      'Necesito una manzana y unos huevos.',
      '«Apple» empieza con sonido de vocal: «an apple». Para varios huevos se usa «some».', 'Mira con qué sonido empieza la primera cosa y cuántas son las segundas.'),
    arma('es-en', 'Ella compra pan y una manzana.', 'She buys bread and an apple.', ['buy', 'a', 'apples'],
      'Con «she» el verbo lleva -s: «buys». «Apple» empieza con sonido de vocal: «an apple».', 'Recuerda qué le pasa al verbo con ella y mira con qué sonido empieza la fruta.'),
    arma('en-es', 'The rice is cheap today.', 'El arroz está barato hoy.', ['caro', 'leche', 'mañana'],
      '«Cheap» es barato; «expensive» sería caro. «Today» es hoy.', 'La palabra clave es la que habla del precio: ¿cuesta poco o mucho?',
      ['Hoy el arroz está barato.']),
    hueco(CC, ['I [[would]] like chicken soup, please.', 'Can I [[have]] an orange juice?'], ['has', 'want', 'will'],
      'Quisiera sopa de pollo, por favor. ¿Me da un jugo de naranja?',
      '«I would like» es quisiera; «Can I have…?» es ¿me da…? y después de «can» el verbo va sin -s.', 'Las dos son formas corteses de pedir: una dice quisiera y otra pregunta si te dan algo.'),
    arma('es-en', 'Quisiera pollo con ensalada, por favor.', 'I would like chicken with salad, please.', ['want', 'and', 'likes'],
      '«I would like» es la forma cortés de pedir. «With» es con: «chicken with salad».', 'Empieza con la forma de «quisiera»; el plato va con la palabra que significa «con».'),
    lee({ tipo: 'nota', titulo: 'Shopping list', t: "Andrés, please buy:\n– a bag of rice\n– a bottle of milk\n– six eggs\n– some bread\nWe don't need apples this week. The money is on the table. Thanks! Mum" },
      '¿Qué NO debe comprar Andrés?', ['Manzanas', 'Huevos', 'Leche', 'Arroz'], 0,
      '«We don\'t need apples this week»: esta semana no necesitan manzanas.', 'Busca la oración que dice lo que no necesitan.',
      { glosas: { need: 'necesitar', money: 'dinero' }, porque: { 1: 'La nota pide seis huevos.', 2: 'La nota pide una botella de leche.', 3: 'La nota pide una bolsa de arroz.' } }),
    charla([['Tú', 'Good morning! How much is the bread?'], ['Vendedora', 'It is three thousand pesos. It is very cheap today!']],
      ['Great! Can I have two, please?', 'Yes, I am.', 'It is on the table.', 'How much is it?'], 0,
      'Ya sabes el precio y es barato: lo natural es pedir con «Can I have…, please?».', 'Te dijeron el precio: busca la respuesta que sigue la compra con cortesía.',
      { lugar: 'En el mercado', porque: { 1: 'Nadie te preguntó nada sobre ti.', 2: 'Esa respuesta dice dónde está algo, y nadie lo preguntó.', 3: 'Ya te dijeron el precio: no hace falta preguntarlo otra vez.' } }),
    arma('escucha', null, 'How much are the eggs?', ['is', 'many', 'egg'],
      '«How much» pregunta el precio; con varias cosas, como los huevos, va «are».', 'Escucha el verbo: los huevos son varios.'),
    habla('Can I have a glass of juice, please?', '¿Me da un vaso de jugo, por favor?',
      '«Can I have…?» pide algo con cortesía y «please» lo cierra.', 'Di la frase despacio y sube un poco la voz al final, como en una pregunta.'),
    // Gimnasio
    charla([['Mesero', 'Good afternoon. What would you like?'], ['Tú', 'I would like chicken with rice, please.'], ['Mesero', 'And to drink? We have orange juice, coffee and milk.']],
      ['A glass of milk, please.', 'Rice with chicken, please.', 'Yes, I am hungry.', 'It is cheap.'], 0,
      'El mesero pregunta qué quieres tomar: «A glass of milk, please» es una bebida.', 'Fíjate en «to drink»: la respuesta tiene que ser algo para tomar.',
      { lugar: 'En un restaurante', porque: { 1: 'Eso ya lo pediste; ahora te preguntan por la bebida.', 2: 'No te preguntan si tienes hambre.', 3: 'No te preguntan por el precio.' } }),
    arma('es-en', '¿Cuánto vale la leche? Es barata.', 'How much is the milk? It is cheap.', ['are', 'many', 'expensive'],
      'Para una sola cosa: «How much is…?». «Cheap» es barato.', 'La leche es una sola: elige el verbo que va con una cosa; la respuesta dice que cuesta poco.'),
    opc('Quieres pedir un jugo con cortesía. ¿Qué dices?', ['I would like an orange juice, please.', 'Give juice.', 'I would likes a juice.', 'How much juice?'], 0,
      '«I would like…, please» es la forma cortés; después de «would» el verbo no lleva -s.', 'Busca la frase que dice «quisiera» bien escrita y con «please».'),
  ]), { palabras: ['apple', 'bread', 'milk', 'rice', 'eggs', 'juice', 'chicken', 'how much', 'cheap', 'would like'] });

  // ── 2 · My body and health: un lunes en la enfermería del colegio ──────────────────────────────────────────────────────
  const l2 = Object.assign(leccion('icf-en-palabras-2', 'My body and health', guion(
    ['El cuerpo', '**Head** es cabeza; **hand**, mano; **knee**, rodilla; **foot**, pie, y **stomach**, estómago.'],
    ['Me duele', '**My head hurts** es «me duele la cabeza»; **I have a fever** es «tengo fiebre».'],
    ['Quién atiende', '**Doctor** es médico; **dentist**, dentista, y **pharmacist**, el de la droguería.'],
    ['Órdenes', '**Raise** es levanta; **bend**, dobla; **touch**, toca; **left**, izquierda, y **right**, derecha.']), [
    parejas([['head', 'dib:head'], ['hand', 'dib:hand'], ['eye', 'dib:eye'], ['foot', 'dib:foot'], ['tooth', 'dib:tooth']],
      'Son partes del cuerpo: cabeza, mano, ojo, pie y diente.', 'Escucha cada palabra y tócate esa parte antes de buscar el dibujo.'),
    parejas([['stomach', 'estómago'], ['knee', 'rodilla'], ['arm', 'brazo'], ['leg', 'pierna'], ['mouth', 'boca']],
      'Más partes del cuerpo: estómago, rodilla, brazo, pierna y boca.', 'Empieza por las que ya conoces y deja para el final las que te cuestan.'),
    arma('escucha', null, 'I am sick and I have a fever.', ['has', 'is', 'hurts'],
      '«Sick» es enfermo y «I have a fever», tengo fiebre. Con «I» se dice «have», sin -s.', 'Escucha las dos partes unidas por «and»: cómo estás y qué tienes.'),
    hueco(CF, ['My tooth [[hurts]].', 'My ears [[hurt]].'], ['hurting', 'is', 'have'],
      'Me duele un diente. Me duelen los oídos.',
      'Una sola parte lleva «hurts»; varias partes, «hurt».', 'Cuenta: ¿duele una parte o varias?'),
    arma('es-en', 'Hoy me duele la cabeza.', 'My head hurts today.', ['hurt', 'I', 'has'],
      'En inglés se dice «mi cabeza duele hoy». Es una sola parte, así que el verbo lleva -s; «today» va al final.', 'Empieza por la parte del cuerpo que duele, con «my» delante.'),
    charla([['Enfermera', 'Hello, Tomás. What is the matter?']], ['My stomach hurts.', 'I am a doctor.', 'Take a pill.', 'Yes, I am.'], 0,
      '«What is the matter?» es ¿qué te pasa? Se responde contando lo que duele.', 'La enfermera quiere saber qué te pasa: responde con lo que sientes.',
      { lugar: 'En la enfermería del colegio', porque: { 1: 'Tomás es un estudiante, y no le preguntan su oficio.', 2: 'Esa es una orden del médico, no lo que te pasa.', 3: 'La pregunta no se responde con sí o no.' } }),
    arma('en-es', 'Tomás needs a doctor.', 'Tomás necesita un médico.', ['dentista', 'necesitan', 'una'],
      '«Needs» es necesita (con -s porque es uno solo) y «doctor» es médico.', '«Doctor» no es dentista: piensa quién examina a un enfermo.'),
    hueco(CF, ['Take one [[pill]] every six hours.', 'Drink water and [[rest]] in bed.'], ['pills', 'hurts', 'fever'],
      'Toma una pastilla cada seis horas. Toma agua y descansa en la cama.',
      'Con «one» va una sola: «pill». «Rest» es descansar: la orden empieza con el verbo.', 'En la primera mira el número; en la segunda falta un verbo de lo que se hace en la cama.'),
    lee({ tipo: 'nota', titulo: 'Dr. Ruiz – Medical note', t: 'Name: Sofía Pérez\nShe is sick: she has a fever and her stomach hurts.\nTake one pill every eight hours, after meals.\nDrink a lot of water and rest.\nNo school tomorrow.' },
      '¿Cada cuánto debe tomar Sofía la pastilla?', ['Cada ocho horas', 'Dos veces al día', 'Una vez al día', 'Cada seis horas'], 0,
      '«Take one pill every eight hours»: una pastilla cada ocho horas.', 'Busca la palabra «pill» y lee lo que viene después de «every».',
      { glosas: { meals: 'comidas', rest: 'descansa' }, porque: { 1: 'La nota no dice veces al día, sino cada cuántas horas.', 2: 'La nota no dice veces al día, sino cada cuántas horas.', 3: 'Revisa el número que va antes de «hours».' } }),
    arma('escucha', null, 'Raise your right hand.', ['left', 'arm', 'raises'],
      '«Raise» es levanta, «right» derecha y «hand» mano: levanta tu mano derecha.', 'Escucha el lado (derecho o izquierdo) y la parte del cuerpo.'),
    arma('es-en', 'Toca tu ojo derecho con tu mano izquierda.', 'Touch your right eye with your left hand.', ['touches', 'hands', 'on'],
      'En inglés el lado va antes de la parte: «right eye», «left hand». Una orden empieza con el verbo solo.', 'Empieza con el verbo; después, cada lado va justo antes de su parte del cuerpo.'),
    habla('My stomach hurts and I have a fever.', 'Me duele el estómago y tengo fiebre.',
      'Dos males en una frase: «My stomach hurts» y «I have a fever».', 'Escucha «stomach», que suena «stómak», y repite la frase en dos partes.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'A busy morning', t: "It is Monday morning and the school nurse is very busy. Many students are sick today.\nTomás has a fever and his head hurts. He needs a doctor. Laura's tooth hurts, so she needs a dentist.\nDiego cannot walk well. The nurse puts ice on his right knee. Sofia is not hungry: her stomach hurts, so the nurse gives her a glass of water." },
      '¿Por qué Diego no puede caminar bien?', ['Tiene un problema en la rodilla', 'Tiene fiebre', 'Le duele un diente', 'Le duele el estómago'], 0,
      'El texto no lo dice con «hurts», pero la enfermera le pone hielo en la rodilla: el problema está ahí.', 'Lee qué hace la enfermera con Diego: eso te dice dónde tiene el problema.',
      { porque: { 1: 'La fiebre es de Tomás.', 2: 'El dolor de diente es de Laura.', 3: 'El dolor de estómago es de Sofía.' } }),
    hueco(CC, ['Doctor: What is the [[matter]]?', 'Pablo: My left knee [[hurts]] and I [[have]] a fever.', 'Doctor: Take this [[pill]] and rest.'], ['hurt', 'has', 'pills'],
      'Médico: ¿Qué te pasa? Pablo: Me duele la rodilla izquierda y tengo fiebre. Médico: Toma esta pastilla y descansa.',
      'Una rodilla: «hurts»; con «I», «have»; «this» va con una sola: «pill».', 'Revisa en cada hueco si se habla de una cosa o de varias, y quién hace la acción.'),
    opc('¿Cuál oración está bien escrita?', ['My knee hurts.', 'My knee hurt.', 'I hurts my knee.', 'My knee is hurts.'], 0,
      'La parte del cuerpo es el sujeto y, como es una sola, «hurts» lleva -s.', 'Busca la oración que empieza por la parte del cuerpo y tiene un solo verbo.'),
  ]), { palabras: ['head', 'hand', 'tooth', 'stomach', 'hurts', 'fever', 'sick', 'doctor', 'pill', 'right'] });

  // ── 3 · Clothes and weather: el viaje de Elena de Cartagena a Tunja ────────────────────────────────────────────────────
  const l3 = Object.assign(leccion('icf-en-palabras-3', 'Clothes and weather', guion(
    ['La ropa', '**T-shirt** es camiseta; **trousers**, pantalón; **jacket**, chaqueta; **boots**, botas, y **socks**, medias.'],
    ['Los colores', '**Red** rojo, **blue** azul, **green** verde, **yellow** amarillo, **black** negro, **white** blanco.'],
    ['El clima', '**It is hot / cold** (hace calor / frío) y **sunny, cloudy, rainy, windy** (soleado, nublado, lluvioso, ventoso).'],
    ['Vestirse', '**Wear** es llevar puesto; **put on**, ponerse; **take off**, quitarse; **pack**, empacar.']), [
    parejas([['jacket', 'dib:jacket'], ['shoes', 'dib:shoes'], ['T-shirt', 'dib:t-shirt'], ['socks', 'dib:socks'], ['skirt', 'dib:skirt']],
      'Son prendas de vestir: chaqueta, zapatos, camiseta, medias y falda.', 'Escucha cada palabra; «T-shirt» se llama así por su forma de T.'),
    arma('escucha', null, 'I wear a red T-shirt.', ['wears', 'shirt', 'blue'],
      '«Wear» es llevar puesto. El color va antes de la prenda: «a red T-shirt».', 'Escucha el color: en inglés va antes de la prenda.'),
    arma('es-en', 'Mi chaqueta es negra.', 'My jacket is black.', ['are', 'jackets', 'blue'],
      '«Jacket» es chaqueta y «black», negro. Es una sola chaqueta: «is».', 'Primero de quién es la prenda, luego el verbo y al final el color.'),
    imagen('rainy', ['rain', 'sun', 'snow', 'wind'], 0,
      '«Rainy» es lluvioso: viene de «rain», la lluvia, más -y.', 'Piensa en un día gris en el que necesitas paraguas.'),
    hueco(CF, ['In Cartagena it [[is]] hot and sunny.', 'In Tunja it is cold, so I [[wear]] a jacket.'], ['are', 'wears', 'am'],
      'En Cartagena hace calor y está soleado. En Tunja hace frío, así que uso chaqueta.',
      'El clima se dice con «it is». Con «I» el verbo va sin -s: «I wear».', 'En la primera falta la forma de «to be» para «it»; en la segunda, el verbo de llevar ropa.'),
    arma('en-es', 'It is cold and rainy today.', 'Hoy hace frío y llueve.', ['calor', 'sol', 'nieva'],
      '«Cold» es frío y «rainy», lluvioso. «It is» no se traduce palabra por palabra: en español se dice «hace frío».', 'Busca la palabra de temperatura y la del cielo; «today» es hoy.',
      ['Hace frío y llueve hoy.', 'Hoy llueve y hace frío.', 'Llueve y hace frío hoy.']),
    charla([['Mamá', 'We go to Tunja tomorrow. It is very cold there. What do you pack?']],
      ['A jacket, a sweater and boots.', 'Shorts and sandals.', 'A T-shirt and a cap.', 'My umbrella is red.'], 0,
      'Si hace mucho frío, se empaca ropa abrigada: chaqueta, saco y botas.', 'La mamá dice cómo está el clima en Tunja: busca la ropa para ese clima.',
      { lugar: 'Antes del viaje', porque: { 1: 'Esa ropa es para el calor.', 2: 'Esa ropa es para el calor.', 3: 'Eso dice de qué color es algo, no qué empacas.' } }),
    hueco(CF, ['First, I [[put on]] my socks.', 'Then I put on my [[shoes]].'], ['take off', 'puts on', 'sunny'],
      'Primero me pongo las medias. Luego me pongo los zapatos.',
      '«Put on» es ponerse; «take off» sería quitarse. Después de las medias van los zapatos.', 'Piensa en el orden para vestirte los pies y en el verbo de ponerse.'),
    arma('es-en', '¡Ponte la chaqueta!', 'Put on your jacket!', ['puts', 'take', 'off'],
      'Una orden empieza con el verbo: «Put on your jacket». También se dice «Put your jacket on».', 'El verbo de ponerse tiene dos palabras; «take off» es lo contrario.',
      ['Put your jacket on!']),
    arma('escucha', null, 'What is the weather like today?', ['are', 'likes', 'it'],
      '«What is the weather like?» pregunta cómo está el clima.', 'Escucha la pregunta entera: termina con una palabra que parece «gustar», pero aquí no lo es.'),
    lee({ tipo: 'mensaje', titulo: 'Elena', t: 'Hi, Pablo! I am in Cartagena with my family. It is hot and sunny here, so I wear a T-shirt, shorts and white shoes. On Sunday we go to Tunja. It is cold and rainy there, so I have a jacket and an umbrella in my suitcase. See you soon!' },
      '¿Qué lleva Elena para Tunja?', ['Una chaqueta y un paraguas', 'Una camiseta y pantaloneta', 'Un vestido largo', 'Una gorra rosada'], 0,
      'Para Tunja, fría y lluviosa, lleva «a jacket and an umbrella» en la maleta.', 'Busca la oración que habla de Tunja y mira qué hay en la maleta.',
      { glosas: { suitcase: 'maleta', shorts: 'pantaloneta' }, porque: { 1: 'Esa ropa es la que usa en Cartagena, donde hace calor.', 2: 'El mensaje no nombra ningún vestido.', 3: 'El mensaje no nombra ninguna gorra.' } }),
    habla('It is hot and sunny today.', 'Hoy hace calor y está soleado.',
      '«Hot» es caliente y «sunny», soleado: así se dice que hace calor y sol.', 'Escucha «sunny», que suena «sáni», y repite despacio.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: 'The weather today', t: 'Today in Medellín it is warm and cloudy in the morning. In the afternoon it is rainy, so take an umbrella.\nIn Santa Marta it is hot and sunny all day. Wear a cap and light clothes, and drink a lot of water.\nIn Bogotá it is cold in the morning and in the evening. Put on a jacket before you go out.' },
      'Vas a Santa Marta. ¿Qué te conviene llevar?', ['Una gorra y ropa ligera', 'Una chaqueta gruesa', 'Un paraguas y botas', 'Un saco de lana'], 0,
      'En Santa Marta hace calor y sol todo el día: el texto dice «Wear a cap and light clothes».', 'Busca el párrafo de Santa Marta y lee la orden que da.',
      { glosas: { warm: 'templado', light: 'ligera' }, porque: { 1: 'La chaqueta es para Bogotá, donde hace frío.', 2: 'El paraguas es para la tarde de Medellín.', 3: 'Con calor y sol no hace falta ropa de lana.' } }),
    arma('es-en', 'Hace frío, así que me pongo la chaqueta.', 'It is cold, so I put on my jacket.', ['hot', 'puts', 'off'],
      '«So» es así que: une la causa (hace frío) con lo que haces (te pones la chaqueta).', 'La frase tiene dos partes unidas por «so»: el clima y lo que te pones.'),
    opc('Llueve mucho. ¿Qué necesitas?', ['An umbrella', 'A T-shirt', 'Sandals', 'A cap'], 0,
      'Cuando llueve se necesita «an umbrella», un paraguas.', 'Piensa en la cosa que te protege del agua que cae.'),
  ]), { palabras: ['jacket', 'shoes', 'T-shirt', 'umbrella', 'hot', 'cold', 'rainy', 'sunny', 'wear', 'put on'] });

  // ── 4 · Town, travel and free time: un fin de semana en Villa Clara ────────────────────────────────────────────────────
  const l4 = Object.assign(leccion('icf-en-palabras-4', 'Town, travel and free time', guion(
    ['El pueblo', '**Square** es plaza; **church**, iglesia; **bank**, banco; **library**, biblioteca; **corner**, esquina.'],
    ['Cómo llegar', '**Go straight on** (sigue derecho), **turn left** (gira a la izquierda) y **turn right** (a la derecha).'],
    ['El viaje', '**Leave** es salir; **arrive**, llegar; **ticket**, tiquete, y **seat**, puesto.'],
    ['Ratos libres y oficios', '**Play football**, **read**, **ride a bike**; **waiter** es mesero y **farmer**, campesino.']), [
    parejas([['church', 'dib:church'], ['bank', 'dib:bank'], ['library', 'dib:library'], ['museum', 'dib:museum'], ['park', 'dib:park']],
      'Son lugares del pueblo: iglesia, banco, biblioteca, museo y parque.', 'Escucha cada lugar; «library» no es librería sino biblioteca.'),
    hueco(CF, ['The bank is [[next to]] the museum.', 'The cinema is [[between]] the library and the park.'], ['on', 'in', 'at'],
      'El banco está al lado del museo. El cine está entre la biblioteca y el parque.',
      '«Next to» es al lado de una cosa; «between» es entre dos cosas.', 'Cuenta cuántos lugares hay después de cada hueco: uno o dos.'),
    arma('es-en', 'La biblioteca está al lado del banco.', 'The library is next to the bank.', ['between', 'are', 'in'],
      '«Next to» es al lado de. «Library» es biblioteca y «bank», banco.', 'Busca la expresión de dos palabras que quiere decir al lado de.'),
    parejas([['turn left', 'gira a la izquierda'], ['turn right', 'gira a la derecha'], ['go straight on', 'sigue derecho'], ['corner', 'esquina'], ['square', 'plaza']],
      'Son las palabras para dar indicaciones: girar, seguir derecho, la esquina y la plaza.', '«Left» es izquierda y «right», derecha; empieza por esas.'),
    arma('escucha', null, 'Go straight on and turn left.', ['right', 'turns', 'goes'],
      'Dos indicaciones en orden: «go straight on» (sigue derecho) y «turn left» (gira a la izquierda).', 'Escucha hacia qué lado se gira al final.'),
    lee({ tipo: 'aviso', titulo: 'VILLA CLARA BUS STATION', t: 'Bus to the city\nLeaves: Saturday and Sunday, 5:30 p.m.\nArrives: 8:00 p.m.\nTicket: $12 000\nBuy your ticket at the window next to the bank.' },
      '¿Dónde se compra el tiquete?', ['En la ventanilla al lado del banco', 'En el bus', 'En la iglesia', 'En la biblioteca'], 0,
      '«Buy your ticket at the window next to the bank»: en la ventanilla que queda al lado del banco.', 'Busca la palabra «Buy» y lee el final de esa línea.',
      { glosas: { window: 'ventanilla', leaves: 'sale', arrives: 'llega' } }),
    arma('en-es', "The bus leaves at seven o'clock.", 'El bus sale a las siete.', ['llega', 'ocho', 'de'],
      '«Leaves» es sale; «arrives» sería llega. «Seven o\'clock» son las siete en punto.', 'Busca el verbo: ¿el bus se va o llega?',
      ['A las siete sale el bus.']),
    charla([['Vendedor', 'Good morning! Where do you want to go?']], ['A ticket to the city, please.', 'I play football.', 'Turn left.', 'It is next to the bank.'], 0,
      'En la taquilla te preguntan adónde vas: se pide un tiquete con «please».', 'Te preguntan adónde quieres ir: busca la respuesta que pide un viaje.',
      { lugar: 'En la taquilla del terminal', porque: { 1: 'No te preguntan qué haces en tu tiempo libre.', 2: 'Esa es una indicación para caminar, no una respuesta.', 3: 'Eso dice dónde queda un lugar, y no te lo preguntaron.' } }),
    arma('es-en', 'Los sábados juego fútbol en el parque.', 'On Saturdays I play football in the park.', ['plays', 'at', 'Sunday'],
      'Con «I» el verbo va sin -s: «I play football». «On Saturdays» es los sábados.', 'Con «yo» el verbo no lleva -s; el día va con su palabra pequeña.',
      ['I play football in the park on Saturdays.']),
    hueco(CF, ['On Saturday morning Camilo [[plays]] football.', 'In the afternoon he [[reads]] at the library.'], ['play', 'read', 'rides'],
      'El sábado en la mañana Camilo juega fútbol. En la tarde lee en la biblioteca.',
      'Con una persona (Camilo, he) el verbo lleva -s: «plays», «reads».', 'Mira quién hace la acción: es una sola persona.'),
    arma('escucha', null, 'The church is on the square.', ['are', 'under', 'churches'],
      '«On the square» es en la plaza. La iglesia es una sola: «is».', 'Escucha el lugar donde queda la iglesia.'),
    habla('Excuse me, where is the library?', 'Disculpe, ¿dónde queda la biblioteca?',
      '«Excuse me» es disculpe: así se empieza a preguntar en la calle.', 'Escucha «library», que suena «láibreri», y repite la pregunta despacio.'),
    // Gimnasio
    lee({ tipo: 'texto', titulo: "Camilo's weekend", t: "Camilo lives in Villa Clara. On Saturday morning he likes to play football with his friends. In the afternoon he reads at the library, next to the bakery.\nOn Sunday he visits his grandmother in the city. The bus leaves at seven in the morning and arrives at ten. His ticket is ten thousand pesos.\nFrom the bus station in the city, he goes straight on and turns left at the church. His grandmother's house is the second on the right." },
      '¿Qué hace Camilo el domingo?', ['Visita a su abuela en la ciudad', 'Juega fútbol con sus amigos', 'Lee en la biblioteca', 'Trabaja en la panadería'], 0,
      '«On Sunday he visits his grandmother in the city»: el domingo visita a su abuela.', 'Busca la palabra «Sunday» y lee lo que sigue.',
      { glosas: { visits: 'visita', grandmother: 'abuela' }, porque: { 1: 'Eso lo hace el sábado en la mañana.', 2: 'Eso lo hace el sábado en la tarde.', 3: 'El texto no dice que Camilo trabaje.' } }),
    arma('es-en', 'Sigue derecho, gira a la izquierda y la iglesia está ahí.', 'Go straight on, turn left and the church is there.', ['right', 'here', 'turns'],
      'Las indicaciones son órdenes: empiezan con el verbo. «There» es ahí; «here» sería aquí.', 'Pon primero las dos indicaciones en orden y al final dónde está la iglesia.'),
    opc('¿Cuál oración está bien escrita?', ['My brother plays football on Sundays.', 'My brother play football on Sundays.', 'My brother plays football in Sundays.', 'My brother playing football on Sundays.'], 0,
      'Con una persona el verbo lleva -s («plays») y los días van con «on».', 'Revisa el verbo con «my brother» y la palabra que va antes del día.'),
  ]), { palabras: ['church', 'bank', 'library', 'turn left', 'go straight on', 'next to', 'bus', 'ticket', 'leaves', 'play football'] });

  // ------------------------------------------------------------------------------------------------------------- evaluación
  const CARTA = {
    id: 'icf-en-carta', title: 'A letter from San Roque',
    ficha: { autor: 'Julián', fuente: 'Letter to grandma', fecha: 'August 2026' },
    paras: [
      'Hi, Grandma! Now I live in San Roque, a small town near the mountains. It is cool and cloudy here, so I wear a sweater every day. My new school is next to the park and my teacher is very friendly.',
      'On Saturdays I go to the market with my father. We buy a bag of potatoes, some tomatoes and a bottle of juice. The tomatoes are cheap there. Then we eat soup in a small restaurant.',
      'Today my little sister is sick: she has a stomach ache. She takes a syrup three times a day. She does not eat meat today, only vegetable soup.',
      'Our house is on Clover Street, between the church and the drugstore. From the square, go straight on and turn right. You can see a green door and a small garden.',
      'On Sunday afternoon I play football in the park, and then I read a book. Please visit us soon, and bring your coat! Love, Julián',
    ],
  };
  const Q = preg(CARTA, 'ingles');
  return mundo('icf-en-palabras', 'Everyday Words', 'ingles', [l1, l2, l3, l4], [
    ['icf-en-palabras-1', 'A bag of, a bottle of y some cuentan la comida.',
      Q('¿Qué compran Julián y su papá en el mercado?', ['Potatoes, onions and milk', 'Apples, rice and juice', 'Potatoes, tomatoes and juice', 'Tomatoes, bread and coffee'], 2, 'El párrafo 2 nombra «a bag of potatoes, some tomatoes and a bottle of juice».', 'Busca el párrafo del mercado y compara cada comida de las opciones.')],
    ['icf-en-palabras-1', '«Cheap» es barato y «expensive», caro.',
      Q('En la carta, ¿qué quiere decir «cheap»?', ['Barato', 'Caro', 'Gratis', 'Fresco'], 0, '«Cheap» quiere decir barato: cuesta poco.', 'Recuerda la pareja de palabras que hablan del precio.')],
    ['icf-en-palabras-1', '«How much are…?» pregunta el precio de varias cosas.',
      Q('Quieres saber cuánto valen unos tomates. ¿Qué preguntas?', ['How are the tomatoes?', 'How much are the tomatoes?', 'How much is tomatoes?', 'Where are the tomatoes?'], 1, 'Para el precio de varias cosas se dice «How much are the tomatoes?».', 'Busca las dos palabras que preguntan «cuánto» y mira si los tomates son uno o varios.')],
    ['icf-en-palabras-2', '«Stomach ache» es dolor de estómago.',
      Q('¿Qué le pasa a la hermana de Julián?', ['Her tooth hurts', 'She has a fever', 'Her knee hurts', 'She has a stomach ache'], 3, 'El párrafo 3 dice «she has a stomach ache»: le duele el estómago.', 'Busca la palabra «sick» y lee lo que va después de los dos puntos.')],
    ['icf-en-palabras-2', '«Once», «twice» y «three times» dicen cuántas veces.',
      Q('¿Cada cuánto toma el jarabe la hermana?', ['Once a day', 'Three times a day', 'Twice a day', 'Every eight hours'], 1, '«Three times a day» quiere decir tres veces al día.', 'Busca la palabra «syrup» y lee lo que viene después.')],
    ['icf-en-palabras-2', '«Touch», «shoulder» y «right» forman una orden.',
      Q('Un médico te dice «Touch your right shoulder». ¿Qué haces?', ['Tocas tu hombro derecho', 'Levantas tu rodilla derecha', 'Tocas tu hombro izquierdo', 'Cierras tu ojo derecho'], 0, '«Touch» es tocar, «right» derecho y «shoulder» hombro.', 'Traduce las tres palabras: el verbo, el lado y la parte del cuerpo.')],
    ['icf-en-palabras-3', '«Cool» es fresco y «cloudy», nublado.',
      Q('Según la carta, ¿cómo está el clima en San Roque?', ['Hot and sunny', 'Cold and rainy', 'Cool and cloudy', 'Warm and windy'], 2, 'El párrafo 1 dice «It is cool and cloudy here».', 'Busca en el primer párrafo la oración que habla del clima.')],
    ['icf-en-palabras-3', '«Wear» es llevar puesto.',
      Q('¿Qué usa Julián todos los días?', ['A raincoat', 'A T-shirt', 'Sandals', 'A sweater'], 3, '«I wear a sweater every day»: usa un saco.', 'Busca el verbo «wear» y la prenda que lo sigue.')],
    ['icf-en-palabras-3', '«Coat» es abrigo.',
      Q('Julián le pide a su abuela que traiga una cosa. ¿Cuál?', ['Un abrigo', 'Un paraguas', 'Unas botas', 'Una gorra'], 0, '«Bring your coat» le pide traer el abrigo.', 'Busca el verbo «bring» en el último párrafo.')],
    ['icf-en-palabras-4', '«Between» es entre dos cosas.',
      Q('¿Dónde queda la casa de Julián?', ['Next to the school, on the square', 'Between the church and the drugstore', 'Next to the bank', 'Opposite the library'], 1, '«Our house is on Clover Street, between the church and the drugstore».', 'Busca la palabra «house» y lee entre qué dos lugares está.')],
    ['icf-en-palabras-4', '«Go straight on» y «turn right» son indicaciones.',
      Q('Desde la plaza, ¿cómo se llega a la casa?', ['Turn left and then go straight on', 'Go straight on and turn left', 'Turn right at the school', 'Go straight on and turn right'], 3, 'El párrafo 4 dice «go straight on and turn right».', 'Busca «From the square» y lee las dos instrucciones en orden.')],
    ['icf-en-palabras-4', '«Then» marca lo que pasa después.',
      Q('El domingo en la tarde, ¿qué hace Julián primero?', ['He reads a book', 'He rides his bike', 'He plays football', 'He goes to the cinema'], 2, '«I play football… and then I read a book»: primero juega fútbol.', 'Fíjate en la palabra «then», que separa lo primero de lo segundo.')],
  ]);
})());
