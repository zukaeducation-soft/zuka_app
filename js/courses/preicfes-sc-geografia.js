// Preicfes · Sociales y Ciudadanas · mundo 8 «Territorio y Ambiente» (spec 2026-11-25-preicfes-estructura; mapas reales y juegos sc-
// de la spec 2026-12-06-sociales-mapas). Lugares y cifras reales de Colombia; las cifras redondeadas dicen su fuente.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  const REGIONES = ['Caribe', 'Andina', 'Pacífica', 'Orinoquía', 'Amazonía', 'Insular'];
  const ANDINA = ['CO-ANT', 'CO-BOY', 'CO-CAL', 'CO-CAU', 'CO-CUN', 'CO-DC', 'CO-HUI', 'CO-NAR', 'CO-NSA', 'CO-QUI', 'CO-RIS', 'CO-SAN', 'CO-TOL', 'CO-VAC'];
  const OTRAS = {
    'CO-ATL': 'Caribe', 'CO-BOL': 'Caribe', 'CO-CES': 'Caribe', 'CO-COR': 'Caribe', 'CO-LAG': 'Caribe', 'CO-MAG': 'Caribe', 'CO-SUC': 'Caribe',
    'CO-CHO': 'Pacífica',
    'CO-ARA': 'Orinoquía', 'CO-CAS': 'Orinoquía', 'CO-MET': 'Orinoquía', 'CO-VID': 'Orinoquía',
    'CO-AMA': 'Amazonía', 'CO-CAQ': 'Amazonía', 'CO-GUA': 'Amazonía', 'CO-GUV': 'Amazonía', 'CO-PUT': 'Amazonía', 'CO-VAU': 'Amazonía',
  };
  // Densidad aproximada (habitantes por km², proyecciones del DANE redondeadas): 1 menos de 5 … 5 más de 500.
  const DENS = {
    'CO-DC': 5, 'CO-ATL': 5, 'CO-SAP': 5, 'CO-QUI': 4, 'CO-RIS': 4, 'CO-VAC': 4, 'CO-ANT': 4, 'CO-CUN': 4, 'CO-CAL': 4,
    'CO-SAN': 3, 'CO-BOL': 3, 'CO-SUC': 3, 'CO-COR': 3, 'CO-MAG': 3, 'CO-CES': 3, 'CO-LAG': 3, 'CO-NSA': 3, 'CO-BOY': 3, 'CO-TOL': 3, 'CO-HUI': 3, 'CO-NAR': 3, 'CO-CAU': 3,
    'CO-CHO': 2, 'CO-MET': 2, 'CO-CAS': 2, 'CO-ARA': 2, 'CO-PUT': 2, 'CO-VID': 1, 'CO-CAQ': 1, 'CO-GUV': 1, 'CO-GUA': 1, 'CO-VAU': 1, 'CO-AMA': 1,
  };
  const LEY_DENS = [{ t: 'menos de 5', k: 1 }, { t: '5 a 20', k: 2 }, { t: '20 a 100', k: 3 }, { t: '100 a 500', k: 4 }, { t: 'más de 500', k: 5 }];

  // ── Lección 1: regiones, mapas y población ──────────────────────────────────────────────────────────────────────────────
  const l1 = leccion('icf-sc-geografia-1', 'Regiones, mapas y población', guion(
    ['Seis regiones', 'Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular.'],
    ['Altura y clima', 'Cerca del ecuador, la temperatura depende de la altura.'],
    ['Mapas', 'Político, físico, temático; y la escala.'],
    ['Población', 'Densidad, migración del campo a la ciudad y envejecimiento.']), [
    x('sc-pinta', 'La región Andina y la Insular ya están pintadas. Pinta los demás departamentos con el color de su región natural.', {
      base: 'colombia', cats: REGIONES, meta: OTRAS, fijos: { ...Object.fromEntries(ANDINA.map(id => [id, 'Andina'])), 'CO-SAP': 'Insular' }, capas: { rios: true } },
      'Las llanuras del norte son Caribe; el Chocó, Pacífica; los Llanos del oriente, Orinoquía; la selva del sur, Amazonía.',
      'Usa los ríos de guía: los del oriente bajan al Orinoco y los del sur, al Amazonas; al norte está el mar Caribe.'),
    x('sc-ruta', 'Viaja por la carretera que sube desde Honda, junto al río Magdalena, hasta el Nevado del Ruiz: une las paradas de la más caliente a la más fría. Sobra un lugar que no está en esa vía.', {
      base: 'colombia', caja: ['CO-CAL', 'CO-TOL', 'CO-RIS', 'CO-CUN'], lugares: [
        { id: 'honda', t: 'Honda · 28 °C', p: { lon: -74.74, lat: 5.2 } }, { id: 'fresno', t: 'Fresno · 20 °C', p: { lon: -75.04, lat: 5.15 } },
        { id: 'manizales', t: 'Manizales · 17 °C', en: 'Manizales' }, { id: 'ruiz', t: 'Nevado del Ruiz · bajo 0 °C', p: { lon: -75.32, lat: 4.89 } }],
      orden: ['honda', 'fresno', 'manizales', 'ruiz'], extra: [{ id: 'ibague', t: 'Ibagué · 22 °C', en: 'Ibagué' }] },
      'De Honda, a unos 230 m, se sube a Fresno, a Manizales y al nevado, a más de 5 000 m: cada piso térmico es más frío porque está más alto.',
      'Cerca del ecuador la temperatura baja con la altura: ordena de la parada más caliente a la más fría y siguiendo la carretera.'),
    x('sc-ubica', 'Arrastra cada lugar al departamento donde queda. Una ficha no es de Colombia.', {
      base: 'colombia', fichas: [{ t: 'Caño Cristales, el río de cinco colores', a: 'CO-MET' }, { t: 'Parque Amacayacu, en la selva', a: 'CO-AMA' },
        { t: 'Cabo de la Vela, en el desierto', a: 'CO-LAG' }, { t: 'Nuquí, donde llegan las ballenas', a: 'CO-CHO' }, { t: 'Laguna de Tota', a: 'CO-BOY' }, { t: 'Volcán Galeras', a: 'CO-NAR' }],
      extra: [{ t: 'Lago Titicaca' }] },
      'Caño Cristales está en la Macarena (Meta), Amacayacu cerca de Leticia, el Cabo de la Vela en La Guajira, Nuquí en el Chocó, Tota en Boyacá y Galeras sobre Pasto.',
      'Piensa en el paisaje de cada ficha: desierto al norte, selva al sur, costa del Pacífico, cordillera y la sierra de la Macarena al pie de los Llanos.'),
    x('sc-causa', 'Arma la cadena de cómo crecieron las ciudades colombianas. El primer eslabón ya está; sobra un hecho que solo coincidió en el tiempo.', { modo: 'cadena', fija: [0], cadena: [
      'La violencia y la falta de tierra golpean el campo', 'Muchas familias campesinas se van a las ciudades', 'Las ciudades crecen rápido por los bordes',
      'Aparecen barrios sin agua ni transporte suficientes', 'Las alcaldías deben llevar servicios a esos barrios'],
      trampas: ['Llega la televisión a Colombia'] },
      'El campo expulsa, las familias migran, la ciudad crece por la periferia sin planes y luego hay que llevar servicios. La televisión llegó en esos años, pero no causó la migración.',
      'Pregunta en cada eslabón: ¿esto pasó porque pasó lo anterior? Un invento de la época no empuja a nadie a irse del campo.'),
    x('sc-red', 'Ubica cada efecto en su dimensión y traza 3 flechas: dos salen de la llegada de familias y una sale de la tala.', { problema: 'Una ciudad intermedia que crece sin planear',
      dimensiones: ['Económica', 'Social', 'Ambiental'], efectos: [
        { t: 'Llegan miles de familias del campo buscando empleo', d: 1 }, { t: 'Se tala el bosque de las laderas para construir casas', d: 2 },
        { t: 'Hay más deslizamientos en cada invierno', d: 2 }, { t: 'Crece el trabajo informal en las calles', d: 0 }],
      aristas: [[0, 1], [1, 2], [0, 3]] },
      'La llegada de familias es social y empuja a construir en las laderas y al rebusque; la tala, ambiental, deja el suelo suelto y vienen los deslizamientos.',
      'Lee el enunciado como un mapa de flechas: busca cuál efecto tiene dos salidas y cuál provoca un peligro en invierno.'),
    x('sc-grafica', 'Compara la población por grupos de edad en dos censos y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Población de Colombia por grupos de edad (% del total)', unidad: '%',
      etiquetas: ['0 a 14 años', '15 a 64 años', '65 años o más'], series: [{ nombre: '1985', valores: [37, 59, 4] }, { nombre: '2018', valores: [23, 68, 9] }],
      fuente: 'DANE, censos de 1985 y 2018 (cifras redondeadas)',
      afirmaciones: [{ t: 'La parte de mayores de 65 años más que se duplicó.', v: 'apoya' }, { t: 'Los menores de 15 años ganaron peso en la población.', v: 'contradice' },
        { t: 'En 2018 la mayoría de la gente tenía entre 15 y 64 años.', v: 'apoya' }, { t: 'Las familias tienen menos hijos porque estudiar es más caro.', v: 'nodice' }] },
      'Los mayores pasaron de 4 % a 9 % y los niños bajaron de 37 % a 23 %: el país envejece. La gráfica no dice por qué hay menos hijos.',
      'Compara las dos barras de cada grupo. Para las razones, pregunta si alguna barra mide un porqué.'),
    x('sc-tematico', 'Lee el mapa de densidad y pon cada afirmación en su caja.', { base: 'colombia', titulo: 'Habitantes por kilómetro cuadrado',
      fuente: 'Proyecciones del DANE (clases redondeadas)', leyenda: LEY_DENS, datos: DENS,
      afirma: [{ t: 'Bogotá y el Atlántico están en la clase más densa.', v: 'si' }, { t: 'Los departamentos amazónicos tienen pocos habitantes por kilómetro cuadrado.', v: 'si' },
        { t: 'El Vichada tiene poca gente porque sus suelos son pobres.', v: 'no' }, { t: 'El Chocó tiene más densidad que Antioquia.', v: 'falso' }] },
      'El mapa muestra cuánta gente hay por km² en cada lugar, no por qué; y el Chocó está en una clase más clara que Antioquia.',
      'Un mapa temático muestra un solo dato. Si una frase da una razón, busca si el mapa la dibuja en alguna parte.'),
  ]);

  // ── Lección 2: recursos, ambiente y desarrollo ──────────────────────────────────────────────────────────────────────────
  const l2 = leccion('icf-sc-geografia-2', 'Recursos, ambiente y desarrollo', guion(
    ['Renovables y no', 'Renovable no es infinito: depende de la velocidad a la que se use.'],
    ['Páramos', 'Fábricas de agua donde también vive gente.'],
    ['Sostenible', 'Tres patas: económica, social y ambiental.'],
    ['Clima y decisiones', 'Emitimos poco, somos vulnerables y la deforestación pesa mucho.']), [
    x('sc-ubica', 'Arrastra cada lugar de energía o minería a su departamento. Una ficha no es de Colombia.', {
      base: 'colombia', fichas: [{ t: 'Mina de carbón del Cerrejón', a: 'CO-LAG' }, { t: 'Parque eólico Jepírachi, de viento', a: 'CO-LAG' },
        { t: 'Campo petrolero Caño Limón', a: 'CO-ARA' }, { t: 'Hidroeléctrica de Hidroituango', a: 'CO-ANT' }, { t: 'Minas de esmeraldas de Muzo', a: 'CO-BOY' },
        { t: 'Mina de sal de Zipaquirá', a: 'CO-CUN' }],
      extra: [{ t: 'Salar de Atacama' }] },
      'La Guajira tiene carbón y viento; Arauca, petróleo junto a Venezuela; Antioquia, la mayor hidroeléctrica; Boyacá, esmeraldas; Cundinamarca, la sal de Zipaquirá.',
      'Dos fichas van al mismo departamento del extremo norte, uno con mucho viento. El petróleo de la frontera queda en los Llanos del norte.'),
    x('sc-ruta', 'Sigue el río Magdalena desde donde nace hasta donde llega al mar. Sobra una ciudad que no queda sobre él.', {
      base: 'colombia', lugares: [
        { id: 'nace', t: 'Laguna de la Magdalena (nacimiento)', p: { lon: -76.6, lat: 1.93 } }, { id: 'neiva', t: 'Neiva', en: 'Neiva' },
        { id: 'honda', t: 'Honda', p: { lon: -74.74, lat: 5.2 } }, { id: 'barranca', t: 'Barrancabermeja', p: { lon: -73.85, lat: 7.07 } },
        { id: 'boca', t: 'Bocas de Ceniza, Barranquilla', en: 'Barranquilla' }],
      orden: ['nace', 'neiva', 'honda', 'barranca', 'boca'], extra: [{ id: 'villavo', t: 'Villavicencio', en: 'Villavicencio' }] },
      'El Magdalena nace en el macizo, en el sur, pasa por Neiva, Honda y Barrancabermeja y desemboca en Bocas de Ceniza. Villavicencio está en los Llanos.',
      'El río corre de sur a norte entre dos cordilleras; una de las ciudades queda al otro lado de la cordillera Oriental.'),
    x('sc-causa', 'Ordena causas y consecuencias de lo que pasa con los glaciares. Sobra un hecho que solo coincidió.', { modo: 'ramas',
      hecho: 'Los glaciares de Colombia han perdido la mayor parte de su hielo',
      causas: ['El planeta se calienta por los gases de efecto invernadero', 'Cada año cae menos nieve de la que se derrite'],
      consecuencias: ['Algunos nevados ya se quedaron sin hielo', 'Cambia el agua que reciben páramos y ríos de alta montaña'],
      trampas: ['En esos años se eligen nuevos alcaldes en Caldas'] },
      'El calentamiento hace que se derrita más hielo del que se forma; por eso algunos nevados desaparecieron y la montaña cambia su agua.',
      'Las causas explican por qué se pierde el hielo; las consecuencias, qué pasa después. Una elección no derrite nada.'),
    x('sc-mercado', 'Un fenómeno de El Niño fuerte baja el agua de los embalses. Mueve la curva que cambia en el mercado de la energía.', { modo: 'corre', bien: 'energía eléctrica',
      hecho: 'Un fenómeno de El Niño fuerte baja el agua de los embalses de las hidroeléctricas.', curva: 'oferta', dir: -1 },
      'Con menos agua, las hidroeléctricas producen menos: la oferta se corre a la izquierda y la energía tiende a encarecerse. Un recurso renovable también se agota si falta.',
      'Pregunta si cambió lo que la gente quiere consumir o lo que se puede producir con el agua que queda.'),
    x('sc-grafica', 'Lee la deforestación en Colombia en algunos años y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Bosque talado en Colombia (miles de hectáreas, años escogidos)',
      unidad: 'mil ha', etiquetas: ['2014', '2016', '2017', '2018', '2020', '2023'], series: [{ nombre: 'Deforestación', valores: [140, 179, 220, 197, 172, 79] }],
      fuente: 'IDEAM, monitoreo de bosques (cifras redondeadas)',
      afirmaciones: [{ t: 'El año más alto de la serie fue 2017.', v: 'apoya' }, { t: 'En 2023 se taló menos de la mitad que en 2017.', v: 'apoya' },
        { t: 'Entre 2018 y 2020 la deforestación subió.', v: 'contradice' }, { t: 'La caída de 2023 se debió a la vigilancia militar.', v: 'nodice' }] },
      '2017 tiene la barra más alta (220); 79 es menos de la mitad de 220; de 2018 a 2020 bajó de 197 a 172. Las razones de la caída no salen en la gráfica.',
      'Para «menos de la mitad», divide la barra más alta entre dos y compara. Una razón no se puede leer en una barra.'),
    x('sc-red', 'Ubica cada efecto en su dimensión y traza 4 flechas: una llega a las dragas, dos salen de ellas y una sale del mercurio.', { problema: 'Minería ilegal de oro en un río del Chocó',
      dimensiones: ['Económica', 'Social', 'Ambiental', 'Política'], efectos: [
        { t: 'Dragas sacan oro sin permiso', d: 0 }, { t: 'El mercurio contamina el agua y los peces', d: 2 }, { t: 'Las familias del río se enferman', d: 1 },
        { t: 'Grupos armados cobran por dejar trabajar las dragas', d: 3 }, { t: 'El río cambia de cauce y se llena de lodo', d: 2 }],
      aristas: [[3, 0], [0, 1], [0, 4], [1, 2]] },
      'El control armado sostiene las dragas; ellas contaminan con mercurio y cambian el cauce; el mercurio enferma a la gente. Un problema toca todas las dimensiones.',
      'Empieza por quién permite que funcionen las dragas; luego sigue lo que hacen al río y, al final, a las personas.'),
    x('sc-actores', 'Se propone una regla para un páramo donde se siembra papa. Lee lo que busca cada actor y marca si acepta.', { modo: 'acepta', lugar: 'bosque',
      propuesta: 'En el páramo no habrá nuevos cultivos; quienes ya siembran cambiarán poco a poco de actividad y recibirán un pago por cuidar el agua.',
      actores: [{ nombre: 'Familias papicultoras', rol: 'aceptan cambiar solo si reciben un ingreso mientras tanto', persona: { pelo: 'canas', ropa: 't', piel: 1 } },
        { nombre: 'Acueducto de la ciudad', rol: 'quiere proteger el agua que llega a la ciudad', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
        { nombre: 'Vendedor de agroquímicos', rol: 'vive de vender insumos para la papa', persona: { pelo: 'corto', ropa: 'a', cara: 'serio' } },
        { nombre: 'Corporación ambiental', rol: 'apoya solo si alguien vigila que no se amplíen los cultivos', persona: { pelo: 'largo', ropa: 'l' } }],
      acepta: ['si', 'si', 'no', 'condicion'] },
      'La propuesta ya trae el pago que piden las familias, así que aceptan; el acueducto gana; el vendedor pierde clientes; la corporación pide vigilancia, que la propuesta no menciona.',
      'Compara cada condición con lo que la propuesta ya ofrece: si ya está incluida, la condición se cumple.'),
  ]);

  // ── Evaluación ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const PUERTO = {
    id: 'icf-puerto', title: 'El puerto de Bahía Mangle',
    paras: [
      'Bahía Mangle es un municipio de ocho mil habitantes en una costa de manglares. Dos de cada tres adultos viven de la pesca o de sacar piangua, un molusco que crece entre las raíces. Un mapa físico muestra allí una entrada honda y tranquila, ideal para barcos grandes. Un mapa de biodiversidad muestra, en el mismo punto, el criadero de peces más importante de la zona.',
      'En 2023 una empresa propuso construir un puerto. Ofreció seiscientos empleos durante la obra y noventa después. El gobierno nacional apoyó la idea: las mercancías del interior ahorrarían once horas de camino. El alcalde también, porque los impuestos alcanzarían para el hospital que el pueblo pide desde hace veinte años.',
      'El consejo comunitario pidió la consulta previa a la que tiene derecho. En las reuniones, los jóvenes se dividieron. «Yo no quiero sacar piangua toda la vida», dijo uno. «Y yo no quiero pedirle permiso a una empresa para entrar a mi playa», contestó otra. Las mujeres piangueras llevaron un mapa hecho por ellas, con los sitios donde trabajan, los caminos de agua y los nombres que les dieron sus abuelas. Ninguno aparecía en los planos de la empresa.',
      'Los estudios ambientales calcularon que se perdería un tercio del manglar. La empresa ofreció sembrar el doble en otra bahía, a sesenta kilómetros. Una bióloga advirtió que un manglar tarda unos quince años en volver a ser criadero y que, además, frena las olas en las tormentas, cada vez más fuertes.',
      'Después de un año acordaron un muelle más pequeño, en una punta sin manglar, aunque menos honda. Entrarán barcos medianos. Serán menos empleos, pero con cupos y formación para gente del municipio. El mapa de las piangueras quedó pegado al acuerdo como documento oficial: es el primero de la región en el que los lugares llevan los nombres que usa quien los camina.',
    ],
  };
  const Q = preg(PUERTO, 'sociales');
  return mundo('icf-sc-geografia', 'Territorio y Ambiente', 'sociales', [l1, l2], [
    ['icf-sc-geografia-1', 'Un mapa temático muestra un solo asunto.', Q('El mapa de biodiversidad y el físico muestran cosas distintas del mismo punto porque:', ['Uno está equivocado', 'Cada mapa escoge qué representar', 'Son de países distintos', 'Tienen el mismo tema'], 1, 'Uno muestra la profundidad y otro, el criadero: cada uno escoge.', 'Relee qué se ve en cada mapa en el párrafo 1.')],
    ['icf-sc-geografia-1', 'Cada región natural tiene sus ciudades: el Caribe al norte, los Llanos al oriente, la selva al sur.', x('sc-ubica', 'Arrastra cada capital a su departamento. Una ficha no es una capital colombiana.', {
      base: 'colombia', fichas: [{ t: 'Montería', a: 'Montería' }, { t: 'Quibdó', a: 'Quibdó' }, { t: 'Puerto Carreño', a: 'Puerto Carreño' }, { t: 'Mitú', a: 'Mitú' }, { t: 'Pasto', a: 'Pasto' }],
      extra: [{ t: 'Quito' }] },
      'Montería es del Caribe (Córdoba), Quibdó del Pacífico (Chocó), Puerto Carreño de la Orinoquía (Vichada), Mitú de la Amazonía (Vaupés) y Pasto de los Andes (Nariño).',
      'Ubica primero las regiones: una capital está junto al Orinoco, otra en la selva del oriente amazónico y otra en el sur andino, cerca de la frontera.')],
    ['icf-sc-geografia-1', 'Un país que envejece tiene la base de su pirámide cada vez más angosta.', x('sc-grafica', 'Lee la pirámide de un municipio y pon cada afirmación en su caja.', { tipo: 'piramide',
      titulo: 'Población de un municipio cafetero por edad (% del total)', etiquetas: ['0–14', '15–29', '30–44', '45–59', '60–74', '75+'],
      series: [{ nombre: 'Hombres', valores: [8, 9, 10, 11, 8, 3] }, { nombre: 'Mujeres', valores: [7, 8, 10, 12, 9, 5] }], fuente: 'datos de práctica',
      afirmaciones: [{ t: 'Hay menos niños que adultos de 45 a 59 años.', v: 'apoya' }, { t: 'La base de la pirámide es la parte más ancha.', v: 'contradice' },
        { t: 'Entre los mayores de 75 hay más mujeres que hombres.', v: 'apoya' }, { t: 'Los jóvenes se fueron a estudiar a la ciudad.', v: 'nodice' }] },
      'Los niños suman 15 % y el grupo de 45 a 59, 23 %; la base es angosta y arriba hay más mujeres. La pirámide no dice por qué faltan jóvenes.',
      'Suma hombres y mujeres de cada grupo para comparar; para el porqué, pregunta si alguna barra lo muestra.')],
    ['icf-sc-geografia-2', 'Sostenible: tres patas.', Q('El acuerdo final se acerca al desarrollo sostenible porque:', ['Elimina el puerto', 'Da el máximo de empleos', 'Busca equilibrar empleo, comunidad y manglar', 'Siembra en otra bahía'], 2, 'Menos empleos pero con formación, sin talar el manglar y con la comunidad.', 'Revisa qué pasa con cada pata.')],
    ['icf-sc-geografia-2', 'Los recursos tienen lugar: dónde está una reserva decide quién gana y quién paga.', x('sc-tematico', 'Toca los departamentos donde la mayor parte del territorio es selva amazónica.', {
      base: 'colombia', titulo: 'Bosque natural por departamento (aproximado)', fuente: 'IDEAM (clases redondeadas)',
      leyenda: [{ t: 'poco bosque', k: 1 }, { t: 'algo de bosque', k: 2 }, { t: 'mucho bosque', k: 3 }, { t: 'casi todo bosque', k: 4 }],
      datos: { 'CO-AMA': 4, 'CO-VAU': 4, 'CO-GUA': 4, 'CO-GUV': 3, 'CO-CAQ': 3, 'CO-PUT': 3, 'CO-CHO': 4, 'CO-VID': 2, 'CO-MET': 2, 'CO-ANT': 2, 'CO-NAR': 2, 'CO-CAU': 2,
        'CO-ATL': 1, 'CO-CES': 1, 'CO-COR': 1, 'CO-SUC': 1, 'CO-BOL': 1, 'CO-MAG': 1, 'CO-LAG': 1, 'CO-CUN': 1, 'CO-DC': 1, 'CO-BOY': 1, 'CO-TOL': 1, 'CO-HUI': 1,
        'CO-CAL': 1, 'CO-RIS': 1, 'CO-QUI': 1, 'CO-VAC': 1, 'CO-SAN': 1, 'CO-NSA': 1, 'CO-ARA': 1, 'CO-CAS': 1, 'CO-SAP': 1 },
      cumple: ['CO-AMA', 'CO-VAU', 'CO-GUA'] },
      'Amazonas, Vaupés y Guainía están en la clase más alta y son amazónicos. El Chocó también es casi todo bosque, pero es selva del Pacífico.',
      'Necesitas dos condiciones: la clase más oscura y estar en la región amazónica. Uno de los oscuros queda en el occidente.')],
    ['icf-sc-geografia-2', 'Cuidar el agua tiene pasos: conocer, acordar, cambiar y vigilar.', x('sc-camino', 'Ordena cómo se protege un páramo que da agua a varios municipios. Sobra un paso que va contra la idea.', { titulo: 'Proteger un páramo',
      pasos: ['Se mide hasta dónde llega el páramo en el mapa', 'Se reúnen las familias que viven allí y los municipios que reciben el agua', 'Se acuerda qué actividades cambian y cómo se pagan',
        'Se pasa poco a poco a otras actividades', 'Se vigila que el páramo no vuelva a cultivarse'],
      extra: ['Se saca a todas las familias sin hablar con ellas'] },
      'Primero se delimita, luego se sientan todos, se acuerda, se cambia gradualmente y se vigila. Sacar a la gente sin acuerdo rompe la pata social.',
      'Piensa en las tres patas: un paso deja por fuera a la gente que vive en el páramo.')],
  ]);
})());
