// Gimnasio de Sociales del Preicfes, mundo participacion, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('voz-1', ['icf-sc-participacion-1'], 2, 'La mina de La Esperanza', 'Mecanismo según el propósito',
    'En La Esperanza, una empresa quiere abrir una mina de oro junto al río. El pueblo se organiza: ¿qué mecanismo sirve para cada cosa y qué dice el resultado?', [
      ['Cada deseo, su mecanismo', 'Antes de actuar, el pueblo tiene que escoger la herramienta. Mira qué se pone en juego en cada caso.', 'sc-puerta',
        'Lleva cada deseo de los vecinos al mecanismo que le sirve.', {
          puertas: [{ t: 'Consulta popular', sub: 'preguntar sobre un asunto' }, { t: 'Cabildo abierto', sub: 'deliberar' }, { t: 'Iniciativa popular', sub: 'presentar un proyecto' }, { t: 'Revocatoria del mandato', sub: 'retirar del cargo' }],
          casos: [
            { nombre: 'Doña Inés', t: 'Quiere que todos los votantes digan si se permite la mina.', p: 0, persona: { pelo: 'canas', ropa: 't' } },
            { nombre: 'Los conductores', t: 'Quieren discutir con el concejo por dónde pasarán las volquetas, sin votar.', p: 1, persona: { pelo: 'corto', ropa: 'p' } },
            { nombre: 'Un grupo de jóvenes', t: 'Redactan con firmas un acuerdo municipal para proteger los nacimientos de agua.', p: 2, persona: { pelo: 'largo', ropa: 'c', piel: 1 } },
            { nombre: 'Los agricultores', t: 'El alcalde lleva dos años y no cumple su programa: quieren retirarlo.', p: 3, persona: { pelo: 'corto', ropa: 'l', piel: 2, cara: 'serio' } }] },
        'Una pregunta a todos es consulta; deliberar sin votar, cabildo; un proyecto ciudadano, iniciativa; retirar al alcalde después del año, revocatoria.',
        ['Pregunta qué se decide en cada caso: un asunto, una conversación, una norma nueva o un cargo.', 'Solo uno de los casos habla de una persona en un cargo; solo uno, de escribir una norma.'],
        'El mecanismo depende del propósito, no de lo importante que sea el tema.'],
      ['¿Vale la consulta?', 'La consulta solo obliga si vota suficiente gente. El censo de La Esperanza es de 18 000 personas.', 'sc-urna',
        'La consulta vale si vota al menos un tercio del censo. Ajusta la participación mínima.', { modo: 'participa', censo: 18000, umbral: 1 / 3, base: 'participacion', paso: 1, pide: 'minima',
          que: 'La consulta de La Esperanza vale si vota al menos un tercio del censo (6 000 personas). ¿Cuál es la participación mínima, en por ciento?' },
        'Un tercio de 18 000 es 6 000, el 33,3 %; con porcentajes enteros, el primero que alcanza es el 34 %.',
        ['Divide el censo entre tres para saber cuántos votantes hacen falta.', 'Busca el primer porcentaje entero que llega a esa cantidad; 33 % se queda corto.'],
        'Ganar no basta: sin la participación mínima, la consulta no obliga.'],
      ['Quién dice qué', 'Antes de votar hubo un foro en la orilla del río. Cada actor defendió su interés.', 'sc-actores',
        '¿Quién dice cada frase en el foro sobre la mina?', { modo: 'intereses', lugar: 'rio', actores: [
          { nombre: 'Agricultores', rol: 'riegan sus cultivos con el río', persona: { pelo: 'canas', ropa: 't' } },
          { nombre: 'Empresa minera', rol: 'quiere explotar el oro', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
          { nombre: 'Alcalde', rol: 'necesita dinero para el municipio', persona: { pelo: 'corto', ropa: 'a' } },
          { nombre: 'Jóvenes sin empleo', rol: 'buscan trabajo en el pueblo', persona: { pelo: 'largo', ropa: 'c', piel: 1 } }],
          frases: [{ t: 'Si el agua baja turbia, se pierden las cosechas de todo el valle.', de: 0 }, { t: 'Tenemos todos los permisos y una técnica moderna.', de: 1 },
            { t: 'Con las regalías podríamos terminar el puesto de salud.', de: 2 }, { t: 'Aquí no hay trabajo y la mina contrataría a gente del pueblo.', de: 3 }] },
        'Agua para las cosechas, agricultores; permisos y técnica, la empresa; regalías para obras, el alcalde; empleo, los jóvenes.',
        ['Busca en cada frase lo que esa persona gana o pierde.', 'Una frase habla de obras públicas: ¿quién administra ese dinero?'],
        'Cada actor mira el mismo proyecto desde su interés; ninguno es «el malo».'],
      ['Leer el resultado', 'Votó el 41 % del censo. Ahora hay que leer el resultado sin inventarle nada.', 'sc-grafica',
        'Lee el resultado de la consulta y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Consulta de La Esperanza (% de los votos válidos)', unidad: '%',
          etiquetas: ['Sí a la mina', 'No a la mina'], series: [{ nombre: 'Votos', valores: [22, 78] }], fuente: 'datos de práctica',
          afirmaciones: [{ t: 'El No obtuvo más de tres cuartas partes de los votos válidos.', v: 'apoya' }, { t: 'La mina recibió más votos que el No.', v: 'contradice' },
            { t: 'La empresa no podrá explorar en ningún municipio del país.', v: 'nodice' }, { t: 'Quienes votaron Sí trabajan en la empresa.', v: 'nodice' }] },
        'El No sacó 78 %, más que 75 %; el Sí sacó menos. La gráfica habla solo de este municipio y no dice quién votó qué.',
        ['Tres cuartas partes son 75 %: compáralo con la barra del No.', 'Lo que pasa en otros municipios o el oficio de los votantes no sale en estas barras.'],
        'Un resultado dice cuánto ganó cada opción; no dice todo lo demás.'],
    ], 'Cada propósito pide su mecanismo, la consulta necesita su participación mínima y un resultado se lee sin agregarle lo que no dice.',
    'Participar bien empieza por escoger la herramienta y termina por leer con cuidado lo que la gente decidió.');

  reto('voz-2', ['icf-sc-participacion-2', 'icf-sc-participacion-3'], 3, 'El puente que nunca terminaron', 'Cada entidad, su pregunta',
    'Un puente quedó a medio construir y una vereda cruza el río en lancha. ¿Quién vigila, quién sanciona, quién acusa y qué se puede cambiar en las reglas?', [
      ['¿Quién es quién?', 'Varias entidades aparecen en las noticias del puente. Primero, ubica a cada una.', 'sc-poder',
        'Arrastra cada entidad que aparece en el caso del puente a su lugar.', { modo: 'ramas', fichas: [
          { t: 'Contraloría departamental', sala: 3 }, { t: 'Procuraduría', sala: 3 }, { t: 'Fiscalía', sala: 2 }, { t: 'Juzgado penal del circuito', sala: 2 },
          { t: 'Asamblea departamental', sala: 0 }, { t: 'Gobernación', sala: 1 }] },
        'Contraloría y Procuraduría son de control; Fiscalía y juzgado, judiciales; la asamblea hace ordenanzas como un congreso local; la gobernación ejecuta.',
        ['Separa a quien vigila el dinero o la conducta de quien investiga delitos y juzga.', 'La asamblea departamental aprueba normas para el departamento: ¿qué rama hace eso en el país?'],
        'Lo que pasa en el país se repite en el departamento: también hay quien hace normas, quien ejecuta y quien vigila.'],
      ['Causas y consecuencias', 'La veeduría de la vereda armó un tablero con lo que pasó.', 'sc-causa',
        'Ordena causas y consecuencias del puente abandonado. Sobra un hecho que solo coincidió.', { modo: 'ramas', hecho: 'El puente de la vereda quedó a medio construir',
          causas: ['El contratista recibió el anticipo y abandonó la obra', 'Nadie de la gobernación supervisó el avance'],
          consecuencias: ['La Contraloría abre un proceso para recuperar el anticipo', 'La vereda sigue cruzando el río en lancha'],
          trampas: ['Ese año el departamento celebra su aniversario'] },
        'El abandono del contratista y la falta de supervisión explican la obra quieta; de ahí salen el proceso fiscal y la lancha.',
        ['Las causas tuvieron que pasar antes de que la obra quedara quieta.', 'Una celebración del mismo año no explica por qué se abandonó el puente.'],
        'Separar causa de coincidencia es lo primero para saber a quién reclamar.'],
      ['Lo que dice la noticia', 'Meses después salió una noticia. Hay que separar lo que prueba de lo que la gente supone.', 'sc-fuente',
        'Lee la noticia y decide qué afirmaciones prueba.', { modo: 'prueba', fuente: { tipo: 'periodico', titulo: 'Fiscalía imputa al contratista del puente de la vereda',
          ficha: { medio: 'La Voz del Río', fecha: '3 de mayo de 2026', lugar: 'Capital del departamento' },
          texto: ['La Fiscalía imputó al contratista por apropiarse de un anticipo de 2 000 millones de pesos.', 'El contratista no aceptó los cargos y su abogado dice que la obra se detuvo por lluvias.',
            'El juez fijará en las próximas semanas la fecha del juicio.'] },
          afirmaciones: [{ t: 'La Fiscalía acusa al contratista de un delito.', prueba: true }, { t: 'El anticipo fue de 2 000 millones de pesos.', prueba: true },
            { t: 'Un juez ya condenó al contratista.', prueba: false }, { t: 'El gobernador participó en el delito.', prueba: false }] },
        'La noticia cuenta la imputación y el valor del anticipo; el juicio aún no empieza y nadie menciona al gobernador.',
        ['Imputar no es condenar: busca si hay sentencia.', 'Revisa si alguna línea nombra al gobernador.'],
        'Una acusación abre un proceso; la culpa la decide un juez.'],
      ['Cambiar la regla mayor', 'Varios diputados quieren que la Constitución castigue más la corrupción. ¿Por qué camino puede ir cada propuesta?', 'sc-puerta',
        'Lleva cada propuesta al camino de reforma que describe.', { puertas: [{ t: 'Acto legislativo', sub: 'lo tramita el Congreso' }, { t: 'Referendo constitucional', sub: 'el pueblo vota un texto' }, { t: 'Asamblea constituyente', sub: 'delegados elegidos para eso' }],
          casos: [
            { nombre: 'Un senador', t: 'Presenta el cambio en el Congreso para que tenga ocho debates.', p: 0, persona: { pelo: 'corto', ropa: 'p' } },
            { nombre: 'Una veeduría', t: 'Recoge firmas para que todos voten sí o no a un texto contra la corrupción.', p: 1, persona: { pelo: 'largo', ropa: 't', piel: 2 } },
            { nombre: 'Un movimiento', t: 'Pide que el pueblo elija delegados para escribir una Constitución nueva.', p: 2, persona: { pelo: 'canas', ropa: 'l' } }] },
        'Los ocho debates son del Congreso; votar sí o no a un texto, referendo; elegir delegados para una Constitución nueva, asamblea.',
        ['Pregunta quién aprueba el cambio en cada propuesta.', 'Escribir una Constitución entera no es lo mismo que cambiar una parte.'],
        'Cambiar la Constitución es posible, pero cada camino tiene sus pasos y su vigilante.'],
    ], 'Cada entidad hace su pregunta: dinero, conducta, delito; una acusación no es una condena; y la regla mayor se cambia por tres caminos.',
    'Vigilar lo público es preguntar bien: qué se perdió, quién falló, si hubo delito y qué regla conviene cambiar.');
}
