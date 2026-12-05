// Preicfes · Ciencias Naturales · mundo 3 «Movimiento y Fuerzas» (spec 2026-11-25-preicfes-estructura). Experimentos y datos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, sol, err, opc, guion } = ICF;

  const CARRO = {
    id: 'icf-carrito', title: 'Dos carritos y un cronómetro',
    ficha: { autor: 'Curso de física de grado once', fuente: 'Bitácora de laboratorio', fecha: 'Marzo de 2026' },
    paras: [
      'Para describir un movimiento hay que decir desde dónde se mide, en qué lugar está el objeto y en qué momento. La posición es ese lugar; la velocidad dice cuánto cambia la posición en cada segundo, y hacia dónde; la aceleración, cuánto cambia la velocidad en cada segundo.',
      'El curso soltó dos carritos sobre rieles y anotó su posición cada segundo. El carrito A, movido por un motor, estuvo en 0, 20, 40, 60 y 80 centímetros. El carrito B, que bajaba por una rampa, en 0, 5, 20, 45 y 80.',
      'Los dos llegaron a los 80 centímetros en cuatro segundos, así que su velocidad media fue la misma: 20 centímetros por segundo. Sin embargo, no se movieron igual. A recorrió 20 centímetros en cada segundo: su velocidad fue constante. B recorrió 5, luego 15, luego 25 y luego 35: cada segundo avanzó 10 más que en el anterior, es decir, su velocidad aumentó siempre en la misma cantidad.',
      'Al dibujar la posición contra el tiempo, la gráfica de A es una recta; la de B, una curva que se empina. En la gráfica de A la inclinación es la velocidad: si fuera más empinada, A sería más rápido. Un tramo horizontal significaría que está quieto, no que va por un camino plano.',
      'Un estudiante afirmó que, como las dos gráficas se cruzan a los cuatro segundos, en ese momento iban a la misma velocidad. Su compañera lo corrigió: el cruce solo dice que están en el mismo lugar. En ese instante, la curva de B es más empinada; B iba más rápido.',
      'Para terminar, pusieron a A en sentido contrario. La posición pasó de 80 a 0 en cuatro segundos, y la velocidad fue de −20 centímetros por segundo. El signo menos no significa que vaya más despacio: indica el sentido.',
    ],
  };
  const l1 = leccion('icf-cn-movimiento-1', 'Posición, velocidad y aceleración', guion(
    ['Tres preguntas', 'Posición: dónde está. Velocidad: cuánto cambia la posición por segundo. Aceleración: cuánto cambia la velocidad.'],
    ['La recta y la curva', 'En la gráfica de posición, una recta es velocidad constante; una curva, velocidad que cambia.'],
    ['La inclinación', 'Más empinada, más rápido. Horizontal, quieto.'],
    ['El signo', 'Dice el sentido, no la rapidez.']), [
    x('movimiento-viaje-grafica', 'Una mensajera sale en bici de la panadería. Avanza a **4 m/s** durante **3 s**, se queda quieta **2 s** entregando un pedido y regresa a **3 m/s** durante **2 s**. Arma la gráfica de su posición.', { xm: 7, ym: 20, paso: 2, tramos: [[3, 4], [2, 0], [2, -3]] },
      'Avanza $4 \\cdot 3 = 12$ m. Quieta, la posición no cambia: sigue en 12 m (tramo horizontal). De regreso recorre $3 \\cdot 2 = 6$ m: queda a $12 - 6 = 6$ m de la panadería.', 'Halla cuánto avanza en el primer tramo; mientras está quieta la gráfica no sube ni baja, y al regresar baja.'),
    x('movimiento-estrobo', 'Una cámara le toma una foto cada segundo a un carrito que baja por una rampa. En las cuatro primeras está en **0, 2, 8 y 18 cm**. Pon las fotos de los segundos 4 y 5.', { pos: [0, 2, 8, 18], max: 60, paso: 2 },
      'Los saltos son 2, 6 y 10 cm: crecen 4 cm cada segundo, porque el carrito acelera. Los que siguen son 14 y 18: $18 + 14 = 32$ cm y $32 + 18 = 50$ cm.', 'Resta cada posición con la anterior y mira cómo cambian esos saltos: el carrito no va a velocidad constante.'),
    x('movimiento-encuentro', 'Por un mismo riel van dos carritos al encuentro. A sale de **0 m** con velocidad de **6 m/s**; B sale de **120 m** con velocidad de **−4 m/s**. Pon la bandera donde se cruzan y lánzalos.', { L: 120, va: 6, vb: 4, paso: 4 },
      'El signo menos de B dice que viene de regreso. Entre los dos se acercan $6 + 4 = 10$ m cada segundo: los 120 m se acaban en 12 s. En ese tiempo A avanza $6 \\cdot 12 = 72$ m.', 'El signo de la velocidad solo dice el sentido. Piensa cuántos metros se acercan entre los dos en cada segundo.'),
    x('movimiento-media-ciclista', 'Una ciclista hizo **60 km** en **4 h** contando **1 h** de almuerzo, en la que no avanzó. Escoge a qué velocidad iba **mientras rodaba** y lanza el viaje.', { d: 60, T: 4, pd: 1, p0: 1.5, vmin: 10, vmax: 30 },
      'Rodó $4 - 1 = 3$ h: $60 \\div 3 = 20$ km/h. Su velocidad media de todo el viaje, $60 \\div 4 = 15$ km/h, es menor porque reparte la distancia también en la hora en que estuvo quieta.', 'La velocidad media cuenta todo el tiempo, también la parada. Aquí te piden solo las horas en que de verdad avanzó.'),
    x('movimiento-cruce-no-es', 'El carrito A va a velocidad constante de **5 m/s** y el B arranca quieto y acelera: las gráficas muestran su posición. Lleva la franja al segundo en que los dos avanzan **lo mismo**.', { va: 5, max: 6 },
      'Del segundo 2 al 3, B pasa de 4 a 9 m: avanza 5 m, igual que A. A los 5 s las gráficas se cruzan, pero eso solo dice que están en el mismo lugar: ahí B ya avanza 9 m por segundo.', 'Donde las gráficas se cruzan los carritos están en el mismo lugar. Ir igual de rápido es que suban lo mismo en un segundo.'),
    x('movimiento-velocimetro', 'Un bus va parejo a **6 m/s** durante **2 s**; luego gana **3 m/s cada segundo** durante **4 s**, y después sigue parejo **2 s** más. Arma su gráfica de **velocidad** y lánzalo.', { v0: 6, ym: 24, paso: 3, tramos: [[2, 0], [4, 3], [2, 0]] },
      'Parejo: la velocidad sigue en 6 m/s (línea horizontal). Luego gana $3 \\cdot 4 = 12$: llega a $6 + 12 = 18$ m/s. Y parejo otra vez: se queda en 18 m/s.', 'En una gráfica de velocidad, ir parejo es una línea horizontal a la altura de su rapidez; ganar velocidad es subir.'),
    x('movimiento-flecha-llega', 'Escoge la velocidad, con su signo, para que el carrito llegue justo a la bandera. Puedes fallar **una** vez.', { tiros: [
      { q: 'El carrito sale de **0 m** y debe llegar a los **60 m** en **4 s**.', x0: 0, x1: 60, t: 4 },
      { q: 'El carrito sale de **80 m** y debe llegar a los **20 m** en **5 s**.', x0: 80, x1: 20, t: 5 },
      { q: 'El carrito sale de **10 m** y debe llegar a los **70 m** en **8 s**.', x0: 10, x1: 70, t: 8 }] },
      'La velocidad es el cambio de posición entre el tiempo: $60 \\div 4 = 15$ m/s; $(20 - 80) \\div 5 = -12$ m/s, negativa porque regresa; $(70 - 10) \\div 8 = 7.5$ m/s.', 'Resta la posición final menos la inicial y reparte ese cambio en los segundos. Si retrocede, la velocidad lleva signo menos.'),
    sol('Un carro pasa de 10 m/s a 25 m/s en 5 segundos. ¿Cuál es su aceleración?', ['El cambio de velocidad es $25 - 10 =$ [[15]] m/s', 'Ocurre en [[5]] segundos', 'La aceleración es $15 \\div 5 =$ [[3]] m/s cada segundo'], ['5 m', '35', '7'], 'La aceleración es cuánto cambia la velocidad por segundo: 3 m/s².', 'Halla cuánto cambió la velocidad y repártelo en los segundos.'),
    err('Un estudiante lee una gráfica de posición contra tiempo con un tramo horizontal entre 2 s y 6 s.', ['El eje vertical es la posición', 'Entre 2 s y 6 s la posición no cambia', 'El objeto avanza por un camino plano'], 2, ['El objeto está quieto', 'El objeto acelera', 'El objeto se devuelve'], 'Si la posición no cambia con el tiempo, el objeto no se mueve.', 'Si la posición es la misma cuatro segundos, ¿se movió?'),
    opc('Dos atletas corren 100 metros en 14 segundos. La primera va siempre a la misma velocidad; la segunda empieza despacio y acelera. Es correcto afirmar que:', ['Tienen la misma velocidad media', 'La segunda recorrió más distancia', 'La primera tuvo mayor aceleración', 'En todo momento fueron igual de rápidas'], 0, 'Misma distancia en el mismo tiempo: misma media, aunque en cada instante fueran distinto.', 'La velocidad media solo mira la distancia total y el tiempo total.'),
  ]);

  const CAJA = {
    id: 'icf-caja', title: 'La caja que no se quería mover',
    ficha: { autor: 'Equipo de un taller de mecánica', fuente: 'Cartilla para aprendices', fecha: 'Abril de 2026' },
    paras: [
      'Una fuerza es un empujón o un jalón. Se mide en newtons y tiene dirección: no es lo mismo empujar hacia la derecha que hacia arriba. Cuando sobre un objeto actúan varias fuerzas, lo que importa es la fuerza neta, es decir, lo que resulta al juntarlas.',
      'En el taller hay una caja de 20 kilogramos. Dos aprendices la empujan hacia la derecha con 50 y 30 newtons, y el piso la frena con 80. La fuerza neta es cero. La caja, que estaba quieta, sigue quieta. Si ya venía moviéndose, seguiría a la misma velocidad: con fuerza neta cero, un objeto no cambia su movimiento.',
      'Esto sorprende, porque estamos acostumbrados a que todo se detenga. Pero lo que detiene a una caja que se suelta es el roce, que también es una fuerza. Sobre una pista de hielo, donde el roce es pequeño, la misma caja avanza mucho más con el mismo empujón.',
      'Después, los aprendices empujaron con 140 newtons en total. Ahora la fuerza neta era de 60 hacia la derecha, y la caja aceleró 3 metros por segundo cada segundo. Con el doble de fuerza neta habría acelerado el doble; con el doble de masa y la misma fuerza, la mitad. Esa relación se escribe: fuerza neta igual a masa por aceleración.',
      'Uno de los aprendices preguntó por qué le dolían las manos si era él quien empujaba. La respuesta es que las fuerzas vienen por pares: cuando empujas la caja, la caja te empuja a ti con la misma fuerza y en sentido contrario. No se anulan, porque actúan sobre objetos distintos: una sobre la caja y la otra sobre ti.',
      'Por último, pesaron la caja. El peso es la fuerza con que la Tierra la atrae, unos 200 newtons; la masa, 20 kilogramos, es la cantidad de materia. En la Luna, la masa sería la misma y el peso, cerca de la sexta parte.',
    ],
  };
  const l2 = leccion('icf-cn-movimiento-2', 'Fuerzas y equilibrio', guion(
    ['Fuerza neta', 'Las fuerzas se juntan: hacia el mismo lado se suman; en sentidos contrarios se restan.'],
    ['Neta cero', 'El objeto no cambia su movimiento: quieto sigue quieto; si se mueve, sigue igual.'],
    ['F = m · a', 'Más fuerza, más aceleración; más masa, menos aceleración.'],
    ['Pares', 'Si empujas algo, te empuja igual en sentido contrario.']), [
    x('movimiento-contra-neta', 'Una caja de **10 kg** ya se desliza hacia la derecha a **6 m/s**. Alguien dice: «si se mueve hacia la derecha, la fuerza neta apunta hacia la derecha». Arma una fuerza neta que lo **desmienta**.', { m: 10, v0: 6, max: 40, paso: 10, ini: 20, varias: 5 },
      'Con fuerza neta cero la caja sigue hacia la derecha a 6 m/s, y con la neta hacia la izquierda frena pero sigue yendo hacia la derecha. La fuerza neta dice cómo cambia el movimiento, no hacia dónde va el objeto.', 'Un contraejemplo cumple la primera parte de la frase (se mueve hacia la derecha) y no cumple la segunda.'),
    x('movimiento-doble-masa', 'Al carrito A, de **2 kg**, lo empujan con **8 N**. El carrito B tiene **6 kg**. Escoge la fuerza sobre B para que acelere **igual** que A y lanza la carrera. No hay roce.', { ma: 2, fa: 8, mb: 6, max: 40, paso: 2 },
      'A acelera $8 \\div 2 = 4$ m/s². Para que B acelere lo mismo necesita $6 \\cdot 4 = 24$ N: tiene el triple de masa, así que necesita el triple de fuerza.', 'Halla primero la aceleración de A dividiendo su fuerza entre su masa. La fuerza de B es su masa por esa aceleración.'),
    x('movimiento-ascensor', 'Un ascensor de **500 kg** sube a velocidad constante de **2 m/s**. En la Tierra cada kilogramo pesa unos **10 N**. Estira la flecha hasta la fuerza con que el cable lo hala.', { m: 500, v0: 2, max: 8000, paso: 500 },
      'Pesa $500 \\cdot 10 = 5\\,000$ N. Como sube a velocidad constante, su movimiento no cambia: la fuerza neta es cero y el cable hala justo con 5 000 N. Si halara más, subiría cada vez más rápido.', 'Velocidad constante quiere decir que el movimiento no cambia. ¿Cuánto debe valer la fuerza neta para que eso pase?'),
    x('movimiento-pares', 'En una pista de hielo, Ana, de **40 kg**, empuja a Beto, de **80 kg**, con **120 N** hacia la derecha. Estira la flecha de la fuerza que recibe **Ana**.', { ma: 40, mb: 80, f: 120, max: 200, paso: 20 },
      'Las fuerzas vienen por pares: Beto empuja a Ana con 120 N hacia la izquierda. No se anulan porque actúan sobre cuerpos distintos. Ana acelera $120 \\div 40 = 3$ m/s² y Beto $120 \\div 80 = 1.5$ m/s².', 'La fuerza del par es igual de grande y va en sentido contrario, sin importar la masa de cada uno.'),
    x('movimiento-roce-oculto', 'Empujan una caja de **25 kg** con **90 N** hacia la derecha. Las fotos del velocímetro muestran su velocidad cada segundo. Estira la flecha del **roce** que explica esas fotos.', { m: 25, emp: 90, vs: [0, 2, 4, 6], max: 90, paso: 5 },
      'Gana 2 m/s cada segundo: la fuerza neta es $25 \\cdot 2 = 50$ N. Como la empujan con 90 N, el roce se lleva $90 - 50 = 40$ N hacia la izquierda.', 'Mira cuánta velocidad gana de una foto a la siguiente: con eso y la masa sale la fuerza neta. El roce es lo que le falta al empuje.'),
    x('movimiento-frena-moto', 'Una moto con su conductor suma **200 kg** y va a **20 m/s**. Debe quedar quieta justo a los **5 s**. Escoge la fuerza de los frenos y lanza.', { m: 200, v0: 20, T: 5, max: 2000, paso: 100 },
      'Debe perder $20 \\div 5 = 4$ m/s cada segundo. La fuerza es la masa por la aceleración: $200 \\cdot 4 = 800$ N, en contra del movimiento.', 'Primero halla cuánta velocidad debe perder en cada segundo; después multiplica esa aceleración por la masa.'),
    x('movimiento-equilibra-flecha', 'Estira la fuerza que falta para que el movimiento de la caja **no cambie**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Empujan la caja con **45 N** y **25 N**, las dos hacia la derecha.', fs: [45, 25] },
      { q: 'Halan la caja con **120 N** hacia la derecha y con **45 N** hacia la izquierda.', fs: [120, -45] },
      { q: 'Empujan la caja con **60 N** y **25 N**, las dos hacia la izquierda.', fs: [-60, -25] }] },
      'Para que el movimiento no cambie, la fuerza neta debe ser cero. $45 + 25 = 70$: faltan 70 N hacia la izquierda. $120 - 45 = 75$: faltan 75 N hacia la izquierda. $60 + 25 = 85$ hacia la izquierda: faltan 85 N hacia la derecha.', 'Junta primero las fuerzas que ya hay: hacia el mismo lado se suman y en sentidos contrarios se restan. La que falta anula ese resultado.'),
    sol('Una lancha de 400 kg recibe 1 500 N hacia adelante del motor y 300 N hacia atrás del agua. ¿Cuál es su aceleración?', ['La fuerza neta es $1\\,500 - 300 =$ [[1 200]] N', 'Se divide entre la masa: [[400]] kg', 'La aceleración es [[3]] m/s²'], ['1 800', '4.5', '480 000'], '$1\\,200 \\div 400 = 3$: fuerza neta entre masa.', 'Junta primero las fuerzas; el agua empuja en contra.'),
    err('Un niño empuja una pared con 100 N y la pared no se mueve. Alguien lo explica.', ['El niño empuja la pared con 100 N', 'La pared empuja al niño con 100 N', 'Esas dos fuerzas se anulan y por eso la pared no se mueve'], 2, ['No se anulan, porque actúan sobre objetos distintos; a la pared la sostienen otras fuerzas', 'La pared no hace ninguna fuerza', 'La pared empuja con más fuerza que el niño'], 'El par acción y reacción actúa sobre cuerpos distintos. La pared no se mueve porque el piso y la estructura la sujetan.', '¿Sobre quién actúa cada una de esas fuerzas?'),
    opc('Un paracaidista cae a velocidad constante. Las fuerzas que actúan sobre él son el peso, hacia abajo, y la resistencia del aire, hacia arriba. Se puede afirmar que:', ['El peso es mayor, porque baja', 'No actúa ninguna fuerza', 'La resistencia del aire es mayor', 'Las dos fuerzas son iguales, porque su velocidad no cambia'], 3, 'Velocidad constante es fuerza neta cero: el peso y la resistencia se equilibran, aunque se mueva hacia abajo.', 'Pregunta si su movimiento cambia, no si se mueve.'),
  ]);

  const LUNA = {
    id: 'icf-gravedad', title: 'Por qué la Luna no se cae',
    ficha: { autor: 'Observatorio de un colegio', fuente: 'Boletín de astronomía', fecha: 'Mayo de 2026' },
    paras: [
      'Todos los objetos con masa se atraen. A esa atracción se le llama gravedad. Es más fuerte cuanto mayores son las masas y más débil cuanto más lejos están. Por eso notamos la de la Tierra, que es enorme, y no la de una silla.',
      'Cerca del suelo, todos los objetos caen con la misma aceleración si el aire no estorba: cada segundo su velocidad aumenta unos 10 metros por segundo. En un tubo al vacío, una pluma y una moneda llegan al tiempo. En el aire, la pluma se demora, no porque pese menos, sino porque el aire la frena más en proporción a su peso.',
      'El grupo soltó una bola desde una torre y, con una cámara, calculó su velocidad: 0 al comienzo, 10 a un segundo, 20 a los dos y 30 a los tres metros por segundo. Luego soltó otra del doble de masa. Los valores fueron los mismos, dentro del error de la cámara.',
      'Si la Tierra atrae a la Luna, ¿por qué no se cae? Porque además de caer se mueve de lado. Imaginemos una montaña muy alta y una bola lanzada cada vez con más velocidad: primero cae cerca; después, más lejos; con la velocidad justa, cae siguiendo la curva de la Tierra y nunca llega al suelo. Eso es una órbita: caer sin alcanzar el piso.',
      'La gravedad también explica las mareas. La Luna atrae más el agua del lado que le queda cerca que el centro de la Tierra, y menos el agua del lado opuesto. Esa diferencia estira los océanos y forma dos abultamientos; al girar la Tierra, cada costa pasa por ellos dos veces al día, más o menos.',
      'El peso cambia con el lugar porque depende de la gravedad. Una persona de 60 kilogramos pesa unos 600 newtons en la Tierra y unos 100 en la Luna. Su masa es la misma en los dos sitios. Los astronautas de una estación flotan no porque allá no haya gravedad, sino porque ellos y la estación caen juntos.',
    ],
  };
  const l3 = leccion('icf-cn-movimiento-3', 'Gravedad', guion(
    ['Se atraen', 'Más masa, más atracción; más lejos, menos.'],
    ['Caer', 'Sin aire, todo cae igual: unos 10 m/s más cada segundo.'],
    ['Órbita', 'Es caer mientras se avanza de lado.'],
    ['Peso y masa', 'El peso cambia con el lugar; la masa, no.']), [
    x('movimiento-bascula-luna', 'Un robot explorador tiene **30 kg** de masa y pesa **300 N** en la Tierra. En la Luna el peso es la **sexta parte**. Pon lo que marcarían allá la balanza y el dinamómetro.', { m: 30, mmax: 60, mpaso: 5, wmax: 400, wpaso: 10 },
      'La masa es la cantidad de materia y no cambia con el lugar: 30 kg. El peso es la fuerza con que lo atraen: $300 \\div 6 = 50$ N.', 'Una de las dos medidas depende de la gravedad del lugar y la otra no: decide cuál es cuál antes de mover las agujas.'),
    x('movimiento-cabina-cae', 'En una estación que da vueltas alrededor de la Tierra, una astronauta suelta una llave a la altura de su mano, sin empujarla. Pon la llave donde estará, dentro de la estación, **un segundo después**.', { n: 4, mano: 2, ini: 4 },
      'La llave cae, pero la mano, el piso y toda la estación caen igual: vista desde adentro, se queda flotando donde la soltaron. Allá sí hay gravedad; orbitar es caer todo el tiempo sin llegar al suelo.', 'La estación no está quieta: cae alrededor de la Tierra junto con todo lo que lleva dentro, también la llave.'),
    x('movimiento-canon-orbita', 'Desde una montaña altísima, sin aire, se lanza una bola de lado. Escoge la velocidad, entre **2 y 10 km/s**, para que dé la vuelta a la Tierra siempre a la **misma altura**. Tienes cuatro lanzamientos.', { vc: 8, min: 2, max: 10, ini: 2 },
      'Con poca velocidad cae cerca; con más, cae más lejos. A unos 8 km/s cae siguiendo la curva de la Tierra y nunca toca el suelo: queda en órbita circular. Con más velocidad se aleja.', 'Si la bola toca el suelo, le falta velocidad de lado; si se aleja de la Tierra, le sobra. Usa cada lanzamiento para acercarte.'),
    x('movimiento-pluma-moneda', 'En dos tubos se sueltan a la vez una pluma y una moneda: uno tiene aire y al otro se le sacó (está **al vacío**). En cada tubo, pon la pluma donde estará cuando la moneda toque el fondo.', { n: 5, varias: 4 },
      'Al vacío las dos caen con la misma aceleración y llegan juntas al fondo. Con aire, la pluma va retrasada: el aire la frena más, no es que la gravedad la atraiga menos.', 'Lo que retrasa a la pluma es el aire, no su masa. Piensa qué queda cuando ese freno se quita y qué pasa cuando sigue ahí.'),
    x('movimiento-pozo', 'Sueltas una piedra en un pozo y toca el agua a los **3 s**. Sin aire, gana **10 m/s** cada segundo. Pon el nivel del agua donde debe estar y suelta la piedra.', { T: 3, max: 80, paso: 5 },
      'Llega con $3 \\cdot 10 = 30$ m/s. Como empezó en 0, su velocidad media fue $(0 + 30) \\div 2 = 15$ m/s: en 3 s bajó $15 \\cdot 3 = 45$ m.', 'La piedra no baja siempre igual de rápido: usa la velocidad media entre la del comienzo y la del final.'),
    x('movimiento-saco-globo', 'Desde un globo quieto en el aire lanzan un saco de arena **hacia abajo a 5 m/s**. Sin aire, gana **10 m/s** cada segundo. Pon su velocidad a los **1, 2 y 4 s**.', { v0: 5, ts: [1, 2, 4], xm: 5, ym: 50, paso: 5 },
      'A la velocidad con que salió se le suma lo que gana: $5 + 10 = 15$, $5 + 20 = 25$ y $5 + 40 = 45$ m/s. Si lo hubieran soltado desde el reposo iría a 10, 20 y 40.', 'El saco no parte del reposo: a lo que gana cayendo hay que sumarle la velocidad con que lo lanzaron.'),
    x('movimiento-suelta-reloj', 'Un objeto se suelta desde el reposo, sin aire: gana **10 m/s** cada segundo. Lleva el cronómetro al instante que pide cada reto. Puedes fallar **una** vez.', { tiros: [
      { q: 'Detén el cronómetro cuando el objeto vaya a **25 m/s**.', tipo: 'v', val: 25 },
      { q: 'Detén el cronómetro cuando el objeto haya bajado **125 m**.', tipo: 'd', val: 125 },
      { q: 'Detén el cronómetro cuando el objeto vaya a **45 m/s**.', tipo: 'v', val: 45 }] },
      'La velocidad es 10 por el tiempo: $25 \\div 10 = 2.5$ s y $45 \\div 10 = 4.5$ s. Para la distancia se usa la velocidad media: a los 5 s va a 50 m/s, la media es 25 m/s y baja $25 \\cdot 5 = 125$ m.', 'Para la velocidad, cuenta cuántos segundos de ganancia hacen falta. Para la distancia, multiplica la velocidad media por el tiempo.'),
    sol('Una piedra se suelta desde un puente y tarda 4 segundos en llegar al agua. Si cada segundo gana 10 m/s, ¿con qué velocidad llega y cuál fue su velocidad media?', ['Llega con $4 \\cdot 10 =$ [[40]] m/s', 'Empezó en [[0]] m/s', 'La media, entre la inicial y la final, es [[20]] m/s'], ['10', '14', '80'], 'Gana 10 cada segundo: llega a 40. La media entre 0 y 40 es 20 m/s.', 'La velocidad crece parejo desde que se suelta.'),
    err('Alguien compara a una astronauta en la Tierra y en la Luna.', ['Su masa en la Tierra es 70 kg', 'En la Luna la gravedad es menor', 'En la Luna su masa es cerca de 12 kg'], 2, ['En la Luna su masa sigue siendo 70 kg', 'En la Luna su masa es 420 kg', 'En la Luna no tiene masa'], 'Lo que baja a la sexta parte es el peso, no la masa.', '¿Cuál de los dos depende del lugar: la masa o el peso?'),
    opc('Un satélite da vueltas alrededor de la Tierra con los motores apagados. No cae al suelo porque:', ['A esa altura no hay gravedad', 'Se mueve de lado tan rápido que cae siguiendo la curva de la Tierra', 'El aire lo sostiene', 'Pesa muy poco'], 1, 'La gravedad lo hace caer todo el tiempo, pero su velocidad lateral lo mantiene en órbita.', 'Recuerda la bola lanzada desde la montaña.'),
  ]);

  const FRENO = {
    id: 'icf-frenado', title: 'Cuánto tarda en parar una moto',
    paras: [
      'Un grupo estudió la distancia que recorre una moto desde que el conductor ve un obstáculo hasta que se detiene. Esa distancia tiene dos partes: la de reacción, mientras el conductor decide frenar, y la de frenado, mientras la moto pierde velocidad.',
      'En pavimento seco, a 10 metros por segundo, la de reacción fue de 10 metros y la de frenado, de 7. A 20 metros por segundo, la de reacción fue de 20 y la de frenado, de 28. Al duplicar la velocidad, la reacción se duplicó y el frenado se cuadruplicó.',
      'Repitieron la prueba en pavimento mojado. La reacción fue igual; el frenado casi se duplicó, porque el roce entre la llanta y el piso es menor.',
      'También probaron con un pasajero. La moto, con más masa, necesitó más fuerza para frenar en la misma distancia; con la misma fuerza de frenos, se detuvo más adelante.',
      'El grupo concluyó que mirar el celular, que aumenta el tiempo de reacción, y la lluvia, que reduce el roce, alargan la distancia por razones distintas, y que sus efectos se suman.',
    ],
  };
  const MARTE = {
    id: 'icf-marte', title: 'Una piedra en tres mundos',
    paras: [
      'Una misma piedra de 6 kilogramos se lleva, en un relato, a la Tierra, a Marte y a la Luna. Su masa no cambia en el viaje, porque tiene la misma cantidad de materia.',
      'Su peso sí cambia: unos 60 newtons en la Tierra, 22 en Marte y 10 en la Luna, porque la gravedad es distinta en cada lugar.',
      'Al soltarla desde la misma altura, sin aire, tarda más en la Luna que en la Tierra, pues allá gana menos velocidad en cada segundo.',
      'Si en la Luna se suelta además una pluma, las dos llegan al tiempo: sin aire, la masa no cambia la caída.',
    ],
  };
  const pl = (g, q, p, e, h) => play(g, q, { doc: FRENO, ...p }, e, { hint: h });
  return mundo('icf-cn-movimiento', 'Movimiento y Fuerzas', 'ciencias', [l1, l2, l3], [
    ['icf-cn-movimiento-1', 'A velocidad constante, la distancia crece parejo con el tiempo.', pl('donde-buscar', '¿A qué párrafo vuelves para responder?', { cards: [['¿Qué dos partes tiene la distancia?', [1]], ['¿Qué pasó al duplicar la velocidad?', [2]], ['¿Qué cambia con la lluvia?', [3]]] }, 'Las partes están en el 1, la velocidad en el 2 y la lluvia en el 3.', 'Busca la palabra clave de cada pregunta.')],
    ['icf-cn-movimiento-1', 'Compara cómo cambia una cantidad cuando otra se duplica.', pl('lupa-evidencia', '¿Lo dice, se deduce o no lo dice?', { cards: [['Al duplicar la velocidad, el frenado se cuadruplicó.', 0], ['A 20 m/s el total en seco fue de 48 metros.', 1], ['A 30 m/s la moto se cae.', 2], ['A 10 m/s el total en seco fue de 17 metros.', 1]] }, 'Lo del frenado está escrito; $20 + 28 = 48$ y $10 + 7 = 17$ se deducen; lo de 30 m/s no aparece.', 'Suma las dos partes cuando haga falta.')],
    ['icf-cn-movimiento-1', 'Distancia es velocidad por tiempo.', opc('Durante la reacción la moto sigue a velocidad constante. A 20 m/s recorrió 20 m; el tiempo de reacción fue de:', ['0.5 s', '20 s', '2 s', '1 s'], 3, '$20 \\div 20 = 1$ segundo.', 'Divide la distancia entre la velocidad.')],
    ['icf-cn-movimiento-2', 'El roce es una fuerza que frena.', pl('intruso-excepto', 'Pregunta EXCEPTO', { ask: 'Alargan la distancia total todas estas, EXCEPTO:', cards: [['El pavimento mojado', [3, 5]], ['Llevar un pasajero', [4]], ['Mirar el celular', [5]], ['Pintar la moto de rojo', null]] }, 'La lluvia está en el 3 y el 5, el pasajero en el 4 y el celular en el 5; el color no aparece.', 'Busca cada opción como causa.')],
    ['icf-cn-movimiento-2', 'Con más masa hace falta más fuerza para el mismo cambio.', pl('caso-nuevo', 'La idea del texto, en otros casos', { principle: 'Con la misma fuerza, un objeto con más masa tarda más en cambiar su movimiento.', cards: [['Un camión lleno frena más lejos que vacío con los mismos frenos.', true], ['Una carreta cargada arranca más despacio con el mismo caballo.', true], ['Una bombilla alumbra más con más corriente.', false], ['Una planta crece más con agua.', false]] }, 'El camión y la carreta tienen más masa y la misma fuerza; las otras no hablan de fuerza y masa.', 'Busca casos donde cambie la masa y no la fuerza.')],
    ['icf-cn-movimiento-2', 'Fuerza neta es masa por aceleración.', opc('Si la moto lleva el doble de masa y los frenos hacen la misma fuerza, su desaceleración es:', ['El doble', 'La mitad', 'Igual', 'Cero'], 1, 'Con la misma fuerza y el doble de masa, la aceleración es la mitad.', 'Usa fuerza igual a masa por aceleración.')],
    ['icf-cn-movimiento-3', 'La masa no cambia con el lugar; el peso, sí.', pl('mapa-del-texto', 'Ponle a cada párrafo lo que hace', { doc: MARTE, labels: ['dice lo que no cambia: la masa', 'compara el peso en tres lugares', 'compara cómo cae en dos lugares', 'compara dos objetos que caen', 'cuenta cómo se hizo el viaje'], key: [0, 1, 2, 3] }, 'Masa, peso, caída en dos lugares y caída de dos objetos; el viaje no se narra.', 'Mira qué se compara en cada párrafo.')],
    ['icf-cn-movimiento-3', 'Sin aire, la masa no cambia la caída; la gravedad del lugar, sí.', pl('resume-parrafo', 'Cada párrafo en una frase', { doc: MARTE, paras: [2, 3, 4], options: ['El peso depende de la gravedad del lugar.', 'Con menos gravedad, la caída es más lenta.', 'Sin aire, objetos de distinta masa caen igual.', 'En la Luna la piedra tiene menos masa.', 'La pluma cae más lento por ser liviana.'], key: [0, 1, 2] }, 'El 2 habla del peso, el 3 de la gravedad al caer y el 4 de la masa. Las otras dos contradicen el texto.', 'El resumen no puede contradecir el párrafo.')],
    ['icf-cn-movimiento-3', 'En la Luna el peso es menor y la masa es la misma.', opc('Si la misma moto estuviera en la Luna, es correcto afirmar que:', ['Tendría menos masa y el mismo peso', 'No tendría masa ni peso', 'Tendría la misma masa y menos peso', 'Tendría el mismo peso y más masa'], 2, 'La masa es la cantidad de materia; el peso depende de la gravedad, que allá es menor.', 'Separa lo que depende del lugar de lo que no.')],
  ]);
})());
