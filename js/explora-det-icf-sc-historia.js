// Lecciones muy detalladas del mundo «icf-sc-historia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con la spec 2026-12-06-sociales-mapas, cada lección cuenta una historia sobre el mapa real (pasos «territorio»: un personaje, un
// lugar, una fecha, una sorpresa y una consecuencia) y `practica` pone los siete ejercicios entre los capítulos.
{
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: paras.map(p => [p]) }, momentos, idea);
  const toca = (texto, ops, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, ops.length), meta: [meta], paras: ops.map(o => [o]), pista }, idea);
  const L = (i, nota) => ({ luz: [i], nota: { [i]: nota } });

  // ------------------------------------------------------------------------------------------------ lección 1: los comuneros
  const SOCORRO = { lon: -73.26, lat: 6.47 }, PUENTE = { lon: -73.68, lat: 5.88 }, ZIPA = { lon: -74.0, lat: 5.03 };
  xpDetalla('icf-sc-historia-1', {
    luego: {
      'El orden colonial': [['Paso a paso: la pirámide colonial',
        mira('Paso a paso: en la Colonia, **dónde nacías y de quién eras hijo** decidía qué podías hacer. Mira los escalones.', [
          'Peninsulares: nacidos en España.', 'Criollos: hijos de españoles nacidos en América.', 'Mestizos: hijos de españoles e indígenas.', 'Indígenas y africanos esclavizados.'], [
          ['Arriba, los peninsulares: nacidos en España, ocupaban los cargos más altos del gobierno y de la Iglesia.', L(0, 'mandan')],
          ['Los criollos tenían tierras, minas y comercio, pero casi nunca llegaban a los cargos más altos.', L(1, 'ricos sin poder')],
          ['Ese reclamo de los criollos, tener plata pero no mando, pesará mucho en 1810.', L(1, 'reclamo')],
          ['Los mestizos eran cada vez más: artesanos, campesinos, pequeños comerciantes.', L(2, 'muchos')],
          ['Los indígenas pagaban tributo y vivían en resguardos; muchos trabajaban por obligación.', L(3, 'tributo')],
          ['Abajo, los africanos esclavizados: sin libertad, trabajaban en minas, haciendas y casas.', L(3, 'sin libertad')],
        ], 'Peninsulares mandaban, criollos tenían riqueza sin poder, y abajo indígenas con tributo y esclavizados.'),
        toca('Un hijo de españoles nacido en Popayán tiene minas y haciendas, pero no lo nombran virrey. Subraya qué **grupo** era.', [
          'Peninsular.', 'Criollo.', 'Indígena.', 'Esclavizado.'], 1,
          'Fíjate dónde nació y de quién era hijo.', 'Hijo de españoles nacido en América: criollo.')]],
      'Resistir': [['Palenques, pleitos y rebeliones',
        mira('Resistir no era solo pelear con armas. En la Colonia hubo **varias formas** de decir no.', [
          'Huir y fundar un palenque.', 'Ir a la justicia del rey con un pleito.', 'Levantarse en una rebelión.', 'Guardar la lengua, la música y las creencias.'], [
          ['Algunos esclavizados huían, los cimarrones, y fundaban pueblos libres llamados palenques.', L(0, 'palenque')],
          ['San Basilio de Palenque, cerca de Cartagena, logró ser reconocido como pueblo libre.', L(0, 'San Basilio')],
          ['Otros usaban la ley: cabildos indígenas ponían pleitos para defender sus tierras de resguardo.', L(1, 'pleito')],
          ['La rebelión era la forma más arriesgada: la de los comuneros reunió a miles en 1781.', L(2, 'rebelión')],
          ['Conservar la lengua, los tambores y los rituales también era resistir: la cultura no se dejó borrar.', L(3, 'cultura')],
          ['En el examen, la pista está en el verbo: huir, demandar, levantarse o conservar.', {}],
        ], 'Se resistía huyendo a palenques, con pleitos, con rebeliones y guardando la cultura.'),
        toca('Un cabildo indígena va ante la Real Audiencia para que le devuelvan tierras de su resguardo. Subraya la **forma** de resistir.', [
          'Un palenque.', 'Un pleito ante la justicia.', 'Una rebelión armada.', 'Una huida.'], 1,
          'Fíjate a dónde fueron y con qué armas: ¿fusiles o papeles?', 'Pedirle a la justicia es resistir con un pleito.')],
        ['Los comuneros en el mapa',
        terrHaz({ texto: 'Marzo de 1781. En la plaza de **El Socorro**, una vendedora, Manuela Beltrán, arranca el edicto de un impuesto nuevo. Sigamos la marcha.',
          idea: 'Los comuneros marcharon de El Socorro a Zipaquirá; el gobierno firmó para frenarlos y luego incumplió.',
          base: 'colombia', caja: ['CO-SAN', 'CO-BOY', 'CO-CUN'], capas: { rios: true },
          momentos: [
            { dice: '16 de marzo de 1781: Manuela Beltrán rompe el edicto en la plaza de El Socorro, en tierra de tejedores.', enciende: ['CO-SAN'], marcas: [{ ...SOCORRO, t: 'El Socorro', fecha: 'mar 1781', icono: 'pueblo' }] },
            { dice: 'Se suman los pueblos vecinos: tejedores, campesinos y comerciantes. Ya son miles.', marcas: [{ lon: -73.13, lat: 6.55, t: 'San Gil', icono: 'pueblo' }] },
            { dice: 'Mayo: vencen a una pequeña tropa del gobierno en Puente Real, cerca de Vélez.', ruta: { por: [SOCORRO, PUENTE] }, marcas: [{ ...PUENTE, t: 'Puente Real', fecha: 'may 1781', icono: 'batalla' }] },
            { dice: 'Bajan por Boyacá hacia la capital. En Santafé casi no hay soldados para detenerlos.', enciende: ['CO-BOY'], ruta: { por: [PUENTE, ZIPA] } },
            { dice: 'Junio, Zipaquirá: el gobierno firma las capitulaciones, baja impuestos y los comuneros vuelven a casa.', enciende: ['CO-CUN'], marcas: [{ ...ZIPA, t: 'Zipaquirá', fecha: 'jun 1781', icono: 'bandera' }] },
            { dice: 'La sorpresa: lo firmado se anula. José Antonio Galán sigue rebelde y es ejecutado en Santafé en 1782.', marcas: [{ en: 'Bogotá', t: 'Santafé', fecha: '1782', icono: 'ciudad' }] },
          ] }),
        terrHaz({ texto: 'Toca el departamento donde empezó la rebelión de los comuneros.', idea: 'Todo empezó en El Socorro, en Santander: una región de tejedores golpeada por los impuestos.',
          base: 'colombia', caja: ['CO-SAN', 'CO-BOY', 'CO-CUN', 'CO-NSA'], meta: ['CO-SAN'], pide: 'Busca la tierra de tejedores, al norte del altiplano.',
          notas: { 'CO-CUN': 'En Cundinamarca terminó la marcha, en Zipaquirá: allí no empezó.', 'CO-BOY': 'Por Boyacá pasaron camino a la capital.', 'CO-NSA': 'Norte de Santander es el vecino de más al norte: la rebelión empezó un poco más al sur.' } })]],
      'Cambios y permanencias': [['Paso a paso: leer una línea de tiempo',
        mira('Paso a paso: una **línea de tiempo** ordena los hechos y deja ver cuánto pasó entre uno y otro.', [
          '1781: rebelión de los comuneros.', '1810: junta de gobierno en Santafé, el 20 de julio.', '1819: batalla de Boyacá, el 7 de agosto.', '1851: ley que abolió la esclavitud.'], [
          ['Primero se ordenan los años de menor a mayor: el más antiguo va a la izquierda.', {}],
          ['De los comuneros a la junta de Santafé pasaron 29 años: casi una generación.', L(1, '29 años')],
          ['El 20 de julio de 1810 no fue la independencia final: empezó un proceso largo y con guerras.', L(1, 'empieza')],
          ['En Boyacá, en 1819, el ejército de Bolívar venció a las tropas del rey.', L(2, 'Boyacá')],
          ['Pero la esclavitud siguió: se abolió por ley en 1851, más de treinta años después.', L(3, 'permanencia')],
          ['Eso es una permanencia: algo que no cambió aunque cambiara el gobierno.', {}],
        ], 'Ordena de menor a mayor, cuenta los años entre hechos y busca lo que cambia y lo que permanece.'),
        toca('Subraya el hecho que **muestra una permanencia** después de la independencia.', [
          'En 1810 se forma una junta en Santafé.', 'En 1819 se gana la batalla de Boyacá.', 'La esclavitud siguió hasta 1851.', 'En 1781 se rebelan los comuneros.'], 2,
          'Una permanencia es algo que siguió igual aunque cambió el gobierno.', 'La esclavitud continuó tras la independencia: es una permanencia.')]],
      'Más difícil: razones de afuera y de adentro': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas sobre la Colonia y la independencia.', [
          'Creer que los comuneros querían la independencia.', 'Confundir criollo con español.', 'Pensar que el 20 de julio de 1810 acabó todo.', 'Buscar una sola causa.'], [
          ['Los comuneros gritaban «viva el rey y muera el mal gobierno»: pedían menos impuestos, no otro país.', L(0, 'no independencia')],
          ['Criollo es nacido en América, aunque sus padres fueran españoles. Peninsular es nacido en España.', L(1, 'dónde nació')],
          ['Después de 1810 hubo guerras entre los mismos patriotas y una reconquista española en 1816.', L(2, 'proceso largo')],
          ['La independencia tuvo causas de adentro, como el reclamo criollo, y de afuera, como la invasión de España.', L(3, 'varias causas')],
          ['Una opción con un solo motivo y la palabra «únicamente» suele ser trampa.', {}],
          ['Antes de marcar, ubica la fecha y pregunta quién quería qué en ese momento.', {}],
        ], 'Comuneros: contra impuestos, no por independencia. Criollo nació en América. 1810 inicia un proceso con varias causas.'),
        toca('Una opción dice: «Los comuneros de 1781 lucharon para separarse de España». Subraya por qué **es falsa**.', [
          'Porque los comuneros nunca existieron.', 'Porque pedían bajar impuestos y decían obedecer al rey.', 'Porque la rebelión fue en 1810.', 'Porque los comuneros eran peninsulares.'], 1,
          'Recuerda qué gritaban los comuneros y qué firmaron en Zipaquirá.', 'Pedían bajar impuestos sin romper con el rey.')]],
    },
    practica: {
      'El orden colonial': ['sc-ubica'],
      'Paso a paso: la pirámide colonial': ['sc-actores'],
      'Palenques, pleitos y rebeliones': ['sc-puerta'],
      'Los comuneros en el mapa': ['sc-ruta', 'sc-fuente'],
      'Paso a paso: leer una línea de tiempo': ['sc-linea'],
      'Más difícil: razones de afuera y de adentro': ['sc-causa'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 2: un país que se encoge
  xpDetalla('icf-sc-historia-2', {
    luego: {
      'Tres preguntas': [['Paso a paso: federal o central',
        mira('Paso a paso: la gran pelea del siglo XIX era **quién manda**: cada región o un gobierno en la capital.', [
          'Federal: cada estado hace sus leyes y maneja su plata.', 'Central: el gobierno nacional decide casi todo.', '1863, Rionegro: país federal, los Estados Unidos de Colombia.', '1886: país central, la República de Colombia.'], [
          ['En un país federal, cada estado tiene su propio gobierno, sus leyes y hasta su ejército.', L(0, 'federal')],
          ['En un país central, el gobierno de la capital manda y las regiones obedecen sus leyes.', L(1, 'central')],
          ['En 1863, en Rionegro, los liberales crearon nueve estados soberanos: el país más federal de su historia.', L(2, 'Rionegro')],
          ['Con tantos gobiernos, hubo decenas de guerras locales y poca unidad.', L(2, 'desorden')],
          ['En 1886 se dio el giro: los estados pasaron a ser departamentos, gobernados desde Bogotá.', L(3, '1886')],
          ['Como un péndulo: el país fue de un extremo al otro en solo veintitrés años.', {}],
        ], 'Federal: las regiones mandan. Central: manda la capital. Rionegro 1863 fue federal; 1886, central.'),
        toca('Una constitución dice que cada estado tiene su propio ejército y sus propias leyes. Subraya qué **modelo** es.', [
          'Central, como la de 1886.', 'Federal, como la de 1863.', 'Monarquía, como en la Colonia.', 'Ninguno: eso no puede pasar.'], 1,
          '¿Quién tiene el poder en ese texto: la capital o cada región?', 'Estados con ejército y leyes propias: modelo federal.')]],
      'Dos partidos': [['Liberales y conservadores, punto por punto',
        mira('A mediados del siglo XIX nacieron los dos **partidos** que dominaron la política por más de cien años. Compáralos punto por punto.', [
          'La Iglesia y la educación.', 'El comercio.', 'Cómo organizar el país.', 'Lo que defendía cada uno.'], [
          ['Los liberales querían separar la Iglesia del Estado y una educación que no dependiera de ella.', L(0, 'liberales')],
          ['Los conservadores defendían a la Iglesia católica como guía de la sociedad y de la escuela.', L(0, 'conservadores')],
          ['Los liberales pedían comercio libre, sin muchos impuestos a lo importado.', L(1, 'libre')],
          ['Esa idea molestaba a los artesanos, que perdían ventas frente a lo que llegaba de Europa.', L(1, 'artesanos')],
          ['Los liberales preferían el federalismo; los conservadores, un gobierno central fuerte y el orden.', L(2, 'federal o central')],
          ['Pero no eran bloques perfectos: dentro de cada partido había grupos que pensaban distinto.', L(3, 'matices')],
          ['Esas diferencias no se resolvían votando: muchas veces terminaban en guerras civiles.', {}],
        ], 'Liberales: Estado sin Iglesia, comercio libre y federalismo. Conservadores: Iglesia, orden y centralismo.'),
        toca('Un político del siglo XIX quiere que la escuela pública no dependa de la Iglesia. Subraya a qué **partido** se parece más.', [
          'Al conservador.', 'Al liberal.', 'A ninguno: nadie lo proponía.', 'A los dos por igual.'], 1,
          'Recuerda qué pensaba cada partido sobre la Iglesia y la educación.', 'Separar la escuela de la Iglesia era una idea liberal.')]],
      'El péndulo': [['Cómo se cambiaba una constitución',
        mira('En el siglo XIX, una constitución nueva casi siempre llegaba **después de una guerra**: la escribía el bando ganador.', [
          '1885: los conservadores y los liberales moderados ganan una guerra civil.', 'Un consejo de delegados, dos por estado, escribe la nueva constitución.', '1886: nace la República de Colombia, central y católica.', 'Esa constitución dura hasta 1991.'], [
          ['En 1885 Rafael Núñez, apoyado por conservadores, ganó la guerra contra los liberales radicales.', L(0, 'guerra')],
          ['Núñez anunció que la constitución de Rionegro había dejado de existir.', L(0, 'fin de Rionegro')],
          ['No hubo elecciones para escribir la nueva: lo hizo un consejo de delegados elegido por los ganadores.', L(1, 'consejo')],
          ['La de 1886 dio más poder al presidente, un periodo de seis años y un papel central a la Iglesia.', L(2, '1886')],
          ['Los liberales quedaron casi sin participación. Eso alimentó nuevas guerras.', {}],
          ['La sorpresa: duró 105 años, hasta la Constitución de 1991, con muchas reformas.', L(3, '105 años')],
        ], 'En el siglo XIX, el ganador de la guerra escribía la constitución. La de 1886 duró hasta 1991.'),
        toca('Subraya por qué la Constitución de 1886 **no** dejó en paz al país.', [
          'Porque los liberales quedaron casi sin participación.', 'Porque era federal, como la de Rionegro.', 'Porque la escribieron todos los partidos juntos.', 'Porque solo duró un año.'], 0,
          'Piensa en quién la escribió y en quién quedó por fuera.', 'Dejar por fuera a un partido alimentó nuevas guerras.')]],
      'Más difícil: guerras civiles y un país que se parte': [['Un país que se encoge en el mapa',
        terrHaz({ texto: 'En 1821 el país era enorme. En menos de un siglo perdió casi todo su mapa. Mira cómo, sobre el mapa real.',
          idea: 'La Gran Colombia se partió en 1830 y Panamá se separó en 1903, tras una guerra y un tratado rechazado.',
          base: 'mundo', caja: ['COL', 'VEN', 'ECU', 'PAN'],
          momentos: [
            { dice: '1821, Villa del Rosario: el Congreso da su constitución a la Gran Colombia. Hoy serían cuatro países.', pinta: { COL: 'k1', VEN: 'k1', ECU: 'k1', PAN: 'k1' }, marcas: [{ lon: -72.47, lat: 7.83, t: 'Villa del Rosario', fecha: '1821', icono: 'bandera' }] },
            { dice: '1830: Venezuela y Ecuador se separan. Bolívar muere ese diciembre en Santa Marta, enfermo y derrotado.', pinta: { VEN: 'k2', ECU: 'k2' }, marcas: [{ lon: -74.2, lat: 11.24, t: 'Santa Marta', fecha: 'dic 1830', icono: 'estrella' }] },
            { dice: 'Queda la Nueva Granada, con Panamá. En el siglo XIX cambia de nombre y de constitución varias veces.' },
            { dice: '1899 a 1902: la Guerra de los Mil Días deja decenas de miles de muertos y un Estado quebrado.', marcas: [{ lon: -73.2, lat: 7.12, t: 'Palonegro', fecha: '1900', icono: 'batalla' }] },
            { dice: '1903: el Senado rechaza el tratado del canal. El 3 de noviembre, Panamá se separa con apoyo de Estados Unidos.', pinta: { PAN: 'k3' }, marcas: [{ lon: -79.52, lat: 8.98, t: 'Panamá', fecha: '3 nov 1903', icono: 'bandera' }] },
            { dice: 'La consecuencia: el canal abre en 1914 y Colombia recibe 25 millones de dólares por un tratado ratificado en 1921.', marcas: [{ lon: -79.92, lat: 9.25, t: 'canal', fecha: '1914', icono: 'barco' }] },
          ] }),
        terrHaz({ texto: 'Toca el territorio que Colombia perdió en 1903.', idea: 'Panamá se separó en 1903; Venezuela y Ecuador ya se habían ido en 1830.',
          base: 'mundo', caja: ['COL', 'VEN', 'ECU', 'PAN'], meta: ['PAN'], pide: 'Busca el istmo por donde hoy pasan los barcos de un océano al otro.',
          notas: { VEN: 'Venezuela se separó en 1830, mucho antes.', ECU: 'Ecuador también se fue en 1830, con Venezuela.' } }),
        ],
        ['Errores que quitan puntos',
          mira('Antes de responder, revisa estos **errores comunes** sobre el siglo XIX.', [
            'Creer que la Gran Colombia era la Colombia de hoy.', 'Confundir 1830 con 1903.', 'Pensar que los partidos eran idénticos por dentro.', 'Dar una sola causa a la pérdida de Panamá.'], [
            ['La Gran Colombia incluía lo que hoy son Colombia, Venezuela, Ecuador y Panamá.', L(0, 'cuatro países')],
            ['Venezuela y Ecuador se fueron en 1830; Panamá se separó en 1903. Son dos momentos distintos.', L(1, 'dos fechas')],
            ['Liberales y conservadores tenían alas moderadas y radicales que a veces pactaban entre sí.', L(2, 'matices')],
            ['Panamá se fue por varias razones: el abandono de Bogotá, la guerra y el interés de Estados Unidos en el canal.', L(3, 'varias causas')],
            ['Una opción que culpa a un solo actor, con «solo» o «únicamente», suele ser trampa.', {}],
            ['Antes de marcar, ubica el año en la línea de tiempo y pregunta qué país existía entonces.', {}],
          ], 'La Gran Colombia eran cuatro países; Panamá se fue en 1903 y por varias causas.'),
          toca('Una opción dice: «Panamá se separó solo porque Estados Unidos lo quiso». Subraya por qué es **incompleta**.', [
            'Porque Panamá nunca fue parte de Colombia.', 'Porque también pesaron el abandono del gobierno y la Guerra de los Mil Días.', 'Porque Panamá se separó en 1830.', 'Porque Estados Unidos no tenía interés en el canal.'], 1,
            'Recuerda qué pasaba en Colombia en esos años y cómo veían los panameños al gobierno de Bogotá.', 'Hubo causas de adentro y de afuera.')]],
    },
    practica: {
      'Tres preguntas': ['sc-ubica'],
      'Paso a paso: federal o central': ['sc-puerta'],
      'Liberales y conservadores, punto por punto': ['sc-actores'],
      'Cómo se cambiaba una constitución': ['sc-camino'],
      'Más difícil: guerras civiles y un país que se parte': ['sc-linea'],
      'Un país que se encoge en el mapa': ['sc-causa', 'sc-fuente'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 3: el siglo XX
  xpDetalla('icf-sc-historia-3', {
    luego: {
      'De la huelga al 9 de abril': [['El siglo XX en el mapa',
        terrHaz({ texto: 'Cinco lugares cuentan el siglo XX colombiano. Cada uno tiene una fecha que todavía se recuerda.',
          idea: 'Ciénaga, Bogotá, Marquetalia, Bojayá y otra vez Bogotá: de la huelga reprimida al acuerdo de paz.',
          base: 'colombia', capas: { rios: true },
          momentos: [
            { dice: 'Diciembre de 1928, Ciénaga: el ejército dispara contra los huelguistas de las bananeras.', caja: ['CO-MAG', 'CO-ATL', 'CO-CES'], enciende: ['CO-MAG'], marcas: [{ lon: -74.25, lat: 11.0, t: 'Ciénaga', fecha: 'dic 1928', icono: 'fabrica' }] },
            { dice: '9 de abril de 1948, Bogotá: asesinan a Gaitán. La ciudad arde y la violencia se riega por el campo.', caja: 'Andina', enciende: ['CO-DC'], marcas: [{ en: 'Bogotá', t: 'Bogotá', fecha: '9 abr 1948', icono: 'ciudad' }] },
            { dice: '1964, Marquetalia, en el sur del Tolima: un ataque del ejército a un grupo campesino armado da origen a las FARC.', enciende: ['CO-TOL'], marcas: [{ lon: -75.8, lat: 3.1, t: 'Marquetalia', fecha: '1964', icono: 'pueblo' }] },
            { dice: '2 de mayo de 2002, Bojayá: un cilindro bomba cae en la iglesia donde se refugiaban familias.', caja: 'Pacífica', enciende: ['CO-CHO'], marcas: [{ lon: -76.89, lat: 6.56, t: 'Bojayá', fecha: '2002', icono: 'pueblo' }] },
            { dice: 'Mueren casi ochenta civiles. La mayoría de las víctimas del conflicto no llevaba armas.' },
            { dice: 'La sorpresa: noviembre de 2016, Bogotá. Tras cuatro años de diálogo en La Habana, se firma la paz con las FARC.', caja: ['CO-DC', 'CO-CUN', 'CO-TOL'], marcas: [{ en: 'Bogotá', t: 'acuerdo', fecha: 'nov 2016', icono: 'estrella' }] },
          ] }),
        terrHaz({ texto: 'Toca el departamento donde ocurrió la masacre de las bananeras.', idea: 'La zona bananera quedaba en el Magdalena, entre la Sierra Nevada y la Ciénaga Grande.',
          base: 'colombia', caja: 'Caribe', meta: ['CO-MAG'], pide: 'Busca la tierra entre la Sierra Nevada y la Ciénaga Grande.',
          notas: { 'CO-ATL': 'El Atlántico está al otro lado del río Magdalena.', 'CO-CES': 'El Cesar es vecino, pero las bananeras estaban junto a la Ciénaga Grande.', 'CO-LAG': 'La Guajira queda más al norte, pasando la Sierra.' } })],
        ['Paso a paso: la Violencia',
          mira('Paso a paso: entre 1946 y 1958, liberales y conservadores se mataron en el campo. Ese tiempo se llama **la Violencia**, con mayúscula.', [
            'Empieza antes del 9 de abril y estalla después.', 'Se pelea sobre todo en el campo, vereda contra vereda.', 'Miles de familias huyen a las ciudades.', '1953: un general toma el poder para frenarla.'], [
            ['La rivalidad entre los dos partidos ya traía muertos desde 1946, en pueblos y veredas.', L(0, 'antes')],
            ['El asesinato de Gaitán en 1948 la volvió una ola: la ciudad ardió y el campo se llenó de odio.', L(0, '9 de abril')],
            ['Vecinos se atacaban solo por ser del otro partido. Se hablaba de «pájaros» y «chusmas».', L(1, 'campo')],
            ['Muchas familias perdieron sus tierras y huyeron a las ciudades, que crecieron muy rápido.', L(2, 'desplazados')],
            ['En 1953 el general Rojas Pinilla dio un golpe y prometió paz. Gobernó hasta 1957.', L(3, 'Rojas Pinilla')],
            ['Se calcula que murieron unas doscientas mil personas, la mayoría campesinos.', {}],
          ], 'La Violencia (1946-1958): guerra entre partidos en el campo, con muchos desplazados y un golpe militar en 1953.'),
          toca('Subraya una **consecuencia** de la Violencia en Colombia.', [
            'Las ciudades crecieron porque llegaron familias que huían del campo.', 'Se firmó la paz con las FARC.', 'Se escribió la Constitución de 1886.', 'Panamá se separó del país.'], 0,
            'Piensa en qué hicieron las familias del campo que perdieron sus tierras.', 'La huida del campo hizo crecer las ciudades.')]],
      'Un pacto con puerta cerrada': [['El Frente Nacional: ventajas y costos',
        mira('Para acabar la Violencia, los dos partidos pactaron **turnarse el poder** de 1958 a 1974. Ese pacto tuvo ventajas y costos.', [
          'Los dos partidos se alternan la presidencia cada cuatro años.', 'Los cargos públicos se reparten mitad y mitad.', 'Baja la violencia entre liberales y conservadores.', 'Otros grupos quedan sin forma legal de llegar al poder.'], [
          ['El pacto se aprobó con un plebiscito en 1957: lo apoyó la gran mayoría de los votantes.', {}],
          ['Un presidente liberal, luego uno conservador, y así durante dieciséis años.', L(0, 'alternarse')],
          ['Ministerios, gobernaciones y hasta jueces se repartían por mitades entre los dos partidos.', L(1, 'mitad y mitad')],
          ['Ventaja: la guerra entre los dos partidos casi se acabó.', L(2, 'ventaja')],
          ['Costo: quien no era liberal ni conservador no podía ganar el gobierno por las urnas.', L(3, 'costo')],
          ['Algunos de esos excluidos tomaron las armas: en los años sesenta nacieron varias guerrillas.', L(3, 'consecuencia')],
        ], 'El Frente Nacional calmó la guerra entre partidos, pero cerró la puerta a otros y eso alimentó nuevas guerrillas.'),
        toca('Subraya un **costo** del Frente Nacional.', [
          'Bajó la violencia entre liberales y conservadores.', 'Otros grupos políticos no podían ganar el poder por elecciones.', 'Los dos partidos dejaron de existir.', 'Se perdió Panamá.'], 1,
          'Un costo es algo negativo que trajo el pacto. ¿Quién quedó por fuera?', 'Cerrar la puerta a otros grupos fue su gran costo.')],
        ['La Constitución de 1991',
          mira('A finales de los ochenta, con violencia y desconfianza, unos estudiantes propusieron algo nuevo: **cambiar la Constitución**.', [
            '1990: en las elecciones se cuenta una «séptima papeleta» que pide una Asamblea.', 'La Asamblea reúne a partidos, exguerrilleros, indígenas y cristianos.', '1991: nueva Constitución, que reemplaza a la de 1886.', 'Trae la tutela y reconoce un país pluriétnico.'], [
            ['Los estudiantes pidieron votar una papeleta extra, la séptima, para convocar una Asamblea Constituyente.', L(0, 'séptima papeleta')],
            ['A diferencia de 1886, la Asamblea la integraron muchos grupos, incluido el M-19, que había dejado las armas.', L(1, 'pluralista')],
            ['La Constitución de 1991 dice que Colombia es un Estado social de derecho.', L(2, '1991')],
            ['La tutela permite a cualquier persona pedirle a un juez que proteja un derecho fundamental, rápido.', L(3, 'tutela')],
            ['También reconoce que el país es pluriétnico y multicultural, con derechos para indígenas y afrocolombianos.', L(3, 'diversidad')],
            ['Pero una constitución no termina sola un conflicto: la guerra siguió muchos años más.', {}],
          ], 'La Constitución de 1991 nació de la séptima papeleta, la escribieron muchos grupos y trajo la tutela.'),
          toca('Subraya en qué se **diferencia** la Constitución de 1991 de la de 1886.', [
            'La escribió solo el partido que ganó una guerra.', 'La escribieron muchos grupos, incluso exguerrilleros e indígenas.', 'Volvió al país federal con nueve estados.', 'Le quitó todos los derechos a las regiones.'], 1,
            'Recuerda quién escribió la de 1886 y quiénes estuvieron en la Asamblea de 1991.', 'En 1991 participaron muchos grupos, no solo un ganador.')]],
      'Víctimas y paz': [['Paso a paso: el plebiscito sobre el acuerdo',
        mira('Paso a paso: en 2016, el gobierno le preguntó a la gente si apoyaba el acuerdo con las FARC. Mira cómo se lee ese **resultado**.', [
          'Votó cerca del 37 % de las personas habilitadas.', 'Ganó el No con el 50,2 %; el Sí sacó el 49,8 %.', 'La diferencia fue de unos 54 000 votos.', 'El acuerdo se cambió y lo aprobó el Congreso.'], [
          ['Primero mira cuánta gente votó: menos de cuatro de cada diez personas habilitadas.', L(0, 'participación')],
          ['La mayoría no votó. Eso no quiere decir que apoyara a un lado ni al otro.', L(0, 'trampa')],
          ['El No ganó por menos de medio punto: el país quedó partido casi en dos mitades.', L(1, 'casi empate')],
          ['Fueron unos 54 000 votos de diferencia, entre más de trece millones.', L(2, 'diferencia')],
          ['El gobierno y las FARC cambiaron partes del acuerdo, y el Congreso aprobó el nuevo texto.', L(3, 'después')],
          ['Una votación muestra lo que piensan quienes votan, no siempre lo que piensa todo el país.', {}],
        ], 'Lee primero la participación; luego quién ganó y por cuánto. El No ganó por muy poco y el acuerdo se renegoció.'),
        toca('Una opción dice: «La mayoría de los colombianos votó No en el plebiscito de 2016». Subraya por qué es **falsa**.', [
          'Porque ganó el Sí por mucho.', 'Porque la mayoría de las personas habilitadas no votó.', 'Porque el plebiscito nunca se hizo.', 'Porque solo votaron los de Bogotá.'], 1,
          'Antes de mirar quién ganó, mira cuánta gente votó.', 'Votó menos de la mitad: el No fue mayoría de los votantes, no del país.')]],
    },
    practica: {
      'De la huelga al 9 de abril': ['sc-fuente'],
      'El siglo XX en el mapa': ['sc-ubica', 'sc-linea'],
      'Un pacto con puerta cerrada': ['sc-causa'],
      'Víctimas y paz': ['sc-puerta'],
      'Paso a paso: el plebiscito sobre el acuerdo': ['sc-urna'],
      'Más difícil: lo que origina y lo que alimenta': ['sc-red'],
    },
  });
}
