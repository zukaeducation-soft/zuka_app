// Gimnasio de Sociales del Preicfes, mundo ciudadania, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  // ----------------------------------------------------------------------------- ciudadania-1 · la ruta escolar
  reto('ciudadania-1', ['icf-sc-ciudadania-1', 'icf-sc-ciudadania-2'], 2, 'La ruta escolar de la vereda', 'Derecho, deber, favor y nivel',
    'Los niños de una vereda caminan dos horas hasta el colegio. La comunidad consigue una ruta escolar. ¿Qué fue un derecho, qué un deber, qué un favor y quién responde?', [
      ['Separa las tres palabras', 'Primero distingue: ¿se exige, se cumple o se agradece?', 'sc-puerta',
        'En la historia de la ruta aparecen varias acciones. Lleva cada una a su puerta.', {
          puertas: [{ t: 'Derecho', sub: 'se puede exigir' }, { t: 'Deber', sub: 'se está obligado a cumplirlo' }, { t: 'Favor', sub: 'se agradece, no se exige' }],
          casos: [{ nombre: 'Los niños', t: 'Estudian gratis en el colegio público, aunque vivan lejos.', p: 0, persona: { pelo: 'corto', ropa: 'c', cara: 'feliz' } },
            { nombre: 'Don Libardo', t: 'Antes de la ruta, llevaba a los niños en su camioneta porque quería.', p: 2, persona: { pelo: 'canas', ropa: 'p' } },
            { nombre: 'Los padres', t: 'Mandan a sus hijos al colegio todos los días.', p: 1, persona: { pelo: 'largo', ropa: 't', piel: 1 } },
            { nombre: 'El conductor', t: 'Respeta los límites de velocidad en la carretera.', p: 1, persona: { pelo: 'corto', ropa: 'a', piel: 2 } }] },
        'La educación de los niños se puede exigir al Estado; los padres están obligados a enviar a sus hijos al colegio y el conductor, a respetar las normas de tránsito; lo de don Libardo era voluntario.',
        ['Pregúntate si alguien podría reclamar ante una autoridad.', 'Si nadie obligaba a la persona, no es lo mismo que una obligación.'],
        'Lo que se agradece no se puede exigir, y lo que se puede exigir no hay que agradecerlo como favor.'],
      ['¿Quién responde?', 'Cada nivel del Estado tiene sus tareas. Ubica a cada autoridad.', 'sc-poder',
        'La ruta pasa por varias manos. Lleva cada autoridad o norma a su nivel del Estado.', { modo: 'niveles', fichas: [
          { t: 'Ministerio de Educación, que fija las reglas del transporte escolar', sala: 0 }, { t: 'Secretaría de educación del departamento', sala: 1 },
          { t: 'Alcaldía, que contrata la ruta', sala: 2 }, { t: 'Concejo municipal, que aprueba el presupuesto', sala: 2 }, { t: 'Asamblea departamental', sala: 1 }] },
        'El ministerio es de la Nación; la secretaría departamental y la asamblea, del departamento; la alcaldía y el concejo, del municipio.',
        ['Fíjate en el nombre: ministerio, departamento o municipio.', 'Quien contrata un bus para una vereda trabaja muy cerca de ella.'],
        'Saber de qué nivel es cada autoridad evita reclamos mal dirigidos.'],
      ['Si la ruta se cae', 'Ahora el reclamo: el bus deja de pasar y nadie explica por qué.', 'sc-camino',
        'El bus dejó de pasar. Ordena lo que hacen los padres para reclamar. Sobra una estación.', {
          titulo: 'Reclamar la ruta', pasos: ['El bus deja de pasar por la vereda', 'Los padres presentan un derecho de petición a la alcaldía', 'La alcaldía tiene, por regla general, quince días hábiles para responder', 'Si no responde y los niños no pueden estudiar, acuden a una tutela'],
          extra: ['Los padres le piden el favor al conductor de que vuelva'] },
        'Primero el problema, luego la petición, el plazo de respuesta y, si el derecho a la educación sigue en riesgo, la tutela. Pedir un favor no obliga a nadie.',
        ['Empieza por pedir una explicación por escrito.', 'La tutela es para cuando un derecho fundamental sigue en riesgo.'],
        'Un derecho se reclama con herramientas y en orden: primero se pide, luego se exige ante un juez.'],
    ], 'Transporte para estudiar: un derecho; enviar a los hijos y respetar las normas: deberes; la camioneta de don Libardo: un favor. Responden la alcaldía, el departamento y la Nación.',
    'Distinguir derecho, deber y favor y saber de qué nivel es cada autoridad permite reclamar donde corresponde.');

  // ----------------------------------------------------------------------------- ciudadania-2 · la feria de las lenguas
  reto('ciudadania-2', ['icf-sc-ciudadania-2', 'icf-sc-ciudadania-3'], 3, 'La feria de las lenguas', 'Diversidad e igualdad',
    'Un colegio del Cauca celebra la feria de las lenguas de Colombia. Hay que ubicarlas, leer la Constitución y resolver un conflicto.', [
      ['El mapa de las lenguas', 'Cada lengua vive en un territorio: el mapa ayuda a recordarlo.', 'sc-ubica',
        'Suelta cada lengua donde vive la mayor parte de quienes la hablan. Una ficha no es de Colombia.', { base: 'colombia',
          fichas: [{ t: 'Wayuunaiki', a: 'CO-LAG' }, { t: 'Creole raizal', a: 'CO-SAP' }, { t: 'Lengua palenquera', a: 'CO-BOL' }, { t: 'Nasa yuwe', a: 'CO-CAU' }, { t: 'Tikuna', a: 'CO-AMA' }],
          extra: [{ t: 'Guaraní' }] },
        'El wayuunaiki se habla en La Guajira; el creole, en San Andrés y Providencia; la lengua palenquera, en San Basilio de Palenque (Bolívar); el nasa yuwe, en el Cauca; y el tikuna, junto al Amazonas. El guaraní es de Paraguay.',
        ['Piensa en el pueblo que habla cada lengua y en dónde vive.', 'Una lengua es de un archipiélago y otra, de un pueblo fundado por personas que escaparon de la esclavitud.'],
        'En Colombia se hablan más de sesenta lenguas indígenas, además del creole, la lengua palenquera y el romaní.'],
      ['Lo que dice la Constitución', 'Busca la prueba en el texto, no en lo que crees.', 'sc-fuente',
        'La feria cuelga un cartel con el artículo 10. Toca los trozos que sostienen la idea.', { modo: 'toca', idea: 'En las comunidades con lengua propia, los niños pueden estudiar en ella.',
          fuente: { tipo: 'constitucion', titulo: 'Constitución Política de Colombia, artículo 10', ficha: { autor: 'Asamblea Nacional Constituyente', fecha: '1991', lugar: 'Bogotá' },
            texto: ['El castellano es el idioma oficial de Colombia.', 'Las lenguas y dialectos de los grupos étnicos son también oficiales en sus territorios.', 'La enseñanza que se imparta en las comunidades con tradiciones lingüísticas propias será bilingüe.'] },
          sostienen: [1, 2] },
        'Que las lenguas étnicas sean oficiales en sus territorios y que la enseñanza allí sea bilingüe sostienen la idea; la primera frase habla solo del castellano.',
        ['Busca los trozos que hablan de las lenguas de los grupos étnicos.', 'Bilingüe quiere decir en dos lenguas: la propia y el castellano.'],
        'Una idea queda probada cuando una frase de la fuente la dice o la implica sin inventar.'],
      ['Un conflicto en el salón', 'La diversidad también es igualdad: nadie puede ser discriminado por su lengua.', 'sc-causa',
        'Arma la cadena del conflicto: cada eslabón provoca el siguiente. Sobra una ficha que pasó el mismo día.', { modo: 'cadena', fija: [0],
          cadena: ['Unos compañeros se burlan del acento de Yuli, que habla nasa yuwe', 'Yuli deja de participar en clase', 'La personera estudiantil lleva el caso al comité de convivencia', 'El comité organiza un taller sobre las lenguas del país'],
          trampas: ['Ese día hubo partido de microfútbol en el patio'] },
        'La burla hace que Yuli se calle; por eso la personera acude al comité, que responde con un taller. El partido de microfútbol coincidió en el día, pero no tuvo nada que ver.',
        ['Para cada ficha pregúntate qué la provocó.', 'Lo que solo pasó el mismo día no es causa.'],
        'Burlarse del acento de alguien va contra la igualdad que protege la Constitución.'],
    ], 'Wayuunaiki en La Guajira, creole en San Andrés, palenquero en Bolívar, nasa yuwe en el Cauca y tikuna en el Amazonas; lenguas oficiales en sus territorios y educación bilingüe; y la burla, discriminación.',
    'Un país diverso protege sus lenguas con la Constitución y con la igualdad de trato en la vida diaria.');
}
