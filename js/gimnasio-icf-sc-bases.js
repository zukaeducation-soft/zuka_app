// Gimnasio de Sociales del Preicfes, mundo bases, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  // ----------------------------------------------------------------------------- tiempo-1 · la estación del tren
  reto('tiempo-1', ['icf-sc-bases-1', 'icf-sc-bases-2'], 2, 'La estación que volvió a abrir', 'Siglos, orden y lugar',
    'Un pueblo de Boyacá convierte su vieja estación del tren en museo. Los guías arman la historia: ordenar, fechar y ubicar.', [
      ['Ordena la historia', 'Primero el orden: una línea de tiempo pone lo más antiguo a la izquierda.', 'sc-linea',
        'El museo cuenta la historia de la estación. Ordena los hechos del más antiguo al más reciente.', { modo: 'ordena', desde: 1500, hasta: 2030, hechos: [
          { t: 'Llega el primer tren a la estación', a: 1925, icono: 'ferrocarril' }, { t: 'Se funda el pueblo junto al camino real', a: 1556, icono: 'iglesia' },
          { t: 'Pasa el último tren de pasajeros', a: 1991, icono: 'reloj' }, { t: 'La estación abre como museo', a: 2023, icono: 'libro' }] },
        'Primero la fundación (1556), luego el primer tren (1925), el último tren (1991) y el museo (2023).',
        ['Busca el hecho con el año más pequeño: ese va a la izquierda.', 'Después compara los años del siglo XX entre sí.'],
        'Ordenar es comparar años: el menor va primero, sin importar en qué orden aparezcan escritos.'],
      ['Fecha la carta', 'Con la fecha de una fuente se saca su siglo, su década y cuánto tiempo pasó.', 'sc-fuente',
        'Una carta del archivo del museo. Completa su ficha de tiempo.', { modo: 'contexto',
          fuente: { tipo: 'carta', titulo: 'Carta del jefe de estación', ficha: { autor: 'El jefe de estación', fecha: '3 de marzo de 1925', lugar: 'Boyacá' },
            texto: ['Señor alcalde: hoy llegó el primer tren con carga de café y de sal.', 'El pueblo entero salió a la plaza a recibirlo.', 'Ruego enviar dos faroles más para el andén.'] },
          casillas: ['Siglo de la carta', 'Década', 'Años desde la fundación (1556)'], answer: ['siglo XX', 'década de 1920', '369 años'], extra: ['siglo XIX', 'década de 1930', '469 años'] },
        '1925: 19 + 1 es el siglo XX; está entre 1920 y 1929; y 1925 − 1556 = 369 años.',
        ['Mira la fecha que trae la carta abajo, en su ficha.', 'Para los años: resta el año menor del mayor, cifra por cifra.'],
        'La ficha de una fuente (autor, fecha, lugar) es la primera pista para ubicarla en el tiempo.'],
      ['Ubica el recorrido', 'Ahora el mapa: el museo hace una ruta por lugares históricos cercanos.', 'sc-ubica',
        'El museo arma una excursión. Suelta cada lugar donde queda en el mapa. Una ficha no es de esta zona.', { base: 'colombia', caja: ['CO-BOY', 'CO-CUN', 'CO-SAN'],
          fichas: [{ t: 'Tunja, capital de Boyacá', a: 'Tunja' }, { t: 'Puente de Boyacá, batalla de 1819', a: { lon: -73.42, lat: 5.45 } }, { t: 'Villa de Leyva, plaza colonial', a: { lon: -73.52, lat: 5.63 } }],
          extra: [{ t: 'Ciudad amurallada de Cartagena' }], capas: { capitales: true } },
        'Tunja es la capital; el Puente de Boyacá queda al sur de Tunja y Villa de Leyva, al occidente. Cartagena está en la costa Caribe, lejos de Boyacá.',
        ['Empieza por la capital, que está marcada en el mapa.', 'Los otros dos lugares quedan muy cerca de ella: uno al sur y otro al occidente.'],
        'En un mapa conviene ubicar primero lo que ya conoces (la capital) y usarlo de punto de referencia.'],
    ], 'Fundación 1556, primer tren 1925 (siglo XX, década de 1920, 369 años después) y una ruta por Tunja, el Puente de Boyacá y Villa de Leyva.',
    'Una buena historia une tres cosas: el orden de los hechos, su fecha exacta y el lugar donde ocurrieron.');

  // ----------------------------------------------------------------------------- tiempo-2 · el acueducto de la vereda
  reto('tiempo-2', ['icf-sc-bases-2', 'icf-sc-bases-3'], 3, 'El acueducto de la vereda', 'Norma, autoridad y Estado',
    'Una vereda de Santander organiza su propio acueducto. ¿Cómo se ponen las reglas, qué clase de normas son y quién las hace cumplir?', [
      ['Del problema a la regla', 'Una regla que se acuerda entre todos se respeta más. Sigue el camino.', 'sc-camino',
        'Ordena cómo la vereda llegó a tener reglas para el agua. Sobra una estación.', {
          titulo: 'El agua de la vereda', pasos: ['En verano, las casas de arriba dejan sin agua a las de abajo', 'La junta del acueducto convoca a todas las familias', 'La asamblea vota turnos y una cuota mensual', 'Las reglas quedan escritas en los estatutos', 'La junta cobra la cuota y vigila los turnos'],
          extra: ['Cada familia toma el agua que quiera'] },
        'Hay un problema, la junta reúne a todos, se vota, se escribe y la autoridad elegida lo hace cumplir. Que cada quien tome lo que quiera es el problema, no la solución.',
        ['Empieza por lo que salió mal en verano.', 'Antes de cobrar una cuota, alguien tuvo que votarla.'],
        'Las normas acordadas siguen un orden: problema, reunión, decisión, escritura y cumplimiento.'],
      ['¿Qué clase de norma?', 'No todas las normas son iguales: depende de quién reacciona si se rompen.', 'sc-puerta',
        'En la vereda se rompen varias normas. Lleva cada caso a su puerta.', {
          puertas: [{ t: 'Norma moral', sub: 'solo le reclama su conciencia' }, { t: 'Norma social', sub: 'los vecinos lo critican' }, { t: 'Norma jurídica', sub: 'el Estado la puede sancionar' }],
          casos: [{ nombre: 'Don Aurelio', t: 'Echa los residuos de su porqueriza a la quebrada, contra la ley ambiental.', p: 2, persona: { pelo: 'canas', ropa: 'p' } },
            { nombre: 'Yesenia', t: 'No va al convite para limpiar el tanque, aunque todos van.', p: 1, persona: { pelo: 'largo', ropa: 'c' } },
            { nombre: 'Esteban', t: 'Ve que la llave del tanque gotea y no avisa a nadie.', p: 0, persona: { pelo: 'corto', ropa: 'l', piel: 1 } }] },
        'Contaminar la quebrada viola una ley: la autoridad ambiental puede sancionar (jurídica). Faltar al convite trae críticas (social). Callar lo de la llave solo pesa en la conciencia (moral).',
        ['Pregúntate si hay una ley del Estado de por medio.', 'Si no hay ley, mira si quien reacciona es el grupo o solo la propia persona.'],
        'La clase de norma se reconoce por la reacción: conciencia, grupo o Estado.'],
      ['¿Quién decide qué?', 'Cuando la vereda no puede sola, acude a autoridades de distintos niveles.', 'sc-poder',
        'El acueducto pide ayuda a varias autoridades. Lleva cada una a su nivel del Estado.', { modo: 'niveles', fichas: [
          { t: 'Alcaldía del municipio', sala: 2 }, { t: 'Gobernación de Santander', sala: 1 }, { t: 'Ministerio de Vivienda', sala: 0 },
          { t: 'Concejo municipal', sala: 2 }, { t: 'Asamblea departamental', sala: 1 }, { t: 'Congreso de la República', sala: 0 }] },
        'Alcaldía y concejo son del municipio; gobernación y asamblea, del departamento; los ministerios y el Congreso, de la Nación.',
        ['Piensa cuánto territorio cubre cada autoridad.', 'Un ministerio trabaja para todo el país; una alcaldía, para un solo municipio.'],
        'Municipio, departamento y Nación: cada nivel tiene su autoridad que ejecuta y su corporación que hace normas.'],
    ], 'Reglas acordadas en asamblea, tres clases de normas según quién reacciona y autoridades del municipio, el departamento y la Nación.',
    'Una comunidad organizada pone sus propias reglas, pero hay normas que solo el Estado puede hacer cumplir.');
}
