// Mundo «icf-sc-geografia» (spec 2026-12-06-sociales-mapas): las regiones, la densidad y el agua de Bogotá se cuentan sobre el mapa
// real (pasos `territorio`, js/explora-territorio.js) y `practica` dice qué ejercicio sc- va después de cada capítulo. La explicación
// misma está en explora-icf-sc-8.js y explora-icf-sc-8-pasos.js; aquí solo se le añaden pasos con xpCambia.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  const REG = {
    Caribe: ['CO-ATL', 'CO-BOL', 'CO-CES', 'CO-COR', 'CO-LAG', 'CO-MAG', 'CO-SUC'],
    Andina: ['CO-ANT', 'CO-BOY', 'CO-CAL', 'CO-CAU', 'CO-CUN', 'CO-DC', 'CO-HUI', 'CO-NAR', 'CO-NSA', 'CO-QUI', 'CO-RIS', 'CO-SAN', 'CO-TOL', 'CO-VAC'],
    Orinoquia: ['CO-ARA', 'CO-CAS', 'CO-MET', 'CO-VID'],
    Amazonia: ['CO-AMA', 'CO-CAQ', 'CO-GUA', 'CO-GUV', 'CO-PUT', 'CO-VAU'],
  };
  const pinta = (ids, k) => Object.fromEntries(ids.map(id => [id, k]));
  // Densidad aproximada (habitantes por km², proyecciones del DANE redondeadas): 1 menos de 5 … 5 más de 500.
  const DENS = {
    'CO-DC': 5, 'CO-ATL': 5, 'CO-SAP': 5, 'CO-QUI': 4, 'CO-RIS': 4, 'CO-VAC': 4, 'CO-ANT': 4, 'CO-CUN': 4, 'CO-CAL': 4,
    'CO-SAN': 3, 'CO-BOL': 3, 'CO-SUC': 3, 'CO-COR': 3, 'CO-MAG': 3, 'CO-CES': 3, 'CO-LAG': 3, 'CO-NSA': 3, 'CO-BOY': 3, 'CO-TOL': 3, 'CO-HUI': 3, 'CO-NAR': 3, 'CO-CAU': 3,
    'CO-CHO': 2, 'CO-MET': 2, 'CO-CAS': 2, 'CO-ARA': 2, 'CO-PUT': 2, 'CO-VID': 1, 'CO-CAQ': 1, 'CO-GUV': 1, 'CO-GUA': 1, 'CO-VAU': 1, 'CO-AMA': 1,
  };
  const deClase = (...ks) => Object.fromEntries(Object.entries(DENS).filter(([, k]) => ks.includes(k)).map(([id, k]) => [id, `q${k}`]));

  if (EXPLORA['icf-sc-geografia-1']) xpCambia('icf-sc-geografia-1', {
    '^': [
      terrHaz({ texto: 'Colombia tiene **seis regiones naturales**. Míralas encenderse una por una sobre el mapa real.',
        idea: 'Seis regiones: Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular; la Andina reúne las tres cordilleras.',
        base: 'colombia', capas: { rios: true }, momentos: [
          { dice: 'Al norte, la región Caribe: llanuras calientes, ciénagas y la Sierra Nevada de Santa Marta.', pinta: pinta(REG.Caribe, 'k1') },
          { dice: 'Al occidente, la Pacífica. El Chocó es su corazón: una de las zonas más lluviosas del planeta.', pinta: { 'CO-CHO': 'k2' } },
          { dice: 'En el centro, la Andina: tres cordilleras, valles y la mayor parte de la gente del país.', pinta: pinta(REG.Andina, 'k3') },
          { dice: 'Al oriente, la Orinoquía: los Llanos, sabanas planas que bajan hacia el río Orinoco.', pinta: pinta(REG.Orinoquia, 'k4') },
          { dice: 'Al sur, la Amazonía: selva húmeda, la región más grande y la menos poblada.', pinta: pinta(REG.Amazonia, 'k5') },
          { dice: 'Y en el mar Caribe, la Insular: San Andrés, Providencia y Santa Catalina.', pinta: { 'CO-SAP': 'k6' }, nombres: ['CO-SAP'] },
        ] }),
      terrHaz({ texto: '**Tu turno.** Toca el único departamento que tiene costa en el mar Caribe y en el océano Pacífico.',
        idea: 'El Chocó es el único con costa en los dos mares: al norte toca el golfo de Urabá y al occidente, el Pacífico.',
        base: 'colombia', caja: ['CO-CHO', 'CO-ANT', 'CO-VAC', 'CO-COR', 'CO-RIS'], meta: ['CO-CHO'], pide: 'Busca en el noroccidente, donde Colombia toca a Panamá.',
        notas: { 'CO-ANT': 'Antioquia toca el Caribe en Urabá, pero no llega al Pacífico.', 'CO-VAC': 'El Valle tiene costa en el Pacífico, con Buenaventura, pero no en el Caribe.',
          'CO-COR': 'Córdoba solo tiene costa en el Caribe.', 'CO-RIS': 'Risaralda no tiene costa: está en la cordillera.' } }),
    ],
    'Tercera idea: la población se **concentra**': viejo => [viejo,
      terrHaz({ texto: '¿Dónde vive la gente? Un mapa de **densidad** cuenta cuántos habitantes hay por kilómetro cuadrado.',
        idea: 'La gente se concentra en los Andes y el Caribe; la Orinoquía y la Amazonía tienen mucho territorio y poca población.',
        base: 'colombia', momentos: [
          { dice: 'Bogotá tiene más de 4 000 personas por kilómetro cuadrado: es la mancha más oscura del país.', pinta: { 'CO-DC': 'q5' }, nombres: ['CO-DC'] },
          { dice: 'Atlántico y el archipiélago también pasan de 500: poco territorio y mucha gente.', pinta: deClase(5) },
          { dice: 'En los Andes y el Caribe se apiña casi toda la población: allí están las grandes ciudades.', pinta: deClase(4, 3),
            marcas: [{ en: 'Medellín', t: 'Medellín', icono: 'ciudad' }, { en: 'Cali', t: 'Cali', icono: 'ciudad' }, { en: 'Barranquilla', t: 'Barranquilla', icono: 'ciudad' }] },
          { dice: 'Los Llanos y la Amazonía son enormes, pero en Vaupés o Guainía hay menos de una persona por km².', pinta: deClase(2, 1) },
          { dice: 'Por eso la densidad no dice cuánta gente hay en total: dice qué tan apretada vive.', caja: ['CO-GUA', 'CO-VAU', 'CO-VID', 'CO-GUV'] },
        ] }),
    ],
  });
  practica('icf-sc-geografia-1', {
    'Desde cero: región, clima y altura': ['sc-pinta'],
    'Regiones y altura': ['sc-ruta'],
    'Mapas que escogen': ['sc-ubica'],
    'La población se mueve': ['sc-causa', 'sc-red'],
    'Más difícil: escala y densidad juntas': ['sc-grafica', 'sc-tematico'],
  });

  if (EXPLORA['icf-sc-geografia-2']) xpCambia('icf-sc-geografia-2', {
    'Un paso más: en un territorio, quien gana y quien paga': viejo => [viejo,
      terrHaz({ texto: 'Un caso real: el agua que sale por los grifos de Bogotá nace lejos de la ciudad, en un páramo.',
        idea: 'Quien usa un recurso y quien lo cuida pueden vivir lejos: por eso se buscan acuerdos para repartir los costos.',
        base: 'colombia', caja: ['CO-CUN', 'CO-MET', 'CO-DC', 'CO-BOY'], momentos: [
          { dice: 'Este es el páramo de Chingaza, en la cordillera Oriental, entre Cundinamarca y el Meta.', marcas: [{ lon: -73.75, lat: 4.53, t: 'Chingaza', icono: 'estrella' }] },
          { dice: 'De allí sale la mayor parte del agua que llega a las casas de Bogotá, por túneles y tubos.', ruta: { por: [{ lon: -73.75, lat: 4.53 }, 'Bogotá'], k: 2 }, enciende: ['CO-DC'] },
          { dice: 'Quien bebe esa agua vive en la ciudad; quien cuida el páramo vive en las veredas de la montaña.', enciende: ['CO-CUN', 'CO-MET'] },
          { dice: 'Si en el páramo se siembra papa o se mete ganado, el agua baja; si se cuida, la ciudad gana.', marcas: [{ en: 'Bogotá', t: 'Bogotá', icono: 'ciudad' }] },
          { dice: 'Por eso existen los pagos por servicios ambientales: la ciudad ayuda a pagar ese cuidado.' },
        ] }),
    ],
  });
  practica('icf-sc-geografia-2', {
    'Desde cero: recursos que se reponen y que se acaban': ['sc-ubica'],
    'Renovable no es infinito': ['sc-ruta', 'sc-causa'],
    'Tres patas': ['sc-grafica'],
    'Quién está en la mesa': ['sc-actores'],
    'Más difícil: gana uno aquí, paga otro allá': ['sc-mercado', 'sc-red'],
  });
}
