// Gimnasio de Lectura Crítica del Preicfes, mundo discontinuo, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const NEVERA = { forma: 'infografia', titulo: 'Etiqueta de energía: nevera Polar 300', ficha: { bajada: 'Lo que dice la etiqueta amarilla pegada en la puerta', fuente: 'Prueba de laboratorio con la nevera vacía, en un cuarto a 25 °C.' },
    partes: [
      { cifra: 'A', icono: 'check', t: 'es su clase de eficiencia: de las que menos energía gastan para enfriar lo mismo.', barra: 90 },
      { cifra: '40 kWh', icono: 'rayo', t: 'al mes gasta en promedio; una nevera clase D del mismo tamaño gasta 65.', barra: 40 },
      { cifra: '300 L', icono: 'casa', t: 'es su capacidad para guardar alimentos.', barra: 60 },
      { cifra: '38 dB', icono: 'micro', t: 'de ruido hace, menos que una conversación en voz baja.', barra: 38 },
    ] };
  reto('disco-1', ['icf-lc-discontinuo-1'], 2, 'La etiqueta', 'Leer cifras, comparar y mirar la letra pequeña',
    'En la tienda, la familia de Juliana duda entre dos neveras. La Polar 300 trae una etiqueta de energía llena de cifras: léela como una infografía.', [
      ['La palabra clave', 'La etiqueta usa una palabra técnica; la frase la explica.', 'lc-lupa', 'Deduce lo que significa la palabra con el resto de la frase.',
        { doc: NEVERA, frase: 'Una nevera de buena eficiencia enfría lo mismo que otra, pero gastando menos energía.', palabra: 'eficiencia',
          opciones: ['lograr lo mismo gastando menos', 'el tamaño de la nevera', 'lo que cuesta la nevera'], answer: 0,
          porque: { 1: 'La frase compara cuánto gastan, no cuánto miden.', 2: 'La frase no habla de precio.' } },
        'La frase compara dos neveras que enfrían igual: la eficiente es la que gasta menos para hacerlo.',
        ['Lee lo que viene después de «pero»: dice en qué se diferencian las dos neveras.', 'Si dos aparatos hacen lo mismo, ¿qué los distingue según la frase?'], 'La frase explica la palabra.'],
      ['Comparar', 'Una cifra sola no dice si es mucho o poco: busca con qué se compara.', 'lc-evidencia', 'Toca las partes de la etiqueta que permiten afirmar esto.',
        { doc: NEVERA, afirmacion: 'La Polar 300 gasta poca energía comparada con otras neveras de su tamaño.', prueban: ['es su clase de eficiencia', 'una nevera clase D'] },
        'La clase A dice que está entre las que menos gastan y la comparación con la clase D (40 frente a 65) lo confirma.',
        ['Busca la parte que la clasifica y la que pone su consumo al lado del de otra nevera.', 'El tamaño y el ruido no dicen nada sobre cuánta energía gasta.'], 'Una cifra se lee comparada.'],
      ['La letra pequeña', 'La nota de la fuente dice en qué condiciones se midió todo.', 'lc-balanza', 'Afirmación del vendedor: en tu casa gastará exactamente 40 kWh al mes. ¿Cada dato la fortalece, la debilita o no la afecta?',
        { doc: NEVERA, tesis: 'En casa de Juliana, esta nevera gastará exactamente 40 kWh al mes.',
          datos: [{ t: 'La prueba se hizo con la nevera vacía y en un cuarto a 25 °C.', efecto: 'debilita' }, { t: 'En casa de Juliana la abren muchas veces al día y la llenan de comida.', efecto: 'debilita' },
            { t: 'La nevera hace 38 decibeles de ruido.', efecto: 'neutro' }, { t: 'La cocina de Juliana también está a 25 °C y casi no abren la nevera.', efecto: 'fortalece' }] },
        'Los 40 kWh son un promedio medido con la nevera vacía: abrirla y llenarla cambia el consumo; condiciones parecidas a las de la prueba acercan la cifra; el ruido no cuenta.',
        ['Relee la fuente de la etiqueta: ¿la casa de Juliana se parece al laboratorio?', 'Mira también la palabra «en promedio»: ¿una cifra promedio puede ser exacta para cada casa?'], 'Promedio no es exacto.'],
    ], 'Eficiencia es gastar menos por lo mismo; la Polar gasta menos que una clase D; los 40 kWh son un promedio de laboratorio.',
    'En una infografía, cada cifra se lee con su comparación y con la nota que dice cómo se midió.');

  const JEFE = { x: 220, ropa: 'p', pelo: 'calvo', gafas: true, pc: 1 };
  const MARTA = { x: 90, ropa: 't', pelo: 'largo', pc: 4, piel: 2 };
  const REUNION = { forma: 'comic', titulo: 'La reunión', ficha: { serie: 'Oficina 404' },
    partes: [
      { esc: { lugar: 'oficina', gente: [{ ...MARTA, cara: 'feliz', sentado: true }, { ...JEFE, cara: 'feliz', brazos: 'arriba' }], cosas: [{ t: 'pizarra', x: 140, y: 20, w: 60 }] },
        globos: [{ t: 'En este equipo todas las ideas valen. ¡Hablen sin miedo!', quien: 1 }] },
      { esc: { lugar: 'oficina', gente: [{ ...MARTA, cara: 'feliz', brazos: 'senala' }, { ...JEFE, cara: 'abajo' }], cosas: [{ t: 'celular', x: 236, y: 70 }] },
        globos: [{ t: 'Podríamos abrir los domingos: es cuando más gente pasa por el centro.', quien: 0 }, { t: 'Ajá…', quien: 1, tipo: 'susurra' }] },
      { esc: { lugar: 'oficina', gente: [{ ...MARTA, cara: 'sorpresa', sentado: true }, { ...JEFE, cara: 'feliz', brazos: 'pecho' }] },
        globos: [{ t: 'Una semana después.', tipo: 'cartucho' }, { t: '¡Se me ocurrió algo genial: abrir los domingos!', quien: 1, tipo: 'grita' }, { t: '…', quien: 0, tipo: 'piensa' }] },
    ] };
  reto('disco-2', ['icf-lc-discontinuo-2', 'icf-lc-discontinuo-3'], 3, 'La reunión', 'Globos, gestos y crítica',
    'Una tira cómica de oficina: un jefe que pide ideas, una empleada que propone y un final que dice más que las palabras. Complétala y descubre qué critica.', [
      ['El globo que falta', 'El cartucho dice que pasó una semana: ¿qué dice el jefe ahora?', 'lc-vineta', 'Completa el globo vacío de la última viñeta.',
        { modo: 'globo', doc: REUNION, vineta: 2, globo: 1,
          opciones: ['¡Se me ocurrió algo genial: abrir los domingos!', 'Marta tuvo una gran idea: abriremos los domingos.', 'Nunca abriremos los domingos.'], answer: 0,
          porque: { 1: 'Si reconociera la idea de Marta, ella no quedaría sorprendida y en silencio.', 2: 'El jefe está feliz y orgulloso: no está rechazando nada.' } },
        'El jefe, feliz, presenta como suya la idea de Marta: por eso ella queda sorprendida y sin palabras.',
        ['Mira la cara de Marta en la última viñeta: ¿por qué estaría sorprendida?', 'Recuerda qué propuso Marta en la viñeta 2 y qué hacía el jefe mientras tanto.'], 'El gesto completa el globo.'],
      ['Lo que muestra la tira', 'Una prueba puede ser una palabra corta o un gesto dibujado en un globo.', 'lc-evidencia', 'Toca los globos que prueban esta afirmación.',
        { doc: REUNION, afirmacion: 'El jefe no escuchó de verdad la propuesta de Marta.', prueban: ['Ajá', 'Se me ocurrió algo genial'] },
        'Mientras Marta propone, él responde «Ajá…» mirando el celular, y una semana después cree que la idea fue suya.',
        ['Busca qué responde el jefe cuando Marta habla y cómo presenta la idea después.', 'Un «Ajá…» dicho mirando el celular, ¿es escuchar?'], 'Palabra y gesto.'],
      ['La crítica', 'Compara lo que el jefe dice al comienzo con lo que hace al final.', 'lc-detective', 'Marca las pistas y elige qué critica la tira.',
        { doc: REUNION, pistas: ['todas las ideas valen', 'Ajá', 'Se me ocurrió algo genial'],
          conclusiones: ['A los jefes que dicen valorar las ideas, pero no escuchan y se quedan con el mérito.', 'A los empleados que proponen trabajar los domingos.', 'A las oficinas que tienen reuniones muy largas.'], answer: 0,
          porque: { 1: 'La tira se pone del lado de Marta: su idea es buena.', 2: 'Nada habla de la duración de la reunión.' } },
        'El jefe promete escuchar, no lo hace y luego se apropia de la idea: la tira critica esa contradicción.',
        ['Marca lo que el jefe promete, lo que hace mientras Marta habla y lo que dice al final.', 'La crítica de una tira suele estar en el choque entre lo que alguien dice y lo que hace.'], 'Decir y hacer.'],
    ], 'El jefe dice «¡Se me ocurrió algo genial…!»; no escuchó a Marta; la tira critica que se apropie de las ideas.',
    'En una historieta, la crítica nace del contraste entre las viñetas: lo que se promete al comienzo y lo que se hace al final.');
}
