// Preicfes · Inglés · mundo base «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): la explicación de cada lección, desde
// cero, en español, con cada palabra en inglés, su sentido y cómo suena. Escenas: la hoja, fichas y dibujos (el muñeco, el
// cielo y el mapa). Ejemplos propios, distintos de los de los ejercicios. Las lecciones se amplían en
// explora-det-icf-en-palabras.js, que también reparte los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const abcd = (texto, meta, opciones, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ABCD, meta: [meta], paras: filas(opciones), pista }, idea);
  const examen = (texto, paras, momentos, idea) => xpMira('hoja', texto, { letras: ['texto', ...ABCD], paras: filas(paras) },
    momentos.map(([dice, luz = [], nota]) => [dice, { luz, ...(nota ? { nota } : {}) }]), idea);

  // ====================================================================================================== 1 · food
  xpLec('icf-en-palabras-1', [
    ['Frutas y verduras',
      mira('Las **frutas** y las **verduras** se compran en el mercado. Estas son cuatro de cada una.', [['orange', 'mango'], ['strawberry', 'pineapple'], ['onion', 'carrot'], ['lettuce', 'beans']], [
        ['«Orange», que suena «órench», es naranja. «Mango», que suena «méngou», es mango.', [0, 1]],
        ['«Strawberry», que suena «stróberi», es fresa, y «pineapple», «páinapol», es piña.', [2, 3]],
        ['«Onion», que suena «ánion», es cebolla, y «carrot», «kérot», es zanahoria.', [4, 5]],
        ['«Lettuce», que suena «létis», es lechuga. «Beans», «bins», son fríjoles.', [6, 7]],
        ['Para decir varias se añade una «s»: «two oranges» son dos naranjas.', [0]],
      ], 'Orange, mango, strawberry, pineapple; onion, carrot, lettuce, beans.'),
      margen('Pon al margen qué quiere decir cada palabra.', ['cebolla', 'fresa', 'zanahoria'], [1, 2, 0], ['strawberry', 'carrot', 'onion'], 'Una es una fruta roja pequeña; las otras dos salen de la tierra.', 'Strawberry es fresa, carrot zanahoria y onion cebolla.')],
    ['Contar la comida',
      mira('Para decir **cuánto**, el inglés pone una palabra antes: **a**, **an** o **some**.', [['a mango'], ['an onion'], ['some oranges'], ['some water']], [
        ['«A», que suena «a» suave, es un o una: «a mango» es un mango.', [0]],
        ['Si la palabra empieza con sonido de vocal, va «an»: «an onion», una cebolla.', [1]],
        ['«Some», que suena «sam», es unos o unas: «some oranges», unas naranjas.', [2]],
        ['«Some» también sirve para lo que no se cuenta: «some water», un poco de agua.', [3]],
        ['«A» y «an» solo van con una sola cosa que se puede contar.', [0, 1]],
      ], 'A o an para una cosa; some para varias o para un poco de algo.'),
      margen('¿Qué quiere decir cada una?', ['unas fresas', 'una piña', 'una naranja'], [2, 0, 1], ['an orange', 'some strawberries', 'a pineapple'], 'Mira la palabra que va antes y si la fruta termina en «s».', 'An orange, una naranja; some strawberries, unas fresas.')],
    ['En la tienda: precios',
      mira('En la tienda se pregunta el **precio** con **How much**.', [['How much is it?'], ['It is six thousand pesos.'], ['cheap', 'expensive']], [
        ['«How much», que suena «jau mach», pregunta cuánto cuesta.', [0]],
        ['«Is it» aquí quiere decir «es»: la pregunta es ¿cuánto es?', [0]],
        ['La respuesta: «It is six thousand pesos», son seis mil pesos.', [1]],
        ['«Cheap», que suena «chip», es barato: cuesta poco.', [2]],
        ['«Expensive», que suena «ikspénsiv», es caro: cuesta mucho.', [3]],
      ], 'How much pregunta el precio; cheap es barato y expensive, caro.'),
      toca('Toca lo que dices cuando algo cuesta **poco**.', [1], [['It is expensive.'], ['It is cheap.'], ['How much is it?']], 'Una de las dos palabras de precio quiere decir barato.', '«It is cheap» es: es barato.')],
    ['Ahora sí, un problema',
      toca('Quieres saber el precio de **una** piña. Toca la pregunta.', [2], [['How are the pineapple?'], ['Where is the pineapple?'], ['How much is the pineapple?']], 'Busca las dos palabras que preguntan cuánto.', '«How much is the pineapple?» pregunta el precio.')],
  ], 'Nombrar la comida, contarla con a, an y some, y preguntar cuánto cuesta.');

  xpAmplia('icf-en-palabras-1', {
    conecta: 'icf-en-base-4',
    desde: [
      ['Desde cero: la comida',
        mira('En la lección anterior viste órdenes como «Take a shower». Ahora, la **comida** de todos los días.', [['apple', 'banana'], ['bread', 'rice'], ['egg', 'milk'], ['potato', 'tomato']], [
          ['«Apple», que suena «ápol», es manzana. «Banana», «banána», es banano.', [0, 1]],
          ['«Bread», que suena «bred», es pan, y «rice», «rais», es arroz.', [2, 3]],
          ['«Egg», que suena «eg», es huevo, y «milk», «milk», es leche.', [4, 5]],
          ['«Potato», «potéitou», es papa, y «tomato», «toméitou», es tomate.', [6, 7]],
          ['«Eggs», con «s», son varios huevos. «Potatoes» y «tomatoes» llevan «es».', [4, 6, 7]],
        ], 'apple es manzana, banana banano, bread pan, rice arroz, egg huevo, milk leche, potato papa, tomato tomate.'),
        margen('Pon al margen qué es cada cosa.', ['arroz', 'huevo', 'pan'], [2, 0, 1], ['bread', 'rice', 'egg'], 'Una se hornea, otra se cocina en olla y otra la pone la gallina.', 'Bread es pan, rice arroz y egg huevo.'),
        toca('Toca lo que nos dan la **gallina** y la **vaca**.', [0, 3], ['egg', 'bread', 'potato', 'milk'], 'Una la pone la gallina y la otra la da la vaca.', 'Egg es huevo y milk es leche.')],
    ],
    despues: [
      ['Más difícil: dónde se guarda',
        mira('En la casa cada cosa tiene su sitio. Las órdenes empiezan con **put**, poner.', [['Put the cheese', 'in the fridge.'], ['Put the beans', 'in the cupboard.'], ['Leave the mangoes', 'on the table.']], [
          ['«Put», que suena «put», es pon: «Put the cheese in the fridge».', [0]],
          ['«Cheese», «chis», es queso, y «fridge», «frich», es nevera.', [0, 1]],
          ['«Cupboard», que suena «cábord», es la alacena, el mueble de la comida seca.', [3]],
          ['«Leave», «liv», es deja: «leave the mangoes on the table», deja los mangos en la mesa.', [4, 5]],
          ['«In» es dentro y «on», encima: eso ya lo viste con el gato.', [1, 5]],
        ], 'put pon, leave deja; in the fridge en la nevera, in the cupboard en la alacena, on the table en la mesa.'),
        margen('Pon al margen dónde queda cada cosa.', ['en la nevera', 'en la mesa', 'en la alacena'], [2, 0, 1], ['The salt is in the cupboard.', 'The juice is in the fridge.', 'The fruit is on the table.'], 'Mira la última palabra de cada oración.', 'Cupboard alacena, fridge nevera y table mesa.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te dan una **descripción** y escoges la palabra.', ['It is a white drink. You get it from a cow.', 'water', 'milk', 'bread', 'soup'], [
        ['Lee la descripción: es una bebida blanca que viene de la vaca.', [0]],
        ['«Drink» es bebida; «white», blanca; «cow», vaca.', [0]],
        ['La C, «bread», no se bebe: queda fuera.', [3], { 3: 'no se bebe' }],
        ['«Water» y «soup» no vienen de la vaca.', [1, 4], { 1: 'no', 4: 'no' }],
        ['La B, «milk», cumple las dos pistas.', [2], { 2: 'correcta' }],
      ], 'Busca todas las pistas de la descripción antes de escoger.'),
      abcd('«It is yellow and sweet. A monkey likes it.» ¿Qué es?', 1, ['potato', 'banana', 'egg', 'rice'], 'Pista: amarillo y dulce, y le gusta al mico.', 'Es «banana», amarillo y dulce.')],
    cierre: 'Comida, cuánta, cuánto cuesta y dónde se guarda: ya puedes hacer mercado en inglés.',
  });

  // ====================================================================================================== 2 · body
  // El muñeco de la explicación: v.p es la parte encendida y v.r lo que se escribe abajo.
  const PARTES = [['head', 170, 34], ['arm', 204, 108], ['hand', 218, 148], ['stomach', 170, 118], ['leg', 186, 180], ['foot', 190, 216]];
  const cuerpo = (v, K) => {
    const p = Math.round(v.p);
    let h = K.c(170, 34, 20, 'fc') + K.r(150, 58, 40, 80, 'fc', 10) + K.l(150, 68, 124, 146, 'gr') + K.l(190, 68, 218, 148, 'gr') + K.l(158, 138, 150, 218, 'gr') + K.l(182, 138, 190, 216, 'gr');
    if (PARTES[p]) { const [t, x, y] = PARTES[p]; h += K.c(x, y, 12, 'fg') + K.t(x > 175 ? 292 : 60, y + 5, t, 'b tg') + K.l(x > 175 ? x + 14 : x - 14, y, x > 175 ? 256 : 96, y, 'lg'); }
    return h + K.t(170, 242, v.r || '', 's ta');
  };
  xpLec('icf-en-palabras-2', [
    ['Las partes del cuerpo',
      xpMira('dibujo', 'Mira el muñeco: cada **parte del cuerpo** tiene su palabra en inglés.', { dib: cuerpo, v: { p: -1, r: '' }, alto: 252 }, [
        ['«Head», que suena «jed», es la cabeza.', { p: 0, r: 'head: cabeza' }],
        ['«Arm», que suena «arm», es el brazo, y «hand», «jand», la mano.', { p: 1, r: 'arm: brazo' }],
        ['La mano termina el brazo: «hand».', { p: 2, r: 'hand: mano' }],
        ['«Stomach», «stómak», es el estómago o la barriga.', { p: 3, r: 'stomach: estómago' }],
        ['«Leg», «leg», es la pierna, y «foot», «fut», el pie.', { p: 4, r: 'leg: pierna' }],
        ['«Foot» es un pie; dos pies son «feet», que suena «fit».', { p: 5, r: 'foot: pie · feet: pies' }],
      ], 'Head cabeza, arm brazo, hand mano, stomach estómago, leg pierna, foot pie.'),
      margen('Pon al margen qué parte es.', ['pierna', 'cabeza', 'mano'], [1, 2, 0], ['head', 'hand', 'leg'], 'Piensa dónde está cada una en el muñeco.', 'Head cabeza, hand mano y leg pierna.')],
    ['Me duele',
      mira('Para decir que algo duele, la **parte del cuerpo** va primero y luego **hurts**.', [['My arm', 'hurts.'], ['My eyes', 'hurt.'], ['I have', 'a headache.']], [
        ['«Hurt», que suena «jert», es doler. «My arm hurts», me duele el brazo.', [0, 1]],
        ['«My» es mi. En español dices «me duele»; en inglés, «mi brazo duele».', [0]],
        ['Con varias partes se quita la «s»: «My eyes hurt», me duelen los ojos.', [2, 3]],
        ['«I have a headache», «jédeik», es: tengo dolor de cabeza.', [4, 5]],
        ['Una parte: «hurts». Varias: «hurt».', [1, 3]],
      ], 'My arm hurts (una); my eyes hurt (varias). I have a headache.'),
      toca('Toca la oración para **dos** manos que duelen.', [2], [['My hand hurts.'], ['My hands hurts.'], ['My hands hurt.']], 'Con varias partes, el verbo va sin «s».', '«My hands hurt» es: me duelen las manos.')],
    ['Quién atiende',
      mira('Cuando algo duele, alguien te **ayuda**. Estas tres personas son distintas.', [['doctor', 'dentist', 'pharmacist'], ['hospital', 'drugstore']], [
        ['«Doctor», «dóktor», es el médico: revisa a los enfermos.', [0]],
        ['«Dentist», «déntist», es el dentista: cuida los dientes.', [1]],
        ['«Pharmacist», «fármasist», vende los remedios en la droguería.', [2]],
        ['«Hospital» es el hospital, donde trabajan médicos y enfermeras.', [3]],
        ['«Drugstore», «drágstor», es la droguería, que ya conoces.', [4]],
      ], 'Doctor médico, dentist dentista, pharmacist farmacéutico.'),
      margen('¿Dónde o con quién? Pon al margen.', ['dientes', 'remedios', 'enfermos'], [0, 2, 1], ['dentist', 'doctor', 'pharmacist'], 'Cada persona se ocupa de una cosa distinta.', 'Dentist: dientes. Doctor: enfermos. Pharmacist: remedios.')],
    ['Ahora sí, un problema',
      toca('Te duele una muela y quieres que te la curen. Toca a quién vas.', [1], [['the pharmacist'], ['the dentist'], ['the waiter']], '«Tooth» es diente o muela: piensa quién los cura.', 'Los dientes los cura «the dentist».')],
  ], 'Partes del cuerpo, cómo decir que duele y quién ayuda.');

  xpAmplia('icf-en-palabras-2', {
    conecta: 'icf-en-palabras-1',
    desde: [
      ['Desde cero: la cara y el cuerpo',
        mira('En la lección de la comida viste «a» y «some». Ahora miremos el **cuerpo**, empezando por la cara.', [['face', 'eye', 'ear'], ['nose', 'mouth', 'tooth'], ['hair', 'neck']], [
          ['«Face», que suena «féis», es la cara. «Eye», «ai», es el ojo.', [0, 1]],
          ['«Ear», que suena «ir», es la oreja o el oído.', [2]],
          ['«Nose», «nous», es la nariz, y «mouth», «mauz», la boca.', [3, 4]],
          ['«Tooth», «tuz», es un diente; varios son «teeth», que suena «tiz».', [5]],
          ['«Hair», «jer», es el pelo, y «neck», «nek», el cuello.', [6, 7]],
        ], 'face cara, eye ojo, ear oreja, nose nariz, mouth boca, tooth diente, teeth dientes, hair pelo, neck cuello.'),
        margen('¿Qué parte de la cara es?', ['boca', 'nariz', 'ojo'], [1, 2, 0], ['nose', 'eye', 'mouth'], 'Una huele, otra ve y otra come.', 'Nose nariz, eye ojo y mouth boca.')],
    ],
    despues: [
      ['Más difícil: las órdenes del cuerpo',
        mira('En clase o con el médico te piden **mover** el cuerpo. La orden empieza con el verbo.', [['Close', 'your eyes.'], ['Open', 'your mouth.'], ['Touch', 'your nose.']], [
          ['«Close your eyes»: cierra los ojos. «Close» suena «clous».', [0, 1]],
          ['«Open your mouth»: abre la boca. «Open» suena «óupen».', [2, 3]],
          ['«Touch your nose»: toca tu nariz. «Touch» suena «tach».', [4, 5]],
          ['«Your», «yor», es tu o tus: se habla contigo.', [1, 3, 5]],
        ], 'Close cierra, open abre, touch toca; your es tu.'),
        toca('Toca la orden que pide **cerrar** la boca.', [0], [['Close your mouth.'], ['Open your mouth.'], ['Close your eyes.']], 'Mira el verbo y después la parte del cuerpo.', '«Close your mouth»: cierra la boca.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen hay una **conversación corta** y escoges la mejor respuesta.', ["What's the matter?", 'It is five o\'clock.', 'My ear hurts.', 'I am from Neiva.', 'Yes, I do.'], [
        ['«What\'s the matter?» pregunta qué te pasa.', [0]],
        ['La A da una hora: no responde a eso.', [1], { 1: 'hora' }],
        ['La C dice de dónde es alguien: tampoco.', [3], { 3: 'origen' }],
        ['La D contesta sí o no, pero la pregunta no es de sí o no.', [4], { 4: 'no encaja' }],
        ['La B dice qué te duele: esa es.', [2], { 2: 'correcta' }],
      ], 'Entiende primero la pregunta; después busca la respuesta que la contesta.'),
      abcd('«Can I help you? You look sick.» ¿Qué respondes?', 3, ['It is cheap.', 'I like apples.', 'At school.', 'Yes. My stomach hurts.'], 'Te preguntan si necesitas ayuda porque te ves enfermo.', '«Yes. My stomach hurts» acepta la ayuda y dice el mal.')],
    cierre: 'Las partes del cuerpo, lo que duele, quién ayuda y las órdenes: ya puedes pedir ayuda.',
  });

  // ====================================================================================================== 3 · clothes
  // El cielo de la explicación: v.c es 0 sol, 1 nubes, 2 lluvia, 3 viento; v.r lo que dice.
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo = (v, K) => {
    const c = Math.round(v.c);
    let h = K.r(12, 8, 316, 132, 'fc', 14);
    if (c === 0) h += K.c(170, 72, 30, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(170, 72, 38, g), ...K.at(170, 72, 52, g), 'lg gr')).join('');
    if (c === 1) h += nube(K, 130, 62) + nube(K, 218, 88);
    if (c === 2) h += nube(K, 170, 52) + [140, 160, 180, 200].map(x => K.l(x, 88, x - 10, 122, 'la gr')).join('');
    if (c === 3) h += [46, 74, 102].map((y, i) => K.pl([[60 + i * 16, y], [230, y], [250, y - 10], [236, y - 20]], 'la gr')).join('');
    return h + K.t(170, 168, v.r || '', 'b tg');
  };
  xpLec('icf-en-palabras-3', [
    ['La ropa',
      mira('La **ropa** se nombra así. Empecemos por las prendas de arriba y de abajo.', [['T-shirt', 'shirt', 'sweater'], ['jacket', 'coat'], ['trousers', 'shorts', 'skirt'], ['shoes', 'socks', 'boots']], [
        ['«T-shirt», «tí shert», es camiseta; «shirt», «shert», camisa; «sweater», «suéter», saco.', [0, 1, 2]],
        ['«Jacket», «yáket», es chaqueta, y «coat», «cout», abrigo grueso.', [3, 4]],
        ['«Trousers», «tráusers», es pantalón; «shorts», pantaloneta; «skirt», «skert», falda.', [5, 6, 7]],
        ['«Shoes», «shus», son zapatos; «socks», medias, y «boots», «buts», botas.', [8, 9, 10]],
        ['Trousers y shorts siempre llevan «s», como «pantalones» en español.', [5, 6]],
      ], 'T-shirt, shirt, sweater, jacket, coat, trousers, shorts, skirt, shoes, socks, boots.'),
      margen('Pon al margen qué prenda es.', ['falda', 'chaqueta', 'zapatos'], [1, 2, 0], ['jacket', 'shoes', 'skirt'], 'Una se pone encima, otra en los pies y otra va en la cintura.', 'Jacket chaqueta, shoes zapatos y skirt falda.')],
    ['Los colores',
      mira('Los **colores** van **antes** de la cosa, al revés que en español.', [['red', 'blue', 'green', 'yellow'], ['black', 'white', 'grey'], ['brown', 'pink'], ['a blue shirt']], [
        ['«Red», rojo; «blue», «blu», azul; «green», «grin», verde; «yellow», «yélou», amarillo.', [0, 1, 2, 3]],
        ['«Black», negro; «white», «uáit», blanco; «grey», «gréi», gris.', [4, 5, 6]],
        ['«Brown», «bráun», es café, y «pink», rosado.', [7, 8]],
        ['«A blue shirt» es una camisa azul: primero el color y después la cosa.', [9]],
        ['El color no cambia en plural: «blue shoes», zapatos azules.', [1]],
      ], 'El color va antes de la cosa: a blue shirt, black shoes.'),
      toca('Toca cómo se dice **falda roja**.', [1], [['a skirt red'], ['a red skirt'], ['a red shirt']], 'Primero el color y luego la prenda correcta.', '«A red skirt» es una falda roja.')],
    ['El clima',
      xpMira('dibujo', 'El **clima** es lo que pasa en el cielo. Se dice con **It is**.', { dib: cielo, v: { c: 0, r: '' }, alto: 180 }, [
        ['«Sunny», «sáni», es soleado: «It is sunny», hace sol.', { c: 0, r: 'It is sunny.' }],
        ['«Cloudy», «cláudi», es nublado.', { c: 1, r: 'It is cloudy.' }],
        ['«Rainy», «réini», es lluvioso: viene de «rain», lluvia.', { c: 2, r: 'It is rainy.' }],
        ['«Windy», «uíndi», es ventoso: viene de «wind», viento.', { c: 3, r: 'It is windy.' }],
        ['También: «hot», caliente, y «cold», frío.', { c: 0, r: 'hot: calor · cold: frío' }],
      ], 'It is sunny, cloudy, rainy, windy, hot o cold.'),
      toca('Toca la frase que dice que **hace viento**.', [1], [['It is sunny.'], ['It is windy.'], ['It is cloudy.']], '«Wind» es viento.', '«It is windy» quiere decir hace viento.')],
    ['Ahora sí, un problema',
      toca('Llueve. ¿Qué te sirve para no mojarte? Tócalo.', [2], [['sunglasses'], ['shorts'], ['an umbrella']], 'Busca el objeto que te tapa del agua.', '«An umbrella», un paraguas, sirve cuando llueve.')],
  ], 'Prendas, colores y clima: ya puedes decir qué te pones y por qué.');

  xpAmplia('icf-en-palabras-3', {
    conecta: 'icf-en-palabras-2',
    desde: [
      ['Desde cero: vestirse según el día',
        mira('En la lección del cuerpo viste «put your hand…». Con la ropa se usan **wear** y **put on**.', [['I wear', 'a cap.'], ['Put on', 'your shoes.'], ['Take off', 'your coat.']], [
          ['«Wear», «uer», es llevar puesto: «I wear a cap», llevo gorra.', [0, 1]],
          ['«Cap», «kep», es gorra.', [1]],
          ['«Put on», «put on», es ponerse: «Put on your shoes», ponte los zapatos.', [2, 3]],
          ['«Take off», «téik of», es quitarse: «Take off your coat», quítate el abrigo.', [4, 5]],
          ['Primero «put on» y al llegar a casa, «take off».', [2, 4]],
        ], 'Wear llevar puesto, put on ponerse, take off quitarse.'),
        margen('Pon al margen qué hace cada frase.', ['ponerse', 'quitarse', 'llevar puesto'], [2, 0, 1], ['I wear boots.', 'Put on your socks.', 'Take off your hat.'], 'Fíjate en las primeras palabras de cada una.', 'Wear llevar, put on ponerse y take off quitarse.')],
    ],
    despues: [
      ['Más difícil: vestirse paso a paso',
        mira('Para contar un **orden** hay cuatro palabras: **first, then, after that, finally**.', [['First', 'she gets up.'], ['Then', 'she has a shower.'], ['After that', 'she gets dressed.'], ['Finally', 'she eats.']], [
          ['«First», «ferst», es primero.', [0, 1]],
          ['«Then», «den», es luego.', [2, 3]],
          ['«After that», «áfter dat», es después de eso.', [4, 5]],
          ['«Finally», «fáinali», es por último.', [6, 7]],
          ['«Get dressed», «get drest», es vestirse.', [5]],
        ], 'First primero, then luego, after that después, finally por último.'),
        margen('Pon al margen en qué orden va cada palabra.', ['3.º', '1.º', '4.º', '2.º'], [1, 3, 0, 2], ['First', 'Then', 'After that', 'Finally'], 'Piensa cuál empieza y cuál cierra.', 'First, then, after that y finally, en ese orden.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen hay un **aviso o mensaje** y escoges lo que quiere decir.', ['It is very cold today. Put on a warm coat.', 'Take off your coat.', 'Wear something to be warm.', 'It is a hot day.', 'You can wear shorts.'], [
        ['El mensaje: hace mucho frío; ponte un abrigo caliente.', [0]],
        ['La A dice lo contrario: quitarse el abrigo.', [1], { 1: 'al revés' }],
        ['La C habla de un día caliente: no es.', [3], { 3: 'no es' }],
        ['La D ofrece pantaloneta, mala idea con frío.', [4], { 4: 'frío' }],
        ['La B pide vestirse abrigado: dice lo mismo.', [2], { 2: 'correcta' }],
      ], 'Busca la opción que dice la misma idea con otras palabras.'),
      abcd('«The sun is strong today.» ¿Qué consejo va bien?', 2, ['Put on your boots.', 'Take an umbrella for the rain.', 'Wear a cap.', 'Put on a warm coat.'], 'Hace mucho sol: piensa qué tapa la cabeza.', '«Wear a cap»: una gorra protege del sol.')],
    cierre: 'Con la ropa, los colores y el clima ya puedes decir qué ponerte y en qué orden.',
  });

  // ====================================================================================================== 4 · town
  // Un recorrido en cuadras: v.x (columna 0..2), v.y (fila 0..2) donde está la persona, y v.r.
  const cuadras = (v, K) => {
    const X = x => 80 + x * 90, Y = y => 170 - y * 66;
    let h = '';
    for (let x = 0; x < 3; x++) h += K.l(X(x), Y(0), X(x), Y(2), 'ls gr');
    for (let y = 0; y < 3; y++) h += K.l(X(0), Y(y), X(2), Y(y), 'ls gr');
    h += K.c(X(1), Y(0), 6, 'fo') + K.c(X(v.x), Y(v.y), 12, 'fg');
    return h + K.t(170, 200, v.r || '', 'b tg') + K.t(X(1) + 18, Y(0) + 4, 'salida', 's tm', 'start');
  };
  xpLec('icf-en-palabras-4', [
    ['Los lugares del pueblo',
      mira('Un **pueblo** tiene lugares que se visitan todos los días.', [['square', 'church'], ['bank', 'library'], ['museum', 'cinema'], ['park', 'restaurant']], [
        ['«Square», «scuér», es plaza; «church», «cherch», iglesia.', [0, 1]],
        ['«Bank», «benk», es banco; «library», «láibrari», biblioteca.', [2, 3]],
        ['«Museum», «miusíam», es museo; «cinema», «sínema», cine.', [4, 5]],
        ['«Park», parque, y «restaurant», «réstoran», restaurante.', [6, 7]],
        ['Ojo: «library» no es librería. La librería se dice «bookshop».', [3]],
      ], 'Square plaza, church iglesia, bank banco, library biblioteca, museum museo, cinema cine.'),
      margen('Pon al margen qué lugar es.', ['iglesia', 'biblioteca', 'plaza'], [2, 0, 1], ['square', 'church', 'library'], 'Una es abierta, otra tiene campanas y otra libros.', 'Square plaza, church iglesia y library biblioteca.')],
    ['Cómo llegar',
      xpMira('dibujo', 'Para dar **direcciones** hay tres órdenes básicas.', { dib: cuadras, v: { x: 1, y: 0, r: '' }, alto: 210 }, [
        ['«Go straight on», «gou stréit on», es sigue derecho.', { x: 1, y: 1, r: 'Go straight on.' }],
        ['«Turn right», «tern ráit», es gira a la derecha.', { x: 2, y: 1, r: 'Turn right.' }],
        ['«Turn left», «tern left», es gira a la izquierda.', { x: 2, y: 2, r: 'Then turn left.' }],
        ['Después de girar se camina por la nueva calle.', { x: 2, y: 2, r: 'turn: girar · walk: caminar' }],
      ], 'Go straight on sigue derecho; turn right a la derecha; turn left a la izquierda.'),
      toca('Toca la orden para girar a la **izquierda**.', [2], [['Go straight on.'], ['Turn right.'], ['Turn left.']], '«Left» es izquierda.', '«Turn left» es gira a la izquierda.')],
    ['El viaje en bus',
      mira('Viajar tiene sus palabras: **leave**, **arrive**, **ticket** y **seat**.', [['The bus leaves', 'at two o\'clock.'], ['It arrives', 'at six.'], ['ticket', 'seat']], [
        ['«Leave», «liv», es salir: «The bus leaves at two», sale a las dos.', [0, 1]],
        ['«Arrive», «aráiv», es llegar: «It arrives at six», llega a las seis.', [2, 3]],
        ['«Ticket», «tíket», es el tiquete: el papel para viajar.', [4]],
        ['«Seat», «sit», es el puesto donde te sientas.', [5]],
        ['Con una sola cosa los verbos llevan «s»: leaves, arrives.', [0, 2]],
      ], 'Leave salir, arrive llegar, ticket tiquete, seat puesto.'),
      margen('Pon al margen qué quiere decir cada palabra.', ['puesto', 'sale', 'llega'], [1, 2, 0], ['leaves', 'arrives', 'seat'], 'Dos son verbos del viaje y una es dónde te sientas.', 'Leaves sale, arrives llega y seat puesto.')],
    ['Ahora sí, un problema',
      toca('El tren **llega** a las nueve. Toca la frase.', [0], [['The train arrives at nine.'], ['The train leaves at nine.'], ['The train has nine seats.']], 'Busca el verbo que quiere decir llegar.', '«Arrives» es llega.')],
  ], 'Lugares, direcciones y viaje: ya puedes moverte por un pueblo.');

  xpAmplia('icf-en-palabras-4', {
    conecta: 'icf-en-palabras-3',
    desde: [
      ['Desde cero: mi pueblo',
        mira('En la lección de ropa viste «town». Ahora recorramos un **pueblo** y su gente.', [['town', 'street', 'corner'], ['building', 'house'], ['people']], [
          ['«Town», «taun», es pueblo, y «street», «strit», calle.', [0, 1]],
          ['«Corner», «córner», es la esquina, donde se juntan dos calles.', [2]],
          ['«Building», «bílding», es edificio, y «house», casa.', [3, 4]],
          ['«People», «pípol», es la gente.', [5]],
          ['«In my town there is a long street»: en mi pueblo hay una calle larga.', [0, 1]],
        ], 'town pueblo, street calle, corner esquina, building edificio, house casa, people gente.'),
        margen('Pon al margen qué quiere decir.', ['esquina', 'calle', 'gente'], [1, 0, 2], ['street', 'corner', 'people'], 'Una es por donde pasan los carros y otra donde se cruzan dos.', 'Street calle, corner esquina y people gente.')],
    ],
    despues: [
      ['Más difícil: ratos libres y oficios',
        mira('En el tiempo libre se hacen **actividades**, y cada persona tiene un **oficio**.', [['swim', 'dance'], ['read', 'play football'], ['waiter', 'farmer'], ['librarian', 'driver']], [
          ['«Swim», «suim», es nadar, y «dance», «dens», bailar.', [0, 1]],
          ['«Read», «rid», es leer, y «play football», jugar fútbol.', [2, 3]],
          ['«Waiter», «uéiter», es mesero, y «farmer», «fármer», campesino.', [4, 5]],
          ['«Librarian», «laibrérian», atiende la biblioteca; «driver», maneja.', [6, 7]],
          ['Un oficio va con «a»: «She is a farmer».', [5]],
        ], 'Swim nadar, dance bailar, read leer; waiter mesero, farmer campesino, librarian bibliotecario.'),
        toca('Toca las que son **oficios**.', [1, 3], ['play football', 'driver', 'swim', 'doctor'], 'Un oficio es el trabajo de una persona.', 'Driver y doctor son oficios.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te describen un **lugar** y escoges su nombre.', ['You can borrow books here and read quietly.', 'a bank', 'a bakery', 'a library', 'a museum'], [
        ['La descripción: aquí prestan libros y se lee en silencio.', [0]],
        ['«Borrow», «bórou», es pedir prestado.', [0]],
        ['En un banco no se prestan libros: la A no.', [1], { 1: 'dinero' }],
        ['En la panadería hay pan, no libros: la B tampoco.', [2], { 2: 'pan' }],
        ['La C, «library», es la biblioteca.', [3], { 3: 'correcta' }],
      ], 'Busca la palabra clave de la descripción y el lugar donde pasa.'),
      abcd('«You can see old things and paintings here.» ¿Qué es?', 3, ['a drugstore', 'a bus station', 'a restaurant', 'a museum'], '«Old things» son cosas antiguas.', 'Las cosas antiguas se ven en «a museum».')],
    cierre: 'Con lugares, direcciones, viajes y oficios ya puedes moverte y contar tu fin de semana.',
  });
}
