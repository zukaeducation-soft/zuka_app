// Datos de ejemplo del kit SC (js/games/sc-kit.js): un ejercicio por juego y modo, con una respuesta errada típica. Los usan
// tests/sc-kit.test.js (require) y la galería tests/robot-sc.js (fetch + eval en la página). Sirven de molde a quien escriba las
// lecciones de Sociales: cada entrada es [juego, params, estado errado]. Textos originales; las fuentes son inventadas y verosímiles.
var SC_MUESTRAS = (() => {
  const juegos = [
    ['sc-linea', { modo: 'ubica', desde: 1775, hasta: 1830, hechos: [
      { t: 'Levantamiento de los Comuneros en el Socorro', a: 1781, icono: 'fuego' },
      { t: 'Grito del 20 de julio en Santafé', a: 1810, icono: 'bandera' },
      { t: 'Batalla del Puente de Boyacá', a: 1819, icono: 'espada' },
      { t: 'Congreso de Cúcuta: nace la Gran Colombia', a: 1821, icono: 'libro' }] },
    { anos: [1781, 1819, 1810, 1821] }],

    ['sc-linea', { modo: 'ordena', desde: 1490, hasta: 1720, hechos: [
      { t: 'Fundación de Santafé de Bogotá', a: 1538, icono: 'iglesia' },
      { t: 'Los barcos de Colón llegan a las Antillas', a: 1492, icono: 'barco' },
      { t: 'Se crea el Virreinato de la Nueva Granada', a: 1717, icono: 'corona' },
      { t: 'Fundación de Santa Marta', a: 1525, icono: 'ancla' }] },
    { orden: [2, 0, 3, 1] }],

    ['sc-linea', { modo: 'periodo', desde: 1490, hasta: 1910, hechos: [
      { t: 'Conquista', a: [1499, 1550] }, { t: 'Colonia', a: [1550, 1810] },
      { t: 'Independencia', a: [1810, 1819] }, { t: 'Primeras repúblicas', a: [1819, 1903] }], extra: ['Frente Nacional'] },
    { fill: ['Colonia', 'Conquista', 'Independencia', 'Primeras repúblicas'] }],

    ['sc-causa', { modo: 'cadena', fija: [0], cadena: [
      'Napoleón invade España y apresa al rey (1808)',
      'En América nadie sabe a quién obedecer',
      'Los cabildos forman juntas de gobierno propias',
      'Varias juntas terminan declarando la independencia'],
      trampas: ['Se imprime en Santafé uno de los primeros periódicos', 'Llega a la Nueva Granada la vacuna contra la viruela'] },
    { fill: ['Napoleón invade España y apresa al rey (1808)', 'Los cabildos forman juntas de gobierno propias', 'En América nadie sabe a quién obedecer', 'Varias juntas terminan declarando la independencia'] }],

    ['sc-causa', { modo: 'ramas', hecho: 'El Bogotazo, 9 de abril de 1948',
      causas: ['Asesinan a Jorge Eliécer Gaitán en pleno centro', 'Crece la rivalidad violenta entre liberales y conservadores'],
      consecuencias: ['Buena parte del centro de Bogotá queda destruida', 'La Violencia se extiende con más fuerza por el campo'],
      trampas: ['Ese mes se reunía en la ciudad una conferencia de países americanos'] },
    { fill: ['Buena parte del centro de Bogotá queda destruida', 'Crece la rivalidad violenta entre liberales y conservadores', 'Asesinan a Jorge Eliécer Gaitán en pleno centro', 'La Violencia se extiende con más fuerza por el campo'] }],

    ['sc-red', { problema: 'La deforestación en la Amazonia', dimensiones: ['Económica', 'Social', 'Ambiental', 'Política'],
      efectos: [
        { t: 'Se pierden especies y se secan quebradas', d: 2 },
        { t: 'Ganadería y cultivos que dan dinero rápido', d: 0 },
        { t: 'Choques por la tierra entre colonos y comunidades indígenas', d: 1 },
        { t: 'Normas de protección que casi nadie hace cumplir', d: 3 },
        { t: 'Menos lluvia para los cultivos de otras regiones', d: 2 }],
      aristas: [[1, 0], [0, 4], [3, 1], [1, 2]] },
    { en: [2, 0, 1, 3, 2], aristas: [[1, 0], [3, 1]] }],

    ['sc-poder', { modo: 'ramas', fichas: [
      { t: 'Congreso de la República', sala: 0 }, { t: 'Presidente de la República', sala: 1 }, { t: 'Corte Constitucional', sala: 2 },
      { t: 'Procuraduría General', sala: 3 }, { t: 'Registraduría Nacional', sala: 4 }, { t: 'Ministerios', sala: 1 },
      { t: 'Contraloría General', sala: 3 }, { t: 'Aprobar las leyes', sala: 0 }, { t: 'Fiscalía General', sala: 2 }] },
    { en: [0, 1, 2, 2, 4, 1, 3, 0, 2] }],

    ['sc-poder', { modo: 'niveles', fichas: [
      { t: 'Gobernador', sala: 1 }, { t: 'Concejo municipal', sala: 2 }, { t: 'Presidente de la República', sala: 0 },
      { t: 'Asamblea departamental', sala: 1 }, { t: 'Alcalde', sala: 2 }, { t: 'Congreso', sala: 0 }] },
    { en: [1, 1, 0, 1, 2, 0] }],

    ['sc-puerta', { puertas: [{ t: 'Acción de tutela', sub: 'un derecho fundamental' }, { t: 'Derecho de petición', sub: 'pedir o saber' }, { t: 'Acción popular', sub: 'lo que es de todos' }, { t: 'Hábeas corpus', sub: 'la libertad' }],
      casos: [
        { nombre: 'Marta', t: 'La EPS le niega un medicamento urgente que ordenó su médico.', p: 0, persona: { pelo: 'largo', ropa: 't', cara: 'triste' } },
        { nombre: 'Luis', t: 'Quiere conocer cuánto costó el parque que construyó la alcaldía.', p: 1, persona: { pelo: 'corto', ropa: 'a', gafas: true } },
        { nombre: 'La junta de vecinos', t: 'Una fábrica vierte residuos al río del que toma agua el barrio.', p: 2, persona: { pelo: 'canas', ropa: 'l' } },
        { nombre: 'Andrés', t: 'Lleva tres días detenido sin que un juez haya revisado su captura.', p: 3, persona: { pelo: 'corto', ropa: 'p', cara: 'serio', piel: 2 } }] },
    { en: [0, 2, 1, 3] }],

    ['sc-actores', { modo: 'intereses', lugar: 'rio', actores: [
      { nombre: 'Pescadores', rol: 'viven del río', persona: { ropa: 't', pelo: 'canas' } }, { nombre: 'Empresa minera', rol: 'quiere extraer oro', persona: { ropa: 'p', gafas: true } },
      { nombre: 'Alcaldía', rol: 'administra el municipio', persona: { ropa: 'a', pelo: 'largo' } }, { nombre: 'Ambientalistas', rol: 'cuidan el ecosistema', persona: { ropa: 'l', pelo: 'largo', piel: 1 } }],
      frases: [{ t: 'Si el agua se enturbia, se van los peces y nosotros con ellos.', de: 0 }, { t: 'El proyecto traerá trescientos empleos a la región.', de: 1 },
        { t: 'Las regalías alcanzarían para terminar el colegio.', de: 2 }, { t: 'Un humedal destruido tarda décadas en recuperarse.', de: 3 }] },
    { en: [1, 0, 2, 3] }],

    ['sc-actores', { modo: 'acepta', lugar: 'rio', propuesta: 'La mina puede operar si trata toda el agua que usa y paga a los pescadores mientras el río se recupera.',
      actores: [{ nombre: 'Pescadores', rol: 'viven del río', persona: { ropa: 't', pelo: 'canas' } }, { nombre: 'Empresa minera', rol: 'quiere extraer oro', persona: { ropa: 'p', gafas: true } },
        { nombre: 'Alcaldía', rol: 'administra el municipio', persona: { ropa: 'a', pelo: 'largo' } }, { nombre: 'Ambientalistas', rol: 'cuidan el ecosistema', persona: { ropa: 'l', pelo: 'largo', piel: 1 } }],
      acepta: ['si', 'condicion', 'si', 'no'] },
    { marca: ['no', 'condicion', 'si', 'no'] }],

    ['sc-fuente', { modo: 'prueba', fuente: { tipo: 'carta', titulo: 'Querida hermana:', ficha: { autor: 'Rosa Echeverri', fecha: '2 de agosto de 1810', lugar: 'Santafé' },
      texto: ['Desde el 20 de julio la ciudad no duerme.', 'Los del cabildo se reúnen cada noche y en la plaza se grita contra el virrey.', 'Dicen que en Cartagena también hicieron junta, pero aquí nadie lo ha visto.', 'El pan subió al doble y mi marido teme que cierren la tienda.'] },
      afirmaciones: [{ t: 'Después del 20 de julio hubo reuniones del cabildo en Santafé.', prueba: true }, { t: 'Según quien escribe, el pan se encareció en la ciudad.', prueba: true },
        { t: 'En Cartagena se formó una junta ese mismo año.', prueba: false }, { t: 'La independencia se consolidó nueve años después.', prueba: false }] },
    { en: [0, 0, 0, 1] }],

    ['sc-fuente', { modo: 'contexto', fuente: { tipo: 'periodico', titulo: 'Libres, pero sin tierra', ficha: { medio: 'El Mensajero del Cauca', fecha: '14 de marzo de 1855', lugar: 'Popayán' },
      texto: ['Desde el primero de enero de 1852 ninguna persona puede ser vendida en la República.', 'Tres años después, muchos libertos siguen trabajando en las mismas haciendas, sin jornal justo.', 'Pedimos a los hacendados que paguen lo que es debido y al gobierno que entregue tierras.'] },
      casillas: ['Quién la hizo', 'Cuándo', 'Para qué'],
      answer: ['Un periódico de Popayán', 'Tres años después de la abolición', 'Pedir un trato justo para los libertos'], extra: ['Un hacendado del Cauca', 'Celebrar una victoria militar'] },
    { fill: ['Un periódico de Popayán', 'Celebrar una victoria militar', 'Tres años después de la abolición'] }],

    ['sc-fuente', { modo: 'toca', idea: 'La oradora pide que se reconozca la diversidad cultural del país.',
      fuente: { tipo: 'discurso', titulo: 'Palabras en la plaza del puerto', ficha: { autor: 'Una líder comunal', fecha: '1990', lugar: 'Tumaco' },
        texto: ['Venimos de lejos, por el río, para que nos escuchen.', 'Aquí se hablan lenguas que el país no conoce y se cantan alabaos que nadie ha escrito.', 'Pedimos que la nueva Constitución diga que esta tierra es de muchas culturas.', 'También pedimos un puente, porque el viejo se cayó en el invierno.'] },
      sostienen: [1, 2] },
    { marcas: [3] }],

    ['sc-fuente', { modo: 'prueba', fuente: { tipo: 'caricatura', titulo: '«Hay espacio para todos»', ficha: { autor: 'Caricaturista de un diario', fecha: '1958', lugar: 'Bogotá' },
      esc: { lugar: 'oficina', gente: [{ x: 110, ropa: 'a', cara: 'feliz', brazos: 'senala' }, { x: 210, ropa: 'p', cara: 'feliz', brazos: 'saluda' }], cosas: [{ t: 'mesa', x: 120, w: 100 }] },
      texto: ['Dos políticos se reparten las sillas de una mesa con solo dos puestos.'] },
      afirmaciones: [{ t: 'El autor critica que el poder se reparta entre solo dos grupos.', prueba: true }, { t: 'Todos los colombianos estaban de acuerdo con ese reparto.', prueba: false }] },
    { en: [1, 0] }],

    ['sc-mercado', { modo: 'corre', bien: 'papa', hecho: 'Una helada daña buena parte de los cultivos de papa del altiplano.', curva: 'oferta', dir: -1 },
      { demanda: -2, oferta: 0 }],

    ['sc-mercado', { modo: 'lee', bien: 'paraguas', hecho: 'La temporada de lluvias dura el doble de lo normal y todos quieren un paraguas.', curva: 'demanda', dir: 1 },
      { q: 4, p: 5 }],

    ['sc-grafica', { tipo: 'barras', titulo: 'Desempleo en una ciudad intermedia (%)', unidad: '%', etiquetas: ['2019', '2020', '2021', '2022', '2023'],
      series: [{ nombre: 'Desempleo', valores: [10.5, 17.2, 13.8, 11.2, 10.1] }], fuente: 'datos de práctica',
      afirmaciones: [{ t: 'El desempleo más alto de estos años fue en 2020.', v: 'apoya' }, { t: 'En 2023 hubo menos desempleo que en 2019.', v: 'apoya' },
        { t: 'Entre 2021 y 2022 el desempleo subió.', v: 'contradice' }, { t: 'El desempleo bajó gracias a un programa de la alcaldía.', v: 'nodice' }] },
    { en: [0, 0, 1, 0] }],

    ['sc-grafica', { tipo: 'lineas', titulo: 'Inflación anual en dos ciudades (%)', unidad: '%', etiquetas: ['2020', '2021', '2022', '2023'],
      series: [{ nombre: 'Ciudad A', valores: [1.8, 5.4, 12.6, 8.9] }, { nombre: 'Ciudad B', valores: [2.1, 4.8, 10.2, 9.5] }],
      afirmaciones: [{ t: 'En 2022 los precios subieron más en la ciudad A.', v: 'apoya' }, { t: 'La inflación bajó en las dos ciudades entre 2021 y 2022.', v: 'contradice' },
        { t: 'En 2024 la inflación seguirá bajando.', v: 'nodice' }] },
    { en: [1, 0, 2] }],

    ['sc-grafica', { tipo: 'piramide', titulo: 'Población de un municipio por edad (% del total)', etiquetas: ['0–14', '15–29', '30–44', '45–59', '60–74', '75+'],
      series: [{ nombre: 'Hombres', valores: [11, 13, 11, 8, 5, 2] }, { nombre: 'Mujeres', valores: [10, 12, 11, 9, 6, 2.5] }],
      afirmaciones: [{ t: 'Hay más mujeres que hombres de 75 años o más.', v: 'apoya' }, { t: 'El grupo con más personas es el de 15 a 29 años.', v: 'apoya' },
        { t: 'Los menores de 15 años son el grupo más pequeño.', v: 'contradice' }, { t: 'El municipio tendrá más habitantes dentro de diez años.', v: 'nodice' }] },
    { en: [0, 0, 0, 2] }],

    ['sc-urna', { modo: 'curules', titulo: 'Concejo municipal', mayoria: 'absoluta', minima: true, bancadas: [
      { nombre: 'Partido del Río', curules: 7 }, { nombre: 'Movimiento Montaña', curules: 5 }, { nombre: 'Alianza Valle', curules: 4 },
      { nombre: 'Cívico Sabana', curules: 3 }, { nombre: 'Lista del Mar', curules: 2 }] },
    { si: [0, 1, 2, 3, 4] }],

    ['sc-urna', { modo: 'participa', censo: 40000, umbral: 0.13, base: 'si', si: 0.6, paso: 5, pide: 'minima',
      que: 'Para que gane el sí, sus votos deben ser al menos el 13 % del censo. Si el 60 % vota sí, ¿cuál es la participación mínima?' },
    { participacion: 20 }],

    ['sc-camino', { titulo: 'Cómo se hace una ley', pasos: ['Se radica el proyecto en el Congreso', 'Primer debate en la comisión', 'Segundo debate en la plenaria de esa cámara', 'Debates en la otra cámara', 'El presidente sanciona la ley'],
      extra: ['La Registraduría aprueba el texto'] },
    { fill: ['Se radica el proyecto en el Congreso', 'Primer debate en la comisión', 'Segundo debate en la plenaria de esa cámara', 'El presidente sanciona la ley', 'Debates en la otra cámara'] }],
  ];
  return { juegos };
})();
if (typeof module !== 'undefined') module.exports = SC_MUESTRAS;
