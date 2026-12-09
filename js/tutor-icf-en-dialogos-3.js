// Clase con tutor de icf-en-dialogos-3 (reaccionar a sentimientos, planes con going to y will, estar de acuerdo y «so do I»).
// Errores típicos de un hispanohablante: «I am agree», «I'm boring» por aburrido, «I will to go», «so I am» copiado del español.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-3'] = {
    saludo: 'Hoy tu curso organiza un viaje y vas a **reaccionar** en inglés: alegrarte, lamentar, proponer planes y decir si estás de acuerdo. Tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Para juntar plata, el curso hace una «fair». ¿Qué es?', [
        no('Algo justo', '«Fair» también es justo, pero aquí es un evento para juntar plata. ¿Dónde venden cosas los estudiantes?'),
        si('Una feria'),
        no('Una fiesta de cumpleaños', 'No celebran a nadie. Montan puestos y venden.'),
      ], 'Las cosas del paseo.'),
      2: q('En la reunión, Sara «suggested» ir al desierto. ¿Qué hizo?', [
        no('Sugirió que no fueran', '«Suggested» no niega nada. ¿Qué hace alguien que tira una idea en una reunión?'),
        si('Lo propuso'),
        no('Lo prohibió', 'Prohibir sería otra palabra. Ella está ofreciendo una idea.'),
      ], 'Los verbos para hacer planes.'),
      4: q('«I am disappointed with the trip.» ¿Cómo se siente?', [
        no('Emocionado', 'Emocionado es «excited». «Disappointed» llega cuando algo salió peor de lo esperado.'),
        si('Decepcionado'),
        no('Desapareció', 'Se parece a «disappear», pero habla de un sentimiento, no de irse.'),
      ], 'Más palabras de ánimo.'),
      6: q('«I have a test tomorrow and I didn\'t study.» ¿Cómo se siente?', [
        no('Happy', '¿Alguien está feliz con una prueba sin estudiar?'),
        si('Worried'),
        no('Tired', 'Cansado es por esfuerzo o sueño. Aquí lo que pesa es lo que viene mañana.'),
      ], 'Nombra lo que siente el otro.'),
      8: q('Tu amigo dice «My dog is ill». ¿Qué respondes?', [
        no('Congratulations!', 'Felicitar va con algo bueno. ¿Es buena esa noticia?'),
        si('I\'m sorry to hear that'),
        no('Sounds great!', 'Eso acepta un plan. Aquí nadie propone nada.'),
      ], 'La reacción va con el sentimiento.'),
      11: {
        antes: [{ elige: 'Un amigo dice «My bag is very heavy». ¿Qué le dices?', opciones: [
          no('What a pity', 'Lamentar sirve si ya no hay nada que hacer. Aquí puedes hacer algo por él.'),
          si('Let me help you'),
          no('Have a nice day', 'Eso se dice cuando alguien se va. Él tiene un problema ahora mismo.'),
        ], bien: 'Cada noticia tiene su reacción.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un buen amigo: si le cuentas algo triste, te acompaña; si ganaste algo, te abraza; si cargas mucho, te ayuda; si te vas, te dice «que te vaya bien».' }],
      },
      13: q('«Hugo was nervous before the play. Ana told him a joke. After that, he felt calm.» ¿Qué oración prueba el cambio?', [
        no('Ana told him a joke', 'Es lo que pasó, pero no dice cómo se sintió él.'),
        si('After that, he felt calm'),
        no('Hugo was nervous before the play', 'Eso es cómo estaba antes. Buscas el sentimiento nuevo.'),
      ], 'Antes, después y la prueba.'),
      15: q('«I\'m going to visit my aunt on Sunday.» ¿Qué es?', [
        no('Una promesa del momento', 'Una promesa nace ahí mismo, con «will». Esta suena a algo pensado antes.'),
        si('Un plan ya decidido'),
        no('Una sugerencia', 'Sugerir sería «what about...». Aquí no le pregunta a nadie.'),
      ], 'Planes y promesas.'),
      18: q('«On Monday we chose the songs. Tomorrow we will sing.» ¿Qué ya pasó?', [
        no('Cantar', 'Fíjate en «will»: eso todavía no llega.'),
        si('Escoger las canciones'),
        no('Las dos cosas', 'Una lleva pasado y la otra futuro. Mira los verbos.'),
      ], 'Cada hecho tiene su momento.'),
      20: q('Tu amigo dice «I love pizza». Tú también. ¿Qué dices?', [
        no('So I am', 'Se parece al «yo también» del español, pero en inglés el orden y el verbo cambian. ¿Qué verbo usó él?'),
        si('So do I'),
        no('Neither do I', 'Esa es para cuando la frase niega. Él dice que le encanta.'),
      ], 'De acuerdo o prefiero otra cosa.'),
      22: q('Proponen pizza. Alguien dice «I\'d prefer chicken». ¿Apoya?', [
        no('Sí, porque también habla de comida', 'Hablar del mismo tema no es apoyar. ¿Seguiría con la pizza?'),
        si('No: propone otra cosa'),
        no('Sí, porque es amable', 'Puede ser amable y aun así no estar de acuerdo. Mira lo que prefiere.'),
      ], 'Apoya o prefiere otra cosa.'),
      24: q('«"Let\'s paint it yellow," suggested Iris. "No way," replied Beto.» ¿De quién es la idea del amarillo?', [
        no('De Beto', 'Beto respondió. Mira quién «suggested».'),
        si('De Iris'),
        no('De los dos', 'Uno propone y el otro se niega. No es de ambos.'),
      ], 'El nombre va pegado al verbo de decir.'),
      26: q('«She was scared of the dog.» ¿Qué palabra dice lo mismo que «scared»?', [
        no('Proud', 'Orgulloso es otro sentimiento. ¿Qué sientes frente a un perro bravo?'),
        si('Afraid'),
        no('Happy', 'Eso es lo contrario de lo que se siente con un perro que asusta.'),
      ], 'El sentimiento con otras palabras.'),
      28: q('Frase falsa: «They travel by boat». El texto dice «They go by train». ¿Qué detalle cambió?', [
        no('El día', 'No se habla de días en esas dos frases. Mira cómo viajan.'),
        si('El transporte'),
        no('Quiénes viajan', 'En las dos son «they». El cambio está en otra parte.'),
      ], 'La falsa cambia un detalle.'),
      30: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I am agree with you', 'En español decimos «estoy de acuerdo», pero en inglés «agree» ya es el verbo: sobra algo.'),
          no('I\'m boring in this class', 'Así dirías que tú aburres a los demás. ¿Es eso lo que quieres decir?'),
          si('I agree with you'),
        ], bien: 'Los tropiezos más comunes al reaccionar.' }],
        despues: [{ vamos: 30, otra: 'Con «boring» y «bored» piensa en una película: la película es la que aburre (-ing) y tú eres quien se aburre (-ed).' }],
      },
      31: { antes: [{ solo: 'cero', di: 'Truco: después de «will» y de «I\'d rather» el verbo va **solo**, sin nada en medio.' }] },
      32: q('Alguien dice «I can swim». Tú también. ¿Qué dices?', [
        no('So do I', 'El «do» copia otro verbo. ¿Qué verbo pequeño usó él?'),
        si('So can I'),
        no('Me can too', 'No existe así. «Yo también» en inglés repite el verbo pequeño de la otra persona.'),
      ], 'El auxiliar justo.'),
      33: { pistas: ['Mira el verbo pequeño de la frase: «I\'m» esconde uno.', 'Empieza por «So», luego ese verbo y al final «I».'] },
      34: q('«I lost my job yesterday.» ¿Qué respuesta es natural?', [
        no('Congratulations!', 'Felicitar va con logros. ¿Perder el trabajo es un logro?'),
        no('Sounds great!', 'Eso acepta un plan. Aquí te cuentan una mala noticia.'),
        si('Oh no, I\'m so sorry'),
      ], 'La emoción de quien habla manda.'),
    },
    final: { elige: 'Para cerrar: «I\'m not going to the party. I\'m too tired.» Tú tampoco irás. ¿Qué dices?', opciones: [
      no('So am I', 'Esa sirve si la frase dice que sí. Mira el «not».'),
      no('Congratulations!', 'No hay ningún logro. Él te cuenta que está cansado.'),
      si('Neither am I'),
    ], bien: 'Emoción, plan y auxiliar: ya reaccionas como alguien que escucha.' },
    nota: 'Las reacciones son las más comunes. En una charla real hay muchas otras formas de alegrarse o lamentar.',
  };
})();
