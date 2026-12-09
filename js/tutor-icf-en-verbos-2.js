// Clase con tutor de icf-en-verbos-2 (presente continuo: am/is/are + -ing, negar, preguntar, ahora o costumbre).
// Errores de hispanohablante: «She singing» sin «is», «Do you dancing?», «I am like it», «makeing», «siting».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-2'] = {
    saludo: 'Hoy vas a contar en inglés lo que está pasando ahora mismo y a separarlo de lo que pasa siempre. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«Tomo café» y «estoy tomando café». ¿Crees que en inglés también son dos formas distintas?', [
        no('No, en inglés se dice igual', 'En español ya cambia la forma según si es costumbre o es ahora. ¿Por qué el inglés no lo marcaría?'),
        si('Sí: una para costumbre y otra para ahora'),
        no('Sí, pero solo cambia la palabra de tiempo', 'La palabra de tiempo ayuda, pero el verbo también cambia de forma.'),
      ], 'Mira la diferencia.'),
      1: { pistas: ['Busca la forma del verbo y la palabra de tiempo.'] },
      2: q('«My brother and I ___.» ¿Qué forma de «to be» va?', [
        no('«am», porque está «I» al lado', 'No mires solo la palabra más cercana: el sujeto completo es tu hermano y tú.'),
        si('«are»'),
        no('«is», porque es mi hermano', 'Tu hermano solo sería «is», pero estás tú también. ¿Cuántos son?'),
      ]),
      3: { pistas: ['Cuenta el sujeto de cada una antes de decidir.'] },
      4: q('«Dad is fixing the bicycle.» ¿Qué hace papá?', [
        no('Pinta la bicicleta', 'Pintar es «paint». «Fix» tiene que ver con herramientas.'),
        si('Arregla la bicicleta'),
        no('Monta en bicicleta', 'Montar es «ride». «Fix» es dejar algo funcionando otra vez.'),
      ]),
      5: q('«The baby is asleep.» ¿Cómo está el bebé?', [
        no('Despierto', 'Es lo contrario. Fíjate en la raíz «sleep», dormir.'),
        si('Dormido'),
        no('Llorando', 'Llorar es «cry». «Asleep» viene de «sleep».'),
      ]),
      6: { pistas: ['Busca el verbo de cada oración y recuerda su sentido.'] },
      7: {
        antes: [{ elige: 'Para decir «estoy cocinando», ¿qué piezas crees que necesitas?', opciones: [
          no('Solo «cooking»', 'En español tampoco basta «cocinando»: falta el «estoy». ¿Cuál es su pareja inglesa?'),
          si('«am» y «cooking»'),
          no('«do» y «cook»', '«Do» ayuda en las costumbres, no en lo que pasa ahora.'),
        ], bien: 'Son dos piezas. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un tren de dos vagones: el primero (am, is, are) dice quién va, y el segundo (verbo con -ing) dice qué está pasando. Sin uno de los dos, no arranca.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Es la misma regla de «to be»: «I» con am, una persona o cosa con is y varios con are.' }] },
      9: { pistas: ['Busca «am» o «is» antes de un verbo con -ing.'] },
      10: q('«Felipe and Nico ___ dancing.» ¿Qué va?', [
        no('«is», porque Nico va al lado', 'El verbo mira a todo el sujeto, no solo a la palabra vecina.'),
        si('«are»'),
        no('«do»', '«Do» no va con un verbo en -ing.'),
      ]),
      11: { pistas: ['Cuenta cuántos son en cada línea.'] },
      12: q('«Make» termina en «e». ¿Cómo crees que queda con -ing?', [
        no('«makeing»', 'Dilo en voz alta: la «e» no suena y estorba. ¿Qué le pasará?'),
        si('«making»'),
        no('«makking»', 'Doblar la consonante es para otros verbos cortos, como «sit». Aquí el cambio es otro.'),
      ]),
      13: { pistas: ['Una pierde la «e», otra dobla la «m» y otra no cambia.'] },
      14: {
        antes: [{ elige: '«Mónica is ___ a letter.» ¿Cuál va: «read», «reads» o «reading»?', opciones: [
          no('«read»', 'Después de «is» el verbo solo no dice que está pasando. Le falta algo.'),
          no('«reads»', 'La -s es de costumbre, y ya hay un «is». ¿Qué terminación pide «is»?'),
          si('«reading»'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un enchufe: «is» es el enchufe y solo encaja la clavija con -ing. La forma sola o con -s es de otro aparato, el de las costumbres.' }],
      },
      15: { pistas: ['Mira lo que está antes del hueco: is o are.'] },
      16: q('¿Cómo crees que se pregunta «¿está durmiendo el bebé?»?', [
        no('«Does the baby sleeping?»', '«Does» es para costumbres y no va con -ing. ¿Qué palabra ya está en la oración?'),
        si('«Is the baby sleeping?»'),
        no('«The baby is sleeping?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
      ]),
      17: { pistas: ['Las preguntas empiezan con «to be».'] },
      18: q('«She ___ studying.» Quieres decir que NO está estudiando. ¿Qué va?', [
        no('«doesn\'t»', 'Esa niega costumbres. Con -ing, la negación se pega a otra palabra.'),
        si('«isn\'t»'),
        no('«not is»', 'El «not» va después de «is», no antes.'),
      ]),
      19: { pistas: ['Cuenta el sujeto de cada línea.'] },
      20: q('«Is Sara baking?» Sí está horneando. ¿Qué respondes?', [
        no('«Yes, she does»', 'La pregunta empezó con «Is», no con «Does». ¿Qué palabra se repite?'),
        si('«Yes, she is»'),
        no('«Yes, she\'s»', 'Con «yes» la respuesta corta no se junta: va completa.'),
      ]),
      21: { pistas: ['Mira con qué palabra empieza la pregunta.'] },
      22: q('«Every day she ___.» ¿Cuál va: «runs» o «is running»?', [
        no('«is running»', '«Every day» habla de lo que se repite. ¿Esa forma es de ahora o de siempre?'),
        si('«runs»'),
        no('Las dos van igual', 'Cada palabra de tiempo pide su forma. Esta es de costumbre.'),
      ]),
      23: { pistas: ['Una pasa ahora y la otra es una costumbre.'] },
      24: {
        antes: [{ elige: '«He cooks on Mondays.» ¿En qué punto de la línea va?', opciones: [
          no('«right now»', 'No tiene «is» ni -ing. ¿Pasa en este instante?'),
          si('«usually»'),
          no('«in the past»', 'El verbo no termina en -ed. ¿Ya pasó?'),
        ], bien: 'Mira la línea.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Tres pistas: con -ed, ya pasó; con am, is o are y -ing, es ahora; solo o con -s, es costumbre.' }] },
      26: q('«She skates.» ¿Pasa ahora mismo?', [
        no('Sí, porque tiene -s', 'La -s sola es la marca de costumbre con «she». ¿Hay «is» delante?'),
        si('No: dice lo que hace en general'),
        no('Sí, porque no dice cuándo', 'Que no haya palabra de tiempo no la vuelve de ahora. Mira la forma.'),
      ]),
      27: { pistas: ['Busca la pareja de «to be» con un verbo en -ing.'] },
      28: q('Un párrafo empieza «And me?». ¿De quién habla?', [
        no('Del profesor', 'El profesor sería «my teacher». «Me» es otra persona.'),
        si('De quien escribe'),
        no('De un amigo', 'Un amigo sería «my friend». «Me» es yo.'),
      ]),
      29: { pistas: ['Mira cómo empieza cada uno: yo, otra persona o un saludo.'] },
      30: {
        antes: [{ elige: 'El texto dice que Valentina barre. Alguien dice: «Her brother is sweeping». ¿Qué cambió?', opciones: [
          no('Qué hace', 'La acción, barrer, es la misma. Mira la persona.'),
          si('Quién lo hace'),
          no('Cuándo lo hace', 'Las dos frases son de ahora. ¿Quién barre?'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 30, otra: 'Como revisar una foto del grupo: si alguien dice que tu primo tiene el balón, miras la foto y ves quién lo tiene de verdad. Esa imagen lo desmiente.' }],
      },
      31: { pistas: ['Busca la que dice qué está haciendo Mateo.'] },
      32: q('«Sit» y «stop» son cortos. ¿Cómo quedan con -ing?', [
        no('«siting» y «stoping»', 'Así la vocal sonaría larga. El inglés protege su sonido corto con un truco.'),
        si('«sitting» y «stopping»'),
        no('«sitng» y «stopng»', 'No se quita nada: se agrega -ing completo.'),
      ]),
      33: { pistas: ['Revisa la «e» final y las consonantes dobles.'] },
      34: q('Te gusta la pizza ahora mismo. ¿Cuál está bien?', [
        no('«I am liking pizza»', '«Like» es un gusto, no una acción que dure. No se pone en -ing.'),
        no('«I am like pizza»', 'Sobra el «am»: con «like» no se usa «to be».'),
        si('«I like pizza»'),
      ]),
      35: { pistas: ['Revisa que estén las dos piezas y que «to be» concuerde.'] },
      36: q('«Listen! Someone ___ the piano.» ¿Qué va?', [
        no('«plays»', '«Listen!» avisa que pasa en este instante. ¿Esa forma es de ahora?'),
        si('«is playing»'),
        no('«are playing»', '«Someone» es una sola persona.'),
      ]),
      37: { pistas: ['«At the moment» es ahora y «we» son varios.'] },
      38: { pistas: ['«Be quiet!» avisa que pasa ahora; «the children» son varios.'] },
    },
    final: { elige: 'Para cerrar: tu hermano siempre juega fútbol los sábados, pero hoy está estudiando. ¿Cuál lo dice bien?', opciones: [
      no('«He is playing football on Saturdays, but today he studies»', 'Las formas quedaron cruzadas: la costumbre lleva la -s y lo de hoy lleva «is» con -ing.'),
      si('«He plays football on Saturdays, but today he is studying»'),
      no('«He plays football on Saturdays, but today he studying»', 'Casi. A lo de hoy le falta una pieza antes del -ing.'),
    ], bien: 'Costumbre con la -s, lo de ahora con «is» y -ing: ya distingues los dos presentes.' },
    nota: '«Lie», acostarse, también es «mentir»: las dos dan «lying». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
