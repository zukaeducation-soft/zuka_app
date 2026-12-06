// Gimnasio de Lectura Crítica del Preicfes, mundo argumento, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const PITILLOS = { forma: 'columna', titulo: 'Adiós a los pitillos',
    ficha: { autor: 'Julián Castro', cargo: 'Estudiante de grado 11', seccion: 'Opinión' },
    partes: [
      'Cada día, la cafetería del colegio entrega unos seiscientos pitillos de plástico. Sostengo que debería dejar de hacerlo desde el próximo mes.',
      'La primera razón es que casi nadie los necesita: en una semana de prueba, solo doce estudiantes pidieron uno.',
      'Además, cada pitillo tarda siglos en desaparecer, y los nuestros terminan en la quebrada que pasa detrás de la cancha.',
      'Se dirá que algunos compañeros con dificultades para tomar líquidos sí los necesitan. Es cierto, y para ellos debe haber pitillos de papel en la caja.',
      'Con esa excepción, no hay razón para seguir llenando la quebrada de plástico.',
    ] };

  reto('tesis-1', ['icf-lc-argumento-1'], 2, 'Adiós a los pitillos', 'Tesis, razón y respuesta',
    'Julián publicó una columna en el periódico del colegio. Antes de discutirla en el consejo estudiantil, hay que saber qué defiende y cómo lo hace.', [
      ['La tesis', 'Busca la oración en la que el autor toma posición: suele anunciarse con un verbo en primera persona.', 'lc-titular', 'Arma la tesis de la columna: de qué habla y qué defiende.',
        { doc: PITILLOS, rotulo: 'La tesis en dos piezas', casillas: ['De qué habla', 'Qué defiende'], answer: ['Los pitillos de la cafetería', 'deberían dejar de entregarse'], extra: ['La quebrada de la cancha', 'son de muchos colores'], detalles: ['La quebrada de la cancha'] },
        'Julián habla de los pitillos de la cafetería y sostiene que deberían dejar de entregarse; la quebrada es parte de una razón, no el tema.',
        ['Lee la segunda oración del primer párrafo: ahí el autor dice lo que va a defender.', 'Primero va de qué se habla y después lo que se dice de eso; la quebrada aparece como apoyo, no como tema.'], 'Los pitillos deberían dejar de entregarse.'],
      ['Las voces', 'En una columna no todo lo piensa el autor: «se dirá que» trae a quien objeta.', 'lc-voces', 'Lleva cada idea a quien la sostiene.',
        { doc: PITILLOS, voces: [{ nombre: 'Julián Castro', rol: 'Autor' }, { nombre: 'Quienes objetan', rol: 'Contraargumento' }],
          citas: [{ t: 'Algunos compañeros sí necesitan pitillos.', de: 1 }, { t: 'Casi nadie los pide en la cafetería.', de: 0 }, { t: 'Para algunos debe haber pitillos de papel.', de: 0 }] },
        'La necesidad de algunos compañeros es la objeción; que casi nadie los pida y la solución de papel son del autor, que responde concediendo.',
        ['Busca el párrafo que empieza con «Se dirá»: lo que sigue a esas palabras no es del autor.', 'El autor acepta la objeción y responde con una solución: esa respuesta sí es suya.'], 'La objeción y su respuesta.'],
      ['El mapa', 'Cada párrafo cumple un papel: presentar, razonar, responder, cerrar.', 'lc-esquema', 'Arma el mapa de la columna.',
        { doc: PITILLOS, casillas: [{ parte: 0, rotulo: 'Párrafo 1' }, { parte: 1, rotulo: 'Párrafo 2' }, { parte: 3, rotulo: 'Párrafo 4' }],
          answer: ['presenta el problema y la tesis', 'da una razón con un dato', 'responde a una objeción'], extra: ['cuenta una anécdota del autor'] },
        'El primer párrafo presenta el problema y la tesis, el segundo da una razón con el dato de la semana de prueba y el cuarto responde a quien objeta.',
        ['Mira cómo empieza cada párrafo: una cifra con «Sostengo», «La primera razón» y «Se dirá».', 'Ningún párrafo cuenta algo que le haya pasado al autor.'], 'Problema y tesis, razón, respuesta.'],
    ], 'Julián defiende dejar los pitillos, lo apoya con un dato y una consecuencia, y responde a quien los necesita.',
    'Una columna se arma con una tesis, razones que dicen por qué, lo que objetaría otro y la respuesta del autor.');

  reto('tesis-2', ['icf-lc-argumento-2'], 3, 'El peso de los datos', 'Creer más o creer menos',
    'El consejo estudiantil revisa la misma columna de Julián. Antes de votar, quiere saber qué datos la harían más fuerte o más débil y hasta dónde llega su prueba.', [
      ['La balanza', 'Supón cierto cada dato y pregúntate si creerías más o menos en la razón.', 'lc-balanza', 'Suelta cada dato donde va según lo que le hace a la razón de Julián.',
        { doc: PITILLOS, tesis: 'Casi nadie en el colegio necesita pitillos.',
          datos: [{ t: 'En otra semana de prueba, solo nueve estudiantes pidieron uno.', efecto: 'fortalece' }, { t: 'Durante la semana de prueba, la cafetería estuvo cerrada tres de los cinco días.', efecto: 'debilita' }, { t: 'Los pitillos llegan en cajas de mil.', efecto: 'neutro' }] },
        'Repetir el resultado lo confirma; si la cafetería estuvo casi cerrada, el dato de doce pedidos ya no prueba nada; el tamaño de las cajas no importa.',
        ['Piensa en cómo se hizo la prueba: ¿qué dato haría que esos doce pedidos no signifiquen lo que parece?', 'Un dato que muestra una falla en la prueba debilita; uno que solo describe los pitillos no pesa.'], 'Fortalece, debilita, no afecta.'],
      ['¿Alcanza la prueba?', 'Una sola semana es un indicio: mira cuánto se puede concluir de ella.', 'lc-detective', 'Marca la pista y elige la conclusión que no dice de más.',
        { doc: PITILLOS, pistas: ['en una semana de prueba, solo doce estudiantes pidieron uno'],
          conclusiones: ['El dato de una semana es un buen indicio, pero convendría repetir la prueba.', 'El dato prueba que ningún colegio de la ciudad necesita pitillos.', 'El autor se inventó la semana de prueba.'], answer: 0,
          porque: { 1: 'La prueba se hizo en un solo colegio y una sola semana.', 2: 'Nada en la columna indica que el dato sea falso.' } },
        'Una semana en un colegio apoya la razón, pero no permite hablar de todos los colegios; repetirla la haría más firme.',
        ['Busca la cifra del segundo párrafo y pregúntate de cuántos días y de cuántos lugares sale.', 'Desconfía de las conclusiones que hablan de «ningún» o de toda la ciudad.'], 'Es un indicio, no una prueba total.'],
      ['La excepción', 'Un buen argumento reconoce sus límites: busca dónde lo hace Julián.', 'lc-evidencia', 'Toca las frases que muestran que Julián no pide quitar los pitillos a todos.',
        { doc: PITILLOS, afirmacion: 'Julián no pide quitar los pitillos a todos sin excepción.', prueban: ['para ellos debe haber pitillos de papel', 'Con esa excepción'] },
        'Julián concede que algunos sí los necesitan, propone pitillos de papel para ellos y cierra hablando de «esa excepción».',
        ['Busca el párrafo que empieza con «Se dirá» y el que viene después.', 'Son dos frases: una propone algo para quienes sí los necesitan y la otra nombra la excepción.'], 'Pitillos de papel para quien los necesita.'],
    ], 'La prueba de una semana es un indicio, una cafetería cerrada la debilitaría y Julián reconoce una excepción.',
    'Fortalecer o debilitar es preguntarse qué cambiaría si el dato fuera cierto, y cuánto se puede concluir de pocos casos.');
}
