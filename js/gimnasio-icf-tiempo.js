// Gimnasio del Preicfes · Sociales · mundo base «Tiempo, Mapa y Estado» (spec 2026-11-30-preicfes-sc-bases): un reto de Fuerza y
// uno de Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F, T } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const ESTACION = D('estacion-tren', 'La estación que volvió a abrir', [
    'La estación del tren se inauguró en 1925 y durante décadas fue el corazón del pueblo: por allí salían el café y llegaban las noticias.',
    'En la década de 1970 los camiones reemplazaron al tren, y en 1982 la estación cerró sus puertas. El edificio quedó abandonado.',
    'En 2010 un grupo de jóvenes la recuperó como biblioteca. Hoy, en el siglo XXI, el viejo andén se llena de estudiantes.',
    'Entre la inauguración y el cierre pasaron cincuenta y siete años; entre el cierre y la biblioteca, veintiocho.']);
  reto('tiempo-1', ['icf-sc-bases-1', 'icf-sc-bases-2'], 2, 'La estación que volvió a abrir', 'Siglos y orden', 'Un edificio con cien años de historia. Ubica cada hecho en su siglo y en su orden.', [
    ['Cada año en su siglo', 'Dos primeras cifras más uno.', 'genero-o-cita', 'Lleva cada año a su siglo. Algunos van en el mismo.',
      { doc: ESTACION, rot: ['siglo XX', 'siglo XXI'], ...F(['1925', 0, 'Dos primeras cifras, 19, más uno.'], ['1982', 0, 'Dos primeras cifras, 19, más uno.'], ['2010', 1, 'Dos primeras cifras, 20, más uno.']), luz: [[1, '1925'], [2, '1982'], [3, '2010']], bien: 'XX, XX y XXI.' },
      '1925 y 1982 son del siglo XX; 2010, del XXI.', ['Toma las dos primeras cifras y súmales uno.', 'El siglo XXI empezó en 2001.'], '1925 y 1982: XX; 2010: XXI.'],
    ['En orden', 'Del más antiguo al más reciente.', 'pasos-del-proceso', 'Ordena los hechos de la estación. El primero está en su puesto.',
      { doc: ESTACION, que: 'la línea de tiempo', de: 'La estación', fija: 1, ini: [0, 2, 3, 1], tiras: ['Se inaugura la estación.', 'Los camiones reemplazan al tren.', 'La estación cierra.', 'Se abre la biblioteca.'], mira: ['', 'Pasó en la década de 1970.', 'Pasó en 1982.', 'Pasó en 2010.'], bien: '1925, años 70, 1982 y 2010.' },
      'Inauguración (1925), camiones (años 70), cierre (1982) y biblioteca (2010).', ['Busca el año o la década de cada hecho.', 'Ordénalos de menor a mayor.'], '1925 → 1970s → 1982 → 2010.']],
    'La estación es del siglo XX y la biblioteca, del XXI; el orden es inauguración, camiones, cierre y biblioteca.', 'Primero el siglo de cada año; después, el orden en la línea.');

  const VEREDA = D('vereda-acueducto', 'El acueducto de la vereda', [
    'En una vereda del sur del Tolima, el agua llegaba por una manguera desde un nacimiento en la montaña. Cada quien la usaba como quería y en verano no alcanzaba.',
    'La junta de acción comunal, elegida por los vecinos, convocó una asamblea. Allí acordaron turnos de riego, una cuota mensual para arreglar los tubos y la prohibición de lavar carros con esa agua.',
    'Un vecino se negó a pagar la cuota y siguió lavando su camioneta. La junta no podía multarlo, así que acudió a la alcaldía, una autoridad del Estado.',
    'La alcaldía le recordó que el agua de los nacimientos está protegida por la ley y que lavar carros allí podía traerle una sanción. El vecino empezó a cumplir.']);
  reto('tiempo-2', ['icf-sc-bases-2', 'icf-sc-bases-3'], 3, 'El acueducto de la vereda', 'Norma, autoridad y Estado', 'Una vereda organiza su agua. ¿Qué normas hay y quién las hace cumplir?', [
    ['Clases de normas', 'Pregunta qué pasa si alguien rompe la norma.', 'genero-o-cita', '¿Qué clase de norma es cada una?',
      { doc: VEREDA, rot: ['acuerdo de la comunidad', 'norma jurídica del Estado'], ...F(['Turnos de riego', 0, '¿La acordó la asamblea o la dicta una ley?'], ['Cuota mensual para los tubos', 0, '¿La acordó la asamblea o la dicta una ley?'], ['Protección legal de los nacimientos', 1, '¿Viene de la ley y puede traer una sanción del Estado?']), luz: [[2, 'acordaron turnos de riego'], [4, 'protegida por la ley']], bien: 'Acuerdos de la junta y una ley del Estado.' },
      'Los turnos y la cuota los acordó la asamblea; la protección de los nacimientos es una ley que el Estado hace cumplir.', ['Busca quién creó cada norma.', 'La que puede traer una sanción del Estado es jurídica.'], 'Acuerdos y ley.'],
    ['Quién la hace cumplir', 'Una autoridad del Estado puede sancionar; la junta, no.', 'sella-parrafo', '«Según el texto, en el caso del acueducto ocurrió todo esto, **EXCEPTO**:» Ata cada opción al párrafo que la cuenta.',
      { doc: VEREDA, ...T(['La junta convocó una asamblea', 1, 'Busca quién convocó.'], ['Un vecino se negó a pagar', 2, 'Busca al vecino de la camioneta.'], ['La alcaldía recordó la ley', 3, 'Busca lo que hizo la alcaldía.'], ['La junta le puso una multa al vecino', 4, '¿La junta podía multarlo?']), luz: [[2, 'convocó una asamblea'], [3, 'La junta no podía multarlo']], bien: 'La junta no multó a nadie: acudió al Estado.' },
      'La asamblea, el vecino y la alcaldía están en los párrafos 2, 3 y 4. El texto dice que la junta no podía multarlo: esa es la intrusa.', ['Lleva cada opción a su párrafo.', 'Lee el párrafo 3: ¿la junta multó o acudió a alguien?'], 'La junta acudió a la alcaldía.']],
    'Los turnos y la cuota son acuerdos de la comunidad; la protección del agua es una ley, y la alcaldía, autoridad del Estado, la hizo cumplir.', 'Las comunidades acuerdan; el Estado hace cumplir la ley.');
}
