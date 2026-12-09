// Clase con tutor de icf-en-dialogos-2 (cortesía: pedir, ofrecer, dar permiso, «Do you mind?», gracias, quejas y disculpas).
// Errores típicos de un hispanohablante: «Do you mind?» respondido con «yes» para dar permiso, «I'm afraid» como miedo, «please» ante unas gracias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-2'] = {
    saludo: 'Hoy estás en una tienda de ropa y vas a hablar con **cortesía** en inglés: pedir, ofrecer, dar permiso y responder a unas gracias o a una queja. Tú apuestas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My shirt has a hole.» ¿Qué le pasa a la camisa?', [
        no('Tiene un color nuevo', 'Nada habla de colores. «Hole» es algo que no debería estar en la tela.'),
        si('Tiene un hueco'),
        no('Está completa', 'Si estuviera completa, no se quejaría. «Hole» es un problema.'),
      ], 'Las cosas y la gente de la tienda.'),
      2: q('«I didn\'t expect a gift.» ¿Qué quiere decir «expect»?', [
        no('Esperar en la fila', 'Esperar en fila es «wait». «Expect» es otra clase de espera: en la cabeza.'),
        si('Contar con que algo pase'),
        no('Explicar', 'Explicar es «explain». Este verbo se parece, pero habla de una sorpresa.'),
      ], 'Lo que hacen quien vende y quien compra.'),
      4: q('«These boots are expensive.» ¿Cómo son las botas?', [
        no('Baratas', 'Barato es «cheap». ¿Por qué alguien diría esto con cara de susto?'),
        si('Caras'),
        no('Grandes', 'El tamaño sería «big». «Expensive» habla del precio.'),
      ], 'Cómo está alguien o cómo es algo.'),
      6: q('Pisas sin querer a alguien en el bus. ¿Qué dices después?', [
        no('Excuse me', 'Esa se dice antes, para llamar la atención o pedir paso. Ya pisaste: ¿qué toca ahora?'),
        si('Sorry'),
        no('Thank you', 'No tienes nada que agradecer. Le hiciste daño a alguien.'),
      ], 'Cuatro palabras de cortesía.'),
      8: q('«Could you help me, please?» ¿Qué hace esta persona?', [
        no('Ofrece ayuda', 'Ofrecer sería «Would you like...?». Aquí ella necesita algo.'),
        si('Pide un favor'),
        no('Pide permiso', 'Pedir permiso es para algo que va a hacer ella. Aquí quiere que tú hagas algo.'),
      ], 'La cortesía tiene fórmulas fijas.'),
      11: {
        antes: [{ elige: '«Do you mind if I open the window?» Quieres dejarla. ¿Qué dices?', opciones: [
          no('Yes, I do', 'Mira la pregunta: «mind» es molestar. Si dices que sí, ¿qué estás diciendo?'),
          si('No, not at all'),
          no('Yes, please', 'Suena amable, pero con «mind» un «yes» dice que te molesta.'),
        ], bien: 'Esta es al revés de lo que parece.' }],
        despues: [{ vamos: 11, otra: 'Piensa en «¿te molesta si me siento?». Si quieres que se siente, respondes «no, para nada». En inglés pasa igual: la pregunta es por la molestia.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Recuerda: «mind» es molestar. Para **dar** permiso tienes que decir que **no** te molesta.' }] },
      13: q('«Can I get you a taxi?» ¿Quién va a hacer la acción?', [
        no('Tú: te piden que consigas el taxi', 'Fíjate en «I» y en «you»: ¿quién consigue y para quién?'),
        si('Quien habla: te ofrece conseguirlo'),
        no('El taxista', 'El taxista no habla aquí. Mira quién es «I».'),
      ], 'Quién hace la acción y qué busca la frase.'),
      15: q('«Can I sit here?» — «I\'m afraid it\'s taken.» ¿Puede sentarse?', [
        no('Sí, la persona solo tiene miedo', '«I\'m afraid» aquí no habla de miedo. Suaviza algo. Mira «it\'s taken».'),
        si('No: el puesto está ocupado'),
        no('Sí, pero con cuidado', 'Nada dice «con cuidado». «Taken» es que alguien ya lo tomó.'),
      ], 'Hay que leer la respuesta completa.'),
      17: q('Un cliente dice «Thank you so much!». ¿Qué respondes?', [
        no('Please', '«Please» sirve para pedir. Él te está dando las gracias.'),
        si('You\'re welcome'),
        no('That\'s all right', 'Esa es más para cuando alguien se disculpa. Aquí te agradecen.'),
      ], 'Escoge según lo que el otro siente.'),
      20: q('Tu amiga va a cantar en un escenario. ¿Qué le dices antes?', [
        no('Congratulations', 'Felicitar va después, cuando ya lo logró. Todavía no sube al escenario.'),
        si('Good luck'),
        no('My pleasure', 'Eso responde a unas gracias. Ella no te agradeció nada.'),
      ], 'Primero nombra la situación.'),
      22: q('Un párrafo empieza «Then a sad child came in». ¿Qué trabajo hace?', [
        no('Presenta el lugar', 'El lugar ya se presentó antes. Este trae algo que pasó.'),
        si('Cuenta un caso'),
        no('Cierra la historia', 'Un cierre trae la despedida. Este apenas empieza algo.'),
      ], 'Cada párrafo hace un trabajo.'),
      24: q('«He sang and whistled while he worked.» ¿Qué pasa con «estaba de buen ánimo»?', [
        no('Está escrito', 'Busca «good mood» en la oración: no está.'),
        si('Se deduce'),
        no('No aparece', 'Hay pistas fuertes: cantar y silbar. ¿Qué te dicen de su ánimo?'),
      ], 'Escrito, deducido o ausente.'),
      26: q('«The room is quiet.» ¿Qué palabra dice lo mismo?', [
        no('Quite', 'Se parece en la forma, pero «quite» es bastante. No te guíes por cómo se ve.'),
        si('Calm'),
        no('Loud', 'Esa es lo contrario: ruidoso.'),
      ], 'Por el sentido, no por el parecido.'),
      28: q('Frase falsa: «Ana pays in cash». El texto dice «Ana pays by card». ¿Qué detalle cambió?', [
        no('La persona', 'En las dos es Ana. Busca otra cosa.'),
        si('La forma de pagar'),
        no('El precio', 'No se habla de cuánto. Mira cómo paga.'),
      ], 'La frase falsa cambia un detalle.'),
      30: {
        antes: [{ elige: 'Te ofrecen «Some tea?». ¿Cuál es la respuesta correcta para aceptar?', opciones: [
          no('Yes, I like', 'Es la traducción de «sí, me gusta», pero aquí te ofrecen. ¿Qué fórmula acepta?'),
          si('Yes, please'),
          no('You\'re welcome', 'Esa responde a unas gracias. Aquí nadie te agradeció.'),
        ], bien: 'Estos son los tropiezos más comunes.' }],
        despues: [{ vamos: 30, otra: 'Cada situación tiene su llave, como las llaves de una casa: la de las gracias no abre la puerta de la disculpa, aunque se parezcan.' }],
      },
      32: q('«Shall I close the door?» ¿Quién la va a cerrar?', [
        no('Tú: te lo piden', 'Pedir sería «Could you...?». Aquí el «I» es quien habla.'),
        si('Quien pregunta: ofrece hacerlo'),
        no('Nadie: pregunta si se puede', 'Pedir permiso sería «Can I...?». «Shall I» suena a ofrecer.'),
      ], 'Misma puerta, distinto protagonista.'),
      34: q('«I\'m so sorry, I broke your glass.» ¿Qué respondes?', [
        no('You\'re welcome', 'Esa es para unas gracias. Aquí te piden perdón.'),
        si('Don\'t worry, it\'s OK'),
        no('Yes, you broke it', 'Repite «broke» y no calma a nadie. Ella necesita que la tranquilices.'),
      ], 'La trampa: una fórmula de otra situación.'),
      36: { pistas: ['Te piden un favor porque estás molestando.', 'Acepta y, como fuiste tú quien molestó, pide disculpas.'] },
    },
    final: { elige: 'Para cerrar: en la tienda un cliente pregunta «Do you mind if I try this jacket on?». ¿Qué respondes?', opciones: [
      no('Yes, I mind', 'Eso dice que te molesta: el cliente no se la podría medir.'),
      si('Of course not, go ahead'),
      no('Yes, please', 'Suena amable, pero con «mind» un «yes» niega el permiso.'),
    ], bien: 'Situación, quién actúa y su fórmula: ya hablas con cortesía.' },
    nota: 'Las fórmulas de cortesía cambian según el país y la confianza. Aquí van las más comunes y neutras.',
  };
})();
