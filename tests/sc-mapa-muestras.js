// Datos de ejemplo del kit de mapas SCM (js/games/sc-mapa-kit.js) y del paso «territorio» (js/explora-territorio.js): un
// ejercicio por juego (y modo) con una respuesta errada, y una explicación de mapa con su «Tu turno». Los usan
// tests/sc-mapa.test.js (require) y la galería tests/robot-sc-mapa.js (fetch + eval en la página). Sirven de molde para las
// lecciones de Sociales. Las cifras del mapa temático son ilustrativas (una lección real usa datos con su fuente).
var SC_MAPA_MUESTRAS = (() => {
  // Regiones naturales de Colombia por departamento (la aproximación de tools/sc-geo.py).
  const REG = {
    'CO-ATL': 'Caribe', 'CO-BOL': 'Caribe', 'CO-CES': 'Caribe', 'CO-COR': 'Caribe', 'CO-LAG': 'Caribe', 'CO-MAG': 'Caribe', 'CO-SUC': 'Caribe',
    'CO-ANT': 'Andina', 'CO-BOY': 'Andina', 'CO-CAL': 'Andina', 'CO-CAU': 'Andina', 'CO-CUN': 'Andina', 'CO-DC': 'Andina', 'CO-HUI': 'Andina', 'CO-NAR': 'Andina',
    'CO-NSA': 'Andina', 'CO-QUI': 'Andina', 'CO-RIS': 'Andina', 'CO-SAN': 'Andina', 'CO-TOL': 'Andina', 'CO-VAC': 'Andina',
    'CO-CHO': 'Pacífica',
    'CO-ARA': 'Orinoquía', 'CO-CAS': 'Orinoquía', 'CO-MET': 'Orinoquía', 'CO-VID': 'Orinoquía',
    'CO-AMA': 'Amazonía', 'CO-CAQ': 'Amazonía', 'CO-GUA': 'Amazonía', 'CO-GUV': 'Amazonía', 'CO-PUT': 'Amazonía', 'CO-VAU': 'Amazonía',
  };
  // Lluvia anual (ilustrativa): 1 menos de 1000 mm … 5 más de 5000 mm.
  const LLUVIA = {
    'CO-LAG': 1, 'CO-ATL': 1, 'CO-MAG': 2, 'CO-CES': 2, 'CO-BOL': 2, 'CO-SUC': 2, 'CO-COR': 3, 'CO-CHO': 5, 'CO-ANT': 3, 'CO-CAL': 3, 'CO-RIS': 3, 'CO-QUI': 3,
    'CO-VAC': 3, 'CO-CAU': 4, 'CO-NAR': 3, 'CO-HUI': 2, 'CO-TOL': 2, 'CO-CUN': 2, 'CO-DC': 2, 'CO-BOY': 2, 'CO-SAN': 2, 'CO-NSA': 2, 'CO-ARA': 3, 'CO-CAS': 3,
    'CO-MET': 4, 'CO-VID': 3, 'CO-GUV': 4, 'CO-GUA': 4, 'CO-VAU': 4, 'CO-CAQ': 4, 'CO-PUT': 4, 'CO-AMA': 4, 'CO-SAP': 2,
  };
  const leyendaLluvia = [{ t: 'menos de 1000 mm', k: 1 }, { t: '1000 a 2000 mm', k: 2 }, { t: '2000 a 3000 mm', k: 3 }, { t: '3000 a 5000 mm', k: 4 }, { t: 'más de 5000 mm', k: 5 }];

  // [juego, params, respuesta errada]
  const juegos = [
    ['sc-ubica', {
      base: 'colombia', q: 'Arrastra cada lugar al departamento donde queda. Una ficha no es de Colombia.',
      fichas: [{ t: 'Puerto de Buenaventura', a: 'CO-VAC' }, { t: 'Ciudad amurallada', a: 'CO-BOL' }, { t: 'Desierto de la Tatacoa', a: 'CO-HUI' },
        { t: 'Leticia, sobre el río Amazonas', a: 'CO-AMA' }, { t: 'Plaza de Bolívar de la capital', a: 'CO-DC' }],
      extra: [{ t: 'Salar de Uyuni' }],
    }, { en: [{ id: 'CO-CAU', p: [52, 247] }, null, null, null, null, null] }],
    ['sc-ubica', {
      base: 'mundo', caja: 'suramerica', q: 'Suelta cada ficha en su lugar del mapa.',
      fichas: [{ t: 'Machu Picchu', a: 'PER' }, { t: 'Canal de Panamá', a: 'PAN' }, { t: 'Desembocadura del Río de la Plata', a: { lon: -57.5, lat: -35 } }],
    }, { en: [{ id: 'BOL', p: [330, 290] }, { id: 'PAN', p: [300, 220] }, { id: 'URY', p: [345, 330] }] }],
    ['sc-pinta', {
      base: 'colombia', q: 'Pinta cada departamento con el color de su región natural.',
      cats: ['Caribe', 'Andina', 'Pacífica', 'Orinoquía', 'Amazonía', 'Insular'],
      meta: REG, fijos: { 'CO-SAP': 'Insular' }, capas: { rios: true },
    }, { c: { 'CO-CHO': 1 } }],
    ['sc-pinta', {
      base: 'mundo', caja: 'suramerica', q: 'Pinta los países que formaron la Gran Colombia y, con el otro color, el resto de Suramérica.',
      cats: ['Gran Colombia', 'Resto de Suramérica'],
      meta: { COL: 'Gran Colombia', VEN: 'Gran Colombia', ECU: 'Gran Colombia', PAN: 'Gran Colombia', PER: 'Resto de Suramérica', BOL: 'Resto de Suramérica',
        CHL: 'Resto de Suramérica', ARG: 'Resto de Suramérica', URY: 'Resto de Suramérica', PRY: 'Resto de Suramérica', BRA: 'Resto de Suramérica',
        GUY: 'Resto de Suramérica', SUR: 'Resto de Suramérica' },
    }, { c: { COL: 0, VEN: 0, ECU: 0, PAN: 0, PER: 0 } }],
    ['sc-ruta', {
      base: 'colombia', q: 'Une las paradas de la Campaña Libertadora de 1819, desde los Llanos hasta la capital.',
      lugares: [{ id: 'tame', t: 'Tame', p: { lon: -71.73, lat: 6.46 } }, { id: 'pore', t: 'Pore', p: { lon: -71.99, lat: 5.73 } },
        { id: 'pisba', t: 'Páramo de Pisba', p: { lon: -72.48, lat: 5.85 } }, { id: 'vargas', t: 'Pantano de Vargas', p: { lon: -73.1, lat: 5.75 } },
        { id: 'boyaca', t: 'Puente de Boyacá', p: { lon: -73.42, lat: 5.45 } }, { id: 'bogota', t: 'Santafé', en: 'Bogotá' }],
      orden: ['tame', 'pore', 'pisba', 'vargas', 'boyaca', 'bogota'],
      extra: [{ id: 'cucuta', t: 'Cúcuta', en: 'Cúcuta' }],
    }, { orden: ['tame', 'pore', 'vargas', 'pisba', 'boyaca', 'bogota'] }],
    ['sc-tematico', {
      base: 'colombia', titulo: 'Lluvia anual por departamento', fuente: 'Datos ilustrativos para practicar.', q: 'Lee el mapa y pon cada afirmación en su caja.',
      leyenda: leyendaLluvia, datos: LLUVIA,
      afirma: [{ t: 'El Chocó está entre los departamentos más lluviosos.', v: 'si' }, { t: 'La Guajira recibe poca lluvia en el año.', v: 'si' },
        { t: 'En el Chocó llueve tanto por los vientos que llegan del Pacífico.', v: 'no' }, { t: 'La Amazonía es la región más seca del país.', v: 'falso' }],
    }, { en: [0, 0, 0, 2] }],
    ['sc-tematico', {
      base: 'colombia', titulo: 'Lluvia anual por departamento', fuente: 'Datos ilustrativos para practicar.', leyenda: leyendaLluvia, datos: LLUVIA,
      q: 'Toca los departamentos de la región Caribe que reciben menos de 1000 mm al año.', cumple: ['CO-LAG', 'CO-ATL'],
    }, { sel: ['CO-LAG', 'CO-MAG'] }],
  ];

  // Una explicación de mapa (molde): pasos para terrHaz. El primero corre solo; el segundo es «Tu turno».
  const territorio = [
    { texto: 'En 1819, un ejército cruzó de los Llanos a los Andes para llegar a Santafé.', idea: 'La Campaña Libertadora subió de los Llanos al altiplano por el páramo.',
      base: 'colombia', caja: ['CO-ARA', 'CO-CAS', 'CO-BOY', 'CO-CUN'],
      momentos: [
        { dice: 'Mayo de 1819: Bolívar y Santander reúnen sus tropas en los Llanos, en Tame.', marcas: [{ lon: -71.73, lat: 6.46, t: 'Tame', icono: 'bandera' }] },
        { dice: 'Bajan a Pore y empiezan a subir la cordillera Oriental, en pleno invierno.', ruta: { por: [{ lon: -71.73, lat: 6.46 }, { lon: -71.99, lat: 5.73 }] }, enciende: ['CO-CAS'] },
        { dice: 'Cruzan el páramo de Pisba: hace frío, llueve y muchos soldados mueren en el camino.', ruta: { por: [{ lon: -71.99, lat: 5.73 }, { lon: -72.48, lat: 5.85 }] }, marcas: [{ lon: -72.48, lat: 5.85, t: 'Pisba', icono: 'estrella' }] },
        { dice: 'El 25 de julio vencen en el Pantano de Vargas, ya en Boyacá.', ruta: { por: [{ lon: -72.48, lat: 5.85 }, { lon: -73.1, lat: 5.75 }] }, enciende: ['CO-BOY'], marcas: [{ lon: -73.1, lat: 5.75, t: 'Vargas', fecha: '25 jul', icono: 'batalla' }] },
        { dice: 'El 7 de agosto ganan en el Puente de Boyacá y el camino a Santafé queda abierto.', caja: ['CO-BOY', 'CO-CUN'], ruta: { por: [{ lon: -73.1, lat: 5.75 }, { lon: -73.42, lat: 5.45 }, 'Bogotá'] }, marcas: [{ lon: -73.42, lat: 5.45, t: 'Boyacá', fecha: '7 ago', icono: 'batalla' }] },
      ] },
    { texto: 'Toca el departamento donde está el Puente de Boyacá.', idea: 'La batalla decisiva fue en Boyacá, en el altiplano, cerca de Tunja.',
      base: 'colombia', caja: ['CO-BOY', 'CO-CUN', 'CO-CAS', 'CO-SAN'], meta: ['CO-BOY'], pide: 'Busca en el altiplano, al norte de la capital.',
      notas: { 'CO-CUN': 'Cundinamarca está al sur: allí quedaba Santafé, la meta de la campaña, no la batalla.', 'CO-CAS': 'Casanare son los Llanos, de donde salió el ejército.' },
      ruta: { por: [{ lon: -71.73, lat: 6.46 }, { lon: -71.99, lat: 5.73 }, { lon: -72.48, lat: 5.85 }, { lon: -73.1, lat: 5.75 }, { lon: -73.42, lat: 5.45 }], k: 3 } },
  ];
  // Cartas de muestra para la galería: Colombia completa, una región, el mundo y una región del mundo.
  const cartas = [
    { base: 'colombia', capitales: true },
    { base: 'colombia', caja: 'Andina', capitales: 'nombres' },
    { base: 'colombia', regiones: true, rotulos: false },
    { base: 'mundo' },
    { base: 'mundo', caja: 'europa' },
    { base: 'mundo', caja: 'suramerica', clases: { COL: 'on' }, marcas: [{ lon: -74.07, lat: 4.6, t: 'Bogotá', icono: 'ciudad' }] },
  ];
  return { juegos, territorio, cartas, REG, LLUVIA };
})();
if (typeof module !== 'undefined') module.exports = SC_MAPA_MUESTRAS;
