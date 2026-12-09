// Clase con tutor de icf-en-palabras-1 (mercado, comida, a/an/some, precios, pedir en un restaurante). Errores de
// hispanohablante: «How many» para el precio, «a orange», «I like» por «quisiera», «Can I has».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-1'] = {
    saludo: 'Hoy vamos de mercado en inglés: la comida, cuánto comprar, cuánto cuesta y cómo pedir en un restaurante. Tú adivinas antes de cada explicación.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Tu mamá escribe una «shopping list». ¿Qué es?', [
        no('Una lista de tiendas para visitar', 'No es de lugares. «Shopping» es hacer compras: ¿qué anotas antes de ir?'),
        si('La lista del mercado'),
        no('El recibo de lo que ya pagaste', 'El recibo llega después. Esta se escribe antes de salir.'),
      ], 'Mira las palabras del lugar.'),
      1: q('«We do not need sugar.» ¿Compras azúcar?', [
        no('Sí, la necesitamos', 'Fíjate en «do not» antes del verbo: ¿qué hace con «need»?'),
        si('No: no la necesitamos'),
        no('Sí, pero poca', 'No dice cantidad. El «do not» niega toda la necesidad.'),
      ]),
      2: q('«The market is busy.» ¿Cómo está el mercado?', [
        no('Cerrado', 'Cerrado sería «closed». «Busy» habla de la gente.'),
        si('Lleno de gente'),
        no('Ocupado en otra cosa, sin atender', 'Es la traducción literal de «ocupado», pero un lugar «busy» es otra cosa. ¿Cómo se ve un mercado a mediodía?'),
      ]),
      3: { pistas: ['Una es de tiempo y dos dicen lo que se hace.'] },
      4: q('«Rice» suena «rais». ¿Qué es?', [
        no('Risa', 'Suena parecido a «risa», pero es comida. Piensa en lo que va con el pollo.'),
        si('Arroz'),
        no('Ración', 'No es una cantidad: es un alimento blanco en granos.'),
      ]),
      5: { pistas: ['Una se hornea, otra se cocina en olla y otra la pone la gallina.'] },
      7: q('«Carrot» suena «kérot». ¿Qué crees que es?', [
        no('Carro', 'Suena parecido, pero estamos en el mercado. Es una verdura naranja.'),
        si('Zanahoria'),
        no('Caramelo', 'Es dulce a veces, pero sale de la tierra y es naranja.'),
      ]),
      8: { pistas: ['Una es una fruta roja pequeña; las otras dos salen de la tierra.'] },
      9: q('La lista dice «a bag of beans». ¿Qué compras?', [
        no('Una bolsa vacía', 'La bolsa viene con algo adentro. ¿Qué dice después de «of»?'),
        si('Una bolsa de fríjoles'),
        no('Fríjoles sueltos, los que quieras', 'La lista dice cuánto: una bolsa. No es a tu gusto.'),
      ]),
      10: q('«A glass of milk.» ¿Qué es «glass» aquí?', [
        no('Vidrio', '«Glass» también es vidrio, pero aquí mide una bebida. ¿En qué tomas leche?'),
        si('Un vaso'),
        no('Una botella', 'Botella es «bottle». Esto es lo que usas en la mesa.'),
      ]),
      11: { pistas: ['Mira el primer pedazo de cada renglón: número, bolsa o vaso.'] },
      12: { antes: [{ solo: 'cero', di: 'Lee de a pedazos: primero el número o el recipiente, después la cosa. Solo eso compras.' }] },
      13: q('¿Cómo dices «una cebolla»: «a onion» o «an onion»?', [
        no('«a onion»', 'Dilo en voz alta: dos vocales chocan. ¿Qué agrega el inglés para separarlas?'),
        si('«an onion»'),
        no('«some onion»', '«Some» es para varias o para algo sin contar. Es una sola cebolla.'),
      ]),
      14: { pistas: ['Mira la palabra de antes y si la fruta termina en «s».'] },
      15: {
        antes: [{ elige: '¿Qué va con «sugar», que no se cuenta?', opciones: [
          no('«a sugar»', 'No dices «un azúcar» en el mercado. ¿Se pueden contar los granos uno a uno?'),
          no('«an sugar»', 'Además empieza con consonante. Pero el problema es otro: ¿se cuenta?'),
          si('«some sugar»'),
        ], bien: 'Dos preguntas lo deciden. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una caja de huevos: los cuentas uno por uno (a, an). La leche la mides en vasos: no cuentas «una leche», dices «algo de» (some).' }],
      },
      16: q('«___ apple pie.» ¿«A» o «an»?', [
        no('«a», porque «pie» empieza con p', 'Lo que manda es la palabra que va justo después del hueco. ¿Cuál es?'),
        si('«an», porque sigue «apple»'),
        no('«some», porque es un pastel', 'Es un solo pastel. Solo falta decidir entre las dos para una cosa.'),
      ]),
      17: { pistas: ['Cuenta y escucha el primer sonido.'] },
      18: { pistas: ['Revisa el número y el sonido con que empieza.'] },
      19: q('¿Cómo crees que se pregunta el precio en inglés?', [
        no('«How many is it?»', '«Many» es para contar cosas: cuántas. El precio no se cuenta así.'),
        si('«How much is it?»'),
        no('«What cost?»', 'Le faltan piezas. El inglés usa dos palabras fijas para preguntar cuánto.'),
      ]),
      20: { pistas: ['Una de las palabras de precio quiere decir que cuesta poco.'] },
      21: { antes: [{ solo: 'cero', di: 'Cuando alguien entrega algo, en inglés dice «Here you are»: aquí tienes. Y el precio se pide con «How much».' }] },
      22: {
        antes: [{ elige: '«The bread costs nine thousand pesos.» ¿Cuánto vale el pan?', opciones: [
          no('Novecientos pesos', '«Thousand» no es cien. ¿Cuántos ceros tiene mil?'),
          si('Nueve mil pesos'),
          no('Noventa mil pesos', 'Noventa sería «ninety». Aquí dice «nine».'),
        ], bien: 'Mira cómo se leen los miles.' }],
        despues: [{ vamos: 22, otra: 'Es como leer un billete: el número grande te dice cuántos billetes de mil necesitas. «Nine thousand» son nueve billetes de mil.' }],
      },
      23: q('«The mangoes ___ cheap.» ¿«Is» o «are»?', [
        no('«is», porque es un precio', 'Fíjate en el sujeto: ¿cuántos mangos son?'),
        si('«are»'),
        no('Ninguno: no lleva verbo', 'En inglés toda oración lleva verbo. Solo falta escoger según cuántos son.'),
      ]),
      24: { pistas: ['Busca la palabra del número antes de «thousand».'] },
      25: { pistas: ['«Eight» es ocho.'] },
      26: q('En el restaurante, ¿cuál es la forma más cortés de pedir sopa?', [
        no('«I want soup»', 'Se entiende, pero suena brusco, como «quiero sopa ya». Hay una forma más suave.'),
        si('«I would like soup, please»'),
        no('«I like soup»', 'Eso dice que te gusta la sopa en general, no que la estás pidiendo.'),
      ]),
      27: q('«They sit at a small table.» ¿Qué hacen?', [
        no('Se paran junto a una mesa grande', 'Pararse es «stand». Y «small» no es grande.'),
        si('Se sientan en una mesa pequeña'),
        no('Ponen una mesa pequeña', 'Poner es «put». «Sit» es lo que haces con el cuerpo en una silla.'),
      ]),
      28: q('«Rice with chicken. No salad.» ¿Qué te traen?', [
        no('Arroz, pollo y ensalada', 'Mira la palabra «No» antes de la ensalada: ¿qué hace?'),
        si('Arroz con pollo, sin ensalada'),
        no('Solo ensalada', 'La ensalada es justo la que se quita. «With» une el arroz y el pollo.'),
      ]),
      29: { pistas: ['«No» quita una comida; «with» la acompaña.'] },
      30: { pistas: ['Busca «please» y la expresión de quisiera.'] },
      31: q('«Put the cheese in the fridge.» ¿Dónde va el queso?', [
        no('En la alacena', 'La alacena es «cupboard», para lo seco. El queso necesita frío.'),
        si('En la nevera'),
        no('En la mesa', 'La mesa es «table». ¿Dónde se guarda lo que se daña con el calor?'),
      ]),
      32: { pistas: ['Mira la última palabra de cada oración.'] },
      33: q('Preguntas el precio de los mangos. ¿Cuál está bien?', [
        no('«How much is the mangoes?»', 'Los mangos son varios. ¿Qué forma del verbo va con varios?'),
        si('«How much are the mangoes?»'),
        no('«How much the mangoes are?»', 'En la pregunta el verbo va antes de la cosa, no al final.'),
      ]),
      34: q('Quieres que te den agua. ¿Cuál pregunta está bien?', [
        no('«Can I has water, please?»', 'Después de «can» el verbo no cambia por la persona. ¿Cómo queda?'),
        si('«Can I have water, please?»'),
        no('«Can I to have water, please?»', 'Después de «can» no va «to». El verbo va solo.'),
      ]),
      35: { antes: [{ solo: 'cero', di: 'Orden fijo: «How much», luego el verbo, luego la cosa. Las zanahorias son varias: piensa qué verbo pide eso.' }], pistas: ['Las zanahorias son varias.'] },
      36: { pistas: ['Empieza con «Can I» y el verbo va sin «s».'] },
      37: {
        antes: [{ elige: '«I would like» y «I like» se parecen. ¿Qué es «I would like»?', opciones: [
          no('Me gusta', 'Esa es la otra. «Would» le da un tono de pedir algo ahora.'),
          si('Quisiera'),
          no('Me gustaba antes', '«Would» no habla del pasado aquí: suaviza un pedido.'),
        ], bien: 'Mira los tres pares que confunden.' }],
        despues: [{ vamos: 37, otra: '«I like pizza» es tu gusto de siempre, como decir que eres hincha de un equipo. «I would like pizza» es lo que pides hoy en la mesa.' }],
      },
      38: { pistas: ['Busca «would», «favourite» y «not».'] },
      39: q('«It is a white drink. It comes from a cow.» ¿Qué es?', [
        no('water', 'El agua se bebe, sí, pero ¿es blanca y viene de la vaca?'),
        no('bread', 'El pan es comida, no se bebe.'),
        si('milk'),
      ]),
      40: { pistas: ['Amarillo, dulce y le gusta al mico.'] },
      41: { pistas: ['Las dos palabras que preguntan cuánto, y una sola piña.'] },
    },
    final: { elige: 'Para cerrar: en la tienda quieres dos naranjas y preguntar cuánto valen. ¿Qué dices?', opciones: [
      no('«I like two orange. How many is it?»', 'Tres problemas: «like» no es pedir, dos naranjas llevan «s» y el precio no se pregunta con «many».'),
      si('«I would like two oranges, please. How much are they?»'),
      no('«Can I has two oranges? How much is they?»', 'Después de «can» el verbo no cambia, y con varias cosas va «are».'),
    ], bien: 'Pedir con cortesía, el plural y el precio: ya haces mercado en inglés.' },
    nota: '«Favourite» es la forma británica; en Estados Unidos se escribe «favorite». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
