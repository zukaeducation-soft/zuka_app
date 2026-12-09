// Clase con tutor de icf-en-modales-1 (have to, don't have to, mustn't y should en un club deportivo).
// Los errores son los típicos de un hispanohablante: confundir «don't have to» con prohibir, «should to», «Does she has to».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-1'] = {
    saludo: 'Hoy vas a leer las reglas de un club deportivo y a medir **cuánto obliga** cada frase: si manda, si prohíbe, si deja escoger o si aconseja. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('En un club te piden tu «member card». ¿Qué crees que es?', [
        no('Una tarjeta de crédito', 'Nadie te cobra en la puerta. «Member» dice quién pertenece al club. ¿Qué te identifica como parte de él?'),
        si('El carné de socio'),
        no('Una tarjeta de recuerdo', 'Te la piden para dejarte entrar, no para guardarla. ¿Qué muestra que eres del club?'),
      ], 'Estas son las palabras del club.'),
      1: q('En la piscina un letrero dice «Wet floor». ¿Qué te avisa?', [
        no('Que la piscina está llena', 'No habla del agua de la piscina. «Floor» es donde pones los pies.'),
        no('Que hay flores mojadas', '«Floor» suena parecido a flor, pero es un falso amigo. ¿Qué pisas al caminar?'),
        si('Que el piso está mojado'),
      ], 'Las cosas del club y sus lugares.'),
      3: q('«Stay» suena un poco a «estar». ¿Qué crees que quiere decir en «Stay near the pool»?', [
        no('Estar en la piscina nadando', 'Fíjate en «near»: habla de distancia, no de meterse. ¿Qué haces si no te mueves de un sitio?'),
        si('Quedarse'),
        no('Parar de nadar', 'Parar es otra palabra. «Stay» es no irse del lugar.'),
      ], 'Los verbos del club.'),
      4: q('«Everybody can use the café.» ¿Quiénes pueden usar la cafetería?', [
        no('Solo los socios', 'Busca la palabra que dice quiénes. ¿Dice «members» o dice otra cosa?'),
        si('Todos'),
        no('Nadie', 'Para prohibir haría falta un «not». ¿Ves alguno?'),
      ], 'Dos palabras más que hacen falta.'),
      6: q('«Rule» y «advice» se parecen. ¿Qué diferencia crees que tienen?', [
        no('Son lo mismo', 'Piensa en «no fumar en el bus» y «duerme más». ¿Pesan igual si no las cumples?'),
        si('Una se cumple a la fuerza y la otra se puede seguir o no'),
        no('«Advice» es más fuerte', 'Un aviso suena serio en español, pero «advice» no es aviso: es un falso amigo. ¿Qué te da un amigo cuando te preocupa algo?'),
      ], 'Cada expresión de hoy tiene su fuerza.'),
      8: q('¿Cómo dirías «ella tiene que cocinar»?', [
        no('She have to cook', 'Con una sola persona el verbo suele llevar -s. ¿Pasa lo mismo aquí?'),
        si('She has to cook'),
        no('She has to cooks', 'La -s va una sola vez, en la primera palabra. Lo que sigue va sin cambios.'),
      ], 'Mira cómo cambia con he, she e it.'),
      10: {
        antes: [{ elige: '«You don\'t have to cook today.» ¿Qué te están diciendo?', opciones: [
          no('Que está prohibido cocinar', 'Si quisieran prohibir, usarían otra palabra. Aquí solo niegan la obligación. ¿Puedes cocinar si quieres?'),
          si('Que no hace falta, pero puedes'),
          no('Que tienes que cocinar mañana', 'No dice nada de mañana. Fíjate en el «don\'t»: le quita algo a «have to».'),
        ], bien: 'Esta es la trampa más famosa de la lección.' }],
        despues: [{ vamos: 10, otra: 'Piensa en el uniforme del colegio un viernes de jean: no hace falta llevarlo, pero nadie te castiga si vas con él. Eso es muy distinto a que te lo prohíban.' }],
      },
      12: q('Un amigo te dice «You should sleep early». ¿Qué es eso?', [
        no('Una orden que tienes que cumplir', 'Nadie te castiga si no lo haces. ¿Es la regla de alguien o la opinión de un amigo?'),
        si('Un consejo: deberías'),
        no('Algo que ya hiciste', 'No habla del pasado. Te sugiere algo para esta noche.'),
      ], 'Así se aconseja en inglés.'),
      15: {
        antes: [{ elige: 'Ordena de lo prohibido a lo obligatorio. ¿Cuál va justo después de «mustn\'t»?', opciones: [
          no('Have to', 'Esa es la más fuerte hacia el otro lado: obliga. Busca la que está en medio y no obliga a nada.'),
          si('Don\'t have to'),
          no('Should', 'Should ya empuja un poco hacia hacerlo. Busca la que te deja totalmente libre.'),
        ], bien: 'Mira la escala completa.' }],
        despues: [{ vamos: 15, otra: 'Imagina un semáforo con cuatro luces: rojo, no pases; blanco, haz lo que quieras; amarillo, mejor hazlo; verde fuerte, tienes que pasar ya.' }],
      },
      16: q('«Nurses have to wash their hands.» ¿Qué parte de la oración dice cuánto obliga?', [
        no('«Nurses», quienes lo hacen', 'Si cambias «nurses» por «players», ¿cambia la fuerza? Busca lo que va antes de la acción.'),
        no('«Wash their hands», la acción', 'La acción dice qué se hace, no qué tan obligatorio es. Mira lo que va antes de ella.'),
        si('«Have to»'),
      ], 'Más palabras para medir oraciones.'),
      18: q('Un letrero de cine dice «Babies don\'t have to buy tickets». ¿Qué pasa con los bebés?', [
        no('No pueden entrar', 'Nada dice que no entren. Habla de la boleta. ¿Les prohíbe algo o les quita una obligación?'),
        no('Tienen que comprar boleta', 'Mira el «don\'t»: niega algo. ¿Qué niega?'),
        si('Entran sin pagar boleta'),
      ], 'Lee quién, qué fuerza y qué acción.'),
      19: q('«Borrow» aparece en un letrero de biblioteca. ¿Qué crees que quiere decir?', [
        no('Borrar', 'Falso amigo: se parece a borrar, pero en una biblioteca, ¿qué haces con los libros?'),
        si('Pedir prestado'),
        no('Comprar', 'En la biblioteca no se compra. Te llevas el libro y lo devuelves.'),
      ], 'Más palabras de letreros.'),
      21: q('Alguien dice «I am thirsty». ¿Qué le pasa?', [
        no('Tiene treinta años', 'Suena parecido a «thirty», pero no es número. ¿Qué te pasa después de correr al sol?'),
        si('Tiene sed'),
        no('Tiene hambre', 'Hambre es otra palabra de la lista. Esta se calma con agua.'),
      ], 'Primero entiende qué le pasa a la persona.'),
      22: q('Tu amigo dice «I have a cold». ¿Qué consejo le sirve?', [
        no('You should go swimming', 'Con gripa, ¿meterse al agua fría lo ayuda o lo empeora?'),
        si('You should stay home'),
        no('You have to run', 'Eso es una orden, no un consejo, y correr no cura la gripa.'),
      ], 'Un buen consejo responde al problema.'),
      24: q('Regla: hay que lavarse las manos. «Pedro didn\'t wash.» ¿Pasa Pedro?', [
        no('Sí, porque no lleva comida', 'No llevar comida está bien, pero falta revisar lo obligatorio. ¿Lo cumplió?'),
        si('No, no cumplió lo obligatorio'),
        no('Sí, lavarse es solo un consejo', 'Mira la regla: dice que hay que hacerlo. ¿Un consejo se dice así?'),
      ], 'Así se comparan los datos con las reglas.'),
      25: q('«She has no towel.» ¿Qué dice de ella?', [
        no('Que tiene una toalla', 'Fíjate en «no» antes de la cosa. ¿Tiene o le falta?'),
        si('Que no tiene toalla'),
        no('Que no quiere la toalla', 'No habla de lo que quiere. Dice lo que lleva.'),
      ], 'Palabras para leer los casos.'),
      26: { antes: [{ solo: 'cero', di: 'Revisa a cada persona dos veces: primero si cumple lo **obligatorio**, después si hace algo **prohibido**. Solo entra quien pasa las dos.' }] },
      27: q('¿Cómo preguntarías «¿Marta tiene que venir?»', [
        no('Marta has to come?', 'En español basta el tono, pero en inglés una pregunta pide un ayudante al principio.'),
        no('Does Marta has to come?', 'Vas bien con el ayudante. Pero ¿cuántas veces hace falta la -s?'),
        si('Does Marta have to come?'),
      ], 'Así se pregunta con have to.'),
      29: q('¿Cómo se dice «mi primo no tiene que correr»?', [
        no('My cousin doesn\'t has to run', 'La -s ya está en el ayudante. ¿Hace falta otra vez?'),
        si('My cousin doesn\'t have to run'),
        no('My cousin don\'t have to run', 'El primo es uno solo. ¿Qué forma lleva el ayudante con he o she?'),
      ], 'Se arma por pedazos, en orden.'),
      30: { pistas: ['Empieza por quién: «Our teacher».', 'Una sola persona y negación: el ayudante lleva la -s y lo que sigue no.'] },
      31: q('«___ my cousins have to come?» ¿Qué va al principio?', [
        no('Does', 'Cuenta: ¿«my cousins» es una persona o varias?'),
        si('Do'),
        no('Has', 'Para preguntar se usa un ayudante, no «has». Y además, ¿cuántos primos son?'),
      ], 'La forma depende de quién se habla.'),
      33: q('¿Cuál de estas está bien escrita?', [
        no('You should to sleep', 'En español decimos «deberías dormir», sin nada en medio. En inglés tampoco: sobra algo.'),
        no('She have to work', 'Con «she» falta la -s en el primer verbo.'),
        si('You mustn\'t shout'),
      ], 'Cuatro errores que se repiten mucho.'),
      35: {
        antes: [{ elige: 'El texto dice «Welcome, Tom!». No dice «Tom is new». ¿Qué pasa con «Tom acaba de llegar»?', opciones: [
          no('Lo dice el texto', 'Busca «new» en el texto: no está. Entonces no está escrito.'),
          si('Se deduce'),
          no('No aparece', 'Hay una pista: ¿a quién se le da la bienvenida, sino a alguien que llega?'),
        ], bien: 'Son tres casos. Míralos.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: nadie te dijo que llueve, pero lo deduces. Si no hay paraguas ni nada, no puedes afirmarlo.' }],
      },
      37: q('Un aviso dice «No need to book». ¿Qué frase dice lo mismo?', [
        no('You have to book', 'Eso obliga. El aviso dice «no need»: no hace falta. ¿Obliga o libera?'),
        no('You mustn\'t book', 'Eso prohíbe reservar. El aviso no te prohíbe nada, solo te quita el trabajo.'),
        si('You don\'t have to book'),
      ], 'Primero la fuerza del aviso, luego la opción.'),
      38: { pistas: ['«Do not use» no te deja escoger.', 'De las cuatro expresiones, busca la que está arriba de la escala.'] },
    },
    final: { elige: 'Para cerrar: en un museo, la entrada es libre los domingos y no se pueden tomar fotos. ¿Qué letrero es correcto?', opciones: [
      no('You mustn\'t pay on Sundays. You don\'t have to take photos.', 'Las fuerzas quedaron al revés: pagar no está prohibido y las fotos no son opcionales.'),
      si('You don\'t have to pay on Sundays. You mustn\'t take photos.'),
      no('You should pay on Sundays. You have to take photos.', 'Eso aconseja pagar y obliga a tomar fotos. ¿Es lo que quiere el museo?'),
    ], bien: 'Obligar, liberar, prohibir y aconsejar: ya mides cualquier regla.' },
    nota: 'La pronunciación se escribe como suena en español («jaf tu», «shud»): es aproximada.',
  };
})();
