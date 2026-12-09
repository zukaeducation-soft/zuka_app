// Clase con tutor de icf-lc-literario-1 (texto literario: narrador y autor, personajes por sus actos, el cambio del cuento,
// el narrador que sabe poco). Antes de cada explicación, el estudiante predice qué muestra el cuento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-1'] = {
    saludo: 'Hoy vas a leer un cuento por dentro: quién lo cuenta, cómo son sus personajes y qué cambia de principio a fin. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ayer llovió en Medellín» y «La lluvia recorrió el barrio buscando a Rosa». ¿En qué se diferencian?', [
        no('En nada: las dos hablan de lluvia', 'El tema se parece, pero ¿la lluvia de verdad puede buscar a alguien?'),
        si('Una informa algo real y la otra inventa un mundo'),
        no('La segunda es una noticia más larga', 'Una noticia cuenta hechos que pasaron. ¿Pasó de verdad que la lluvia buscara a Rosa?'),
      ], 'Eso que inventa un mundo con palabras es la literatura.'),
      2: {
        antes: [{ elige: 'Un señor de 80 años escribe un cuento que empieza: «Tengo siete años y hoy perdí un diente». ¿Quién cuenta?', opciones: [
          no('El señor de 80 años', 'Él escribió el libro, sí. Pero ¿quién dice «tengo siete años»?'),
          si('Un niño inventado por el autor'),
          no('Nadie: es una descripción', '«Tengo» y «perdí» están en primera persona. Alguien habla de sí mismo.'),
        ], bien: 'Autor y narrador no son lo mismo. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como un actor que hace de villano: el actor puede ser amable, pero el villano no. El autor es el actor; el narrador es el papel que interpreta.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si quien cuenta dice «yo», «mi» o «me», está dentro de la historia. Si dice «él» o «ella», cuenta desde afuera.' }] },
      4: q('En el pueblo dicen que don Ramiro es tacaño. Pero cada noche deja pan en la puerta de un vecino sin que lo vean. ¿Cómo es él?', [
        no('Tacaño, porque lo dice el pueblo', 'Eso es lo que dicen otros. ¿Qué muestra lo que hace él cada noche?'),
        si('Generoso, y no busca que lo sepan'),
        no('No se puede saber', 'El texto no usa un adjetivo, pero sí cuenta acciones. Las acciones hablan.'),
      ], 'A un personaje se le conoce por sus actos.'),
      5: { pistas: ['¿Por qué alguien revisaría tres veces la misma cerradura?', 'Acostarse y volver a levantarse: ¿está tranquilo o algo no lo deja en paz?'] },
      6: q('Una niña le tiene miedo al perro del vecino. Un día lo oye llorar, enredado en una cerca, y lo suelta. ¿Dónde buscas el tema del cuento?', [
        no('Solo en la primera oración', 'El comienzo es solo una parte. ¿Qué cambia entre la niña del principio y la del final?'),
        si('En lo que cambia entre el comienzo y el final'),
        no('En el nombre del perro', 'Un nombre no dice de qué trata el cuento. Mira qué cambió en la niña.'),
      ], 'Un cuento vive de un cambio.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «nunca» o «siempre» suelen abrir la situación; «un día» la rompe; «ahora» o «desde entonces» la cierran.' }] },
      8: {
        antes: [{ elige: 'Narra un niño: «Mi papá viaja por gusto. Vuelve con las manos rotas y la ropa llena de cemento». ¿Por qué viaja el papá?', opciones: [
          no('Por gusto, como dice el niño', 'El niño cree eso, pero mira las pistas: manos rotas y cemento. ¿Suena a paseo?'),
          si('Para trabajar duro'),
          no('No se sabe nada', 'Sí hay pistas: el cemento y las manos. ¿Qué tipo de viaje deja eso?'),
        ], bien: 'El lector puede entender más que el narrador.' }],
        despues: [{ vamos: 8, otra: 'Como cuando un amigo te cuenta que «el profe lo tiene montado»: le crees a medias y miras los hechos. Las notas y las faltas pueden contar otra historia.' }],
      },
      9: { pistas: ['Junta lo que dice la hermana con lo que se oye.', 'Si dijo que no le gusta bailar, ¿por qué cruje el piso con música cada noche?'] },
      10: q('Te preguntan: «Del personaje se puede afirmar que…». ¿Dónde buscas la respuesta?', [
        no('En lo que dicen de él los vecinos', 'Las opiniones de otros pueden ser la trampa. ¿Qué es más confiable?'),
        si('En lo que el personaje hace'),
        no('En su oficio, aunque el texto no lo diga', 'Inventar un dato es salirse del texto. Quédate con lo que está.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['No abrirla y limpiarla cada día: junta las dos acciones.', '¿Alguien cuida cada día algo que no le importa?'] },
    },
    final: { elige: 'Para cerrar: narra una niña: «Mi abuelo dice que ya no extraña el campo. Cada mañana riega sus matas del balcón y les habla». ¿Qué se deduce?', opciones: [
      no('Que no extraña el campo', 'Eso dice él. ¿Qué muestra lo que hace cada mañana?'),
      si('Que sí extraña el campo, aunque diga otra cosa'),
      no('Que la niña es la autora del cuento', 'Ella cuenta, pero el autor puede ser otra persona. Además, la pregunta es por el abuelo.'),
    ], bien: 'Narrador, actos y cambio: ya lees un cuento por dentro.' },
    nota: 'Los cuentos de las figuras son cortos y escritos para la lección; en un cuento largo el cambio puede ser más sutil.',
  };
})();
