// Clase con tutor de icf-sc-modelos-2 (modelos de sociedad, lógicas del Estado, evaluar decisiones, igualdad de oportunidades y de resultados).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-2'] = {
    saludo: 'Hoy vas a comparar formas de organizar una sociedad sin perderte en los nombres. Yo pregunto antes de cada idea; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('La maqueta de una casa no tiene tubos ni enchufes. ¿Sirve para algo?', [
        no('No: si no tiene todo, no sirve', 'Un mapa tampoco tiene cada piedra, y te lleva a donde vas. ¿Para qué se hace una maqueta?'),
        si('Sí: deja ver si caben los cuartos'),
        no('Sí, para vivir en ella', 'Es de cartón y pequeña. Sirve para pensar, no para habitar.'),
      ], 'Eso es un modelo. Mira.'),
      2: q('Un mapa de Colombia no muestra cada árbol. ¿Por qué crees que eso es útil?', [
        no('No es útil: es un mapa mal hecho', 'Si mostrara cada árbol sería del tamaño del país. ¿Podrías usarlo?'),
        si('Porque simplificar deja comparar lo importante'),
        no('Porque los árboles no importan', 'Sí importan, pero no para esa pregunta. Un modelo escoge según lo que quiere responder.'),
      ], 'Con unas pocas preguntas se compara cualquier propuesta.'),
      4: {
        antes: [{ elige: 'Una propuesta dice: «que cada uno compita y el Estado se meta lo menos posible». ¿Qué valor pone primero?', opciones: [
          no('La igualdad', 'La igualdad pediría repartir para emparejar. ¿Esta propuesta reparte?'),
          si('La libertad'),
          no('La comunidad', 'La comunidad pondría a decidir al grupo y sus costumbres. Aquí cada uno va por su lado.'),
        ], bien: 'Mira las cuatro lógicas.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cómo repartir una torta en una fiesta: que cada uno tome lo que alcance, partirla igual, que sea de todos o que la familia decida según la costumbre.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate en cada medida quién decide: el mercado con competencia, el Estado que reparte o la comunidad en asamblea.' }] },
      6: q('Un municipio decide cobrar el bus escolar. ¿Qué crees que conviene preguntar primero para evaluarlo?', [
        no('Si al alcalde le parece bien', 'Que le guste a alguien no evalúa nada. ¿Qué mira una buena evaluación?'),
        si('Quién gana y quién queda por fuera'),
        no('Cuánto cuesta un bus nuevo', 'El costo importa, pero solo es una parte. Falta ver a quién le sirve y a quién no.'),
      ], 'Valor, beneficio y costo. Mira.'),
      7: { pistas: ['Desde la igualdad, la pregunta es a quién deja por fuera.', 'Piensa en los estudiantes que no están entre los mejores.'] },
      8: {
        antes: [{ elige: 'Dos políticos dicen «igualdad». Uno pide becas para que todos arranquen parejo; el otro, un ingreso mínimo para todos. ¿Piden lo mismo?', opciones: [
          no('Sí: los dos dicen igualdad', 'La palabra es la misma, pero mira qué hace cada medida y en qué momento.'),
          si('No: uno mira el arranque y el otro la llegada'),
          no('No: uno pide igualdad y el otro libertad', 'Los dos hablan de igualdad. La diferencia está en dónde la buscan.'),
        ], bien: 'Mira las dos clases de igualdad.' }],
        despues: [{ vamos: 8, otra: 'En una carrera, puedes poner a todos en la misma línea de salida, o esperar a los últimos en la meta para que nadie llegue muy atrás. Son dos ideas de «justo».' }],
      },
      9: { pistas: ['Oportunidades mira el punto de partida, no el final.', 'Busca la medida que ayuda antes de competir, a quien empieza con desventaja.'] },
      10: q('Una empresa privada manejará el agua y cobrará según el consumo. Desde la igualdad, ¿cuál es la crítica más fuerte?', [
        no('Que las empresas privadas siempre roban', 'Eso es un prejuicio con «siempre», no un argumento. ¿Qué pregunta la igualdad?'),
        no('Que cobrar por consumo no existe en ningún lado', 'Es un dato falso: es común. La crítica debe salir de la lógica pedida.'),
        si('Que quien no pueda pagar se quede sin agua'),
      ], 'Mira cómo se descartan las otras.'),
      11: { pistas: ['Fíjate en quién toma la decisión.', 'Y de quién es el bosque: ¿de una persona, del Estado o de todos los de allí?'] },
    },
    final: { elige: 'Para cerrar: un país deja que las empresas compitan, pero da salud pública gratuita. ¿Qué te dice eso de los modelos?', opciones: [
      no('Que ese país no tiene ningún modelo', 'Sí tiene: mezcla dos. ¿Recuerdas qué pasa casi siempre en la realidad?'),
      si('Que la realidad casi siempre mezcla lógicas'),
      no('Que el mercado y los derechos no pueden convivir', 'Este país muestra que sí conviven. Un modelo puro es una maqueta, no la casa.'),
    ], bien: 'Simplificar para comparar, distinguir lógicas y ver a quién deja por fuera.' },
    nota: 'Las cuatro lógicas son modelos: ningún país real es una sola de ellas, y cada una tiene versiones y críticas que aquí no caben.',
  };
})();
