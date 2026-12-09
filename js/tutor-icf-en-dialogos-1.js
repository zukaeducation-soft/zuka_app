// Clase con tutor de icf-en-dialogos-1 (preguntas y respuestas: palabra que pregunta, auxiliar que se repite, la hora y quién habla).
// Errores típicos de un hispanohablante: preguntar solo con el tono, «half past two» como 1:30, responder repitiendo palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-1'] = {
    saludo: 'Hoy vas a contestar en inglés como lo haría una persona de verdad: en el paradero, en el colegio, en la tienda. Antes de cada explicación, tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Un compañero te pisa sin querer y dice «Sorry!». ¿Qué le respondes para tranquilizarlo?', [
        no('Excuse me', 'Esa se dice antes de pedir algo o pasar entre la gente. Él no te está pidiendo paso.'),
        si('Don\'t worry'),
        no('How are you?', 'Eso es un saludo. Él necesita saber que no pasa nada.'),
      ], 'Saludar, pedir paso y tranquilizar.'),
      2: q('Llueve y llegas con los zapatos «wet». ¿Cómo están?', [
        no('Secos', 'Secos es lo contrario. ¿Qué le hace la lluvia a tus zapatos?'),
        si('Mojados'),
        no('Nuevos', 'Nuevo es «new». «Wet» habla de agua.'),
      ], 'Las cosas de la historia.'),
      4: q('«I forgot my umbrella.» ¿Qué le pasó?', [
        no('Perdió la sombrilla en el bus', 'Perder es «lose». «Forgot» viene de «forget».'),
        si('Olvidó la sombrilla'),
        no('Encontró la sombrilla', 'Encontrar es «find». Aquí la sombrilla se quedó en casa.'),
      ], 'Lo que hace la gente de la historia.'),
      6: q('«The bus arrives at half past two.» ¿A qué hora llega?', [
        no('A la 1:30', 'Es la trampa de muchos: «half past» es media hora después, no antes.'),
        si('A las 2:30'),
        no('A las 2:00', 'Eso sería «two o\'clock». «Half past» le suma algo.'),
      ], 'La hora se dice distinto en inglés.'),
      8: q('¿Cómo preguntarías «¿te gusta el café?»?', [
        no('You like coffee?', 'En español la pregunta se hace con el tono. En inglés hace falta un verbo pequeño adelante.'),
        si('Do you like coffee?'),
        no('Like you coffee?', 'Cambiar el verbo de puesto solo sirve con «is», «are» o «can». Con los demás entra un ayudante.'),
      ], 'Así se arma una pregunta en inglés.'),
      10: q('«When is the party?» ¿Qué respuesta trae el dato pedido?', [
        no('At my house', 'Eso responde a «where». Esta pregunta pide otra clase de dato.'),
        si('On Friday'),
        no('Because it is my birthday', 'Eso es una razón, la respuesta de «why».'),
      ], 'La primera palabra dice qué dato se pide.'),
      13: q('«Can you swim?» ¿Cuál es la respuesta corta correcta?', [
        no('Yes, I do', '«Do» no estaba en la pregunta. ¿Qué verbo pequeño la abrió?'),
        no('Yes, you can', 'Te preguntan a ti: si respondes, hablas de ti mismo.'),
        si('Yes, I can'),
      ], 'El auxiliar de la pregunta vuelve.'),
      16: {
        antes: [{ elige: '«How long is the film?» ¿Qué dato te piden?', opciones: [
          no('Qué tan larga es la cinta, en metros', '«Long» es largo, pero con una película habla de tiempo, no de metros.'),
          si('Cuánto dura'),
          no('A qué hora empieza', 'La hora la pide «what time». «How long» es otra cosa.'),
        ], bien: 'Mira qué dato pide cada comienzo.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un formulario: cada casilla pide algo distinto (fecha, nombre, edad). La primera palabra de la pregunta te dice qué casilla llenar.' }],
      },
      18: q('«Why don\'t you stay for lunch?» ¿Qué es?', [
        no('Una pregunta por la razón', 'Empieza con «why», pero nadie espera un «because». ¿Te ofrecen algo?'),
        si('Una invitación'),
        no('Un pedido de ayuda', 'No te piden que hagas algo por ellos. Te ofrecen un plan.'),
      ], 'Invitar o pedir un favor.'),
      20: q('«"I\'m hungry," says Rosa. "Me too," answers Juan.» ¿Quién dice «Me too»?', [
        no('Rosa', 'Rosa habló primero. Mira el nombre pegado a la segunda frase.'),
        si('Juan'),
        no('Los dos', 'Cada frase tiene su verbo de decir y su nombre.'),
      ], 'Las comillas y quién habla.'),
      22: {
        antes: [{ elige: '«How much is the ticket?» ¿Cuál responde?', opciones: [
          no('The ticket is blue', 'Repite «ticket», pero ¿te dice cuánto cuesta?'),
          si('Twenty thousand pesos'),
          no('I have a ticket', 'Repite palabras y cuenta otra cosa. Te piden un precio.'),
        ], bien: 'Repetir no es responder.' }],
        despues: [{ vamos: 22, otra: 'Como cuando preguntas «¿a qué hora es el partido?» y te dicen «el partido es muy bueno». Usó tu palabra, pero no te dio lo que buscabas.' }],
      },
      25: q('«Camilo has a kite and a book. He flies it.» ¿Qué es «it»?', [
        no('El libro', 'Prueba: ¿un libro se hace volar?'),
        si('La cometa'),
        no('Camilo', 'Camilo es «he», el que actúa. «It» es lo que vuela.'),
      ], 'He, she e it reemplazan nombres.'),
      27: q('Pregunta: «Why can\'t Marta hear?». ¿Qué párrafo buscas?', [
        no('El que dice dónde está', 'Dónde está responde a «where». Esta pregunta pide un motivo.'),
        si('El que habla de ruido'),
        no('El que trae la hora', 'La hora responde a «when». «Why» busca una causa.'),
      ], 'Lee solo el comienzo de cada párrafo.'),
      29: q('«I am glad to see you.» ¿Qué palabra dice lo mismo que «glad»?', [
        no('Angry', 'Esa voltea la idea: estarías bravo de verlo.'),
        si('Happy'),
        no('Sad', 'Triste también voltea la idea. ¿Cómo te sientes al ver a un amigo?'),
      ], 'Prueba cada opción en la oración.'),
      31: q('Frase falsa: «The café is open». El texto dice «The café is closed on Sundays». ¿Sirve como prueba?', [
        no('No: no repite la palabra «open»', 'Para desmentir no hace falta repetir: hace falta decir lo contrario.'),
        si('Sí: dice lo contrario'),
        no('No: habla de otro tema', 'Habla del mismo café. Mira si trae la palabra opuesta.'),
      ], 'Muchas frases falsas son lo contrario.'),
      33: q('«Are you tired?» ¿Cuál está bien contestada?', [
        no('Yes, I do', 'La pregunta no empezó con «do». ¿Qué verbo la abrió y cómo se dice con «I»?'),
        si('Yes, I am'),
        no('Yes, I are', '«Are» va con «you». Con «I» ese verbo cambia de forma.'),
      ], 'Los tropiezos más comunes.'),
      34: { antes: [{ solo: 'cero', di: 'Ve diálogo por diálogo: subraya el **primer verbo** de la pregunta y mira si la respuesta lo repite.' }] },
      35: q('Te preguntan «What do you do?». ¿Qué te están preguntando?', [
        no('Qué estás haciendo ahora', 'Eso sería «What are you doing?». Esta pregunta va más allá del momento.'),
        si('En qué trabajas'),
        no('Qué vas a hacer mañana', 'No hay «will» ni «tomorrow». Esta es una pregunta de siempre.'),
      ], 'Preguntas que no se traducen palabra por palabra.'),
      37: q('«Is this seat free?» ¿Qué responderías tú?', [
        no('Yes, it costs nothing', '«Free» aquí no es gratis. ¿De qué está hablando alguien que quiere sentarse?'),
        si('Yes, sit down'),
        no('Yes, I am free on Saturday', 'Repite «free», pero habla de tu tiempo libre. Ella pregunta por la silla.'),
      ], 'Escoge lo que diría una persona de verdad.'),
      39: { pistas: ['«Why don\'t we...» no espera un «because».', 'Es un plan: se acepta o se dice que no.'] },
    },
    final: { elige: 'Para cerrar: en el paradero te preguntan «Does this bus go to the centre?». ¿Qué respondes?', opciones: [
      no('Yes, it goes', 'Casi: pero la respuesta corta repite el verbo pequeño de la pregunta.'),
      no('The bus is red', 'Repite «bus», pero no dice si va o no.'),
      si('Yes, it does'),
    ], bien: 'Primera palabra, auxiliar y respuesta natural: ya contestas como en una charla de verdad.' },
    nota: 'Se trabajan respuestas cortas y frases fijas. En una charla real hay más formas de contestar.',
  };
})();
