// Clase con tutor de icf-sc-bases-3 (convivir con reglas: normas morales, sociales y jurídicas, autoridad legítima y el Estado).
// Antes de cada explicación va una predicción con escenas del barrio, la casa y el colegio.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-3'] = {
    saludo: 'Hoy vas a entender por qué existen las reglas, quién puede hacerlas cumplir y qué es el Estado. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Dos hermanos quieren usar el único computador al mismo tiempo. ¿Qué es eso?', [
        no('Algo raro que no debería pasar', 'Piensa en tu casa o tu salón: ¿nunca chocan dos que quieren lo mismo?'),
        si('Un conflicto normal, que se puede resolver'),
        no('Una pelea que solo se arregla a gritos', 'Gritar es una forma de reaccionar, no la única. ¿Podrían hablar y repartirse el tiempo?'),
      ], 'Así empieza todo. Mira.'),
      2: q('En el barrio todos quieren la cancha a la misma hora y hay peleas. ¿Qué ayuda más?', [
        no('Que gane el que llegue más fuerte', 'Así se repetiría la pelea cada día. ¿Qué evitaría discutirlo siempre?'),
        si('Acordar turnos y escribirlos en un cartel'),
        no('Cerrar la cancha', 'Así nadie pelea, pero nadie juega. ¿Hay una forma de compartirla?'),
      ], 'Para eso sirven las normas.'),
      4: q('Para elegir representante del curso, ¿qué va antes del conteo de votos?', [
        no('La posesión del ganador', 'La posesión es cuando el ganador asume. ¿Se puede saber quién ganó sin contar?'),
        si('La votación'),
        no('Nada: se cuenta primero', 'No se puede contar lo que aún no existe. ¿Qué hay que tener antes en la urna?'),
      ], 'Veamos el orden completo.'),
      6: q('Encuentras una billetera, nadie te ve, y algo por dentro te dice que la devuelvas. ¿Cómo se llama esa voz?', [
        no('Costumbre', 'La costumbre es lo que el grupo suele hacer y espera de ti. Aquí nadie te mira.'),
        si('Conciencia'),
        no('Sanción', 'La sanción es un castigo de afuera. Aquí nadie te castiga: es algo tuyo.'),
      ], 'Tres palabras clave.'),
      8: {
        antes: [{ elige: 'No saludar al llegar a una reunión. ¿Qué te pasa si lo haces?', opciones: [
          no('Te ponen una multa', 'Piensa: ¿alguna autoridad del Estado te cobra por no saludar?'),
          si('Te miran mal'),
          no('Nada en absoluto', 'Algo pasa: la gente lo nota. ¿Cómo reacciona el grupo?'),
        ], bien: 'Cada clase de norma tiene su consecuencia.' }],
        despues: [{ vamos: 8, otra: 'Piensa en tres jueces distintos: uno vive dentro de ti, otro es el grupo que te rodea y otro es el Estado con su multa. Cada norma tiene su juez.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Para clasificar, imagina que alguien rompe la norma: ¿le pesa la conciencia, el grupo lo mira mal o el Estado lo sanciona?' }] },
      10: q('¿Quién hace las **leyes** en Colombia?', [
        no('El presidente', 'El presidente firma decretos y gobierna. Las leyes salen de un grupo elegido con votos.'),
        si('El Congreso'),
        no('El concejo municipal', 'El concejo aprueba acuerdos que valen en su municipio, no leyes para todo el país.'),
      ], 'Las normas jurídicas tienen autor oficial.'),
      12: q('Alguien dice: «Si rompes una norma, lo único que pasa es que te miran mal». ¿Qué oración lo desmiente?', [
        no('«Las normas sirven para convivir»', 'Es cierta, pero no habla de qué pasa al romperlas. ¿Choca con la afirmación?'),
        si('«Por no llevar casco te ponen una multa»'),
        no('«Las señales de tránsito son de colores»', 'Los colores no tienen nada que ver con el castigo. Busca una que hable de consecuencias.'),
      ], 'Desmentir es mostrar el choque.'),
      14: q('El más grande del grupo obliga a todos a darle su turno en la cancha. ¿Es una autoridad?', [
        no('Sí, porque todos le obedecen', 'Obedecer por miedo no es lo mismo que reconocer un cargo. ¿Por qué le obedecen?'),
        si('No: usa la fuerza, no un cargo reconocido'),
        no('Sí, si nadie se queja', 'Callar por miedo no es aceptar. ¿Alguien le dio ese puesto?'),
      ], 'Fuerza y autoridad no son lo mismo.'),
      16: q('¿Qué hace **legítima** a la presidenta de la junta de vecinos?', [
        no('Que grite más fuerte que todos', 'Gritar es imponer. ¿Cómo llegó ella al cargo?'),
        si('Que la eligieron y actúa dentro de las reglas'),
        no('Que lleva muchos años en el barrio', 'La antigüedad no da cargo. ¿Hubo una elección?'),
      ], 'Mira los dos requisitos.'),
      17: { pistas: ['Mira primero cómo llegó cada uno a mandar.', 'Luego revisa si hace lo que sus reglas le permiten o si impone a la fuerza.'] },
      18: {
        antes: [{ elige: 'La capitana del equipo tiene autoridad legítima. ¿Qué razón sostiene esa idea?', opciones: [
          no('Es la más alta', 'Si midiera menos, ¿dejaría de ser capitana? La estatura no dice cómo llegó.'),
          si('La eligió el equipo'),
          no('Tiene buen celular', 'Eso no dice nada del cargo. ¿Qué tiene que ver con mandar en la cancha?'),
        ], bien: 'Mira las columnas del techo.' }],
        despues: [{ vamos: 18, otra: 'Es como una silla: sus patas son cómo llegó al cargo y si respeta las reglas. El cojín bonito, la estatura o la fama, no la sostiene.' }],
      },
      20: q('¿Qué tres cosas tiene un Estado?', [
        no('Un presidente, un himno y una bandera', 'Son símbolos y un cargo. Piensa en algo más grande: la tierra, la gente y quien decide.'),
        si('Territorio, población y poder político'),
        no('Ríos, montañas y mares', 'Eso es solo una parte: el lugar. ¿Y la gente que vive allí?'),
      ], 'Por encima de la junta está el Estado.'),
      22: q('Una familia de pescadores que vive en la costa. ¿A qué elemento del Estado pertenece?', [
        no('Territorio, porque viven en la costa', 'La costa es el lugar. Pero aquí hablamos de las personas, no de la orilla.'),
        si('Población'),
        no('Poder político, porque votan', 'Votar es participar, pero ellos no deciden por todos desde un cargo.'),
      ], 'Veamos cada elemento.'),
      24: {
        antes: [{ elige: 'Hay elecciones y llega un presidente nuevo. ¿Qué cambió?', opciones: [
          no('El Estado', 'El territorio y la población siguen ahí. ¿Desapareció Colombia?'),
          si('El gobierno'),
          no('La Constitución', 'La Constitución no se cambia por elegir a alguien. Sigue poniendo los límites.'),
        ], bien: 'Tres cosas que se confunden.' }],
        despues: [{ vamos: 24, otra: 'Piensa en un bus: el bus es el Estado, el conductor de turno es el gobierno y el manual de tránsito es la Constitución. Cambia el conductor, el bus sigue.' }],
      },
      26: q('Texto: «Quien llega tarde espera una semana para volver a entrar. Julián llegó tarde el lunes». ¿Puede Julián entrar el martes?', [
        no('Sí, porque el texto no lo prohíbe', 'El texto sí trae una regla. Aplícala al caso de Julián.'),
        si('No, se deduce de la regla'),
        no('No se sabe: no está escrito', 'No está escrito con esas palabras, pero sale de juntar la regla con el día.'),
      ], 'Escrito, deducido o inventado.'),
      28: q('Pregunta: «El reglamento incluye todo esto, EXCEPTO…». ¿Qué buscas?', [
        no('La regla más importante', 'Importancia no es la pregunta. ¿Buscas las que están o la que falta?'),
        si('La que no aparece en el texto'),
        no('La que suena más rara', 'Algo puede sonar raro y estar en el texto. Compara con lo escrito.'),
      ], 'Así se caza la intrusa.'),
      30: q('Un rector, nombrado según la ley, cobra una multa que ninguna norma permite. ¿Sigue actuando bien?', [
        no('Sí, porque es la autoridad', 'Ser autoridad no es un permiso para todo. ¿Alguna regla le da esa multa?'),
        si('No: se pasó de lo que sus reglas le permiten'),
        no('Sí, si la multa es pequeña', 'El tamaño no importa. Importa si las reglas lo permiten.'),
      ], 'La legitimidad tiene límites.'),
      31: { antes: [{ solo: 'cero', di: 'Para cada caso pregúntate: ¿hay alguna regla que le permita hacer eso? Si no la hay, se está pasando.' }] },
      32: q('Robar está mal según tu conciencia y también lo prohíbe la ley. ¿Qué clase de norma es «no robar»?', [
        no('Solo moral', 'También hay una sanción del Estado para quien roba. ¿Eso es solo conciencia?'),
        no('Solo jurídica', 'También te pesa por dentro aunque nadie te vea. ¿Solo cuenta la ley?'),
        si('Moral y jurídica a la vez'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('¿Qué hace legítima a una autoridad?', [
        no('Que lleve más tiempo que nadie', 'La antigüedad no da el cargo. ¿Cómo llegó y cómo actúa?'),
        si('Llegar por un camino aceptado y respetar las reglas'),
        no('Que todos le tengan miedo', 'El miedo es imponer. La autoridad legítima no necesita asustar.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'La junta organiza vecinos, pero no puede multar. Busca a quien sí es autoridad del Estado en el barrio.' }] },
    },
    final: { elige: 'Para cerrar: la alcaldesa, elegida por votos, quiere cobrar un impuesto que ninguna norma permite. ¿Qué pasa?', opciones: [
      no('Puede, porque la eligieron', 'Ser elegida es una de las dos condiciones. ¿Y la otra?'),
      si('Se pasa: actúa fuera de sus límites'),
      no('Puede, si lo cobra con la fuerza', 'La fuerza no da autoridad. Al contrario, la quita.'),
    ], bien: 'Reglas, autoridad con límites y Estado: ya tienes la base.' },
    nota: 'Se simplificó: hay más clases de normas jurídicas (ordenanzas, resoluciones) y más autoridades. Aquí está la idea central.',
  };
})();
