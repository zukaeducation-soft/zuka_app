// Gimnasio de Sociales del Preicfes, mundo historia, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-sc-economia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('hist-1', ['icf-sc-historia-1', 'icf-sc-historia-2'], 2, 'La familia de Charalá', 'Fechas, rutas y causas',
    'Una familia de Charalá, en Santander, guarda la historia de cinco generaciones. Cada abuelo vivió un momento distinto del país. Ordénalos, sigue sus caminos y explica sus cambios.', [
      ['Cinco abuelos, cinco fechas', 'Ancla primero la fecha que mejor conoces.', 'sc-linea', 'Pon cada momento de la familia en su año, de 1770 a 1910.',
        { modo: 'ubica', desde: 1770, hasta: 1910, hechos: [
          { t: 'El tatarabuelo marcha con los comuneros', a: 1781, icono: 'grupo' },
          { t: 'El bisabuelo pelea en el Puente de Boyacá', a: 1819, icono: 'espada' },
          { t: 'Una abuela queda libre por la ley de abolición', a: 1852, icono: 'balanza' },
          { t: 'El abuelo lee la nueva constitución federal de Rionegro', a: 1863, icono: 'libro' },
          { t: 'El padre cae preso en la Guerra de los Mil Días', a: 1900, icono: 'casa' }] },
        'Comuneros (1781), Boyacá (1819), la abolición que rigió desde el 1 de enero de 1852, Rionegro (1863) y los Mil Días (1899–1902): cinco generaciones, cinco momentos.',
        ['Empieza por la batalla del 7 de agosto.', 'Una ley puede aprobarse un año y empezar a regir el siguiente: fíjate en la palabra «queda libre».'], 'Un siglo en cinco abuelos.'],
      ['El camino del bisabuelo', 'Una campaña militar avanza de pueblo vecino en pueblo vecino.', 'sc-ruta', 'El bisabuelo se unió en los Llanos a la Campaña Libertadora de 1819. Une sus paradas en orden. Sobra una.',
        { base: 'colombia', caja: ['CO-CAS', 'CO-BOY', 'CO-CUN'], lugares: [
          { id: 'pore', t: 'Pore', p: { lon: -71.99, lat: 5.73 } }, { id: 'paya', t: 'Paya', p: { lon: -72.42, lat: 5.62 } },
          { id: 'socha', t: 'Socha', p: { lon: -72.69, lat: 5.99 } }, { id: 'vargas', t: 'Pantano de Vargas', p: { lon: -73.1, lat: 5.75 } },
          { id: 'boyaca', t: 'Puente de Boyacá', p: { lon: -73.42, lat: 5.45 } }],
          orden: ['pore', 'paya', 'socha', 'vargas', 'boyaca'], extra: [{ id: 'honda', t: 'Honda', p: { lon: -74.75, lat: 5.2 } }] },
        'De Pore subieron a Paya, cruzaron el páramo hasta Socha, vencieron en el Pantano de Vargas el 25 de julio y en el Puente de Boyacá el 7 de agosto. Honda no estaba en el camino.',
        ['Sale de los Llanos y sube hacia el altiplano, de oriente a occidente.', 'Las dos batallas van al final: primero la del pantano.'], 'Pore → Paya → Socha → Vargas → Boyacá.'],
      ['La libertad de la abuela', 'Causa es lo que llevó al hecho; consecuencia, lo que vino por él.', 'sc-causa', 'Arma las causas y las consecuencias de la abolición de la esclavitud (1851). Una ficha solo coincidió en el tiempo.',
        { modo: 'ramas', hecho: 'El Congreso abole la esclavitud (1851)',
          causas: ['Durante siglos los esclavizados resisten, huyen y compran su libertad', 'Los liberales en el gobierno defienden la igualdad ante la ley'],
          consecuencias: ['Los esclavistas del Cauca se levantan en armas', 'Los libertos quedan libres, pero casi siempre sin tierra'],
          trampas: ['Ese año se descubre oro en Australia'] },
        'La resistencia de siglos y un gobierno liberal llevaron a la ley; los esclavistas respondieron con una guerra y los libertos quedaron sin tierra. El oro de Australia solo coincide en el año.',
        ['Pregunta si cada ficha tiene que ver con la esclavitud en la Nueva Granada.', 'Lo que pasó al otro lado del mundo ese año no explica la ley.'], 'Coincidir no es causar.'],
      ['La carta del padre', 'Una carta prueba lo que vio quien la escribe, no lo que imagina.', 'sc-fuente', 'Una carta del padre, preso en la guerra. ¿Qué puede probar y qué no?',
        { modo: 'prueba', fuente: { tipo: 'carta', titulo: 'Querida Eloísa:', ficha: { autor: 'Un soldado de Charalá', fecha: 'Agosto de 1900', lugar: 'Bucaramanga' },
          texto: ['Te escribo desde la cárcel; caí preso después de la batalla.', 'Aquí somos más de doscientos y dan una sola comida al día.', 'Dicen que la guerra se acaba antes de Navidad.', 'Creo que los generales pelean por su partido y no por nosotros.'] },
          afirmaciones: [{ t: 'Quien escribe estaba preso en agosto de 1900.', prueba: true },
            { t: 'Según la carta, a los presos les daban una comida al día.', prueba: true },
            { t: 'La guerra terminó antes de Navidad de 1900.', prueba: false },
            { t: 'Los generales peleaban solo por su partido.', prueba: false }] },
        'La carta prueba lo que vivía el soldado. Lo de Navidad es un rumor (y fue falso: la guerra duró hasta 1902) y lo de los generales, su opinión.',
        ['Marca las palabras «dicen» y «creo».', 'Un rumor o una opinión no se vuelven prueba por estar escritos.'], 'Visto, rumor y opinión.'],
    ],
    'Comuneros, Boyacá, abolición, Rionegro y Mil Días; la campaña subió de Pore a Boyacá; la abolición nació de la resistencia y de los liberales; la carta prueba lo vivido, no los rumores.', 'Fecha, lugar, causa y fuente: cuatro herramientas para cualquier historia.');

  reto('hist-2', ['icf-sc-historia-3'], 3, 'El pacto', 'Del pacto cerrado a la Constitución abierta',
    'De 1948 a 2016, Colombia pasó por un pacto entre dos partidos, una constitución nueva y un acuerdo de paz. Ordena el camino, explica cómo nació la Constitución, compárala con la vieja y decide quién apoyaría un pacto.', [
      ['El camino', 'Separa lo que pasó antes y después de la Constitución vigente.', 'sc-linea', 'Ordena los hechos, del más antiguo al más reciente.',
        { modo: 'ordena', desde: 1945, hasta: 2020, hechos: [
          { t: 'El Bogotazo', a: 1948, icono: 'persona' },
          { t: 'Golpe del general Rojas Pinilla', a: 1953, icono: 'espada' },
          { t: 'Plebiscito del Frente Nacional', a: 1957, icono: 'urna' },
          { t: 'La séptima papeleta', a: 1990, icono: 'urna' },
          { t: 'Diálogos del Caguán', a: 1999, icono: 'paloma' },
          { t: 'Acuerdo del Teatro Colón', a: 2016, icono: 'libro' }] },
        '1948 desata la Violencia; en 1953 llega un gobierno militar; en 1957 se aprueba el pacto; en 1990 los estudiantes empujan una nueva constitución; en 1999 se intenta la paz y en 2016 se firma.',
        ['Las tres primeras fichas caben en una sola década.', 'La papeleta va justo antes de la Constitución que hoy rige.'], 'De la violencia al acuerdo.'],
      ['La papeleta de los estudiantes', 'Cada eslabón debe pasar por culpa del anterior.', 'sc-causa', 'Cómo nació la Constitución de 1991. Arma la cadena. Sobran dos.',
        { modo: 'cadena', fija: [0], cadena: ['Asesinan a varios candidatos presidenciales (1989–1990)', 'Estudiantes proponen votar una séptima papeleta por una nueva constitución', 'Millones la depositan y se convoca una Asamblea Constituyente', 'Se proclama la Constitución de 1991'],
          trampas: ['La selección vuelve a un Mundial después de 28 años', 'El Frente Nacional se renueva por veinte años más'] },
        'La violencia contra la política movió a los estudiantes; la papeleta no oficial reunió millones de votos y abrió la Asamblea. El Mundial de 1990 solo coincidió, y el Frente Nacional había terminado en 1974.',
        ['Pregunta qué hizo que la gente quisiera cambiar las reglas.', 'Descarta lo que pasó ese año sin relación con la Constitución.'], 'De la crisis a la Constituyente.'],
      ['Dos constituciones', 'Compara dónde queda el poder y quién cabe en el país.', 'sc-puerta', '¿Qué constitución dice cada cosa?',
        { puertas: [{ t: 'Constitución de 1886', sub: 'centralista y confesional' }, { t: 'Constitución de 1991', sub: 'pluralista y de derechos' }],
          casos: [
            { nombre: 'La diversidad', t: 'El Estado reconoce y protege la diversidad étnica y cultural de la nación.', p: 1, persona: { ropa: 'l', pelo: 'largo', piel: 2 } },
            { nombre: 'La religión', t: 'La religión católica es la de la nación y la protegen los poderes públicos.', p: 0, persona: { ropa: 'p', pelo: 'canas' } },
            { nombre: 'Un juez rápido', t: 'Cualquier persona puede pedir a un juez que proteja un derecho fundamental.', p: 1, persona: { ropa: 'a', pelo: 'corto' } },
            { nombre: 'Los gobernadores', t: 'Los nombra el presidente de la República.', p: 0, persona: { ropa: 't', pelo: 'corto', gafas: true } }] },
        'La de 1886 era confesional y centralista: el presidente nombraba gobernadores. La de 1991 reconoce la diversidad, crea la tutela y hace que los gobernadores se elijan.',
        ['Busca qué norma cuida la diversidad y los derechos de cada persona.', 'Nombrar gobernadores desde Bogotá es señal de centralismo.'], 'Dos maneras de ver el país.'],
      ['El acuerdo en las urnas', 'Cada actor juzga desde lo que gana o teme perder.', 'sc-actores', 'Octubre de 2016: se vota el acuerdo de paz. ¿Qué haría cada uno con la propuesta?',
        { modo: 'acepta', lugar: 'calle', tres: true, propuesta: 'Las FARC dejan las armas, cuentan la verdad ante la JEP y reciben sanciones con trabajos de reparación en vez de cárcel común.',
          actores: [{ nombre: 'Excombatiente', rol: 'quiere volver a la vida civil', persona: { ropa: 'a', pelo: 'corto' } },
            { nombre: 'Madre de un desaparecido', rol: 'busca a su hijo', persona: { ropa: 't', pelo: 'canas', cara: 'triste' } },
            { nombre: 'Opositor', rol: 'pide cárcel para los jefes', persona: { ropa: 'p', pelo: 'corto', gafas: true } }],
          acepta: ['si', 'condicion', 'no'] },
        'El excombatiente gana una salida; la madre apoya si de verdad le dicen dónde está su hijo; el opositor rechaza las penas sin cárcel. En la votación ganó el no por muy poco y el acuerdo se renegoció.',
        ['Pregunta qué pide cada uno antes de dar su apoyo.', 'Aceptar con condición significa: sí, siempre que se cumpla algo.'], 'Sí, con condición y no.'],
    ],
    'Bogotazo, Rojas, Frente Nacional, séptima papeleta, Caguán y acuerdo; la Constitución nació de una crisis y de un voto estudiantil; abrió el país que la de 1886 cerraba; y el acuerdo dividió posturas.', 'Pactar no es lo mismo que incluir: mira quién quedó dentro y quién fuera.');
}
