// Gimnasio de Sociales del Preicfes, mundo «Fuentes y Argumentos», con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo (js/gimnasio-icf-4.js) y lo reemplaza.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('fuentes-1', ['icf-sc-fuentes-1'], 2, 'El puente de Agua Clara', 'Tipo y propósito',
    'Cuatro huellas cuentan la historia del puente de un pueblo: un acta, una foto, una crónica y una tesis. Fecha cada una, haz su ficha y descubre para qué se hizo.', [
      ['Cuándo se hizo cada una', 'La fecha de una fuente es la de su producción, no la del hecho que cuenta.', 'sc-linea', 'Ubica en la línea cuándo se produjo cada fuente sobre el puente.',
        { modo: 'ubica', desde: 1940, hasta: 2020, tol: 2, hechos: [
          { t: 'Acta del concejo que aprueba construir el puente', a: 1952, icono: 'pluma' }, { t: 'Foto de la inauguración', a: 1955, icono: 'grupo' },
          { t: 'Crónica del periódico sobre la creciente que lo dañó', a: 1979, icono: 'periodico' }, { t: 'Tesis de una estudiante sobre la historia del puente', a: 2015, icono: 'libro' }] },
        'El acta y la foto son de los años cincuenta, la crónica de 1979 y la tesis es reciente: las tres primeras son de la época; la tesis mira hacia atrás.',
        ['Acerca la línea para separar las dos fuentes de los años cincuenta.', 'Una tesis sobre la historia del puente se escribe mucho después de los hechos.'], 'Primero se fecha la fuente; después se lee.'],
      ['La ficha de la crónica', 'Quién, cuándo y si vivió los hechos: eso decide si es primaria.', 'sc-fuente', 'Lee la crónica y completa su ficha. Sobran dos fichas.',
        { modo: 'contexto', fuente: { tipo: 'periodico', titulo: 'La noche en que el río se llevó medio puente', ficha: { medio: 'El Eco de Agua Clara', fecha: 'Octubre de 1979', lugar: 'Agua Clara' },
          texto: ['El martes, a medianoche, la creciente arrancó dos tramos del puente.', 'Los vecinos de la orilla norte quedaron aislados.', 'Este periodista vio cómo las camionetas se devolvían en la madrugada.'] },
          casillas: ['Quién la hizo', 'Cuándo', '¿Primaria o secundaria?'], answer: ['Un periodista del pueblo', 'La semana de la creciente', 'Primaria: la escribió un testigo de la época'],
          extra: ['La estudiante de la tesis', 'Secundaria: la escribió alguien después'] },
        'La firmó un periodista del pueblo la misma semana y él mismo dice que vio los hechos: es primaria.',
        ['Mira el medio, la fecha y la última frase del texto.', 'Quien dice «vio» estaba allí cuando pasó.'], 'Primaria: de la época y de quien lo vivió.'],
      ['Para qué se hizo', 'Cada fuente se hizo para alguien y con un propósito.', 'sc-actores', 'Pon cada propósito en boca de quien hizo la fuente.',
        { modo: 'intereses', lugar: 'oficina', actores: [
          { nombre: 'Concejo municipal', rol: 'aprobó la obra', persona: { ropa: 'a', pelo: 'canas', gafas: true } },
          { nombre: 'Fotógrafo de la alcaldía', rol: 'cubrió la inauguración', persona: { ropa: 'p', pelo: 'corto' } },
          { nombre: 'Periodista', rol: 'cubrió la creciente', persona: { ropa: 'c', pelo: 'largo', piel: 1 } },
          { nombre: 'Estudiante', rol: 'escribió la tesis', persona: { ropa: 't', pelo: 'largo', piel: 2 } }],
          frases: [{ t: 'Queremos dejar constancia legal de que el puente se construirá.', de: 0 }, { t: 'Que se vea al alcalde cortando la cinta y a la gente feliz.', de: 1 },
            { t: 'Contar a los lectores lo que el río destruyó esa noche.', de: 2 }, { t: 'Explicar, con todos esos documentos, por qué el puente cambió al pueblo.', de: 3 }] },
        'El acta deja constancia legal, la foto busca mostrar un éxito del gobierno, la crónica informa a los lectores y la tesis explica con varias fuentes.',
        ['Pregúntate a quién le habla cada fuente.', 'Una foto oficial no se hace para mostrar problemas.'], 'El propósito cambia lo que una fuente muestra y lo que calla.'],
    ],
    'El acta, la foto y la crónica son primarias; la tesis es secundaria, y cada una se hizo para alguien distinto.', 'Fecha, ficha y propósito, en ese orden.');

  reto('fuentes-2', ['icf-sc-fuentes-2', 'icf-sc-fuentes-3'], 3, 'Lo que prueba y lo que calla', 'Límites y conclusiones',
    'Las mismas huellas del puente de Agua Clara: mide qué se puede concluir con cada una y cómo se escribe la historia sin decir de más.', [
      ['Lo que muestra la foto', 'Una imagen prueba lo que se ve en ella, no lo que pensaba la gente.', 'sc-fuente', 'Mira la foto de la inauguración. ¿Prueba cada afirmación o no?',
        { modo: 'prueba', fuente: { tipo: 'foto', titulo: 'Inauguración del puente', ficha: { autor: 'Fotógrafo de la alcaldía', fecha: '1955', lugar: 'Agua Clara' },
          esc: { lugar: 'rio', gente: [{ x: 90, ropa: 'a', cara: 'feliz', brazos: 'arriba' }, { x: 180, ropa: 't', cara: 'feliz', brazos: 'saluda' }, { x: 260, ropa: 'l', pelo: 'largo', cara: 'feliz' }] },
          texto: ['El alcalde corta la cinta; detrás, un grupo de vecinos aplaude.'] },
          afirmaciones: [{ t: 'Hubo un acto de inauguración con público.', prueba: true }, { t: 'Todo el pueblo estaba de acuerdo con el puente.', prueba: false },
            { t: 'El alcalde estuvo en la inauguración.', prueba: true }] },
        'La foto prueba el acto, el público y la presencia del alcalde. No prueba lo que pensaba todo el pueblo: muestra solo a quienes estaban allí, y la tomó la alcaldía.',
        ['Separa lo que se ve de lo que se supone.', 'Una foto oficial escoge a quién mostrar: pregúntate quién no aparece.'], 'Lo que no sale en la foto también cuenta.'],
      ['Lo que miden las cifras', 'Un conteo muestra cuánto cambió algo, no por qué.', 'sc-grafica', 'Lee el conteo de vehículos que cruzaban el puente. Pon cada afirmación en su bandeja.',
        { tipo: 'barras', titulo: 'Vehículos que cruzaban el puente al día', etiquetas: ['Año de apertura', 'Diez años después', 'Semana después de la creciente'],
          series: [{ nombre: 'Vehículos', valores: [40, 300, 0] }], fuente: 'conteos de la alcaldía (caso de práctica)',
          afirmaciones: [{ t: 'El paso de vehículos creció en los primeros diez años.', v: 'apoya' }, { t: 'El comercio del pueblo creció gracias al puente.', v: 'nodice' },
            { t: 'Después de la creciente cruzaban más vehículos que nunca.', v: 'contradice' }] },
        'Los vehículos pasaron de 40 a 300 y luego a cero. Que el comercio creciera por el puente es posible, pero el conteo de vehículos no lo mide.',
        ['La gráfica cuenta vehículos, no ventas.', 'Mira la última barra antes de opinar sobre «más que nunca».'], 'Un dato exacto no prueba una conclusión más grande.'],
      ['Escribir la historia', 'Una buena conclusión reúne fuentes y no dice más de lo que prueban.', 'sc-camino', 'Ordena los pasos para escribir la historia del puente con sus fuentes. Sobra uno.',
        { titulo: 'Cómo escribir la historia del puente', pasos: ['Reunir fuentes de distintas épocas y autores', 'Hacer la ficha de cada una: quién, cuándo y para qué',
          'Señalar lo que cada fuente prueba y lo que calla', 'Contrastar las que hablan del mismo hecho', 'Escribir una conclusión que no diga más de lo que prueban'],
          extra: ['Quedarse solo con la fuente que más nos gusta'] },
        'Se reúnen fuentes variadas, se fichan, se mide qué prueba cada una, se contrastan y se concluye sin exagerar. Escoger solo la que gusta es hacer propaganda, no historia.',
        ['No se puede contrastar sin saber antes qué prueba cada fuente.', 'Lo último es la conclusión.'], 'Varias fuentes, bien medidas, pesan más que una.'],
    ],
    'La foto prueba el acto pero no el acuerdo de todos, el conteo mide vehículos y no comercio, y la historia se escribe contrastando fuentes.', 'Para cada fuente: qué prueba, qué calla y con qué otra se compara.');
}
