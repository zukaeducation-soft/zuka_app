// Clase con tutor de icf-en-gramatica-2 (palabras pequeñas: lugar, tiempo, cantidad, conectores, pronombres y cómo se preguntan).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: traducir palabra por palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-2'] = {
    saludo: 'Hoy vas con las palabras pequeñas del inglés: in, on, for, much, so, them… Son cortas, pero cambian todo. Yo pregunto antes y tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('En una finca de café: «The coffee plants grow in the shade of banana trees.» ¿Qué será «shade»?', [
        no('Sol', 'Piensa en un árbol de banano con sus hojas grandes: ¿qué hay debajo de ellas cuando el día está brillante?'),
        si('Sombra'),
        no('Sede', 'Se parece un poco en las letras, pero en una finca no hay oficinas bajo los bananos. Mira dónde crecen las matas.'),
      ], 'Vamos con las cosas de la finca.'),
      1: q('Un letrero dice «Visitors: bring a hat and comfortable shoes». ¿A quién le habla?', [
        no('A los trabajadores de la finca', 'Ellos ya viven ahí. ¿Quién llega de afuera y necesita que le digan qué traer?'),
        si('A la gente que viene a conocer la finca'),
        no('A los vendedores de sombreros', '«Hat» aparece en el letrero, pero como algo que se trae. ¿Quién lo trae?'),
      ], 'Ahora las palabras de quienes visitan.'),
      3: q('«After the harvest, they dry the beans in the sun.» ¿Qué hacen con los granos?', [
        no('Los riegan', 'Al sol no se riega nada; el sol hace lo contrario con lo mojado. ¿Qué le pasa a la ropa al sol?'),
        si('Los secan'),
        no('Los venden', 'Vender es otro verbo, «sell». Aquí el sol tiene un trabajo. ¿Cuál?'),
      ], 'Los verbos que vas a encontrar en el texto.'),
      5: q('«This coffee is very bitter: add some sugar.» ¿Cómo es el café?', [
        no('Dulce', 'Si ya fuera dulce, ¿para qué echarle azúcar?'),
        si('Amargo'),
        no('Barato', 'El precio no se arregla con azúcar. ¿Qué arregla el azúcar en un café?'),
      ], 'Palabras de cómo, cuándo y cuánto.'),
      6: q('«Most people drink coffee in the morning.» ¿Qué dice «most people»?', [
        no('Toda la gente', '«All» sería toda. ¿Conoces a alguien que no tome café?'),
        no('Muy poca gente', 'Eso sería «few people». «Most» se parece a «más». ¿Más o menos de la mitad?'),
        si('La mayoría de la gente'),
      ], 'Unas pocas más y quedas listo.'),
      8: q('«The phone is ___ the bag.» Tienes que abrir el bolso para sacarlo. ¿Qué palabra va?', [
        no('on', 'Esa es para lo que va encima, como un libro sobre la mesa. ¿El celular está encima del bolso?'),
        si('in'),
        no('under', 'Esa es debajo. Si estuviera debajo, ¿tendrías que abrir el bolso?'),
      ], 'Las palabras pequeñas de lugar.'),
      9: { antes: [{ solo: 'cero', di: 'En español «en» sirve para todo: en la mesa, en el bolso. En inglés no: dentro es una palabra y encima es otra.' }] },
      10: {
        antes: [{ elige: 'Mi cumpleaños es el 5 de mayo. ¿Cómo dices «en mayo»?', opciones: [
          no('«on May»', '«On» va con un día concreto, como un lunes o una fecha. ¿Mayo es un día?'),
          no('«at May»', '«At» es para un punto pequeño, como una hora. Un mes es mucho más grande.'),
          si('«in May»'),
        ], bien: 'De lo más grande a lo más pequeño. Mira.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una dirección: el país es una caja grande (in), la calle es una superficie (on) y tu puerta es un punto (at). Con el tiempo pasa igual: mes, día, hora.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Atajo: mes o año con **in**, un día o una fecha con **on**, una hora con **at**.' }] },
      12: q('«I studied English ___ two years.» ¿Qué palabra va?', [
        no('during', 'En español diríamos «durante dos años», pero en inglés esa palabra va con un evento, como un partido. ¿Dos años es un evento?'),
        si('for'),
        no('from', 'Esa necesita su pareja: de un punto a otro. Aquí no hay un punto de llegada.'),
      ], 'Lo que viene después decide. Mira.'),
      13: { pistas: ['Después del hueco viene un número de días.', 'Recuerda cuál de las cuatro mide cuánto dura algo.'] },
      15: q('¿Cómo dices «mucha agua» en inglés?', [
        no('«many water»', 'Esa va con lo que se cuenta, como tres manzanas. ¿Dirías «tres aguas» para medir agua?'),
        si('«much water»'),
        no('«a few water»', 'Además de que es poca, esa también es para cosas que se cuentan una por una.'),
      ], 'Hay palabras que cuentan y otras que miden.'),
      16: { pistas: ['¿Puedes decir «dos leches»? ¿Y «dos huevos»?', 'Una casilla es para algo que no se cuenta y la otra para algo que sí.'] },
      17: q('¿Cuál de estas palabras en inglés NO se cuenta?', [
        no('«chair»', 'Puedes decir «two chairs», dos sillas. Prueba el truco del número con las otras.'),
        no('«egg»', '«Three eggs» suena bien: tiene plural. ¿Cuál no aguanta un número delante?'),
        si('«rice»'),
      ], 'La prueba del número. Mira.'),
      19: {
        antes: [{ elige: '«It was raining, ___ we stayed at home.» ¿Qué palabra une las dos ideas?', opciones: [
          no('because', 'Esa trae la causa. Mira el orden: la lluvia ya es la causa, y lo que sigue es lo que pasó después.'),
          si('so'),
          no('although', 'Esa anuncia una sorpresa. ¿Quedarse en casa con lluvia sorprende?'),
        ], bien: 'Cada palabra que une tiene su oficio.' }],
        despues: [{ vamos: 19, otra: 'Piensa en fichas de dominó: «so» es la ficha que cae después; «because» señala la que la empujó; «although» es la ficha que no se cayó aunque la empujaron.' }],
      },
      20: { pistas: ['Estar cansado y terminar la carrera: ¿se esperaba?', 'Busca la palabra que une dos ideas que chocan.'] },
      21: q('«We stayed inside ___ it was very cold.» ¿Qué va?', [
        no('so', 'Esa trae un resultado. ¿El frío es lo que pasó después de quedarse adentro?'),
        no('or', 'Esa sirve para escoger entre dos cosas. Aquí no se escoge nada.'),
        si('because'),
      ], 'Lee las dos ideas por separado. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Pregunta qué hace la segunda idea con la primera: si es lo que pasó después, es resultado; si explica, es causa; si choca, es sorpresa.' }] },
      23: q('«I have two cats. Please feed ___.» ¿Qué palabra va?', [
        no('it', 'Esa reemplaza a uno solo. ¿Cuántos gatos son?'),
        no('they', 'Esa son varios, sí, pero los que hacen la acción. Aquí los gatos reciben la comida.'),
        si('them'),
      ], 'Para no repetir, el inglés usa pronombres.'),
      25: q('Un texto de cuatro párrafos y la pregunta «What can you buy?». ¿Dónde buscas?', [
        no('Releo todo desde el principio', 'Funciona, pero gasta mucho tiempo. ¿Qué parte de cada párrafo te dice de qué habla?'),
        si('En el párrafo que empieza hablando del mercado'),
        no('En el último, que siempre tiene la respuesta', 'El último cierra, pero no lo trae todo. Une lo que pide la pregunta con el tema de cada párrafo.'),
      ], 'El comienzo de cada párrafo es un letrero.'),
      27: q('Tienes que cambiar «bitter» sin cambiar la idea. ¿Qué opción sirve?', [
        no('«sweet»', 'Cabe en la oración, pero dice lo contrario. ¿Contaría lo mismo?'),
        si('«not sweet»'),
        no('«cold»', 'Habla de temperatura, no de sabor. ¿Un café frío es amargo por eso?'),
      ], 'Prueba cada opción en el hueco. Mira.'),
      29: {
        antes: [{ elige: 'El texto dice «The market opens only on weekends». La frase es «The market opens every day». ¿Qué la desmiente?', opciones: [
          no('La palabra «market»', 'Esa está en las dos: muestra que hablan de lo mismo, no que se contradicen.'),
          si('La palabra «only»'),
          no('Nada, las dos dicen lo mismo', 'Fíjate: ¿los fines de semana son todos los días?'),
        ], bien: 'Busca el mismo tema y la palabra que voltea la idea.' }],
        despues: [{ vamos: 29, otra: 'Es como revisar un recibo: buscas el mismo producto y comparas el precio. Primero encuentras el tema; después, la palabrita que no cuadra.' }],
      },
      30: { pistas: ['La frase falsa habla de la noche. Busca la oración del texto que también habla de la noche.', 'Si hay gente caminando, ¿está vacío?'] },
      31: q('Un estudiante escribe «Although it rained, but we played». ¿Qué falla?', [
        no('Nada, está perfecto', 'En español a veces se dice «aunque llovió, pero jugamos», y suena mal. En inglés sobra algo.'),
        si('Sobra una de las dos palabras que contrastan'),
        no('Falta un «so»', 'No hay resultado que unir. El problema es que hay contraste repetido.'),
      ], 'Los tropiezos más comunes. Mira.'),
      32: { pistas: ['¿Los libros se cuentan?', 'Una hora es un punto en el reloj.'] },
      33: q('«This is the girl ___ won the race.» ¿Qué va?', [
        no('which', 'Esa se usa con cosas. ¿La niña es una cosa?'),
        no('where', 'Esa es para lugares. ¿La niña es un lugar?'),
        si('who'),
      ], 'Parejas que el examen pone juntas.'),
      34: { antes: [{ solo: 'cero', di: 'Mira la palabra de antes del hueco: si es una persona, un lugar o una cosa, eso decide qué palabra va.' }] },
      35: q('«There were ___ people at the concert, so we got good seats.» ¿Qué va?', [
        no('a lot of', 'La gramática está bien, pero lee el final: con mucha gente, ¿consigues buenos puestos?'),
        no('little', 'Esa es para lo que no se cuenta. ¿«People» se cuenta?'),
        si('few'),
      ], 'Gramática y sentido, las dos. Mira.'),
      37: { pistas: ['«Wasn\'t» ya niega.', 'En inglés no se niega dos veces: busca la palabra que no lleva «no».'] },
    },
    final: { elige: 'Para cerrar: «I lived in Pasto ___ three years, ___ I know the city well.» ¿Qué pareja completa?', opciones: [
      no('during / because', '«Three years» es una duración, no un evento. Y conocer la ciudad es lo que pasó después, no la causa.'),
      si('for / so'),
      no('for / although', 'La primera va bien. Pero vivir allá y conocerla bien, ¿es una sorpresa?'),
      no('in / so', 'Antes de una cantidad de años no va la de los meses. ¿Qué palabra mide cuánto dura algo?'),
    ], bien: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.' },
    nota: 'Las reglas de in, on, at y de contar o medir tienen excepciones; aquí van las que más salen.',
  };
})();
