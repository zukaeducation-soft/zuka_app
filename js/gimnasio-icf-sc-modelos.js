// Gimnasio de Sociales del Preicfes, mundo modelos, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('modelo-1', ['icf-sc-modelos-1'], 2, 'La carretera del resguardo', 'Conceptos en un caso',
    'El gobierno quiere pavimentar una carretera que cruza un resguardo embera. Usa los conceptos para entender quién es quién y qué está en juego.', [
      ['Estado, gobierno y nación', 'En las noticias se mezclan palabras. Ordénalas antes de opinar.', 'sc-poder',
        'Arrastra cada ficha del caso a la palabra que la nombra.', { modo: 'ramas', salas: [
          { t: 'Estado', sub: 'lo que permanece', icono: 'capitolio' }, { t: 'Gobierno', sub: 'quien dirige ahora', icono: 'persona' }, { t: 'Nación', sub: 'un pueblo unido', icono: 'grupo' }], fichas: [
          { t: 'La ministra de Transporte de este período', sala: 1 }, { t: 'La ley que obliga a consultar a los pueblos indígenas', sala: 0 },
          { t: 'El pueblo embera, con su lengua y su historia', sala: 2 }, { t: 'El gobernador recién elegido', sala: 1 }, { t: 'Los jueces que revisan si se respetó la ley', sala: 0 }] },
        'Quien dirige este período es gobierno; leyes y jueces que siguen siempre son Estado; el pueblo embera es una nación dentro de la nación colombiana.',
        ['Pregunta qué cambia en las próximas elecciones y qué sigue igual.', 'Un pueblo con lengua e historia propias es una nación, aunque no tenga Estado.'],
        'Confundir Estado y gobierno es la trampa más común.'],
      ['¿Qué concepto es?', 'En la reunión hubo frases de todo tipo. Cada una deja ver un concepto.', 'sc-puerta',
        'Lleva cada frase de la reunión al concepto que muestra.', { puertas: [{ t: 'Legitimidad', sub: 'reconocer el derecho a mandar' }, { t: 'Etnocentrismo', sub: 'juzgar con la medida propia' },
          { t: 'Relativismo cultural', sub: 'entender desde la otra cultura' }, { t: 'Movilidad social', sub: 'cambiar de posición' }], casos: [
          { nombre: 'Un comunero', t: 'Obedecemos al gobernador indígena porque lo elegimos en asamblea.', p: 0, persona: { pelo: 'corto', ropa: 'l', piel: 1 } },
          { nombre: 'Un ingeniero', t: 'Esas creencias sobre el cerro son atraso: lo moderno es la carretera.', p: 1, persona: { pelo: 'corto', ropa: 'p', gafas: true } },
          { nombre: 'Una antropóloga', t: 'Para entender por qué el cerro es sagrado hay que escuchar sus historias.', p: 2, persona: { pelo: 'largo', ropa: 'a' } },
          { nombre: 'Una joven embera', t: 'Mi mamá no fue a la escuela; yo estudio Derecho en la ciudad.', p: 3, persona: { pelo: 'largo', ropa: 'c', piel: 1, cara: 'feliz' } }] },
        'Obedecer porque se eligió es legitimidad; llamar atraso a lo ajeno, etnocentrismo; entender desde adentro, relativismo; estudiar lo que no pudo la madre, movilidad.',
        ['En cada frase pregunta si alguien obedece, juzga, entiende o cambia de lugar.', 'Juzgar con la medida propia y entender desde adentro son opuestos.'],
        'Un concepto sirve para ver algo que antes se confundía.'],
      ['La carta del cabildo', 'El cabildo envió una carta al ministerio. Hay que leer qué prueba y qué no.', 'sc-fuente',
        'Lee la carta y decide qué afirmaciones prueba.', { modo: 'prueba', fuente: { tipo: 'carta', titulo: 'Señora ministra:',
          ficha: { autor: 'Cabildo del resguardo embera', fecha: '10 de febrero de 2026', lugar: 'Resguardo de la cordillera' },
          texto: ['Nos enteramos por la radio de que la carretera pasará por el cerro donde enterramos a nuestros mayores.', 'Nadie del gobierno ha venido a preguntarnos.',
            'No estamos contra la vía: queremos llevar el plátano al pueblo sin que se dañe.', 'Pedimos que se haga la consulta previa antes de mover una sola piedra.'] },
          afirmaciones: [{ t: 'El cabildo no se opone a toda carretera.', prueba: true }, { t: 'La comunidad pide una consulta previa.', prueba: true },
            { t: 'El ministerio ya rechazó la consulta.', prueba: false }, { t: 'Todos los embera del país apoyan la carta.', prueba: false }] },
        'La carta dice que no están contra la vía y que piden consulta previa; no cuenta ninguna respuesta del ministerio ni habla por todos los embera.',
        ['Busca la línea que empieza con «No estamos contra».', 'Revisa si la carta cuenta lo que respondió el ministerio.'],
        'Una fuente prueba lo que dice, no lo que imaginamos sobre ella.'],
      ['La propuesta', 'Después de la consulta, el gobierno hace una propuesta. ¿Quién la acepta?', 'sc-actores',
        'Lee lo que busca cada actor y marca si acepta la propuesta.', { modo: 'acepta', lugar: 'bosque',
          propuesta: 'La carretera rodeará el cerro sagrado y el resguardo tendrá un puesto en el comité que vigila la obra.',
          actores: [{ nombre: 'Cabildo embera', rol: 'quiere la vía si se respeta el cerro', persona: { pelo: 'canas', ropa: 'l', piel: 1 } },
            { nombre: 'Constructora', rol: 'acepta el desvío solo si le pagan los kilómetros de más', persona: { pelo: 'corto', ropa: 'p' } },
            { nombre: 'Comerciantes del pueblo', rol: 'quieren la vía lo antes posible, por donde sea', persona: { pelo: 'largo', ropa: 'a' } },
            { nombre: 'Concejal que se opone', rol: 'rechaza cualquier carretera en la zona', persona: { pelo: 'corto', ropa: 't', cara: 'serio' } }],
          acepta: ['si', 'condicion', 'si', 'no'] },
        'El desvío respeta el cerro y el cabildo acepta; la constructora pide pago extra; los comerciantes quieren vía por donde sea; el concejal rechaza toda carretera.',
        ['Compara la regla de cada actor con lo que dice la propuesta.', 'Si alguien quiere la vía «por donde sea», el desvío no le molesta.'],
        'Una propuesta legítima no deja contento a todos, pero escucha a quien vive el territorio.'],
    ], 'Estado, gobierno y nación son cosas distintas; obedecer por reconocimiento es legitimidad; y una carta prueba solo lo que dice.',
    'Los conceptos ordenan un conflicto: ayudan a ver quién decide, quién vive el territorio y qué reconoce cada quien.');

  reto('modelo-2', ['icf-sc-modelos-2'], 3, 'Los buses de Santa Fe', 'Lógicas y consecuencias',
    'Santa Fe, una ciudad de 300 000 habitantes, discute cómo organizar sus buses. Hay cuatro propuestas. Reconócelas, mira el mercado y decide quién aprueba.', [
      ['Cuatro propuestas', 'En el concejo se presentan cuatro ideas. Cada una tiene una lógica detrás.', 'sc-puerta',
        'Lleva cada propuesta de transporte a la lógica que tiene detrás.', { puertas: [{ t: 'Liberal', sub: 'confía en el mercado' }, { t: 'De bienestar', sub: 'mercado con reparto' },
          { t: 'Socialista', sub: 'propiedad pública' }, { t: 'Comunitaria', sub: 'decide la comunidad' }], casos: [
          { nombre: 'Propuesta A', t: 'Abrir las rutas a cualquier empresa que quiera competir.', p: 0, persona: { pelo: 'corto', ropa: 'p', gafas: true } },
          { nombre: 'Propuesta B', t: 'Empresas privadas con un subsidio para estudiantes y mayores.', p: 1, persona: { pelo: 'largo', ropa: 'a' } },
          { nombre: 'Propuesta C', t: 'Una empresa municipal dueña de todos los buses.', p: 2, persona: { pelo: 'canas', ropa: 'l' } },
          { nombre: 'Propuesta D', t: 'Cooperativas de cada barrio que deciden sus rutas en asamblea.', p: 3, persona: { pelo: 'largo', ropa: 't', piel: 2 } }] },
        'Competencia libre es liberal; privados con subsidio, bienestar; empresa pública dueña, socialista; cooperativas en asamblea, comunitaria.',
        ['Pregunta quién es dueño de los buses y quién decide las rutas.', 'Bienestar no elimina el mercado: lo corrige con ayudas.'],
        'Compara las respuestas a «quién decide y quién paga», no los nombres.'],
      ['El precio de la gasolina', 'Mientras se discute, la gasolina sube mucho y más gente deja el carro en casa.', 'sc-mercado',
        'Más gente quiere viajar en bus porque la gasolina subió. Marca el nuevo punto de equilibrio.', { modo: 'lee', bien: 'viajes en bus',
          hecho: 'La gasolina sube mucho y más gente quiere viajar en bus en lugar de usar su carro.', curva: 'demanda', dir: 1 },
        'Más gente quiere viajar: la demanda se corre a la derecha; si nadie regula, el pasaje sube y se hacen más viajes.',
        ['Primero decide si cambió lo que la gente quiere o lo que las empresas ofrecen.', 'Cuando la demanda crece y la oferta no cambia, el cruce queda más arriba y más a la derecha.'],
        'En la lógica liberal el precio se ajusta solo; en las otras, alguien decide si se deja subir.'],
      ['Comparar resultados', 'Un estudio simuló cuántos barrios tendrían bus con cada propuesta.', 'sc-grafica',
        'Lee el estudio y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Barrios de Santa Fe con bus a menos de 10 minutos (%)', unidad: '%',
          etiquetas: ['A: mercado', 'B: bienestar', 'C: municipal', 'D: cooperativas'], series: [{ nombre: 'Cobertura', valores: [58, 84, 90, 47] }], fuente: 'datos de práctica',
          afirmaciones: [{ t: 'La propuesta municipal llega a más barrios que las demás.', v: 'apoya' }, { t: 'Las cooperativas cubren más barrios que el mercado libre.', v: 'contradice' },
            { t: 'Con bienestar, más de ocho de cada diez barrios tienen bus cerca.', v: 'apoya' }, { t: 'La propuesta municipal es la más barata.', v: 'nodice' }] },
        'C llega al 90 %, B al 84 %; D (47 %) queda por debajo de A (58 %). El costo no aparece en la gráfica.',
        ['Ocho de cada diez es 80 %: compáralo con la barra de bienestar.', 'Cobertura no es costo: busca si alguna barra mide plata.'],
        'Un criterio no basta para escoger: la cobertura hay que compararla con el costo y con quién decide.'],
      ['¿Quién aprueba?', 'El concejo de Santa Fe tiene 19 curules. Para aprobar se necesita mayoría absoluta.', 'sc-urna',
        'Marca una coalición mínima que apruebe la propuesta en el concejo.', { modo: 'curules', titulo: 'Concejo de Santa Fe', mayoria: 'absoluta', minima: true, bancadas: [
          { nombre: 'Partido Ciudadano', curules: 6 }, { nombre: 'Movimiento Barrios', curules: 5 }, { nombre: 'Liberales del Centro', curules: 4 },
          { nombre: 'Verdes del Valle', curules: 3 }, { nombre: 'Lista Joven', curules: 1 }] },
        'La mayoría de 19 es 10. Una coalición mínima suma 10 o más y deja de alcanzar si se quita cualquier bancada.',
        ['Calcula la mitad de 19 y pasa al siguiente número entero.', 'Revisa tu grupo: si quitas una bancada y aún suman 10, sobra.'],
        'Una buena idea también necesita votos: decidir en público es negociar.'],
    ], 'Cada propuesta responde distinto quién decide y quién paga; el mercado reacciona a lo que pasa; y aprobar exige sumar votos.',
    'Comparar modelos es hacer siempre las mismas preguntas y mirar los resultados con más de un criterio.');
}
