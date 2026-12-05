// Preicfes · Ciencias Naturales · mundo 6 «Energía y Calor» (spec 2026-11-25-preicfes-estructura). Experimentos y datos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const PISTA = {
    id: 'icf-pista', title: 'La pista de canicas',
    ficha: { autor: 'Curso de física de grado once', fuente: 'Bitácora de laboratorio', fecha: 'Febrero de 2026' },
    paras: [
      'La energía no se ve: se nota en lo que puede hacer. Un cuerpo que se mueve tiene energía cinética: depende de su masa y del cuadrado de su velocidad. Uno que está en alto tiene energía potencial gravitatoria: depende de su masa, de la gravedad y de la altura. A la suma de las dos se le llama energía mecánica.',
      'El curso soltó una canica de 100 gramos desde una rampa de 80 centímetros de alto. Arriba, quieta, toda su energía era potencial: 0.8 julios, tomando la gravedad como 10. Al bajar, la altura disminuye y la velocidad crece: la potencial se convierte en cinética.',
      'Si nada frenara a la canica, la suma sería siempre 0.8 julios. A mitad de la altura habría 0.4 de potencial y 0.4 de cinética; abajo, 0.8 de cinética, y, sin contar el giro, la velocidad sería de 4 metros por segundo. En la otra rampa subiría de nuevo hasta 80 centímetros.',
      'Midieron. Abajo la velocidad fue de 3.7 metros por segundo y la canica subió solo 60 centímetros en la otra rampa. Faltaba energía. No había desaparecido: el roce había calentado un poquito la pista y la canica, y parte se había ido en sonido. La energía total se conserva; la mecánica, solo si no hay roce.',
      'Repitieron con una canica de 200 gramos, desde la misma altura. Tenía el doble de energía, pero llegó abajo con la misma velocidad. Al chocar con un taco de madera, sin embargo, lo empujó el doble de distancia. La masa no cambia la rapidez de la caída; cambia lo que la energía puede hacer.',
      'Por último soltaron la canica desde el doble de altura. Abajo no llegó con el doble de velocidad, sino con cerca de 1.4 veces. Como la energía cinética va con el cuadrado de la velocidad, duplicarla exige menos que duplicar la rapidez. Por eso un carro que va al doble de velocidad necesita unas cuatro veces la distancia para frenar.',
    ],
  };
  const l1 = leccion('icf-cn-energia-1', 'Energía mecánica', guion(
    ['Cinética y potencial', 'Movimiento y altura. Su suma es la energía mecánica.'],
    ['Se transforma', 'Al bajar, la potencial se vuelve cinética; al subir, al revés.'],
    ['Se conserva', 'Sin roce, la suma no cambia; con roce, una parte pasa a calor y sonido.'],
    ['El cuadrado', 'El doble de velocidad es cuatro veces la energía cinética.']), [
    x('energia-pendulo', 'Una lenteja de **0.2 kg** cuelga de una cuerda y se suelta quieta desde **60 cm** de altura. En cada ida, el aire vuelve calor **0.3 J**. Pon un banderín donde llega en la ida y otro donde llega en la vuelta.', { m: 0.2, h: 60, q: 0.3, max: 70, paso: 5 },
      'Sale con $0.2 \\cdot 10 \\cdot 0.6 = 1.2$ J. Tras la ida le quedan 0.9 J, que alcanzan para 45 cm; tras la vuelta, 0.6 J: 30 cm. Lo que falta calentó el aire.', 'Pasa la altura de salida a julios, réstale lo que se lleva el aire y vuelve a pasar lo que queda a altura.'),
    x('energia-barras', 'Un carro de **4 kg** sale quieto desde **5 m** por una pista áspera. Cuando va a **2 m** de altura, el radar marca **5 m/s**. Arma las tres barras de energía de ese instante.', { m: 4, H: 5, y: 2, v: 5, max: 200, paso: 10 },
      'Salió con $4 \\cdot 10 \\cdot 5 = 200$ J. Ahora tiene $4 \\cdot 10 \\cdot 2 = 80$ J de potencial y $\\tfrac12 \\cdot 4 \\cdot 5^2 = 50$ J de cinética; los 70 J que faltan son calor.', 'Halla primero la energía con que salió; después la potencial y la cinética de ahora. Lo que falte para completar no desapareció.'),
    x('energia-lomo', 'Un carrito de **2 kg** debe pasar el primer lomo, de **2 m**, y quedarse en el valle de la bandera, sin pasar el segundo, de **2.8 m**. Los tramos ásperos vuelven calor **24 J** y **16 J**. Escoge de qué altura sale.', { m: 2, max: 6, paso: 0.5, q1: 24, q2: 16, l1: 2, l2: 2.8 },
      'El primer lomo pide $2 \\cdot 10 \\cdot 2 = 40$ J después de perder 24: hay que salir con más de 64 J (3.2 m). El segundo pide 56 J después de perder 40 en total: con menos de 96 J (4.8 m) no lo pasa.', 'Convierte cada lomo en julios y súmale lo que se pierde antes de llegar a él: así sabes entre qué energías debe salir el carrito.'),
    x('energia-velocimetro', 'Un carro que iba a **40 km/h** frenó en **9 m**. Otro igual, con los mismos frenos y en la misma calle, dejó una frenada de **36 m**. Gira la aguja hasta la rapidez que traía.', { v0: 40, d0: 9, d: 36, max: 160, paso: 10 },
      'La frenada es $36 \\div 9 = 4$ veces más larga: traía 4 veces la energía cinética. Como la energía va con el cuadrado de la rapidez, la rapidez es solo el doble: 80 km/h.', 'Los frenos quitan la misma energía en cada metro. Mira cuántas veces más energía traía y recuerda que la rapidez entra al cuadrado.'),
    x('energia-tres-bolas', 'Sin roce, la bola A, de **1 kg**, cae desde **1 m**. Escoge la altura de B, de **3 kg**, para que llegue al suelo con la misma rapidez que A, y la de C, de **1 kg**, para que llegue con el doble.', { ha: 1, mb: 3, max: 5, paso: 0.5 },
      'Sin roce, $v^2 = 2 \\cdot 10 \\cdot h$: la masa no aparece, así que B va a la misma altura que A. Para el doble de rapidez, $v^2$ se hace 4 veces mayor: C cae desde 4 m.', 'En la cuenta de la rapidez de llegada la masa se cancela. Y para doblar la rapidez, mira qué le pasa a su cuadrado.'),
    x('energia-rampa-u', 'Una patinadora se suelta quieta desde el borde de una rampa de **5 m** de alto, sin roce. Llévala al punto donde va a **6 m/s**.', { H: 5, v: 6, varias: 2 },
      'A 6 m/s, $\\tfrac12 v^2 = 18 = 10 \\cdot \\text{bajada}$: ha bajado 1.8 m y está a $5 - 1.8 = 3.2$ m de altura, en cualquiera de los dos lados.', 'La rapidez depende solo de cuántos metros ha bajado desde el borde, no del lado de la rampa en que esté.'),
    x('energia-suelta-carro', 'Sube el carrito hasta la altura justa para que pase por el radar como pide cada meta.', { tiros: [
      { q: 'Un carrito de **1 kg**, sin roce: debe pasar por el radar a **6 m/s**.', m: 1, r: 0, h: 1.8, rot: 'pasar a 6 m/s', cuenta: '$\\tfrac12 \\cdot 6^2 = 18 = 10 \\cdot h \\Rightarrow h = 1.8$ m' },
      { q: 'Un carrito de **2 kg**; el tramo áspero vuelve calor **20 J**. Debe pasar por el radar con **60 J** de cinética.', m: 2, r: 20, e: true, h: 4, rot: 'pasar con 60 J', cuenta: '$2 \\cdot 10 \\cdot h = 60 + 20 \\Rightarrow h = 4$ m' },
      { q: 'Un carrito de **3 kg**, sin roce. Soltado desde **0.8 m** pasa a **4 m/s**: ahora debe pasar al doble de rapidez.', m: 3, r: 0, h: 3.2, rot: 'pasar a 8 m/s', cuenta: '$2 \\times 2 = 4$ veces la energía: $4 \\cdot 0.8 = 3.2$ m' }] },
      'En cada tiro se iguala la energía de arriba, $m \\cdot 10 \\cdot h$, menos lo que el roce vuelve calor, con la cinética que se pide abajo.', 'Empieza por lo que debe tener abajo, súmale lo que el roce le quita y pásalo a altura con masa por gravedad por altura.'),
    sol('Un bloque de 2 kg se suelta desde 5 m. Sin roce y con gravedad 10, ¿qué energía tiene y con qué rapidez llega?', ['Energía potencial: $2 \\cdot 10 \\cdot 5 =$ [[100]] J', 'Abajo toda es [[cinética]]', '$\\tfrac12 \\cdot 2 \\cdot v^2$ iguala ese valor: $v =$ [[10]] m/s'], ['50', 'potencial', '20'], 'La cinética de abajo vale 100 J: $v^2 = 100$ y llega a 10 m/s.', 'Iguala la energía de arriba con la de abajo.'),
    err('Un carro pasa de 20 a 40 km/h. ¿Qué pasa con su energía cinética?', ['La velocidad se duplica', 'La energía va con el cuadrado de la velocidad', 'La energía se duplica'], 2, ['La energía se multiplica por 4', 'La energía no cambia', 'La energía se multiplica por 20'], 'La velocidad se multiplica por 2 y la energía, por $2^2 = 4$.', 'Aplica el cuadrado al factor 2.'),
    opc('Un péndulo se suelta desde cierta altura y, sin roce, sube al otro lado:', ['Más alto, porque toma impulso', 'Hasta la misma altura', 'La mitad, porque se cansa', 'No sube'], 1, 'La energía mecánica se conserva: llega a la misma altura.', 'Si no hay roce, la suma de energías no cambia.'),
  ]);

  const CAFE = {
    id: 'icf-termo', title: 'Tres vasos de café',
    ficha: { autor: 'Curso de física de grado once', fuente: 'Bitácora de laboratorio', fecha: 'Marzo de 2026' },
    paras: [
      'Temperatura y calor no son lo mismo. La temperatura dice qué tanto se mueven, en promedio, las partículas de un cuerpo. El calor es energía que pasa de un cuerpo más caliente a uno más frío. Un lago tibio tiene menos temperatura que una taza de café hirviendo, pero muchísima más energía en sus partículas.',
      'El calor viaja de tres maneras. Por conducción, de partícula en partícula, como en una cuchara metida en la sopa. Por convección, cuando un líquido o un gas caliente sube y el frío baja. Por radiación, en ondas que no necesitan materia: así llega el calor del Sol.',
      'El grupo sirvió café a 80 °C en tres vasos iguales de tamaño: uno de metal, uno de vidrio y uno de icopor, todos con la misma tapa. El salón estaba a 20 °C. A los diez minutos midieron 52, 61 y 72 grados. A la hora, el de metal estaba casi a 20, el de vidrio a 26 y el de icopor a 45.',
      'El metal es buen conductor: deja pasar el calor con rapidez. El icopor es aislante, porque está lleno de aire quieto. Por eso, aunque los tres vasos llevan horas en el mismo salón y tienen la misma temperatura, el de metal se siente más frío al tocarlo: se lleva más rápido el calor de la mano.',
      'Al final, si se espera lo suficiente, todos llegan a 20 grados: es el equilibrio térmico. El calor deja de pasar cuando las temperaturas se igualan. Nunca pasa «frío»: lo que sentimos como frío es calor que sale de nosotros.',
      'No todo se calienta con la misma facilidad. Para subir un grado a un kilo de agua se necesitan unos 4 200 julios; a un kilo de arena, unos 800. A esa cantidad se le llama calor específico. Por eso en la playa, a mediodía, la arena quema y el mar no; y por la noche la arena se enfría primero.',
    ],
  };
  const l2 = leccion('icf-cn-energia-2', 'Calor y temperatura', guion(
    ['No son lo mismo', 'Temperatura: qué tanto se mueven las partículas. Calor: energía que pasa.'],
    ['Tres caminos', 'Conducción, convección y radiación.'],
    ['Equilibrio', 'El calor pasa hasta que las temperaturas se igualan.'],
    ['Calor específico', 'El agua necesita mucho calor para subir un grado.']), [
    x('energia-caminos-cocina', 'Una olla de sopa hierve sobre las brasas. En cada sitio el calor viaja de una manera distinta: **1**, el mango de la cuchara; **2**, el agua de la olla; **3**, la mano a un lado de las brasas. Desliza cada corredera hasta su camino.', {},
      'Por el mango el calor avanza de partícula en partícula: conducción. El agua caliente sube y la fría baja: convección. A la mano, que no toca nada ni está encima, le llega por radiación.', 'Pregunta en cada sitio: ¿hay contacto con algo sólido, hay un líquido o un gas que se mueve, o no hay nada en medio?'),
    x('energia-curva-enfria', 'Un tinto se sirve a **84 °C** en un salón que está a **20 °C**. Cada **10 minutos** pierde la mitad de la diferencia que le queda con el salón. Marca su temperatura a los 10, 20 y 30 minutos.', { t0: 84, amb: 20, min: 10, max: 90, paso: 2 },
      'La diferencia es 64 °C: baja 32 y queda en 52; luego baja 16 y queda en 36; luego baja 8 y queda en 28. Cada vez más despacio, y nunca por debajo de los 20 del salón.', 'No partas la temperatura por la mitad: parte la diferencia con el salón, y hazlo de nuevo en cada punto.'),
    x('energia-termo', 'Paseo al río: el aire está a **30 °C** y hace sol. El café va a **85 °C** y la gaseosa a **4 °C**. Escoge la pared de cada recipiente y el color del de la gaseosa para que, a los **30 minutos**, el café siga a **60 °C** o más y la gaseosa a **15 °C** o menos.', { aire: 30, sol: 15, cafe: 85, gas: 4, min: 30, cafeMin: 60, gasMax: 15 },
      'El icopor guarda aire quieto y frena el calor en los dos sentidos: el que sale del café y el que entra a la gaseosa. El blanco refleja la radiación del sol; el negro la absorbe.', 'Un aislante no «guarda calor»: frena su paso, vaya hacia donde vaya. Y piensa qué color absorbe más la luz del sol.'),
    x('energia-arena-agua', 'Un mechero entrega **4 000 J** cada minuto. Hay **1 kg** de agua (**4 200 J** por kilo y grado) y **2 kg** de arena (**800 J** por kilo y grado), los dos a **20 °C**. Escoge los minutos de mechero de cada uno para que lleguen a **40 °C**.', { pot: 4000, agua: [1, 4200], arena: [2, 800], t0: 20, meta: 40, max: 30 },
      'Agua: $1 \\cdot 4200 \\cdot 20 = 84\\,000$ J, que son 21 minutos. Arena: $2 \\cdot 800 \\cdot 20 = 32\\,000$ J, 8 minutos. Aunque hay el doble de arena, cada grado suyo cuesta mucho menos.', 'Multiplica la masa por lo que cuesta un grado y por los grados que debe subir; luego reparte esos julios entre los que da el mechero por minuto.'),
    x('energia-mezcla-tina', 'Hay agua caliente a **90 °C** y agua fría a **15 °C**. Llena la tina con **15 L** de agua a **40 °C**: escoge cuántos litros sacas de cada tanque.', { tc: 90, tf: 15, total: 15, meta: 40, max: 12 },
      'La caliente baja 50 °C y la fría sube 25 °C: cada litro de caliente «paga» dos de fría. Con 5 L de caliente y 10 L de fría, $5 \\cdot 50 = 10 \\cdot 25$.', 'Mira cuántos grados cambia cada agua para llegar a la meta: la que cambia menos grados tiene que poner más litros.'),
    x('energia-conveccion', 'Hay que calentar **toda** el agua de un tanque con una resistencia y enfriar **todas** las latas de una nevera de icopor con una bolsa de hielo. Pon cada una en su sitio.', {},
      'El agua caliente sube: con la resistencia abajo, la corriente recorre todo el tanque. El aire frío baja: con el hielo arriba, llega a todas las latas.', 'Piensa hacia dónde se mueve el agua cuando se calienta y hacia dónde el aire cuando se enfría, y qué parte quedaría sin corriente.'),
    x('energia-suelta-equilibrio', 'Marca en el termómetro la temperatura en que quedan los dos cuerpos al juntarlos, sin perder calor hacia afuera.', { tiros: [
      { q: 'Dos bloques iguales de aluminio, de **1 kg** cada uno: uno a **100 °C** y otro a **30 °C**.', n: 'dos bloques iguales', a: [1, 100], b: [1, 30], cuenta: '$\\tfrac{100 + 30}{2} = 65$ °C' },
      { q: 'Se mezclan **3 kg** de agua a **60 °C** con **1 kg** de agua a **20 °C**.', n: 'agua con agua', a: [3, 60], b: [1, 20], cuenta: '$\\tfrac{3 \\cdot 60 + 1 \\cdot 20}{4} = 50$ °C' },
      { q: 'Se mezclan **1 kg** de agua a **85 °C** con **4 kg** de agua a **10 °C**.', n: 'agua con agua', a: [1, 85], b: [4, 10], cuenta: '$\\tfrac{1 \\cdot 85 + 4 \\cdot 10}{5} = 25$ °C' }] },
      'Con masas iguales del mismo material, el punto medio. Con masas distintas, cada temperatura pesa según su masa: la mezcla queda más cerca de la que tiene más kilos.', 'El resultado siempre cae entre las dos temperaturas, y más cerca de la del cuerpo que tiene más masa.'),
    sol('Se mezclan 1 kg de agua a 20 °C y 1 kg de agua a 60 °C, sin perder calor. ¿A qué temperatura quedan?', ['El agua caliente [[cede]] calor a la otra', 'Como hay igual masa, quedan a [[40]] °C', 'Cada una cambió [[20]] grados'], ['recibe', '80', '30'], 'Masas iguales de agua: el punto medio, 40 °C.', 'La que está más caliente es la que da.'),
    err('Alguien explica por qué una cobija abriga.', ['El cuerpo está más caliente que el aire', 'El calor pasa del cuerpo al aire', 'La cobija produce calor'], 2, ['La cobija hace que el calor salga más despacio', 'La cobija enfría el aire', 'La cobija deja entrar frío al cuerpo'], 'La cobija es aislante: frena la salida del calor.', '¿De dónde sale el calor: de la cobija o del cuerpo?'),
    opc('A mediodía la arena está a 50 °C y el mar a 27 °C. La mejor explicación es que:', ['El Sol calienta solo la arena', 'El mar refleja toda la luz', 'El agua necesita más calor para subir cada grado', 'La arena está más cerca del Sol'], 2, 'El calor específico del agua es mayor: con el mismo calor sube menos.', 'Compara los julios que pide cada kilo.'),
  ]);

  const SOLAR = {
    id: 'icf-horno', title: 'El horno de la vereda',
    paras: [
      'En una vereda sin gas, los estudiantes construyeron un horno solar: una caja negra por dentro, con tapa de vidrio y paredes rellenas de papel arrugado.',
      'La luz del Sol atraviesa el vidrio y el negro la absorbe. El interior se calienta; el vidrio deja salir poco calor y el aire quieto del papel lo retiene.',
      'Un día despejado midieron: a las diez, 35 °C; a las once, 60; a las doce, 85; a la una, 95. Un huevo tardó cuarenta minutos en cocerse.',
      'Pintaron de blanco otra caja igual. A la una marcaba 52 °C: el blanco refleja gran parte de la luz.',
      'En un día nublado, la caja negra llegó a 50 °C. De noche, sin Sol, se enfrió más despacio que una olla de metal puesta al lado.',
    ],
  };
  const pl = (g, q, p, e, h) => play(g, q, { doc: SOLAR, ...p }, e, { hint: h });
  return mundo('icf-cn-energia', 'Energía y Calor', 'ciencias', [l1, l2], [
    ['icf-cn-energia-1', 'La energía se transforma: luz en calor.', pl('donde-buscar', '¿A qué párrafo vuelves para responder?', { cards: [['¿Con qué rellenaron las paredes?', [1]], ['¿Cuánto tardó el huevo?', [3]], ['¿Qué pasó en un día nublado?', [5]]] }, 'El relleno está en el 1, el huevo en el 3 y el nublado en el 5.', 'Busca la palabra clave de cada pregunta.')],
    ['icf-cn-energia-1', 'Nada se crea: la energía del horno viene del Sol.', pl('lupa-evidencia', '¿Lo dice, se deduce o no lo dice?', { cards: [['El negro absorbe la luz.', 0], ['Sin Sol el horno no cocina.', 1], ['La caja blanca se calentó menos que la negra.', 1], ['El vidrio es irrompible.', 2]] }, 'El negro está escrito; lo de la noche y la comparación se deducen; el vidrio no.', 'Compara 95 con 52 y piensa en la noche.')],
    ['icf-cn-energia-1', 'En el horno, energía luminosa se convierte en térmica.', opc('La transformación de energía que ocurre dentro del horno es:', ['De calor a luz', 'De movimiento a altura', 'De luz a calor', 'De sonido a luz'], 2, 'El negro absorbe la luz y se calienta.', 'Mira qué entra por el vidrio y qué se siente adentro.')],
    ['icf-cn-energia-2', 'Aire quieto: buen aislante.', pl('caso-nuevo', 'La idea del texto, en otros casos', { principle: 'El aire quieto retiene el calor.', cards: [['Plumas esponjadas de un pájaro con frío', true], ['Ventana de doble vidrio', true], ['Un ventilador que mueve el aire', false], ['Una cuchara de metal en la sopa', false]] }, 'Plumas y doble vidrio guardan aire quieto; el ventilador lo mueve y el metal conduce.', 'Busca dónde hay aire que no se mueve.')],
    ['icf-cn-energia-2', 'El color cambia cuánta radiación se absorbe.', pl('intruso-excepto', 'La opción que no ayuda a calentar el horno', { ask: 'Todo esto ayuda a que el horno se caliente, EXCEPTO:', cards: [['La tapa de vidrio', [2]], ['El interior negro', [2]], ['El papel de las paredes', [2]], ['Ponerle un ventilador adentro', null]] }, 'Vidrio, negro y papel ayudan; un ventilador movería el aire caliente y lo sacaría.', 'Busca lo que hace cada parte en el texto.')],
    ['icf-cn-energia-2', 'Los aislantes frenan el paso del calor.', opc('De noche la caja se enfría más despacio que la olla porque:', ['La caja produce calor', 'El papel con aire quieto frena la salida del calor', 'El metal atrae el frío', 'La Luna la calienta'], 1, 'El aire quieto es aislante; el metal conduce.', 'Compara el material de las dos.')],
  ]);
})());
