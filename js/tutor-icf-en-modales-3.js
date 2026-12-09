// Clase con tutor de icf-en-modales-3 (la voz pasiva en una fábrica de chocolate: is, are, was, were, will be y by).
// Errores típicos de un hispanohablante: «is make», «the doors is closed», leer «by the window» como quien actúa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-3'] = {
    saludo: 'Hoy recorres una fábrica de chocolate y aprendes a contar **lo que le pasa** a algo: el cacao se tuesta, se muele, se envuelve. Tú predices y luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    pasos: {
      0: q('Dentro de la mazorca de cacao hay «beans». ¿Qué crees que son?', [
        no('Frijoles para comer', '«Beans» sí puede ser frijol, pero aquí estamos dentro del fruto del cacao. ¿De qué está hecho el chocolate?'),
        si('Los granos de cacao'),
        no('Las hojas del árbol', 'Las hojas están por fuera. Dentro de la mazorca hay algo pequeño y duro.'),
      ], 'Las palabras de la fábrica.'),
      1: q('Al final el chocolate se pone en un «mould». ¿Para qué sirve?', [
        no('Para que se dañe', 'Suena a «moho», pero es un falso amigo. ¿Qué le da su forma a una barra?'),
        si('Para darle forma'),
        no('Para hornearlo', 'Para calentar está el «oven». El «mould» es otra cosa.'),
      ], 'Las cosas de la fábrica.'),
      3: q('«Grind» es moler. ¿Cómo crees que se dice «molido»?', [
        no('Grinded', 'Este verbo no sigue la regla de -ed. Cambia por dentro, como «find, found».'),
        si('Ground'),
        no('Grind', 'Esa es la acción. Buscas lo ya hecho, y cambia de forma.'),
      ], 'Cada acción tiene su participio.'),
      4: q('«Keep» es guardar. ¿Cuál crees que es su participio?', [
        no('Keeped', 'Este es de los especiales: no lleva -ed. Piensa en «sleep, slept».'),
        si('Kept'),
        no('Keeping', 'Con -ing la acción todavía sigue. Buscas lo ya guardado.'),
      ], 'Sigue el chocolate hasta la caja.'),
      6: q('En la tienda dice «Chocolate is sold here». ¿Qué pasa con el chocolate?', [
        no('Está solo', '«Sold» se parece a «solo», pero es un falso amigo. ¿Qué se hace en una tienda?'),
        si('Se vende'),
        no('Se regala', 'Regalar es «give». En una tienda se hace otra cosa.'),
      ], 'La tienda y las reglas de la visita.'),
      7: q('«Thirty thousand bars.» ¿Cuántas barras son?', [
        no('Trescientas', '«Thousand» no es cien. Cien es «hundred». ¿Qué número es más grande?'),
        si('Treinta mil'),
        no('Trece mil', '«Thirty» y «thirteen» se confunden. Thirty termina en -ty, como las decenas.'),
      ], 'Cantidades y tiempo.'),
      9: q('«We are not sure yet.» ¿Qué dice «yet» aquí?', [
        no('Ya', 'En una oración negativa, «yet» no es «ya». ¿Están seguros, o les falta un poco para estarlo?'),
        si('Todavía'),
        no('Nunca', 'Nunca es «never». «Yet» deja abierta la puerta: quizá luego sí.'),
      ], 'Unas palabras más para el final.'),
      10: q('«My dad washes the car.» Si quieres que el carro sea el protagonista, ¿qué va primero?', [
        no('My dad', 'Así ya está: él es quien hace. El protagonista nuevo es lo que recibe.'),
        si('The car'),
        no('Washes', 'Una oración en inglés casi nunca empieza por la acción. ¿Qué cosa recibe el lavado?'),
      ], 'Quién hace y qué recibe.'),
      12: q('«The car is washed.» ¿Qué sabes de quién lo lavó?', [
        no('Que lo lavó el carro mismo', 'Un carro no se lava solo. ¿La oración nombra a alguien?'),
        si('Nada: no lo dice'),
        no('Que fue el papá', 'El papá estaba en otra oración. En esta, ¿aparece?'),
      ], 'Lo que le pasa a una cosa.'),
      14: q('«The apples ___ washed.» ¿Qué va?', [
        no('is', 'Cuenta las manzanas: ¿una o varias?'),
        si('are'),
        no('wash', 'Ya está «washed». Falta el verbo que va antes y que cambia según cuántas cosas son.'),
      ], 'La receta de la pasiva.'),
      16: {
        antes: [{ elige: '«The basket is made by hand.» ¿Qué dice «by hand»?', opciones: [
          no('Quién la hizo: una mano', 'Una mano no es una persona. ¿Dice quién, o de qué manera se hizo?'),
          si('Cómo se hizo: a mano'),
          no('Dónde está: junto a la mano', 'Nada dice que esté junto a algo. Habla de la manera de hacerla.'),
        ], bien: '«By» tiene tres trabajos. Míralos.' }],
        despues: [{ vamos: 16, otra: 'Piensa en «por» en español: «escrito por Ana» dice quién, «por correo» dice cómo y «por aquí» dice dónde. Lo que sigue decide.' }],
      },
      18: {
        antes: [{ elige: '«My uncle fixes the radio.» ¿Cuál es la pasiva?', opciones: [
          no('The radio fixes my uncle', 'Así el radio arreglaría al tío. Falta el verbo que marca que lo arreglan.'),
          no('The radio is fix by my uncle', 'Vas bien, pero después de «is» va la forma de lo ya hecho.'),
          si('The radio is fixed by my uncle'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 18, otra: 'Como cambiar la foto de perfil: la misma escena, pero ahora sale de frente el radio y el tío queda en la esquina, con «by».' }],
      },
      19: q('«My aunt makes bread.» En pasiva, ¿cómo queda el verbo?', [
        no('is maked', '«Make» es de los especiales: no lleva -ed.'),
        si('is made'),
        no('are made', 'Cuenta lo que pasa al frente: ¿«bread» es una cosa o varias?'),
      ], 'Practica con otras palabras.'),
      20: { antes: [{ solo: 'cero', di: 'Ve por cajas: primero lo que **recibe** (las puertas), luego «are» porque son varias, luego el participio y al final «by» con quien actúa.' }] },
      21: q('¿Cuál de estos «by» dice **quién** actúa?', [
        no('by the tree', 'Un árbol no hace nada aquí. Ese «by» dice dónde está algo.'),
        no('by hand', 'Eso dice la manera. Busca una persona.'),
        si('by the neighbours'),
      ], 'Para hallar quién actúa, mira lo que sigue a «by».'),
      22: q('«The sacks are brought by women.» ¿Qué es «brought»?', [
        no('Comprado', 'Comprado es «bought», casi igual. Mira la «r»: viene de «bring».'),
        si('Traído'),
        no('Roto', 'Roto es «broken». Este viene de «bring», traer.'),
      ], 'Palabras de la fábrica.'),
      24: q('Una receta dice «Finally, the juice is served». ¿Cuándo pasa eso?', [
        no('Al principio', '«First» es el comienzo. «Finally» suena a otra cosa.'),
        si('Al final'),
        no('En la mitad', 'En la mitad van «next» y «then». Esta palabra cierra.'),
      ], 'Un proceso se cuenta en orden.'),
      26: q('¿Cómo dirías «las cartas fueron enviadas»?', [
        no('The letters was sent', 'Es pasado, bien, pero cuenta las cartas.'),
        si('The letters were sent'),
        no('The letters were send', 'El pasado ya lo marca el primer verbo. El segundo va en la forma de lo hecho.'),
      ], 'La pasiva también va al pasado y al futuro.'),
      28: q('«Tomorrow the bars ___ wrapped.» ¿Qué va?', [
        no('will', '«Will» solo no alcanza: le falta un compañero antes del participio.'),
        no('are', '«Are» es de hoy. ¿Qué palabra avisa cuándo pasa?'),
        si('will be'),
      ], 'Dos preguntas: cuándo y cuántas cosas.'),
      29: q('«The pot is filled with milk.» ¿Qué le pasa a la olla?', [
        no('Se vacía', 'Fíjate en «with milk»: ¿le ponen o le quitan?'),
        si('Se llena de leche'),
        no('Se calienta', 'Calentar sería otra acción. «Filled» habla de lo que tiene adentro.'),
      ], 'Más palabras para completar.'),
      31: q('Un aviso: «Shoes ___ left outside». ¿Qué va?', [
        no('is', 'Los zapatos son dos o más. ¿Qué forma pide eso?'),
        si('are'),
        no('leave', 'Ya está «left». Falta el verbo de antes.'),
      ], 'Así se completa un aviso.'),
      32: q('Un aviso dice «Pay at the desk». ¿Dónde pagas?', [
        no('En el escritorio de tu casa', '«Desk» sí puede ser escritorio, pero estás en una tienda. ¿Dónde se paga ahí?'),
        si('En el mostrador'),
        no('En la puerta', 'Puerta es «door». «Desk» es una mesa donde atienden.'),
      ], 'Palabras de avisos.'),
      34: q('¿Cuál está bien escrita?', [
        no('The cake is make', 'Después de «is» no va la acción sin cambiar: va lo ya hecho.'),
        no('The doors is closed', 'Cuenta las puertas: ¿una o varias? El verbo de antes tiene que coincidir.'),
        si('The doors are closed'),
      ], 'Cuatro errores de la pasiva.'),
      36: q('«We are cooking lunch.» ¿Es pasiva?', [
        no('Sí, porque tiene «are»', 'Tener «are» no basta. ¿Lo que sigue es una forma con -ing o lo ya hecho?'),
        si('No: nosotros hacemos la acción'),
        no('Sí, porque habla del almuerzo', 'El almuerzo está ahí, pero va después. ¿Quién va adelante, y hace o le hacen?'),
      ], 'La pregunta clave: ¿hace o le hacen?'),
      38: q('Regla: no hay comida en el salón. «So we ate in the garden.» ¿Qué se deduce?', [
        no('Que comieron sándwiches', 'Qué comieron no aparece por ningún lado.'),
        si('Que no comieron en el salón'),
        no('Nada: no se puede deducir', 'Junta la regla y lo que hicieron. ¿Dónde no comieron?'),
      ], 'Una regla deja pistas.'),
      40: q('Aviso: «Bikes are repaired here on Saturdays». ¿Cuál dice lo mismo?', [
        no('You can buy bikes here on Saturdays', 'Comprar no es arreglar. Mira bien la acción.'),
        no('The shop is closed on Saturdays', 'Si cerraran, no arreglarían nada. Es lo contrario.'),
        si('Someone fixes bikes here on Saturdays'),
      ], 'Activa y pasiva pueden decir lo mismo.'),
      41: { pistas: ['Mira la palabra de tiempo del comienzo.', 'Son dos ventanas: busca la forma del pasado para varias.'] },
    },
    final: { elige: 'Para cerrar: «Mañana las cajas serán llevadas por los campesinos.» ¿Cuál es?', opciones: [
      no('The boxes are carried by the farmers tomorrow', 'Ese verbo es de hoy, pero la frase habla de mañana.'),
      si('The boxes will be carried by the farmers'),
      no('The farmers will be carried by the boxes', 'Quedó al revés: las cajas cargarían a los campesinos.'),
    ], bien: 'Lo que recibe al frente, be con su tiempo y el participio: ya cuentas cualquier proceso.' },
    nota: 'Solo se trabaja la pasiva con is, are, was, were y will be. Hay otras formas, como «has been made», que no entran aquí.',
  };
})();
