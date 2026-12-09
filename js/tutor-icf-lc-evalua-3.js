// Clase con tutor de icf-lc-evalua-3 (valores, imágenes que delatan una mirada, acuerdos y choques, palabras que revelan
// una visión del mundo). Antes de cada explicación, una predicción sobre qué pone primero quien habla.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-3'] = {
    saludo: 'Hoy vas a descubrir qué valora un autor aunque nunca lo diga. Yo pregunto primero y tú lo encuentras en lo que elige y en sus palabras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ana rechazó un trabajo mejor pagado para cuidar a su mamá. ¿Qué pone Ana primero?', [
        no('El dinero', 'Si el dinero fuera lo primero, ¿habría rechazado el trabajo mejor pagado?'),
        si('Su familia'),
        no('Su comodidad', 'Cuidar a alguien suele ser cansado. ¿Por quién hizo ese esfuerzo?'),
      ], 'Lo que alguien pone primero tiene nombre. Mira.'),
      2: q('En una fila alguien dice: «Primero los que más lo necesitan». ¿Qué valora?', [
        no('El orden de llegada', 'Si valorara el orden, diría «primero el que llegó primero». ¿En qué se fija esta persona?'),
        si('La necesidad de cada uno'),
        no('La libertad de cada quien', 'No deja que cada uno decida: propone un criterio. ¿Cuál?'),
      ], 'Mira las tres posturas juntas.'),
      3: { pistas: ['¿Quiere que todos paguen lo mismo o que se reparta distinto?', 'Piensa en qué quiere que quede más parejo entre los que ganan mucho y los que ganan poco.'] },
      4: {
        antes: [{ elige: 'Alguien dice: «La escuela es una fábrica». ¿Qué ve en la escuela?', opciones: [
          no('Un lugar donde cada uno crece a su paso', 'Eso se parece más a un jardín. ¿Qué hace una fábrica con lo que produce?'),
          si('Un lugar que produce estudiantes iguales'),
          no('Un lugar donde alguien gana y alguien pierde', 'Esa sería otra imagen, la de una cancha. Piensa en una línea de producción.'),
        ], bien: 'Mira cómo cambia la escuela con cada imagen.' }],
        despues: [{ vamos: 4, otra: 'Una imagen es como el lente de una cámara: un gran angular muestra el paisaje y un zoom muestra un detalle. Lo que elige mostrar dice cómo mira el fotógrafo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate para qué sirve lo que nombra la imagen. Un banco guarda plata para gastarla: ¿qué del bosque no cabe en esa idea?' }] },
      6: q('Uno: «Hubo injusticia. Pongan una placa». Otro: «Hubo injusticia. Quiten el busto». ¿En qué están de acuerdo?', [
        no('En nada: piensan lo contrario', 'Lee la primera frase de cada uno. ¿Dicen algo distinto ahí?'),
        si('En que hubo injusticia'),
        no('En qué hay que hacer', 'Uno quiere poner algo y el otro quitar algo. ¿Eso es estar de acuerdo?'),
      ], 'Mira dónde coinciden y dónde chocan.'),
      8: {
        antes: [{ elige: 'Uno escribe «El gasto en bibliotecas es muy alto» y otro «La inversión en bibliotecas es muy alta». ¿Cuál ve las bibliotecas como algo que deja beneficios?', opciones: [
          no('El que dice «gasto»', 'Piensa en el gasto de tu casa: ¿esa plata vuelve o se va?'),
          si('El que dice «inversión»'),
          no('Los dos piensan igual: hablan de la misma plata', 'La plata es la misma, sí. Pero escogieron palabras distintas. ¿Qué hace pensar cada una?'),
        ], bien: 'Una palabra delata toda una mirada. Mira.' }],
        despues: [{ vamos: 8, otra: 'Decir «ese señor es terco» o «ese señor es firme» describe al mismo señor. Pero el primero lo critica y el segundo lo admira.' }],
      },
      9: { pistas: ['Fíjate en el nombre que cada uno les da a los vendedores.', '¿«Invasores» suena a problema o a personas que trabajan?'] },
      10: q('«Construir el estadio en el humedal sería un error. Las aves y el agua de ese lugar no se reponen con ninguna obra». ¿Qué valor defiende el autor?', [
        no('La diversión de los hinchas', 'El texto habla del estadio, pero ¿lo defiende o se opone?'),
        no('El progreso económico de la ciudad', 'Eso es justo lo que el autor deja de lado. ¿Qué dice que no se repone?'),
        si('La protección de la naturaleza'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Ser el mejor del salón es lo que el autor deja en segundo lugar.', 'Busca lo que el autor quiere en lugar de ganar.'] },
    },
    final: { elige: 'Para cerrar: «No tumben el árbol del parque para ampliar la vía. Ese árbol vio crecer a tres generaciones». ¿Qué valora el autor?', opciones: [
      no('La rapidez del tráfico', 'Eso es lo que propone dejar de lado. ¿Qué prefiere cuando hay que escoger?'),
      si('La memoria del barrio, más que una vía amplia'),
      no('El precio de la madera', 'Nada en el texto habla de vender el árbol. Mira qué dice que vio el árbol.'),
    ], bien: 'Lo que pone primero, las imágenes y las palabras que escoge: ya lees los valores de un texto.' },
    nota: 'Un mismo texto puede mezclar varios valores; aquí se tomó el que el autor pone primero cuando debe escoger.',
  };
})();
