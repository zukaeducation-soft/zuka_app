// Gimnasio de Sociales del Preicfes, mundo mundo, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-sc-historia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('mundo-1', ['icf-sc-mundo-1', 'icf-sc-mundo-2'], 2, 'La sala del museo', 'Periodos, lugares, causas y cifras',
    'Un museo prepara una sala sobre dos siglos de revoluciones y guerras. Te piden ponerle nombre a cada época, ubicar la Gran Guerra, explicar la Revolución rusa y leer las cifras de muertos.', [
      ['Las épocas de la sala', 'Mira dónde empieza y dónde termina cada llave.', 'sc-linea', 'Pon a cada llave el nombre de su periodo. Sobra un nombre.',
        { modo: 'periodo', desde: 1750, hasta: 2000, hechos: [
          { t: 'Revoluciones atlánticas', a: [1776, 1825] },
          { t: 'Primera Guerra Mundial', a: [1914, 1918] },
          { t: 'Segunda Guerra Mundial', a: [1939, 1945] },
          { t: 'Guerra Fría', a: [1947, 1991] }],
          extra: ['Edad Media'] },
        'De la independencia de Estados Unidos a las de Hispanoamérica (1776–1825), las dos guerras mundiales (1914–1918 y 1939–1945) y la Guerra Fría (1947–1991). La Edad Media terminó siglos antes.',
        ['La llave más larga del siglo XX empieza justo después de una guerra.', 'Las dos llaves cortas son las guerras: la primera empieza en 1914.'], 'Cuatro épocas, cuatro nombres.'],
      ['La Gran Guerra en el mapa', 'La guerra de 1914 se peleó sobre todo en Europa.', 'sc-ubica', 'Suelta cada lugar de la Primera Guerra Mundial en su país actual. Una ficha no es un lugar.',
        { base: 'mundo', caja: 'europa', fichas: [{ t: 'Sarajevo, el atentado de 1914', a: 'BIH' }, { t: 'Verdún, la batalla más larga (1916)', a: 'FRA' }, { t: 'Petrogrado, la revolución de 1917', a: 'RUS' }, { t: 'Viena, capital del imperio austrohúngaro', a: 'AUT' }],
          extra: [{ t: 'El telégrafo' }] },
        'Sarajevo está en Bosnia, Verdún en Francia, Petrogrado (San Petersburgo) en Rusia y Viena en Austria. El telégrafo era un invento, no un lugar.',
        ['Sarajevo queda en los Balcanes, al sur de Europa central.', 'Petrogrado es la ciudad de los zares, al norte.'], 'De Sarajevo a Petrogrado.'],
      ['La revolución de 1917', 'Una ficha del mismo año no es por eso causa.', 'sc-causa', 'Arma las causas y las consecuencias de la Revolución rusa. Una ficha solo coincidió en el tiempo.',
        { modo: 'ramas', hecho: 'Revolución rusa (1917)',
          causas: ['La guerra deja hambre y millones de soldados rusos muertos', 'El zar concentra el poder y la mayoría campesina vive en la pobreza'],
          consecuencias: ['Rusia se retira de la guerra en 1918', 'Nace la Unión Soviética, el primer Estado comunista (1922)'],
          trampas: ['México aprueba una nueva constitución'] },
        'La guerra y la pobreza bajo un zar sin límites llevaron a la revolución; de ella salieron la paz por separado y la Unión Soviética. La constitución mexicana es de 1917, pero de otra historia.',
        ['Pregunta si la ficha habla de Rusia.', 'Las consecuencias pasan después de 1917 y por culpa de la revolución.'], 'Guerra y hambre, paz y comunismo.'],
      ['Las cifras de la sala', 'Lee cada barra y no le hagas decir a la gráfica lo que no dice.', 'sc-grafica', 'Muertos en las dos guerras mundiales, en millones. Pon cada afirmación en su bandeja.',
        { tipo: 'barras', titulo: 'Muertos en las guerras mundiales (millones)', unidad: 'millones', etiquetas: ['1914–1918', '1939–1945'],
          series: [{ nombre: 'Militares', valores: [10, 25] }, { nombre: 'Civiles', valores: [7, 50] }], fuente: 'estimaciones redondeadas de historiadores',
          afirmaciones: [{ t: 'En la Segunda Guerra murieron más civiles que militares.', v: 'apoya' },
            { t: 'En las dos guerras murieron más civiles que militares.', v: 'contradice' },
            { t: 'La mayoría de los civiles murieron por bombardeos.', v: 'nodice' },
            { t: 'La Segunda Guerra dejó más muertos que la Primera.', v: 'apoya' }] },
        'En 1914–1918 murieron más militares (10) que civiles (7); en 1939–1945 los civiles (50) duplican a los militares (25). La gráfica no dice cómo murieron.',
        ['Compara las dos barras de cada guerra por separado.', 'Busca si la gráfica dice algo sobre la forma en que murió la gente.'], 'La guerra total mató sobre todo civiles.'],
    ],
    'Revoluciones atlánticas, dos guerras mundiales y Guerra Fría; Sarajevo, Verdún, Petrogrado y Viena; la Revolución rusa nació de la guerra y el hambre; y en la Segunda Guerra murieron más civiles que soldados.', 'Época, lugar, causa y cifra: así se arma una sala de historia.');

  // Potencia colonial de cada país africano hacia 1950 (simplificado): 1 Francia, 2 Reino Unido, 3 Portugal, 4 Bélgica, 5 Italia,
  // 6 nunca fue colonia. Sudáfrica figura como británica por su historia, aunque se gobernaba sola desde 1910.
  const METRO = {
    DZA: 1, MAR: 1, TUN: 1, SEN: 1, MLI: 1, MRT: 1, NER: 1, TCD: 1, BFA: 1, CIV: 1, GIN: 1, BEN: 1, TGO: 1, CMR: 1, GAB: 1, COG: 1, CAF: 1, MDG: 1, DJI: 1,
    EGY: 2, SDN: 2, NGA: 2, GHA: 2, SLE: 2, GMB: 2, KEN: 2, UGA: 2, TZA: 2, ZMB: 2, MWI: 2, ZWE: 2, BWA: 2, LSO: 2, SWZ: 2, ZAF: 2,
    AGO: 3, MOZ: 3, GNB: 3, COD: 4, RWA: 4, BDI: 4, LBY: 5, SOM: 5, ERI: 5, ETH: 6, LBR: 6,
  };
  const leyMetro = [{ t: 'Francia', k: 1 }, { t: 'Reino Unido', k: 2 }, { t: 'Portugal', k: 3 }, { t: 'Bélgica', k: 4 }, { t: 'Italia', k: 5 }, { t: 'nunca fue colonia', k: 6 }];
  reto('mundo-2', ['icf-sc-mundo-3'], 3, 'El banco del parque', 'Apartheid: fechas, formas, salida y mapa',
    'En un parque de Johannesburgo, en 1960, un banco tenía un letrero: «solo blancos». Sigue la historia de ese banco hasta 1994: cuándo pasó cada cosa, cómo se resistió, cómo terminó y dónde queda Sudáfrica en el mapa colonial.', [
      ['Del letrero a la libertad', 'Ancla la fecha de inicio y la de salida de la cárcel.', 'sc-linea', 'Pon cada hecho del apartheid en su año, de 1940 a 2000.',
        { modo: 'ubica', desde: 1940, hasta: 2000, hechos: [
          { t: 'El apartheid se vuelve ley', a: 1948, icono: 'balanza' },
          { t: 'Masacre de Sharpeville', a: 1960, icono: 'grupo' },
          { t: 'Mandela, condenado a cadena perpetua', a: 1964, icono: 'casa' },
          { t: 'Levantamiento estudiantil de Soweto', a: 1976, icono: 'grupo' },
          { t: 'Mandela sale libre', a: 1990, icono: 'persona' }] },
        'Ley en 1948, represión en Sharpeville (1960), Mandela condenado en 1964 (estaba preso desde 1962), estudiantes en Soweto (1976) y libertad en 1990, tras 27 años de cárcel.',
        ['Mandela fue arrestado en 1962 y estuvo 27 años preso: la condena llegó dos años después del arresto.', 'Soweto queda entre los dos hechos de Mandela.'], 'Cinco fechas, una lucha.'],
      ['Ley, resistencia y presión', 'Pregunta quién actúa: el gobierno, la gente de adentro o los países de afuera.', 'sc-puerta', 'Lleva cada hecho a su puerta.',
        { puertas: [{ t: 'Segregación por ley', sub: 'lo impone el gobierno' }, { t: 'Resistencia de adentro', sub: 'la gente se organiza' }, { t: 'Presión de afuera', sub: 'otros países actúan' }],
          casos: [
            { nombre: 'El letrero', t: 'Los bancos del parque dicen «solo blancos».', p: 0, persona: { ropa: 'p', pelo: 'canas' } },
            { nombre: 'Soweto', t: 'Estudiantes marchan contra las clases obligatorias en afrikáans.', p: 1, persona: { ropa: 't', pelo: 'corto', piel: 2 } },
            { nombre: 'Los Juegos', t: 'El comité olímpico deja a Sudáfrica fuera de los Juegos.', p: 2, persona: { ropa: 'a', pelo: 'corto' } },
            { nombre: 'El pase', t: 'Las personas negras necesitan un permiso para entrar a ciertas ciudades.', p: 0, persona: { ropa: 'l', pelo: 'largo', piel: 2 } },
            { nombre: 'Las compras', t: 'Gobiernos y empresas de otros países dejan de comerciar con Sudáfrica.', p: 2, persona: { ropa: 'c', pelo: 'largo' } }] },
        'Letreros y pases eran la ley; la marcha de Soweto, resistencia interna; la exclusión olímpica y las sanciones, presión internacional.',
        ['Una ley la impone quien gobierna; una marcha la hace la gente.', 'Si actúan comités o gobiernos extranjeros, la presión viene de afuera.'], 'Ley, resistencia y presión.'],
      ['La salida', 'Cada eslabón debe venir después del anterior y por culpa de él.', 'sc-causa', 'Cómo terminó el apartheid. Arma la cadena. Sobran dos.',
        { modo: 'cadena', fija: [0], cadena: ['Crecen la resistencia adentro y las sanciones afuera', 'El gobierno libera a Mandela (1990)', 'Se negocian reglas nuevas entre el gobierno y el movimiento de Mandela', 'En 1994 todos votan y Mandela es elegido presidente'],
          trampas: ['Las sanciones se levantan antes de que liberen a Mandela', 'Después de las elecciones el apartheid se endurece'] },
        'La presión de adentro y de afuera obligó a liberar a Mandela, se negoció la transición y en 1994 votó por primera vez toda la población.',
        ['Empieza por la presión y termina en las urnas.', 'Descarta lo que pone las cosas en un orden imposible.'], 'Presión, liberación, negociación y voto.'],
      ['Sudáfrica en el mapa colonial', 'Lee la leyenda antes de tocar.', 'sc-tematico', 'En el mapa de las potencias coloniales hacia 1950, toca las antiguas colonias de Portugal.',
        { base: 'mundo', caja: 'africa', titulo: 'Quién gobernaba cada país africano hacia 1950', fuente: 'Simplificado: cada país con su potencia principal', escala: 'cat', leyenda: leyMetro, datos: METRO,
          cumple: ['AGO', 'MOZ', 'GNB'] },
        'Portugal tenía Angola y Mozambique, a los dos lados del sur del continente, y Guinea-Bisáu en el oeste: fue el último imperio en soltarlas, en 1974 y 1975.',
        ['Busca en la leyenda el color de Portugal.', 'Hay dos grandes en el sur, uno sobre el Atlántico y otro sobre el Índico, y uno pequeño en la costa occidental.'], 'Las colonias portuguesas.'],
    ],
    'El apartheid fue ley desde 1948; se resistió adentro (Soweto) y se presionó afuera (sanciones); terminó con la liberación de Mandela, una negociación y el voto de 1994. Portugal tenía Angola, Mozambique y Guinea-Bisáu.', 'Una ley injusta cae por presión de adentro y de afuera.');
}
