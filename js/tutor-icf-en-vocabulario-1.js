// Clase con tutor de icf-en-vocabulario-1 (contexto, la palabra que encaja, parejas de palabras, partículas y falsos amigos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-1'] = {
    saludo: 'Hoy vas a escoger la palabra justa en inglés sin diccionario: mirando lo que la rodea y desconfiando de las que se parecen al español.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«I drink milk from a glass» y «The window is made of glass». ¿Qué pasa con «glass»?', [
        no('Significa lo mismo en las dos', 'Tomar leche de una ventana sería raro. ¿Qué cosa sostienes al tomar leche?'),
        si('Cambia de sentido: vaso en una y vidrio en otra'),
        no('Una de las dos frases está mal escrita', 'Las dos son correctas. En español también pasa: «banco» para sentarse y para guardar plata.'),
      ], 'Las palabras de alrededor deciden. Mira.'),
      2: {
        antes: [{ elige: '«It was raining, so I took my ___.» ¿Qué encaja?', opciones: [
          no('sunglasses', 'Mira lo que va antes: «raining». ¿Para qué sirven unas gafas de sol con lluvia?'),
          si('umbrella'),
          no('sing', 'Fíjate en «my»: después va una cosa tuya. ¿«Mi cantar» suena bien?'),
        ], bien: 'Mira cómo se revisan sentido y gramática.' }],
        despues: [{ vamos: 2, otra: 'Es como una pieza de rompecabezas: tiene que tener el dibujo correcto y también la forma de los bordes. Sentido es el dibujo; gramática, el borde.' }],
      },
      3: { pistas: ['Si algo está muy caliente, ¿qué haces antes de comerlo?', 'Busca una acción que tenga que ver con el tiempo, un minuto.'] },
      4: q('Quieres decir «hacer la tarea». ¿Cómo va en inglés?', [
        no('«make my homework»', 'En español todo es «hacer», pero en inglés «make» es para crear algo nuevo, como un pastel. ¿La tarea se fabrica o se realiza?'),
        si('«do my homework»'),
        no('Las dos valen igual', 'Un hablante nativo nota la diferencia de inmediato. Algunas palabras tienen su compañía fija.'),
      ], 'En inglés, cada verbo tiene su compañía.'),
      5: { antes: [{ solo: 'cero', di: 'Truco: «say» va con lo que se dice («say hello») y «tell» va con **a quién** se le dice («tell me»).' }] },
      6: q('«My grandmother looks after my little brother.» ¿Qué hace la abuela?', [
        no('Lo mira por detrás', 'Es traducir pieza por pieza: «look» y «after». Juntos dicen otra cosa. ¿Qué hace una abuela con un niño pequeño?'),
        si('Lo cuida'),
        no('Lo busca', 'Buscar sería «look for». Aquí la partícula es otra y cambia el sentido.'),
      ], 'La partícula manda. Mira.'),
      7: { pistas: ['No encuentra las llaves: ¿qué está haciendo?', 'Recuerda los verbos con partícula que acabas de ver.'] },
      8: {
        antes: [{ elige: '«Actually, I don\'t like coffee.» ¿Qué significa «actually»?', opciones: [
          no('Actualmente', 'Se parece al español, pero aquí es un falso amigo. ¿Tiene sentido «actualmente no me gusta el café» como corrección?'),
          si('En realidad'),
          no('Activamente', 'Ni la forma ni el sentido cuadran. La frase corrige algo que el otro creía.'),
        ], bien: 'Hay más disfrazadas. Mira.' }],
        despues: [{ vamos: 8, otra: 'Son como gemelos que no son la misma persona: se parecen por fuera, pero cada uno tiene su nombre. Si el sentido no encaja, desconfía del parecido.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Embarrassed» parece «embarazada», pero no tiene nada que ver con bebés. Piensa en lo que se siente al olvidar un nombre.' }] },
      10: q('«We missed the bus, so we ___ a taxi.» ¿Qué verbo encaja?', [
        no('missed', 'Esa palabra ya está antes en la oración. Copiar una palabra del texto no la hace correcta.'),
        no('made', '«Make» es fabricar. ¿Alguien fabrica un taxi para ir a casa?'),
        si('took'),
      ], 'Mira cómo el examen pone cada trampa.'),
      12: { pistas: ['Le ofrecieron un trabajo y luego hay un «but». ¿Lo aceptó?', 'Recuerda «turn down» del paso de las partículas.'] },
    },
    final: { elige: 'Para cerrar: «I was so ___ when I fell in front of the whole class.» ¿Qué completa?', opciones: [
      no('pregnant', 'Esa sería la palabra para «embarazada». ¿Tiene que ver con caerse en clase?'),
      si('embarrassed'),
      no('excited', 'Emocionado es una alegría. ¿Te alegra caerte frente a todos?'),
      no('library', 'Además del sentido, mira la gramática: después de «so» va cómo te sientes, no un lugar.'),
    ], bien: 'Contexto, compañía, partícula y desconfianza del parecido: así se escoge la palabra.' },
    nota: 'Las parejas como «make» y «do» tienen excepciones; aquí van las más comunes.',
  };
})();
