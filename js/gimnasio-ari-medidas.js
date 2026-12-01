// Gimnasio de Aritmética (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite del mundo «Magnitudes y
// Medidas», y uno de cada nivel más para «Teoría de Conjuntos», que solo tenía dos. Con escenas y datos propios.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const UNIDADES = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];

  // ----------------------------------------------------------------------------------------------- Magnitudes y Medidas
  reto('medidas-1', ['ari-medidas-1', 'ari-medidas-2'], 2, 'La pecera del salón', 'Un litro, un decímetro cúbico y un kilo',
    'Una pecera tiene el fondo de 5 dm por 3 dm y debe quedar con 60 L. El agua se lleva en baldes, y un litro de agua tiene 1 kg de masa.', [
    ['La altura del agua', 'Cada decímetro de altura es una capa. Mira cuántos litros trae una sola.', 'md-tanque-litros',
      'El fondo mide **5 dm por 3 dm**. Sube el agua hasta que haya **60 L**.', { a: 5, b: 3, litros: 60, max: 8 }, '$5 \\cdot 3 = 15$ L por capa y $60 \\div 15 = 4$ dm.',
      ['Calcula los litros de una capa de un decímetro.', 'Reparte los litros pedidos en capas iguales.'], '60 ÷ 15 litros por capa = 4'],
    ['Los baldes', 'Primero piensa la masa de toda el agua y escríbela en gramos, como los baldes.', 'md-balanza-bolsas',
      'Los 60 L de agua tienen **60 kg** de masa. Pon baldes de agua de **5 kg** hasta equilibrar.', { total: 60000, bolsa: 5000, max: 15, et: '60 kg', cada: '5 kg', que: 'toda el agua', uno: 'balde' }, '$60 \\div 5 = 12$ baldes.',
      ['La masa total y la de un balde ya están en kilos.', 'Mira cuántas veces cabe la masa de un balde en el total.'], '60 kg ÷ 5 kg por balde = 12']],
    'El agua sube 4 dm y hacen falta 12 baldes.', 'En decímetros el volumen da litros, y cada litro de agua pesa un kilo.');

  reto('medidas-2', ['ari-medidas-1', 'ari-medidas-3'], 2, 'La caminata al mirador', 'Convierte, reparte y suma',
    'Un grupo camina 8 000 metros hasta un mirador. Anda dos horas a ritmo parejo y además descansa 25 minutos.', [
    ['En kilómetros', 'Del metro al kilómetro se suben tres escalones de la tabla.', 'md-tabla-punto',
      'En la tabla están los **8 000 m** del camino. Corre el punto para leerlos en **kilómetros**.', { n: '8000', de: 'm', a: 'km', us: UNIDADES }, '$8\\,000 \\div 1\\,000 = 8$ km.',
      ['El punto va justo después de la columna del kilómetro.', 'Mil metros forman un kilómetro.'], '8 000 m ÷ 1 000 = 8'],
    ['El ritmo', 'La distancia se reparte por igual entre las horas caminadas.', 'md-rapidez-hora',
      'Caminan **8 km** en **2 horas**. ¿Cuántos kilómetros hacen en cada hora?', { d: 8, t: 2, max: 12 }, '$8 \\div 2 = 4$ km/h.',
      ['Divide la distancia entre el tiempo.', 'Las dos horas avanzan exactamente lo mismo.'], 'distancia ÷ tiempo = 4'],
    ['La llegada', 'Al tiempo de caminar súmale el descanso antes de mirar la hora.', 'md-linea-llegada',
      'Salen a las **8:50**, caminan 2 h y descansan 25 min. Pon la bandera en la hora de llegada.', { sale: 530, dura: [2, 25], desde: 480, hasta: 780 }, '$8{:}50 + 2$ h son las $10{:}50$; con 25 minutos más, las $11{:}15$.',
      ['Suma primero las horas completas.', 'Después avanza hasta la hora en punto y pon el resto de los minutos.'], '10:50 y 25 minutos más → las once y cuarto']],
    'Son 8 km, a 4 km por hora, y llegan a las 11:15.', 'Primero una sola unidad; luego se reparte y se suma el tiempo de 60 en 60.');

  reto('medidas-3', ['ari-medidas-2', 'ari-medidas-1'], 3, 'La huerta de la vereda', 'Del terreno al agua',
    'Una huerta ocupa una hectárea y tiene 40 m de ancho. En cada riego, cada metro cuadrado recibe 2 litros de agua.', [
    ['El largo', 'Escribe la hectárea en metros cuadrados y repártela entre el ancho.', 'md-hectarea',
      'La huerta tiene **40 m** de ancho. Estira su largo hasta completar **una hectárea**.', { ancho: 40, max: 300, paso: 10 }, '$10\\,000 \\div 40 = 250$ m.',
      ['Una hectárea es el área de un cuadrado de cien metros de lado.', 'Largo por ancho debe dar toda el área.'], '10 000 ÷ 40 = 250'],
    ['El agua', 'Multiplica el área por los litros de cada metro y después sube de litros a metros cúbicos.', 'convierte-unidades',
      'Cada metro cuadrado recibe **2 L**. Completa el agua de la huerta.', { et: ['Litros en un riego', 'Eso mismo en m³', 'Tres riegos, en m³'], metas: ['20 000 L', '20 m³', '60 m³'], fichas: ['20 000 L', '20 m³', '60 m³', '2 000 L', '200 m³', '6 m³'],
        mira: ['Son diez mil metros cuadrados y cada uno recibe dos litros.', 'Mil litros hacen un metro cúbico.', 'Es el agua de un riego, tres veces.'], trampas: {}, ok: 'Área por litros, y de mil en mil hasta metros cúbicos.' },
      '$10\\,000 \\cdot 2 = 20\\,000$ L, que son $20$ m³; tres riegos son $60$ m³.',
      ['La huerta entera tiene diez mil metros cuadrados.', 'Para pasar de litros a metros cúbicos divide entre mil.'], '20 m³ por riego, por tres = 60']],
    'La huerta mide 250 m de largo y tres riegos gastan 60 m³.', 'El área dice cuántas veces se repite el gasto; mil litros son un metro cúbico.');

  reto('medidas-4', ['ari-medidas-3', 'ari-medidas-1'], 3, 'El domicilio en moto', 'Una sola unidad para todo',
    'Una moto de reparto va a 54 km/h en un tramo recto y mantiene ese ritmo. Hay que saber distancias y tiempos cortos.', [
    ['En metros por segundo', 'Cambia por separado los kilómetros a metros y la hora a segundos.', 'md-puente-vel',
      'Pasa los **54 km/h** de la moto a metros por segundo.', { v: 54, metas: ['54 000', '3 600', '15'], fichas: ['54 000', '3 600', '15', '5 400', '60', '194'],
        mira: ['Cada kilómetro tiene mil metros.', 'Una hora son 60 minutos de 60 segundos.', 'Reparte los metros entre los segundos.'], trampas: { '2:194': 'Se multiplicó por 3.6: para llegar a m/s se divide.' }, ok: 'Ya sabes cuántos metros avanza en cada segundo.' },
      '$54\\,000 \\div 3\\,600 = 15$ m/s.', ['Halla los metros y los segundos de una hora de viaje.', 'Divide los metros entre los segundos.'], '54 000 ÷ 3 600 = 15'],
    ['Distancias y tiempos', 'Usa los metros por segundo: para la distancia se multiplica y para el tiempo se divide.', 'md-lanza-carro',
      'La moto va a **15 m/s**. Responde cada tiro. Puedes fallar **una** vez.', { tiros: [
        { q: 'En **20 segundos**, ¿cuántos **metros** avanza?', r: 300, paso: 10, max: 400, u: 'm', c: '15 \\cdot 20 = 300 \\text{ m}' },
        { q: '¿En cuántos **segundos** recorre **600 m**?', r: 40, paso: 1, max: 60, u: 's', c: '600 \\div 15 = 40 \\text{ s}' },
        { q: '¿En cuántos **minutos** recorre **2.7 km**?', r: 3, paso: 1, max: 10, u: 'min', c: '2\\,700 \\div 15 = 180 \\text{ s} = 3 \\text{ min}', e: { 5: 'Pasa los kilómetros a metros, divide y cambia los segundos a minutos.' } }] },
      '$15 \\cdot 20 = 300$ m, $600 \\div 15 = 40$ s y $2\\,700 \\div 15 = 180$ s, que son 3 minutos.',
      ['Distancia: lo de un segundo repetido. Tiempo: la distancia repartida.', 'En el último tiro cambia primero los kilómetros a metros.'], '180 segundos ÷ 60 = 3']],
    '15 m/s: 300 m en 20 s, 600 m en 40 s y 2.7 km en 3 min.', 'Con todo en metros y segundos, la cuenta es una sola multiplicación o división.');

  // ------------------------------------------------------------------------------------------------- Teoría de Conjuntos
  reto('conjuntos-3', ['alg-0a', 'alg-0c'], 2, 'Las balotas de la rifa', 'Dos preguntas por elemento',
    'En una rifa del barrio se separan balotas en dos grupos: las de número par y las de número mayor que 6.', [
    ['Cada balota en su sitio', 'A cada número hazle las dos preguntas antes de moverlo.', 'ubica-cada',
      'Un círculo reúne los **pares** y el otro los **mayores que 6**. Arrastra cada balota a su zona.',
      { a: 'pares', b: 'mayores que 6', els: [{ t: '3', z: 3 }, { t: '4', z: 0 }, { t: '9', z: 2 }, { t: '12', z: 1 }], pr: 'pregunta si es par y si pasa de seis.' },
      'El 3 queda afuera, el 4 es solo par, el 9 solo pasa de 6 y el 12 cumple las dos cosas.', ['Un número que cumple las dos va donde los círculos se cruzan.', 'El que no cumple ninguna también tiene lugar: fuera de los círculos.'], 'cada balota en una sola zona'],
    ['La diferencia', 'La diferencia empieza en el primer grupo y le quita lo que también esté en el segundo.', 'pinta-operacion',
      'A son los pares y B los mayores que 6. Pinta en el dibujo la zona de **A − B**: la que usarías para premiar.',
      { zonas: ['a'], mira: { o: 'Afuera no hay ningún elemento de A: la diferencia parte de A.', a: 'Falta la parte de A que no toca a B.', i: 'El cruce también está en B, y eso se quita.', b: 'Esa zona es de B sin A: la diferencia parte de A.' },
        ok: 'Solo la parte de A que no toca a B.', texto: 'la zona de A que queda fuera de B' },
      'A − B es lo de A que no está en B. De las balotas movidas, solo la 4 es par sin pasar de 6.', ['Parte del círculo A y descarta lo que comparte.', 'Una balota que cumple las dos cosas no entra en la diferencia.'], 'lo de A sin lo de B: queda la balota 4']],
    'En A − B queda solo la balota 4.', 'Para la diferencia se parte de un conjunto y se quita lo que comparte con el otro.');

  reto('conjuntos-4', ['alg-0b', 'alg-0c'], 3, 'Los tres talleres', 'Del centro hacia afuera',
    'En una casa de la cultura, 20 personas van a danza, 18 a coro y 15 a teatro. Van a danza y coro 8; a danza y teatro 7; a coro y teatro 5; a los tres, 3.', [
    ['Las zonas', 'Parte de quienes van a los tres. A cada pareja quítale ese centro y deja los totales para el final.', 'tres-circulos',
      'Danza **20**, Coro **18**, Teatro **15**; en parejas **8**, **7** y **5**; los tres, **3**. Llena cada zona.',
      { e: ['Danza', 'Coro', 'Teatro'], c: '3', metas: ['5', '4', '2', '8', '8', '6'], fichas: ['5', '4', '2', '8', '8', '6', '7', '20', '11'],
        mira: ['Los que van a danza y coro incluyen a los del centro.', 'Los que van a danza y teatro incluyen a los del centro.', 'Los que van a coro y teatro incluyen a los del centro.', 'A danza quítale las otras tres zonas de su círculo.', 'A coro quítale las otras tres zonas de su círculo.', 'A teatro quítale las otras tres zonas de su círculo.'],
        ok: 'Cada persona quedó contada una sola vez.' },
      'Parejas sin el centro: 5, 4 y 2. Solo danza $20 - 5 - 4 - 3 = 8$, solo coro 8 y solo teatro 6.', ['A cada pareja réstale los tres del centro.', 'Cada círculo suma su total: resta las tres zonas ya llenas.'], 'del centro a las puntas: cada zona una vez'],
    ['Las cuentas', 'Cada pregunta junta algunas zonas: decide cuáles antes de sumar.', 'sube-union',
      'Usa tus zonas: parejas **5, 4, 2**; solos **8, 8, 6**; centro **3**. Responde cada tiro.', { tiros: [
        { q: '¿Cuántos van a exactamente dos talleres?', r: 11, c: '5 + 4 + 2', e: { 20: 'Esas son las parejas con el centro incluido en cada una.' } },
        { q: '¿Cuántos van a exactamente un taller?', r: 22, c: '8 + 8 + 6' },
        { q: '¿Cuántas personas van al menos a un taller?', r: 36, c: '22 + 11 + 3', e: { 33: 'Quitaste las tres parejas completas: el centro quedó sin contar.' } }] },
      '$5 + 4 + 2 = 11$, $8 + 8 + 6 = 22$ y $22 + 11 + 3 = 36$.', ['Exactamente dos son las zonas de dos círculos, sin la del centro.', 'Al menos uno es todo lo que está dentro de algún círculo.'], 'solos, parejas y centro juntos = 36']],
    '11 van a dos talleres, 22 a uno solo y 36 a alguno.', 'Cuando se llenan las zonas desde el centro, cualquier pregunta es una suma de zonas.');
}
