// Clase con tutor de icf-en-largo-1 (textos largos: párrafos con su tarea, mapa del texto, otras palabras y el mejor título).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-1'] = {
    saludo: 'Hoy le pierdes el miedo a los textos largos en inglés. No vas a traducir palabra por palabra: vas a saber dónde buscar. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ves un texto en inglés de cuatro párrafos y no conoces varias palabras. ¿Qué conviene hacer primero?', [
        no('Traducir palabra por palabra desde el inicio', 'Así gastas el tiempo en palabras que tal vez ni preguntan. ¿Necesitas saber cada palabra para saber de qué habla un párrafo?'),
        si('Ver qué hace cada párrafo'),
        no('Saltar al último párrafo y responder con él', 'El final cierra, pero no lo cuenta todo. ¿Y si la pregunta es sobre cómo pasó algo?'),
      ], 'Piensa en un tren. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Casi siempre el primer párrafo presenta, los del medio cuentan cómo pasó y el último **cierra**: mira hacia hoy o vuelve al comienzo.' }] },
      2: q('Te dan un texto titulado con una doctora que viaja en canoa. Antes de leerlo completo, ¿qué miras?', [
        no('Las palabras que no conoces', 'Las palabras raras asustan, pero no te dicen dónde está cada cosa. ¿Qué parte de cada párrafo te lo dice rápido?'),
        si('El título y las primeras oraciones de cada párrafo'),
        no('Las preguntas, y busco las mismas palabras', 'Las preguntas ayudan, pero muchas veces usan otras palabras que el texto. Primero necesitas un mapa.'),
      ], 'Con eso armas un mapa.'),
      3: { pistas: ['Cada párrafo tiene una tarea: viaje, herramientas, lo que hizo después.', 'Para hablar con gente lejana se usa un aparato. ¿En qué párrafo está?'] },
      4: {
        antes: [{ elige: 'El texto dice «She used to live in Cali». ¿Qué significa?', opciones: [
          no('Que está acostumbrada a vivir en Cali', 'Es el falso amigo más común: «used to» más un verbo habla de un tiempo. ¿Vive allá ahora?'),
          si('Que antes vivía en Cali y ya no'),
          no('Que usa Cali para vivir', '«Used» aquí no es «usar». Va pegado a «to live»: mira de qué tiempo habla.'),
        ], bien: 'La pregunta puede decir lo mismo con otras palabras. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir «gaseosa» en una tienda y que el letrero diga «refresco»: es lo mismo con otro nombre. Busca la idea, no el letrero.' }],
      },
      5: { pistas: ['Piensa en alguien que se rinde con algo: lo deja.', 'Busca la opción que diga que ya no lo hace.'] },
      6: q('Un texto cuenta cómo un barrio limpió su río. Una opción dice algo cierto del texto, pero solo de un párrafo. ¿Es la idea principal?', [
        no('Sí: si es cierta, sirve', 'Cierta y principal no son lo mismo. ¿Cubre lo que dicen los otros párrafos?'),
        si('No: es un detalle'),
        no('Sí, si usa palabras del texto', 'Copiar palabras no la hace principal. Mira cuánto del texto abarca.'),
      ], 'Mira cómo se separan las tres opciones.'),
      8: {
        antes: [{ elige: 'Te preguntan «Why did the factory close?», pero «close» no aparece en el texto. ¿Qué haces?', opciones: [
          no('Concluyo que el texto no lo dice', 'Que falte la palabra no quiere decir que falte la idea. ¿Hay otra forma de decir «cerrar» en inglés?'),
          si('Busco otra forma de decir cerrar en el texto'),
          no('Respondo con lo que me imagino', 'En el examen se responde con el texto, no con lo que suena lógico. La respuesta sí está, disfrazada.'),
        ], bien: 'Sigamos la pista por los párrafos.' }],
        despues: [{ vamos: 8, otra: 'Es como buscar a un amigo en una foto grupal: no buscas su nombre escrito, buscas su cara. En el texto buscas la idea, no la palabra.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«How long» pregunta **cuánto tiempo**. En el texto busca un «for» seguido de una cantidad de tiempo.' }] },
      10: q('Un texto cuenta que en un pueblo de La Guajira unas mujeres tejen mochilas con una técnica antigua. ¿Cuál sería el mejor título?', [
        no('El arte en el mundo', 'Ese título serviría para mil textos. ¿El texto habla de todo el mundo?'),
        no('Los colores del hilo', 'Eso es una parte pequeña. ¿Dice quién teje y dónde?'),
        si('Las tejedoras de un pueblo guajiro'),
      ], 'Mira cómo se descarta cada opción en el examen.'),
      12: { pistas: ['«Although» es aunque: une dos cosas que chocan.', 'Compara cuántos empezaron con cuántos terminaron.'] },
    },
    final: { elige: 'Para cerrar: un texto de tres párrafos sobre un niño que «no longer» le teme al agua desde que aprendió a nadar. ¿Mejor título?', opciones: [
      no('El agua es peligrosa', 'Va en contra del texto: él dejó de temerle. Y además es más amplio que la historia.'),
      no('Su primera clase un lunes', 'Es un detalle de un párrafo. ¿Dice qué cambió en él?'),
      si('El niño que perdió el miedo al agua'),
      no('Por qué todos deben nadar', 'El texto cuenta una historia, no da consejos a todos. Promete algo que no está.'),
    ], bien: 'Mapa de párrafos, la idea con otras palabras y un título justo: ya lees textos largos.' },
    nota: 'El mapa de párrafos es una costumbre, no una ley: a veces la idea de un párrafo no va en su primera oración.',
  };
})();
