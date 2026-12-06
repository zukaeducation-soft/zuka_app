// Gimnasio de Sociales del Preicfes, mundo geografia, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('geo-1', ['icf-sc-geografia-1'], 2, 'El viaje de Valentina', 'Mapas, altura y población',
    'Valentina gana un viaje por Colombia: sale de la costa Caribe, pasa por la capital, baja a los Llanos y termina en la Amazonía. Úsalo para leer el país.', [
      ['La ruta', 'Primero, el recorrido sobre el mapa real.', 'sc-ruta',
        'Valentina vuela de la costa Caribe a la capital, baja a los Llanos y termina en la Amazonía. Une su ruta; una ciudad no está en el viaje.', {
          base: 'colombia', lugares: [{ id: 'baq', t: 'Barranquilla', en: 'Barranquilla' }, { id: 'bog', t: 'Bogotá', en: 'Bogotá' },
            { id: 'vil', t: 'Villavicencio', en: 'Villavicencio' }, { id: 'let', t: 'Leticia', en: 'Leticia' }],
          orden: ['baq', 'bog', 'vil', 'let'], extra: [{ id: 'cuc', t: 'Cúcuta', en: 'Cúcuta' }] },
        'Barranquilla es Caribe, Bogotá la capital andina, Villavicencio la puerta de los Llanos y Leticia la ciudad del Amazonas. Cúcuta no está en el viaje.',
        ['Sigue el orden de las regiones que nombra el enunciado.', 'La ciudad que sobra está en la frontera con Venezuela, no en los Llanos ni en la selva.'],
        'Una ruta en el mapa también es una ruta por regiones.'],
      ['Las regiones de las paradas', 'Cada parada está en una región distinta. Píntalas.', 'sc-pinta',
        'Pinta el departamento de cada parada con el color de su región.', { base: 'colombia', cats: ['Caribe', 'Andina', 'Orinoquía', 'Amazonía'],
          meta: { 'CO-ATL': 'Caribe', 'CO-DC': 'Andina', 'CO-MET': 'Orinoquía', 'CO-AMA': 'Amazonía' } },
        'Atlántico es Caribe, Bogotá D. C. es Andina, el Meta es Orinoquía y el Amazonas, Amazonía.',
        ['Busca el departamento de cada ciudad: la costa, la capital, los Llanos y el extremo sur.', 'Bogotá es un distrito propio, rodeado por Cundinamarca.'],
        'Cuatro paradas, cuatro paisajes y cuatro climas.'],
      ['La altura de cada ciudad', 'En la maleta, Valentina lleva ropa para cada lugar. La altura explica por qué.', 'sc-grafica',
        'Lee la altura de cada parada y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Altura aproximada sobre el nivel del mar (m)', unidad: 'm',
          etiquetas: ['Barranquilla', 'Bogotá', 'Villavicencio', 'Leticia'], series: [{ nombre: 'Altura', valores: [18, 2640, 467, 96] }], fuente: 'datos redondeados',
          afirmaciones: [{ t: 'Bogotá está más de 2 000 m por encima de Villavicencio.', v: 'apoya' }, { t: 'Leticia es la ciudad más alta del viaje.', v: 'contradice' },
            { t: 'Barranquilla está casi al nivel del mar.', v: 'apoya' }, { t: 'En Leticia llueve más que en Bogotá.', v: 'nodice' }] },
        '2 640 − 467 pasa de 2 000; Leticia está a menos de 100 m; Barranquilla, a 18 m. La lluvia no aparece en la gráfica.',
        ['Resta las dos barras para comparar Bogotá con Villavicencio.', 'La gráfica mide altura: ¿alguna barra habla de lluvia?'],
        'A más altura, menos temperatura: la barra de Bogotá explica la chaqueta.'],
      ['Una ciudad que crece', 'En Villavicencio, un taxista le cuenta que la ciudad ha crecido muchísimo.', 'sc-causa',
        'Ordena causas y consecuencias del crecimiento de una ciudad de los Llanos. Sobra un hecho que solo coincidió.', { modo: 'ramas', hecho: 'Una ciudad de los Llanos crece muy rápido',
          causas: ['Llegan familias desplazadas del campo', 'El petróleo atrae trabajadores de otras regiones'],
          consecuencias: ['Faltan cupos en los colegios', 'Suben los arriendos'],
          trampas: ['Ese año se celebra un torneo internacional de coleo'] },
        'El desplazamiento y el petróleo traen gente; con más gente faltan cupos y suben los arriendos. El torneo coincidió, pero no explica el crecimiento.',
        ['Las causas traen gente; las consecuencias son lo que esa gente necesita.', 'Una fiesta o un torneo no hace que una familia se mude.'],
        'La población se mueve por razones, y su llegada cambia la ciudad.'],
    ], 'Una ruta cruza regiones distintas, la altura explica el clima y una ciudad crece por causas que se pueden nombrar.',
    'Leer el territorio es juntar mapa, altura y población en una misma historia.');

  reto('geo-2', ['icf-sc-geografia-2'], 3, 'La represa del río', 'Tres patas y una mesa',
    'Una represa sobre un río del Caribe da energía a la región, pero los peces ya no suben como antes. Mira el mapa, los efectos, el mercado y la mesa de negociación.', [
      ['Lugares del agua', 'Antes de hablar de la represa, ubica otros lugares donde el agua y la gente se cruzan.', 'sc-ubica',
        'Arrastra cada lugar a su departamento. Una ficha no es de Colombia.', { base: 'colombia', fichas: [
          { t: 'Represa de Urrá, sobre el río Sinú', a: 'CO-COR' }, { t: 'Ciénaga Grande de Santa Marta', a: 'CO-MAG' },
          { t: 'Localidad de Sumapaz, en el páramo más grande del mundo', a: 'CO-DC' }, { t: 'Desierto de la Tatacoa', a: 'CO-HUI' }],
          extra: [{ t: 'Represa de las Tres Gargantas' }] },
        'Urrá está en Córdoba; la Ciénaga Grande, en el Magdalena; la localidad de Sumapaz es zona rural de Bogotá (el páramo sigue hacia Cundinamarca, Meta y Huila); la Tatacoa, en el Huila. Tres Gargantas está en China.',
        ['El Sinú corre por un departamento del Caribe al occidente del Magdalena.', 'Una localidad es una parte de un distrito: piensa en la capital.'],
        'El agua une lugares muy distintos: ciénagas, páramos, ríos y desiertos.'],
      ['Los efectos', 'La represa trae beneficios y costos. Ponlos en su lugar.', 'sc-red',
        'Ubica cada efecto en su dimensión y traza la única flecha de causa a efecto.', { problema: 'Una represa sobre un río del Caribe',
          dimensiones: ['Económica', 'Social', 'Ambiental'], efectos: [
            { t: 'Se produce energía para la región', d: 0 }, { t: 'Los peces ya no pueden subir el río a desovar', d: 2 },
            { t: 'Los pescadores sacan mucho menos bocachico', d: 1 }, { t: 'Se crean empleos en la planta', d: 0 }],
          aristas: [[1, 2]] },
        'Energía y empleos son económicos; los peces que no suben, ambiental; menos pesca para las familias, social. La flecha va de los peces a la pesca.',
        ['La flecha une un cambio del río con lo que les pasa a las personas.', 'Pregunta qué efecto pasa porque los peces no pueden subir.'],
        'Un mismo proyecto toca las tres patas: hay que verlas todas.'],
      ['Menos pescado', 'En el mercado del pueblo cambia el precio del bocachico.', 'sc-mercado',
        'Se pesca mucho menos bocachico en el río. Marca el nuevo punto de equilibrio.', { modo: 'lee', bien: 'bocachico',
          hecho: 'Desde que funciona la represa, se pesca mucho menos bocachico en el río.', curva: 'oferta', dir: -1 },
        'Con menos pescado, la oferta se corre a la izquierda: el precio sube y se vende menos. El costo ambiental llega al bolsillo.',
        ['Decide si cambió lo que se puede vender o lo que la gente quiere comer.', 'Si la oferta se va a la izquierda, el cruce queda más arriba y más a la izquierda.'],
        'Un daño ambiental se vuelve también un asunto económico.'],
      ['La mesa', 'Se propone un acuerdo. ¿Quién lo acepta?', 'sc-actores',
        'Lee lo que busca cada actor y marca si acepta la propuesta.', { modo: 'acepta', lugar: 'rio',
          propuesta: 'La represa soltará agua en la época de subienda para que los peces suban y pagará a los pescadores durante los meses de veda.',
          actores: [{ nombre: 'Pescadores', rol: 'aceptan la veda solo si les pagan esos meses', persona: { pelo: 'canas', ropa: 't', piel: 2 } },
            { nombre: 'Empresa de energía', rol: 'acepta soltar agua solo si no pierde más de lo pactado', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
            { nombre: 'Comunidad indígena', rol: 'pide además que le devuelvan tierras inundadas', persona: { pelo: 'largo', ropa: 'l', piel: 1 } },
            { nombre: 'Ganaderos de la orilla', rol: 'no quieren que suelte agua porque inunda sus potreros', persona: { pelo: 'corto', ropa: 'a', cara: 'serio' } }],
          acepta: ['si', 'condicion', 'condicion', 'no'] },
        'Los pescadores reciben el pago que piden; la empresa y la comunidad ponen condiciones que la propuesta no resuelve; los ganaderos quieren lo contrario.',
        ['Si la propuesta ya trae lo que alguien pide, ese actor acepta.', 'Quien pide «además» algo que no está en la propuesta acepta con condiciones.'],
        'Lo sostenible se negocia: rara vez gana todo uno solo.'],
    ], 'Cada lugar del agua tiene su historia, un proyecto toca las tres patas, el daño ambiental llega al mercado y el acuerdo reparte costos.',
    'Pensar el ambiente es pensar a la vez en el río, en la gente que vive de él y en quién paga.');
}
