// Clase con tutor de icf-lc-inferir-2 (el propósito de un texto: informar, contar, instruir o convencer; la forma que lo delata,
// la parte y el todo, y el propósito disfrazado).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-2'] = {
    saludo: 'Hoy vas a descubrir **para qué** se escribió un texto, aunque no lo diga. Detrás de cada texto alguien quiere algo de ti. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una receta, una noticia y un aviso de «¡Salga ya del edificio!». ¿Qué tienen en común?', [
        no('Que los tres cuentan una historia', 'Una receta no cuenta que a alguien le pasó algo. ¿Qué busca cada uno de ti?'),
        si('Que cada uno se escribió para algo'),
        no('Nada: son textos muy distintos', 'Son distintos en forma, sí. Pero ¿alguno se escribió porque sí, sin buscar nada?'),
      ], 'Cada uno quiere algo distinto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Informar es solo dar un dato, sin pedirte nada. Si el texto te anima a ir o te cuenta una historia, ya busca otra cosa.' }] },
      3: q('Antes de leer, ves que el texto viene de un **manual** de una licuadora. ¿Para qué crees que se escribió?', [
        no('Para convencerte de comprarla', 'Si ya tienes el manual, ya la compraste. ¿Qué necesitas saber ahora?'),
        si('Para enseñarte a usarla'),
        no('Para contar la historia de la marca', 'Un manual no cuenta historias. ¿Qué tienen los manuales numerados y con órdenes?'),
      ], 'La fuente, los verbos y la forma avisan. Mira.'),
      5: q('«El parque abre de 6 a 6.» Ese texto, ¿qué busca?', [
        no('Convencerte de ir al parque', '¿Te pide algo o te anima a ir? Solo dice el horario.'),
        si('Informar: solo da un dato'),
        no('Instruirte paso a paso', 'Instruir es decir cómo se hace algo. ¿Hay pasos aquí?'),
      ], 'Cuatro propósitos para casi todo. Mira.'),
      6: { pistas: ['Para cada texto pregunta: ¿da un dato, narra algo que pasó o dice qué hacer?', 'Si alguien perdió su sombrero, eso le pasó a alguien. ¿Eso es un dato suelto o una historia?'] },
      7: {
        antes: [{ elige: '«Ayer un niño se cayó en el hueco. Hay tres huecos en la cuadra. ¡Pidamos que los tapen!» ¿Qué busca todo el texto?', opciones: [
          no('Contar lo del niño', 'Lo del niño es solo la primera parte. ¿Para qué crees que la pusieron ahí?'),
          no('Informar cuántos huecos hay', 'El dato está, pero no es el final. ¿Qué te pide la última oración?'),
          si('Convencer de pedir que los tapen'),
        ], bien: 'Las partes sirven al todo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un abogado: cuenta lo que pasó y muestra pruebas, pero todo eso es para que el juez le dé la razón. Las partes sirven a lo que busca al final.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Lee primero la última oración: casi siempre ahí se ve lo que el texto quiere. Lo demás suele estar para apoyarla.' }] },
      9: {
        antes: [{ elige: 'Un texto empieza como cuento: «Pedro siempre llegaba tarde…» y termina: «Con el reloj Tic, eso cambió. ¡Pide el tuyo!». ¿Qué es?', opciones: [
          no('Un cuento sobre Pedro', 'Un cuento no te habla a ti al final para que hagas algo. ¿Qué te pide la última frase?'),
          si('Publicidad que usa una historia'),
          no('Una noticia sobre relojes', 'Una noticia informa lo que pasó, sin pedirte comprar. ¿Qué te dice «pide el tuyo»?'),
        ], bien: 'El disfraz se cae en el final. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como un vendedor que te saluda como amigo y te pregunta por la familia: la conversación es amable, pero al final saca el catálogo. Mira hacia dónde va.' }],
      },
      11: q('Un texto da un dato sobre el dengue, dice cómo lavar los tanques y termina pidiendo que lo hagas. ¿Cuál es su propósito principal?', [
        no('Informar qué es el dengue', 'El dato está, pero es una parte. ¿Explica eso los pasos y la petición del final?'),
        si('Que la gente actúe para prevenir el dengue'),
        no('Contar la historia de un enfermo', '¿Hay algún enfermo con nombre en el texto? Nadie cuenta una historia.'),
      ], 'El propósito principal explica todas las partes. Mira.'),
    },
    final: { elige: 'Para cerrar: «Este año se perdieron 200 perros en la ciudad. Lucas encontró a Toby gracias a su placa. Ponle placa al tuyo». ¿Para qué se escribió?', opciones: [
      no('Para informar cuántos perros se pierden', 'El dato está, pero no es lo último. ¿Qué te pide el final?'),
      no('Para contar la historia de Lucas y Toby', 'La historia es una parte. ¿Para qué la usan?'),
      si('Para convencerte de ponerle placa a tu perro'),
    ], bien: 'La fuente, los verbos y sobre todo el final delatan el propósito.' },
    nota: 'Los cuatro propósitos son una guía. Hay textos que mezclan, como el humor que también critica; en el examen se busca el que explique todas las partes.',
  };
})();
