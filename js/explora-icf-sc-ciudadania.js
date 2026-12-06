// Preicfes · Sociales y Ciudadanas · mundo base «Derechos y Diversidad» (spec 2026-11-30-preicfes-sc-ciudadania):
// explicación de cada lección, desde cero y paso a paso, con ilustraciones XLAB (la petición de Camila, los niveles del Estado y la
// pared de saludos del museo). Los «Tu turno» se hacen sobre la escena (fichas y notas al margen); solo la práctica del examen es
// A–D. Ejemplos propios, distintos de los de los ejercicios (js/courses/preicfes-sc-ciudadania.js).
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  // En columna y con el rótulo encima: las fichas largas no se pisan en el celular.
  const fila = (...et) => et.map((e, i) => ({ x: 170, y: 40 + i * 62, w: 300, h: 36, et: e, ex: 0, ey: -24 }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#3b2a12', tam = 10, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // La ventanilla: el colegio, quien pide, la carta y quien atiende. v { cole, pide, carta, atiende, r }
  const ventanilla = v => X.foto(
    (v.cole ? X.edificio(262, 166, 120, v.cole === 'hospital' ? 'hospital' : 'colegio') : '') +
    (v.carta ? X.documento(14, 14, 120, 88, ['Señores:', 'solicito la', 'copia pedida.'], { titulo: 'Petición' }) : '') +
    (v.pide ? X.persona(150, 180, 0.85, '#3f6fb5', typeof v.pide === 'string' ? { cartel: v.pide } : {}) : '') +
    (v.atiende ? X.persona(214, 180, 0.85, '#7a4fb5', typeof v.atiende === 'string' ? { cartel: v.atiende } : {}) : '') +
    (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 210, 'ciudad');

  // Los niveles del Estado: tres franjas que aparecen; en cada una, quien gobierna y quien hace las normas. v { k, nor, r }
  const NIV = [['Nación', 'presidente', 'Congreso · leyes'], ['Departamento', 'gobernador', 'asamblea · ordenanzas'], ['Municipio', 'alcalde', 'concejo · acuerdos']];
  const niveles = v => {
    let s = '';
    NIV.forEach(([t, a, b], i) => {
      if (i >= Math.round(v.k)) return;
      const y = 24 + i * 52, w = 300 - i * 50, x = 170 - w / 2;
      s += `<rect x="${n(x)}" y="${y}" width="${n(w)}" height="44" rx="6" fill="${['#e9d9a6', '#dcc98f', '#cdb877'][i]}" stroke="#7a5b2a"/>` + T(170, y + 18, t, '#3b2a12', 12, 'middle', 700) +
        T(170, y + 35, v.nor ? `${a} · ${b}` : a, '#5d4a2a', 10);
    });
    return X.foto(s + (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 210, 'papel');
  };

  // La pared de saludos: tarjetas con el nombre de cada lengua y personas que la miran. v { k, gente, r }
  const LENG = ['castellano', 'wayuunaiki', 'creole', 'palenquero', 'nasa yuwe'];
  const pared = v => X.foto(
    LENG.slice(0, Math.round(v.k)).map((t, i) => X.documento(14 + (i % 3) * 106, 14 + Math.floor(i / 3) * 62, 96, 54, ['un saludo'], { titulo: t })).join('') +
    (v.gente ? X.persona(70, 190, 0.7, '#3f6fb5') + X.persona(160, 192, 0.75, '#b5873f') + X.persona(250, 190, 0.72, '#3f9b6a') : '') +
    (v.r ? X.rot(170, 200, v.r, 'oscuro') : ''), 214, 'ciudad');

  // Valores de partida: todo lo que un momento cambia existe desde el principio.
  const VV = o => ({ cole: 0, pide: 0, carta: 0, atiende: 0, r: '', ...o });
  const NV = o => ({ k: 0, nor: 0, r: '', ...o });
  const PV = o => ({ k: 0, gente: 0, r: '', ...o });

  // ---------------------------------------------------------------------------------------- 1 · derecho, deber o favor
  xpLec('icf-sc-ciudadania-1', [
    ['Derecho, deber o favor',
      xpMira('hoja', 'Tres palabras que se confunden: **derecho**, **deber** y **favor**. La diferencia está en quién está obligado.', { paras: [['Que el hospital público atienda una urgencia.'], ['Respetar la fila del bus.'], ['Que un amigo te preste su cuaderno.']] }, [
        ['La urgencia se puede exigir: es un derecho.', { luz: [0], nota: { 0: 'derecho' } }],
        ['Respetar la fila es una obligación de cada uno: es un deber.', { luz: [1], nota: { 1: 'deber' } }],
        ['Nadie obliga al amigo a prestar el cuaderno: es un favor.', { luz: [2], nota: { 2: 'favor' } }],
        ['Un derecho se exige; un deber se cumple; un favor se agradece.', {}],
        ['Ojo con el lado desde el que miras: lo que te deben es tu derecho; lo que te toca, tu deber.', {}],
      ], 'Un derecho se exige, un deber se cumple y un favor se agradece.'),
      xpHaz('hoja', 'Pon al margen qué es cada cosa.', { modo: 'margen', rotulos: ['favor', 'derecho', 'deber'], meta: [1, 2, 0], paras: [['Que el colegio público te reciba.'], ['Cuidar el agua del barrio.'], ['Que tu prima te lleve en su moto.']], pista: 'Pregúntate quién está obligado: tú, alguien contigo o nadie.' }, 'Que te reciban es un derecho, cuidar el agua es un deber y que te lleven es un favor.')],
    ['Un derecho se exige',
      xpMira('dibujo', 'Si alguien te niega un derecho, no tienes que pedirlo como favor: lo **reclamas**.', { dib: ventanilla, v: VV({ cole: 'hospital' }), alto: 210 }, [
        ['Un señor pide en el hospital público la historia clínica de su hija.', { cole: 'hospital', pide: 1, atiende: 1, r: 'pide la historia clínica' }],
        ['Le responden que vuelva cuando haya tiempo.', { cole: 'hospital', pide: 1, atiende: 'otro día', r: '«vuelva otro día»' }],
        ['Él no ruega: escribe una petición respetuosa.', { cole: 'hospital', pide: 1, atiende: 1, carta: 1, r: 'derecho de petición' }],
        ['La entidad está obligada a responder. Si un derecho fundamental sigue en peligro, está la tutela.', { cole: 'hospital', pide: 1, atiende: 1, carta: 1, r: 'responder es su deber' }],
      ], 'Un derecho se reclama con herramientas como el derecho de petición o la tutela; no se ruega.'),
      xpHaz('hoja', 'Pon al margen si cada cosa se agradece o se exige.', { modo: 'margen', rotulos: ['se exige', 'se agradece'], meta: [1, 0], paras: [['Que una amiga te comparta su almuerzo.'], ['Recibir respuesta a tu petición.']], pista: 'Si alguien está obligado a hacerlo, se exige.' }, 'Compartir el almuerzo es un favor y se agradece; recibir respuesta es tu derecho y se exige.')],
    ['Derechos y deberes van juntos',
      xpMira('hoja', 'A cada derecho le corresponde el **deber** de alguien. Y quien tiene un derecho también tiene deberes.', { paras: [['Derecho a estudiar', '→', 'deber del Estado de dar cupo.'], ['Derecho a un ambiente sano', '→', 'deber de no botar basura al río.']] }, [
        ['Tu derecho a estudiar obliga al Estado a darte un cupo.', { luz: [0, 2], nota: { 0: 'derecho → deber' } }],
        ['Tu derecho a un ambiente sano viene con el deber de cuidarlo.', { luz: [3, 5], nota: { 1: 'derecho → deber' } }],
        ['Por eso no hay derechos sueltos: siempre hay alguien a quien le toca algo.', {}],
        ['Y quien tiene derechos también tiene deberes con los demás.', {}],
      ], 'A cada derecho le corresponde un deber, de una autoridad o de cada persona.'),
      xpHaz('fichas', 'Pon a cada derecho el deber que va con él.', { slots: fila('derecho a un ambiente sano', 'derecho a ser atendido en el hospital'), fichas: ['no botar basura al río', 'atender sin demoras injustas', 'prestar el carro', 'saludar a todos'], meta: ['no botar basura al río', 'atender sin demoras injustas'], alto: 190, pista: 'Piensa qué tiene que hacer alguien para que ese derecho se cumpla.' }, 'El ambiente sano exige no contaminar; ser atendido exige que el hospital atienda.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Clasifica lo que pasó en el barrio.', { slots: fila('derecho', 'deber', 'favor'), fichas: ['recibir respuesta', 'cuidar el parque', 'que un vecino te preste sal', 'botar basura'], meta: ['recibir respuesta', 'cuidar el parque', 'que un vecino te preste sal'], alto: 190, pista: 'Se exige, se cumple o se agradece.' }, 'Recibir respuesta es un derecho, cuidar el parque es un deber y que un vecino preste sal es un favor.')],
  ], 'Un derecho se exige, un deber se cumple y un favor se agradece; derechos y deberes van juntos.');

  xpAmplia('icf-sc-ciudadania-1', {
    conecta: 'icf-sc-constitucion-2',
    desde: [
      ['Desde cero: qué es un derecho',
        xpMira('dibujo', 'Un **derecho** es algo que una persona puede **exigir** porque una norma se lo reconoce.', { dib: ventanilla, v: VV({}), alto: 210 }, [
          ['En la lección de mecanismos viste la petición y la tutela. Aquí veremos qué se puede exigir.', { cole: 1 }],
          ['Una estudiante va al colegio: tiene derecho a estudiar.', { cole: 1, pide: 1, r: 'derecho a estudiar' }],
          ['Ese derecho no depende de que alguien sea amable: una norma se lo reconoce.', { cole: 1, pide: 1, atiende: 1, r: 'lo reconoce una norma' }],
          ['Por eso se puede exigir, incluso por escrito.', { cole: 1, pide: 1, atiende: 1, carta: 1, r: 'se puede exigir' }],
        ], 'Un derecho es algo que se puede exigir porque una norma lo reconoce.'),
        xpHaz('fichas', 'Pon en cada lugar lo que corresponde.', { slots: fila('lo puedes exigir', 'lo debes cumplir'), fichas: ['que te atiendan en urgencias', 'respetar a los demás', 'que te regalen un dulce', 'ganar siempre'], meta: ['que te atiendan en urgencias', 'respetar a los demás'], alto: 190, pista: 'Un derecho se exige; un deber se cumple. Un regalo no es ninguno de los dos.' }, 'La atención de urgencias se exige; respetar a los demás se cumple.')],
    ],
    despues: [
      ['Más difícil: los derechos tienen límites',
        xpMira('hoja', 'Tener un derecho no permite todo: los derechos de una persona **terminan donde empiezan** los de los demás.', { paras: [['Opinar en la asamblea del colegio.'], ['Poner música a todo volumen a medianoche.']] }, [
          ['Opinar en la asamblea es usar el derecho a expresarse.', { luz: [0], nota: { 0: 'usa su derecho' } }],
          ['La música a medianoche también parece libertad…', { luz: [1] }],
          ['…pero pisa el derecho de los vecinos a descansar: se pasa del límite.', { luz: [1], nota: { 1: 'se pasa' } }],
          ['La pregunta clave: ¿esto afecta el derecho de otra persona?', {}],
        ], 'Un derecho se usa sin pisar los derechos de los demás.'),
        xpHaz('hoja', 'Pon al margen si cada persona usa su derecho o se pasa del límite.', { modo: 'margen', rotulos: ['se pasa del límite', 'usa su derecho'], meta: [1, 0], paras: [['Publicar una opinión sobre la tienda del barrio.'], ['Publicar mentiras sobre una compañera para humillarla.']], pista: 'Pregúntate si esa acción daña el derecho de otra persona.' }, 'Opinar es usar el derecho a expresarse; humillar con mentiras pisa los derechos de la compañera.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta si algo es un derecho, un deber o un favor, casi siempre con un caso.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un funcionario de la alcaldía dice que contestará una petición «cuando pueda, como un favor». Según la Constitución, contestarla es:'], ['un favor que se agradece'], ['un deber de la autoridad'], ['un derecho del funcionario'], ['algo opcional']] }, [
        ['La petición es un derecho del ciudadano: la autoridad debe responder.', { luz: [0] }],
        ['La A y la D tratan la respuesta como si fuera voluntaria: no lo es.', { luz: [1, 4], nota: { 1: 'no es favor', 4: 'no es opcional' } }],
        ['La C confunde a quién le toca: el derecho es del ciudadano.', { luz: [3], nota: { 3: 'al revés' } }],
        ['Contestar es un deber de la autoridad. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Si alguien está obligado a hacerlo, no es un favor: es su deber.'),
      xpHaz('hoja', 'Un compañero se queda una hora más para explicarte una tarea. Eso es:', { modo: 'toca', letras: ABCD, meta: [3], paras: [['un derecho tuyo'], ['un deber de él'], ['una norma jurídica'], ['un favor']], pista: '¿Él está obligado a quedarse?' }, 'Nadie lo obliga: es un favor.')],
    cierre: 'Un derecho se exige, un deber se cumple y un favor se agradece. Derechos y deberes van juntos, y cada derecho tiene un límite.',
  });

  // ----------------------------------------------------------------- 2 · el Estado completo: niveles, cortes y Registraduría
  xpLec('icf-sc-ciudadania-2', [
    ['Quién manda en cada nivel',
      xpMira('dibujo', 'En cada nivel hay **quien gobierna** y **quien hace las normas**, y cada norma tiene su nombre.', { dib: niveles, v: NV({ k: 3 }), alto: 210 }, [
        ['En la Nación gobierna el presidente; el Congreso hace las leyes.', { k: 3, nor: 1, r: 'leyes' }],
        ['En el departamento, el gobernador; la asamblea expide ordenanzas.', { k: 3, nor: 1, r: 'ordenanzas' }],
        ['En el municipio, el alcalde; el concejo expide acuerdos.', { k: 3, nor: 1, r: 'acuerdos' }],
        ['Presidente, gobernadores y alcaldes se eligen por voto para cuatro años.', { k: 3, nor: 1, r: 'cuatro años' }],
      ], 'Ley del Congreso, ordenanza de la asamblea y acuerdo del concejo.'),
      xpHaz('hoja', 'Pon al margen qué norma expide cada corporación.', { modo: 'margen', rotulos: ['acuerdos', 'leyes', 'ordenanzas'], meta: [1, 2, 0], paras: [['El Congreso de la República'], ['La asamblea departamental'], ['El concejo municipal']], pista: 'Cada corporación tiene su propia clase de norma: recuerda la lista de la explicación.' }, 'El Congreso expide leyes, la asamblea ordenanzas y el concejo acuerdos.')],
    ['Las altas cortes',
      xpMira('hoja', 'Entre las **altas cortes**, tres conviene conocer primero: cada una decide un tipo de caso.', { paras: [['Corte Constitucional:', 'cuida la Constitución y revisa tutelas.'], ['Corte Suprema de Justicia:', 'la más alta en lo penal, lo civil y lo laboral.'], ['Consejo de Estado:', 'demandas contra decisiones de las autoridades.']] }, [
        ['Si una ley parece ir contra la Constitución, decide la Corte Constitucional.', { luz: [0, 1], nota: { 0: 'la Constitución' } }],
        ['Un delito, un contrato o un despido pueden llegar, al final, a la Corte Suprema.', { luz: [2, 3], nota: { 1: 'justicia ordinaria' } }],
        ['Una demanda contra una autoridad empieza en un juzgado administrativo y puede llegar al Consejo de Estado.', { luz: [4, 5], nota: { 2: 'el Estado es parte' } }],
        ['Pregúntate de qué se trata el caso antes de pensar en la corte.', {}],
      ], 'Constitucional: la Constitución. Suprema: lo penal, civil y laboral. Consejo de Estado: cabeza de las demandas contra las autoridades.'),
      xpHaz('hoja', 'Pon al margen qué alta corte decide cada caso.', { modo: 'margen', rotulos: ['Consejo de Estado', 'Corte Constitucional', 'Corte Suprema de Justicia'], meta: [1, 2, 0], paras: [['Una ley parece ir contra la Constitución.'], ['Un caso de un robo llega a la corte más alta de lo penal.'], ['Alguien demanda una decisión de una gobernación.']], pista: 'Primero mira de qué trata el caso: la Constitución, un delito o una decisión del Estado.' }, 'La ley dudosa va a la Corte Constitucional, el robo a la Corte Suprema y la demanda contra la gobernación al Consejo de Estado.')],
    ['Las elecciones y los documentos',
      xpMira('dibujo', 'Para que el voto sea confiable existe la **organización electoral**: la Registraduría y el Consejo Nacional Electoral.', { dib: ventanilla, v: VV({}), alto: 210 }, [
        ['La Registraduría organiza las elecciones.', { pide: 1, r: 'organiza elecciones' }],
        ['También expide la tarjeta de identidad y, a los dieciocho años, la cédula.', { pide: 'cédula', r: 'documentos de identidad' }],
        ['El Consejo Nacional Electoral vigila a los partidos y las campañas.', { pide: 1, atiende: 'partidos', r: 'vigila partidos' }],
        ['Ojo: las dos son electorales, pero hacen cosas distintas.', { pide: 'cédula', atiende: 'partidos', r: 'dos tareas distintas' }],
      ], 'La Registraduría organiza elecciones y expide documentos; el Consejo Nacional Electoral vigila partidos y campañas.'),
      xpHaz('fichas', 'Pon a cada tarea la entidad que la hace.', { slots: fila('expide la tarjeta de identidad', 'vigila a los partidos'), fichas: ['Registraduría', 'Consejo Nacional Electoral', 'Congreso', 'Corte Suprema'], meta: ['Registraduría', 'Consejo Nacional Electoral'], alto: 190, pista: 'Una entidad expide documentos y la otra mira a quienes hacen campaña.' }, 'La Registraduría expide los documentos y el Consejo Nacional Electoral vigila a los partidos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Pon cada asunto con su autoridad. La segunda es una demanda contra una decisión de la gobernación.', { slots: fila('hueco en la calle', 'decisión demandada', 'nueva tarjeta de identidad'), fichas: ['alcaldía', 'Consejo de Estado', 'Registraduría', 'Congreso'], meta: ['alcaldía', 'Consejo de Estado', 'Registraduría'], alto: 190, pista: 'Pregúntate de qué territorio es cada asunto y de qué tipo es el caso.' }, 'El hueco a la alcaldía, la demanda al Consejo de Estado y la tarjeta a la Registraduría.')],
  ], 'Tres niveles con su gobierno y sus normas, tres de las altas cortes, y la Registraduría para votar y tener documentos.');

  xpAmplia('icf-sc-ciudadania-2', {
    conecta: 'icf-sc-ciudadania-1',
    desde: [
      ['Desde cero: un Estado por niveles',
        xpMira('dibujo', 'El Estado no es un solo edificio: está organizado en **tres niveles** territoriales.', { dib: niveles, v: NV({ k: 0 }), alto: 210 }, [
          ['Ya sabes qué se puede exigir. Ahora veremos a quién se le exige.', { k: 0 }],
          ['Arriba, la Nación: lo que vale para todo el país.', { k: 1, r: 'todo el país' }],
          ['En medio, cada departamento, como Antioquia o Nariño.', { k: 2, r: 'un departamento' }],
          ['Abajo, cada municipio, el más cercano a la gente.', { k: 3, r: 'un municipio' }],
        ], 'Nación, departamento y municipio: tres niveles con sus propias autoridades.'),
        xpHaz('fichas', 'Pon a quien gobierna en cada nivel.', { slots: fila('país', 'departamento', 'municipio'), fichas: ['presidente', 'gobernador', 'alcalde', 'rector', 'juez'], meta: ['presidente', 'gobernador', 'alcalde'], alto: 190, pista: 'El rector y el juez no gobiernan un territorio.' }, 'Presidente, gobernador y alcalde.')],
    ],
    despues: [
      ['Más difícil: cada nivel en su asunto',
        xpMira('dibujo', 'Un mismo problema puede ser de un nivel o de otro según **a quién afecta**.', { dib: niveles, v: NV({ k: 3 }), alto: 210 }, [
          ['Un parque del barrio afecta a un municipio: va a la alcaldía.', { k: 3, r: 'barrio → alcaldía' }],
          ['Una vía que une varios municipios puede ser del departamento.', { k: 3, r: 'varios municipios → gobernación' }],
          ['Una ley para todo el país la hace el Congreso.', { k: 3, nor: 1, r: 'todo el país → Congreso' }],
        ['Si reclamas en el nivel equivocado, te mandan a otra puerta: pregunta primero a quién afecta.', { k: 3, r: 'primero: ¿a quién afecta?' }],
        ], 'Pregúntate a qué territorio afecta el asunto para saber a qué nivel acudir.'),
        xpHaz('hoja', 'Pon al margen a qué autoridad le toca cada asunto.', { modo: 'margen', rotulos: ['gobernación', 'alcaldía'], meta: [1, 0], paras: [['Arreglar el parque del barrio.'], ['Arreglar una vía que une varios municipios del departamento.']], pista: '¿Afecta a un solo municipio o a varios del departamento?' }, 'El parque es del municipio; la vía entre municipios, del departamento.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué institución hace qué. Ojo con las que suenan parecido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una joven cumple dieciocho años y quiere sacar su cédula para votar. Debe acudir a:'], ['el Consejo Nacional Electoral'], ['la Corte Constitucional'], ['la Registraduría Nacional del Estado Civil'], ['la asamblea departamental']] }, [
        ['La cédula es un documento de identidad.', { luz: [0] }],
        ['La A suena electoral, pero vigila partidos: no expide cédulas.', { luz: [1], nota: { 1: 'vigila partidos' } }],
        ['La B cuida la Constitución y la D expide ordenanzas.', { luz: [2, 4], nota: { 2: 'Constitución', 4: 'ordenanzas' } }],
        ['La Registraduría expide los documentos. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Para cada institución, recuerda su tarea: la Registraduría expide documentos y organiza elecciones.'),
      xpHaz('hoja', 'Un vecino cree que una ley va contra la Constitución. Puede demandarla ante:', { modo: 'toca', letras: ABCD, meta: [0], paras: [['la Corte Constitucional'], ['la Registraduría'], ['el concejo municipal'], ['la alcaldía']], pista: '¿Qué corte cuida la Constitución?' }, 'La Corte Constitucional decide si una ley va contra la Constitución.')],
    cierre: 'Tres niveles con su gobierno, tres de las altas cortes y la Registraduría para votar y tener documentos.',
  });

  // -------------------------------------------------------------------------------------------------- 3 · un país diverso
  xpLec('icf-sc-ciudadania-3', [
    ['Los grupos étnicos',
      xpMira('hoja', 'El Estado reconoce **grupos étnicos** con historia, costumbres y, a veces, lengua propias.', { paras: [['Pueblos indígenas,', 'como los wayuu, los nasa o los emberá.'], ['Comunidades negras o afrocolombianas,', 'sobre todo en el Pacífico y el Caribe.'], ['Raizales, palenqueros y pueblo Rrom.']] }, [
        ['Hay más de cien pueblos indígenas, cada uno con su historia.', { luz: [0, 1], nota: { 0: 'indígenas' } }],
        ['Las comunidades negras viven en muchas regiones, sobre todo en las costas.', { luz: [2, 3], nota: { 1: 'afrocolombianas' } }],
        ['Los raizales son del archipiélago, los palenqueros de San Basilio y el pueblo Rrom es el gitano.', { luz: [4], nota: { 2: 'tres grupos más' } }],
        ['Todos son colombianos y todos tienen los mismos derechos.', { luz: [0, 2, 4] }],
      ], 'Grupos étnicos: indígenas, afrocolombianos, raizales, palenqueros y pueblo Rrom.'),
      xpHaz('hoja', 'Pon al margen de qué grupo se habla en cada oración.', { modo: 'margen', rotulos: ['raizales', 'palenqueros', 'pueblos indígenas'], meta: [1, 2, 0], paras: [['Viven en San Basilio de Palenque.'], ['Tienen resguardos, como los wayuu de La Guajira.'], ['Viven en el archipiélago de San Andrés.']], pista: 'Fíjate en el lugar: el archipiélago, San Basilio o un resguardo.' }, 'San Basilio es de los palenqueros, los resguardos de los indígenas y el archipiélago de los raizales.')],
    ['Las lenguas',
      xpMira('dibujo', 'En Colombia se hablan muchas lenguas. El **castellano** es oficial en todo el país; las demás, en sus territorios.', { dib: pared, v: PV({ k: 1 }), alto: 214 }, [
        ['El castellano sirve en todo el país.', { k: 1, r: 'oficial en todo el país' }],
        ['El wayuunaiki es oficial en el territorio wayuu.', { k: 2, r: 'oficial en su territorio' }],
        ['El creole en San Andrés y la lengua palenquera en San Basilio.', { k: 4, r: 'creole y palenquero' }],
        ['Y más de sesenta lenguas indígenas, como el nasa yuwe del Cauca.', { k: 5, gente: 1, r: 'muchas lenguas' }],
      ], 'El castellano es oficial en todo el país y las lenguas de los grupos étnicos, en sus territorios.'),
      xpHaz('fichas', 'Pon cada lengua donde es oficial.', { slots: fila('en todo el país', 'solo en su territorio'), fichas: ['castellano', 'nasa yuwe', 'portugués', 'francés'], meta: ['castellano', 'nasa yuwe'], alto: 190, pista: 'El portugués y el francés no son lenguas oficiales de Colombia.' }, 'El castellano en todo el país; el nasa yuwe, en su territorio.')],
    ['Derechos de los grupos étnicos',
      xpMira('hoja', 'La diversidad trae **derechos concretos**: territorios colectivos y la **consulta previa**.', { paras: [['Resguardo:', 'territorio indígena de la comunidad, que no se vende.'], ['Título colectivo:', 'tierras de una comunidad negra, de todos.'], ['Consulta previa:', 'se pregunta antes de un proyecto en el territorio.']] }, [
        ['El resguardo es de toda la comunidad indígena: no se puede vender.', { luz: [0, 1], nota: { 0: 'resguardo' } }],
        ['Las comunidades negras pueden tener títulos colectivos sobre sus tierras.', { luz: [2, 3], nota: { 1: 'título colectivo' } }],
        ['Antes de una mina o una represa en su territorio, hay que consultar al grupo.', { luz: [4, 5], nota: { 2: 'consulta previa' } }],
        ['Son derechos de las comunidades, no favores del gobierno.', {}],
      ], 'Resguardos, títulos colectivos y consulta previa protegen a los grupos étnicos.'),
      xpHaz('hoja', 'Pon al margen qué derecho se nombra en cada caso.', { modo: 'margen', rotulos: ['resguardo', 'consulta previa'], meta: [1, 0], paras: [['Antes de una represa en un territorio indígena, se pregunta a la comunidad.'], ['Una tierra que es de toda la comunidad indígena y no se vende.']], pista: '¿Es preguntar antes o es la tierra de la comunidad?' }, 'Preguntar antes de la represa es la consulta previa; la tierra de la comunidad es el resguardo.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una escuela del Vaupés quiere enseñar a leer en tucano y en castellano. Pon lo que dice la Constitución.', { slots: fila('¿puede hacerlo?'), fichas: ['sí puede', 'no puede', 'solo con permiso del Congreso'], meta: ['sí puede'], alto: 190, pista: 'Recuerda dónde son oficiales las lenguas de los grupos étnicos.' }, 'Sí: el tucano es oficial en su territorio, así que la escuela puede enseñar en las dos lenguas.')],
  ], 'Colombia es pluriétnica y multicultural: grupos étnicos con lenguas oficiales en sus territorios, tierras colectivas y consulta previa.');

  xpAmplia('icf-sc-ciudadania-3', {
    conecta: 'icf-sc-ciudadania-2',
    desde: [
      ['Desde cero: qué es la diversidad',
        xpMira('dibujo', 'Colombia es un país **pluriétnico** y **multicultural**: muchos pueblos y muchas formas de vivir en un mismo Estado.', { dib: pared, v: PV({}), alto: 214 }, [
          ['El Estado tiene niveles e instituciones. Ahora miramos a su gente.', { gente: 1 }],
          ['Pluriétnico: viven varios pueblos con historias propias.', { gente: 1, r: 'varios pueblos' }],
          ['Multicultural: conviven muchas formas de vivir, de creer y de hablar.', { gente: 1, k: 3, r: 'muchas culturas' }],
          ['La Constitución reconoce y protege esa diversidad.', { gente: 1, k: 5, r: 'se reconoce y se protege' }],
        ], 'Pluriétnico: varios pueblos. Multicultural: muchas formas de vivir. La Constitución protege esa diversidad.'),
        xpHaz('fichas', 'Pon cada palabra con lo que significa.', { slots: fila('pluriétnico', 'multicultural'), fichas: ['varios pueblos', 'muchas formas de vivir', 'muchas ciudades', 'una sola lengua'], meta: ['varios pueblos', 'muchas formas de vivir'], alto: 190, pista: '«Étnico» habla de pueblos; «cultural», de formas de vivir.' }, 'Pluriétnico: varios pueblos. Multicultural: muchas formas de vivir.')],
    ],
    despues: [
      ['Más difícil: igualdad sin discriminación',
        xpMira('hoja', 'Reconocer la diversidad también es **no discriminar**: nadie vale menos por su origen, su lengua o su religión.', { paras: [['Un hospital atiende a un anciano en su propia lengua.'], ['Una tienda no contrata a alguien por su acento costeño.']] }, [
          ['Atender al anciano en su lengua respeta la igualdad.', { luz: [0], nota: { 0: 'respeta' } }],
          ['No contratar a alguien por su acento es tratarlo peor por su origen.', { luz: [1], nota: { 1: 'discrimina' } }],
          ['La pregunta clave: ¿se trata distinto a alguien por quién es?', {}],
          ['La Constitución dice que todas las personas nacen libres e iguales.', { luz: [0, 1] }],
        ], 'Discriminar es tratar peor a alguien por su origen, su lengua o su religión; la Constitución lo prohíbe.'),
        xpHaz('hoja', 'Pon al margen si cada caso respeta la igualdad o discrimina.', { modo: 'margen', rotulos: ['discrimina', 'respeta la igualdad'], meta: [1, 0], paras: [['Un colegio ofrece clases en castellano y en la lengua de la comunidad.'], ['Un bus no deja subir a una familia por su ropa tradicional.']], pista: '¿Alguien recibe un trato peor por quién es?' }, 'Las clases en dos lenguas respetan la igualdad; negar el bus por la ropa tradicional discrimina.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta por los derechos de los grupos étnicos y por la igualdad.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una empresa quiere construir una represa que inundaría parte de un territorio afrocolombiano. Antes de hacerlo debe:'], ['pedir permiso solo al alcalde'], ['consultar previamente a la comunidad'], ['comprar las tierras a una persona'], ['avisar después de construir']] }, [
        ['El proyecto afecta a un grupo étnico en su territorio.', { luz: [0] }],
        ['La A deja por fuera a la comunidad y la D llega tarde.', { luz: [1, 4], nota: { 1: 'sin la comunidad', 4: 'tarde' } }],
        ['La C olvida que esas tierras son colectivas.', { luz: [3], nota: { 3: 'son colectivas' } }],
        ['Hay que consultar antes. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Si un proyecto afecta a un grupo étnico en su territorio, se le consulta antes.'),
      xpHaz('hoja', 'Que en el resguardo se pueda estudiar en la lengua de la comunidad se explica porque:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['el castellano está prohibido'], ['lo decide cada profesor'], ['las lenguas étnicas son oficiales en sus territorios'], ['así lo ordena la Registraduría']], pista: '¿Dónde son oficiales las lenguas de los grupos étnicos?' }, 'Las lenguas de los grupos étnicos son oficiales en sus territorios.')],
    cierre: 'Colombia es pluriétnica y multicultural: lenguas oficiales en sus territorios, tierras colectivas, consulta previa e igualdad.',
  });
}
