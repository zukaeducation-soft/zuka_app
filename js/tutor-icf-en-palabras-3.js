// Clase con tutor de icf-en-palabras-3 (ropa, colores, clima, empacar, first/then/finally). Errores de hispanohablante:
// el color después de la cosa («a shirt blue»), «a trousers», «blues shoes», «Is sunny» y «she wear».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-3'] = {
    saludo: 'Hoy vas a vestirte en inglés: la ropa, los colores, el clima y qué empacar para un viaje. Primero adivinas tú y después lo vemos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('«It is cold.» ¿Qué crees que quiere decir?', [
        no('Hace calor', 'Calor sería «hot». Esta palabra empieza con «c», como «congelado».'),
        si('Hace frío'),
        no('Está nublado', 'Las nubes son «clouds». Esta habla de la temperatura.'),
      ]),
      1: q('«We need jackets because it is cold.» ¿Qué hace «because»?', [
        no('Dice cuándo', 'Cuándo se dice con «on Friday» o «today». Esta palabra explica algo.'),
        si('Da la razón: porque'),
        no('Agrega otra cosa: y', '«Y» es «and». Esta responde el por qué.'),
      ]),
      2: { pistas: ['La palabra del frío empieza con «c».'] },
      3: {
        antes: [{ elige: 'Llegas a casa con frío y te quitas el abrigo. ¿Qué frase usas?', opciones: [
          no('«Put on your coat»', 'Esa es para ponerte algo. Tú te lo estás quitando.'),
          si('«Take off your coat»'),
          no('«Wear your coat»', '«Wear» es llevarlo puesto, no el momento de quitártelo.'),
        ], bien: 'Mira las tres.' }],
        despues: [{ vamos: 3, otra: 'Piénsalo como una película: «put on» es la escena en que te lo pones, «wear» es todo el rato que lo llevas y «take off» la escena en que te lo quitas.' }],
      },
      4: { pistas: ['Fíjate en las primeras palabras de cada una.'] },
      5: q('Un pantalón es uno solo. ¿Cómo se dice en inglés?', [
        no('«a trouser»', 'En español también decimos «pantalones» aunque sea uno. El inglés lo dice así siempre.'),
        si('«trousers», en plural'),
        no('«a trousers»', 'Con plural no va «a». Y esta palabra siempre es plural.'),
      ], 'Mira toda la ropa.'),
      6: { pistas: ['Una se pone encima, otra en los pies y otra en la cintura.'] },
      7: q('«Hat» y «cap» van en la cabeza. ¿Qué es un «hat»?', [
        no('Una gorra', 'La gorra es «cap». Esta tiene ala por todo alrededor.'),
        si('Un sombrero'),
        no('Una bufanda', 'La bufanda va en el cuello y es «scarf».'),
      ]),
      8: q('«Raincoat» junta «rain» y «coat». ¿Qué es?', [
        no('Un paraguas', 'El paraguas es «umbrella» y se sostiene con la mano. Este se pone.'),
        si('Un impermeable'),
        no('Una chaqueta para el sol', '«Rain» no es sol: es lluvia.'),
      ]),
      9: { pistas: ['Una es para los dedos, otra para caminar y otra para el cuello.'] },
      10: q('Compras dos pares de medias. ¿Cómo lo dices?', [
        no('«two socks»', 'Eso son dos medias sueltas, una sola pareja. ¿Qué palabra cuenta parejas?'),
        si('«two pairs of socks»'),
        no('«two pair socks»', 'Faltan piezas: el plural de «pair» y la palabra que une con las medias.'),
      ]),
      11: { pistas: ['Van de la cintura hacia abajo.'] },
      12: {
        antes: [{ elige: '¿Cómo crees que se dice «una camisa azul»?', opciones: [
          no('«a shirt blue»', 'Así se dice en español, con el color al final. El inglés lo pone en otro lugar.'),
          si('«a blue shirt»'),
          no('«a blues shirt»', 'El color no cambia en inglés, ni siquiera en plural.'),
        ], bien: 'El orden es al revés que en español. Mira.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como una etiqueta pegada antes del producto: primero lees «blue» y luego sabes qué cosa es azul.' }],
      },
      13: { pistas: ['Primero el color, luego la prenda correcta.'] },
      14: q('«Red boots.» ¿Por qué no lleva «a»?', [
        no('Porque «red» empieza con consonante', 'Eso decidiría entre «a» y «an», no si va o no.'),
        si('Porque son varias botas'),
        no('Porque los colores nunca llevan «a»', '«A blue sweater» sí lleva. El problema es otro.'),
      ]),
      15: q('«She takes a white scarf.» ¿Qué lleva ella?', [
        no('Una camisa blanca', 'La camisa es «shirt». Mira la última palabra.'),
        si('Una bufanda blanca'),
        no('Una bufanda negra', 'Negro es «black». Mira el color justo antes de la prenda.'),
      ]),
      16: q('«A white shirt, pink shorts and brown shoes.» ¿De qué color es la pantaloneta?', [
        no('Blanca', 'El blanco va con la prenda que le sigue: la camisa.'),
        si('Rosada'),
        no('Café', 'El café va con los zapatos, que vienen después de él.'),
      ]),
      17: { pistas: ['El color está justo antes de la prenda.'] },
      18: { pistas: ['Primero va el color.'] },
      19: q('«Rain» es lluvia. ¿Cómo crees que se dice «está lluvioso»?', [
        no('«Is rainy»', 'En inglés el sujeto no se quita. ¿Qué falta al comienzo?'),
        si('«It is rainy»'),
        no('«It has rain»', 'Es traducir «hay lluvia». El clima en inglés se dice con «It is».'),
      ]),
      20: { pistas: ['«Wind» es viento.'] },
      21: q('«It is cool and windy.» ¿Cómo está el día?', [
        no('Muy caliente y sin viento', '«Cool» no es caliente: es fresco.'),
        si('Fresco y con viento'),
        no('Frío y lluvioso', 'Lluvioso sería «rainy». Mira la palabra que viene de «wind».'),
      ]),
      22: {
        antes: [{ elige: 'Ordena de menos a más calor: «warm», «cold», «hot», «cool». ¿Cuál va de segunda?', opciones: [
          no('«warm»', 'Esa ya es tibia, casi caliente. Antes viene una más fresca.'),
          si('«cool»'),
          no('«hot»', 'Esa es la más caliente: va de última.'),
        ], bien: 'Míralo como un termómetro.' }],
        despues: [{ vamos: 22, otra: 'Como el agua de la ducha: «cold» recién abierta, «cool» empezando, «warm» agradable y «hot» quemando.' }],
      },
      23: { pistas: ['Mira las dos palabras de cada frase.'] },
      24: { pistas: ['Ordénalas de frío a calor.'] },
      25: q('«I do not pack my skirt.» ¿La falda va en la maleta?', [
        no('Sí, va', 'Mira lo que hay antes de «pack». ¿Qué hace el «do not»?'),
        si('No, se queda en casa'),
        no('Va, pero sin empacar', 'O va en la maleta o no va. El «do not» decide.'),
      ]),
      26: q('«I do not pack shorts or sandals.» ¿Qué pasa con las sandalias?', [
        no('Sí van: «or» las salva', 'Con «do not», el «or» suma otra cosa a la lista de lo que no va.'),
        si('Tampoco van'),
        no('Van solo si no hay pantaloneta', 'No es una elección entre las dos. Lee el «do not» del comienzo.'),
      ]),
      27: { pistas: ['Busca «do not» antes de cada cosa.'] },
      28: q('Cuentas cómo te vistes. ¿Qué palabra va al final?', [
        no('«first»', 'Esa abre: es lo primero.'),
        no('«then»', 'Esa va en el medio: luego.'),
        si('«finally»'),
      ]),
      29: { antes: [{ solo: 'cero', di: 'First es primero, then es luego, after that es después de eso y finally es por último.' }] },
      30: q('Mamá pregunta «What is the weather like?». ¿Qué quiere saber?', [
        no('Qué te gusta del clima', '«Like» aquí no es gustar: con «What is… like?» se pregunta cómo es algo.'),
        si('Cómo está el clima'),
        no('Si quieres salir', 'No pregunta por ti. Pregunta por el cielo.'),
      ]),
      31: q('«My little brother gets dressed slowly.» ¿Cómo se viste?', [
        no('Rápido', 'Rápido sería «quickly». «Slowly» es lo contrario.'),
        si('Despacio'),
        no('Con ropa pequeña', '«Little» es de su hermano, no de la ropa. Mira la última palabra.'),
      ]),
      32: { pistas: ['Mira cuál es pregunta y cuál lleva «Do not».'] },
      33: q('¿Cuál está bien escrita?', [
        no('«She wear a skirt»', 'Con «she» el verbo cambia. ¿Qué le falta?'),
        no('«She wears a trousers»', '«Trousers» ya es plural: la «a» sobra.'),
        si('«She wears a blue skirt»'),
      ]),
      34: { pistas: ['Revisa la «s» del verbo y el orden del color.'] },
      35: q('Mensaje: «It is very cold. Wear a warm coat.» ¿Qué quiere decir?', [
        no('Quítate el abrigo', 'Eso sería «take off». El mensaje pide algo puesto.'),
        si('Vístete abrigado'),
        no('Ponte pantaloneta', 'Con mucho frío nadie te pediría eso. ¿Qué prenda nombra?'),
      ]),
      36: { pistas: ['Hace mucho sol: ¿qué tapa la cabeza?'] },
      37: { pistas: ['Busca lo que te tapa del agua.'] },
    },
    final: { elige: 'Para cerrar: viajas a una ciudad fría y lluviosa. ¿Qué escribes en tu lista?', opciones: [
      no('«It is cold. I pack shorts and a sandals.»', 'La pantaloneta no sirve con frío y «sandals» es plural: sin «a».'),
      si('«It is cold and rainy. I pack a black raincoat and two pairs of gloves.»'),
      no('«Is cold. I pack a raincoat black.»', 'Falta el «It» del clima y el color va antes de la prenda.'),
    ], bien: 'El clima con «It is», el color antes y la ropa justa: ya empacas en inglés.' },
    nota: '«Trousers» y «jumper» son más de Inglaterra; en Estados Unidos se dice «pants» y «sweater». Las pronunciaciones son aproximadas.',
  };
})();
