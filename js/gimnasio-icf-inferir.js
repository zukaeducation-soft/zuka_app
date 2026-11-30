// Gimnasio del Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): un reto de
// Fuerza y uno de Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F, P } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const NOTA = D('nota-nevera', 'La nota en la nevera', [
    'Cuando Mateo llegó del colegio, encontró una nota en la nevera: «Hay arroz en la olla. No le abras la puerta a nadie».',
    'La letra era de su mamá, escrita de afán. Su uniforme de enfermera ya no estaba en el espaldar de la silla.',
    'En la mesa quedó una taza de café a medio tomar, todavía tibia.',
    'Debajo de la nota había otro papelito: «Si llueve, entra la ropa. ¡Porfa!».']);
  reto('inferir-1', ['icf-lc-inferir-1', 'icf-lc-inferir-2'], 2, 'La nota en la nevera', 'Pistas y propósito', 'Mateo llega a casa y solo encuentra pistas. Descubre qué pasó y qué le piden.', [
    ['La deducción', 'Junta dos cosas que Mateo puede ver.', 'suma-pistas', 'Junta dos pistas y di qué permiten saber.',
      { doc: NOTA, nums: [2, 3], ...F(['El uniforme ya no está en la silla.', 0, '¿Es algo que se ve o algo que se concluye?'], ['El café sigue tibio.', 0, '¿Es algo que se ve o algo que se concluye?'], ['La mamá salió hace poco a trabajar.', 1, '¿Está escrito así o hay que pensarlo con las pistas?'], ['Hay arroz en la olla.', null, 'El arroz no dice a qué hora ni para dónde salió.'], ['La mamá se fue de viaje un mes.', null, 'Ninguna pista habla de un viaje ni de un mes.']),
        luz: [[2, 'ya no estaba en el espaldar de la silla'], [3, 'todavía tibia']], bien: 'Sin uniforme y café tibio: salió hace poco a trabajar.' },
      'Falta el uniforme de enfermera y el café aún está tibio: la mamá se fue a trabajar hace muy poco.',
      ['Una pista dice para dónde fue; la otra, hace cuánto.', 'El arroz no ayuda a saber ninguna de las dos cosas.'], 'Uniforme + café tibio.'],
    ['Cada frase', 'Una frase puede contar cómo están las cosas o decir qué hacer.', 'pinta-tipos', 'Pinta cada frase según lo que hace.',
      { doc: NOTA, plumas: ['informa', 'da una instrucción'], ...P(['Hay arroz en la olla.', 0, '¿Cuenta cómo están las cosas o pide hacer algo?'], ['No le abras la puerta a nadie.', 1, '¿Cuenta cómo están las cosas o pide hacer algo?'], ['La letra era de su mamá.', 0, '¿Le pide algo a Mateo?'], ['Si llueve, entra la ropa.', 1, '¿Qué tiene que hacer Mateo si cae agua?']),
        bien: 'Dos frases informan y dos dan instrucciones.' },
      'El arroz y la letra son información; no abrir la puerta y entrar la ropa son instrucciones para Mateo.',
      ['Busca los verbos que le ordenan algo a Mateo.', '«Hay» y «era» solo cuentan.'], 'Informar no es pedir.']],
    'La mamá salió hace poco a trabajar y la nota le informa dónde está la comida y le pide cuidarse y entrar la ropa.', 'Las pistas cuentan lo que no se dijo; los verbos dicen para qué se escribió.');

  const RESENA = D('resena-totuma', 'Reseña: La Totuma', [
    'El restaurante La Totuma abrió en enero frente al parque.',
    'El almuerzo cuesta 14 000 pesos e incluye sopa, seco y jugo.',
    'A mí me pareció delicioso, aunque el local es demasiado ruidoso.',
    'Vayan antes de la una: después la fila da la vuelta a la esquina. ¡No se lo pierdan!']);
  reto('inferir-2', ['icf-lc-inferir-2', 'icf-lc-inferir-3'], 3, 'La reseña del almuerzo', 'Hechos y propósito', 'Alguien escribe sobre un restaurante. Separa lo comprobable y descubre qué busca.', [
    ['Se comprueba o no', 'Pregunta si una cuenta, un recibo o un calendario podrían decidirlo.', 'genero-o-cita', '¿Cada frase es un **hecho** o una **opinión**?',
      { doc: RESENA, rot: ['hecho', 'opinión'], ...F(['Abrió en enero.', 0, '¿Se puede revisar en un calendario?'], ['El almuerzo cuesta 14 000 pesos.', 0, '¿Se puede revisar al pagar?'], ['El almuerzo es delicioso.', 1, '¿A todos tiene que saberles igual?'], ['El local es demasiado ruidoso.', 1, '¿Quién decide cuánto ruido es demasiado?']),
        bien: 'Fecha y precio son hechos; sabor y exceso de ruido, juicios.' },
      'La fecha y el precio se comprueban; «delicioso» y «demasiado ruidoso» dependen de quien opina.',
      ['Busca las palabras que califican.', '«Delicioso» y «demasiado» juzgan.'], 'Dos hechos y dos opiniones.'],
    ['Lo que busca', 'Mira cómo termina la reseña.', 'ajusta-alcance', 'Mueve cada perilla hasta decir bien lo que muestra la reseña.',
      { doc: RESENA, filas: [{ antes: 'La reseña quiere sobre todo', topes: ['contar un cuento', 'recomendar el restaurante', 'enseñar a cocinar'], va: 1 }, { antes: 'De la fila se deduce que a la una', topes: ['llega mucha gente', 'ya nadie almuerza', 'apenas abren'], va: 0 }],
        mira: ['Lee la última frase: ¿qué le pide a quien la lee?', 'Si la fila da la vuelta a la esquina, ¿qué pasa a esa hora?'], luz: [[4, '¡No se lo pierdan!'], [4, 'la fila da la vuelta a la esquina']], bien: 'Recomienda y deja ver que a la una se llena.' },
      '«¡No se lo pierdan!» recomienda el lugar, y una fila que da la vuelta muestra que a la una llega mucha gente.',
      ['El final dice qué quiere el autor.', 'La fila es una pista de cuánta gente va.'], 'Recomendar y deducir.']],
    'La fecha y el precio son hechos; el sabor y el ruido, opiniones. La reseña recomienda el lugar y deja ver que a la una se llena.', 'Primero separa lo comprobable; después mira qué pide el texto.');
}
