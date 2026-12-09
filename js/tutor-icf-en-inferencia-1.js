// Clase con tutor de icf-en-inferencia-1 (inferir: unir datos, leer gestos, must, might, can't y no pasarse de las pistas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-1'] = {
    saludo: 'Hoy vas a leer entre líneas en inglés, como un detective: descubrir lo que el texto no dice, pero sin inventar nada. Yo pregunto y tú buscas pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ana takes a towel and her swimsuit and leaves the house.» Nadie dice adónde va. ¿Qué puedes concluir?', [
        no('Nada: si no lo dice, no se sabe', 'A veces el texto no lo escribe, pero deja pistas. ¿Para qué se lleva una toalla y un vestido de baño?'),
        si('Que probablemente va a nadar'),
        no('Que va a la playa de Santa Marta', 'Ir a nadar sí tiene pistas, pero ¿cuál palabra dice Santa Marta? Eso ya es inventar.'),
      ], 'Eso tiene nombre. Mira.'),
      2: q('«His umbrella is wet and he is taking off his coat.» ¿Qué se deduce?', [
        no('Que tiene frío', 'Si tuviera frío, ¿se quitaría el abrigo? Mira el otro dato.'),
        si('Que afuera llueve'),
        no('Que perdió el bus', 'Nada habla de buses. ¿Qué dato puedes señalar para eso?'),
      ], 'Dos datos señalados, una idea.'),
      3: { antes: [{ solo: 'cero', di: 'Pon el dedo en cada dato del texto. Lo que infieres tiene que salir de esos datos, no de lo que te imaginas.' }] },
      4: {
        antes: [{ elige: '«Laura read the letter three times.» ¿Qué muestra ese gesto?', opciones: [
          no('Que no sabe leer bien', 'Puede ser, pero ¿por qué lees tú algo tres veces? Casi nunca es porque no sepas leer.'),
          si('Que la carta le importa mucho'),
          no('Que la carta es muy larga', 'Una carta larga se lee despacio, no tres veces. Piensa en un mensaje que esperabas con ansias.'),
        ], bien: 'Lo que alguien hace dice lo que siente.' }],
        despues: [{ vamos: 4, otra: 'Es como ver una telenovela sin sonido: nadie dice «estoy triste», pero la cara y las manos te lo cuentan. En el texto, el gesto es la cara.' }],
      },
      5: { pistas: ['¿Cuándo miras tú el reloj una y otra vez?', 'Piensa en alguien que espera algo que no llega.'] },
      6: q('«The lights are off and the car isn\'t there.» ¿Qué frase es la más justa?', [
        no('«They can\'t be out»', '«Can\'t» dice imposible. Sin luz y sin carro, ¿es imposible que hayan salido?'),
        si('«They must be out»'),
        no('«They must be at the cinema»', 'Que salieron tiene pistas fuertes. ¿Pero qué dato dice cine? Ahí basta un «quizá».'),
      ], 'Cada palabra tiene su fuerza. Mira.'),
      7: { pistas: ['La pista es muy fuerte: un almuerzo enorme.', '¿Casi seguro, quizá o imposible?'] },
      8: {
        antes: [{ elige: '«Every Sunday, Pablo bakes a cake.» ¿Qué inferencia es la más segura?', opciones: [
          no('Pablo siempre cocina para su mamá', 'La mamá no aparece y «siempre» va más allá de los domingos. ¿Qué dato la apoya?'),
          si('El domingo hay algo dulce en su casa'),
          no('Pablo nunca come pan', 'Nada habla de pan, y «nunca» es un absoluto. Desconfía de esas palabras.'),
        ], bien: 'Mira cuál no se pasa de las pistas.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un médico: con fiebre y tos dice «puede ser gripa», no «tienes la peor enfermedad». Infiere lo que las pistas aguantan, ni un paso más.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Cuando dos opciones parecen buenas, quédate con la que dice **menos** y tiene pista. Las que usan «always» o «never» casi siempre exageran.' }] },
      10: q('Marta llega a casa: la tele está prendida, hay dos tazas en la mesa y el perro está tranquilo. ¿Qué se infiere?', [
        no('Que no había nadie en casa', 'Choca con las pistas: ¿quién prendió la tele y usó las tazas?'),
        no('Que entró un ladrón', 'Asusta, pero ¿cómo estaría el perro con un desconocido adentro?'),
        si('Que alguien conocido estaba en casa'),
      ], 'Mira cómo la buena une todas las pistas.'),
      12: { pistas: ['La guardó justo antes de que él entrara. ¿Por qué el apuro?', 'Piensa en algo que escondes cuando alguien llega.'] },
    },
    final: { elige: 'Para cerrar: «Juan\'s shoes are full of mud and he is very tired.» ¿Qué frase es la más justa?', opciones: [
      no('«He must hate walking»', 'Estar cansado no dice si algo le gusta o no. ¿Qué dato apoya el odio?'),
      no('«He can\'t have been outside»', 'Barro en los zapatos dice todo lo contrario. Mira la fuerza de «can\'t».'),
      si('«He must have walked a long way outside»'),
      no('«He always walks in the rain»', '«Always» exagera: una vez con barro no es siempre.'),
    ], bien: 'Pistas señaladas, la fuerza justa y nada de absolutos: así se lee entre líneas.' },
    nota: '«Must» y «might» tienen otros usos (obligación, permiso); aquí solo se usan para lo que uno deduce.',
  };
})();
