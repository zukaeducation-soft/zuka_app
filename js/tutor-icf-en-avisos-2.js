// Clase con tutor de icf-en-avisos-2 (un texto y sus bordes, definiciones, sinónimos, tiempos del verbo, pronombres y párrafos).
// Errores típicos de un hispanohablante: falsos amigos (carpet, arm, library), confundir buy y sell, «it» apuntando al nombre equivocado.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-2'] = {
    saludo: 'Hoy vas a leer textos cortos de una plaza de mercado: mirar sus bordes, adivinar palabras por su descripción y seguir a quién apunta cada «he» o «it». Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Antes de leer un texto ves «Author: Mrs. Ortiz». ¿Qué te dice eso?', [
        no('De qué trata el texto', 'De eso se encarga el título. «Author» dice otra cosa.'),
        si('Quién lo escribió'),
        no('Dónde se publicó', 'Eso lo dice la fuente, «source». «Author» es una persona.'),
      ], 'Los bordes de un texto.'),
      1: q('Un texto en una revista dice «Buy one, get one free!». ¿Qué clase de texto es?', [
        no('Un artículo que informa', 'Un artículo cuenta algo. Este quiere que hagas algo con tu plata.'),
        si('Un anuncio para vender'),
        no('Un poema', 'No tiene versos ni rima. Fíjate en «buy».'),
      ], 'La clase de texto y su para qué.'),
      3: q('En el mercado, una señora tiene un «stall» de frutas. ¿Qué es?', [
        no('Una canasta', 'La canasta es «basket». Un «stall» es más grande: ella atiende ahí.'),
        si('Un puesto de venta'),
        no('Un camión', 'El camión es «truck». El «stall» se queda quieto en la plaza.'),
      ], 'Las palabras del mercado.'),
      4: q('«The town council meets on Monday.» ¿Qué es «town»?', [
        no('Torre', 'Suena parecido a «tower», pero no. Piensa en un lugar más pequeño que una ciudad.'),
        si('Pueblo'),
        no('Tienda', 'Tienda es «shop». «Town» es donde vive mucha gente.'),
      ], 'Comida, pueblo y clima.'),
      6: q('«The farmer sells potatoes and the customer buys them.» ¿Quién paga?', [
        no('El campesino', 'Él es quien entrega las papas a cambio de plata. Mira el verbo de cada uno.'),
        si('El cliente'),
        no('Los dos', 'Uno entrega papas y el otro entrega plata. ¿Cuál de los dos compra?'),
      ], 'Comprar, vender y pagar.'),
      8: q('«This person works in a school and teaches children.» ¿Qué palabra es?', [
        no('School', 'La pista dice «this person». Un colegio no es una persona.'),
        si('Teacher'),
        no('Children', 'Los niños están en la descripción, pero no son quienes enseñan.'),
      ], 'Te describen algo y tú pones el nombre.'),
      10: {
        antes: [{ elige: 'Título: «Rivers in danger». Fuente: una revista de naturaleza. ¿Para qué crees que se escribió?', opciones: [
          no('Para vender ríos', 'Nadie vende ríos en una revista. «Danger» es peligro: ¿qué quieren que sepas?'),
          si('Para alertar de un problema'),
          no('Para invitar a una fiesta', 'Una invitación diría «come to». Aquí el título habla de peligro.'),
        ], bien: 'Mira cómo se lee con solo los bordes.' }],
        despues: [{ vamos: 10, otra: 'Como la portada de una película: el título, quién la hizo y dónde la dan ya te dicen si es de terror, comedia o documental, antes de verla.' }],
      },
      12: q('«You use it to cut bread.» ¿Qué buscas primero?', [
        no('Una persona', '«You use it»: ¿usas a una persona?'),
        si('Una cosa'),
        no('Un lugar', 'Un lugar no se usa para cortar. Mira el «it».'),
      ], 'La descripción dice qué clase de palabra es.'),
      14: q('«Farmers grow potatoes.» ¿Qué hacen los campesinos?', [
        no('Las compran', 'Comprar es «buy». Ellos están en la finca, no en la tienda.'),
        si('Las cultivan'),
        no('Las cargan', 'Cargar es «carry». «Grow» pasa en la tierra.'),
      ], 'Los verbos del mercado.'),
      16: q('«This person fixes cars.» ¿Cuál es?', [
        no('Garage', 'El taller es un lugar. La pista pide una persona.'),
        no('Wheel', 'La llanta es una cosa que se arregla, no quien arregla.'),
        si('Mechanic'),
      ], 'Clase de palabra y luego el detalle.'),
      18: q('«She starts work at seven.» ¿Qué palabra puede reemplazar a «starts»?', [
        no('Finishes', 'Esa voltea la idea: ella terminaría a las siete.'),
        si('Begins'),
        no('Started', 'Tiene el sentido, pero cambia el tiempo: ya no sería de todos los días.'),
      ], 'La palabra nueva debe decir lo mismo.'),
      20: q('«My aunt has lived in Tunja for ten years.» ¿Vive allí todavía?', [
        no('No, ya se fue', 'Si ya se hubiera ido, usarían «lived» solo. «Has... for» cuenta algo que empezó y...'),
        si('Sí, empezó hace diez años y sigue'),
        no('No se sabe', 'El verbo sí lo dice. Mira la forma «has lived».'),
      ], 'El verbo dice cuándo.'),
      22: q('«Ten years ago he had one shop. Now he has two.» ¿Cuántas tiene hoy?', [
        no('Una', 'Esa es la de hace diez años. «Had» es el pasado.'),
        si('Dos'),
        no('Tres', 'Una tercera aparecería con «will». ¿Hay alguna?'),
      ], 'Antes, ahora y después.'),
      23: q('«She worked there two years ago.» ¿Cuándo trabajó?', [
        no('Ahora', '«Ago» mira hacia atrás. ¿Puede ser ahora?'),
        si('Antes, en el pasado'),
        no('En el futuro', 'El futuro pide «will». Aquí el verbo termina en -ed.'),
      ], 'Palabras de tiempo que ayudan.'),
      25: q('«Ana lost the keys. Her brother found them.» ¿Qué es «them»?', [
        no('Ana y su hermano', '«Them» va después del verbo: recibe la acción. ¿Qué encontró el hermano?'),
        si('Las llaves'),
        no('El hermano', 'Él es quien encuentra, no lo encontrado. Y es uno solo.'),
      ], 'Palabras que apuntan atrás.'),
      27: {
        antes: [{ elige: '«The florist sells roses. She wraps them in paper.» ¿Quién es «she»?', opciones: [
          no('Las rosas', 'Las rosas no envuelven nada. «She» es una persona.'),
          si('La florista'),
          no('Una clienta', 'No se ha nombrado a ninguna clienta. Devuélvete a ver quién está en la oración.'),
        ], bien: 'Sigue la flecha hacia atrás.' }],
        despues: [{ vamos: 27, otra: 'Como en un chat de grupo: si alguien escribe «ella ya llegó», subes para ver de quién hablaban. El pronombre siempre apunta a algo de más arriba.' }],
      },
      28: q('«Sara has a cake and a knife. She cuts it.» ¿Qué es «it»?', [
        no('El cuchillo', 'Prueba: «Sara corta el cuchillo». ¿Tiene sentido?'),
        si('La torta'),
        no('Sara', 'Sara es «she», quien corta. «It» es lo cortado.'),
      ], 'Gana el que tiene sentido con el verbo.'),
      30: q('«The market is small. However, it is very busy.» ¿Qué anuncia «however»?', [
        no('Una razón', 'Una razón sería «because». Aquí lo segundo choca con lo primero.'),
        si('Un contraste'),
        no('Algo más del mismo lado', 'Para sumar está «also». Pequeño pero muy lleno: ¿suman o chocan?'),
      ], 'Palabras que unen ideas.'),
      32: q('Un párrafo empieza «However, the roof is broken». ¿Qué trabajo hace?', [
        no('Presenta a una persona', 'No aparece ningún nombre. Mira la palabra que lo abre.'),
        si('Cuenta un problema'),
        no('Cuenta un chiste', 'Un techo roto no es chiste. «However» prepara algo que complica.'),
      ], 'Cada párrafo tiene un trabajo.'),
      34: q('«I think the bread here is the best.» ¿Qué da esa oración?', [
        no('Un dato', 'Un dato se puede comprobar. ¿Se puede comprobar que es el mejor?'),
        si('Una opinión'),
        no('Un problema', 'No dice nada malo. Fíjate en «I think».'),
      ], 'Hora, opinión, problema o solución.'),
      36: q('«Put the carpet in the living room.» ¿Qué es «carpet»?', [
        no('Una carpeta', 'Se parecen, pero es un falso amigo. Va en el piso de la sala.'),
        si('Un tapete'),
        no('Un carro', 'Suena a «car», pero no cabe en la sala.'),
      ], 'Las palabras que engañan.'),
      38: {
        antes: [{ elige: '«You put food in it and it keeps it cold.» ¿Cuál es?', opciones: [
          no('Oven', 'También guarda comida, pero ¿la enfría o la calienta?'),
          no('Kitchen', 'La pista dice «in it» como una cosa. La cocina es un cuarto.'),
          si('Fridge'),
          no('Ice', 'Repite la idea de frío, pero no guardas la comida dentro del hielo.'),
        ], bien: 'Mira cómo decide cada detalle.' }],
        despues: [{ vamos: 38, otra: 'Es como buscar a alguien por varias señas: alto, con gafas y camiseta roja. Muchos tienen una seña; solo uno tiene las tres.' }],
      },
      39: { antes: [{ solo: 'cero', di: '«Checks» es revisar y «teeth», dientes. Busca la persona que trabaja solo con eso.' }] },
      40: q('«You need it to travel to another country. It has your photo.» ¿Cuál es?', [
        no('Photo', 'Repite una palabra de la pista: es la trampa. ¿Viajas con una foto suelta?'),
        no('Ticket', 'Sirve para viajar, pero ¿lleva tu foto?'),
        si('Passport'),
      ], 'Gana la que cumple todas las pistas.'),
      41: { pistas: ['Son dos pistas: da la hora y se lleva puesto.', 'El de la pared también da la hora, pero ¿lo llevas en el brazo?'] },
    },
    final: { elige: 'Para cerrar: «Pedro has sold fruit in the square for twenty years. He loves it.» ¿Qué es cierto?', opciones: [
      no('Pedro compra fruta en una plaza cuadrada', 'Revisa el verbo «sold»: ¿compra o vende? Y «square» en un pueblo...'),
      si('Pedro todavía vende fruta en la plaza y le encanta'),
      no('Pedro vendió fruta hace veinte años y ya no', '«Has sold... for» no dice que terminó. ¿Qué dice?'),
    ], bien: 'Bordes, palabras, tiempos y pronombres: ya lees un texto completo.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («ózor», «cástomer»): son aproximadas.',
  };
})();
