// Gimnasio de Lectura Crítica del Preicfes, mundo inferir, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const CHAT = { forma: 'chat', titulo: 'Familia Ortiz', ficha: { grupo: 'Familia Ortiz', miembros: 'Mamá, Abuela, Mateo', yo: 'Mateo', fecha: 'Hoy' },
    partes: [
      { quien: 'Mamá', hora: '3:05', t: 'Me llamaron del hospital: necesitan que cubra el turno de la tarde. Salgo ya. Dejé el arroz servido en la estufa.' },
      { quien: 'Mamá', hora: '3:06', t: 'Mateo, no le abras la puerta a nadie y ayúdale a tu hermanita con la tarea de sumas.' },
      { quien: 'Abuela', hora: '3:40', t: 'Mijo, por acá el cielo está negro y ya empezó a tronar. ¿La ropa sigue colgada en la terraza?' },
      { quien: 'Mateo', hora: '3:52', t: 'Acabo de llegar. La taza de café de mi mamá está tibia en la mesa y la puerta del cuarto quedó abierta.' },
      { quien: 'Abuela', hora: '3:53', t: 'Ay, esa mujer siempre sale corriendo. Hazme caso con lo de la terraza, que se moja todo.' },
    ] };
  reto('inferir-1', ['icf-lc-inferir-1', 'icf-lc-inferir-2'], 2, 'La nota en la nevera', 'Pistas y propósito',
    'Mateo llega del colegio y la casa está sola. En el chat de la familia hay pistas de lo que pasó y de lo que le piden: léelas como un detective.', [
      ['Lo que pasó', 'No basta una pista: busca las que, juntas, muestran el afán.', 'lc-evidencia', 'Toca los mensajes que prueban esta afirmación.',
        { doc: CHAT, afirmacion: 'La mamá salió de afán, hace poco.', prueban: ['Salgo ya', 'está tibia en la mesa'] },
        '«Salgo ya» muestra la prisa y la taza todavía tibia dice que se fue hace poco.',
        ['Busca una frase de la mamá que diga cuándo salió y un detalle de la casa que diga hace cuánto.', 'Un café se enfría en poco tiempo: si sigue tibio, la salida fue reciente.'], 'Prisa y tiempo: dos pistas.'],
      ['Lo que pide la abuela', 'La abuela no da una orden directa: pregunta. ¿Qué quiere que haga?', 'lc-detective', 'Marca las pistas y elige lo que la abuela quiere que haga Mateo.',
        { doc: CHAT, pistas: ['el cielo está negro', '¿La ropa sigue colgada en la terraza?', 'que se moja todo'],
          conclusiones: ['Que entre la ropa de la terraza antes de que llueva.', 'Que le cuente cómo está el clima en su barrio.', 'Que salga a buscar a la mamá al hospital.'], answer: 0,
          porque: { 1: 'La abuela ya sabe cómo está el cielo: lo dice ella.', 2: 'Nadie le pide salir; la mamá le pidió no abrir la puerta.' } },
        'Cielo negro, truenos, una pregunta por la ropa colgada y «que se moja todo»: la abuela le pide, sin decirlo directo, que entre la ropa.',
        ['Una pregunta puede ser un pedido: piensa por qué alguien preguntaría por la ropa cuando va a llover.', 'Junta lo que dice del cielo con su último mensaje: ¿qué se moja?'], 'Pregunta que pide.'],
      ['El propósito de la mamá', 'Mira quién escribe los dos primeros mensajes y para qué.', 'lc-titular', 'Arma en una línea quién escribe primero y qué busca. Sobran fichas.',
        { doc: CHAT, rotulo: 'Arma el propósito', casillas: ['Quién escribe', 'Qué busca'],
          answer: ['La mamá', 'avisar que se fue y dejar a Mateo a cargo'], extra: ['La abuela', 'quejarse del hospital'] },
        'La mamá avisa por qué sale y deja instrucciones: no abrir la puerta y ayudar con la tarea. No se queja de nada.',
        ['Lee los mensajes de las 3:05 y 3:06: ¿cuentan algo, piden algo o las dos cosas?', 'Además de avisar, la mamá le deja dos encargos a Mateo.'], 'Avisar y encargar.'],
    ], 'La mamá salió de afán a un turno; la abuela quiere que Mateo entre la ropa; la mamá lo deja a cargo.',
    'Las pistas juntas dicen lo que nadie escribió: la prisa, el pedido escondido en una pregunta y el propósito de un aviso.');

  const BLOG = { forma: 'blog', titulo: 'El corrientazo de La Esquina', ficha: { blog: 'Comer barato en Medellín', autor: 'Valeria Gil', fecha: '14 de agosto', etiquetas: ['almuerzos', 'centro'], comentarios: 12, megusta: 87 },
    partes: [
      'El martes almorcé en La Esquina, el restaurante que abrió frente al parque. El menú del día cuesta 15 000 pesos e incluye sopa, seco, jugo y postre.',
      'La sopa de guineo fue la más rica de mi vida. El seco traía arroz, frijoles, carne y tajadas, y el jugo era de lulo.',
      'A la una el lugar estaba lleno: esperé 25 minutos para sentarme y otros 10 para que me sirvieran.',
      'Debo contar que el dueño me invitó a almorzar a cambio de esta reseña.',
      'Vayan ya: es el mejor almuerzo del centro.',
    ] };
  reto('inferir-2', ['icf-lc-inferir-2', 'icf-lc-inferir-3'], 3, 'La reseña del almuerzo', 'Hechos, opiniones y propósito',
    'Valeria escribe en su blog sobre un restaurante nuevo. Tu tarea: quedarte con lo comprobable, pesar si la reseña es confiable y descubrir qué más busca.', [
      ['Solo lo comprobable', 'Un hecho se puede revisar: un precio, un tiempo, un menú. Lo que alguien siente, no.', 'lc-tijera', 'Tacha las frases que solo opinan, para que queden los hechos.',
        { doc: BLOG, sobran: ['la más rica de mi vida', 'Vayan ya'] },
        '«La más rica de mi vida» y «el mejor almuerzo del centro» son juicios de Valeria; el precio, el menú y la espera se pueden comprobar.',
        ['Para cada frase, pregunta si otra persona podría revisarla con un recibo, un reloj o mirando el plato.', 'Las palabras «la más rica» y «el mejor» suelen delatar una opinión.'], 'Fuera los juicios.'],
      ['¿Es confiable?', 'Una reseña pesa más cuando quien la escribe no gana nada.', 'lc-balanza', 'Opinión: la reseña de Valeria es confiable. ¿Cada dato la fortalece, la debilita o no la afecta?',
        { doc: BLOG, tesis: 'La reseña de Valeria es confiable.',
          datos: [{ t: 'El dueño la invitó a almorzar a cambio de la reseña.', efecto: 'debilita' }, { t: 'Valeria cuenta el precio, el menú y cuánto esperó.', efecto: 'fortalece' }, { t: 'El restaurante queda frente al parque.', efecto: 'neutro' }] },
        'Los datos concretos apoyan la reseña; que el dueño la haya invitado la pone en duda; la dirección no cambia nada.',
        ['Supón que cada dato es cierto y pregúntate si confiarías más o menos en lo que dice Valeria.', 'Si alguien recibe algo a cambio de escribir, ¿puede hablar con total libertad?'], 'Quién paga, pesa.'],
      ['Lo que de verdad busca', 'Junta lo que Valeria confiesa con lo que pide al final.', 'lc-detective', 'Marca las pistas y elige la conclusión que sostienen.',
        { doc: BLOG, pistas: ['a cambio de esta reseña', 'Vayan ya'],
          conclusiones: ['La reseña también funciona como publicidad del restaurante.', 'Valeria quiere que el restaurante cierre.', 'La reseña solo informa el precio del menú.'], answer: 0,
          porque: { 1: 'Nada en el texto critica tanto el lugar como para pedir que cierre.', 2: 'Si solo informara, no terminaría pidiendo que vayan.' } },
        'Valeria recibió el almuerzo a cambio y termina invitando a ir ya: además de informar, la reseña promociona el lugar.',
        ['Fíjate en lo que Valeria confiesa en el cuarto párrafo y en lo que le pide al lector en el último.', 'Un texto que recibe pago y termina con «vayan» tiene un propósito más que informar.'], 'Propósito escondido.'],
    ], 'Quedan el precio, el menú y la espera; la invitación del dueño le resta confianza; la reseña también es publicidad.',
    'Separar hechos de opiniones y mirar quién gana con un texto ayuda a ver su propósito real.');
}
