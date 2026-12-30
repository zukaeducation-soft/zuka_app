// Aritmética · mundo «Magnitudes y Medidas» (spec 2026-12-01-aritmetica-mundos): longitud, masa y capacidad; área y volumen;
// tiempo y velocidad. Sistema Internacional, contextos y números propios. Juegos en js/games/ari-escena-medidas.js.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  // -------------------------------------------------------------------------------------------------- longitud, masa y capacidad
  const l1 = leccion('ari-medidas-1', 'Longitud, masa y capacidad', guion(
    ['Medir es comparar', 'Medir es contar cuántas veces cabe una unidad en lo que se mide.'],
    ['Tres magnitudes', 'La longitud se mide en metros, la masa en gramos y la capacidad en litros.'],
    ['Los prefijos', 'Kilo es mil veces la unidad; centi, la centésima parte; mili, la milésima.'],
    ['La escalera', 'Bajar a una unidad pequeña multiplica; subir a una grande divide.'],
    ['Antes de sumar', 'Dos medidas se suman o se comparan cuando están en la misma unidad.']), [
    x('regla-mide', 'La crayola no empieza en el cero. Deja la perilla en su **largo** en centímetros.', { a: 20, b: 83, max: 100, et: 'una crayola' },
      'Empieza en la marca 2 y termina en 8.3: $8.3 - 2 = 6.3$ cm.', 'Mira la marca donde empieza y la marca donde termina: el largo es lo que hay entre las dos.'),
    x('md-que-unidad', 'Cada medida perdió su unidad. Arrastra a cada renglón la que tiene sentido.', {
      cosas: [['puerta', 'Alto de una puerta: 2'], ['huevo', 'Masa de un huevo: 60'], ['frasco', 'Frasco de jarabe: 120'], ['via', 'De un pueblo a otro: 18']],
      fichas: ['m', 'g', 'mL', 'km', 'kg', 'cm', 'L'], metas: ['m', 'g', 'mL', 'km'],
      mira: ['Una puerta es un poco más alta que una persona.', 'Un huevo pesa muy poco: se cuenta en una unidad pequeña de masa.', 'Un frasco pequeño guarda poco líquido: más que una cuchara, mucho menos que un litro.', 'Entre dos pueblos hay una distancia muy larga.'],
      trampas: { '0:cm': 'Una puerta de 2 centímetros sería más baja que un dedo.', '1:kg': 'Sesenta kilos es la masa de una persona, no de un huevo.', '2:L': 'Ciento veinte litros no caben en un frasco de jarabe.' },
      ok: 'Cada medida quedó con una unidad de su tamaño.' },
      'Puerta: 2 m. Huevo: 60 g. Frasco de jarabe: 120 mL. De un pueblo a otro: 18 km.', 'Primero decide qué se mide (largo, masa o líquido) y después qué tan grande es la unidad.'),
    x('convierte-unidades', 'Arrastra a cada igualdad la medida que vale **lo mismo**.', {
      et: ['3 km =', '45 cm =', '250 mg =', '4 hL ='], metas: ['3 000 m', '0.45 m', '0.25 g', '400 L'], fichas: ['3 000 m', '0.45 m', '0.25 g', '400 L', '300 m', '4.5 m', '2.5 g', '40 L'],
      mira: ['Kilo quiere decir mil: cada kilómetro trae mil metros.', 'Centi es la centésima parte: hacen falta 100 cm para un metro.', 'Mili es la milésima parte: hacen falta 1 000 mg para un gramo.', 'Hecto quiere decir cien: cada hectolitro trae cien litros.'],
      trampas: { '1:4.5 m': 'Entre centímetro y metro hay dos escalones: se divide entre 100.', '2:2.5 g': 'Entre miligramo y gramo hay tres escalones: se divide entre 1 000.' },
      ok: 'El prefijo dice por cuánto se multiplica o se divide.' },
      '$3 \\cdot 1\\,000 = 3\\,000$ m; $45 \\div 100 = 0.45$ m; $250 \\div 1\\,000 = 0.25$ g; $4 \\cdot 100 = 400$ L.', 'Lee el prefijo: te dice cuántas veces la unidad base (o qué parte de ella) es esa medida.'),
    x('md-tabla-punto', 'En la tabla está escrito **2.75 km**. Corre el punto para leer esa medida en **metros**.', { n: '2.75', de: 'km', a: 'm', us: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
      'De km a m se bajan tres escalones: $2.75 \\cdot 1\\,000 = 2\\,750$ m.', 'El punto siempre queda justo después de la columna de la unidad en la que quieres leer.'),
    x('md-balanza-bolsas', 'Un bulto de arroz de **2 kg** está en un plato. Pon bolsas de **250 g** hasta equilibrarlo.', { total: 2000, bolsa: 250, max: 12, et: '2 kg', cada: '250 g', que: 'arroz' },
      '$2$ kg son $2\\,000$ g y $2\\,000 \\div 250 = 8$ bolsas.', 'Las dos masas tienen que estar en la misma unidad antes de ver cuántas veces cabe la bolsa.'),
    x('md-jarra-mezcla', 'Un jugo lleva **1.2 L** de agua y **350 mL** de pulpa. Deja la jarra en la cantidad que resulta.', { partes: [['agua', '1.2 L', 1200], ['pulpa', '350 mL', 350]], max: 2000, paso: 50 },
      '$1.2$ L son $1\\,200$ mL y $1\\,200 + 350 = 1\\,550$ mL.', 'La jarra está marcada en mililitros: escribe en esa unidad lo que venga en litros.'),
    x('md-pasa-de', 'Toca todas las medidas que son **más largas que un metro**.', { marca: '1 m', casos: [
      { t: '1 050 mm', si: true }, { t: '98 cm', si: false, no: '98 cm no completan los 100 cm de un metro.' }, { t: '0.002 km', si: true },
      { t: '100 cm', si: false, no: '100 cm miden exactamente un metro: no son más largos.' }, { t: '12 dm', si: true }, { t: '900 mm', si: false, no: '900 mm no completan los 1 000 mm de un metro.' }],
      falta: 'Falta al menos una: pasa cada medida a metros y compárala con 1.', ok: 'En la misma unidad, comparar es mirar cuál número es mayor.' },
      '$1\\,050$ mm $= 1.05$ m; $0.002$ km $= 2$ m; $12$ dm $= 1.2$ m. Las tres pasan de un metro.', 'Un número grande no gana si su unidad es pequeña: convierte todo a metros antes de decidir.'),
    x('md-lanza-cinta', 'Convierte cada medida y estira la cinta hasta el número. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un salón mide **3.5 m** de ancho. ¿Cuántos **centímetros**?', r: 350, paso: 10, max: 900, u: 'cm', c: '3.5 \\cdot 100 = 350 \\text{ cm}' },
      { q: 'Un frasco guarda **0.75 L**. ¿Cuántos **mililitros**?', r: 750, paso: 10, max: 900, u: 'mL', c: '0.75 \\cdot 1\\,000 = 750 \\text{ mL}' },
      { q: 'Una bolsa de café tiene **0.4 kg**. ¿Cuántos **gramos**?', r: 400, paso: 10, max: 900, u: 'g', c: '0.4 \\cdot 1\\,000 = 400 \\text{ g}', e: { 40: 'Un kilogramo son 1 000 gramos, no 100.' } }] },
      '$3.5 \\cdot 100 = 350$ cm, $0.75 \\cdot 1\\,000 = 750$ mL y $0.4 \\cdot 1\\,000 = 400$ g.', 'Pasas a una unidad más pequeña: cabrá más veces. Cuenta los escalones y multiplica por 10 en cada uno.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------- área y volumen
  const l2 = leccion('ari-medidas-2', 'Área y volumen', guion(
    ['Cubrir y rodear', 'El área cuenta cuadrados que cubren; el borde mide la orilla.'],
    ['El salto de 100', 'Un cuadrado de 1 m tiene 10 filas de 10 cuadros de 1 dm: son 100.'],
    ['La hectárea', 'Es el área de un cuadrado de 100 m de lado: 10 000 metros cuadrados.'],
    ['El salto de 1 000', 'Un cubo de 1 m de arista tiene 10 capas de 100 cubos de 1 dm.'],
    ['El litro', 'Un litro es lo que cabe en un cubo de 1 dm de arista.']), [
    x('md-lote', 'Arma un corral rectangular de **24 m²**, con **20 m** de borde y más largo que ancho.', { area: 24, borde: 20 },
      '$6 \\cdot 4 = 24$ m² y el borde es $6 + 4 + 6 + 4 = 20$ m.', 'Busca dos números que multiplicados den los metros cuadrados y mira cuánto mide su orilla.'),
    x('md-pinta-dm', 'El piso del dibujo mide 1 m². Pinta **0.45 m²** en baldosas de 1 dm².', { m2: '0.45', k: 45 },
      '$1$ m² $= 100$ dm², así que $0.45 \\cdot 100 = 45$ dm².', 'Cuenta cuántas baldosas pequeñas forman el piso entero y toma de ellas la parte pedida.'),
    x('md-hectarea', 'Un lote tiene **80 m** de ancho. Estira su largo hasta que mida **una hectárea**.', { ancho: 80, max: 200, paso: 5 },
      'Una hectárea son $10\\,000$ m² y $10\\,000 \\div 80 = 125$ m.', 'Recuerda cuántos metros cuadrados tiene una hectárea y mira cuántos metros de largo faltan con ese ancho.'),
    x('md-escalera-saltos', 'Arrastra a cada flecha por cuánto se multiplica al **bajar** un escalón.', {
      filas: [['m²', 'dm²', 'cm²'], ['m³', 'dm³', 'cm³']], fichas: ['× 100', '× 100', '× 1 000', '× 1 000', '× 10', '× 10'], metas: ['× 100', '× 100', '× 1 000', '× 1 000'],
      mira: ['En área el cambio se ve en un cuadrado: 10 de largo por 10 de ancho.', 'En área el cambio se ve en un cuadrado: 10 de largo por 10 de ancho.', 'En volumen es un cubo: 10 de largo, 10 de ancho y 10 de alto.', 'En volumen es un cubo: 10 de largo, 10 de ancho y 10 de alto.'],
      trampas: { '0:× 10': 'Por 10 es en longitud. En área se multiplican el largo y el ancho.', '2:× 100': 'Por 100 es en área. Un cubo tiene además altura.' },
      ok: 'Área: por 100 en cada escalón. Volumen: por 1 000.' },
      'Área: $10 \\cdot 10 = 100$. Volumen: $10 \\cdot 10 \\cdot 10 = 1\\,000$.', 'Piensa en cuántas direcciones se parte en diez: una línea, un cuadrado o un cubo.'),
    x('md-envases-litro', 'Las medidas de cada envase están en centímetros. Toca los que guardan **exactamente 1 L**.', { meta: 1000, pide: '1 litro justo',
      casos: [[10, 10, 10], [10, 10, 1], [20, 10, 5], [20, 20, 5], [25, 8, 5], [50, 4, 2]], falta: 'Falta al menos uno: multiplica las tres medidas de cada envase.', ok: 'Formas distintas pueden guardar el mismo litro.' },
      '$10 \\cdot 10 \\cdot 10$, $20 \\cdot 10 \\cdot 5$ y $25 \\cdot 8 \\cdot 5$ dan $1\\,000$ cm³, que es 1 L.', 'Multiplica las tres medidas: un litro son tantos centímetros cúbicos como mililitros tiene.'),
    x('md-litros-cubos', 'Arrastra a cada cubo cuánta agua guarda.', {
      cuerpos: [['1 m³', 14], ['1 dm³', 10], ['1 cm³', 6], ['3 m³', 14]], metas: ['1 000 L', '1 L', '1 mL', '3 000 L'], fichas: ['1 000 L', '1 L', '1 mL', '3 000 L', '100 L', '10 mL', '300 L'],
      mira: ['En un metro cúbico caben 10 · 10 · 10 cubos de 1 dm de arista.', 'Un cubo de 1 dm de arista es la definición del litro.', 'Un litro tiene 1 000 de estos cubitos.', 'Son tres cubos de un metro cúbico.'],
      trampas: { '0:100 L': 'Cien es el salto del área; el volumen salta de mil en mil.', '3:300 L': 'Cada metro cúbico trae mil litros, no cien.' },
      ok: 'dm³ y litro son lo mismo; cm³ y mililitro, también.' },
      '$1$ m³ $= 1\\,000$ L, $1$ dm³ $= 1$ L, $1$ cm³ $= 1$ mL y $3$ m³ $= 3\\,000$ L.', 'Parte del cubo de un decímetro, que guarda un litro, y mira cuántos de esos caben en los otros.'),
    x('md-tanque-litros', 'El fondo del tanque mide 5 dm por 4 dm. Sube el agua hasta que haya **120 L**.', { a: 5, b: 4, litros: 120, max: 10 },
      'Cada decímetro de altura son $5 \\cdot 4 = 20$ L y $120 \\div 20 = 6$ dm.', 'Averigua cuántos litros pone una capa de un decímetro de alto y cuántas capas necesitas.'),
    x('md-lanza-agua', 'Calcula cuánto cabe, pon esa cantidad y toca **Probar**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una caja de **4 dm × 3 dm × 5 dm**. ¿Cuántos **litros**?', r: 60, paso: 1, max: 80, u: 'L', c: '4 \\cdot 3 \\cdot 5 = 60 \\text{ L}', e: { 12: 'Esa es el área del fondo: falta multiplicar por la altura.' } },
      { q: 'Una alberca guarda **0.35 m³**. ¿Cuántos **litros**?', r: 350, paso: 10, max: 500, u: 'L', c: '0.35 \\cdot 1\\,000 = 350 \\text{ L}' },
      { q: 'Un envase de **8 cm × 5 cm × 10 cm**. ¿Cuántos **mililitros**?', r: 400, paso: 10, max: 500, u: 'mL', c: '8 \\cdot 5 \\cdot 10 = 400 \\text{ mL}', e: { 40: 'Falta multiplicar por la tercera medida.' } }] },
      '$4 \\cdot 3 \\cdot 5 = 60$ L, $0.35 \\cdot 1\\,000 = 350$ L y $8 \\cdot 5 \\cdot 10 = 400$ mL.', 'En decímetros el volumen sale en litros; en centímetros sale en mililitros.'),
  ]);

  // ---------------------------------------------------------------------------------------------------------- tiempo y velocidad
  const l3 = leccion('ari-medidas-3', 'Tiempo y velocidad', guion(
    ['De 60 en 60', 'Un minuto tiene 60 segundos y una hora tiene 60 minutos.'],
    ['Horas con decimales', 'Media hora se escribe 0.5 h y son 30 minutos, no 50.'],
    ['Sumar y restar', 'Cada 60 minutos juntos se cambian por una hora; si faltan, se pide una hora.'],
    ['Rapidez', 'Es cuánto se avanza en cada unidad de tiempo: distancia dividida entre tiempo.'],
    ['Dos unidades', 'Para pasar de km/h a m/s se divide entre 3.6; al revés se multiplica.']), [
    x('md-bloques-hora', 'Una película dura **200 minutos**. Ármala con horas completas y minutos que sobran.', { total: 200 },
      '$200 \\div 60 = 3$ y sobran $20$: son 3 h 20 min.', 'Mira cuántos grupos de sesenta caben y deja aparte lo que no alcanza para otro grupo.'),
    x('md-dial-hora', 'La clase de natación dura **0.4 horas**. Pinta en el reloj esos minutos.', { h: '0.4', m: 24 },
      'Una hora son 60 minutos, así que $0.4 \\cdot 60 = 24$ minutos.', 'Una hora completa es la vuelta entera: toma de sus minutos la parte que dice el decimal.'),
    x('md-linea-llegada', 'Un bus sale a las **7:45** y tarda **2 h 35 min**. Pon la bandera en la hora de llegada.', { sale: 465, dura: [2, 35], desde: 420, hasta: 720 },
      '$7{:}45$ más 2 h son las $9{:}45$; con 15 minutos llegas a las $10{:}00$ y los 20 que faltan dan las $10{:}20$.', 'Suma primero las horas. Después avanza los minutos hasta la siguiente hora en punto y pon lo que sobre.'),
    x('md-reloj-antes', 'Un partido terminó a las **6:10** y duró **1 h 45 min**. Pon el reloj a la hora en que empezó.', { fin: [6, 10], dura: [1, 45] },
      'Una hora antes de las $6{:}10$ son las $5{:}10$; 45 minutos antes son las $4{:}25$.', 'Retrocede primero la hora y después los minutos; si no alcanzan, pasa por la hora en punto anterior.'),
    x('md-rapidez-hora', 'Un ciclista hace **54 km** en **3 horas**, siempre al mismo ritmo. ¿Cuántos km avanza en cada hora?', { d: 54, t: 3, max: 30 },
      'Se reparte el camino entre las horas: $54 \\div 3 = 18$, o sea 18 km/h.','Si cada hora avanza lo mismo, el camino entero se reparte en partes iguales, una por hora.'),
    x('md-puente-vel', 'Pasa **72 km/h** a metros por segundo, paso a paso.', { v: 72, metas: ['72 000', '3 600', '20'], fichas: ['72 000', '3 600', '20', '7 200', '60', '259'],
      mira: ['Un kilómetro tiene 1 000 metros.', 'Una hora tiene 60 minutos y cada minuto, 60 segundos.', 'Reparte los metros entre los segundos.'],
      trampas: { '1:60': 'Esos son los minutos de una hora: falta pasarlos a segundos.', '2:259': 'Se multiplicó por 3.6: para llegar a m/s hay que dividir.', '0:7 200': 'Cada kilómetro trae mil metros, no cien.' },
      ok: '72 km/h y 20 m/s son la misma rapidez.' },
      'Son 72 000 metros en 3 600 segundos: $72\\,000 \\div 3\\,600 = 20$ m/s.', 'Convierte por separado la distancia a metros y el tiempo a segundos, y luego divide.'),
    x('md-mas-rapido', 'Toca todos los recorridos que van a **más de 50 km/h**.', { limite: 50, casos: [
      { t: '120 km en 2 h', v: 60 }, { t: '20 km en 30 min', v: 40, no: 'En media hora hace 20 km; en una hora entera haría 40.' }, { t: '15 m/s', v: 54 },
      { t: '200 km en 5 h', v: 40, no: '200 repartidos en 5 horas dan 40 km por hora.' }, { t: '1 km en 1 min', v: 60 }, { t: '12 m/s', v: 43.2, no: '12 m/s por 3.6 son 43.2 km/h.' }],
      falta: 'Falta al menos uno: calcula cuántos km haría cada uno en una hora.', ok: 'Para comparar rapideces hay que ponerlas en la misma unidad.' },
      'En km/h son 60, 40, 54, 40, 60 y 43.2: pasan de 50 los de 60, 54 y 60.', 'Pregúntate cuántos kilómetros haría cada uno en una hora completa.'),
    x('md-lanza-carro', 'Calcula cada respuesta y toca **Probar** para que salga el carro. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un tren hace **150 km** en **2 horas**. ¿A cuántos **km/h** va?', r: 75, paso: 5, max: 120, u: 'km/h', c: '150 \\div 2 = 75 \\text{ km/h}' },
      { q: 'Un carro va a **90 km/h**. ¿Cuántos **m/s** son?', r: 25, paso: 1, max: 40, u: 'm/s', c: '90 \\div 3.6 = 25 \\text{ m/s}' },
      { q: 'Una atleta corre **100 m** en **20 s**. ¿A cuántos **m/s** va?', r: 5, paso: 1, max: 12, u: 'm/s', c: '100 \\div 20 = 5 \\text{ m/s}' }] },
      '$150 \\div 2 = 75$ km/h, $90 \\div 3.6 = 25$ m/s y $100 \\div 20 = 5$ m/s.', 'La rapidez es distancia entre tiempo; entre las dos unidades del carro se usa el número 3.6.'),
  ]);

  // Evaluación: dos preguntas por lección, con juegos que ya se conocen y datos nuevos.
  return mundo('ari-medidas', [l1, l2, l3], [
    ['ari-medidas-1', 'Convierte a la misma unidad antes de repartir.', x('md-balanza-bolsas', 'Equilibra una caja de **1.5 kg** de panela con paquetes de **300 g**.', { total: 1500, bolsa: 300, max: 10, et: '1.5 kg', cada: '300 g', que: 'panela', uno: 'paquete' },
      '$1\\,500 \\div 300 = 5$ paquetes.', 'Escribe la masa de la caja en gramos antes de repartir.')],
    ['ari-medidas-1', 'Cada escalón de la tabla multiplica o divide por 10.', x('md-tabla-punto', 'En la tabla está escrito **4 200 mm**. Corre el punto para leerlo en **metros**.', { n: '4200', de: 'mm', a: 'm', us: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
      '$4\\,200 \\div 1\\,000 = 4.2$ m.', 'El punto queda después de la columna de la unidad pedida.')],
    ['ari-medidas-2', 'Un metro cuadrado son 100 decímetros cuadrados.', x('md-pinta-dm', 'Pinta **0.8 m²** del piso de 1 m² en baldosas de 1 dm².', { m2: '0.8', k: 80 },
      '$0.8 \\cdot 100 = 80$ dm².', 'Un metro cuadrado entero tiene cien baldosas.')],
    ['ari-medidas-2', 'Un decímetro cúbico es un litro.', x('md-tanque-litros', 'El fondo mide 6 dm por 5 dm. Sube el agua hasta tener **210 L**.', { a: 6, b: 5, litros: 210, max: 10 },
      'Cada decímetro son $30$ L y $210 \\div 30 = 7$ dm.', 'Cuenta cuántos litros pone cada capa de un decímetro.')],
    ['ari-medidas-3', 'Cada 60 minutos forman una hora.', x('md-linea-llegada', 'Un vuelo sale a las **13:50** y dura **1 h 25 min**. Pon la bandera en la llegada.', { sale: 830, dura: [1, 25], desde: 780, hasta: 1080 },
      '$13{:}50 + 1$ h son las $14{:}50$; con 25 minutos más, las $15{:}15$.', 'Suma las horas y luego los minutos, cambiando 60 por una hora.')],
    ['ari-medidas-3', 'Distancia a metros, tiempo a segundos y se divide.', x('md-puente-vel', 'Pasa **36 km/h** a metros por segundo.', { v: 36, metas: ['36 000', '3 600', '10'], fichas: ['36 000', '3 600', '10', '7 200', '60', '129.6'],
      mira: ['Cada kilómetro son mil metros.', 'Una hora son 60 · 60 segundos.', 'Divide los metros entre los segundos.'], trampas: { '2:129.6': 'Para pasar a m/s se divide entre 3.6.' }, ok: '36 km/h son 10 m/s.' },
      '$36\\,000 \\div 3\\,600 = 10$ m/s.', 'Cambia las dos unidades por separado y divide.')],
  ]);
})());

// Calentamiento del gimnasio: dos ejercicios amables por lección (spec 2026-12-28-gimnasio-aritmetica).
ARI.calienta('ari-medidas-1', [
  ARI.x('md-tabla-punto', 'Una cinta mide **3.4 m**. Corre el punto hasta leer esa medida en **centímetros**.', { n: '3.4', de: 'm', a: 'cm', us: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
    'De metros a centímetros se bajan dos escalones, y cada uno multiplica por 10: $3.4 \\cdot 100 = 340$ cm.', 'Cuenta cuántas columnas hay de m a cm: el punto se corre una por cada escalón.'),
  ARI.x('md-balanza-bolsas', 'En un plato hay **1 kg** de arroz. Equilíbralo con bolsas de **200 g**.', { total: 1000, bolsa: 200, max: 10, et: '1 kg', cada: '200 g', que: 'arroz' },
    'Un kilogramo son $1\\,000$ g y $1\\,000 \\div 200 = 5$ bolsas.', 'Escribe el kilogramo en gramos antes de contar bolsas.'),
]);
ARI.calienta('ari-medidas-2', [
  ARI.x('md-pinta-dm', 'Este piso mide **1 m²** y tiene 100 baldosas de 1 dm². Pinta **0.6 m²**.', { m2: '0.6', k: 60 },
    'En un metro cuadrado caben 100 decímetros cuadrados: $0.6 \\cdot 100 = 60$ baldosas.', 'Seis décimas del piso: piensa en cuántas filas de diez baldosas son.'),
  ARI.x('md-tanque-litros', 'Un balde rectangular tiene la base de **3 dm por 2 dm**. Échale **24 litros**.', { a: 3, b: 2, litros: 24, max: 6 },
    'Un litro es un decímetro cúbico. Cada capa lleva $3 \\cdot 2 = 6$ L y $24 \\div 6 = 4$ dm de altura.', 'Mira cuántos litros caben en una capa de un decímetro de alto.'),
]);
ARI.calienta('ari-medidas-3', [
  ARI.x('md-bloques-hora', 'Un viaje en bus dura **130 minutos**. Ármalo con horas completas y minutos sueltos.', { total: 130 },
    '$130 = 2 \\cdot 60 + 10$: dos horas y 10 minutos.', 'Llena bloques de 60 minutos hasta que no quepa otro.'),
  ARI.x('md-rapidez-hora', 'Alguien trota **20 km en 2 horas**, siempre al mismo ritmo. ¿Cuántos kilómetros avanza en cada hora?', { d: 20, t: 2, max: 25 },
    'El camino se reparte por igual entre las horas: $20 \\div 2 = 10$ km en cada hora.', 'Reparte todo el camino en tramos iguales, uno por cada hora.'),
]);
