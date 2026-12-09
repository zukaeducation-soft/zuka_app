// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tutor-icf-cn-gases-2.js
// Clase con tutor de icf-cn-gases-2 (disoluciones y concentración: g/L, % en masa, molaridad, ppm, diluir y saturar). Las
// predicciones salen del agua de panela, el tinto y el suero; los errores son las ideas previas típicas: «el azúcar desaparece»,
// «más soluto es más concentrado», «al diluir se pierde soluto» y «las concentraciones se suman».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-2'] = {
    saludo: 'Hoy vas a medir qué tan cargada está una bebida: el agua de panela, un tinto, un suero. Yo pregunto antes y tú compruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Revuelves azúcar en agua y deja de verse. ¿Qué le pasó al azúcar?', [
        no('Desapareció', 'Prueba el agua: sabe dulce. Y si la pesas, pesa más que antes. ¿Algo que desaparece hace eso?'),
        si('Sigue ahí, repartida en partículas'),
        no('Se volvió agua', 'Si fuera agua, no sabría dulce. Deja evaporar el agua y mira qué queda en el fondo.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'En 100 g de agua caben 36 g de sal. Tienes 250 g, que son dos veces y media 100. La sal que cabe crece igual.' }] },
      3: q('En el agua de panela, ¿cuál es el soluto?', [
        no('El agua', 'El agua es la que hace el trabajo de disolver. Busca lo que se deshace dentro de ella.'),
        si('La panela'),
        no('La mezcla entera', 'La mezcla entera ya tiene nombre propio: es la disolución. El soluto es solo una de sus partes.'),
      ]),
      5: q('Una jarra tiene 21 gramos de panela en 3 litros. ¿Cuántos gramos le tocan a cada litro?', [
        no('63 gramos', 'Multiplicar daría más panela por litro que en toda la jarra. ¿Cabe eso?'),
        si('7 gramos'),
        no('18 gramos', 'Restar no reparte. Imagina servir la jarra en tres botellas de un litro.'),
      ], 'Eso es la concentración.'),
      6: { pistas: ['25 gramos por cada uno de los 2 litros.'] },
      7: {
        antes: [{ elige: 'Disuelves 12 g de sal en 138 g de agua. ¿Entre cuánto divides los 12 g para el porcentaje en masa?', opciones: [
          no('Entre 138 g, el agua', 'El porcentaje compara con toda la disolución, no con una parte. ¿Qué pesa todo junto?'),
          si('Entre 150 g'),
          no('Entre 100 g', 'El 100 aparece después, para volverlo porcentaje. Primero hay que dividir entre lo que pesa la mezcla.'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 7, otra: 'Es como la nota de un examen: los aciertos se dividen entre todas las preguntas, no entre las que fallaste.' }],
      },
      8: { pistas: ['El 10 % de 200 g es la sal; el resto es agua.'] },
      9: q('Los mismos 16 gramos de panela pasan de 2 litros a 4 litros. ¿Qué le pasa a la concentración?', [
        no('Sube, porque hay más bebida', 'Hay más agua, pero la panela es la misma. ¿A cada litro le toca más o menos?'),
        si('Baja a la mitad'),
        no('No cambia: la panela es la misma', 'La cantidad es la misma, pero repartida en más espacio. ¿Sabe igual de dulce?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Los dos son divisiones: soluto entre litros para los g/L, y soluto entre la disolución por 100 para el porcentaje.' }] },
      11: {
        antes: [{ elige: 'Tienes 360 g de glucosa, y un mol de glucosa pesa 180 g. ¿Cuántos moles son?', opciones: [
          no('360 moles', 'Los gramos no son moles. ¿Cuántos paquetes de 180 g caben en 360 g?'),
          si('2 moles'),
          no('180 moles', 'Ese número es lo que pesa un solo paquete, no cuántos hay.'),
        ], bien: 'Y después se reparten en litros.' }],
        despues: [{ vamos: 11, otra: 'Molaridad es como contar huevos por canasta en docenas: cuántas docenas le tocan a cada canasta, en vez de cuántos gramos.' }],
      },
      12: { pistas: ['Moles entre litros debe dar 1.5. ¿Entre qué número divides 3 para eso?'] },
      13: q('Hay 12 miligramos de flúor en 8 kilogramos de agua. ¿Cuántas ppm son?', [
        no('96 ppm', 'Multiplicar haría que más agua diera más concentración. ¿Tiene sentido?'),
        si('1.5 ppm'),
        no('0.0015 ppm', 'Pasaste los miligramos a gramos, pero la ppm se cuenta en miligramos por kilogramo.'),
      ]),
      14: { pistas: ['3 miligramos por cada uno de los 5 kilogramos.'] },
      15: q('Un litro de jugo tiene 12 g/L y lo quieres a 4 g/L. ¿Cuánta agua agregas?', [
        no('3 litros', 'Los 12 g quedan bien en 3 litros en total. ¿Cuánto había ya en la jarra?'),
        si('2 litros'),
        no('8 litros', 'No se resta concentración de concentración. Piensa en cuántos litros llenan 12 gramos a 4 por litro.'),
      ]),
      16: { pistas: ['Hay 24 g. ¿En cuántos litros quedan a 2 por litro?'] },
      17: { pistas: ['Para la mitad de concentración, ¿qué le pasa al volumen?'] },
      18: q('Medio litro de jarabe a 40 g/L se lleva a 8 g/L agregando agua. ¿Cuántos gramos de jarabe hay al final?', [
        no('Menos: el agua se lleva parte', 'El agua solo entra; nada sale de la olla. ¿A dónde se iría el jarabe?'),
        si('Los mismos 20 gramos'),
        no('Más: hay más bebida', 'Hay más bebida, sí, pero el agua no trae jarabe. ¿De dónde saldría el extra?'),
      ], 'Con eso sale la cuenta de diluir.'),
      19: { antes: [{ solo: 'cero', di: 'Tres pasos: los gramos que hay, en cuántos litros quedan a 6 por litro, y resta el litro que ya había.' }] },
      20: q('Hierves un caldo y se evapora la mitad del agua. ¿Qué le pasa al sabor?', [
        no('Queda igual: la sal no se fue', 'La sal no se fue, cierto, pero el agua sí. ¿Ahora cada cucharada trae más o menos sal?'),
        si('Queda más salado'),
        no('Queda menos salado', 'Al hervir se va el vapor de agua, no la sal. ¿Qué queda más apretado?'),
      ]),
      21: { pistas: ['6 g en medio litro: ¿cuántos en uno entero?'] },
      22: q('A 20 °C caben 36 g de sal en 100 g de agua. Echas 50 g. ¿Qué pasa?', [
        no('Se disuelven todos, solo hay que revolver más', 'Revolver ayuda a que se disuelva rápido, no a que quepa más. Hay un tope.'),
        si('Se disuelven 36 y el resto queda en el fondo'),
        no('No se disuelve nada', 'Hasta el tope sí se disuelve. El problema es lo que pasa de ahí.'),
      ], 'Diluida, concentrada y saturada.'),
      23: { pistas: ['Con 200 g de agua cabe el doble que con 100 g.'] },
      24: {
        antes: [{ elige: 'Mezclas un litro a 10 g/L con otro litro a 4 g/L. ¿Qué concentración queda?', opciones: [
          no('14 g/L', 'Sumar daría más que la más concentrada. Mezclar con algo más clarito, ¿puede cargar más?'),
          si('7 g/L'),
          no('6 g/L', 'Restar no tiene sentido aquí. Suma los gramos y los litros por separado.'),
        ], bien: 'Las concentraciones no se suman. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como mezclar café cargado con café clarito: el resultado queda en medio, nunca más cargado que el más fuerte.' }],
      },
      25: { pistas: ['Saca los gramos de cada jarra antes de juntarlas.'] },
      26: q('Una olla de caldo tiene más sal que una taza. ¿Sabe más salada la olla?', [
        no('Sí: tiene más sal', 'Tiene más sal, pero también mucha más agua. ¿Qué compara la lengua en cada cucharada?'),
        si('No necesariamente: depende de la sal por litro'),
        no('No: la olla siempre sabe más suave', 'Una olla también puede quedar salada si le echas mucha. Lo que cuenta es la proporción.'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      28: q('Tres vasos: 10 g en 200 mL, 10 g en 500 mL y 30 g en 1 000 mL. ¿Cuál está más concentrado?', [
        no('El de 30 g', 'Tiene más polvo, pero también mucha más agua. Pasa los tres a gramos por litro.'),
        si('El de 10 g en 200 mL'),
        no('El de 10 g en 500 mL', 'Con más agua y el mismo polvo queda más clarito, no más cargado.'),
      ]),
      29: { pistas: ['Servir una parte no cambia la proporción.'] },
      30: { pistas: ['5 entre 4 da las ppm. Compáralo con el permitido.'] },
    },
    final: { elige: 'Para cerrar: le sirves a un paciente 250 mL de un suero de 9 g/L. ¿Qué concentración tiene lo que recibe?', opciones: [
      no('2.25 g/L: la cuarta parte', 'Eso son los gramos que recibe en total. La concentración es gramos entre litros: ¿cambió la proporción?'),
      si('9 g/L, la misma'),
      no('36 g/L', 'Servir menos no concentra. Sale soluto y agua por igual.'),
    ], bien: 'Soluto entre disolución, y al diluir los gramos no se pierden: ya mides una bebida.' },
    nota: 'En agua, un kilogramo es casi un litro; por eso las ppm se cambian por mg/L. La solubilidad de la sal, 36 g en 100 g de agua, es a 20 °C y cambia con la temperatura.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-1.js
// Clase con tutor de icf-cn-herencia-1 (genes y alelos, dominante y recesivo, cuadro de Punnett, dominancia incompleta,
// codominancia, herencia ligada al X, cruce de prueba). Errores previos reales: «dominante es lo más común», «en 4 hijos sale 1 exacto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-1'] = {
    saludo: 'Hoy vas a entender por qué te pareces a tu familia, cómo dos papás de ojos oscuros pueden tener un hijo de ojos claros y por qué el daltonismo es más común en hombres. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tienes 46 cromosomas. ¿De dónde salieron?', [
        no('Todos de tu madre, que te llevó adentro', 'Si fuera así, no te parecerías en nada a tu padre. ¿Te pareces?'),
        si('La mitad de tu madre y la mitad de tu padre'),
        no('Se formaron solos en tu cuerpo', 'Tus instrucciones tenían que venir de algún lado antes de que existieras.'),
      ], 'Vamos de lo grande a lo pequeño.'),
      3: q('La receta del color de los ojos viene en dos copias. ¿Tienen que ser iguales las dos?', [
        no('Sí, siempre son idénticas', 'Una vino de tu papá y otra de tu mamá. ¿Ellos tienen las mismas recetas?'),
        si('No, pueden ser versiones distintas'),
        no('No: una es del ojo izquierdo y otra del derecho', 'Las dos copias trabajan para los dos ojos. Lo que cambia es de quién vino cada una.'),
      ], 'Mira cómo llegan.'),
      5: q('En el tomate, una receta fabrica pigmento rojo y la otra está dañada. Una mata tiene una de cada una. ¿De qué color salen sus tomates?', [
        no('Amarillos, porque una está dañada', 'La receta dañada no fabrica nada, pero la otra sí funciona. ¿Alcanza con una?'),
        si('Rojos'),
        no('Naranjas, mezcla de los dos', 'No hay pigmento amarillo que mezclar: la dañada simplemente no hace nada.'),
      ], 'Mira cuál se nota.'),
      6: { pistas: ['Mientras quede una receta buena, se fabrica pigmento.'] },
      7: q('Una mata Cc y una CC dan tomates del mismo color. ¿Tienen las mismas letras?', [
        no('Sí, porque se ven iguales', 'Verse igual no es tener las mismas letras. Compáralas una por una.'),
        si('No, aunque se vean igual'),
        no('No, y por eso se ven distintas', 'Mira los tomates: ¿se ven distintos de verdad?'),
      ], 'Las letras y lo que se ve tienen nombres distintos.'),
      9: q('Una persona tiene dos alelos iguales, cc. ¿Es homocigota o heterocigota?', [
        no('Heterocigota, porque son recesivos', 'Esas palabras no hablan de dominante o recesivo. Hablan de si las dos copias coinciden.'),
        si('Homocigota'),
        no('Ninguna: eso solo aplica a los dominantes', 'Aplica a cualquier par. Fíjate solo si las dos letras son iguales o distintas.'),
      ], 'Dos palabras largas para una idea corta.'),
      10: { antes: [{ solo: 'cero', di: 'Homo quiere decir igual y hetero quiere decir diferente. Mira solo si las dos letras coinciden.' }] },
      11: {
        antes: [{ elige: 'Se cruzan dos maíces Pp. El morado (P) domina. ¿Qué parte de los hijos sale amarilla?', opciones: [
          no('Ninguno: los papás son morados', 'Cada papá esconde una p. ¿Qué pasa si los dos la entregan al mismo hijo?'),
          no('La mitad', 'La mitad sale con otro cruce. Aquí arma las cuatro combinaciones y cuenta las que no tienen P.'),
          si('Uno de cada cuatro'),
        ], bien: 'Ármalo en orden.' }],
        despues: [{ vamos: 11, otra: 'Es como lanzar dos monedas: cara-cara, cara-sello, sello-cara y sello-sello. Solo una de las cuatro trae dos sellos.' }],
      },
      12: q('Ahora se cruza un maíz Pp con uno pp. ¿Qué parte de los hijos sale amarilla?', [
        no('Uno de cada cuatro', 'Eso era con dos Pp. Ahora uno de los papás solo puede dar p.'),
        si('La mitad'),
        no('Todos', 'El papá Pp también puede dar P. ¿Ningún hijo la recibe?'),
      ], 'Llénalo igual que antes.'),
      13: { antes: [{ solo: 'cero', di: 'Para que todos salgan iguales, cada papá tiene que poder dar un solo tipo de alelo.' }] },
      14: q('Padre Bb y madre Bb. ¿Cuántas casillas tiene el cuadro?', [
        no('Dos, una por cada papá', 'Cada papá tiene dos opciones. Hay que juntar cada opción de uno con cada opción del otro.'),
        si('Cuatro'),
        no('Ocho, sumando todas las letras', 'Las casillas no son letras sueltas: son parejas, una letra de cada papá.'),
      ], 'Mira cómo se llena.'),
      15: { pistas: ['Uno da R o r; el otro, solo r.'] },
      16: { pistas: ['Para que aparezca lo recesivo, los dos tienen que poder dar la letra pequeña.', 'Y para que sea solo 1 de 4, los dos tienen que poder dar también la grande.'] },
      17: {
        antes: [{ elige: 'Dos papás Aa tienen cuatro hijos. ¿Cuántos salen con el rasgo recesivo?', opciones: [
          no('Exactamente uno', 'Uno de cuatro es lo que se espera en promedio. Con una moneda, ¿cuatro lanzamientos dan siempre dos caras?'),
          si('No se sabe: puede ser cualquier número'),
          no('Ninguno, porque los papás no lo muestran', 'Los dos esconden una a. Cada hijo puede recibirla de los dos.'),
        ], bien: 'Mira qué pasa con muchos nacimientos.' }],
        despues: [{ vamos: 17, otra: 'Si lanzas un dado seis veces, quizá no sale ningún seis. Si lo lanzas seiscientas, salen cerca de cien. La probabilidad se nota en lo grande.' }],
      },
      18: { pistas: ['La cuarta parte son recesivos y el resto dominantes.'] },
      19: q('Una flor roja RR se cruza con una blanca BB y ningún color domina. ¿Cómo salen las hijas?', [
        no('Rojas, porque el rojo es más fuerte', 'Aquí ningún alelo tapa al otro. ¿Qué pasa si los dos se notan a medias?'),
        no('La mitad rojas y la mitad blancas', 'Cada mamá da un solo tipo de alelo: todas las hijas tienen la misma pareja.'),
        si('Todas rosadas'),
      ], 'No siempre uno tapa al otro.'),
      20: { pistas: ['Para que salgan los tres colores, cada mamá tiene que poder dar los dos alelos.'] },
      21: q('Una persona hereda el alelo A de un papá y el B del otro. ¿Qué grupo de sangre tiene?', [
        no('A, porque A va primero', 'El orden del abecedario no decide nada. ¿Cuál de los dos tapa al otro?'),
        no('Una mezcla intermedia', 'Aquí no se mezclan: cada alelo pone su propia marca completa.'),
        si('AB'),
      ], 'Los dos se muestran completos.'),
      22: { pistas: ['A y B siempre se notan.', 'O solo se nota cuando está solo con otra O.'] },
      23: q('¿Quién decide si un bebé es niño o niña?', [
        no('La madre', 'Todos los óvulos llevan el mismo cromosoma sexual. ¿Puede ella cambiar algo?'),
        si('El espermatozoide del padre'),
        no('Los dos por igual', 'Uno de los dos siempre aporta lo mismo. Busca cuál reparte dos tipos.'),
      ], 'Mira los cromosomas sexuales.'),
      24: { pistas: ['La madre no tiene Y para dar.'] },
      25: {
        antes: [{ elige: 'El gen para distinguir colores está en el cromosoma X. ¿Por qué el daltonismo es más común en hombres?', opciones: [
          no('Porque los hombres se fijan menos en los colores', 'No es de costumbre: es de cromosomas. ¿Cuántos X tiene un hombre?'),
          si('Porque tienen un solo X, sin otra copia que tape'),
          no('Porque el cromosoma Y lo causa', 'El Y es pequeño y no lleva ese gen. El problema está en lo que le falta.'),
        ], bien: 'Mira a la portadora.' }],
        despues: [{ vamos: 25, otra: 'Es como llevar una llanta pinchada: si el carro trae repuesto, sigue andando; si no lo trae, se queda varado. Las mujeres traen repuesto.' }],
      },
      26: q('Madre portadora y padre que ve bien. ¿Pueden tener una hija daltónica?', [
        no('Sí, la mitad de las hijas', 'Cada hija recibe el X del padre. ¿Ese X trae el alelo bueno o el dañado?'),
        si('No'),
        no('Sí, todas', 'La madre esconde el alelo en uno solo de sus X. Y el padre ve bien.'),
      ], 'Mira hijas e hijos por separado.'),
      27: { antes: [{ solo: 'cero', di: 'Una hija recibe un X de cada uno. Para ser daltónica, los dos X que recibe tienen que traer d.' }] },
      28: {
        antes: [{ elige: 'Un conejo negro puede ser NN o Nn. ¿Cómo averiguas cuál es?', opciones: [
          no('Mirándolo bien de cerca', 'Por fuera los dos se ven iguales. Lo escondido solo se ve en sus crías.'),
          no('Cruzándolo con otro negro', 'Si el otro negro también es NN, nunca saldría una cría blanca. No aclara nada.'),
          si('Cruzándolo con uno blanco, nn'),
        ], bien: 'Mira el truco.' }],
        despues: [{ vamos: 28, otra: 'Es como probar si una caja trae una sorpresa escondida: si la abres junto a una caja vacía, cualquier cosa que aparezca vino de la primera.' }],
      },
      29: { pistas: ['Cada enana es tt: recibió una t de cada planta.'] },
      31: q('Tener seis dedos es un rasgo dominante. ¿Entonces es lo más común?', [
        no('Sí, lo dominante es lo que más gente tiene', 'Piensa cuánta gente conoces con seis dedos. ¿Dominante habla de cuántos lo tienen?'),
        si('No: dominante no quiere decir frecuente'),
        no('Sí, pero solo en algunos países', 'No depende del país. Dominante dice otra cosa: qué pasa con una sola copia.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      32: { pistas: ['Piensa qué significa «dominante».', 'Y qué puede entregar un papá Aa.'] },
      33: q('Dos moscas de alas largas tienen 300 hijas de alas largas y 100 de alas cortas. ¿Qué son los padres?', [
        no('AA y aa', 'Con esos padres, todas las hijas serían Aa y largas. ¿De dónde salen las cortas?'),
        si('Aa y Aa'),
        no('Los dos AA', 'Si ninguno tiene a, ninguna hija puede ser corta.'),
      ], 'Saca tu cuenta antes de leer opciones.'),
      34: { pistas: ['Con pocas crías, el azar pesa mucho.', 'Desconfía de las opciones que dicen «con total seguridad».'] },
      35: { antes: [{ solo: 'cero', di: 'La cría blanca es nn: cada letra n tuvo que venir de un papá distinto.' }] },
    },
    final: { elige: 'Para cerrar: dos papás de ojos oscuros (dominante) tienen un hijo de ojos claros (recesivo). ¿Cómo es posible?', opciones: [
      no('No es posible: tiene que ser adoptado', 'Recuerda las moscas de alas largas que tuvieron hijas cortas. ¿Qué escondían los padres?'),
      si('Los dos esconden un alelo de ojos claros'),
      no('El hijo cambió su gen al crecer', 'Los alelos se heredan al nacer, no cambian con los años.'),
    ], bien: 'Dos alelos, uno de cada papá, y un cuadro para contar: ya lees la herencia.' },
    nota: 'El color de los ojos real depende de varios genes; aquí se usa como si fuera uno solo para entender la idea. Las proporciones son lo esperado en promedio.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-2.js
// Clase con tutor de icf-cn-herencia-2 (reproducción asexual y sexual, gametos y cigoto, mitosis y meiosis, variedad,
// leer un experimento). Errores previos reales: «la mitosis hace óvulos», «el cigoto tiene la mitad», «los hermanos tienen el mismo ADN».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-2'] = {
    saludo: 'Hoy vas a entender por qué una sábila saca hijas idénticas, por qué tú no eres igual a tu hermano y cómo las células se dividen para crecer o para formar un hijo. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Una sábila saca hijuelos alrededor. ¿Cómo crees que son esos hijuelos comparados con ella?', [
        no('Una mezcla de ella con otra sábila', 'Para mezclar hacen falta dos. ¿Hubo otra sábila en el asunto?'),
        si('Iguales a ella'),
        no('Muy distintos, como hermanos', 'Los hermanos son distintos porque vienen de dos papás. ¿Aquí cuántos hay?'),
      ], 'Mira las dos maneras de tener hijos.'),
      3: q('Una bacteria se parte en dos. ¿Cómo son las dos bacterias nuevas?', [
        no('Distintas, para que haya variedad', 'Para que salgan distintas tendría que mezclar su ADN con otro. ¿Con quién?'),
        si('Copias con el mismo ADN'),
        no('Una vieja y una nueva, diferentes', 'Las dos salen de partir la misma célula con su ADN copiado. ¿Qué cambiaría?'),
      ], 'Hay varias maneras de copiarse.'),
      4: { pistas: ['Cada 20 minutos la cantidad se dobla.', 'Cuenta cuántas veces hay que doblar desde 1 hasta llegar a 16.'] },
      5: q('Una papa que echa brotes y un perro que tiene cachorros. ¿Qué cambia entre los dos?', [
        no('El tamaño de los hijos', 'El tamaño no es lo que importa aquí. Cuenta cuántos padres hacen falta en cada caso.'),
        si('Cuántos progenitores hay'),
        no('Nada: los dos se reproducen igual', 'La papa no necesita pareja; el perro sí. Eso cambia mucho cómo salen los hijos.'),
      ], 'Mira la idea central.'),
      7: q('Un espermatozoide entra al óvulo y sus núcleos se unen. ¿Cómo se llama la célula que resulta?', [
        no('Gameto', 'Gametos eran las dos células antes de unirse. ¿Y la que resulta de la unión?'),
        si('Cigoto'),
        no('Embrión', 'El embrión viene después, cuando esa célula ya se dividió muchas veces.'),
      ], 'Cada cosa tiene su nombre.'),
      9: {
        antes: [{ elige: 'Las células del tomate tienen 24 cromosomas. ¿Cuántos lleva cada gameto?', opciones: [
          no('24, todos', 'Si cada gameto trajera 24, el hijo tendría 48 y el nieto 96. ¿Puede seguir creciendo así?'),
          si('12'),
          no('48, el doble', 'Al unirse dos gametos, el número se junta. Si cada uno trae más, el hijo tendría muchísimos.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 9, otra: 'Es como armar un equipo con jugadores de dos colegios: si cada colegio manda el equipo completo, sobra gente. Cada uno manda la mitad y el equipo queda completo.' }],
      },
      10: { pistas: ['Los dos gametos juntos deben dar 26.'] },
      11: q('Te cortas un dedo y la piel se repara. ¿Cómo crees que son las células nuevas?', [
        no('Tienen la mitad de cromosomas', 'Si cada reparación partiera el número, la piel terminaría sin cromosomas. ¿Tiene sentido?'),
        si('Iguales a las de antes'),
        no('Son gametos que se volvieron piel', 'Los gametos sirven para tener hijos, no para cerrar heridas.'),
      ], 'Hay dos divisiones distintas.'),
      12: { pistas: ['El gameto lleva la mitad.', 'El cigoto junta dos gametos.'] },
      13: q('Una célula de 6 cromosomas hace mitosis. ¿Cuántos tiene cada hija?', [
        no('3', 'Eso pasa en la otra división. La mitosis sirve para crecer: ¿conviene que las hijas pierdan cromosomas?'),
        si('6'),
        no('12', 'La célula copia sus cromosomas, sí, pero después se los reparte entre dos hijas.'),
      ], 'Síguela paso a paso.'),
      14: { antes: [{ solo: 'cero', di: 'La mitosis hace copias fieles: dos hijas y cada una igual a la madre.' }] },
      15: {
        antes: [{ elige: 'La meiosis copia los cromosomas una vez. ¿Cuántas veces se divide?', opciones: [
          no('Una, como la mitosis', 'Con una copia y una sola división, las hijas quedarían con el número completo. Pero los gametos llevan la mitad.'),
          si('Dos'),
          no('Cuatro, porque salen cuatro células', 'Cuatro células salen de dividir y volver a dividir. ¿Cuántas veces hace falta partir para tener cuatro?'),
        ], bien: 'Mira cómo queda la mitad.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una baraja doble: la fotocopias, la repartes en dos montones y luego cada montón otra vez en dos. Cada montón final tiene la mitad de la baraja original.' }],
      },
      16: { pistas: ['Las dos divisiones tienen que completarse.'] },
      17: q('Dos hermanos tienen los mismos papás. ¿Recibieron los mismos cromosomas?', [
        no('Sí: los mismos papás dan lo mismo', 'Entonces todos los hermanos serían gemelos idénticos. ¿Lo son?'),
        si('No: cada uno recibió una combinación distinta'),
        no('Sí, pero se ven distintos por lo que comen', 'La comida influye un poco, pero las diferencias empiezan antes, en lo que heredaron.'),
      ], 'La meiosis también baraja.'),
      18: { pistas: ['Ve doblando: 2, 4, 8…', 'Cuenta cuántas veces doblaste hasta 32.'] },
      19: q('Un cultivo con todas las plantas clonadas y otro con plantas distintas. Llega una plaga nueva. ¿Cuál corre más riesgo?', [
        no('El de plantas distintas: son más débiles', 'Ser distintas no es ser débiles. Si una cae, ¿caen todas?'),
        si('El de plantas clonadas'),
        no('Igual los dos', 'Si todas son iguales y la plaga ataca a una, ¿qué les pasa a las demás?'),
      ], 'Mira por qué.'),
      21: q('Para probar si un abono hace crecer más, ¿para qué sirve el grupo sin abono?', [
        no('Para nada: sobra', 'Sin él, ¿con qué comparas el crecimiento del grupo abonado?'),
        si('Para comparar'),
        no('Para tener más plantas en el experimento', 'No es cuestión de número. Ese grupo cumple un papel distinto.'),
      ], 'Un experimento tiene cuatro piezas.'),
      22: { pistas: ['Lo que se cambia es lo que se quiere probar.', 'Lo que se mide es el resultado.'] },
      23: q('Una colonia pasa de 10 mil a 15 mil y luego de 15 mil a 21 mil. ¿En qué hora creció más en porcentaje?', [
        no('En la segunda: aumentó 6 mil', 'Seis mil es más bacterias, pero ¿comparado con cuántas había antes?'),
        si('En la primera'),
        no('Igual en las dos', 'Compara cada aumento con lo que había antes. ¿Da la misma fracción?'),
      ], 'Hazlo paso a paso.'),
      24: { pistas: ['Primero cuánto aumentó.', 'Compáralo con lo que había al comienzo.'] },
      25: q('Una célula de la piel de un gato tiene 38 cromosomas. ¿Cuántos lleva un gameto del gato?', [
        no('38', 'Ese número es de las células del cuerpo. Los gametos se forman con otra división.'),
        no('76', 'Duplicar es la trampa. ¿Qué división forma los gametos y qué hace con el número?'),
        si('19'),
      ], 'Cuenta en cada paso.'),
      26: { antes: [{ solo: 'cero', di: 'Aquí no todo salió normal: suma lo que trae cada gameto tal como viene.' }] },
      27: q('¿Qué división fabrica óvulos y espermatozoides?', [
        no('La mitosis', 'La mitosis deja el número completo. ¿Cuántos cromosomas debe llevar un gameto?'),
        si('La meiosis'),
        no('Las dos por igual', 'Una sirve para crecer y reparar; la otra para algo distinto.'),
      ], 'Hay cuatro confusiones típicas. Mira.'),
      28: { pistas: ['Recuerda qué división reduce el número.', 'Y qué pasa cuando dos gametos se juntan.'] },
      29: q('Un vivero propaga rosas solo con pedazos de tallo. ¿Las hijas tendrán flores de otro color?', [
        no('Sí, porque cada planta es distinta', 'Eso pasa cuando hay dos progenitores. ¿Cuántos hay en un esqueje?'),
        si('No: tienen el mismo ADN de la madre'),
        no('Sí, porque el suelo nuevo les cambia los genes', 'El suelo puede hacer la planta más grande o más chica, pero no reescribe su ADN.'),
      ], 'Decide primero el Sí o el No.'),
      30: { pistas: ['Sin pareja no hay mezcla.', 'Piensa qué puede salir mal al copiar el ADN.'] },
    },
    final: { elige: 'Para cerrar: una especie tiene 40 cromosomas en la piel. ¿Cuántos tienen su gameto y su cigoto?', opciones: [
      no('Gameto 40 y cigoto 80', 'Así el número se duplicaría en cada generación. ¿Qué evita eso?'),
      si('Gameto 20 y cigoto 40'),
      no('Gameto 20 y cigoto 20', 'El cigoto junta dos gametos. ¿Cuánto suman?'),
    ], bien: 'Copiar con mitosis, reducir y barajar con meiosis, y juntar en el cigoto: ya sigues la vida de una célula.' },
    nota: 'Las figuras muestran pocos cromosomas para que se vean. Las mutaciones y el intercambio de trozos son más complejos de lo que aquí se cuenta.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-3.js
// Clase con tutor de icf-cn-herencia-3 (variación, mutación, selección natural y artificial, adaptación, pruebas de la
// evolución). Errores previos reales: «el animal cambia para sobrevivir», «la mutación aparece porque hace falta», «venimos del chimpancé».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-3'] = {
    saludo: 'Hoy vas a entender cómo cambia una especie con el tiempo sin que nadie lo planee, y por qué un antibiótico mal tomado deja bacterias más difíciles. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un río hay peces grandes y pequeños. Llega una red de huecos grandes que atrapa a los grandes. Años después, ¿qué pasa?', [
        no('Los peces grandes se encogen para escapar', 'Un pez adulto no puede encogerse. ¿Quiénes quedan para tener crías?'),
        si('Hay más peces pequeños en el río'),
        no('Nada: la red no cambia la especie', 'La red no toca a los pequeños. ¿Quiénes dejan más hijos entonces?'),
      ], 'Mira el río.'),
      3: q('Un caracol pierde un pedazo de concha en un golpe. ¿Sus hijos nacen con la concha rota?', [
        no('Sí, porque lo heredan', 'Un golpe le rompió la concha, no le cambió el ADN. ¿Qué es lo que pasa a los hijos?'),
        si('No'),
        no('Solo algunos', 'Lo que se hereda va en el ADN de los óvulos y espermatozoides. ¿Un golpe llega hasta ahí?'),
      ], 'No todas las diferencias cuentan.'),
      5: q('Una mutación es un error al copiar el ADN. ¿Cuándo aparece?', [
        no('Cuando el animal la necesita', 'El ADN no sabe qué le conviene al animal. ¿Puede un error elegir a propósito?'),
        si('Al azar'),
        no('Solo cuando el ambiente cambia', 'Los errores al copiar ocurren todo el tiempo, haya cambio o no.'),
      ], 'Mira cómo se cuela un error.'),
      6: { pistas: ['Compara casilla por casilla, la de arriba con la de abajo.'] },
      7: {
        antes: [{ elige: 'Hay pocos escarabajos oscuros y muchos claros. Los pájaros ven mejor a los claros. ¿Qué cambia con las generaciones?', opciones: [
          no('Los claros se oscurecen para esconderse', 'Un escarabajo no cambia de color a voluntad. ¿Quiénes llegan vivos a tener crías?'),
          si('Hay cada vez más oscuros'),
          no('Los pájaros aprenden a cazar oscuros', 'Puede pasar después, pero mientras tanto, ¿a quiénes se comen más?'),
        ], bien: 'Mira la proporción.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un curso donde la profesora saca a quien llega tarde: nadie se volvió puntual de un día a otro, pero al final quedan más puntuales en el salón.' }],
      },
      9: q('En un pasto seco con aves, ¿qué pasa con los saltamontes pardos frente a los verdes?', [
        no('Se vuelven verdes para esconderse', 'Ningún saltamontes cambia de color en vida. ¿Cuáles ven más fácil las aves?'),
        si('Sobreviven más y dejan más crías'),
        no('Nada: todos sobreviven igual', 'En pasto seco, uno de los colores resalta. ¿Cuál se comen las aves?'),
      ], 'Son cuatro pasos.'),
      10: { antes: [{ solo: 'cero', di: 'Primero piensa en qué color de pasto se esconde mejor un saltamontes pardo.' }] },
      11: q('Una bacteria resistente al antibiótico, ¿apareció porque el antibiótico la obligó?', [
        no('Sí, se defendió cambiando su ADN', 'Las bacterias no eligen sus mutaciones. ¿Qué hace el antibiótico con las que no resisten?'),
        si('No: ya estaba y el antibiótico la escogió'),
        no('Sí, el antibiótico le pasó la resistencia', 'El antibiótico ataca, no regala genes. ¿Quién sobrevive al ataque?'),
      ], 'Primero la variación, después la selección.'),
      13: q('Una liebre blanca vive en la nieve. Si la llevas a un bosque sin nieve, ¿su color la ayuda?', [
        no('Sí, el blanco siempre ayuda', 'Sobre hojas cafés y verdes, ¿se esconde o resalta?'),
        si('No: ahí resalta y la ven'),
        no('Sí, porque se vuelve parda', 'Una liebre no cambia su color heredado por cambiar de lugar.'),
      ], 'Mira cómo depende del ambiente.'),
      14: { pistas: ['En pasto verde, ¿qué color se ve más?'] },
      15: q('¿Los humanos venimos del chimpancé?', [
        no('Sí, el chimpancé evolucionó en humano', 'Si fuera así, ¿por qué siguen existiendo chimpancés?'),
        si('No: los dos venimos de un antepasado común'),
        no('No: no tenemos nada en común', 'Compartimos muchísimo ADN y huesos. Eso apunta a un pariente compartido.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      16: { pistas: ['Desconfía de las frases con «para poder».'] },
      17: q('Un agricultor siembra solo semillas de sus tomates más grandes. Tras muchas cosechas, ¿qué pasa?', [
        no('Nada: el tamaño no se hereda', 'Si se hereda, al escoger siempre los grandes, ¿qué tamaño tendrán sus hijos?'),
        si('Casi todos sus tomates son grandes'),
        no('Los tomates pequeños se vuelven grandes', 'Ninguna mata pequeña crece de golpe. Lo que cambió fue quién se reprodujo.'),
      ], 'Ahora escoge una persona.'),
      19: q('Una bacteria se vuelve resistente en un hospital, en pocos años. ¿Sirve eso como prueba de la evolución?', [
        no('No: la evolución solo se ve en fósiles', 'Los fósiles son una prueba, pero no la única. ¿Se puede ver cambiar una población hoy?'),
        si('Sí: es evolución ocurriendo ahora'),
        no('No: las bacterias no evolucionan', 'Las bacterias tienen variación y herencia. ¿Qué les impide cambiar como población?'),
      ], 'Muchas pruebas apuntan a lo mismo.'),
      21: q('En unas capas de roca, ¿dónde están los fósiles más antiguos?', [
        no('Arriba, porque se ven primero', 'Las capas se depositan una encima de otra, como hojas en una pila. ¿Cuál cayó primero?'),
        si('Abajo'),
        no('En el medio', 'Piensa en una pila de periódicos viejos en la casa. ¿Dónde queda el más viejo?'),
      ], 'Léelas en orden.'),
      22: { pistas: ['La forma intermedia va entre el grupo del que viene y el grupo al que se parece.'] },
      23: {
        antes: [{ elige: 'Tu brazo, la aleta de una ballena y el ala de un murciélago se ven muy distintos. ¿Qué crees que tienen por dentro?', opciones: [
          no('Huesos totalmente distintos', 'Mira el orden: un hueso, luego dos, luego los dedos. ¿Se repite en los tres?'),
          si('Los mismos huesos en el mismo orden'),
          no('No tienen huesos parecidos: hacen cosas distintas', 'Sirven para cosas distintas, sí. Pero mira debajo de la piel.'),
        ], bien: 'Fíjate en los huesos, no en la forma.' }],
        despues: [{ vamos: 23, otra: 'Es como la misma casa en planos de tres arquitectos: uno hace cocina donde otro hace baño, pero las vigas van en el mismo sitio porque partieron del mismo plano.' }],
      },
      24: {
        antes: [{ elige: 'Se compara un gen en tres especies. A y B difieren en una letra; A y C, en cuatro. ¿Quién es más pariente de A?', opciones: [
          no('C, porque tiene más cambios', 'Más cambios quiere decir más tiempo separados. ¿Eso es cercanía?'),
          si('B'),
          no('Las dos igual: es el mismo gen', 'Es el mismo gen, pero no está escrito igual. Cuenta las diferencias.'),
        ], bien: 'Mira el ADN.' }],
        despues: [{ vamos: 24, otra: 'Es como una carta copiada a mano muchas veces: entre menos errores tienen dos copias, más cerca están de la misma copia original.' }],
      },
      25: { pistas: ['Compara cada fila con la primera, casilla por casilla.'] },
      26: q('La gráfica de peces pequeños sube y luego se aplana. ¿Por qué se aplana?', [
        no('Porque la red dejó de pescar', 'La red sigue igual. Si casi todos ya son pequeños, ¿cuánto más puede subir?'),
        si('Porque ya casi todos son pequeños'),
        no('Porque los peces dejaron de reproducirse', 'Siguen teniendo crías. Lo que pasa es que ya no queda mucho por cambiar.'),
      ], 'Mira dónde empieza y dónde se aplana.'),
      27: { antes: [{ solo: 'cero', di: 'Sin la red, pregúntate si ser pequeño sigue dando alguna ventaja.' }] },
      28: q('De 50 caracoles, 10 eran rayados. Tras llegar las aves quedan 8 rayados y 12 lisos. ¿Qué pasó con el porcentaje de rayados?', [
        no('Bajó, porque hay menos rayados', 'Hay menos, sí. Pero el grupo entero también se achicó. ¿Qué parte son ahora?'),
        si('Subió'),
        no('Quedó igual', 'Compara 10 de 50 con 8 de 20. ¿Son la misma fracción?'),
      ], 'Hazlo con el total de cada momento.'),
      29: { pistas: ['Primero suma para tener el total.'] },
      30: q('Hoy casi todos los colibríes de una isla tienen el pico largo. ¿Qué lo explica mejor?', [
        no('Se les estiró el pico de tanto buscar néctar', 'Lo que se estira en vida no llega al ADN de las crías.'),
        si('Los de pico largo comían mejor y dejaban más crías'),
        no('Decidieron tener el pico largo', 'Nadie decide sus genes. Busca la opción con variación y ventaja.'),
      ], 'Mira cómo caen las demás.'),
      31: { pistas: ['La resistencia ya existía en unas pocas antes del herbicida.'] },
    },
    final: { elige: 'Para cerrar: alguien toma un antibiótico solo dos días y lo deja. ¿Por qué eso es peligroso?', opciones: [
      no('Porque las bacterias aprenden a resistir', 'Las bacterias no aprenden. ¿Cuáles quedan vivas tras dos días de ataque?'),
      si('Porque sobreviven las más resistentes y se multiplican'),
      no('Porque el antibiótico se vuelve veneno', 'El antibiótico no cambia. Lo que cambia es la población de bacterias que queda.'),
    ], bien: 'Variación que ya existía, un ambiente que escoge y la herencia: así cambia una población.' },
    nota: 'Los ejemplos están simplificados: en la vida real la selección actúa sobre muchos rasgos a la vez y tarda muchas generaciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-indaga-1.js
// Clase con tutor de icf-cn-indaga-1 (observar, preguntar y probar; variables, control, hipótesis, informe y diseño).
// Antes de cada explicación va una predicción de la vida diaria; los errores son ideas previas reales sobre experimentar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-1'] = {
    saludo: 'Hoy vas a aprender a hacerle preguntas a la naturaleza y a montar una prueba justa para que te responda. Yo pregunto primero y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Un balón blando casi no rebota y uno bien inflado sube mucho. ¿Qué es lo primero que haría alguien curioso con eso?', [
        no('Decir que todos los balones rebotan igual', 'Acabas de ver dos rebotes distintos. ¿Cuadra decir que son iguales?'),
        si('Preguntarse si el aire cambia cuánto rebota y probarlo'),
        no('Comprar el balón más caro', 'Eso resuelve el partido, no la duda. ¿Qué quieres averiguar sobre el rebote?'),
      ], 'Así nace un experimento. Mira.'),
      3: q('Quieres saber si el abono hace crecer más a una planta. ¿Qué responde mejor la duda?', [
        no('Preguntarle al vendedor del abono', 'El vendedor tiene una opinión, y además le conviene. ¿Quién no puede mentirte aquí?'),
        no('Abonar una planta y ver si te parece bonita', '«Bonita» cambia según quién mire. ¿Cómo comparas sin depender del gusto?'),
        si('Dos plantas, solo una con abono, y medir cuánto crece cada una'),
      ], 'La naturaleza responde con medidas. Mira.'),
      5: q('Tres plántulas miden 4, 5 y 9 cm. Si quieres un solo número que las resuma a todas, ¿cuál sería?', [
        no('9 cm, la más alta', 'La más alta es solo una de tres. ¿Qué pasa con las otras dos en ese resumen?'),
        no('18 cm, la suma', 'Ninguna plántula mide 18. La suma junta todo, pero falta repartirla. ¿Entre cuántas?'),
        si('6 cm'),
      ], 'Ese resumen se llama promedio. Mira cómo sale.'),
      6: { antes: [{ solo: 'cero', di: 'El promedio se arma en dos pasos: primero **sumas** todas las medidas y después **repartes** la suma entre cuántas son.' }] },
      7: q('Dos vasos con el mismo hielo. A uno le echas sal y además lo pones al sol. Se derrite más rápido. ¿Qué puedes concluir?', [
        no('Que la sal derrite el hielo', 'También estaba al sol. ¿Cómo sabes que no fue el sol el que hizo el trabajo?'),
        no('Que el sol derrite el hielo', 'También tenía sal. Mira cuántas cosas distintas tenía ese vaso.'),
        si('No se sabe cuál de las dos fue'),
      ], 'Por eso se cambia solo una cosa. Mira.'),
      9: q('Riegas plantas con distinta cantidad de agua y mides cuánto crecen. ¿Cuál es la variable que tú cambias a propósito?', [
        no('Lo que crecen', 'El crecimiento lo lees después con la regla. ¿Qué decidiste tú antes de empezar?'),
        si('El agua'),
        no('La tierra de la maceta', 'La tierra la dejas igual para no confundirte. ¿Qué fue distinto en cada matera?'),
      ], 'Hay tres papeles en todo experimento. Míralos.'),
      10: { pistas: ['Pregunta a cada cosa: ¿la escogí yo antes, la leo después o la dejé igual?', 'Lo que se lee con el reloj es lo que depende; lo que eliges entre tres opciones es lo que cambias.'] },
      11: {
        antes: [{ elige: 'Un carro baja por rampas de 10, 20 y 30 cm y se mide lo lejos que rueda. ¿Qué papel tiene la distancia que rueda?', opciones: [
          no('Es lo que se cambia a propósito', 'La distancia no la escoges tú: sale sola al soltar el carro. ¿Qué escogiste antes?'),
          si('Es lo que se mide'),
          no('Es lo que se deja igual', 'Si quedara igual, no habría nada que comparar. Lo que se deja igual es el carrito y el piso.'),
        ], bien: 'Míralo armado paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en cocinar arroz: tú escoges cuánta agua echas, después miras cómo quedó, y usas siempre la misma olla para no confundirte.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Truco para repartir los papeles: lo que **escoges antes** de lanzar se cambia; lo que **lees después** se mide; lo que no debe estorbar se deja igual.' }] },
      13: q('¿Cuál de estas frases es una hipótesis, algo que los datos podrían desmentir?', [
        no('«Las plantas de sombra son las más bonitas»', 'Eso es un gusto: ninguna regla mide lo bonito. ¿Cómo la tumbarías con datos?'),
        si('«Con más luz, la planta crecerá más»'),
        no('«¿La luz influye en las plantas?»', 'Esa todavía pregunta, no responde. Una hipótesis se arriesga a decir qué pasará.'),
      ], 'La buena se arriesga. Mira las tres.'),
      15: q('En un informe sobre clavos que se oxidan, «el clavo con sal tuvo óxido en 3 días» es…', [
        no('La hipótesis', 'La hipótesis se escribe antes de probar, en futuro. Esta frase ya trae lo que pasó.'),
        si('Un resultado'),
        no('La pregunta', 'Una pregunta todavía no afirma nada y lleva signos. Esta da una medida.'),
      ], 'Cada parte del informe tiene su momento. Míralas.'),
      16: { pistas: ['Busca primero los signos de pregunta y el verbo en futuro: esas dos salen rápido.', 'Entre las que quedan, la que trae un número es lo medido; la otra resume lo que se vio.'] },
      17: q('Un informe dice: «la cocina era la misma para todos los aguacates». Alguien afirma que estaban en cocinas distintas. ¿Qué haces?', [
        no('Le crees: puede que sí', 'Hay una oración escrita que habla justo de eso. ¿Qué dice?'),
        si('Lo desmientes con esa oración del informe'),
        no('Dices que no se puede saber', 'Sí se puede: el informe trata ese tema. Busca la palabra clave «cocina».'),
      ], 'Desmentir es señalar lo escrito. Mira cómo.'),
      19: {
        antes: [{ elige: 'Solo hay una planta con abono y creció 10 cm. ¿Ya sabes si el abono sirvió?', opciones: [
          no('Sí, 10 cm es mucho', '¿Mucho comparado con qué? Sin otra planta al lado, no sabes cuánto habría crecido igual.'),
          no('Sí, si el abono es bueno', 'Que la marca sea buena es una opinión. Los datos tienen que mostrarlo.'),
          si('No, falta una planta sin abono para comparar'),
        ], bien: 'Esa planta de comparación tiene nombre. Mira.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un estudiante mejoró con tutorías: necesitas ver a uno parecido que no las tomó. Si no, no sabes si habría mejorado igual.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'El control se parece en **todo** al grupo que recibe lo que se prueba. La única diferencia es que a él no se lo dan.' }] },
      21: q('Una tabla dice: rampa de 10, 20 y 30 cm, el carro rodó 40, 80 y 120 cm. ¿Se puede afirmar que un carro más pesado llega más lejos?', [
        no('Sí, se deduce de la tabla', 'Deducir es unir datos que están ahí. ¿En la tabla aparece el peso por algún lado?'),
        no('Sí, lo dice la tabla', 'Revisa las columnas: altura y distancia. Ninguna habla de peso.'),
        si('No, el peso nunca se cambió'),
      ], 'Hay tres escalones: lo dice, se deduce o no se sabe. Mira.'),
      22: { pistas: ['Para cada frase, pregunta: ¿está escrita tal cual, sale de comparar 5 con 1, o habla de algo que nadie probó?'] },
      23: q('Conclusión: «con más aire, el balón rebota más». Dato: el balón se compró un lunes. ¿Qué hace ese dato?', [
        no('La apoya', 'Imagina que es cierto: ¿te hace creer más que el aire cambia el rebote?'),
        no('La debilita', 'Imagina que es cierto: ¿te hace dudar del aire? El día de compra no toca ese tema.'),
        si('No pesa: no habla ni del aire ni del rebote'),
      ], 'Cada dato se pesa como en una balanza. Mira.'),
      24: { pistas: ['Supón que el dato es verdad. ¿Te hace creer más, menos o igual en la conclusión?'] },
      25: {
        antes: [{ elige: 'Pruebas si el piso cambia lo que rueda un carrito. Cada piso se prueba una vez. ¿Qué arriesgas?', opciones: [
          no('Nada: una prueba basta', 'Un empujón sin querer puede dañar esa única prueba. ¿Cómo lo notarías?'),
          si('Que una prueba rara te engañe sin que lo notes'),
          no('Que se gaste el carrito', 'El carrito aguanta. El problema es creerle a un solo resultado que pudo salir raro.'),
        ], bien: 'Por eso el plan incluye repetir. Mira.' }],
        despues: [{ vamos: 25, otra: 'Si tiras una moneda una vez y sale cara, no concluyes que siempre sale cara. Repetir es lo que separa la regla de la casualidad.' }],
      },
      26: { pistas: ['Lo que escoges distinto es el tamaño; ¿qué lees con el cronómetro?', 'Lo que no debe estorbar es desde dónde los sueltas.'] },
      27: q('Para probar la bolsa de papel en aguacates, metes los de bolsa en el horno apagado y los otros en la nevera. ¿Qué falla?', [
        no('Nada: uno tiene bolsa y otro no', 'Revisa también dónde quedó cada grupo. ¿Solo la bolsa es distinta?'),
        si('Cambian dos cosas: la bolsa y el lugar'),
        no('Que deberían ser todos con bolsa', 'Si todos tuvieran bolsa, no habría con qué comparar. Ese es otro error.'),
      ], 'Hay tres errores que dañan una prueba. Míralos.'),
      29: q('Pregunta: ¿la tapa evita que el agua se evapore? ¿Qué diseño la responde?', [
        no('Un vaso con tapa al sol y otro sin tapa a la sombra', 'Ahí cambian la tapa y el sol a la vez. ¿Cuál de las dos explicaría la diferencia?'),
        no('Un solo vaso con tapa', 'Sin un vaso sin tapa al lado, ¿cómo sabes cuánto se habría evaporado sin ella?'),
        si('Dos vasos iguales en el mismo sitio, uno con tapa y otro sin'),
      ], 'Así se descartan las trampas. Mira.'),
      30: { antes: [{ solo: 'cero', di: 'Para cada diseño, cuenta qué es distinto entre los grupos. Si hay más de una cosa, o no hay grupo para comparar, descártalo.' }] },
    },
    final: { elige: 'Para cerrar: quieres saber si la música hace que tu perro coma más. ¿Qué plan responde de verdad?', opciones: [
      no('Ponerle música un día y ver si comió mucho', 'Un solo día y sin comparar. ¿Mucho comparado con qué?'),
      si('Varios días con y sin música, misma comida y misma hora, y medir cuánto come'),
      no('Ponerle música y cambiarle la comida por una más rica', 'Si come más, ¿fue la música o la comida rica? Cambiaste dos cosas.'),
    ], bien: 'Una sola cosa cambia, hay con qué comparar, se repite y se mide. Eso es investigar.' },
    nota: 'Los experimentos de la lección son sencillos y caseros. En la ciencia real también se cuidan el tamaño de la muestra y el azar, que aquí solo se asoman con «repetir y promediar».',
  };
})();
;
//#archivo js/tutor-icf-cn-indaga-2.js
// Clase con tutor de icf-cn-indaga-2 (leer datos: influye o no, tendencias, conclusiones, repetir, aislar, causa y predicción).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al concluir con datos.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-2'] = {
    saludo: 'Hoy vas a leer datos como lo hace un científico: qué influye, hacia dónde van y qué se puede decir sin inventar. Primero predices, luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Llenas un balde con baldes de tres colores y tarda 40, 40 y 40 segundos. ¿Qué te dice eso del color?', [
        no('Que influye mucho', 'Si influyera, al cambiar el color cambiaría el tiempo. ¿Cambió?'),
        si('Que no influye en el llenado'),
        no('Que hay que repetir con más colores para saber algo', 'Repetir nunca sobra, pero con estos datos ya se ve algo claro. ¿Se movió el tiempo?'),
      ], 'Ahora mira qué pasa con la llave.'),
      2: { antes: [{ solo: 'cero', di: 'Lee cada lista de izquierda a derecha, como una historia: ¿los números van creciendo, bajando o se quedan quietos?' }] },
      3: q('Un amigo anota: «el agua al sol estaba fresca». ¿Eso es un dato con el que se pueda comparar?', [
        no('Sí, dice cómo estaba el agua', '«Fresca» para ti puede ser «tibia» para otro. ¿Con qué número la comparas después?'),
        si('No: le falta un número con su unidad, como 18 °C'),
        no('Sí, si lo dice un experto', 'Aunque lo diga un experto, sin número no puedes saber cuánto cambió a los cinco minutos.'),
      ], 'Mira cómo nacen los datos en una tabla.'),
      5: q('Una torre de 3 bloques pasa a tener 12. ¿Cuántas veces creció?', [
        no('9 veces', 'Restar dice cuántos bloques más hay, no cuántas veces cabe la torre vieja en la nueva.'),
        si('4 veces'),
        no('3 veces', 'Prueba: 3 torres de 3 bloques, ¿cuántos bloques dan? Compara con 12.'),
      ], 'Para eso hay palabras: duplicar, triplicar, cuadruplicar.'),
      7: q('Con 1, 2, 3 y 4 cucharadas de sal, el hielo tarda 40, 34, 28 y 22 minutos. ¿Cuánto tardaría con 5?', [
        no('Cero: ya no se forma hielo', 'La lista baja de a poco, no se desploma. ¿Cuánto baja en cada cucharada?'),
        si('Unos 16 minutos'),
        no('22 minutos: ya no baja más', 'Nada en los datos dice que se detenga. ¿Qué ha pasado en cada paso hasta ahora?'),
      ], 'Mira la tendencia y cuánto baja en cada paso.'),
      8: { pistas: ['Mira cuánto baja de 48 a 40 y de 40 a 32.', 'Si baja lo mismo una vez más, resta ese mismo número a 32.'] },
      9: {
        antes: [{ elige: 'En un reloj de arena, con 50, 100 y 150 g tarda 15, 30 y 45 s. ¿Cuántas veces creció el tiempo de la primera a la última?', opciones: [
          no('30 veces', 'Restar 45 − 15 dice cuántos segundos más, no cuántas veces. Divide el nuevo entre el viejo.'),
          no('100 veces', 'Esos 100 son gramos de diferencia en la arena. Aquí preguntamos por el tiempo.'),
          si('El triple'),
        ], bien: 'Cada serie se lee por separado. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como dos termómetros en dos cuartos: cada uno te cuenta su historia. No mezclas las lecturas de uno con las del otro.' }],
      },
      10: { pistas: ['Divide 600 entre 200 para el agua, y aparte 8 entre 4 para el tiempo.', 'Si las dos divisiones dan distinto, el tiempo crece, pero no al mismo ritmo que el agua.'] },
      11: q('Probaron veinte pilas de una marca y duraron 9 horas. ¿Qué conclusión no dice de más?', [
        no('Todas las pilas del mundo duran 9 horas', '¿Probaron pilas de otras marcas? Cuidado con «todas».'),
        si('Esas pilas de esa marca duraron 9 horas'),
        no('Duran 9 horas porque tienen buen material', 'Nadie investigó el material. Esa causa salió de la imaginación, no de los datos.'),
      ], 'Ojo con «todos», «siempre» y «porque».'),
      13: q('Antes de medir, alguien dice: «la arena gruesa tardará más». ¿Qué clase de oración es?', [
        no('Un dato', 'Un dato se lee en el cronómetro después de medir. ¿Ya midieron?'),
        no('Una conclusión', 'La conclusión llega al final, mirando lo medido. Esta se dijo antes.'),
        si('Una hipótesis'),
      ], 'Se distinguen por cuándo se dijo cada una.'),
      14: { antes: [{ solo: 'cero', di: 'Pista de palabras: «debería» o «tardará» suenan a hipótesis; un número con unidad es dato; una idea general que junta todo es conclusión.' }] },
      15: q('Quieres saber si la hora cambia la sombra de un palo. ¿Qué va justo antes de medir?', [
        no('Concluir', 'No puedes concluir sobre medidas que aún no tienes.'),
        si('Diseñar: mismo palo, mismo sitio, varias horas'),
        no('Escribir la pregunta otra vez', 'La pregunta ya está. Ahora falta decidir cómo vas a medir sin que nada estorbe.'),
      ], 'Cada paso necesita lo que dejó el anterior. Mira el orden.'),
      17: q('Mateo dice: «en el reloj de arena nada influye». ¿Qué frase lo desmiente?', [
        no('«Con 50 g tardó 15 s»', 'Un dato suelto no compara nada. ¿Contra qué lo pones para ver un cambio?'),
        si('«Con más arena, siempre tardó más»'),
        no('«Nada influye en el reloj»', 'Eso repite lo de Mateo. Necesitas algo que muestre lo contrario.'),
      ], 'Basta una variable que mueva el resultado. Mira.'),
      19: q('Cronometras cuatro veces lo mismo: 5.1, 4.9, 5.0 y 9.2 segundos. ¿Qué haces con el 9.2?', [
        no('Lo uso, porque también lo medí', 'Medirlo no lo hace confiable. ¿Se parece a los otros tres?'),
        si('Lo reviso o repito: algo pasó al medirlo'),
        no('Me quedo solo con él: es el más grande', 'Lo grande no es lo correcto. Tres medidas cuentan otra historia.'),
      ], 'Repetir destapa los errores. Mira.'),
      21: {
        antes: [{ elige: 'Quieres probar solo si el grosor de la arena cambia el tiempo. Un par usa arena fina con hueco chico y gruesa con hueco grande. ¿Sirve?', opciones: [
          no('Sí: la arena es distinta', 'También es distinto el hueco. Si cambia el tiempo, ¿a cuál de las dos le echas la culpa?'),
          si('No: cambian dos cosas'),
          no('Sí, si se repite muchas veces', 'Repetir no arregla una prueba que mezcla dos causas. Repetirías la misma confusión.'),
        ], bien: 'Mira cómo se cuenta lo que cambia en cada par.' }],
        despues: [{ vamos: 21, otra: 'Es como saber si unos zapatos nuevos te hacen correr más rápido: si además cambias de pista, ya no sabes si fueron los zapatos.' }],
      },
      22: { pistas: ['En cada prueba, haz una lista corta de lo que cambia además de la hora.', 'Sirven las que solo tienen una cosa en esa lista.'] },
      23: q('En invierno se venden más botas y también hay más gripas. ¿Las botas causan la gripa?', [
        no('Sí: suben juntas', 'Subir juntas no prueba que una empuje a la otra. ¿Hay algo que mueva a las dos?'),
        si('No: el invierno mueve a las dos'),
        no('Sí, si se repite cada año', 'Aunque pase cada año, sigue faltando el experimento que cambie solo las botas.'),
      ], 'Ir juntos no es causar. Mira.'),
      24: { antes: [{ solo: 'cero', di: 'Cuando dos cosas van juntas, lo único seguro es justo eso: que van juntas. Decir «causa» pide un experimento donde cambie una sola cosa.' }] },
      25: {
        antes: [{ elige: 'Un tanque tenía 15 L y sube a 19, 23 y 27 en los minutos 1, 2 y 3. ¿Cuántos litros tendrá en el minuto 6?', opciones: [
          no('54 litros: el doble de 27', 'Doblar sirve si lo de antes también se dobló. ¿15 a 27 es el doble?'),
          si('39 litros'),
          no('33 litros', 'Solo sumaste 6 a 27. Pero sube 4 por minuto, y faltan tres minutos más.'),
        ], bien: 'Míralo paso a paso, y ojo con el límite.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una alcancía donde metes la misma moneda cada día: lo que tienes es lo del principio más los días por la moneda. Hasta que se llena.' }],
      },
      26: { pistas: ['Primero mira cuánto pierde en 4 horas: 4 veces lo de una hora.', 'Para saber cuánto dura, pregunta cuántas veces caben 2 cm en 18 cm.'] },
      27: q('Una máquina llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s. ¿Cuánto tarda con 15 botellas?', [
        no('24 s: de 9 a 15 sumo 6', 'Sumar 6 segundos sería como si cada botella tardara 1 s. ¿Cuánto tarda cada botella aquí?'),
        si('30 s'),
        no('21 s', 'Sumaste 3 a 18 como si siempre subiera de a 3. Fíjate cuántas botellas más hay y cuánto pide cada una.'),
      ], 'Proporcional quiere decir que todo crece las mismas veces.'),
      28: { pistas: ['¿Cuántas veces cabe 5 L en 20 L? Haz crecer los minutos igual.'] },
      29: q('Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', [
        no('12 000 pesos', 'Así pagarías 4 cuadernos, no 8. ¿Cuántas veces creció la cantidad?'),
        si('24 000 pesos'),
        no('14 000 pesos', 'Sumar 8 000 no cuadra con el precio de cada cuaderno. Mira cuánto vale uno.'),
      ], 'Ese es uno de tres errores frecuentes. Míralos.'),
      31: q('Vasos con 50, 100 y 150 mL al sol bajaron 4, 4 y 4 mL en una hora. ¿Qué conclusión apoyan los datos?', [
        no('El vaso con más agua pierde más', 'Suena lógico, pero mira los datos: ¿alguno perdió más?'),
        no('Siempre se pierden 4 mL por hora', '¿Se midió más de una hora, o en otros días? Ojo con «siempre».'),
        si('En esa hora, los tres vasos perdieron lo mismo'),
      ], 'Así se cazan las trampas del examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de leer las opciones, describe la tabla con tus palabras. Después busca la opción que diga eso y nada más.' }] },
    },
    final: { elige: 'Para cerrar: con 1, 2 y 3 vasos de agua por día, un frijol creció 2, 4 y 6 cm en una semana. ¿Qué se puede decir?', opciones: [
      no('Con 10 vasos crecerá 20 cm', 'Nadie probó 10 vasos, y las plantas también se ahogan. ¿Hasta dónde vale la tendencia?'),
      si('En esa semana, con más agua creció más'),
      no('El agua es lo único que hace crecer al frijol', 'La luz y la tierra no se probaron. «Lo único» dice mucho más de lo medido.'),
    ], bien: 'Leer la serie, ver la tendencia y no decir más que los datos: así se concluye.' },
    nota: 'Los datos de las figuras son redondos y parejos para que la idea se vea. En la vida real las medidas bailan un poco y por eso se repiten y promedian.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-1.js
// Clase con tutor de icf-cn-materia-1 (partículas, estados, cambios físicos y químicos, tramo plano y densidad). Las preguntas
// parten de ideas previas reales: «al calentar las partículas crecen», «lo evaporado desaparece», «lo pesado se hunde».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-1'] = {
    saludo: 'Hoy vas a entender por qué un tronco enorme flota, por qué el agua que hierve no se calienta más y a dónde se va el charco que se seca.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un globo grande inflado y una moneda pequeña. ¿Qué crees que tiene más espacio ocupado?', [
        no('La moneda, porque pesa más', 'Pesar más habla de la masa, no del espacio. ¿Cuál ocupa más lugar en la mesa?'),
        si('El globo'),
        no('Ocupan lo mismo si pesan igual', 'Una almohada y un ladrillo pueden pesar igual y ocupar muy distinto.'),
      ], 'Son medidas distintas. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un cm³ ocupa lo mismo que un mL. Lo que mete la piedra se suma a lo que ya había.' }] },
      2: { pistas: ['Mira la unidad que acompaña a cada número.'] },
      3: q('Echas una gota de tinta en agua quieta y nadie revuelve. ¿Qué crees que pasa?', [
        no('Se queda donde cayó', 'Si las partículas estuvieran quietas, sí. Pero ¿has visto cómo se riega un olor en la casa?'),
        si('Se riega sola'),
        no('Desaparece', 'La tinta sigue ahí: el agua se tiñe. Solo se repartió.'),
      ], 'Las partículas nunca se quedan quietas.'),
      4: { pistas: ['El aire infla una bomba: ocupa espacio. ¿Cuál de la lista no llena nada ni tiene masa?'] },
      5: {
        antes: [{ elige: 'Calientas un trozo de hielo hasta volverlo vapor. ¿Qué crees que les pasa a sus partículas?', opciones: [
          no('Se hacen más grandes', 'Si crecieran, cada gota de vapor sería una partícula gigante. Lo que cambia es otra cosa.'),
          si('Se separan y se mueven más'),
          no('Desaparecen poco a poco', 'Si enfrías el vapor vuelve a ser agua. ¿De dónde saldría, si hubieran desaparecido?'),
        ], bien: 'Míralo con las doce partículas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un salón: en clase, todos sentados (sólido); en el recreo, caminando entre puestos (líquido); a la salida, cada uno por su lado (gas). Las personas son las mismas.' }],
      },
      6: { pistas: ['Las partículas siguen siendo las mismas: ¿se juntan o se separan al enfriar?'] },
      7: q('Echas leche de una caja a un vaso. ¿Qué crees que pasa con su forma?', [
        no('Conserva la forma de la caja', 'Eso hace un sólido, como un ladrillo. ¿La leche se queda como un cubo?'),
        si('Toma la forma del vaso'),
        no('Llena todo el cuarto', 'Eso hace un gas. La leche se queda abajo, en el vaso.'),
      ]),
      8: { pistas: ['Pregunta cuál conserva forma, cuál toma la del recipiente y cuál lo llena todo.'] },
      9: q('Rompes un vidrio en mil pedazos. ¿Qué clase de cambio crees que es?', [
        no('Químico: quedó totalmente distinto', 'Se ve distinto, pero cada pedazo ¿sigue siendo vidrio?'),
        si('Físico: sigue siendo vidrio'),
        no('No es un cambio', 'Algo sí cambió: la forma. La pregunta es si cambió la sustancia.'),
      ], 'No basta con que se vea distinto. Mira.'),
      10: { pistas: ['En cada caso pregunta: ¿al final hay una sustancia nueva o solo otra forma?'] },
      11: {
        antes: [{ elige: 'Calientas hielo a 0 °C y se está derritiendo. ¿Qué crees que hace el termómetro mientras quede hielo?', opciones: [
          no('Sigue subiendo parejo', 'La llama da energía, sí. Pero ¿en qué se gasta mientras el hielo se suelta?'),
          si('Se queda en 0 °C'),
          no('Baja, porque el hielo enfría', 'La llama está dando energía todo el tiempo. ¿Bajaría?'),
        ], bien: 'Ese es el tramo plano. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como pagar una deuda: mientras sigas abonando, tu saldo no sube. Solo cuando terminas de pagar, el dinero empieza a juntarse.' }],
      },
      12: { pistas: ['Todavía hay hielo por derretir. ¿En qué se gasta la energía primero?'] },
      13: { pistas: ['Mira el tramo donde la línea queda plana en 0 °C.'] },
      14: q('«El charco se secó. Para evaporarse, el agua tomó energía del sol.» ¿Cuál oración crees que dice por qué?', [
        no('La primera', 'Esa solo cuenta lo que pasó. Pregúntale «¿por qué?» y mira si responde.'),
        si('La segunda'),
        no('Ninguna, las dos son datos', 'Una de las dos usa «para» y habla de energía: eso suena a causa.'),
      ]),
      15: { pistas: ['Descarta lo que solo cuenta qué se hizo o cómo se veía.'] },
      16: {
        antes: [{ elige: 'Un tronco de 100 kg flota en el río y una moneda se hunde. ¿Qué crees que decide si algo flota?', opciones: [
          no('Lo que pesa: lo liviano flota', 'El tronco pesa mucho más que la moneda y flota. ¿Entonces?'),
          si('Cuánta masa hay en cada pedacito de espacio'),
          no('El tamaño: lo grande flota', 'Un bloque grande de hierro se hunde. El tamaño solo no basta.'),
        ], bien: 'Eso es la densidad.' }],
        despues: [{ vamos: 16, otra: 'Piensa en dos buses del mismo tamaño: uno lleno de gente apretada y otro casi vacío. El apretado es el denso, aunque los dos ocupen lo mismo.' }],
      },
      17: { pistas: ['Divide 120 entre 150 y compara con 1.'] },
      18: { antes: [{ solo: 'cero', di: 'Si queda hundido justo la mitad, su densidad es la mitad de la del agua: 0.5. Busca qué volumen lo logra con 100 g.' }] },
      19: { pistas: ['Con 100 cm³, ¿desde cuántos gramos la densidad pasa de 1?'] },
      20: q('En 10 cm³ la miel tiene 14 g y el agua 10 g. ¿Qué frase crees que se ajusta a los datos?', [
        no('La miel ocupa más espacio', 'Los dos ocupan 10 cm³: el volumen es el mismo. Mira los gramos.'),
        si('La miel es más densa'),
        no('Son igual de densas', 'Mismo volumen y distinta masa. ¿Puede dar la misma densidad?'),
      ]),
      21: { pistas: ['Resta las temperaturas y compara los gramos de los dos líquidos.'] },
      22: q('La ropa se seca al sol sin que el agua llegue a 100 °C. ¿Qué crees que pasó?', [
        no('El agua hirvió en la tela', 'Hervir necesita llegar a 100 °C a nivel del mar. ¿Tu ropa estaba a esa temperatura?'),
        si('El agua se evaporó por la superficie'),
        no('El agua desapareció', 'El agua no se destruye: pasó a algún lado. ¿A dónde?'),
      ], 'Evaporar y hervir no son lo mismo. Mira.'),
      23: { pistas: ['La tarde estaba fresca, lejos de 100 °C, y las partículas no se destruyen.'] },
      24: q('Dos jeringas tapadas, una con aire y otra con agua. Empujas el émbolo. ¿Cuál crees que se deja apretar?', [
        no('La de agua, porque es líquida', 'En el agua las partículas ya están muy juntas. ¿Queda espacio para apretarlas?'),
        si('La de aire'),
        no('Las dos igual', 'Recuerda cuánto espacio hay entre las partículas de un gas y de un líquido.'),
      ]),
      25: { pistas: ['Busca el hecho que no puede ser cierto al mismo tiempo que la frase.'] },
      26: q('Una vela tiene 45 g y ocupa 50 cm³. ¿Crees que flota en el agua?', [
        no('No, porque 45 g es bastante', 'No importa solo la masa. Reparte los gramos entre los cubitos y compara con el agua.'),
        si('Sí, porque su densidad es menor que 1'),
        no('No, porque ocupa más de 1 cm³', 'Casi todo ocupa más de 1 cm³. Lo que cuenta es cuánto le toca a cada cubito.'),
      ]),
      27: { pistas: ['Cada uno de los 40 cubitos debe recibir 2 gramos.'] },
      28: q('Calientas un frasco bien tapado con aire adentro. ¿Qué crees que pasa con su masa?', [
        no('Aumenta: el aire caliente tiene más materia', 'Si nada entra ni sale, ¿de dónde saldría más materia?'),
        si('Se queda igual'),
        no('Disminuye: el aire caliente pesa menos', 'Está tapado. El aire se mueve más, pero no se escapa.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      29: { pistas: ['Revisa si algo entra o sale y qué les pasa de verdad a las partículas.'] },
      30: q('El agua ya está hirviendo y subes la llama. ¿Qué crees que pasa con su temperatura?', [
        no('Sube, porque hay más fuego', 'Recuerda el tramo plano: mientras cambia de estado, la energía se va en otra cosa.'),
        si('Se queda igual, hierve más rápido'),
        no('Baja, porque sale mucho vapor', 'La llama está dando energía. No tiene por qué enfriarse.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      31: { pistas: ['Revisa dónde empieza, si tiene los dos tramos planos y si se queda en 100 mientras hierve.'] },
      32: { antes: [{ solo: 'cero', di: 'En un páramo el aire presiona menos. Recuerda qué pasa entonces con la temperatura a la que hierve el agua.' }] },
      33: { pistas: ['Divide 40 entre 50.'] },
    },
    final: { elige: 'Para cerrar: echas aceite en agua y queda flotando encima. ¿Qué te dice eso?', opciones: [
      no('Que el aceite tiene menos masa en total', 'Puedes echar mucho aceite y sigue arriba. No es la masa total.'),
      si('Que el aceite es menos denso que el agua'),
      no('Que el aceite es un gas', 'El aceite se queda en el vaso y toma su forma. ¿Qué estado es ese?'),
    ], bien: 'Partículas que se mueven, cambios físicos y químicos, tramo plano y densidad: ya lees la materia.' },
    nota: 'Las partículas se dibujan como bolitas: es un modelo. El agua es especial porque al congelarse ocupa un poco más, al revés que casi todo.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-2.js
// Clase con tutor de icf-cn-materia-2 (sustancias puras, mezclas, métodos de separación, orden de los pasos y porcentaje).
// Las preguntas parten de ideas previas reales: «lo parejo es puro», «todo metal se pega al imán», «el filtro atrapa lo disuelto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-2'] = {
    saludo: 'Hoy vas a pensar como alguien que separa cosas revueltas: arena, sal, aceite y agua. La clave siempre es una sola pregunta: ¿en qué se diferencian?',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Acercas un imán a una puntilla y a un palito de madera. ¿Qué crees que pasa?', [
        no('Atrae a los dos', 'Si atrajera todo, un imán de nevera recogería papeles. ¿Qué tiene la puntilla que la madera no?'),
        si('Atrae la puntilla y no la madera'),
        no('No atrae a ninguno', 'Has visto imanes recoger clavos y alfileres. Algo de aquí sí responde.'),
      ], 'Esa es una seña para separar. Hay más.'),
      1: { antes: [{ solo: 'cero', di: 'Al mezclar, nada se crea ni se pierde. La balanza marca lo que pesaba cada cosa por separado, junto.' }] },
      2: { pistas: ['Imagina cada cosa cerca de un imán y dentro de un vaso con agua.'] },
      3: q('El agua con sal se ve igual que el agua sola. ¿Crees que es una sustancia pura?', [
        no('Sí: si se ve parejo, es puro', 'Pruébala: sabe salada. ¿Cuántas sustancias hay ahí?'),
        si('No: es una mezcla que se ve pareja'),
        no('Sí, porque la sal desapareció', 'La sal no desaparece: si dejas secar el agua, vuelve a aparecer.'),
      ]),
      4: { pistas: ['Busca la que tiene un solo tipo de partícula, aunque las demás se vean parejas.'] },
      5: q('Mezclas arena con agua y la pasas por un papel filtro. ¿Qué crees que queda en el papel?', [
        no('El agua', 'El papel deja pasar el líquido: por eso se moja y gotea. ¿Qué no cabe por sus poros?'),
        si('La arena'),
        no('Nada: todo pasa', 'Si todo pasara, el filtro no serviría para nada. Piensa en un colador de pasta.'),
      ], 'Mira los aparatos.'),
      6: { pistas: ['Son dos líquidos que forman capas. ¿Qué aparato saca una capa sin la otra?'] },
      7: {
        antes: [{ elige: 'El agua está hecha de hidrógeno y oxígeno. ¿Crees que puedes separarlos con un colador?', opciones: [
          no('Sí, si el colador es muy fino', 'El hidrógeno y el oxígeno del agua no están revueltos como granos: están unidos. ¿Un colador desune?'),
          si('No: están unidos en algo nuevo'),
          no('Sí, hirviendo el agua', 'Al hervir sale vapor de agua, no hidrógeno y oxígeno por separado.'),
        ], bien: 'Mezcla no es lo mismo que compuesto.' }],
        despues: [{ vamos: 7, otra: 'Una ensalada de frutas es una mezcla: sacas cada fruta con un tenedor. Un pastel es como un compuesto: no le puedes sacar el huevo.' }],
      },
      8: { pistas: ['Pregunta de cada una: ¿pareja, con partes visibles o unida en algo nuevo?'] },
      9: q('El bronce es cobre y estaño fundidos juntos. ¿Qué clase de mezcla crees que es?', [
        no('Heterogénea, porque tiene dos metales', 'Tener dos sustancias no la hace heterogénea. Lo que importa es si se distinguen al mirar.'),
        si('Homogénea: se ve pareja'),
        no('No es mezcla: es puro', 'Lleva dos metales. Pareja no quiere decir pura.'),
      ]),
      10: { pistas: ['Pregunta en cuáles podrías señalar una parte distinta de otra.'] },
      11: q('Tienes agua con sal disuelta y quieres recuperar la sal. ¿Qué crees que sirve?', [
        no('Pasarla por un colador', 'La sal está disuelta: sus partículas son tan pequeñas como las del agua. ¿Las atrapa un colador?'),
        si('Hervir el agua hasta que se vaya'),
        no('Acercarle un imán', 'La sal de cocina no es hierro. El imán no la nota.'),
      ]),
      12: { pistas: ['Para cada mezcla busca la diferencia: granos, hervor distinto o hierro.'] },
      13: {
        antes: [{ elige: 'Vinagre y aceite quedan en capas. ¿Qué diferencia crees que usas para separarlos?', opciones: [
          no('El color', 'El color ayuda a verlos, pero no los separa solo. ¿Por qué uno queda arriba?'),
          si('La densidad'),
          no('Que uno se pega al imán', 'Ninguno de los dos es hierro. Mira por qué se acomodan en capas.'),
        ], bien: 'Cada método usa una diferencia. Mira.' }],
        despues: [{ vamos: 13, otra: 'Es como un portero que deja entrar según una sola regla: por estatura, por carné o por edad. Escoge la regla que de verdad separa a los dos grupos.' }],
      },
      14: { pistas: ['Imagina cómo sacarías una cosa sin la otra.'] },
      15: q('Juntas 200 g de agua y 50 g de sal. ¿Cuánto crees que pesa la mezcla?', [
        no('200 g: la sal se disolvió', 'Que no la veas no quiere decir que no pese. ¿Se perdió materia?'),
        si('250 g'),
        no('Menos de 200 g', 'Al juntar no se pierde nada. ¿De dónde saldría esa pérdida?'),
      ], 'Y el porcentaje se saca sobre ese total.'),
      16: { pistas: ['El total incluye el azúcar: 90 más 30.'] },
      17: q('Hay agua con aceite, arena y sal disuelta. ¿Qué crees que conviene dejar para el final?', [
        no('Sacar la arena', 'La arena no se disuelve: un filtro la atrapa en cualquier momento. ¿Qué es más difícil de sacar?'),
        no('Sacar el aceite', 'El aceite forma su capa aparte desde el principio. ¿Qué está escondido en el agua?'),
        si('Evaporar para sacar la sal'),
      ], 'El orden decide. Mira.'),
      18: {
        antes: [{ solo: 'cero', di: 'Piensa qué queda en el recipiente al evaporar: todo lo que no se evapora, junto.' }],
        pistas: ['Si evaporas primero, ¿con qué queda revuelta la sal?', 'El filtro no atrapa lo disuelto. ¿Qué atrapa entonces?'],
      },
      19: q('En un relato: «Luego se pasa el agua clara a otro balde». ¿Qué crees que tuvo que pasar antes?', [
        no('Hervir el agua', 'Hervir viene después, para los microbios. ¿Cómo se vuelve clara el agua del balde?'),
        si('Dejar que el barro baje al fondo'),
        no('Nada: puede ir primero', 'Si la pasas antes, ¿saldría clara o con barro?'),
      ]),
      20: { pistas: ['Pregunta qué necesitas tener antes de hacer cada cosa.'] },
      21: q('Texto: había 100 g de mezcla y el imán sacó 30 g de hierro. «Quedaron 70 g». ¿Qué crees que es esa frase?', [
        no('Lo dice el texto', 'Búscala escrita: ¿aparece «70» en el texto?'),
        si('Se deduce del texto'),
        no('No se puede saber', 'Con los dos datos del texto alcanza: haz la resta.'),
      ]),
      22: { pistas: ['Una se puede señalar en el texto, otra sale de comparar 9 con 10 y otra no aparece.'] },
      23: q('Afirmación: «el aceite siempre queda debajo del agua». Dato: el aceite de cocina quedó arriba. ¿Qué crees que hace?', [
        no('La apoya', 'Si la afirmación dice «debajo» y quedó arriba, ¿gana o pierde?'),
        si('La debilita'),
        no('No pesa', 'Habla justo de dónde quedó el aceite. Sí toca la afirmación.'),
      ]),
      24: { pistas: ['Pregunta si cada dato habla de pegarse o de no pegarse al imán.'] },
      25: q('Disuelves 15 g de azúcar en 285 g de agua. ¿Qué porcentaje de azúcar crees que hay?', [
        no('Un poco más de 5 %, dividiendo entre el agua', 'El porcentaje es sobre toda la mezcla. ¿Cuánto pesa la mezcla completa?'),
        si('5 %'),
        no('15 %', 'Serían 15 g de cada 100. Aquí hay 15 g en mucho más de 100. Suma primero.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'El 10 % de 60 g es 6 g. El 30 % son tres veces eso.' }],
        pistas: ['Halla el 10 % de 60 y repítelo tres veces.'],
      },
      27: q('Un compañero dice: «cualquier metal se pega al imán». ¿Qué le dirías?', [
        no('Tiene razón: todos los metales son magnéticos', 'Acerca un imán a una lata de aluminio o a un cable de cobre. ¿Se pegan?'),
        si('No: el aluminio y el cobre no se pegan'),
        no('Tiene razón, si el imán es fuerte', 'Hay metales que no responden a ningún imán de cocina. No es cuestión de fuerza.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Para el porcentaje suma primero las dos masas.'] },
      29: q('Filtras agua con arena y azúcar disuelta. ¿Qué crees que queda en el papel?', [
        no('El azúcar', 'El azúcar disuelta está en trocitos tan pequeños como el agua. ¿Los detiene el papel?'),
        si('Solo la arena'),
        no('La arena y el azúcar', 'Lo disuelto pasa con el agua. Prueba el líquido que cae: ¿sabe dulce?'),
      ]),
      30: { pistas: ['La sal está disuelta. ¿Qué método se queda con el agua y deja la sal atrás?'] },
      31: { pistas: ['El azúcar disuelta pasa por el filtro. Piensa qué separa el agua del azúcar.'] },
      32: { pistas: ['Divide 15 entre 150.'] },
    },
    final: { elige: 'Para cerrar: tienes limaduras de hierro, sal y arena revueltas. ¿Cuál es un buen primer paso?', opciones: [
      no('Echar todo al agua y evaporar', 'Al evaporar, todo lo que no se va queda junto: hierro, arena y sal otra vez revueltos.'),
      si('Pasar un imán para sacar el hierro'),
      no('Filtrar en seco', 'Sin agua, la sal y la arena son granos parecidos: el filtro no las distingue.'),
    ], bien: 'Diferencia, método, orden y parte sobre el total: así se separa cualquier mezcla.' },
    nota: 'El azúcar refinada se trata como pura aunque trae trazas de otras cosas. La destilación real no separa del todo líquidos de hervor parecido.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-3.js
// Clase con tutor de icf-cn-materia-3 (disoluciones, solubilidad, saturación, temperatura, gases y curvas). Las preguntas parten
// de ideas previas reales: «lo disuelto desaparece», «revolver hace caber más», «el calor siempre disuelve más, también gases».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-3'] = {
    saludo: 'Hoy vas a entender a dónde se va el azúcar del tinto, por qué una gaseosa caliente se queda sin gas y cuánto cabe en un vaso. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Quieres comparar cuánta sal y cuánto azúcar caben en agua. ¿Qué crees que debe ser igual en los dos vasos?', [
        no('La cantidad de polvo que echas', 'Justo eso es lo que vas a medir: cuánto cabe de cada uno. ¿Qué debes dejar fijo para que sea justo?'),
        si('El agua y la temperatura'),
        no('El color de los vasos', 'El color del vaso no cambia cuánto se disuelve. Busca lo que sí influye.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Si el agua se reduce a la mitad, lo que cabe también se reduce a la mitad.' }] },
      2: { pistas: ['Debe cambiar solo lo que quieres comparar: la sustancia.'] },
      3: {
        antes: [{ elige: 'Echas 14 g de azúcar al agua, revuelves y ya no se ve. ¿Qué crees que pasó con el azúcar?', opciones: [
          no('Desapareció', 'Prueba el agua: sabe dulce. ¿Algo que desapareció podría endulzar?'),
          si('Se repartió entre el agua'),
          no('Se derritió, como el hielo', 'Derretir es pasar de sólido a líquido con calor. Aquí no calentaste: el agua lo rodeó.'),
        ], bien: 'Míralo con la balanza.' }],
        despues: [{ vamos: 3, otra: 'Piensa en un puñado de confeti en una piscina de pelotas: al mezclar ya no lo ves junto, pero cada pedacito sigue ahí, entre las pelotas.' }],
      },
      4: { pistas: ['Uno se disuelve y otro disuelve. ¿Cuál hace cada cosa?'] },
      5: q('Preguntan «¿cómo se fabrica?». ¿Qué parte del texto crees que conviene mirar primero?', [
        no('El último párrafo, porque cierra', 'El cierre resume, pero no siempre explica la fabricación. ¿Dónde se anuncia el tema de cada párrafo?'),
        si('Los comienzos de los párrafos'),
        no('Todo el texto, palabra por palabra', 'Puedes, pero tardas. Hay una forma de ir directo al párrafo que sirve.'),
      ]),
      6: { pistas: ['Mira de qué habla cada comienzo: de personas, de lugares o de peligros.'] },
      7: {
        antes: [{ elige: 'En 100 g de agua caben 24 g de un polvo. Echas 30 g y revuelves. ¿Qué crees que pasa?', opciones: [
          no('Se disuelve todo si revuelves bastante', 'Revolver ayuda a ir rápido, pero el vaso tiene un tope. ¿Cuál es?'),
          si('Se disuelven 24 y quedan 6 en el fondo'),
          no('No se disuelve nada', 'Hasta 24 g sí caben. El problema es solo lo que sobra.'),
        ], bien: 'Eso es la solubilidad. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un bus con 24 puestos: suben 24 sentados y los otros 6 se quedan en el paradero. Empujar no crea más puestos.' }],
      },
      8: { pistas: ['Se disuelve hasta 35; lo que pasa de ahí se va al fondo.'] },
      9: q('En 100 g de agua caben 60 g de un polvo y echas exactamente 60 g. No queda nada en el fondo. ¿Cómo crees que se llama?', [
        no('Insaturada, porque no sobra nada', 'Insaturada es cuando todavía cabe más. ¿Cabe un gramo más?'),
        si('Saturada'),
        no('Sobresaturada', 'Sobresaturada es tener disuelto más que el máximo. Aquí tiene justo el máximo.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Llena primero hasta el tope y luego añade lo que quieres que sobre en el fondo.' }] },
      11: q('Hay polvo en el fondo y agitas fuerte un buen rato. ¿Qué crees que pasa?', [
        no('Se disuelve todo lo que sobra', 'Agitar mueve el agua, pero no cambia el tope. ¿Crees que aparece espacio nuevo?'),
        si('Se disuelve más rápido, pero no más'),
        no('Se disuelve menos', 'Agitar no le quita al agua lo que ya disolvió. Piensa en el tinto que revuelves.'),
      ], 'Rapidez y capacidad son distintas. Mira.'),
      12: { pistas: ['Para cada acción, mira si al final se disuelve más o solo más rápido.'] },
      13: q('Mueles fino el polvo y tarda menos en disolverse, pero sobran los mismos 5 g. ¿Qué crees que logró moler?', [
        no('Que quepa más', 'Si cupiera más, sobraría menos. ¿Cambió lo que sobra?'),
        si('Que fuera más rápido'),
        no('Nada', 'Algo sí cambió: el reloj. Mira qué medida se movió.'),
      ]),
      14: { pistas: ['No te guíes por el reloj: mira cuánto queda sin disolver.'] },
      15: {
        antes: [{ elige: 'Calientas agua con oxígeno disuelto. ¿Qué crees que pasa con el oxígeno?', opciones: [
          no('Cabe más, como con el azúcar', 'Con muchos sólidos sí, pero ¿qué le pasa a una gaseosa caliente cuando la abres?'),
          si('Cabe menos y se escapa'),
          no('No cambia', 'Piensa en las burbujas que salen de una olla antes de hervir. ¿De dónde vienen?'),
        ], bien: 'Con los gases es al revés.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una gaseosa: fría guarda su gas; al sol, al abrirla se riega en espuma porque el gas ya no cabe.' }],
      },
      16: { pistas: ['Con los gases es al revés que con muchos sólidos.'] },
      17: q('Frase: «el agua sola quita la grasa». ¿Qué oración crees que la desmiente?', [
        no('La sal se disuelve bien en agua', 'Es cierto, pero habla de la sal, no de la grasa. La prueba debe tocar lo mismo.'),
        si('Con agua sola, la grasa sigue en el plato'),
        no('La grasa es amarilla', 'El color no dice si el agua la quita o no.'),
      ]),
      18: { pistas: ['Busca el hecho que choca de frente con «no se mezclan».'] },
      19: {
        antes: [{ elige: 'Disuelves 64 g de una sal a 40 °C y enfrías a 20 °C, donde solo caben 32. ¿Qué crees que pasa?', opciones: [
          no('Sigue todo disuelto', 'Al enfriar baja el tope. ¿Dónde se acomodan los gramos que ya no caben?'),
          si('Salen 32 g como cristales'),
          no('Se cristaliza todo', 'A 20 °C todavía caben 32. Solo sale lo que pasa del tope.'),
        ], bien: 'Míralo en la curva.' }],
        despues: [{ vamos: 19, otra: 'Es como un salón que se achica: si caben 64 y de pronto solo 32, la mitad tiene que salir al pasillo.' }],
      },
      20: { pistas: ['A 40 °C caben los de la curva; el resto sale.'] },
      21: q('De un gas caben 12, 8 y 5 mg al subir la temperatura. ¿Qué crees que muestra esa serie?', [
        no('Que al calentar cabe más gas', 'Los números bajan: 12, 8, 5. ¿Eso es caber más?'),
        si('Que al calentar cabe menos gas'),
        no('Que no depende de la temperatura', 'Si no dependiera, los tres números serían iguales.'),
      ]),
      22: { pistas: ['Resta los dos máximos; para lo que sobra, compara 100 con el máximo de 40 °C.'] },
      23: q('En 100 g de agua caben 60 g. Si tienes 300 g de agua, ¿cuánto crees que cabe?', [
        no('60 g, porque es la misma sustancia', 'El tope depende de cuánta agua hay. ¿Tres vasos guardan lo mismo que uno?'),
        si('180 g'),
        no('360 g', 'Multiplicaste por seis. ¿Cuántas veces cabe 100 en 300?'),
      ]),
      24: { pistas: ['¿Qué parte de 100 es 25? Toma esa misma parte de 80.'] },
      25: q('Un compañero dice: «para que esté saturada tiene que quedar algo en el fondo». ¿Qué le dirías?', [
        no('Tiene razón: si no sobra, cabe más', 'Si tiene justo el máximo, no cabe ni un gramo más y aun así no sobra nada.'),
        si('No: basta tener justo el máximo disuelto'),
        no('Tiene razón, solo con la sal', 'La regla es la misma para cualquier sólido. Recuerda el vaso de 60 g justos.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Piensa de qué depende el máximo, qué es saturado y a dónde va lo disuelto.'] },
      27: q('Una tabla dice cuánto cabe de sal y azúcar a 20, 40 y 60 °C. ¿Qué pregunta crees que se puede responder con ella?', [
        no('Cuál se disuelve más rápido', 'Nadie tomó tiempos. La tabla habla de cuánto, no de qué tan rápido.'),
        si('Cuál cabe más a cierta temperatura'),
        no('Cuánto cabe en aceite', 'Todo se midió en agua. Del aceite no hay datos.'),
      ]),
      28: { pistas: ['Con los gases pasa al revés que con muchos sólidos. Revisa también el «porque».'] },
      29: { antes: [{ solo: 'cero', di: 'Al enfriar a 20 °C el tope baja a 40. Todo lo que pase de ahí sale como cristal.' }] },
      30: { pistas: ['Gramos por cada litro: divide 12 entre 0.5.'] },
    },
    final: { elige: 'Para cerrar: echas mucho azúcar al jugo frío y queda azúcar en el fondo aunque revuelvas. ¿Qué haría que se disuelva?', opciones: [
      no('Revolver mucho más rato', 'Revolver solo apura. Si ya llegó al tope, sigue sobrando.'),
      si('Agregar más jugo o calentarlo un poco'),
      no('Meterlo a la nevera', 'En frío caben menos sólidos como el azúcar, no más.'),
    ], bien: 'El tope depende del agua y la temperatura; agitar solo apura; con los gases, al revés.' },
    nota: 'Que calentar aumente lo que cabe vale para muchos sólidos, no para todos. Los números de la curva son aproximados.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-1.js
// Clase con tutor de icf-cn-medir-1 (medir, magnitudes y unidades, leer la regla, prefijos y convertir).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al medir y al cambiar de unidad.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-1'] = {
    saludo: 'Hoy vas a medir sin enredos: leer una regla, escoger la unidad y pasar de metros a centímetros sin perderte. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Tú mides una mesa con tu mano y te da 5. Un niño la mide con la suya y le da 7. ¿Qué pasó?', [
        no('Uno de los dos contó mal', 'Los dos pudieron contar bien. ¿Sus manos son del mismo tamaño?'),
        no('La mesa cambió de tamaño', 'La mesa es la misma. Lo que cambió fue con qué se comparó.'),
        si('Usaron medidas de distinto tamaño'),
      ], 'Por eso existen las unidades. Mira.'),
      2: q('¿Qué se mide en litros?', [
        no('Cuánto pesa un bulto de papa', 'Lo que cuesta levantar tiene que ver con la materia. Eso va en gramos y kilos.'),
        si('Cuánto espacio ocupa un líquido'),
        no('Cuánto dura una canción', 'La duración se mide con reloj, en segundos o minutos.'),
      ], 'Son cuatro magnitudes, cada una con su unidad.'),
      4: q('Una barra va desde el 0 hasta el 5 de la regla. ¿Cuánto mide?', [
        no('6 cm: cuento las rayas del 0 al 5', 'Si cuentas rayas, el 0 te sobra: es el punto de partida. Cuenta los espacios.'),
        si('5 cm'),
        no('No se sabe sin los milímetros', 'Termina justo en una marca grande, sin pedacitos de más. ¿Qué número marca?'),
      ], 'Medir es contar cuántas veces cabe la unidad.'),
      6: q('Una barra pasa del 2 y llega a la cuarta rayita pequeña antes del 3. ¿Cómo se escribe su largo?', [
        no('2.04 cm', 'Cada rayita es una de diez partes, no de cien. ¿Cuántas décimas hay?'),
        si('2.4 cm'),
        no('24 cm', 'La barra ni siquiera llega al 3. ¿Puede medir 24?'),
      ], 'Miremos la regla con lupa.'),
      7: { antes: [{ solo: 'cero', di: 'Primero escribe los centímetros completos, luego el punto y después cuántos milímetros sobran. Si no hay centímetro completo, empieza con 0.' }] },
      8: q('Una barra empieza en el 3 de la regla y termina en el 7. ¿Cuánto mide?', [
        no('7 cm, lo que marca al final', 'El trozo de regla antes del 3 no es barra. ¿Lo estás contando?'),
        si('4 cm'),
        no('10 cm, sumo las dos marcas', 'Sumar haría la barra más larga que la regla misma hasta ahí. Mira lo que hay entre las marcas.'),
      ], 'El largo es lo que hay entre las dos marcas.'),
      10: {
        antes: [{ elige: 'Una barra va de la marca 1.3 a la 5.8. ¿Cuánto mide?', opciones: [
          no('7.1 cm', 'Sumaste las marcas. Una barra no puede medir más que el final de la regla donde termina.'),
          no('5.8 cm', 'Esa es solo la marca donde acaba. ¿Dónde empieza la barra?'),
          si('4.5 cm'),
        ], bien: 'Míralo con el punto debajo del punto.' }],
        despues: [{ vamos: 10, otra: 'Es como el kilometraje de un carro: si arrancas en 1.3 km y llegas a 5.8 km, recorriste lo que va de un número al otro.' }],
      },
      11: { pistas: ['Pon la marca del final arriba y la del comienzo abajo, punto debajo de punto.'] },
      12: q('¿En qué unidad dirías la distancia entre dos ciudades?', [
        no('En centímetros', 'Saldría un número larguísimo, difícil de leer. Para lo enorme hay unidades grandes.'),
        si('En kilómetros'),
        no('En kilogramos', 'El kilogramo mide masa, no distancia. Primero pregunta qué magnitud es.'),
      ], 'Primero la magnitud, después el tamaño de la unidad.'),
      14: q('Un compañero dice que su cuaderno tiene una masa de 30 kg. ¿Te suena razonable?', [
        no('Sí, si tiene muchas hojas', 'Compáralo con una bolsa de azúcar de 1 kg. ¿Tu cuaderno pesa como treinta de esas?'),
        si('No: esa es la masa de un niño'),
        no('No se puede saber sin balanza', 'La balanza da el número exacto, pero con una referencia conocida ya sabes si suena loco.'),
      ], 'Guarda unas referencias para revisar medidas.'),
      15: { pistas: ['Compara cada medida con una bolsa de azúcar, una cucharadita o el ancho de tu uña.', 'Un bus es mucho más largo que tu brazo: ¿12 cm cuadra?'] },
      16: q('Multiplicas 3.5 por 100. ¿Qué número sale?', [
        no('3.500', 'Mira bien: el 100 tiene dos ceros, no tres. ¿Cuántas casillas se corren las cifras?'),
        no('300.5', 'Las cifras no se separan: se corren juntas a la izquierda. Prueba con 3.5 × 10 primero.'),
        si('350'),
      ], 'Mira cómo se mueven las cifras por casillas.'),
      17: { antes: [{ solo: 'cero', di: 'Cuenta los ceros del 10, 100 o 1 000: son las casillas que se corren. Multiplicar agranda el número; dividir lo achica.' }] },
      18: q('¿Cuántos metros hay en un kilómetro?', [
        no('100 metros', 'Cien es lo que dice «centi». «Kilo» es otro prefijo, el de un kilogramo de arroz.'),
        si('1 000 metros'),
        no('10 metros', 'Diez metros es poco más que un salón de clase. Un kilómetro se camina en unos diez minutos.'),
      ], 'Cada prefijo dice cuántas veces.'),
      20: q('Pasas 6 kilómetros a metros. ¿El número sale más grande o más pequeño?', [
        no('Más pequeño, porque el metro es más pequeño', 'Piensa en monedas: si cambias billetes por monedas pequeñas, ¿recibes más o menos piezas?'),
        si('Más grande'),
        no('Igual: es la misma distancia', 'La distancia sí es la misma, pero contada con una unidad más pequeña. ¿Cuántas caben?'),
      ], 'Bajar un escalón multiplica. Mira.'),
      22: {
        antes: [{ elige: 'Pasas 7 km a milímetros. ¿Cuál es el camino seguro?', opciones: [
          no('Multiplicar 7 por 10, porque milímetro es «mili»', 'Del kilómetro al milímetro hay varios escalones, no uno. ¿Cuántos?'),
          si('Bajar de escalón en escalón: a metros, a centímetros y a milímetros'),
          no('Dividir 7 entre 1 000', 'Vas hacia una unidad más pequeña, así que el número debe crecer, no achicarse.'),
        ], bien: 'Mira la escalera completa.' }],
        despues: [{ vamos: 22, otra: 'Es como cambiar un billete grande: primero en billetes medianos, luego en monedas, luego en monedas más pequeñas. Cada cambio parte del anterior.' }],
      },
      23: { pistas: ['De metros a centímetros es un escalón: un metro trae cien centímetros.', 'Usa el resultado en centímetros, no el 8, para bajar a milímetros.'] },
      24: q('¿Cuántos mililitros son 2.36 litros?', [
        no('236 mL', 'Corriste el punto solo dos lugares. ¿Cuántos ceros tiene el mil?'),
        si('2 360 mL'),
        no('0.00236 mL', 'Corriste el punto al revés. Vas a una unidad más pequeña: el número debe crecer.'),
      ], 'Mira el atajo de correr el punto.'),
      26: q('Pasas 380 cm a metros. ¿Qué haces?', [
        no('Multiplico por 100', 'El metro es más grande que el centímetro. ¿Deben salir más metros o menos?'),
        si('Divido entre 100'),
        no('Divido entre 10', 'Un metro no trae diez centímetros. Recuerda cuántos tiene una regla de un metro.'),
      ], 'Antes de calcular, pregunta si la unidad nueva es más grande.'),
      27: { pistas: ['Metro y kilogramo son unidades grandes: hacia ellas se divide.', 'El mililitro es pequeño: hacia él se multiplica.'] },
      28: q('¿Cuántos minutos hay en 2 horas?', [
        no('200 minutos', 'El tiempo no va de cien en cien. ¿Cuántos minutos trae una hora en el reloj?'),
        si('120 minutos'),
        no('20 minutos', 'Veinte minutos es menos de una hora. Dos horas deben dar mucho más.'),
      ], 'El tiempo va de sesenta en sesenta.'),
      30: {
        antes: [{ elige: 'Una cuerda de 3 m se corta en trozos de 50 cm. ¿Cuántos trozos salen?', opciones: [
          no('0.06 trozos', 'Dividiste 3 entre 50 con unidades distintas. Ni siquiera saldría un trozo: ¿tiene sentido?'),
          si('6 trozos'),
          no('150 trozos', 'Multiplicar dejaría trozos diminutos. Pregunta cuántas veces cabe medio metro en tres metros.'),
        ], bien: 'Primero la misma unidad, después se reparte.' }],
        despues: [{ vamos: 30, otra: 'Es como repartir 3 tortas en porciones de un cuarto: no divides 3 entre 1; primero cuentas cuántos cuartos hay en total.' }],
      },
      32: q('Un estudiante pasa 240 cm a metros y escribe 24 000 m. ¿Qué error cometió?', [
        no('Ninguno: está bien', 'Algo de 240 cm cabe en un salón. ¿Puede medir 24 kilómetros? Revisa si tiene sentido.'),
        si('Multiplicó cuando debía dividir'),
        no('Se equivocó solo en los ceros', 'No es cuestión de ceros: el número creció cuando debía achicarse. Fíjate en la operación.'),
      ], 'Mira los cuatro errores más comunes.'),
      34: q('Una jarra de 1.2 L se sirve en vasos de 150 mL. ¿Qué haces primero?', [
        no('Divido 1.2 entre 150', 'Mezclas litros con mililitros. ¿Saldría siquiera un vaso?'),
        si('Paso 1.2 L a mililitros'),
        no('Multiplico 1.2 por 150', 'Multiplicar no dice cuántos vasos caben. Y las unidades siguen mezcladas.'),
      ], 'Así lo pregunta el examen. Mira.'),
      35: { antes: [{ solo: 'cero', di: 'Antes de sumar, pon las dos medidas en la misma unidad. Es más fácil pasar los metros a kilómetros que al revés.' }] },
    },
    final: { elige: 'Para cerrar: una botella de 2 L se reparte en copas de 250 mL y una receta pide 1 500 mL. ¿Qué tienen en común las dos cuentas?', opciones: [
      no('Que se suman los números como vienen', 'Sumar 2 con 250 mezcla litros con mililitros. ¿Qué falta antes?'),
      si('Que primero se ponen en la misma unidad: 2 L son 2 000 mL'),
      no('Que siempre se multiplica por 10', 'Litro y mililitro no van de diez en diez. Recuerda qué quiere decir «mili».'),
    ], bien: 'Misma unidad, dirección correcta y una revisión de sentido: así se mide sin errores.' },
    nota: 'Las referencias (uña, paso, bolsa de azúcar, latido) son aproximadas: sirven para revisar si una medida tiene sentido, no para medir.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-2.js
// Clase con tutor de icf-cn-medir-2 (materia; masa con balanza, volumen con probeta y peso con dinamómetro).
// Antes de cada explicación va una predicción cotidiana; los errores son la confusión real entre masa, peso y volumen.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-2'] = {
    saludo: 'Hoy vas a separar tres preguntas que casi todos mezclan: cuánta materia tiene algo, cuánto espacio ocupa y con qué fuerza lo jala la Tierra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('¿El aire dentro de un balón es materia?', [
        no('No, porque no se ve', 'Tampoco ves bien el vidrio limpio y es materia. ¿Qué le pasa al balón cuando le metes aire?'),
        si('Sí: ocupa el espacio del balón'),
        no('Solo si está frío', 'La temperatura no decide si algo es materia. Piensa si ocupa lugar.'),
      ], 'Materia es lo que ocupa espacio y tiene masa. Mira.'),
      3: q('Juntas diez pesas de 100 gramos. ¿Qué masa tienes?', [
        no('110 gramos', 'Sumaste 100 y 10. Pero son diez pesas, cada una de 100: ¿cuánto pesan juntas?'),
        si('1 kilogramo'),
        no('10 kilogramos', 'Mil gramos ya forman un kilo. ¿Cuántos gramos juntaste?'),
      ], 'Mira cómo se juntan las masas.'),
      5: q('¿Con qué instrumento sabes cuánto espacio ocupa un jugo?', [
        no('Con la balanza', 'La balanza compara materia, no espacio. Un vaso de aceite y uno de miel ocupan igual, pero no pesan igual.'),
        si('Con la probeta'),
        no('Con el dinamómetro', 'El dinamómetro es un resorte que mide jalones. El espacio se lee con rayas en un tubo.'),
      ], 'Cada pregunta tiene su instrumento.'),
      7: q('Pesas un bloque en la balanza y luego lo llevas a otra ciudad. ¿Qué pasa con su masa?', [
        no('Cambia según la altura de la ciudad', 'El bloque no ganó ni perdió pedazos en el viaje. ¿Tiene más o menos materia?'),
        si('Sigue igual'),
        no('Baja un poquito con el viaje', 'Viajar no le quita materia a una piedra. La masa es cuánta materia hay.'),
      ], 'La masa es cuánta materia hay. Mira la balanza.'),
      9: {
        antes: [{ elige: 'Una bolsa queda en equilibrio con tres pesas de 200 g y una de 100 g. ¿Cuál es su masa?', opciones: [
          no('200 g, lo que dice cada pesa', 'Las pesas trabajan juntas en el plato. ¿Cuánto suman todas?'),
          si('700 g'),
          no('No se sabe sin una balanza digital', 'Si la barra queda derecha, las dos masas son iguales. Ya tienes el número.'),
        ], bien: 'Mira cómo se endereza la barra.' }],
        despues: [{ vamos: 9, otra: 'Es como un balancín del parque: queda derecho cuando los dos lados tienen lo mismo. Si conoces un lado, conoces el otro.' }],
      },
      10: { pistas: ['Suma una por una todas las pesas del otro plato.'] },
      11: q('Un dado de 1 cm por cada lado se llena de agua. ¿Cuánto líquido le cabe?', [
        no('1 litro', 'Un litro es una caja de leche. ¿Le cabe eso a un dado chiquito?'),
        si('1 mililitro'),
        no('3 mililitros, por sus tres medidas', 'Las tres medidas se multiplican, no se suman: 1 por 1 por 1.'),
      ], 'El mismo espacio tiene dos nombres. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Regla de oro: 1 cm³ es lo mismo que 1 mL. Y un litro trae 1 000 de esos.' }] },
      13: q('Entre el 20 y el 30 de una probeta hay 5 espacios iguales. ¿Cuánto vale cada raya?', [
        no('1 mL', 'Si cada raya fuera 1 mL, harían falta 10 espacios para llegar de 20 a 30.'),
        si('2 mL'),
        no('5 mL', 'Cinco es el número de espacios, no lo que vale cada uno. Reparte los 10 mL.'),
      ], 'Primero averigua cuánto vale cada raya.'),
      14: { pistas: ['Cada raya vale 2 mL. ¿Cuántas necesitas para pasar de 30 a 38?'] },
      15: q('Una probeta tiene 50 mL de agua. Metes una piedra y el agua sube. ¿Qué te dice lo que subió?', [
        no('Cuánto pesa la piedra', 'El agua sube por el espacio que ocupa la piedra, no por su masa. Una piedra pómez casi no pesa y también sube el agua.'),
        si('Cuánto espacio ocupa la piedra'),
        no('Nada, el agua sube sola', 'El agua no aparece de la nada. Algo la empujó hacia arriba.'),
      ], 'Mira cuánto sube.'),
      17: {
        antes: [{ elige: 'El agua marca 24 mL. Hundes un candado y llega a 39 mL. ¿Cuál es el volumen del candado?', opciones: [
          no('39 mL', 'Ese es el nivel del agua más el candado. ¿Cuánta agua ya había antes?'),
          no('63 mL', 'Sumar haría el candado más grande que todo lo que hay en la probeta.'),
          si('15 mL'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como meterte en una tina llena: el agua sube por el espacio que ocupa tu cuerpo. Lo que sube es tu volumen, no toda el agua.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Siempre son dos lecturas: el agua sola y el agua con el objeto. El volumen del objeto es la diferencia.' }] },
      19: q('En el piso de una caja caben 4 por 3 cubitos. ¿Cuántas capas hacen falta para 60 cm³?', [
        no('15 capas', 'Dividiste entre 4, pero una capa no tiene 4 cubitos. ¿Cuántos tiene todo el piso?'),
        si('5 capas'),
        no('20 capas', 'Dividiste entre 3. Una capa llena todo el piso: 4 por 3.'),
      ], 'Se cuenta capa por capa.'),
      20: { pistas: ['Primero cuenta cuántos cubitos tiene una capa de 3 por 3.', 'Luego pregunta cuántas de esas capas caben en 36.'] },
      21: q('Sueltas un mango del árbol y nadie lo empuja. ¿Por qué cae?', [
        no('Porque es pesado y lo pesado cae solo', 'Algo tiene que jalarlo. Una pluma también cae, solo que despacio.'),
        si('Porque la Tierra lo jala'),
        no('Porque el aire lo empuja hacia abajo', 'El aire más bien frena la caída. ¿Quién jala sin tocar?'),
      ], 'Ese jalón tiene nombre. Mira.'),
      23: q('Cuelgas 1 kg en un resorte en la Tierra y luego en la Luna. ¿Dónde se estira menos?', [
        no('Igual en los dos', 'El kilo es el mismo, pero ¿la Luna jala igual de fuerte que la Tierra?'),
        si('En la Luna'),
        no('En la Tierra', 'Piensa en los astronautas: allá saltan más alto. ¿Dónde jalan menos?'),
      ], 'El peso depende de quién jala.'),
      24: { pistas: ['Cada kilo pesa 10 N aquí. ¿Cuántos kilos tiene la mochila?'] },
      25: q('Quieres saber con qué fuerza jala la Tierra una sandía. ¿Qué usas?', [
        no('La balanza de platos', 'La balanza compara materia. La fuerza se mide con algo que se estire.'),
        no('La probeta', 'La probeta mide espacio de un líquido. ¿Cabe una sandía ahí?'),
        si('El dinamómetro'),
      ], 'Repasemos cada instrumento.'),
      26: { antes: [{ solo: 'cero', di: 'Antes de escoger aparato, di qué buscas: materia es balanza, espacio es probeta y fuerza es dinamómetro.' }] },
      27: {
        antes: [{ elige: 'Una maleta de 20 kg. En la Tierra g = 10 y en la Luna g = 1.6. ¿Cuánto pesa en la Luna?', opciones: [
          no('20 N', 'Tomaste g como 1. Cada kilo pesa un poco más de 1 N allá: 1.6.'),
          si('32 N'),
          no('200 N', 'Ese es su peso en la Tierra. En la Luna cada kilo pesa mucho menos que 10 N.'),
        ], bien: 'Mira cómo se multiplica por 1.6.' }],
        despues: [{ vamos: 27, otra: 'Piensa en g como el precio por kilo en dos tiendas. La maleta es la misma; solo cambia cuánto «cobra» cada lugar por kilo.' }],
      },
      28: { pistas: ['Para 25 por 1.6: haz 25 por 1 y 25 por 0.6, y súmalos.'] },
      29: q('Una persona de 70 kg viaja a la Luna. ¿Qué pasa con su masa?', [
        no('Baja a unos 12 kg', 'Bajó el jalón de la gravedad. ¿Perdió materia su cuerpo en el viaje?'),
        si('Sigue siendo 70 kg'),
        no('Sube, porque allá flota', 'Flotar o saltar más alto no le agrega materia. Fíjate qué cambió allá.'),
      ], 'Al viajar, cambia una sola de las dos. Mira cuál.'),
      31: q('Una joven de 45 kg va a la Luna. ¿Qué cambia?', [
        no('Su masa y su peso', 'Su cuerpo tiene los mismos huesos y músculos. ¿Pierde materia en el viaje?'),
        si('Solo su peso'),
        no('Solo su masa', 'La masa es materia, y la materia viaja completa. ¿Qué depende del lugar?'),
      ], 'Resolvamos las dos cuentas.'),
      32: { pistas: ['Para la masa, pregunta si cambió la materia del niño.', 'Para el peso, 15 por 1 más 15 por 0.6.'] },
      33: q('En ciencias, alguien dice que un ladrillo «pesa 3 kilos». ¿Qué está mezclando?', [
        no('Nada: está bien dicho', 'En la tienda se dice así, pero en ciencias los kilos son de otra magnitud. ¿Cuál?'),
        si('Masa y peso'),
        no('Masa y volumen', 'El volumen sería espacio, en mililitros. Kilos y newtons son las que chocan aquí.'),
      ], 'Tres errores que se repiten mucho. Míralos.'),
      35: q('El agua marca 20 mL y con un bloque hundido marca 35 mL. ¿Qué volumen tiene el bloque?', [
        no('35 mL', 'Ese nivel incluye el agua que ya estaba. ¿La estás contando como bloque?'),
        no('55 mL', 'Sumar haría el bloque más grande que todo lo que hay en la probeta.'),
        si('15 mL'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'Separa las dos palabras: la materia del astronauta viaja completa, pero la Luna lo jala más suave.' }] },
    },
    final: { elige: 'Para cerrar: un astronauta lleva una roca de 2 kg de la Luna a la Tierra. ¿Qué cambia?', opciones: [
      no('Su masa crece porque la Tierra es más grande', 'La roca no gana materia en el viaje. ¿Qué depende del planeta?'),
      si('Su peso aumenta; su masa queda igual'),
      no('Su volumen, porque el aire la comprime', 'Una roca no se encoge al viajar. La que cambia es una fuerza.'),
    ], bien: 'Materia en balanza, espacio en probeta, fuerza en newtons: ya no se mezclan.' },
    nota: 'Usamos g = 10 N por kg en la Tierra; el valor más exacto es cerca de 9.8. La Luna jala unas seis veces menos.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-3.js
// Clase con tutor de icf-cn-medir-3 (tablas y gráficas: escala, ejes, leer y poner puntos, forma de la línea y rapidez del cambio).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al leer gráficas con afán.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-3'] = {
    saludo: 'Hoy vas a leer gráficas como quien lee una historia: qué va en cada eje, cuánto vale cada raya y qué cuenta la forma de la línea.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Ana mide su mata de fríjol cada día. ¿Qué es lo más útil que puede anotar en cada fila de la tabla?', [
        no('Solo la altura', 'Si solo anota 6 cm, ¿cómo sabe después de qué día era?'),
        si('El día y la altura juntos'),
        no('Si la mata se ve bien o mal', '«Se ve bien» no se puede comparar con otro día. Busca datos con número.'),
      ], 'Mira cómo una fila une dos datos.'),
      3: q('En una gráfica, un punto queda en la cuarta marca después del 0. Si cada paso vale 20, ¿cuánto vale el punto?', [
        no('4', 'Ese es el número de pasos, no lo que valen. ¿Cuánto vale cada uno?'),
        no('24', 'Sumaste 4 y 20. Pero son cuatro pasos de 20 cada uno.'),
        si('80'),
      ], 'A lo que vale cada paso se le llama escala.'),
      4: { antes: [{ solo: 'cero', di: 'Cuenta los pasos desde el 0 y multiplícalos por lo que vale cada paso. Ese es el número de la marca.' }] },
      5: q('Mides la temperatura de un vaso cada hora. ¿Qué va en el eje de abajo?', [
        no('La temperatura', 'La temperatura la lees en el termómetro: es lo que sale al medir. ¿Qué decides tú?'),
        si('La hora'),
        no('El nombre del vaso', 'El nombre no es un número con unidad. En un eje solo van cantidades.'),
      ], 'Cada eje tiene su papel.'),
      7: q('Vas a graficar la estatura de un niño según su edad. ¿Dónde va el nombre del niño?', [
        no('En el eje de abajo', 'Abajo va lo que se escoge para medir, con número y unidad. ¿El nombre tiene unidad?'),
        no('En el eje de la izquierda', 'A la izquierda va lo medido, en centímetros. El nombre no se mide.'),
        si('En ningún eje: si acaso, en el título'),
      ], 'Armemos la gráfica completa.'),
      8: { pistas: ['Pregunta a cada cosa: ¿la escojo, la mido o no es una cantidad?'] },
      9: q('Una línea cuenta el viaje de un bus: tiempo abajo y distancia a la izquierda. ¿Cómo sabes dónde estaba a los 2 minutos?', [
        no('Miro el 2 del eje de la izquierda', 'El eje de la izquierda es la distancia, no el tiempo. ¿Por cuál eje entran los minutos?'),
        si('Subo desde el 2 de abajo hasta la línea y miro a la izquierda'),
        no('Busco el punto más alto', 'El punto más alto es el final del viaje. Te preguntan por un minuto en particular.'),
      ], 'Se entra por un eje y se sale por el otro.'),
      10: q('En una gráfica de barras cada línea vale 20. Una barra queda a mitad de camino entre 20 y 40. ¿Cuánto vale?', [
        no('20, la línea de abajo', 'La barra pasó esa línea. ¿Se te queda el pedazo de más?'),
        si('30'),
        no('21, un poquito más', 'Mitad de camino no es un poquito. ¿Cuánto es la mitad de un paso de 20?'),
      ], 'Primero, cuánto vale cada línea.'),
      12: q('Dato: a los 3 segundos, una cometa va a 15 m de altura. ¿Cómo se escribe ese punto?', [
        no('(15, 3)', 'El orden importa: el primero es el del eje de abajo. ¿Qué va abajo, el tiempo o la altura?'),
        si('(3, 15)'),
        no('(3 + 15)', 'No se suman: son dos datos distintos que van juntos, cada uno en su eje.'),
      ], 'Dos movimientos, siempre en el mismo orden.'),
      13: { antes: [{ solo: 'cero', di: 'Primero caminas por el eje de abajo hasta el 7. Solo después subes. Mira cuánto vale cada línea antes de contar.' }] },
      14: {
        antes: [{ elige: 'Las líneas van de 40 en 40. Una barra sube tres cuartos del camino entre 80 y 120. ¿Cuánto vale?', opciones: [
          no('83', 'Tres cuartos de un paso no son 3 unidades. ¿Cuánto mide el paso entero?'),
          no('120', 'No llega a esa línea: le falta un cuarto. Cuenta solo lo que sube.'),
          si('110'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 14, otra: 'Es como el tanque de gasolina del carro: si la aguja va en tres cuartos, no tienes 3 litros. Tienes tres cuartos de lo que cabe.' }],
      },
      15: { pistas: ['Primero mira cuánto hay de una línea a la siguiente.', 'Un cuarto de ese paso es dividirlo entre 4; súmalo a la línea de abajo.'] },
      16: q('Las líneas van de 10 en 10 y el grupo rojo juntó 35 botellas. ¿Hasta dónde llega su barra?', [
        no('Hasta la línea del 30', 'Así perderías 5 botellas. ¿Dónde queda el 35 entre dos líneas?'),
        si('A mitad entre 30 y 40'),
        no('Hasta la línea del 40', 'Eso dibujaría botellas que no recogieron. Queda antes de esa línea.'),
      ], 'De la tabla a las barras.'),
      18: q('La línea de distancia de un bus queda horizontal entre el minuto 4 y el 6. ¿Qué hace el bus?', [
        no('Va muy rápido', 'Si fuera rápido, la distancia crecería mucho. ¿La línea sube?'),
        si('Está quieto'),
        no('Se devuelve', 'Al devolverse la distancia bajaría. ¿La línea baja?'),
      ], 'La forma de la línea cuenta la historia.'),
      20: {
        antes: [{ elige: 'La temperatura de una nevera queda en una línea horizontal a la altura del 4. ¿Qué pasa en ese tramo?', opciones: [
          no('La temperatura es cero', 'Horizontal no es estar en el piso de la gráfica. ¿A qué altura está la línea?'),
          si('La temperatura se mantiene en 4 grados'),
          no('La nevera está apagada', 'Si estuviera apagada, algo cambiaría con el tiempo. La línea dice otra cosa.'),
        ], bien: 'Contemos la historia tramo por tramo.' }],
        despues: [{ vamos: 20, otra: 'Piensa en el ascensor de un edificio: sube, se detiene en un piso y baja. Detenido en el piso 4 no quiere decir que esté en el sótano.' }],
      },
      21: { pistas: ['El eje izquierdo son litros. ¿Qué les pasa a los litros cuando la línea sube?'] },
      22: q('Un tanque tenía 10 L a las 7 y 22 L a las 11. ¿Cuánto cambió?', [
        no('32 litros', 'Sumaste los dos niveles. El tanque no tuvo nunca 32 litros. ¿Qué se agregó?'),
        si('12 litros'),
        no('4 litros', 'Ese 4 es de las horas, de 7 a 11. Aquí se pregunta por los litros.'),
      ], 'Son dos restas, siempre final menos comienzo.'),
      24: q('Una caneca tiene 4 L en el minuto 2 y 10 L en el minuto 5. ¿Cuántos litros entran cada minuto?', [
        no('6 litros', 'Eso es lo que entró en total. ¿En cuántos minutos?'),
        si('2 litros'),
        no('5 litros', 'Dividiste 10 entre 2. Pero tienes que repartir lo que subió entre los minutos que pasaron.'),
      ], 'Lo que sube, dividido entre lo que avanza.'),
      26: q('Un estanque sube de 1.4 m a 3.4 m entre las 2 y las 7 de la tarde. ¿Cuánto sube cada hora?', [
        no('2 metros', 'Esos 2 metros son todo lo que subió en la tarde. ¿Fue en una hora?'),
        si('0.4 metros'),
        no('0.5 metros', 'Contaste 4 horas. Cuenta otra vez de las 2 a las 7.'),
      ], 'Hagamos la cuenta con decimales.'),
      27: { pistas: ['Resta los niveles y cuenta las horas de 3 a 6.', 'Para repartir 1.5 entre 3, piensa en 15 décimas.'] },
      28: q('Dos llaves llenan tanques. La roja llega a 16 L en 8 minutos y la verde a 8 L en los mismos 8 minutos. ¿Cuál es más rápida?', [
        no('Iguales: tardan lo mismo', 'Tardan lo mismo, pero no llenan lo mismo. ¿Cuál echa más en ese tiempo?'),
        si('La roja'),
        no('La verde', 'Con el mismo tiempo, la verde llenó menos. ¿Eso es ser más rápida?'),
      ], 'En la gráfica se ve en lo empinado.'),
      30: q('Un compañero entra por el 3 de abajo y lee la respuesta en ese mismo eje. ¿Qué falló?', [
        no('Nada, el 3 es la respuesta', 'El 3 era el dato que ya tenías. ¿Qué te preguntaban?'),
        si('Tenía que subir hasta la línea y leer a la izquierda'),
        no('Debió entrar por la izquierda', 'Entrar por abajo estaba bien. El problema es por dónde salió.'),
      ], 'Mira los errores más comunes.'),
      32: q('Una gráfica de distancia y tiempo tiene un tramo horizontal. ¿Qué hace quien camina en ese tramo?', [
        no('Camina más rápido', 'Si caminara, la distancia cambiaría y la línea se inclinaría.'),
        si('Está quieto'),
        no('Se devuelve a casa', 'Volver haría que la distancia baje. ¿La línea baja?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una gráfica, una planta mide 6 cm el día 2 y 15 cm el día 5. ¿Cuánto crece por día?', opciones: [
      no('9 cm por día', 'Esos 9 cm son lo que creció en total. ¿En cuántos días?'),
      si('3 cm por día'),
      no('5 cm por día', 'Dividiste 15 entre 3. Reparte lo que creció, no la altura final.'),
    ], bien: 'Ejes, escala, forma y rapidez: ya lees una gráfica de verdad.' },
    nota: 'Las líneas de las figuras son rectas por tramos para que la historia se lea fácil; las gráficas reales suelen tener curvas y datos que bailan.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-4.js
// Clase con tutor de icf-cn-medir-4 (relaciones entre cantidades: directa, inversa y al cuadrado).
// Antes de cada explicación va una predicción cotidiana; los errores son creer que todo lo que crece es directo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-4'] = {
    saludo: 'Hoy vas a descubrir cómo cambian dos cantidades juntas: unas crecen a la par, otras se reparten y otras se disparan. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Una boleta de cine cuesta 8 mil pesos. ¿Qué pasa con lo que pagas si compras más boletas?', [
        no('Sigue igual: el precio es fijo', 'El precio de una boleta es fijo, sí. ¿Pero pagas lo mismo por una que por cuatro?'),
        si('Cambia: más boletas, más dinero'),
        no('Baja, porque hay descuento', 'Nadie habló de descuentos. Con el mismo precio por boleta, ¿qué pasa al llevar más?'),
      ], 'A esa manera de ir juntas se le llama relación.'),
      3: q('Algo pasó de 7 a 28. ¿Cuántas veces creció?', [
        no('21 veces', 'Restar dice cuánto se agregó, no cuántas veces cabe el 7 en el 28.'),
        si('4 veces'),
        no('35 veces', 'Sumar no cuenta veces. Prueba: ¿cuántos sietes necesitas para llegar a 28?'),
      ], 'Las palabras doble, mitad y triple dicen por cuánto.'),
      4: { antes: [{ solo: 'cero', di: 'Doble es multiplicar por 2, mitad es dividir entre 2. Para saber cuántas veces creció algo, divide el número nuevo entre el de antes.' }] },
      5: q('Una bicicleta va a 20 km por hora. En dos horas, ¿qué pasa con la distancia?', [
        no('Sigue en 20 km', 'Si siguiera en 20, la bicicleta habría estado quieta la segunda hora.'),
        si('Crece a 40 km'),
        no('Baja a 10 km', 'Andar más tiempo no te devuelve. ¿Qué le pasa a la distancia?'),
      ], 'Cambia una y mira la otra.'),
      7: q('Un pan cuesta 500 pesos. Si compras el doble de panes, ¿qué pasa con el precio?', [
        no('Sube un poquito', 'Cada pan nuevo cuesta lo mismo que el primero. ¿Cuánto más pagas?'),
        si('También se duplica'),
        no('Se queda igual', 'Te llevas más panes. ¿Te los regalan?'),
      ], 'Eso es una relación directa.'),
      9: {
        antes: [{ elige: '4 lapiceros cuestan 10 mil. ¿Qué te conviene calcular primero para llenar la tabla?', opciones: [
          no('10 mil por 4', 'Multiplicar daría 40 mil por 4 lapiceros: más caro que lo que dice el dato.'),
          si('Cuánto vale un solo lapicero'),
          no('10 mil menos 4', 'Restar pesos menos lapiceros mezcla dos cosas distintas. ¿Qué vale uno?'),
        ], bien: 'Con eso se llena toda la tabla.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta para 4 personas: si sabes cuánto lleva cada plato, la preparas para 6 o para 10 sin adivinar.' }],
      },
      10: { pistas: ['Precio de uno: 30 mil entre 5 cuadernos.', 'Para el precio multiplicas; para saber cuántos compras con cierta plata, divides.'] },
      11: q('5 kilos de yuca cuestan 15 mil. ¿Cuánto cuestan 9 kilos?', [
        no('19 mil: sumo 4 mil por 4 kilos más', 'Sumaste mil por kilo. ¿Cuánto vale de verdad un kilo?'),
        si('27 mil'),
        no('45 mil', 'Multiplicaste 15 por 3 como si 9 kilos fueran tres veces 5. ¿Lo son?'),
      ], 'Dos pasos: uno y luego todos.'),
      12: { antes: [{ solo: 'cero', di: 'Primero divide los 14 mil entre los 4 kilos para saber cuánto vale uno. Después multiplica ese valor por 6.' }] },
      13: q('Un camión mueve un montón de arena en 24 horas. Con dos camiones iguales, ¿cuánto tardan?', [
        no('48 horas', 'Más camiones trabajando juntos, ¿demoran más o menos?'),
        si('12 horas'),
        no('24 horas', 'El segundo camión también carga arena. ¿No ayuda en nada?'),
      ], 'Eso es una relación inversa.'),
      15: q('Un taxi de 24 mil se paga entre varios. ¿Qué pasa con lo que paga cada uno si viajan más personas?', [
        no('Paga más', 'El taxi cuesta lo mismo. Si lo reparten más personas, ¿le toca más a cada una?'),
        si('Paga menos'),
        no('Paga igual', 'Si cada uno pagara igual que solo, el taxista cobraría más de 24 mil.'),
      ], 'Busca un total fijo que se reparte.'),
      16: { pistas: ['Duplica la primera cosa e imagina si la segunda sube o baja.', 'Busca un total que no cambia: una alberca, un libro, un trabajo.'] },
      17: {
        antes: [{ elige: '6 máquinas iguales hacen un trabajo en 10 horas. Con 4 máquinas, ¿cuántas horas tardan?', opciones: [
          no('6.7 horas', 'Menos máquinas para el mismo trabajo, ¿terminan antes?'),
          si('15 horas'),
          no('8 horas', 'Restaste 2 horas por las 2 máquinas que faltan. Piensa en el trabajo total.'),
        ], bien: 'Mira el trabajo como un rectángulo de casillas.' }],
        despues: [{ vamos: 17, otra: 'Piensa en pintar una pared con amigos: la pared no cambia. Si llegan menos amigos, cada uno pinta más y tardan más.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Lo fijo es el trabajo: bombas por horas. Calcúlalo primero y luego repártelo entre las bombas nuevas.' }] },
      19: q('¿Cuánto es 5 al cuadrado?', [
        no('10', 'Eso sería 5 por 2, el doble. El 2 pequeño dice otra cosa.'),
        si('25'),
        no('52', 'No se pega el 2 al lado del 5. Dibuja 5 filas de 5 puntos.'),
      ], 'Mira de dónde sale el nombre.'),
      20: { pistas: ['8 por 8 es lo primero.', 'En la segunda, primero 3 por 3, y después por 2.'] },
      21: q('Un patio cuadrado de lado 1 usa una baldosa. Si el lado se duplica, ¿cuántas baldosas usa?', [
        no('2 baldosas', 'Crece a lo largo y también a lo ancho. Dibuja un cuadrado de 2 por 2.'),
        si('4 baldosas'),
        no('3 baldosas', 'Cuenta las filas y las columnas de un patio de lado 2.'),
      ], 'Algunas cosas crecen con el cuadrado.'),
      23: q('Una canica avanza 2 m en el primer segundo de una rampa, y la distancia crece con el cuadrado del tiempo. ¿Cuánto lleva a los 2 segundos?', [
        no('4 metros', 'Así sería si fuera directa: el doble. Pero aquí el tiempo va al cuadrado.'),
        si('8 metros'),
        no('6 metros', 'No se suma de a poco. Haz 2 al cuadrado y multiplícalo por los metros del primer segundo.'),
      ], 'Mira cómo va acelerando.'),
      24: { pistas: ['Primero el tiempo por sí mismo.', 'Luego multiplícalo por los 3 m del primer segundo.'] },
      25: q('Duplicas una cantidad y la otra pasa de 8 a 32. ¿Qué relación es?', [
        no('Directa', 'En la directa la otra se duplica. ¿32 es el doble de 8?'),
        no('Inversa', 'En la inversa la otra baja a la mitad. Aquí subió.'),
        si('Al cuadrado'),
      ], 'Duplica y mira el factor.'),
      26: { antes: [{ solo: 'cero', di: 'Prueba única: duplica la primera cantidad. Si la otra se multiplica por 2, es directa; si queda a la mitad, inversa; si por 4, al cuadrado.' }] },
      27: {
        antes: [{ elige: 'A 30 km/h una moto frena en 6 m. La distancia crece con el cuadrado de la rapidez. ¿Cuánto frena a 90 km/h?', opciones: [
          no('18 m', 'Ese sería el resultado si fuera directa. ¿Qué tipo de relación te dijeron?'),
          si('54 m'),
          no('66 m', 'Sumaste 60 a 6. Primero mira cuántas veces creció la rapidez.'),
        ], bien: 'Tres pasos. Míralos.' }],
        despues: [{ vamos: 27, otra: 'Por eso en la carretera un poco más de velocidad pide mucho más espacio para frenar: no crece a la par, se dispara.' }],
      },
      28: { pistas: ['Divide 100 entre 20 para saber cuántas veces creció.', 'Eleva ese número al cuadrado y multiplícalo por 3.'] },
      29: q('10 obreros tardan 9 días. Con 5 obreros, ¿cuánto tardan?', [
        no('4.5 días', 'Con la mitad de gente, ¿terminan más rápido? Piensa en el trabajo total.'),
        si('18 días'),
        no('9 días', 'Faltan cinco obreros. ¿No se nota en el tiempo?'),
      ], 'Tres errores que cambian la respuesta.'),
      31: q('La distancia de frenado crece con el cuadrado de la rapidez. Si la rapidez se duplica, la distancia…', [
        no('Se duplica', 'Eso pasaría si fuera directa. Aquí la rapidez va al cuadrado.'),
        si('Se multiplica por 4'),
        no('Queda a la mitad', 'Ir más rápido no ayuda a frenar en menos espacio.'),
      ], 'Así lo pregunta el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Si presión por volumen da siempre lo mismo, cuando una sube la otra tiene que bajar en la misma proporción.' }] },
    },
    final: { elige: 'Para cerrar: el lado de una pantalla cuadrada se triplica. ¿Qué pasa con el área?', opciones: [
      no('Se triplica', 'El lado crece a lo largo y a lo ancho a la vez. ¿Es directa?'),
      no('Queda en un tercio', 'Agrandar el lado no achica el área. Eso sería una relación inversa.'),
      si('Se multiplica por 9'),
    ], bien: 'Duplica o triplica y mira el factor: así se reconoce cada relación.' },
    nota: 'Los ejemplos son ideales: máquinas idénticas, precios sin descuento y frenado que depende solo de la rapidez. En la vida real influyen más cosas.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-1.js
// Clase con tutor de icf-cn-movimiento-1 (posición, velocidad, aceleración y gráficas). Las preguntas parten de ideas previas
// reales: «ir rápido es acelerar», «horizontal en la gráfica es quieto siempre», «velocidad negativa es lenta», «el cruce es igual rapidez».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-1'] = {
    saludo: 'Hoy vas a leer un viaje como lo leería un físico: dónde va, qué tan rápido y si está ganando o perdiendo rapidez. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un bus pasa del metro 7 al metro 19 de la calle. ¿Qué cuenta te dice cuánto avanzó?', [
        no('Sumar: 7 + 19', 'Si estabas en 7 y llegaste a 19, ¿avanzaste 26 metros? Mira cuánto cambió.'),
        si('Restar: 19 − 7'),
        no('Multiplicar: 7 × 19', 'Multiplicar junta partes iguales. Aquí solo quieres saber la diferencia entre dos lugares.'),
      ], 'Mira las tres cuentas que vamos a usar.'),
      1: { antes: [{ solo: 'cero', di: 'Si avanza parejo, cada segundo avanza lo mismo. Primero averigua cuánto avanza en uno.' }] },
      2: { pistas: ['Para cada fila pregúntate: ¿es un cambio, un juntar o un repartir?'] },
      3: q('Llegaste a 20 metros de la esquina en 10 segundos. ¿Cuál crees que es tu velocidad?', [
        no('200 metros por segundo', 'Eso sería correr como un avión. Multiplicar da más metros con más tiempo. ¿Cuadra?'),
        si('2 metros por segundo'),
        no('20 metros', 'Eso dice dónde estás, no qué tan rápido. La velocidad junta metros con segundos.'),
      ]),
      4: { pistas: ['La velocidad junta una distancia con un tiempo. Busca la unidad que tiene las dos.'] },
      5: {
        antes: [{ elige: 'En una gráfica de posición contra tiempo, la línea se queda horizontal un rato. ¿Qué crees que hizo el objeto?', opciones: [
          no('Siguió por un camino plano', 'La gráfica no es un dibujo del camino: dice dónde está en cada instante. ¿Cambió ese dónde?'),
          si('Se quedó quieto'),
          no('Fue muy rápido', 'Si fuera rápido, su posición cambiaría mucho cada segundo. ¿Cambia aquí?'),
        ], bien: 'Míralo en la gráfica.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un diario de viaje que anota la posición cada segundo. Si escribe «40, 40, 40», el carro no se movió, sin importar cómo sea la carretera.' }],
      },
      6: { pistas: ['Mira los últimos tres números: ¿cambian?'] },
      7: q('Un carro avanza 5, luego 15, luego 25 metros en cada segundo. ¿Qué crees que está haciendo?', [
        no('Va a velocidad constante', 'Si fuera constante, avanzaría lo mismo cada segundo. ¿Es lo mismo aquí?'),
        si('Está acelerando'),
        no('Está frenando', 'Cada segundo avanza más que el anterior. ¿Eso es frenar?'),
      ]),
      8: { pistas: ['Resta las velocidades; luego reparte ese cambio en los 4 segundos.'] },
      9: {
        antes: [{ elige: 'Un bus va a 60 km/h en la autopista, parejo, sin subir ni bajar la rapidez. ¿Está acelerando?', opciones: [
          no('Sí, porque va muy rápido', 'Acelerar no es ir rápido: es cambiar la rapidez. ¿Cambió la suya?'),
          si('No: su velocidad no cambia'),
          no('Sí, porque el motor está prendido', 'El motor prendido no dice si gana rapidez. Mira el velocímetro: ¿se mueve la aguja?'),
        ], bien: 'Rápido y acelerado no son lo mismo. Mira.' }],
        despues: [{ vamos: 9, otra: 'La velocidad es tu saldo en el banco; la aceleración, cuánto te consignan o te quitan cada mes. Un saldo alto puede no cambiar nada.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Empieza en 8. Cada segundo le sumas 3. Cuenta cuántas veces sumas en 4 segundos.' }] },
      11: q('Recorres 100 m en 20 s, parando 5 s en la mitad. ¿Qué crees que pasa con tu velocidad media?', [
        no('No cuenta la parada: solo el tiempo en movimiento', 'La media mira todo el viaje, de principio a fin. ¿El reloj se detuvo en la parada?'),
        si('Es 100 entre 20, con la parada incluida'),
        no('No se puede calcular si hubo parada', 'Sí se puede: solo necesitas la distancia total y el tiempo total.'),
      ]),
      12: { pistas: ['Media: 30 km entre las 2 horas. Rodando: quita la media hora de parada.'] },
      13: q('Pili va en 0, 12, 20 y 24 m en los segundos 0, 1, 2 y 3. ¿Qué crees que hace?', [
        no('Va parejo', 'Resta posiciones seguidas: ¿avanza lo mismo cada segundo?'),
        no('Va cada vez más rápido', 'Los números crecen, pero mira los saltos: 12, luego 8, luego 4. ¿Crecen o se achican?'),
        si('Va frenando'),
      ]),
      14: { pistas: ['Resta posiciones vecinas para los saltos; para la media usa 30 m entre 3 s.'] },
      15: q('Un ciclista va a 4 m/s durante 7 s. ¿Cuánto crees que avanza?', [
        no('11 m', 'Sumar mezcla metros por segundo con segundos. Piensa: 4 metros en cada uno de los 7 segundos.'),
        si('28 m'),
        no('Menos de 1 m', 'Dividir diría que con más tiempo avanza menos. ¿Cuadra eso?'),
      ]),
      16: {
        antes: [{ solo: 'cero', di: 'Mira qué dato falta en cada fila. Si es la distancia, multiplica. Si es el tiempo o la velocidad, reparte la distancia.' }],
        pistas: ['Fila 1: velocidad por tiempo.', 'Fila 2: ¿cuántas veces caben 6 m/s en 54 m?'],
      },
      17: q('Un robot va en 0, 3, 6 y 9 cm en los segundos 0 a 3. ¿Dónde crees que está a los 4 s si sigue igual?', [
        no('En 4 cm', 'Eso confunde el segundo con la posición. Mira cuánto suma cada segundo.'),
        si('En 12 cm'),
        no('No se puede saber nada', 'Si sigue igual, sí: la serie tiene un patrón. Solo es una deducción con esa condición.'),
      ]),
      18: { pistas: ['Suma 4 cm cada segundo. Del segundo 3 al 6, ¿cuántos segundos faltan?'] },
      19: {
        antes: [{ elige: 'Ahora la gráfica es de **velocidad** contra tiempo y la línea es horizontal en 10 m/s. ¿Qué crees que hace el objeto?', opciones: [
          no('Está quieto', 'Esa lectura era para la gráfica de posición. Aquí el eje dice velocidad: ¿cuánto vale?'),
          si('Va siempre a 10 m/s'),
          no('Está acelerando', 'Acelerar es que la velocidad cambie. ¿Cambia en una línea horizontal?'),
        ], bien: 'Por eso hay que leer los ejes.' }],
        despues: [{ vamos: 19, otra: 'Es como dos termómetros: uno marca la temperatura y otro cuánto sube por hora. Si el segundo marca cero, el primero está estable, no frío.' }],
      },
      20: { pistas: ['El eje dice velocidad. ¿La velocidad está cambiando?'] },
      21: q('En una gráfica de posición, las líneas de Lola y Beto se cruzan a los 2 s. ¿Qué crees que significa?', [
        no('Que iban igual de rápido', 'El cruce es un punto: dice dónde estaban. La rapidez la da otra cosa de la línea.'),
        si('Que estaban en el mismo lugar'),
        no('Que chocaron y se detuvieron', 'Las líneas siguen después del cruce. ¿Se quedaron horizontales?'),
      ]),
      22: { pistas: ['Resta 30 − 10 y reparte en 4 s. ¿La línea sube o baja?'] },
      23: q('Una moto pasa de 6 a 30 m/s en 4 s. ¿Cuál crees que es su aceleración?', [
        no('7.5 m/s²', 'Dividiste la velocidad final entre el tiempo. Pero la moto no empezó quieta. ¿Cuánto cambió?'),
        si('6 m/s²'),
        no('24 m/s²', 'Ese es el cambio total. Falta repartirlo en los segundos.'),
      ]),
      24: { pistas: ['Resta 18 − 4 y reparte en los 7 segundos.'] },
      25: q('Un compañero dice: «un carro que va de regreso a −5 m/s va más despacio que uno a 3 m/s». ¿Qué le dirías?', [
        no('Tiene razón: −5 es menor que 3', 'En números sí, pero aquí el signo dice otra cosa. ¿Qué indicaba el menos en la gráfica?'),
        si('No: el menos es el sentido; va más rápido'),
        no('Tiene razón: ir de regreso es más lento', 'Devolverse no obliga a ir lento. Piensa en un bus que se devuelve por la autopista.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Separa en cada frase: ¿habla del lugar, de la rapidez o del sentido?'] },
      27: q('Un bus se detiene 2 minutos en un semáforo. ¿Cómo crees que se ve en una tabla de posiciones?', [
        no('La posición vuelve a 0', 'Detenerse no es devolverse al paradero. ¿Dónde está mientras espera?'),
        si('El mismo número se repite'),
        no('Los números siguen subiendo igual', 'Si sigue subiendo, el bus se movió. ¿Se movió en el semáforo?'),
      ]),
      28: { pistas: ['Calcula cuánto avanza en cada segundo. Si va más rápido, cada salto es mayor que el anterior.'] },
      30: { antes: [{ solo: 'cero', di: 'Parte de 0 y súmale 10 por cada segundo que pasa.' }] },
    },
    final: { elige: 'Para cerrar: la aguja del velocímetro de un carro marca 80 km/h y no se mueve en toda la recta. ¿Qué describe mejor su movimiento?', opciones: [
      no('Acelera, porque va rápido', 'Acelerar es que la aguja se mueva. ¿Se mueve?'),
      no('Está quieto, porque la aguja no se mueve', 'La aguja quieta dice que la rapidez no cambia, no que sea cero. ¿Qué número marca?'),
      si('Va rápido y con aceleración cero'),
    ], bien: 'Lugar, rapidez y cambio de rapidez son tres cosas distintas. Lee siempre los ejes.' },
    nota: 'Se usa «velocidad» como rapidez con signo, en línea recta. En el plano la velocidad tiene dirección y girar parejo también es acelerar.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-2.js
// Clase con tutor de icf-cn-movimiento-2 (fuerza neta, roce, F = m·a, peso y masa, acción y reacción). Las preguntas parten
// de ideas previas reales: «si se mueve, hay una fuerza a favor», «neta cero es estar quieto», «el peso va en kilos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-2'] = {
    saludo: 'Hoy vas a entender por qué un carrito lleno cuesta más arrancarlo y por qué un ascensor que sube parejo no necesita más jalón que su peso.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Dibujas una fuerza con una flecha. ¿Qué crees que te dice lo largo de la flecha?', [
        no('Qué tan lejos va el objeto', 'La flecha es del empujón, no del camino. ¿Qué cambia si empujas más fuerte?'),
        si('Qué tan grande es la fuerza'),
        no('Cuánto pesa el objeto', 'Puedes dibujar fuerzas de cualquier tamaño sobre la misma caja. ¿Qué representa entonces?'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Primero halla cuánto gana cada segundo: resta las velocidades y reparte en 4 s.' }] },
      2: { pistas: ['Decide primero el lado; luego cuenta tres marcas desde la caja.'] },
      3: q('Una bolsa de un kilo cuelga de un resorte. ¿Qué crees que mide el resorte?', [
        no('La masa, en kilogramos', 'El resorte se estira porque algo lo hala. Lo que mide es un jalón. ¿En qué unidad van los jalones?'),
        si('Una fuerza, en newtons'),
        no('La velocidad de la bolsa', 'La bolsa está quieta. Y sin embargo el resorte está estirado: algo lo hala.'),
      ]),
      4: { pistas: ['Busca un empujón o un jalón con dirección, no una rapidez ni una cantidad de materia.'] },
      5: {
        antes: [{ elige: 'Empujas una caja con 60 N a la derecha y el piso frena con 60 N. ¿Qué crees que pasa con su movimiento?', opciones: [
          no('Va hacia la derecha, porque empujas', 'Tu empujón está, sí, pero hay otra fuerza igual en contra. ¿Qué queda al juntarlas?'),
          si('No cambia'),
          no('No hay fuerzas actuando', 'Hay dos fuerzas, ninguna desapareció. Lo que vale cero es otra cosa.'),
        ], bien: 'Mira cómo se juntan.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una cuerda de tira y afloja: los dos equipos halan duro, pero si halan igual, la cinta del medio no se mueve.' }],
      },
      6: { pistas: ['¿Cuánto le tienes que restar a 80 para que queden 30?'] },
      7: { pistas: ['El carrito queda en equilibrio cuando las dos flechas son del mismo tamaño.'] },
      8: q('Un carro va en línea recta a 80 km/h, siempre igual. ¿Crees que la fuerza neta sobre él es cero?', [
        no('No: si se mueve, algo lo empuja de más', 'Esa es la intuición de todos los días. Pregúntate: ¿su movimiento está cambiando?'),
        si('Sí: su movimiento no cambia'),
        no('No se puede saber sin pesarlo', 'La masa no hace falta. Basta mirar si cambia la rapidez o la dirección.'),
      ], 'La pregunta no es si se mueve. Mira.'),
      9: { pistas: ['Busca dónde cambia la rapidez o la dirección.'] },
      10: q('«Sara arrastró un cajón de 15 kg». ¿Qué crees que es esa oración?', [
        no('Una regla de la física', 'Una regla vale para cualquiera. ¿Esta habla de cualquiera?'),
        si('Un caso: habla de Sara y su cajón'),
        no('Una opinión', 'No dice qué le gusta a nadie: cuenta un hecho de alguien en particular.'),
      ]),
      11: { pistas: ['Busca la que no nombra a nadie ni a un día en particular.'] },
      12: q('Una canica sale con igual empujón en baldosa y en tapete. ¿Dónde crees que llega más lejos?', [
        no('Igual en los dos: el empujón fue igual', 'El empujón fue igual al principio. Después, ¿el piso no hace nada?'),
        si('En la baldosa'),
        no('En el tapete, porque es blando', 'Blando no es resbaloso. Piensa en patinar sobre una alfombra.'),
      ]),
      13: { pistas: ['Supón cierto cada dato y pregúntate si la idea sale ganando, perdiendo o igual.'] },
      14: {
        antes: [{ elige: 'Empujas con la misma fuerza un carrito vacío y uno lleno. ¿Cuál crees que acelera más?', opciones: [
          no('Los dos igual: la fuerza es la misma', 'Recuerda arrancar un carrito de mercado lleno. ¿Cuesta igual?'),
          si('El vacío'),
          no('El lleno, porque pesa más', 'Más masa hace más difícil cambiar su movimiento, no más fácil.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 14, otra: 'Es como repartir una pizza: la fuerza es la pizza y la masa los invitados. Con más invitados, a cada uno le toca menos aceleración.' }],
      },
      15: { pistas: ['Divide la fuerza entre la masa. Con el doble de masa, ¿qué pasa?'] },
      16: { antes: [{ solo: 'cero', di: 'La fuerza no cambia; solo cambia la masa. Antes de mover, piensa: con el doble de masa, ¿la aceleración sube o baja?' }] },
      17: q('Una piedra de 6 kg viaja a la Luna. ¿Qué crees que cambia?', [
        no('Su masa', 'La piedra no pierde pedazos en el viaje. ¿Tiene menos materia?'),
        si('Su peso'),
        no('Nada: sigue igual en todo', 'Allá un resorte se estiraría menos con ella. Algo cambió: el jalón de la Luna es menor.'),
      ]),
      18: {
        antes: [{ solo: 'cero', di: 'Tres cuentas distintas: neta (resta las contrarias), peso (10 N por kilo) y la masa en otro lugar.' }],
        pistas: ['El peso en la Tierra: 18 por 10.', 'La masa es cuánta materia tiene: ¿cambia al viajar?'],
      },
      19: q('Remas empujando el agua hacia atrás. ¿Qué crees que mueve el bote hacia adelante?', [
        no('Tu fuerza, que pasa al bote', 'Tú empujas el agua, no el bote. ¿Quién empuja entonces al bote?'),
        si('El agua, que te empuja de vuelta'),
        no('El viento', 'En un lago sin viento también se rema. Busca quién responde a tu empujón.'),
      ], 'Toda fuerza viene en pareja.'),
      20: { pistas: ['La pareja tiene que ser entre los mismos dos: pie y balón.'] },
      21: q('Al saltar de una patineta, la patineta sale hacia atrás. ¿Qué idea crees que lo explica?', [
        no('El roce del piso', 'El roce frena lo que resbala. Aquí algo arranca. Piensa en quién empuja a quién.'),
        si('Fuerzas en pares'),
        no('El peso de la patineta', 'Su peso es hacia abajo, no hacia atrás. Mira la interacción entre tú y ella.'),
      ]),
      22: { pistas: ['Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.'] },
      23: {
        antes: [{ elige: 'Un libro quieto sobre una mesa: la mesa lo empuja arriba y su peso lo hala abajo. ¿Crees que son una pareja de acción y reacción?', opciones: [
          no('Sí: son iguales y contrarias', 'Iguales y contrarias no basta. ¿Sobre cuántos cuerpos actúan estas dos?'),
          si('No: las dos actúan sobre el libro'),
          no('Sí: por eso el libro no se mueve', 'Que no se mueva se llama equilibrio. Una pareja de acción y reacción actúa en dos cuerpos distintos.'),
        ], bien: 'Esta confusión la aprovecha el examen. Mira.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un saludo de mano: tú aprietas su mano y él la tuya. Cada apretón cae sobre una mano distinta: eso es un par.' }],
      },
      24: { pistas: ['El peso es entre la Tierra y la lámpara. Su pareja debe ser entre esos dos.'] },
      25: q('Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás. ¿Cuál crees que es su aceleración?', [
        no('5.2 m/s²', 'Dividiste solo la fuerza de adelante. ¿Y la de atrás no cuenta?'),
        si('4 m/s²'),
        no('6.4 m/s²', 'Sumaste fuerzas que van al revés. Las contrarias se restan.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'Trabaja al revés: con la masa y la aceleración sale la neta que necesita. Lo que sobra de los 150 N es el roce.' }],
        pistas: ['Neta necesaria: 40 por 2.', 'El roce es lo que le falta a esa neta para llegar a 150.'],
      },
      27: q('Una amiga dice: «una caja de 5 kg pesa 5 kilos». ¿Qué le dirías?', [
        no('Tiene razón: peso y masa son lo mismo', 'En la Luna la masa sigue igual y el peso no. ¿Pueden ser lo mismo?'),
        si('El peso es una fuerza y va en newtons'),
        no('Tiene razón en la Tierra', 'Aun en la Tierra, el peso es un jalón y se mide en otra unidad.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Revisa sentido de las fuerzas, orden de la división y unidades.'] },
      29: q('Un ascensor sube con velocidad constante. ¿Qué crees que pasa con el jalón del cable comparado con su peso?', [
        no('Es mayor: si no, no subiría', 'Así se siente, pero mira su movimiento: ¿está cambiando?'),
        si('Es igual'),
        no('Es menor: va subiendo despacio', 'Si el jalón fuera menor, la neta iría hacia abajo y el ascensor frenaría.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      30: { pistas: ['Primero la neta; después reparte entre los 20 kg.'] },
      32: { antes: [{ solo: 'cero', di: 'Cada kilo pesa unos 10 N. Multiplica.' }] },
    },
    final: { elige: 'Para cerrar: un disco de hockey se desliza sobre hielo casi sin roce, recto y parejo. ¿Qué fuerza neta tiene?', opciones: [
      no('Una hacia adelante, que lo mantiene', 'Si hubiera neta hacia adelante, iría cada vez más rápido. ¿Lo hace?'),
      si('Cero'),
      no('Una hacia atrás, porque al final frena', 'Si casi no hay roce, ¿quién lo frenaría? Mira su movimiento ahora.'),
    ], bien: 'Neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares van en cuerpos distintos.' },
    nota: 'Se usa g ≈ 10 N por kilogramo en vez de 9.8. El roce se toma como una sola fuerza fija, aunque en la realidad depende de varias cosas.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-3.js
// Clase con tutor de icf-cn-movimiento-3 (gravedad, caída libre, masa y peso, órbitas, el aire). Las preguntas parten de
// ideas previas reales: «lo pesado cae primero», «en el espacio no hay gravedad», «lo soltado sale ya con velocidad».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-3'] = {
    saludo: 'Hoy vas a descubrir por qué un martillo y una pluma caen igual en la Luna y por qué flotan los astronautas aunque sí hay gravedad allá arriba.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un dato dice «60 kg». ¿Qué crees que está midiendo?', [
        no('Una fuerza', 'Las fuerzas van en newtons. ¿Qué se mide en kilogramos?'),
        si('La masa: cuánta materia tiene'),
        no('Una velocidad', 'Una velocidad dice metros cada segundo. Mira la unidad.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Halla primero la neta que pide: masa por aceleración. Lo que sobra de los 9 N es el empuje a la izquierda.' }] },
      2: { pistas: ['Mira la unidad de cada número: kg, m/s o N.'] },
      3: q('Sueltas una piedra en la Antártida, al otro lado del mapa. ¿Hacia dónde crees que cae?', [
        no('Hacia arriba en el mapa, se sale de la Tierra', 'Allá la gente camina normal y nadie se cae al espacio. ¿Hacia dónde los hala la Tierra?'),
        si('Hacia el centro de la Tierra, como aquí'),
        no('Hacia el norte, donde está la mayoría de la tierra', 'La Tierra no hala hacia donde hay más continentes. Piensa en una bola: ¿hacia dónde atrae?'),
      ]),
      4: { pistas: ['El mapa no decide hacia dónde se cae. ¿Hacia dónde hala la Tierra?'] },
      5: q('¿De qué crees que depende que dos cuerpos se atraigan más o menos?', [
        no('Solo de su tamaño', 'Un globo enorme casi no atrae nada. Lo que cuenta es otra cosa que tiene el cuerpo.'),
        si('De sus masas y de la distancia entre ellos'),
        no('De si están en el aire o no', 'La Luna atrae a la Tierra a través del espacio vacío. El aire no es lo que manda.'),
      ]),
      6: { pistas: ['Piensa en las dos cosas de las que depende y en quiénes se atraen.'] },
      7: {
        antes: [{ elige: 'En un tubo sin aire sueltas al tiempo una bola de 1 kg y otra de 5 kg. ¿Cuál crees que llega primero?', opciones: [
          no('La de 5 kg: es más pesada', 'La pesada recibe más jalón, sí, pero también cuesta más moverla. ¿Qué pasa al repartir?'),
          si('Llegan al tiempo'),
          no('La de 1 kg: es más liviana', 'Ser liviana no la hace más rápida. Sin aire, ¿qué podría frenar a la grande?'),
        ], bien: 'Míralo.' }],
        despues: [{ vamos: 7, otra: 'Un equipo grande hala más fuerte, pero también tiene más gente que arrastrar. Al repartir, cada uno avanza igual que en un equipo chico.' }],
      },
      8: { pistas: ['Empieza en cero y gana 10 por cada segundo.'] },
      9: q('Tesis: «en la Luna se tarda más en caer». Dato: la piedra era gris. ¿Qué crees que hace ese dato?', [
        no('La apoya', 'El color no dice nada sobre cuánto tardó. ¿Qué tendría que medir para apoyarla?'),
        no('La debilita', 'Para debilitarla, el dato tendría que hablar de la caída. ¿Habla de eso?'),
        si('No pesa'),
      ]),
      10: { pistas: ['Si el aire frena, piensa qué debería pasar al quitarlo.'] },
      11: {
        antes: [{ elige: 'Un astronauta de 60 kg viaja a la Luna. ¿Qué crees que le pasa?', opciones: [
          no('Pierde masa: allá es más liviano', 'No le quitaron ni un gramo de cuerpo. ¿Qué es lo que se siente más liviano?'),
          si('Su masa sigue, su peso baja'),
          no('Nada cambia', 'Allá salta mucho más alto. Algo tuvo que cambiar.'),
        ], bien: 'Mira los números.' }],
        despues: [{ vamos: 11, otra: 'Una maleta tiene la misma ropa adentro en Bogotá y en la Luna. Lo que cambia es cuánto te hala hacia abajo al cargarla.' }],
      },
      12: { pistas: ['La masa no cambia; el peso es la sexta parte.'] },
      13: q('El resorte marca 250 N con un bulto de arroz. ¿Qué crees que mide ese número?', [
        no('La masa del bulto', 'La masa se mide en kilogramos. Fíjate en la unidad.'),
        si('El peso del bulto'),
        no('La velocidad del bulto', 'El bulto está quieto colgado. Lo que marca el resorte es un jalón.'),
      ]),
      14: {
        antes: [{ solo: 'cero', di: 'Separa las dos preguntas: el peso cambia con el lugar; la masa no.' }],
        pistas: ['En la Tierra: 8 por 10.', 'En la Luna el peso es la sexta parte. ¿Y la masa?'],
      },
      15: {
        antes: [{ elige: 'La Luna gira alrededor de la Tierra. ¿Crees que la gravedad de la Tierra la hala?', opciones: [
          no('No, allá ya no hay gravedad', 'Si no la halara nada, se iría en línea recta lejos de nosotros. ¿Qué la mantiene en su vuelta?'),
          si('Sí: la Luna está cayendo alrededor de la Tierra'),
          no('Sí, pero solo de noche', 'La Luna da la vuelta todo el tiempo, también de día. La gravedad no se apaga.'),
        ], bien: 'Orbitar es caer. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pelota amarrada a una cuerda que haces girar: la cuerda la hala hacia ti todo el tiempo, y por eso da vueltas en lugar de salir disparada.' }],
      },
      16: { pistas: ['La gravedad llega hasta allá y la masa no se pierde. ¿Qué hacen ella y la nave juntas?'] },
      17: q('Una manguera echa agua de lado a la misma altura. Si sale más rápido, ¿qué crees que pasa?', [
        no('Cae más despacio', 'La gravedad baja el chorro igual. Lo que cambia es cuánto avanza de lado.'),
        si('Toca el piso más lejos'),
        no('Deja de caer', 'Mientras haya gravedad, el chorro baja. Solo que avanza más antes de tocar.'),
      ]),
      18: { pistas: ['Ordena primero las tres velocidades.'] },
      19: q('Dos hojas iguales: una arrugada en bola y otra plana. Se sueltan juntas en el aire. ¿Qué crees que pasa?', [
        no('Caen juntas: pesan igual', 'En el vacío sí. Pero aquí hay aire. ¿A cuál le choca más aire?'),
        si('La bola llega primero'),
        no('La plana llega primero', 'La plana es como un paracaídas pequeño. ¿El paracaídas acelera o frena?'),
      ], 'No es el peso. Mira.'),
      20: { pistas: ['Su masa y la gravedad siguen iguales. ¿Qué cambió al abrir la tela?'] },
      21: q('Frase: «la gravedad solo actúa sobre lo que va cayendo». ¿Qué hecho crees que la desmiente?', [
        no('El libro es de papel', 'Es cierto, pero no habla de gravedad. Un hecho que desmiente habla de lo mismo.'),
        si('Un libro quieto sobre la mesa tiene peso'),
        no('Las piedras caen rápido', 'Eso habla de algo que sí cae. Busca algo que no cae y aun así sienta gravedad.'),
      ]),
      22: { pistas: ['Busca el hecho que no deja que la frase sea cierta.'] },
      23: q('Una roca se suelta y cae 6 segundos sin aire. ¿Con qué velocidad crees que llega?', [
        no('10 m/s: es lo que gana cada segundo', 'Gana 10 en cada segundo, no 10 en total. ¿Cuántos segundos van?'),
        si('60 m/s'),
        no('70 m/s: empezó con 10', 'Se soltó quieta. ¿Con qué velocidad arranca algo que estaba en tu mano?'),
      ]),
      24: { pistas: ['Arranca en 0 y gana 10 por segundo. La media está a mitad de camino.'] },
      25: q('Un amigo dice: «en la estación espacial no hay gravedad». ¿Qué le dirías?', [
        no('Tiene razón: por eso flotan', 'Si no hubiera gravedad, la estación no daría vueltas: se iría derecho. ¿Qué la curva?'),
        si('Sí hay: caen junto con la estación'),
        no('Tiene razón: el espacio está muy lejos', 'La estación va a unos cientos de kilómetros: muy cerca para la Tierra. Su jalón llega de sobra.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.'] },
      27: q('Se suelta una llave desde un balcón. ¿Qué crees que debe pasar con su velocidad segundo a segundo?', [
        no('Empieza en 10 y se queda en 10', 'La gravedad no se apaga a mitad de la caída. ¿Sigue ganando?'),
        si('Empieza en 0 y sube de 10 en 10'),
        no('Empieza en 10 y sube de 10 en 10', 'El ritmo va bien, pero ¿qué velocidad tenía en tu mano antes de soltarla?'),
      ]),
      28: { pistas: ['Separa cómo caen y cuánto pesan. Una opción acierta en lo primero con una razón falsa.'] },
      30: { antes: [{ solo: 'cero', di: 'Busca qué altura, multiplicada por 20, da 60.' }] },
    },
    final: { elige: 'Para cerrar: en la Luna, sin aire, sueltas juntos un martillo y una pluma. ¿Qué pasa?', opciones: [
      no('El martillo llega primero: pesa más', 'Sin aire, ¿qué podría frenar a la pluma? Recuerda las dos bolas del tubo.'),
      si('Llegan al tiempo'),
      no('No caen: allá no hay gravedad', 'La Luna tiene gravedad, aunque menor. Por eso los astronautas no salen volando.'),
    ], bien: 'Sin aire todo cae igual, la masa no cambia y el peso sí, y orbitar es caer.' },
    nota: 'Se usan 10 m/s cada segundo en vez de 9.8. En caídas largas el aire sí frena, aunque aquí casi siempre se dejó por fuera.',
  };
})();
;
//#archivo js/tutor-icf-cn-ondas-1.js
// Clase con tutor de icf-cn-ondas-1 (qué es una onda, sus medidas, v = λ·f, el sonido, tono y volumen, con medio y sin medio).
// Las predicciones salen del estadio, la piscina, el parlante y la tormenta; los errores son las ideas previas típicas: «la ola
// arrastra el agua», «lo agudo viaja más rápido», «en el espacio se oyen las explosiones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ondas-1'] = {
    saludo: 'Hoy vas a entender qué viaja en una ola, por qué el trueno llega tarde y por qué en el espacio nadie te oye gritar. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Sacudes una cuerda atada a un poste y le amarraste una cinta roja en la mitad. ¿Qué hace la cinta?', [
        no('Viaja hasta el poste', 'La cinta está pegada a la cuerda, y la cuerda no se suelta de tu mano. ¿Cómo llegaría al poste?'),
        si('Solo sube y baja en su sitio'),
        no('Se devuelve hacia tu mano', 'Nada la jala hacia ti. Mira cómo se mueve el trozo de cuerda donde está.'),
      ], 'Algo sí avanza. Mira qué.'),
      1: { antes: [{ solo: 'cero', di: 'Rapidez es distancia entre tiempo: piensa cuántos metros recorre en un solo segundo.' }] },
      3: q('Un corcho flota en una piscina y pasa una ola. ¿Qué le pasa al corcho?', [
        no('La ola lo lleva hasta el borde', 'Si las olas arrastraran el agua, el mar se vaciaría hacia la playa. ¿Qué viaja entonces?'),
        si('Sube y baja, y se queda casi en el mismo sitio'),
        no('Se hunde', 'El corcho flota pase lo que pase. Fíjate solo en si cambia de lugar.'),
      ]),
      4: { pistas: ['Las personas se levantan y se sientan; nadie camina.'] },
      5: q('Empujas y jalas la punta de un resorte largo, en la misma línea del resorte. ¿Cómo se mueven sus vueltas?', [
        no('Suben y bajan, como la cuerda', 'Tu mano no sube ni baja: va hacia adelante y hacia atrás. ¿Qué copian las vueltas?'),
        si('Van y vienen en la dirección en que avanza la onda'),
        no('No se mueven: solo avanza la onda', 'Si nada vibrara, no habría onda. Algo del medio tiene que moverse un poco.'),
      ], 'Son dos maneras de vibrar. Compáralas.'),
      7: q('Una ola de mar sube 1 metro sobre el nivel quieto y baja 1 metro por debajo. ¿Cuánto mide su amplitud?', [
        no('2 metros: de valle a cresta', 'La amplitud se cuenta desde la línea del agua quieta, no desde el fondo del valle.'),
        si('1 metro'),
        no('0 metros: sube y baja lo mismo', 'Que se cancelen no quiere decir que no se mueva. ¿Qué tan lejos sube del nivel quieto?'),
      ], 'Mira cómo se nombra cada parte.'),
      9: q('Si en la misma cuerda caben más crestas, ¿qué le pasa a la longitud de onda?', [
        no('Crece', 'Si metes más carros en la misma calle, ¿quedan más separados o más juntos?'),
        si('Se hace más corta'),
        no('No cambia', 'La longitud de onda es la distancia entre crestas. Si están más apretadas, ¿esa distancia es la misma?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Frecuencia: vibraciones entre segundos. Periodo: lo que tarda una sola, que es 1 entre la frecuencia.' }] },
      12: {
        antes: [{ elige: 'Un corcho hace 8 vibraciones completas en 2 segundos. ¿Cuál es su frecuencia?', opciones: [
          no('16 Hz', 'Multiplicar daría más vibraciones de las que hizo. ¿Cuántas le tocan a cada segundo?'),
          si('4 Hz'),
          no('0.25 Hz', 'Ese número es lo que tarda una vibración: el periodo. La frecuencia cuenta cuántas caben en un segundo.'),
        ], bien: 'Y el periodo es la otra cara.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un reloj de pared: el segundero da 1 vuelta por minuto. Su frecuencia es 1 por minuto y su periodo, 1 minuto por vuelta.' }],
      },
      13: { pistas: ['Reparte los 200 aleteos en los 4 segundos.', 'El periodo es 1 dividido entre lo que te dio la frecuencia.'] },
      14: {
        antes: [{ elige: 'Tu mano vibra 3 veces por segundo y cada onda mide 4 metros. ¿Qué tan rápido avanza la onda?', opciones: [
          no('7 m/s', 'Sumar mezcla metros con vibraciones. Pon las 3 ondas de un segundo en fila: ¿cuánto miden juntas?'),
          si('12 m/s'),
          no('1.33 m/s', 'Dividir haría que más vibraciones dieran menos rapidez. ¿Tiene sentido eso?'),
        ], bien: 'Ponlas en fila y lo ves.' }],
        despues: [{ vamos: 14, otra: 'Es como una fila de vagones de 4 m: si pasan 3 vagones por segundo frente a ti, el tren va a 12 metros por segundo.' }],
      },
      15: { pistas: ['Rapidez entre frecuencia da la longitud. ¿Qué frecuencia deja 8 entre ella igual a 1?'] },
      16: q('En el mismo aire, duplicas la frecuencia de un parlante. ¿Qué pasa con la rapidez del sonido?', [
        no('Se duplica', 'Si los agudos fueran más rápidos, en un concierto oirías el pito antes que el bajo. ¿Pasa eso?'),
        si('Queda igual'),
        no('Baja a la mitad', 'Lo que baja a la mitad es otra cosa. La rapidez, ¿de quién depende?'),
      ], 'La rapidez la pone el medio. Mira.'),
      18: { pistas: ['La rapidez no cambia: la cuerda es la misma.'] },
      19: q('Un parlante suena y tú lo oyes al otro lado del cuarto. ¿Qué te llegó al oído?', [
        no('El aire que estaba junto al parlante', 'Si el aire viajara, sentirías un viento cada vez que suena. ¿Lo sientes?'),
        si('Apretones que se pasan de aire en aire'),
        no('Una luz que no se ve', 'El sonido no cruza el vacío y la luz sí. Entonces no pueden ser lo mismo.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el aire el sonido va a 340 m/s. La longitud de onda sale de repartir esa rapidez entre la frecuencia.' }] },
      21: q('Tocas la misma nota de guitarra, primero suave y luego fuerte. ¿Qué cambió en la onda?', [
        no('La frecuencia', 'Si cambiara la frecuencia, la nota sonaría distinta. ¿Cambió la nota?'),
        si('La amplitud'),
        no('La rapidez', 'El aire es el mismo. Si el sonido fuerte llegara antes, ¿lo notarías?'),
      ], 'Tono y volumen son medidas distintas.'),
      22: { pistas: ['Grave es pocas vibraciones por segundo.', 'Fuerte es que el aire se apriete mucho.'] },
      23: q('Un timbre suena dentro de un frasco. Le sacas todo el aire. ¿Qué pasa?', [
        no('Se oye más fuerte: nada lo estorba', 'El aire no estorba al sonido: es lo que vibra para llevarlo. Sin él, ¿qué vibra?'),
        si('Deja de oírse, aunque se sigue viendo'),
        no('Se deja de oír y de ver', 'La luz del Sol cruza el espacio vacío y llega. ¿Necesita aire para que veas?'),
      ], 'Hay ondas que necesitan medio y otras que no.'),
      24: { pistas: ['El sonido necesita algo que vibre; la luz no.'] },
      25: q('Un sonido de 500 Hz pasa del aire al agua, donde va más rápido. ¿Qué pasa con su frecuencia?', [
        no('Sube, porque va más rápido', 'La frecuencia la decide lo que vibra, el parlante. ¿El parlante cambió?'),
        si('Sigue en 500 Hz'),
        no('Baja: el agua la frena', 'En el agua va más rápido, no más lento. Y la frecuencia no la pone el medio.'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Cuando una onda cambia de medio, la frecuencia se queda, porque la pone quien vibra. Lo que cambia es la rapidez y la longitud.' }] },
      27: q('Ves un rayo y cuentas 4 segundos hasta el trueno. El sonido va a 340 m/s. ¿A qué distancia cayó?', [
        no('A 85 metros', 'Dividir haría que más espera diera menos distancia. ¿Un trueno lejano llega antes o después?'),
        no('A 344 metros', 'Sumar mezcla segundos con metros. ¿Cuánto avanza el sonido en cada uno de esos segundos?'),
        si('A 1 360 metros'),
      ], 'Cuenta de tormenta. Mira.'),
      28: { pistas: ['¿Cuántas veces caben 340 en 2 040?'] },
      29: q('En las películas, las naves explotan en el espacio con un gran estruendo. ¿Qué pasaría de verdad?', [
        no('Se oye, pero más bajito', 'No es cuestión de volumen. ¿Hay algo en el vacío que pueda apretarse y soltarse?'),
        si('Se ve la luz, pero no se oye nada'),
        no('No se ve ni se oye', 'La luz de las estrellas cruza el vacío para llegarte. ¿Por qué esta no?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: {
        antes: [{ elige: 'En el mismo aire se duplica la frecuencia de un parlante. ¿Qué pasa con la longitud de onda?', opciones: [
          no('Se duplica', 'La rapidez es la misma y es longitud por frecuencia. Si una se duplica, ¿la otra también puede?'),
          si('Queda a la mitad'),
          no('No cambia', 'Si nada cambiara, longitud por frecuencia daría el doble de rapidez. ¿Cambió el aire?'),
        ], bien: 'Mira por qué cada opción falsa engaña.' }],
        despues: [{ vamos: 31, otra: 'Es como dar pasos para recorrer la misma calle en el mismo tiempo: si das el doble de pasos, cada paso tiene que ser de la mitad.' }],
      },
      32: { pistas: ['Si el tono no cambió, la frecuencia tampoco.'] },
    },
    final: { elige: 'Para cerrar: en un concierto oyes a la vez el bajo y la flauta aunque estés lejos. ¿Qué te dice eso?', opciones: [
      no('Que el bajo va más rápido porque es más fuerte', 'El volumen es amplitud, no rapidez. ¿Llegan en momentos distintos?'),
      si('Que en el mismo aire todos los sonidos van igual de rápido'),
      no('Que la flauta va más rápido porque es aguda', 'Si fuera así, de lejos oirías la flauta antes que el bajo y la canción se desordenaría.'),
    ], bien: 'Viaja la energía, el medio pone la rapidez y la frecuencia la pone quien vibra.' },
    nota: 'La rapidez del sonido en el aire, 340 m/s, cambia un poco con la temperatura. El corcho en realidad describe un pequeño círculo, no solo sube y baja.',
  };
})();
;
//#archivo js/tutor-icf-cn-ondas-2.js
// Clase con tutor de icf-cn-ondas-2 (reflexión, eco, refracción, lentes, prisma y reflexión total). Las predicciones salen del
// espejo, el cerro, la taza con la moneda y el arcoíris; los errores son las ideas previas típicas: medir el ángulo desde el
// espejo, tomar todo el recorrido del eco como distancia y creer que el agua dobla el pitillo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ondas-2'] = {
    saludo: 'Hoy vas a seguir a la luz y al sonido cuando chocan con algo: por qué rebotan, por qué el pitillo se ve quebrado y cómo un barco mide el fondo del mar.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una linterna apunta acostada sobre la mesa y la vas levantando hasta que alumbra derecho hacia abajo. ¿Qué ángulo forma al final con la mesa?', [
        no('0°', 'El 0° es cuando está acostada, pegada a la mesa. ¿Sigue así al final?'),
        si('90°'),
        no('180°', 'Con 180° el rayo quedaría acostado otra vez, apuntando al otro lado. ¿Eso es «derecho hacia abajo»?'),
      ], 'Ese ángulo va a servir para todo lo que sigue.'),
      1: { antes: [{ solo: 'cero', di: 'Prueba frecuencias: 340 entre la frecuencia tiene que dar 0.5. ¿Qué número cabe 0.5 veces en 340?' }] },
      3: q('Un rayo de luz viaja por el aire y llega al agua de un vaso. ¿Qué le pasa?', [
        no('Sigue recto como si nada', 'Si siguiera recto, la cuchara en el vaso no se vería rara. ¿Se ve normal?'),
        no('Rebota todo', 'Si todo rebotara, no podrías ver el fondo del vaso. ¿Lo ves?'),
        si('Una parte rebota y otra entra doblándose'),
      ]),
      5: q('De noche, con la luz del cuarto prendida, miras por la ventana. ¿Por qué te ves reflejado en el vidrio?', [
        no('Porque de noche el vidrio se vuelve espejo', 'El vidrio es el mismo de día. ¿Qué cambia afuera que hace notar el reflejo?'),
        si('Porque una parte pequeña de la luz rebota en el vidrio'),
        no('Porque el vidrio absorbe la luz', 'Si se la quedara, no verías nada en él. Tu imagen tiene que estar volviendo a tus ojos.'),
      ], 'Rebotar, pasar o quedarse: casi siempre las tres a la vez.'),
      7: {
        antes: [{ elige: 'Un rayo llega a un espejo formando 40° con el espejo. ¿Qué ángulo forma con la normal?', opciones: [
          no('40°: es el mismo', 'La normal y el espejo están en esquina. Si el rayo se acerca a uno, ¿se aleja del otro?'),
          si('50°'),
          no('140°', 'Eso sería contra 180°, una línea recta. Entre el espejo y la normal solo hay una esquina.'),
        ], bien: 'Mira cómo se pasa de uno al otro.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una porción de torta cortada en esquina: si a un lado del cuchillo hay 40°, al otro quedan los que faltan para completar la esquina.' }],
      },
      8: { pistas: ['La normal y el espejo forman una esquina de 90°.'] },
      9: q('Un rayo llega a un espejo a 30° de la normal. ¿Con qué ángulo sale?', [
        no('60°', 'Eso sería medirlo desde el espejo. Aquí los dos ángulos se miden desde la misma línea.'),
        si('30°, al otro lado de la normal'),
        no('Sale por donde llegó', 'Solo vuelve por el mismo camino si llega derecho. Este llega inclinado.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'La normal queda en medio: el rayo que llega a un lado y el que sale al otro, con el mismo ángulo. El ángulo entre los dos es la suma.' }] },
      12: q('Gritas frente a una pared y el eco vuelve en 1 segundo. El sonido va a 340 m/s. ¿A qué distancia está la pared?', [
        no('A 340 metros', 'En ese segundo el sonido fue hasta la pared y además regresó. ¿Cuánto de ese camino fue solo la ida?'),
        si('A 170 metros'),
        no('A 680 metros', 'Si la pared estuviera tan lejos, el sonido ni habría llegado en un segundo. Mira cuánto alcanza a recorrer.'),
      ]),
      13: { pistas: ['Rapidez por tiempo da el recorrido completo.', 'La profundidad es solo la ida.'] },
      14: q('Gritas frente a un cerro que está a 425 metros. ¿Qué distancia recorre el sonido hasta que oyes el eco?', [
        no('425 metros', 'Eso es solo hasta el cerro. Para oírlo tú, ¿qué más tiene que hacer el sonido?'),
        si('850 metros'),
        no('212.5 metros', 'Dividir haría que el eco recorriera menos que la distancia al cerro. ¿Alcanza a llegar?'),
      ]),
      15: { pistas: ['En 3.5 s el sonido recorre todo el camino de ida y vuelta.', 'Saca ese recorrido y luego quédate con la mitad.'] },
      16: {
        antes: [{ elige: 'Dos ruedas unidas por un eje pasan inclinadas del pavimento a la arena. Una toca la arena primero. ¿Qué pasa?', opciones: [
          no('Siguen derecho, solo más lento', 'Si frenaran las dos a la vez, sí. Pero una toca la arena antes. ¿Qué hace la otra mientras tanto?'),
          si('El eje gira y cambian de dirección'),
          no('Se devuelven', 'La arena frena, no empuja hacia atrás. ¿Puede algo que solo frena devolverlas?'),
        ], bien: 'Con la luz pasa igual.' }],
        despues: [{ vamos: 16, otra: 'Imagina una fila de soldados marchando que entra en barro de lado: los primeros en pisarlo se frenan y la fila entera gira.' }],
      },
      17: { pistas: ['Al entrar al vidrio, la luz se acerca a la normal.', 'Para que adentro quede a muy poco de la normal, debe llegar poco inclinada.'] },
      18: q('Un rayo de luz entra al agua perpendicular a la superficie, derecho hacia abajo. ¿Se desvía?', [
        no('Sí, se dobla hacia la normal', 'Ya va por la normal. Recuerda las ruedas: si entran de frente, ¿una frena antes que la otra?'),
        si('No, sigue derecho, solo más lento'),
        no('Sí, rebota completo', 'Algo rebota siempre, pero casi toda la luz entra. La pregunta es si cambia de dirección.'),
      ]),
      19: { pistas: ['Al aire la luz va más rápido: es al revés que al entrar.'] },
      21: q('Una moneda en una taza queda tapada por el borde. Alguien echa agua. ¿Qué crees que pasa?', [
        no('Sigue sin verse: el agua no mueve la moneda', 'La moneda no se mueve, pero la luz que sale de ella sí cambia de camino. ¿Dónde se quiebra?'),
        si('Aparece: la luz se quiebra al salir y pasa sobre el borde'),
        no('Aparece porque el agua la levanta', 'Una moneda no flota. Busca qué cambia en el camino de la luz.'),
      ]),
      22: { antes: [{ solo: 'cero', di: 'Fíjate dónde sale la luz del agua: ahí se quiebra y se aleja de la normal. Con más agua, ese quiebre queda más arriba.' }] },
      23: q('Con una lupa al sol puedes quemar un papel. ¿Por qué?', [
        no('El vidrio calienta la luz', 'El vidrio de la lupa está frío. Fíjate en lo que les pasa a los rayos al atravesarla.'),
        si('Junta muchos rayos en un solo punto'),
        no('Agranda el sol', 'Se ve más grande, pero la energía no sale de la nada. ¿Qué hace con los rayos?'),
      ]),
      24: { pistas: ['Más curva, el foco queda más cerca.'] },
      25: q('La luz blanca entra a un prisma y salen colores. ¿De dónde salen?', [
        no('El vidrio pinta la luz', 'Un vidrio transparente no tiene pintura. Si los colores ya venían en la luz, ¿qué hace el prisma con ellos?'),
        si('Ya venían mezclados en la luz blanca'),
        no('El prisma los fabrica con energía propia', 'Un prisma no tiene pila ni se gasta. Solo dobla la luz que le llega.'),
      ], 'Y cada color se dobla distinto.'),
      27: {
        antes: [{ elige: 'La luz sale del agua al aire y la vas inclinando cada vez más. ¿Qué pasa al final?', opciones: [
          no('Siempre sale, cada vez más tendida', 'Al salir se aleja de la normal. Si ya sale rasante, ¿hacia dónde más puede alejarse?'),
          si('Llega un punto en que no sale: rebota toda adentro'),
          no('Se apaga', 'La luz no se gasta por inclinarla. Tiene que ir a algún lado.'),
        ], bien: 'Ese truco lo usan las fibras ópticas.' }],
        despues: [{ vamos: 27, otra: 'Es como lanzar una piedra a ras del agua: si va muy acostada no se hunde, rebota. La luz muy inclinada tampoco logra salir.' }],
      },
      29: q('Un barco manda un sonido al fondo y el eco vuelve en 1.2 s. En el agua el sonido va a 1 500 m/s. ¿Qué tan hondo está?', [
        no('408 metros', 'Esa sería la rapidez del aire. ¿Por qué medio viaja aquí el sonido?'),
        no('1 800 metros', 'Eso es todo lo que recorrió. ¿Ese camino fue solo de bajada?'),
        si('900 metros'),
      ]),
      30: { antes: [{ solo: 'cero', di: 'Dos pasos: rapidez del agua por tiempo da todo el viaje; después, la mitad, porque fue y volvió.' }] },
      31: q('Te dicen que un rayo llega a 30° del espejo y respondes que sale a 30°. ¿Qué te faltó?', [
        no('Nada: sale con el mismo ángulo', 'Sale con el mismo ángulo, sí, pero medido desde otra línea. ¿Desde cuál?'),
        si('Pasar el ángulo a la normal'),
        no('Sumarle 90°', 'Sumar daría más de una esquina. Entre el espejo y la normal hay 90°: ¿se suma o se reparte?'),
      ], 'Esa y otras dos trampas.'),
      33: q('Un estudiante mide en un espejo: 20° y 20°, 35° y 35°, 50° y 50°. ¿Qué puede concluir?', [
        no('Que la luz va igual de rápido al rebotar', 'Él midió ángulos, no tiempos. ¿Puede concluir algo que no midió?'),
        no('Que en todo material pasa igual', 'Solo probó un espejo. ¿Basta un material para hablar de todos?'),
        si('Que en ese espejo el ángulo de salida es igual al de llegada'),
      ]),
      34: { pistas: ['Primero el recorrido total y después la mitad.'] },
    },
    final: { elige: 'Para cerrar: un murciélago chilla y el eco de un insecto vuelve rapidísimo. ¿Qué necesita para saber a qué distancia está?', opciones: [
      no('Solo el tiempo del eco', 'Con el tiempo solo no hay distancia. ¿Qué tan rápido va el sonido en el aire?'),
      si('La rapidez y el tiempo, y quedarse con la mitad'),
      no('Rapidez por tiempo, y listo', 'Ese recorrido incluye el regreso. ¿El insecto está tan lejos como todo el viaje?'),
    ], bien: 'Rebotar, doblarse y el eco de ida y vuelta: ya sigues a las ondas cuando chocan.' },
    nota: 'Las ruedas y los soldados son comparaciones: la luz no tiene ruedas, pero cambia de dirección por la misma razón, al cambiar de rapidez. El ángulo límite del agua, cerca de 49°, va redondeado.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-1.js
// Clase con tutor de icf-cn-organelos-1 (niveles del ser vivo, partes de la célula, organelos, célula animal, vegetal y bacteria).
// Antes de cada explicación va una predicción; los errores son ideas previas reales: la bacteria con núcleo, plantas sin mitocondrias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-1'] = {
    saludo: 'Hoy vas a entrar a una célula y conocer a sus trabajadores: quién guarda los planos, quién da energía y quién arma. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tu corazón está hecho de piezas más pequeñas. ¿Cuál es la pieza más pequeña que sigue viva?', [
        no('El tejido', 'Un tejido es un grupo de algo que trabaja junto. ¿Grupo de qué?'),
        si('La célula'),
        no('El órgano', 'El corazón mismo es un órgano: es lo más grande de esta lista, no lo más pequeño.'),
      ], 'Mira cómo se arma un ser vivo.'),
      2: { antes: [{ solo: 'cero', di: 'Piensa en un edificio: ladrillos forman muros y muros forman cuartos. La célula es el ladrillo, el tejido el muro y el órgano el cuarto.' }] },
      3: q('Miras la piel de tu mejilla a simple vista y se ve lisa. ¿Qué verías al microscopio?', [
        no('Lo mismo, solo que más grande', 'El microscopio agranda, y al agrandar aparecen bordes que no se veían. ¿Qué podrían ser?'),
        si('Muchas unidades separadas: células'),
        no('Átomos sueltos', 'Un microscopio de colegio no alcanza a ver átomos: son muchísimo más pequeños que una célula.'),
      ], 'Mira lo que aparece.'),
      5: q('Toda célula necesita algo que la envuelva y decida qué entra. ¿Cómo crees que es?', [
        no('Una cáscara dura que no deja pasar nada', 'Si no dejara pasar nada, ¿cómo entraría el alimento?'),
        si('Una capa fina que deja pasar unas cosas y frena otras'),
        no('No tiene nada: es un hueco abierto', 'Sin borde, todo lo de adentro se regaría. Algo tiene que contenerlo.'),
      ], 'Mira las tres partes básicas.'),
      7: q('Una célula necesita energía para trabajar. ¿Qué organelo crees que se la entrega lista para usar?', [
        no('El núcleo', 'El núcleo guarda las instrucciones, como un archivo. ¿Un archivo da energía?'),
        si('La mitocondria'),
        no('La membrana', 'La membrana decide qué entra y qué sale, como una portería. No fabrica energía.'),
      ], 'Cada organelo tiene su oficio. Míralos.'),
      8: { antes: [{ solo: 'cero', di: 'Recuerda dos oficios: los **ribosomas** arman proteínas y las **mitocondrias** sacan del alimento la energía que la célula usa.' }] },
      9: q('En un dibujo de célula hay formas alargadas con pliegues por dentro. ¿Qué son?', [
        no('Ribosomas', 'Los ribosomas se dibujan como puntitos negros, muy pequeños. ¿Esto es un puntito?'),
        no('El núcleo', 'El núcleo suele ser la esfera grande. Lo que buscas es alargado y plegado.'),
        si('Mitocondrias'),
      ], 'Mira la forma y el lugar de cada parte.'),
      10: { pistas: ['Una es la línea que encierra todo, otra un punto y otra tiene pliegues.'] },
      11: q('Si la célula fuera un taller, ¿qué parte sería el archivo con los planos?', [
        no('La mitocondria', 'La mitocondria es más bien la planta eléctrica. ¿Dónde se guardan las instrucciones?'),
        si('El núcleo'),
        no('El ribosoma', 'El ribosoma sigue los planos, no los guarda: es el que ensambla.'),
      ], 'Cada tarea con su encargado.'),
      13: q('Un tallo de hierba se sostiene derecho sin tener huesos. ¿Qué crees que tienen sus células que no tienen las tuyas?', [
        no('Huesos muy pequeños', 'Las plantas no tienen huesos, ni grandes ni pequeños. Algo más las mantiene firmes.'),
        si('Una pared firme y una bolsa grande de agua'),
        no('Más mitocondrias', 'Tus células también tienen mitocondrias. Busca algo que tus células no tengan.'),
      ], 'La célula vegetal suma tres cosas propias.'),
      14: { antes: [{ solo: 'cero', di: 'Primero tacha lo que tienen las dos clases de célula. Lo que quede es lo propio de la hoja.' }] },
      15: q('Vas a construir una célula de hoja a partir de una animal. ¿Qué no le hace falta agregar?', [
        no('La pared', 'Sin pared la hoja no tendría forma firme. ¿Esa sí la necesita?'),
        no('Los cloroplastos', 'Está en una hoja que recibe luz. ¿No le servirían para fabricar azúcar?'),
        si('Un flagelo para nadar'),
      ], 'Construyámosla pieza por pieza.'),
      16: { pistas: ['La vacuola es una bolsa de agua que empuja contra la pared.', 'Si esa bolsa se vacía, ¿qué pasa con la firmeza?'] },
      17: q('Una bacteria tiene ADN. ¿Dónde crees que lo guarda?', [
        no('En su núcleo, como todas', 'Ahí está la gran diferencia de la bacteria. ¿Tendrá núcleo?'),
        si('Suelto en una zona del citoplasma'),
        no('En sus mitocondrias', 'La bacteria es tan sencilla que no tiene mitocondrias.'),
      ], 'Mira lo que tiene y lo que le falta.'),
      18: { antes: [{ solo: 'cero', di: 'Dos palabras: **eucariota** es la célula con núcleo; **procariota**, la que no lo tiene. Pro suena a «antes»: las primeras células no tenían núcleo.' }] },
      19: q('Ordena del más grande al más pequeño: virus, bacteria, glóbulo rojo y célula de hoja. ¿Cuál es el más pequeño?', [
        no('La bacteria', 'La bacteria es pequeña, pero hay algo todavía más chiquito que la infecta.'),
        si('El virus'),
        no('El glóbulo rojo', 'Un glóbulo rojo mide unas 7 micras. Hay dos cosas en la lista más pequeñas.'),
      ], 'Mira los tamaños en micrómetros.'),
      20: {
        antes: [{ elige: 'Una célula mide 30 micrómetros y una bacteria, 5. ¿Cuántas bacterias caben en fila a lo ancho de la célula?', opciones: [
          no('150 bacterias', 'Multiplicaste. Con 150 bacterias de 5 la fila sería mucho más ancha que la célula.'),
          no('25 bacterias', 'Restaste. Restar dice cuánto sobra, no cuántas caben.'),
          si('6 bacterias'),
        ], bien: 'Míralas una al lado de la otra.' }],
        despues: [{ vamos: 20, otra: 'Es como cuántos carros de 5 metros caben en una cuadra de 30: no sumas ni multiplicas, preguntas cuántas veces cabe uno en el total.' }],
      },
      21: { pistas: ['Pregunta cuántas veces cabe el número pequeño en el grande.'] },
      22: {
        antes: [{ elige: 'Una célula ya no puede armar proteínas nuevas. ¿Qué parte falló?', opciones: [
          no('Las mitocondrias', 'Si fallaran, faltaría energía. Aquí lo que falta son proteínas. ¿Quién las ensambla?'),
          si('Los ribosomas'),
          no('La membrana', 'La membrana controla lo que entra. Las proteínas se arman adentro, en otro lugar.'),
        ], bien: 'Del efecto se deduce quién falló.' }],
        despues: [{ vamos: 22, otra: 'Es como cuando se va la luz en un barrio: miras qué dejó de funcionar y así sabes si fue el transformador, el cable o el bombillo.' }],
      },
      23: { pistas: ['Una tarea es de portería; la otra, de ensamblar.'] },
      24: q('Una célula de raíz es vegetal. ¿Tendrá cloroplastos?', [
        no('Sí: todas las células vegetales los tienen', 'Los cloroplastos usan la luz. ¿Llega luz bajo tierra?'),
        si('No: bajo tierra no hay luz que usar'),
        no('Sí, pero apagados', 'No es que estén apagados: una célula conserva lo que le sirve para su trabajo.'),
      ], 'Hay células que se salen de la regla.'),
      26: q('Un compañero dice que las plantas no tienen mitocondrias porque ya tienen cloroplastos. ¿Qué opinas?', [
        no('Tiene razón: los cloroplastos las reemplazan', 'Los cloroplastos hacen azúcar con luz. ¿Quién saca la energía de ese azúcar de noche?'),
        si('Se equivoca: las plantas tienen las dos'),
        no('Tiene razón: solo los animales necesitan energía', 'Una planta crece, abre flores y mueve agua. Todo eso gasta energía.'),
      ], 'Es uno de cuatro errores comunes.'),
      28: q('Al microscopio ves células sin núcleo. ¿De qué ser vivo vienen?', [
        no('De un hongo', 'Los hongos tienen células con núcleo. Busca uno que no lo tenga.'),
        no('De una planta', 'La planta tiene pared, pero también núcleo. Esa pista no basta.'),
        si('De una bacteria'),
      ], 'Así lo pregunta el examen.'),
      29: { antes: [{ solo: 'cero', di: 'Usa la pista que descarta más: con núcleo, no es bacteria; sin pared, no es planta ni hongo.' }] },
    },
    final: { elige: 'Para cerrar: encuentras una célula con núcleo, pared y cloroplastos. ¿De dónde viene?', opciones: [
      no('De un animal', 'Las células animales no tienen pared ni cloroplastos.'),
      no('De una bacteria', 'Una bacteria no tiene núcleo. Esta sí.'),
      si('De la parte verde de una planta'),
    ], bien: 'Mira qué partes tiene y para qué sirven: así reconoces cualquier célula.' },
    nota: 'Los dibujos de células son esquemas: en la realidad los organelos están apretados, se mueven y no tienen colores. Los tamaños en micrómetros son valores típicos.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-2.js
// Clase con tutor de icf-cn-organelos-2 (respiración celular: glucosa y oxígeno, mitocondria, ATP, esfuerzo y fermentación).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: respirar es solo inhalar, la planta respira de noche.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-2'] = {
    saludo: 'Hoy vas a descubrir para qué comes y para qué respiras: las dos cosas terminan en el mismo lugar, dentro de cada célula. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Estás dormido, quieto en la cama. ¿Tus células gastan energía?', [
        no('No: solo se gasta al moverse', 'Dormido tu corazón late y respiras. ¿Eso no cuesta nada?'),
        si('Sí: la gastan todo el tiempo'),
        no('Solo el cerebro, porque sueña', 'El cerebro gasta, sí, pero no es el único: el corazón tampoco descansa.'),
      ], 'Mira en qué se va la energía.'),
      3: q('¿De dónde sacan tus células la glucosa?', [
        no('Del aire que respiras', 'Del aire sale otro ingrediente, un gas. La glucosa es un azúcar.'),
        si('De la comida'),
        no('La fabrican con la luz del sol', 'Eso lo hacen las plantas. Tú no haces fotosíntesis.'),
      ], 'Dos ingredientes. Míralos.'),
      5: q('La célula gasta glucosa y oxígeno para sacar energía. ¿Qué crees que sale además de la energía?', [
        no('Oxígeno nuevo', 'El oxígeno es lo que se gasta, no lo que sale. ¿Qué gas botas al exhalar?'),
        si('Dióxido de carbono y agua'),
        no('Nada: todo se vuelve energía', 'Los átomos no desaparecen: se reacomodan en otras moléculas.'),
      ], 'Mira la reacción entera.'),
      6: { antes: [{ solo: 'cero', di: 'Lo que la célula **gasta** entra; lo que **resulta** sale. Piensa qué traes con la comida y el aire, y qué botas al exhalar.' }] },
      7: q('¿La luz participa en la respiración celular?', [
        no('Sí: sin luz no hay energía', 'Tus células respiran también de noche y en un cuarto oscuro. ¿Cómo lo harían?'),
        si('No: solo entran glucosa y oxígeno'),
        no('Solo en las células de la piel', 'La piel no respira distinto por recibir luz. La reacción es la misma en todas.'),
      ], 'Escribámosla con lo que entra y lo que sale.'),
      9: q('La mayor parte de la respiración ocurre dentro de un organelo con pliegues. ¿Cuál?', [
        no('El núcleo', 'El núcleo guarda las instrucciones. Busca uno con pliegues por dentro.'),
        si('La mitocondria'),
        no('El ribosoma', 'El ribosoma arma proteínas y es un puntito, sin pliegues.'),
      ], 'Y allí la energía se guarda en algo pequeño.'),
      11: {
        antes: [{ elige: 'El ATP entrega energía cuando suelta un fosfato. ¿Qué pasa después con él?', opciones: [
          no('Se destruye y hay que comer ATP nuevo', 'El ATP no viene en la comida. Piensa en una pila que se puede usar muchas veces.'),
          si('Se vuelve a cargar con la energía de la respiración'),
          no('Se queda gastado para siempre', 'Si fuera así, la célula se quedaría sin energía en segundos. ¿Qué lo recarga?'),
        ], bien: 'Mira la moneda de energía.' }],
        despues: [{ vamos: 11, otra: 'Es como un vaso que llenas en el botellón, te lo tomas y lo vuelves a llenar. El vaso no se bota: se recarga.' }],
      },
      12: { pistas: ['Antes de trabajar, la molécula tiene tres fosfatos.', 'Después de entregar energía, le queda uno menos hasta que la recargan.'] },
      13: q('¿Por dónde pasa el oxígeno desde la nariz hasta la mitocondria?', [
        no('Nariz y directo a la célula', 'Tus células del pie están lejos de la nariz. ¿Quién les lleva el oxígeno?'),
        si('Pulmones, sangre, membrana de la célula y mitocondria'),
        no('Pulmones y estómago', 'El estómago recibe la comida, no el aire. Busca el camino por la sangre.'),
      ], 'Mira el viaje.'),
      14: { antes: [{ solo: 'cero', di: 'El CO₂ hace el mismo camino del oxígeno, pero al revés: empieza donde el oxígeno termina.' }] },
      15: q('¿Qué célula crees que tiene más mitocondrias: una del músculo de la pierna o una de la piel?', [
        no('La de la piel: siempre está expuesta', 'Estar expuesta no gasta mucha energía. ¿Cuál se contrae una y otra vez?'),
        si('La del músculo'),
        no('Igual: todas las células son iguales', 'Las células se especializan según su trabajo. ¿Cuál trabaja más?'),
      ], 'Quien trabaja más, necesita más.'),
      16: { pistas: ['¿Una célula muerta gasta energía?'] },
      17: q('Subes corriendo unas escaleras. ¿Por qué respiras más rápido?', [
        no('Para botar el cansancio', 'El cansancio no es un gas. ¿Qué necesitan más tus músculos al correr?'),
        si('Porque tus músculos gastan más oxígeno para sacar energía'),
        no('Porque los pulmones se calientan', 'El calor viene después, de la misma reacción. La causa es lo que piden los músculos.'),
      ], 'Más esfuerzo, más respiración.'),
      18: { pistas: ['Piensa en la reacción: si hay más trabajo, hay más reacción.', 'Más reacción gasta más de lo que entra y suelta más de lo que sale.'] },
      19: q('Quieto se gastan 2 porciones de oxígeno por minuto, barriendo 4 y bailando 8. Alguien gastó 40 en 10 minutos. ¿Qué hacía?', [
        no('Bailaba: 40 es mucho', 'Es mucho, pero en 10 minutos. Mira cuánto es en uno solo.'),
        si('Barría'),
        no('Estaba quieto', 'Quieto en 10 minutos serían solo 20. Reparte los 40 entre los minutos.'),
      ], 'Primero se reparte entre los minutos.'),
      21: q('Por cada glucosa entran 6 de oxígeno. Con 5 glucosas, ¿cuántas moléculas de CO₂ salen?', [
        no('6', 'Así es con una sola glucosa. Aquí hay cinco.'),
        no('11', 'Sumaste 5 y 6. La receta se repite completa por cada glucosa.'),
        si('30'),
      ], 'La regla del seis. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Cada glucosa trae su propia receta de seis. Multiplica el seis por cuántas glucosas hay.' }] },
      23: {
        antes: [{ elige: 'Haces pan con levadura en una masa sin aire. ¿Por qué crees que se infla?', opciones: [
          no('Porque la levadura produce oxígeno', 'Sin aire no hay oxígeno que soltar. ¿Qué gas sale cuando se gasta azúcar?'),
          si('Porque la levadura gasta el azúcar y suelta CO₂'),
          no('Porque el calor del horno estira la harina', 'La masa crece antes del horno, mientras reposa. Algo vivo está trabajando.'),
        ], bien: 'Mira qué pasa cuando falta oxígeno.' }],
        despues: [{ vamos: 23, otra: 'Fermentar es como cocinar con una estufa de leña pequeña cuando no hay gas: sirve, pero rinde mucho menos.' }],
      },
      24: { pistas: ['¿En cuál hay oxígeno disponible?'] },
      25: q('Alguien dice que las plantas solo respiran de noche. ¿Qué opinas?', [
        no('Tiene razón: de día hacen fotosíntesis', 'Hacen fotosíntesis de día, sí. ¿Pero sus células dejan de gastar energía mientras tanto?'),
        si('Se equivoca: respiran todo el día y toda la noche'),
        no('Tiene razón: las plantas no gastan energía de día', 'Una planta crece y mueve agua a toda hora. Eso cuesta energía.'),
      ], 'Es uno de los errores más comunes.'),
      27: q('Un ratón está en un frasco cerrado y el oxígeno del frasco disminuye. ¿Qué lo explica?', [
        no('El ratón fabrica oxígeno', 'Si lo fabricara, el oxígeno subiría. El dato dice lo contrario.'),
        si('Sus células gastan oxígeno al respirar'),
        no('El vidrio absorbe el oxígeno', 'El vidrio no reacciona con el aire. Lo que cambia algo es el ser vivo.'),
      ], 'Así lo pregunta el examen.'),
      28: { antes: [{ solo: 'cero', di: 'La levadura es un hongo: no hace fotosíntesis. Piensa qué gas suelta un ser vivo que gasta azúcar.' }] },
    },
    final: { elige: 'Para cerrar: una planta en un frasco cerrado y a oscuras. ¿Qué pasa con el aire del frasco?', opciones: [
      no('Sube el oxígeno: las plantas siempre lo producen', 'Producir oxígeno pide luz. A oscuras, ¿qué hacen sus células?'),
      no('Nada: a oscuras la planta descansa', 'Sus células siguen vivas y gastando energía, con o sin luz.'),
      si('Baja el oxígeno y sube el CO₂'),
    ], bien: 'Glucosa y oxígeno entran, CO₂ y agua salen, y el ATP lleva la energía: eso es respirar de verdad.' },
    nota: 'La reacción de la lección resume decenas de pasos. Además, una parte de la energía de la glucosa no alcanza a guardarse en ATP y se pierde como calor.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-3.js
// Clase con tutor de icf-cn-organelos-3 (fotosíntesis: de dónde sale la materia de una planta, cloroplastos, luz, día y noche).
// Las preguntas parten de ideas previas reales: «la planta come tierra», «de noche no respira», «la luz pesa».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-3'] = {
    saludo: 'Hoy vas a descubrir de dónde saca un árbol los kilos que pesa, si nunca come. Yo te pregunto primero y luego lo miramos en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: {
        antes: [{ elige: 'Un arbolito de 2 kilos crece en una matera y años después pesa 70. ¿Qué crees que le pasó a la tierra de la matera?', opciones: [
          no('Perdió unos 68 kilos', 'Si la planta se comiera la tierra, la matera quedaría casi vacía. ¿Has visto materas que se vacíen al crecer la mata?'),
          si('Casi no perdió peso'),
          no('Ganó peso, como la planta', 'Las raíces no le agregan tierra a la matera. ¿De dónde saldría ese peso extra?'),
        ], bien: 'Entonces el peso salió de otro lado. Mira el experimento.' }],
        despues: [{ vamos: 0, otra: 'Piensa en un pastelero: la harina y el agua forman la torta; el horno pone la energía. Para la planta, el agua y un gas del aire son la harina; la luz es el horno.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Un micrómetro (µm) es una milésima de milímetro. No importa lo pequeño: para saber cuántos caben en fila, divides el largo total entre el largo de uno.' }] },
      2: { pistas: ['La luz se nota, pero ¿una linterna pesa más cuando está encendida?', 'Busca las dos cosas materiales que entran a la planta: una por la raíz y otra por la hoja.'] },
      3: q('Una planta toma cosas del suelo y del aire. ¿Por dónde crees que entra el gas que usa?', [
        no('Por la raíz, junto con el agua', 'La raíz está enterrada, lejos del aire. ¿Qué parte de la planta está bañada en aire todo el día?'),
        si('Por poros diminutos de las hojas'),
        no('Por las flores', 'Muchas plantas pasan meses sin flores y siguen creciendo. ¿Qué parte tienen siempre al aire?'),
      ], 'Cada cosa tiene su puerta. Mira.'),
      5: {
        antes: [{ elige: 'La planta fabrica azúcar con agua y CO₂ usando luz. ¿Qué gas crees que suelta al aire mientras tanto?', opciones: [
          no('Dióxido de carbono', 'Ese gas es justo uno de los ingredientes. ¿Una cocina bota la harina que necesita para la torta?'),
          si('Oxígeno'),
          no('Ningún gas', 'Si no soltara nada, ¿de dónde vendrían las burbujas que salen de una planta de acuario al sol?'),
        ], bien: 'Esa es la receta completa.' }],
        despues: [{ vamos: 5, otra: 'Es como armar fichas de lego: separas las piezas del CO₂ y del agua y las vuelves a unir de otra forma. Lo que sobra sale como oxígeno.' }],
      },
      6: { pistas: ['Tú inhalas oxígeno y exhalas dióxido de carbono. La fotosíntesis va al revés.'] },
      7: q('La luz llega a la hoja. ¿Qué crees que le aporta a la planta?', [
        no('Materia: por eso crece', 'Si la luz trajera materia, un cuarto iluminado se llenaría de algo. ¿Una lámpara encendida pierde peso?'),
        si('Energía para hacer la reacción'),
        no('Agua, porque calienta', 'El calor más bien seca. El agua tiene su propia puerta, abajo en el suelo.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Pregúntate de cada cosa: ¿viene del aire o del suelo? Lo del aire usa los estomas; lo del suelo, la raíz.' }] },
      9: q('Las hojas son verdes. ¿Qué crees que pasa con la luz verde que les llega?', [
        no('La absorben toda: por eso son verdes', 'Si se tragaran el verde, no lo veríamos. Vemos el color que llega a nuestros ojos. ¿De dónde viene?'),
        si('La reflejan más que las otras'),
        no('El color no tiene que ver con la luz', 'Un objeto se ve de un color por la luz que devuelve. ¿Qué devuelve una hoja?'),
      ], 'El pigmento verde tiene nombre. Mira dónde está.'),
      11: q('¿Crees que la raíz de una zanahoria, enterrada, hace fotosíntesis?', [
        no('Sí, todas las células de la planta la hacen', 'La receta necesita luz. ¿Cuánta luz llega bajo la tierra?'),
        no('Sí, porque es anaranjada y tiene pigmento', 'No cualquier pigmento sirve: hace falta el verde que capta la luz, y además luz.'),
        si('No, está a oscuras y no tiene cloroplastos'),
      ]),
      12: { pistas: ['El cactus casi no tiene hojas; mira qué parte suya es verde.', 'Del nabo, lo blanco crece bajo tierra. ¿Qué parte queda arriba, al sol?'] },
      13: {
        antes: [{ elige: 'Acercas una lámpara a una planta de acuario cada vez más. ¿Qué crees que pasa con las burbujas?', opciones: [
          no('Suben sin parar mientras más cerca', 'Una fábrica con más energía produce más, pero ¿si se le acaba otro ingrediente?'),
          si('Suben, pero llega un punto en que casi no aumentan'),
          no('No cambian: la luz no influye', 'Sin luz la receta no corre. ¿Puede dar igual tener más o menos?'),
        ], bien: 'Mira el experimento.' }],
        despues: [{ vamos: 13, otra: 'Es como una panadería: con más hornos hace más pan, hasta que se le acaba la harina. Ahí ya no sirve otro horno.' }],
      },
      15: q('Tres vasos iguales con planta dan 22, 11 y 4 burbujas por minuto. Solo cambió la lámpara. ¿Cuál tenía la lámpara más cerca?', [
        no('El de 4: la luz cerca calienta y frena', 'Aquí lo único distinto fue la luz. ¿Más luz hace la receta más lenta o más rápida?'),
        si('El de 22'),
        no('No se puede saber', 'Sí se puede: cambió una sola cosa. Liga cada conteo con cuánta luz recibe.'),
      ]),
      16: { pistas: ['Primero ordena 5, 12 y 19 de mayor a menor.'] },
      17: q('Es de noche y una planta está a oscuras. ¿Qué crees que hace?', [
        no('Nada: duerme sin gastar', 'Sus células siguen vivas. Tú duermes y sigues respirando, ¿no?'),
        no('Fotosíntesis más lenta', 'La fotosíntesis necesita la energía de la luz. ¿Hay algo de luz en la oscuridad total?'),
        si('Sigue respirando'),
      ], 'Y de día pasa algo más. Mira.'),
      19: q('Con mucho sol, la planta respira y hace fotosíntesis a la vez. En total, ¿qué gas sale de la hoja?', [
        no('Dióxido de carbono, porque respira', 'Respira, sí, pero la fotosíntesis gasta ese gas más rápido. ¿Cuál de los dos va más rápido con sol fuerte?'),
        si('Oxígeno'),
        no('Ninguno: se compensan exacto', 'Con mucho sol no van a la par: uno de los procesos corre mucho más. Mira cuál.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el armario no hay luz. Pregúntate: ¿qué proceso sigue y cuál se detiene?' }] },
      21: q('Una planta hace fotosíntesis y luego respira. ¿Qué crees que gasta la respiración?', [
        no('Agua y CO₂', 'Esos son los ingredientes de la fotosíntesis. La respiración gasta lo que la fotosíntesis produce.'),
        si('Glucosa y oxígeno'),
        no('Luz', 'La luz no se guarda en un frasco para usarla luego. La respiración usa algo que se fabricó con ella.'),
      ], 'Lo que sale de un proceso entra en el otro. Mira el ciclo.'),
      23: q('La planta fabrica glucosa. ¿Qué crees que hace con ella?', [
        no('Solo la gasta para tener energía', 'Una papa guarda mucho alimento y la madera es dura. ¿De qué estarían hechas?'),
        si('La gasta, la guarda y construye con ella'),
        no('La bota a la tierra', 'Fabricar azúcar le cuesta energía. ¿Para qué la botaría?'),
      ]),
      24: { pistas: ['La yuca es alimento guardado para después.', 'El tronco necesita algo duro para sus paredes.'] },
      25: q('Una compañera dice: «la planta saca su comida de la tierra». ¿Qué le responderías?', [
        no('Tiene razón: por eso se abona', 'El abono trae sales para hacer proteínas, pero ¿recuerdas cuánto bajó la tierra del sauce?'),
        si('No: fabrica su materia con agua y CO₂'),
        no('Tiene razón: la come por la raíz', 'Si así fuera, la matera se vaciaría. Recuerda el experimento del principio.'),
      ], 'Ese es el primer error de la lista. Mira los demás.'),
      26: { pistas: ['Escribe la receta antes de tocar: qué entra y qué sale.'] },
      27: q('Dos matas iguales, una al sol y otra en la sombra; la de sombra crece menos. ¿Qué miras primero para explicarlo?', [
        no('Cuál se regó más', 'Si el riego fue igual, no puede explicar la diferencia. ¿Qué fue lo distinto?'),
        si('Lo único que cambió entre las dos'),
        no('Cuál es más bonita', 'La forma no explica el crecimiento. Busca la condición del experimento que no fue igual.'),
      ]),
      28: { pistas: ['Revisa la receta: ¿el gas que quitaron es ingrediente o producto?'] },
      30: { antes: [{ solo: 'cero', di: 'Si en cada paso solo pasa el 10 %, cada paso divide entre 10. Piensa hacia atrás desde los 50 kJ.' }] },
    },
    final: { elige: 'Para cerrar: un señor cierra una mata en una caja de vidrio al sol, con agua, y crece. ¿De dónde sale casi toda su materia nueva?', opciones: [
      no('De la tierra de la maceta', 'Recuerda el sauce: la tierra casi no bajó. Piensa en qué entra por la hoja.'),
      no('De la luz del sol', 'La luz pone la energía, no los kilos. Un bombillo encendido no gana peso.'),
      si('Del agua y del CO₂ del aire de la caja'),
    ], bien: 'Agua, CO₂ y luz en el cloroplasto: azúcar y oxígeno. Así se hace casi toda la comida del planeta.' },
    nota: 'La receta resumida oculta muchos pasos químicos. Que casi toda la masa venga del CO₂ y del agua es cierto; las sales del suelo aportan una parte pequeña.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-4.js
// Clase con tutor de icf-cn-organelos-4 (nutrientes, digestión y enzimas). Las preguntas parten de ideas previas reales:
// «la enzima se gasta», «cualquier enzima corta todo», «al enfriar se arregla», «la comida pasa entera a la sangre».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-4'] = {
    saludo: 'Hoy vas a seguir tu almuerzo desde el plato hasta tus células, y a conocer a los obreros que lo cortan. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un almuerzo hay arroz, fríjol, aguacate y ensalada. ¿Qué crees que trae cada alimento?', [
        no('Un solo nutriente cada uno', 'El fríjol llena y también construye músculo. ¿Puede traer una sola cosa?'),
        si('Una mezcla, con uno que destaca'),
        no('Todos traen lo mismo', 'Si fuera así, daría igual comer solo arroz todos los días. ¿Por qué se pide un plato variado?'),
      ], 'Míralo plato por plato.'),
      1: { antes: [{ solo: 'cero', di: 'Las partículas se esparcen solas de donde hay muchas a donde hay pocas, como el olor del café que llena la cocina.' }] },
      2: { pistas: ['Pregúntate: ¿cuál es harina, cuál es aceitoso y cuál sirve para construir?'] },
      3: q('El almidón del arroz es una molécula grande. ¿Cómo crees que está hecha?', [
        no('Es una sola pieza que no se puede partir', 'Si no se pudiera partir, tu cuerpo no la podría usar. ¿Qué tiene un collar que se puede desarmar?'),
        si('Es una cadena de piezas iguales, como un collar'),
        no('Es una mezcla de todo tipo de piezas', 'Cada tipo de molécula grande tiene sus propias piezas. No es una bolsa revuelta.'),
      ]),
      4: { pistas: ['Fíjate en el nombre: aminoácidos lleva «amino».'] },
      5: q('Un atleta necesita energía rápida para correr ya. ¿Qué grupo crees que le sirve más rápido?', [
        no('Las proteínas', 'Las proteínas sirven sobre todo para construir y reparar. ¿Usarías ladrillos como combustible?'),
        si('Los carbohidratos'),
        no('Las grasas', 'Las grasas guardan mucha energía, pero de reserva. Piensa en una alcancía frente a la billetera.'),
      ], 'Cada grupo tiene su oficio. Mira.'),
      7: q('Cortas del todo una grasa. ¿Qué piezas crees que salen?', [
        no('Aminoácidos', 'Los aminoácidos son piezas de otra clase de molécula. ¿Una grasa construye músculo?'),
        no('Glucosas', 'Las glucosas forman el almidón. Cada molécula grande tiene sus piezas propias.'),
        si('Glicerol y ácidos grasos'),
      ]),
      9: q('Una porción de yuca da 5 de carbohidratos. ¿Cuántos crees que dan dos porciones?', [
        no('5, porque es la misma yuca', 'Dos platos llenan más que uno. ¿Se suma o se queda igual?'),
        si('10'),
        no('7, porque se suma 2', 'Lo que se repite es la porción entera, no el número de porciones. ¿Cuánto trae cada una?'),
      ]),
      10: {
        antes: [{ solo: 'cero', di: 'Haz una columna por nutriente. Multiplica lo que trae una porción por cuántas porciones hay, y luego suma.' }],
        pistas: ['Proteína: el atún trae 6 por porción y el maní 2.', 'La grasa solo viene del maní: 4 por porción.'],
      },
      11: {
        antes: [{ elige: '¿Crees que un pedazo de pollo pasa entero del intestino a la sangre?', opciones: [
          no('Sí, la sangre lo lleva a los músculos', 'Los vasos sanguíneos son finísimos. ¿Cabe un trozo de pollo por un tubo más delgado que un pelo?'),
          si('No, primero se corta en piezas pequeñas'),
          no('Sí, si se mastica muy bien', 'Masticar parte en trocitos, pero las moléculas siguen enteras. Hace falta un corte más fino.'),
        ], bien: 'Eso es digerir. Mira el recorrido.' }],
        despues: [{ vamos: 11, otra: 'Es como mudarse: el sofá no pasa por la puerta, así que lo desarmas en piezas, las pasas y lo vuelves a armar adentro.' }],
      },
      12: { pistas: ['Uno empieza mientras masticas; el otro, donde hay ácido.'] },
      13: q('Comes carne. ¿Qué crees que pasa con su proteína al llegar a tu músculo?', [
        no('Se pega tal cual al músculo', 'Nunca llega entera: se cortó en el camino. ¿Qué viaja realmente por la sangre?'),
        si('Llega en aminoácidos y la célula arma proteínas tuyas'),
        no('Se convierte en grasa siempre', 'Las piezas de una proteína son aminoácidos. ¿Para qué las querría la célula?'),
      ]),
      14: q('Una cadena tiene 8 piezas. ¿Cuántos cortes crees que necesitas para dejarlas todas sueltas?', [
        no('8', 'Corta una cadena de 2 piezas: ¿cuántos cortes usaste?'),
        si('7'),
        no('4', 'Con 4 cortes quedan trozos de varias piezas. ¿Todas quedan solas?'),
      ]),
      15: { pistas: ['Prueba con una cadena corta: 3 trozos, ¿cuántos cortes?'] },
      16: {
        antes: [{ elige: 'Una enzima corta una molécula de almidón. ¿Qué crees que le pasa a la enzima después?', opciones: [
          no('Se gasta y desaparece', 'Si se gastara, necesitarías tanta enzima como comida. Piensa en unas tijeras después de cortar papel.'),
          si('Queda igual, lista para otra'),
          no('Se convierte en almidón', 'La enzima no es ingrediente: solo ayuda a cortar. ¿Las tijeras se vuelven papel?'),
        ], bien: 'Mira cómo trabaja.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un abrelatas: solo sirve para latas de su forma, las abre rapidísimo y queda listo para la siguiente.' }],
      },
      17: { pistas: ['Piensa en una llave: ¿abre cualquier puerta?'] },
      18: q('Una enzima se llama «lactasa». ¿Qué crees que corta?', [
        no('Cualquier azúcar', 'Cada enzima encaja con su molécula. Fíjate en el comienzo del nombre.'),
        si('La lactosa de la leche'),
        no('Las proteínas de la leche', 'Las proteínas tienen sus propias enzimas. Compara «lact-asa» con el nombre de un azúcar.'),
      ]),
      20: q('Calientas poco a poco una enzima de tu cuerpo. ¿Qué crees que pasa con su trabajo?', [
        no('Sube sin parar con el calor', 'Fríe un huevo: la clara cambia para siempre. ¿Una proteína aguanta cualquier calor?'),
        si('Sube hasta cerca de 37 °C y luego cae'),
        no('No cambia', 'Las moléculas se mueven distinto con la temperatura. ¿Puede dar igual?'),
      ]),
      21: { pistas: ['Hay una temperatura ideal en el medio; mira qué pasa en los dos extremos.'] },
      22: {
        antes: [{ elige: 'Una enzima se hierve y luego se enfría a 37 °C. ¿Crees que vuelve a trabajar?', opciones: [
          no('Sí, como la que sale de la nevera', 'El frío solo la frena. ¿El hervor le hace lo mismo a su forma?'),
          si('Casi nunca: perdió su forma'),
          no('Sí, y trabaja más rápido', 'Recuerda la clara del huevo cocida. ¿Vuelve a ser líquida al enfriarse?'),
        ], bien: 'Frenar no es dañar. Mira.' }],
        despues: [{ vamos: 22, otra: 'Una llave congelada abre igual cuando se calienta. Una llave derretida y vuelta a enfriar ya no tiene sus dientes: no abre.' }],
      },
      24: q('La amilasa de la saliva llega al estómago, que es muy ácido. ¿Qué crees que le pasa?', [
        no('Trabaja mejor con el ácido', 'Cada enzima tiene su medio preferido. ¿La saliva es ácida como el limón?'),
        si('Se frena'),
        no('Nada: la acidez no importa', 'La forma de una enzima es delicada. Si el calor la cambia, ¿la acidez no podría?'),
      ]),
      25: { pistas: ['La saliva es casi neutra. ¿El estómago también?'] },
      26: q('Dos tubos con almidón y saliva a 37 °C; una saliva fue hervida. Después de unos minutos, ¿cuál crees que sigue oscuro con yodo?', [
        no('El de saliva fresca', 'La saliva fresca tiene la enzima viva. ¿Qué le hace al almidón?'),
        si('El de saliva hervida'),
        no('Los dos se aclaran igual', 'Recuerda lo que le hace el hervor a una enzima. ¿Las dos están en las mismas condiciones?'),
      ], 'Ahora mira por qué esa es la causa.'),
      27: { antes: [{ solo: 'cero', di: 'Oscuro con yodo quiere decir que todavía hay almidón. Claro, que ya se cortó.' }] },
      28: q('Un compañero dice: «cada enzima corta una sola vez y se acaba». ¿Qué le dirías?', [
        no('Tiene razón: por eso comemos enzimas', 'Si se gastara al primer corte, ¿cuántas necesitarías para un plato de arroz?'),
        si('No: sale igual y vuelve a cortar'),
        no('Tiene razón, salvo en el estómago', 'El lugar no cambia cómo trabaja una enzima. Recuerda las tijeras.'),
      ], 'Es uno de los errores más comunes. Mira los demás.'),
      29: { pistas: ['Revisa con cuidado de qué piezas está hecha una proteína y qué le hace el hervor a una enzima.'] },
      30: q('Una enzima corta mucho a pH 2 y casi nada a pH 8. ¿Qué crees que se puede concluir?', [
        no('Que trabaja mejor en medio básico', 'pH 8 es básico, y ahí casi no cortó. Mira dónde cortó más.'),
        si('Que prefiere un medio ácido'),
        no('Que trabaja igual en cualquier medio', 'Los dos datos son muy distintos. ¿Cuadra eso con «igual»?'),
      ]),
      31: { pistas: ['Concluye solo con lo medido: no supongas qué pasaría a otras temperaturas.'] },
      33: { antes: [{ solo: 'cero', di: 'Cada paso de pH por debajo de 7 hace el medio 10 veces más ácido. Cuenta cuántos ceros tiene 100 000.' }] },
    },
    final: { elige: 'Para cerrar: a alguien le cuesta digerir la leche porque le falta una enzima. ¿Qué tendría sentido?', opciones: [
      no('Tomar cualquier enzima digestiva', 'Cada enzima encaja con su molécula. ¿Una pepsina cortaría el azúcar de la leche?'),
      no('Hervir la leche con sus enzimas', 'El hervor daña las enzimas, no las crea. Piensa en lo que falta.'),
      si('Tomar leche con lactasa o leche ya sin lactosa'),
    ], bien: 'Cortar para absorber, una enzima para cada molécula, y cuidado con el calor y la acidez.' },
    nota: 'Las porciones del plato son números de juego, no tablas de nutrición. Algunas enzimas sí se recuperan tras calentarse; en el cuerpo, casi ninguna.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-1.js
// Clase con tutor de icf-cn-particulas-1 (átomos, símbolos, moléculas, fórmulas y cómo contar átomos).
// Antes de cada explicación va una predicción; los errores son los típicos al leer fórmulas (numerito, número grande, Co y CO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-1'] = {
    saludo: 'Hoy vas a mirar la materia por dentro: átomos que se juntan en moléculas y fórmulas que dicen cuántos hay. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Cortas un cuadro de papel de aluminio por la mitad, y otra vez, y otra. ¿Qué son los pedacitos?', [
        no('Ya no son aluminio: se volvieron polvo', 'El polvo de aluminio sigue brillando y sigue siendo metal. ¿Qué cambió, el material o el tamaño?'),
        si('Siguen siendo aluminio, solo más pequeños'),
        no('Se vuelven otra sustancia, como papel', 'Las tijeras no cambian el material, solo lo parten. Fíjate en qué se conserva.'),
      ], 'Mira hasta dónde se puede seguir cortando.'),
      3: q('¿El aire que respiras está hecho de átomos?', [
        no('No: el aire no es nada', 'El aire infla un balón y mueve las hojas. Algo tiene que haber ahí.'),
        si('Sí, como el agua y tu piel'),
        no('Solo cuando está frío', 'La temperatura no decide de qué está hecho algo. Piensa en el aire caliente de un secador.'),
      ], 'Todo está hecho de átomos. Mira sus símbolos.'),
      5: q('En la escritura «Cl», ¿cuántas clases de átomo hay?', [
        no('Dos: C y l', 'La letra pequeña nunca va sola. ¿A quién acompaña?'),
        si('Una sola: cloro'),
        no('Ninguna: es una abreviatura cualquiera', 'Es un símbolo químico de verdad. Lo encuentras en la sal de cocina.'),
      ], 'Hay una regla para leer los símbolos.'),
      6: { antes: [{ solo: 'cero', di: 'Cuenta solo las **mayúsculas**: cada una abre un símbolo. La minúscula que sigue es parte del mismo símbolo.' }] },
      7: q('Dos átomos de hidrógeno se unen. ¿Qué forman?', [
        no('Dos moléculas', 'Van unidos, así que se mueven como una sola pieza. ¿Cuántas piezas hay?'),
        si('Una molécula'),
        no('Un átomo más grande', 'Los dos siguen siendo átomos de hidrógeno, solo que ahora unidos.'),
      ], 'Mira cómo se juntan.'),
      9: q('La fórmula CO₂ trae un 2 pequeño después de la O. ¿De quién es ese 2?', [
        no('Del carbono y del oxígeno', 'El numerito no se reparte. Mira a qué letra está pegado.'),
        si('Solo del oxígeno'),
        no('Del carbono', 'El 2 va justo después de la O. ¿A cuál de las dos le toca?'),
      ], 'El numerito cuenta los átomos del símbolo de antes.'),
      11: q('En SO₂, la S no lleva numerito. ¿Cuántos átomos de azufre hay?', [
        no('Cero', 'Si no hubiera azufre, ¿por qué escribirían la S?'),
        si('Uno'),
        no('Dos, como el oxígeno', 'El 2 está pegado a la O, no a la S. Cada letra tiene su propio número.'),
      ], 'Vamos a armar la molécula.'),
      12: { antes: [{ solo: 'cero', di: 'Lee la fórmula letra por letra: cada símbolo con el número que tiene justo después. Si no hay número, cuenta uno.' }] },
      13: {
        antes: [{ elige: 'El alcohol antiséptico es C₂H₆O. ¿Cuántos átomos tiene una molécula?', opciones: [
          no('8 átomos', 'Sumaste el 2 y el 6. ¿Y la O del final, que no tiene numerito?'),
          si('9 átomos'),
          no('3 átomos', 'Contaste los símbolos, no los átomos. Los numeritos dicen cuántos hay de cada uno.'),
        ], bien: 'Míralo sumando símbolo por símbolo.' }],
        despues: [{ vamos: 13, otra: 'Es como la lista del mercado: «2 panes, 6 huevos, leche». Si no dice cuánta leche, llevas una. Y el total es la suma de todo.' }],
      },
      14: { pistas: ['Anota cuántos átomos hay de cada símbolo; donde no hay número, escribe 1.', 'Luego suma todo lo que anotaste.'] },
      15: q('¿Qué dice el 2 grande en «2 H₂O»?', [
        no('Que hay dos hidrógenos', 'Los dos hidrógenos los cuenta el numerito pequeño. El de adelante dice otra cosa.'),
        si('Que hay dos moléculas de agua'),
        no('Que hay dos oxígenos en una molécula', 'Una molécula de agua tiene un solo oxígeno. El número grande va con toda la fórmula.'),
      ], 'El número grande cuenta moléculas.'),
      17: {
        antes: [{ elige: '¿Cuántos átomos de oxígeno hay en 4 SO₂?', opciones: [
          no('6 oxígenos', 'Sumaste 4 y 2. Pero son cuatro moléculas y cada una trae dos.'),
          no('2 oxígenos', 'Así es en una sola molécula. ¿Cuántas moléculas hay?'),
          si('8 oxígenos'),
        ], bien: 'Mira por qué se multiplica.' }],
        despues: [{ vamos: 17, otra: 'Piensa en 4 cajas de huevos con 2 huevos cada una: no cuentas huevo por huevo, haces 4 por 2.' }],
      },
      18: { pistas: ['Una molécula de NO₂ trae 1 nitrógeno y 2 oxígenos.', 'Repite eso cinco veces: multiplica cada uno por 5.'] },
      19: q('El oxígeno del aire va en parejas, O₂. ¿Qué es cada pareja?', [
        no('Un átomo', 'Un átomo es una sola bolita. Aquí van dos unidas.'),
        si('Una molécula'),
        no('Una mezcla de dos sustancias', 'Los dos átomos son de oxígeno y están unidos. No hay dos sustancias.'),
      ], 'Átomo o molécula: cuenta cuántas bolitas van unidas.'),
      21: q('Alguien dice: «Cl₂ son dos moléculas de cloro». ¿Es cierto?', [
        no('Sí, por el 2', 'El 2 pequeño cuenta átomos dentro de una pieza. ¿Hay número grande adelante?'),
        si('No: es una molécula con dos átomos'),
        no('No: son dos átomos sueltos', 'El 2 va dentro de la fórmula: esos átomos están unidos, no sueltos.'),
      ], 'Hay cuatro preguntas para juzgar una frase. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Separa tres cosas: el número grande cuenta moléculas, el pequeño cuenta átomos de un símbolo, y dos letras como Co son un solo símbolo.' }] },
      23: q('Tienes 4 átomos de H y 1 de O sueltos. Cada agua gasta 2 H y 1 O. ¿Cuántas moléculas de agua armas?', [
        no('2 moléculas: el hidrógeno alcanza para dos', 'El hidrógeno alcanza, sí. ¿Y el oxígeno, alcanza para la segunda?'),
        si('1 molécula'),
        no('5 moléculas, una por átomo', 'Cada molécula necesita tres átomos juntos, no uno.'),
      ], 'Manda el que se acaba primero.'),
      25: q('El propano es C₃H₈. ¿Cuántos átomos hay en 4 moléculas?', [
        no('11 átomos', 'Eso tiene una sola molécula. ¿Cuántas hay?'),
        no('15 átomos', 'Sumaste 4 a los 11. Cada molécula trae sus 11 átomos completos.'),
        si('44 átomos'),
      ], 'Se hace en dos pasos.'),
      26: { pistas: ['Primero cuenta los átomos de una molécula de C₂H₆.', 'Después repite ese número tres veces.'] },
      27: q('¿Qué diferencia hay entre Co y CO?', [
        no('Ninguna: se escriben casi igual', 'Mira las mayúsculas. ¿Cuántos símbolos abre cada una?'),
        si('Co es un átomo de cobalto; CO une carbono y oxígeno'),
        no('CO es solo la forma en mayúsculas de Co', 'En química las mayúsculas cambian el sentido. Cada una abre un símbolo nuevo.'),
      ], 'Ese es uno de cuatro errores frecuentes.'),
      28: { pistas: ['Para cada cuenta, multiplica el número grande por el pequeño del símbolo que te piden.'] },
      29: q('¿Cuántos átomos hay en total en 2 SO₃?', [
        no('4 átomos', 'Así es en una sola molécula. El 2 de adelante pide otra igual.'),
        no('5 átomos', 'Sumaste el 2 y el 3. Los números no se suman entre sí: cuentan cosas distintas.'),
        si('8 átomos'),
        no('6 átomos', 'Contaste solo los oxígenos. ¿Y el azufre de cada molécula?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en 3 NH₃, ¿cuántos átomos de hidrógeno hay?', opciones: [
      no('3', 'Así es en una sola molécula. El 3 grande pide tres moléculas.'),
      no('6', 'Sumaste 3 y 3. Cada molécula trae sus tres hidrógenos completos.'),
      si('9'),
    ], bien: 'Numerito para los átomos, número grande para las moléculas, y se multiplican: ya lees cualquier fórmula.' },
    nota: 'Dibujamos los átomos como bolitas de colores para pensar con ellos. De verdad no tienen color ni bordes duros, y son muchísimo más pequeños.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-2.js
// Clase con tutor de icf-cn-particulas-2 (sustancia pura y mezcla; elemento, compuesto y cómo separar mezclas).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales (lo transparente es puro, O₃ es compuesto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-2'] = {
    saludo: 'Hoy vas a clasificar cualquier cosa en tres cajas: elemento, compuesto o mezcla. Y a separar mezclas sin romper nada. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Con una lupa mágica miras un clavo de hierro y un frasco de gas cloro. ¿Sus partículas serán iguales?', [
        no('Sí: todo está hecho de las mismas partículas', 'El hierro es duro y gris; el cloro es un gas que huele fuerte. ¿Podrían tener las mismas partículas?'),
        si('No: cada sustancia tiene su propia clase de partícula'),
        no('No se puede saber: son muy pequeñas', 'Son pequeñas, pero las fórmulas Fe y Cl₂ ya nos dicen cómo son.'),
      ], 'Mira lo que muestra la lupa.'),
      3: q('Un frasco tiene dos clases de partícula revueltas. ¿Qué es?', [
        no('Una sustancia pura', 'Pura quiere decir que todas sus partículas son iguales. ¿Lo son?'),
        si('Una mezcla'),
        no('Un elemento', 'Antes de pensar en elementos, cuenta cuántas sustancias hay en el frasco.'),
      ], 'Primera pregunta ante cualquier muestra.'),
      5: q('El nitrógeno del aire va en moléculas N₂, de dos átomos. ¿Es un elemento?', [
        no('No: tiene dos átomos', 'Se cuentan clases de átomo, no átomos. ¿Cuántas clases hay en N₂?'),
        si('Sí: tiene una sola clase de átomo'),
        no('No: es un compuesto de nitrógeno con nitrógeno', 'Un compuesto une átomos de clases distintas. Aquí los dos son iguales.'),
      ], 'Suelto o en moléculas, mira las clases.'),
      7: {
        antes: [{ elige: 'Un frasco tiene solo amoniaco, NH₃: todas sus moléculas son iguales. ¿Es un elemento?', opciones: [
          no('Sí: todas sus partículas son iguales', 'Esa es la primera revisión, y la pasa. Falta la segunda: ¿qué hay dentro de cada partícula?'),
          si('No: cada molécula une dos clases de átomo'),
          no('No: es una mezcla de nitrógeno e hidrógeno', 'Los átomos están unidos en cada molécula, no revueltos sueltos.'),
        ], bien: 'Dos revisiones. Míralas.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar un curso: primero ves si todos llevan el mismo uniforme, y luego si cada uniforme es de una sola tela.' }],
      },
      8: { pistas: ['Revisa cada molécula: ¿cuántas letras mayúsculas tiene su fórmula?', 'Solo sirve la que tiene una única mayúscula.'] },
      9: q('¿Cl₂ es un elemento?', [
        no('No, porque tiene un 2', 'El numerito cuenta átomos, no clases. ¿Cuántos símbolos distintos ves?'),
        si('Sí: tiene un solo símbolo'),
        no('No se sabe sin ver las bolitas', 'La fórmula basta: cada mayúscula es una clase de átomo.'),
      ], 'La fórmula basta.'),
      11: q('El agua une hidrógeno y oxígeno. ¿Podrías separarlos colándola?', [
        no('Sí, con un colador muy fino', 'El H y el O están unidos dentro de cada molécula. Un colador no rompe uniones.'),
        si('No: habría que romper las moléculas'),
        no('Sí, dejándola quieta un rato', 'Si fuera así, el agua se separaría sola en el vaso. ¿Lo has visto?'),
      ], 'Eso es un compuesto. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Cuenta las mayúsculas de la fórmula: una sola es elemento; dos o más unidas en la misma partícula es compuesto.' }] },
      13: {
        antes: [{ elige: 'Revuelves limaduras de hierro con azufre en polvo y pasas un imán. ¿Qué pasa?', opciones: [
          no('El imán no saca nada: ya se unieron', 'Solo las revolviste, no las calentaste. ¿Cada polvo sigue siendo el mismo?'),
          si('El imán levanta el hierro y deja el azufre'),
          no('El imán levanta los dos polvos', 'El azufre no es atraído por los imanes. ¿Cuál de los dos es de hierro?'),
        ], bien: 'Y si se calientan, la historia cambia.' }],
        despues: [{ vamos: 13, otra: 'Revueltos son como arroz con lentejas: cada grano sigue igual y se puede sacar. Unidos son como un pan horneado: ya no sacas la harina.' }],
      },
      14: { pistas: ['Pregunta primero si hay una o varias clases de átomo.', 'Si hay varias, mira si van unidas en la misma partícula o solo una al lado de otra.'] },
      15: q('El aire tiene nitrógeno y oxígeno juntos. ¿Siempre están en la misma proporción exacta?', [
        no('Sí, como en un compuesto', 'En el aire de una montaña o de una cocina cambia un poco. ¿Un compuesto cambiaría así?'),
        si('No: en una mezcla la proporción puede cambiar'),
        no('Sí, porque están unidos', 'En el aire las moléculas andan sueltas, revueltas, no unidas entre sí.'),
      ], 'Así se reconoce una mezcla.'),
      16: { antes: [{ solo: 'cero', di: 'Piensa en la cocina: lo que tiene pedazos de distinto tamaño se cuela; lo que está disuelto aparece cuando el agua se va.' }] },
      17: q('El vinagre lleva agua y ácido acético. ¿En qué caja va?', [
        no('Compuesto, porque es líquido parejo', 'Que se vea parejo no dice cuántas sustancias tiene. ¿Cuántas lleva?'),
        si('Mezcla'),
        no('Elemento', 'Un elemento tendría una sola clase de átomo. El vinagre trae dos sustancias.'),
      ], 'Tres cajas y dos preguntas.'),
      18: { pistas: ['Di primero cuántas sustancias lleva cada muestra.'] },
      19: q('Una caja tiene cuatro átomos de helio y dos de neón. ¿Cuántas clases de partícula hay?', [
        no('6 clases', 'Contaste cada partícula. Cuatro helios iguales, ¿son cuatro clases?'),
        si('2 clases'),
        no('1 clase, porque todo es gas', 'Ser gas no hace iguales a las partículas. El helio y el neón son átomos distintos.'),
      ], 'Se pueden contar dos cosas distintas en una caja.'),
      20: { pistas: ['Clases de partícula: cuenta fórmulas distintas, no cuántas hay.', 'Clases de átomo: cuenta letras mayúsculas distintas en toda la caja.'] },
      21: q('Tienes agua con panela disuelta y quieres recuperar la panela. ¿Qué haces?', [
        no('La cuelo', 'La panela disuelta pasa por el colador junto con el agua. ¿Hay pedazos que retener?'),
        si('Caliento hasta que el agua se evapore'),
        no('Le paso un imán', 'El imán atrae el hierro. ¿La panela es de hierro?'),
      ], 'Cada método aprovecha una diferencia.'),
      23: q('Un vaso de agua pura y uno de agua salada se ven igual. ¿Son lo mismo?', [
        no('Sí: si se ven igual, son la misma sustancia', 'Pruébalos: uno sabe a sal. ¿Qué tiene de más?'),
        si('No: el salado es una mezcla'),
        no('Sí: la sal desaparece en el agua', 'La sal no desaparece: se reparte en pedacitos que no ves. Sigue ahí.'),
      ], 'Lo parejo no siempre es puro.'),
      25: q('Pasas un refresco de color por papel de filtro. ¿El color se queda en el papel?', [
        no('Sí, el filtro atrapa todo lo que no es agua', 'El filtro atrapa pedazos. Lo disuelto está en partes tan pequeñas como las del agua.'),
        si('No: lo disuelto pasa junto con el agua'),
        no('Sí, pero solo si el papel es grueso', 'El grosor del papel no detiene partículas disueltas. ¿Qué haría falta para recuperarlas?'),
      ], 'Mira qué atraviesa el filtro.'),
      26: { antes: [{ solo: 'cero', di: 'El papel de filtro solo detiene **pedazos** que no se disolvieron. Lo disuelto lo atraviesa junto con el agua.' }] },
      27: q('El ozono es O₃: tres átomos de oxígeno unidos. ¿Qué es?', [
        no('Un compuesto, porque tiene tres átomos', 'Se cuentan clases, no átomos. ¿Cuántas letras distintas tiene O₃?'),
        si('Un elemento'),
        no('Una mezcla de tres oxígenos', 'Los tres van unidos en una sola molécula. No están revueltos.'),
      ], 'Ese es un error clásico. Hay otros dos.'),
      29: q('Una muestra tiene moléculas todas iguales, y cada una une átomos de dos clases. ¿Qué es?', [
        no('Una mezcla', 'Una mezcla tiene partículas distintas. Aquí todas son iguales.'),
        no('Un elemento', 'Un elemento tiene una sola clase de átomo. Aquí cada molécula une dos.'),
        si('Un compuesto'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en un frasco hay moléculas de H₂ y de O₂ revueltas, sin unirse. ¿Qué es?', opciones: [
      no('Agua, un compuesto', 'Para ser agua, H y O tendrían que estar unidos en la misma molécula. ¿Lo están?'),
      no('Un elemento', 'Hay dos clases de átomo en el frasco. Un elemento tendría una sola.'),
      si('Una mezcla de dos elementos'),
    ], bien: 'Cuántas sustancias y cuántas clases de átomo: con esas dos preguntas clasificas todo.' },
    nota: 'Muchas cosas de la vida diaria son mezclas aunque parezcan puras; el agua del grifo, por ejemplo, lleva sales disueltas.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-3.js
// Clase con tutor de icf-cn-particulas-3 (temperatura como agitación de partículas, calor que viaja y equilibrio térmico).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: el frío que entra, lo grande que calienta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-3'] = {
    saludo: 'Hoy vas a ver por dentro qué es estar caliente y por qué el café se enfría. Un adelanto: el frío no entra a ningún lado. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pelota rueda rápido y otra despacio. ¿Cuál tiene más energía de movimiento?', [
        no('Las dos igual, si son iguales', 'Son iguales por fuera, pero una va mucho más rápido. ¿Cuál te dolería más si te golpea?'),
        si('La que rueda más rápido'),
        no('La lenta, porque guarda su energía', 'La energía de movimiento crece con la rapidez, no se guarda al ir despacio.'),
      ], 'Grados y energía: mira.'),
      3: q('Un vaso de agua está quieto sobre la mesa. ¿Sus partículas están quietas?', [
        no('Sí: si el vaso no se mueve, ellas tampoco', 'Echa una gota de tinta en agua quieta: se reparte sola. ¿Quién la mueve?'),
        si('No: siempre se están moviendo'),
        no('Solo se mueven si alguien lo revuelve', 'Revolver ayuda, pero sin tocarlo el azúcar también termina repartida. Algo se mueve por dentro.'),
      ], 'Mira lo que pasa al calentar y enfriar.'),
      5: q('Un vaso está a 10 °C y otro a 80 °C. Quieres uno con agitación intermedia. ¿Qué temperatura sirve?', [
        no('5 °C', 'Más frío que el de 10 °C, se agitaría menos que los dos. ¿Eso es intermedio?'),
        si('Cualquiera entre 10 y 80 °C'),
        no('90 °C', 'Más caliente que el de 80 °C, se agitaría más que los dos.'),
      ], 'Intermedio es quedar entre los dos.'),
      7: q('Un termómetro en una olla grande y otro en una taza marcan lo mismo. ¿Qué te dice eso?', [
        no('Que tienen la misma cantidad de partículas', 'El termómetro no cuenta partículas. ¿Qué mide entonces?'),
        si('Que sus partículas se agitan igual en promedio'),
        no('Que tienen la misma energía guardada', 'La olla tiene muchísimas más partículas moviéndose. Eso no lo dice la temperatura.'),
      ], 'Mira qué marca de verdad el termómetro.'),
      8: { antes: [{ solo: 'cero', di: 'Ordena los números: la temperatura más alta es la de partículas más agitadas, y la más baja la de partículas más lentas.' }] },
      9: q('Hay un litro de leche a 8 °C y una taza de chocolate a 68 °C. ¿En cuál se agitan más las partículas?', [
        no('En la leche, porque hay más', 'La cantidad no cambia la agitación promedio. ¿Qué número manda aquí?'),
        si('En el chocolate'),
        no('Igual, porque los dos son bebidas', 'Ser bebida no importa. Fíjate en las temperaturas.'),
      ], 'Basta ordenar las temperaturas.'),
      11: q('Partículas rápidas de un lado y lentas del otro se tocan. ¿Qué pasa al chocar?', [
        no('Las lentas frenan a las rápidas y nadie gana nada', 'En cada choque algo pasa de unas a otras. ¿Las lentas siguen igual de lentas?'),
        si('Las rápidas les pasan energía a las lentas'),
        no('Las lentas les pasan frío a las rápidas', 'El frío no es algo que se entregue. ¿Qué tienen de sobra las rápidas?'),
      ], 'Esa energía que pasa tiene nombre.'),
      12: { pistas: ['Compara 70 y 15. El calor sale de la mayor.'] },
      13: {
        antes: [{ elige: 'Pones una bolsa de hielo a 0 °C sobre tu rodilla a 32 °C. ¿Hacia dónde pasa el calor?', opciones: [
          no('Del hielo a la rodilla: el hielo da frío', 'El frío no viaja. ¿Cuál de los dos tiene más temperatura?'),
          si('De la rodilla al hielo'),
          no('No pasa nada, solo se siente frío', 'Sí pasa algo: el hielo se derrite. ¿De dónde saca la energía?'),
        ], bien: 'Mira por qué sientes frío.' }],
        despues: [{ vamos: 13, otra: 'Es como el agua entre dos tanques conectados: siempre baja del más lleno al más vacío. El calor baja del más caliente al más frío.' }],
      },
      14: { pistas: ['¿Quién está más caliente, tus pies o la baldosa?', 'La flecha sale de ese lado.'] },
      15: q('Un vaso a 80 °C toca otro igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda frío y el frío caliente', 'No se cruzan: se acercan. ¿Qué pasa cuando llegan al mismo número?'),
        si('Hasta que quedan a la misma temperatura'),
        no('Para siempre', 'Si siguiera para siempre, el vaso frío terminaría hirviendo. ¿Qué lo detiene?'),
      ], 'Mira cómo se encuentran.'),
      17: {
        antes: [{ elige: 'Mezclas dos vasos iguales de agua, a 12 °C y a 48 °C. ¿En cuánto quedan?', opciones: [
          no('60 °C', 'Sumaste las dos temperaturas. ¿Mezclar agua tibia la puede dejar más caliente que la más caliente?'),
          si('30 °C'),
          no('36 °C', 'Restaste 48 menos 12. Eso dice cuánto se separan, no dónde se encuentran.'),
        ], bien: 'Míralo con la cuenta.' }],
        despues: [{ vamos: 17, otra: 'Piensa en dos amigos con distinto dinero que lo juntan y lo reparten igual: cada uno queda con la mitad de la suma.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Con dos vasos **iguales**, primero suma las dos temperaturas y después saca la mitad.' }] },
      19: q('«El café está a 70 grados». ¿Eso habla de calor o de temperatura?', [
        no('De calor: el café está caliente', 'El calor es energía que viaja de un cuerpo a otro. ¿Aquí algo está viajando?'),
        si('De temperatura'),
        no('De las dos, es lo mismo', 'Una se lee en el termómetro; la otra pasa entre cosas. No son lo mismo.'),
      ], 'Temperatura no es calor.'),
      21: q('En una noche fría dejas la ventana abierta y la casa se enfría. ¿Qué pasó?', [
        no('Entró el frío de afuera', 'Frío es tener poca temperatura, no una cosa que camine. ¿Qué tenía la casa de más?'),
        si('Salió calor de la casa hacia afuera'),
        no('Entró viento, que es frío por naturaleza', 'El viento solo ayuda a llevar energía. Mira quién estaba más caliente.'),
      ], 'El frío no viaja. Mira.'),
      22: { pistas: ['En cada frase pregunta: ¿lo que viaja es frío o calor?', 'Y si las temperaturas son iguales, ¿hay paso de calor?'] },
      23: q('Una piscina y un balde están a 25 °C. ¿Cuál guarda más energía de movimiento?', [
        no('Iguales: tienen la misma temperatura', 'La temperatura es el promedio de agitación. ¿Cuál tiene más partículas agitándose?'),
        si('La piscina'),
        no('El balde: es más pequeño y se calienta más', 'Los dos están a 25 °C. Ninguno está más caliente que el otro.'),
      ], 'Igual temperatura no es igual energía.'),
      25: q('Metes un huevo a 85 °C en agua a 18 °C. ¿Dónde quedan al final?', [
        no('Justo en la mitad, 51.5 °C', 'La mitad sirve con cantidades iguales de lo mismo. ¿Un huevo y una taza de agua lo son?'),
        si('A una misma temperatura, entre 18 y 85 °C'),
        no('El huevo a 18 y el agua a 85', 'No intercambian temperaturas: se acercan hasta encontrarse.'),
      ], 'Tres preguntas para contar el encuentro.'),
      26: { pistas: ['¿Cuál está más caliente, el jugo o el río?', 'El río es muchísimo más grande: casi no cambia su temperatura.'] },
      27: q('Una chispa de soldadura muy caliente cae en un balde de agua tibia. ¿Quién le da calor a quién?', [
        no('El balde a la chispa, porque es más grande', 'El tamaño no decide la dirección. ¿Quién tiene más temperatura?'),
        si('La chispa al balde'),
        no('Nadie, porque la chispa es muy pequeña', 'Pequeña o no, está mucho más caliente. Algo tiene que pasar.'),
      ], 'Mira los cuatro errores más comunes.'),
      29: q('Una barra de metal caliente se mete en agua fría. ¿Qué ocurre?', [
        no('El frío del agua pasa a la barra', 'Nada llamado frío viaja. ¿Qué tiene la barra de más?'),
        si('Pasa calor de la barra al agua'),
        no('Pasa calor del agua a la barra', 'Al revés no va: el calor no sube solo de lo frío a lo caliente.'),
      ], 'Así lo pregunta el examen.'),
      30: { antes: [{ solo: 'cero', di: 'Dos bloques **iguales**: uno entrega justo lo que el otro recibe, así que se encuentran en la mitad.' }] },
    },
    final: { elige: 'Para cerrar: tocas una baranda de metal en la mañana y la sientes helada. ¿Qué está pasando?', opciones: [
      no('El frío del metal entra a tu mano', 'El frío no viaja. ¿Qué tiene tu mano que no tiene el metal?'),
      si('Tu mano, más caliente, le está pasando calor al metal'),
      no('El metal le pasa calor a tu mano', 'Si eso pasara, la sentirías tibia. ¿Quién está a más temperatura?'),
    ], bien: 'Partículas que se agitan, calor que baja de lo caliente a lo frío hasta empatar: ya lo explicas.' },
    nota: 'La regla de la mitad vale con cantidades iguales de la misma sustancia y sin pérdidas. Con sustancias distintas, cada una cambia su temperatura a su propio ritmo.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-1.js
// Clase con tutor de icf-cn-reacciones-1 (fórmulas, cambio físico y químico, señales, coeficiente y subíndice, balanceo,
// conservación de la masa, clases de reacción). Errores previos reales: «al quemar se pierde masa», «toda burbuja es reacción».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-1'] = {
    saludo: 'Hoy vas a entender qué pasa de verdad cuando algo se quema, se oxida o burbujea, y por qué la masa nunca desaparece. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El dióxido de carbono se escribe CO₂. ¿Cuántos átomos de oxígeno tiene cada molécula?', [
        no('Uno, porque solo hay una O', 'La letra dice qué clase de átomo es. Mira el número pequeño que va pegado a ella.'),
        si('Dos'),
        no('Tres, sumando todo', 'El número pequeño cuenta solo los átomos de la letra que tiene antes, no el total.'),
      ], 'Mira cómo se lee una fórmula.'),
      2: { antes: [{ solo: 'cero', di: 'Una letra sin número pequeño es un solo átomo. El número pequeño cuenta los de la letra que va justo antes.' }] },
      3: q('Echas una pastilla efervescente al agua y salen burbujas. ¿De dónde sale ese gas?', [
        no('Del aire que estaba dentro de la pastilla', 'La pastilla es compacta. Además, el gas sigue saliendo mientras se deshace. ¿Se fabrica algo nuevo?'),
        si('Se forma de las sustancias de la pastilla'),
        no('Del agua que hierve', 'El agua está fría. Las burbujas salen solo donde está la pastilla.'),
      ], 'Eso es una reacción.'),
      5: q('Se rompe un vaso de vidrio. ¿Es un cambio químico?', [
        no('Sí, porque el vaso cambió mucho', 'Cambió la forma, pero ¿los pedazos dejaron de ser vidrio?'),
        si('No, sigue siendo vidrio'),
        no('Sí, porque no se puede volver atrás', 'Que no se pueda arreglar no lo vuelve químico. Pregúntate si apareció una sustancia nueva.'),
      ], 'La clave es si aparece algo nuevo.'),
      7: q('Hierves agua y salen burbujas. ¿Hubo una reacción química?', [
        no('Sí, las burbujas siempre son reacción', 'Esas burbujas son vapor de agua. ¿El vapor es otra sustancia o la misma?'),
        si('No: sigue siendo agua'),
        no('Sí, porque hubo calor', 'El calor puede ayudar a una reacción, pero aquí ¿qué sustancia nueva salió?'),
      ], 'Las señales son pistas, no pruebas.'),
      8: { pistas: ['Pregunta en cada caso si al final hay algo que antes no estaba.', 'Si el gas ya estaba disuelto, no es nuevo.'] },
      9: q('Una molécula de CO y una de O₂ se juntan para formar CO₂. Si sale una sola molécula de CO₂, ¿qué pasa?', [
        no('Todo cuadra perfecto', 'Cuenta oxígenos: uno del CO y dos del O₂, contra los que tiene un CO₂.'),
        si('Sobra un oxígeno'),
        no('Falta un carbono', 'Cuenta los carbonos: hay uno antes y uno después.'),
      ], 'Los átomos no se crean ni se destruyen.'),
      10: { pistas: ['Cada Cl₂ trae dos cloros.', 'Cada NaCl lleva un sodio y un cloro.'] },
      11: q('En 3H₂O₂, ¿cuántos átomos de hidrógeno hay en total?', [
        no('2', 'Eso tiene una sola molécula. El número grande dice cuántas hay.'),
        no('5, sumando 3 y 2', 'El número grande dice cuántas moléculas; el pequeño, cuántos hidrógenos tiene cada una. ¿Se suman o se repiten?'),
        si('6'),
      ], 'Mira qué hace cada número.'),
      12: { pistas: ['Cada molécula de NH₃ trae 3 hidrógenos.'] },
      13: {
        antes: [{ elige: 'Fe + Cl₂ → FeCl₃ no cuadra: hay 2 cloros antes y 3 después. ¿Qué se puede cambiar para arreglarlo?', opciones: [
          no('El 2 del Cl₂ por un 3', 'Ese número pequeño es parte de la sustancia. Si lo cambias, ya no es cloro gas.'),
          si('Los números grandes de adelante'),
          no('Quitar un cloro del FeCl₃', 'Eso cambia la sustancia que se forma. ¿Qué números dicen cuántas moléculas hay?'),
        ], bien: 'Mira cómo se hace.' }],
        despues: [{ vamos: 13, otra: 'Es como armar combos: no puedes cambiar lo que trae cada combo, pero sí cuántos combos pides hasta que te alcance justo.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Empieza por el oxígeno: busca un número donde quepan tanto el 2 del O₂ como el 3 del Al₂O₃.' }], pistas: ['Seis oxígenos caben en 3 O₂ y en 2 Al₂O₃.', 'Después cuenta los aluminios del lado derecho.'] },
      15: q('Calientas 50 g de un mineral y quedan 28 g de sólido. ¿Qué pasó con los 22 g?', [
        no('Se destruyeron con el calor', 'La materia no se destruye. ¿Pudo salir algo que no se ve?'),
        si('Se fueron como gas'),
        no('Se quedaron en el mechero', 'El mechero no se lleva la materia del mineral. Algo salió hacia el aire.'),
      ], 'Mira qué pasa con tapa.'),
      16: { pistas: ['Lo que entra pesa lo mismo que lo que sale.'] },
      17: q('Una pastilla efervescente en un frasco con tapón sobre la balanza. ¿Qué marca al final?', [
        no('Menos, porque salió gas', 'El gas salió de la pastilla, sí. Pero con el tapón, ¿a dónde se fue?'),
        si('Lo mismo que al comienzo'),
        no('Más, porque se formó algo nuevo', 'Se formó algo nuevo, pero con los mismos átomos. ¿Entró algo de afuera?'),
      ], 'Compara abierto y cerrado.'),
      18: { pistas: ['Cerrado no sale nada.', 'Abierto, resta lo que escapó.'] },
      19: q('El agua se separa en dos gases con electricidad. ¿Qué clase de reacción es?', [
        no('Síntesis', 'Síntesis junta varias en una. Aquí, ¿cuántas entran y cuántas salen?'),
        si('Descomposición'),
        no('Combustión', 'Combustión es arder con oxígeno, con llama. ¿Hay fuego aquí?'),
      ], 'Mira las tres familias.'),
      20: { pistas: ['Cuenta cuántas sustancias entran y cuántas salen.'] },
      21: {
        antes: [{ elige: 'Para balancear la combustión del propano, C₃H₈ + O₂ → CO₂ + H₂O, ¿qué átomo conviene dejar de último?', opciones: [
          no('El carbono', 'El carbono solo está en un producto: es fácil de cuadrar primero.'),
          no('El hidrógeno', 'El hidrógeno también va en un solo producto. Busca el que aparece en dos lugares.'),
          si('El oxígeno'),
        ], bien: 'Síguelo en orden.' }],
        despues: [{ vamos: 21, otra: 'Es como repartir el mercado: primero lo que va en una sola bolsa, y al final lo que va en dos bolsas, cuando ya sabes cuántas bolsas hay.' }],
      },
      22: { pistas: ['Carbono primero, luego hidrógeno.', 'Al final suma los oxígenos de los productos y divídelos entre 2.'] },
      23: q('Quemas una hoja de papel y queda un poquito de ceniza. ¿Qué pasó con casi toda su masa?', [
        no('Se destruyó en el fuego', 'Recuerda la balanza con tapa: la masa no se pierde. ¿Qué sale de una llama?'),
        si('Se fue al aire como gases'),
        no('Se volvió energía', 'La llama suelta energía, pero los átomos del papel siguen existiendo. ¿Dónde quedan?'),
      ], 'Hay tres errores comunes. Mira.'),
      24: { pistas: ['Revisa qué número se puede tocar.', 'Y si algo entra o sale del recipiente.'] },
      25: q('Una vela pesa 30 g encendida y 21 g al apagarse. ¿Por qué pesa menos?', [
        no('Porque la masa se destruye al quemarse', 'Eso contradice la conservación de la masa. Busca a dónde se fue.'),
        no('Porque la cera se derritió', 'La cera derretida sigue en el plato. La que ardió se volvió otra cosa.'),
        si('Porque se formaron gases que se fueron al aire'),
      ], 'Mira cómo caen las demás.'),
      27: { antes: [{ solo: 'cero', di: 'Recuerda: con la vela, la masa bajó porque algo salió. Aquí subió: algo tuvo que entrar.' }] },
      28: { pistas: ['Busca un número donde quepan el 2 del Cl₂ y el 3 del FeCl₃.'] },
    },
    final: { elige: 'Para cerrar: un clavo de hierro se oxida y pesa más. ¿Cómo se explica?', opciones: [
      no('El óxido se fabrica de la nada', 'Los átomos no salen de la nada. ¿Qué hay alrededor del clavo?'),
      si('Se le unió oxígeno del aire'),
      no('La masa del clavo creció sola', 'Algo tuvo que entrar para que pesara más. ¿Qué gas se une al hierro?'),
    ], bien: 'Sustancias nuevas, los mismos átomos y la masa que se conserva: ya lees una reacción.' },
    nota: 'Las ecuaciones de las figuras omiten el estado de cada sustancia. En la vela, la masa que sale es CO₂ y vapor de agua, más algo de hollín.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-2.js
// Clase con tutor de icf-cn-reacciones-2 (el mol, masa molar, la receta en moles, reactivo límite y rendimiento). Las
// predicciones salen de la cocina, el mercado y una fábrica; los errores son las ideas previas de siempre: «un mol pesa igual en
// todo», «los coeficientes son gramos» y «limita el que hay menos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-2'] = {
    saludo: 'Hoy vas a contar átomos como se cuentan huevos: por paquetes. Con eso sabrás cuánto sale de una reacción y qué ingrediente se acaba primero.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una docena de huevos y una docena de sandías. ¿Qué tienen igual?', [
        no('El peso', 'Imagina cargar las dos bolsas. ¿Te cansarías lo mismo?'),
        si('El número de cosas'),
        no('Nada: son cosas distintas', 'La palabra «docena» ya dice algo que comparten. ¿Qué dice?'),
      ], 'Los químicos hacen lo mismo con los átomos, con un paquete gigante.'),
      1: { antes: [{ solo: 'cero', di: 'Un promedio con pesos: si de cada 4 átomos, 3 valen 35 y 1 vale 37, suma los cuatro y divide entre 4.' }] },
      3: {
        antes: [{ elige: 'El amoníaco es NH₃: un nitrógeno de 14 y tres hidrógenos de 1. ¿Cuánto pesa un mol de amoníaco?', opciones: [
          no('15 gramos', 'Contaste un solo hidrógeno. ¿Qué te dice el 3 pequeño de la fórmula?'),
          si('17 gramos'),
          no('42 gramos', 'El 3 multiplica solo al hidrógeno, que va pegado a él. ¿El nitrógeno también se repite?'),
        ], bien: 'Míralo sumando átomo por átomo.' }],
        despues: [{ vamos: 3, otra: 'Es como pagar un mercado: cada producto tiene su precio y el número pequeño dice cuántas unidades llevas de ese producto.' }],
      },
      4: { pistas: ['¿Cuántos átomos de oxígeno trae una molécula de O₂?', 'Cada átomo aporta 16 gramos al mol; súmalos todos.'] },
      5: q('Tienes 90 gramos de agua y un mol de agua pesa 18 gramos. ¿Cuántos moles tienes?', [
        no('1 620 moles', 'Multiplicar daría más paquetes que gramos. ¿Caben 1 620 paquetes de 18 g en 90 g?'),
        si('5 moles'),
        no('72 moles', 'Restar no reparte. Piensa cuántas bolsas de 18 g llenas con 90 g.'),
      ], 'Y para volver a gramos se hace lo contrario.'),
      6: { pistas: ['Un mol de CO₂ son 44 g. ¿Cuántos de esos paquetes juntan 132 g?'] },
      7: q('El CO₂ tiene un carbono de 12 y dos oxígenos de 16. ¿Cuántos moles hay en 88 gramos?', [
        no('Uno: 88 es un solo paquete', 'Primero arma el paquete: suma el carbono y ambos oxígenos. ¿Cuánto pesa?'),
        no('Siete: 88 entre 12', 'Dividiste solo entre el carbono. El paquete es la molécula entera, con sus oxígenos.'),
        si('Dos'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Primero el paquete: suma un carbono y cuatro hidrógenos. Después mira cuántos de esos paquetes caben en 48 g.' }] },
      9: q('Una receta balanceada se hace una vez. Si la haces tres veces, ¿qué pasa con lo que sale?', [
        no('Sale lo mismo: la receta no cambia', 'Si haces tres tortas en vez de una, ¿sacas la misma torta?'),
        si('También se triplica'),
        no('Se triplica solo lo que entra', 'Lo que entra se convierte en lo que sale. Si entra el triple, ¿de dónde saldría solo lo de una vez?'),
      ], 'Y ojo con las unidades de esa receta.'),
      10: { pistas: ['Compara los 8 moles de hierro con el 4 que pide la receta.'] },
      11: q('El amoníaco, NH₃, se separa en N₂ y H₂. Antes hay tres hidrógenos y después dos. ¿A cuánto conviene llevar los dos lados?', [
        no('A 5: tres más dos', 'Los coeficientes multiplican, no suman. ¿Qué número es múltiplo de 3 y de 2 a la vez?'),
        si('A 6'),
        no('A 3: se cambia el H₂ por H₃', 'Un subíndice no se toca: cambiaría la sustancia. Solo se mueven los números de adelante.'),
      ], 'Mira cómo queda la receta lista.'),
      12: { pistas: ['Cuenta primero los oxígenos: 3 en un lado y 2 en el otro.', 'Cuando los oxígenos cuadren, revisa cuántos aluminios quedaron a la izquierda.'] },
      13: q('Hay 8 de A y 5 de B. Cada receta gasta 2 de A y 1 de B. ¿Cuál se acaba primero?', [
        no('B, porque hay menos', 'Hay menos de B, sí, pero la receta pide menos de B. Cuenta cuántas recetas alcanza cada uno.'),
        si('A'),
        no('Se acaban juntos', 'Haz las recetas una por una y mira qué queda en cada montón.'),
      ]),
      14: { antes: [{ solo: 'cero', di: 'El truco: divide lo que hay entre lo que pide la receta. El que dé menos recetas es el que se acaba primero.' }] },
      15: {
        antes: [{ elige: 'Una fábrica tiene 10 ruedas y 7 marcos. Cada bicicleta lleva 2 ruedas y 1 marco. ¿Qué se acaba primero?', opciones: [
          no('Los marcos: hay menos', 'Hay menos marcos, pero cada bici usa uno solo. Con 10 piezas redondas, ¿cuántas bicis armas?'),
          si('Las ruedas'),
          no('Ninguno: alcanza para 7 bicis', 'Siete bicis gastarían 14 ruedas. ¿Tienes 14?'),
        ], bien: 'Mira cómo se arman una por una.' }],
        despues: [{ vamos: 15, otra: 'Es como hacer sánduches: con 10 tajadas de pan y 7 de queso salen 5. El pan manda aunque haya más tajadas de pan que de queso.' }],
      },
      16: { pistas: ['Cada O₂ necesita dos CO para una receta completa.'] },
      17: q('Hay 8 g de H₂ (2 g por mol) y la receta es 2H₂ + O₂ → 2H₂O. ¿Cuántos moles de agua salen?', [
        no('8: los mismos gramos', 'Los gramos no se pasan directo a la receta. Primero, ¿cuántos paquetes de 2 g hay en 8 g?'),
        si('4'),
        no('2: lo que dice el coeficiente', 'El 2 es la receta de una vez, no la cantidad que tienes. ¿Cuántos moles de H₂ tienes de verdad?'),
      ], 'Y después esos moles vuelven a gramos.'),
      19: {
        antes: [{ elige: 'Arden 48 g de magnesio (24 g por mol). Dos de magnesio dan dos de óxido, que pesa 40 g por mol. ¿Cuántos gramos de óxido salen?', opciones: [
          no('48 gramos', 'El óxido lleva además el oxígeno del aire. ¿Puede pesar lo mismo que el magnesio solo?'),
          no('40 gramos', 'Eso pesa un solo mol de óxido. ¿Cuántos moles de magnesio tenías?'),
          si('80 gramos'),
        ], bien: 'Tres pasos, despacio.' }],
        despues: [{ vamos: 19, otra: 'Es como cambiar dinero en un viaje: pesos a dólares, compras en dólares y vuelves a pesos. Nunca compras directo en pesos.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Gramos entre masa molar da moles. La receta aquí es uno a uno. Al final multiplica por la masa del CO₂, y lo que falta es la cal.' }] },
      21: q('La receta prometía 50 g y en el laboratorio salieron 40 g. ¿Qué rendimiento tuvo?', [
        no('125 %', 'Dividiste al revés. ¿Puede salir más de lo que la receta permite?'),
        si('80 %'),
        no('10 %', 'Esos 10 g son lo que faltó, no lo que se obtuvo. ¿Qué parte de 50 son 40?'),
      ]),
      22: { pistas: ['El 90 % es casi todo: un poco menos de lo prometido.'] },
      23: q('Un mol de hierro y un mol de carbono. ¿Qué se cree mal muchas veces?', [
        si('Que pesan lo mismo'),
        no('Que tienen igual número de átomos', 'Eso es justo lo que define al mol: la docena de los químicos. ¿Eso es un error?'),
        no('Que el de hierro pesa más', 'El hierro pesa 56 y el carbono 12 por mol. ¿Eso es creencia o dato?'),
      ], 'Mira esa y otras dos.'),
      24: { pistas: ['Con 6 de aluminio, ¿cuántas veces se hace la receta?'] },
      25: q('Al separar agua, 2H₂O → 2H₂ + O₂, un estudiante dice que 3 moles de agua dan 3 de O₂. ¿Qué paso falló?', [
        no('Pasar los gramos a moles', 'Esa cuenta se puede revisar aparte. ¿Cuántos O₂ salen por cada dos aguas según la receta?'),
        si('Leer la receta'),
        no('Ninguno: uno a uno', 'Mira el coeficiente del O₂. ¿Es el mismo que el del agua?'),
      ]),
    },
    final: { elige: 'Para cerrar: tienes los gramos de un reactivo y te piden los gramos de producto. ¿Qué camino sigues?', opciones: [
      no('Regla de tres directa entre gramos', 'Los coeficientes no hablan de gramos. ¿En qué unidad está escrita la receta?'),
      si('Gramos a moles, receta en moles y de vuelta a gramos'),
      no('Sumar las masas molares de todo', 'Eso da cuánto pesa cada paquete, pero no cuántos paquetes tienes.'),
    ], bien: 'Paquetes, receta y el que limita: ya puedes predecir cuánto sale.' },
    nota: 'Las masas atómicas van redondeadas (H = 1, O = 16, Cl = 35.5). La receta supone que la reacción va completa; en la vida real casi nunca, por eso existe el rendimiento.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-3.js
// Clase con tutor de icf-cn-reacciones-3 (ácidos, bases, indicadores, escala de pH, neutralizar y diluir). Las predicciones
// salen de la cocina y el baño; los errores son las ideas previas típicas: «pH alto es más ácido», «pH 3 es el doble de 6»,
// «con mucha agua un ácido se vuelve base» y «toda base es segura».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-3'] = {
    saludo: 'Hoy vas a saber por qué el limón es agrio, por qué el jabón resbala y cómo un número dice qué tan ácido es algo. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('El limón y el vinagre saben agrios. El jabón se siente resbaloso. ¿Cómo sabes si algo es ácido sin probarlo?', [
        no('Oliéndolo de cerca', 'Hay ácidos sin olor y otros que irritan la nariz. ¿Qué herramienta avisa sin tocarte?'),
        si('Con un papel que cambia de color'),
        no('Por el color de la sustancia', 'El vinagre blanco y el agua se ven iguales. ¿Puede el ojo solo distinguirlos?'),
      ], 'Ese papel tiene nombre. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para recordar el tornasol: **r**ojo como el limón, que es ácido; azul como el agua del mar, que es un poco básica.' }] },
      3: q('Un ácido, puesto en agua, suelta iones H⁺. Si un H⁺ se encuentra con un OH⁻, ¿qué forman?', [
        no('Un ácido más fuerte', 'Uno es positivo y el otro negativo: se atraen y se cancelan. ¿Eso da más acidez o menos?'),
        si('Agua'),
        no('Nada: se repelen', 'Cargas opuestas se atraen, como los polos de dos imanes. ¿Qué molécula suma H y OH?'),
      ], 'Con esos dos iones se explica todo lo demás.'),
      4: { pistas: ['Cada OH⁻ que agregas se gasta con un H⁺ mientras haya H⁺.', 'Primero se acaban los 3 H⁺; después, ¿cuántos OH⁻ más necesitas que sobren?'] },
      5: q('La soda cáustica del destapacañerías es una base. ¿Qué crees de ella?', [
        no('Es inofensiva: las bases no queman', 'El jabón es suave, pero no todas las bases son jabón. ¿Por qué traen guantes en la etiqueta?'),
        si('Puede quemar, como un ácido fuerte'),
        no('No es base: todo lo peligroso es ácido', 'Destapa cañerías porque disuelve grasa, como el jabón pero mucho más fuerte. ¿De qué lado queda?'),
      ], 'Mira qué hay en tu cocina y en tu baño.'),
      7: q('El jugo de repollo morado es un indicador. Con agua pura queda morado. ¿Qué color crees que toma con limón?', [
        no('Verde', 'El limón es agrio. El papel tornasol con algo agrio, ¿se pone de un color cálido o frío?'),
        si('Rojo'),
        no('Sigue morado', 'Si no cambiara, no serviría como indicador. El limón no es neutro.'),
      ], 'Y con jabón hace otra cosa.'),
      9: q('La escala de pH va de 0 a 14. ¿Dónde crees que queda el agua pura?', [
        no('En 0: no tiene nada', 'El 0 es el extremo más ácido. ¿El agua pura arde como un ácido de batería?'),
        si('En 7, la mitad'),
        no('En 14: es lo más limpio', 'El 14 es el extremo más básico, como el destapacañerías. ¿Así es el agua?'),
      ]),
      11: {
        antes: [{ elige: 'Una sustancia tiene pH 6 y otra pH 4. ¿Cuántas veces más H⁺ tiene la de pH 4?', opciones: [
          no('2 veces: la diferencia es 2', 'El pH no se resta como una regla. Cada paso multiplica. ¿Por cuánto?'),
          no('1.5 veces: 6 entre 4', 'Dividir los pH no sirve: el número cuenta pasos, no cantidades.'),
          si('100 veces'),
        ], bien: 'Cada paso es un salto grande. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como los billetes: de 100 a 1 000 a 10 000. Dos pasos no son el doble: son cien veces más plata.' }],
      },
      13: { pistas: ['¿Cuántos dieces multiplicados dan 1 000?', 'Más ácida es hacia abajo del 7.'] },
      14: q('De pH 9 a pH 11, ¿qué pasa?', [
        no('Se vuelve 100 veces más ácida', 'Subir el pH va hacia el lado del jabón. ¿Ese lado es el ácido?'),
        si('Se vuelve 100 veces más básica'),
        no('Casi nada: son solo 2 puntos', 'Recuerda que cada punto multiplica por diez. ¿Dos dieces seguidos son poca cosa?'),
      ]),
      15: { antes: [{ solo: 'cero', di: 'Cien es diez por diez: dos pasos. Y «más básica» es hacia arriba del 7.' }] },
      16: {
        antes: [{ elige: 'Tienes un vaso de ácido. ¿Qué podría volverlo básico?', opciones: [
          no('Echarle muchísima agua', 'El agua solo reparte los H⁺ en más espacio. ¿De dónde saldrían los OH⁻ para cambiar de lado?'),
          si('Echarle base de más'),
          no('Nada: un ácido siempre es ácido', 'Recuerda los H⁺ con los OH⁻: se vuelven agua. ¿Y si sobran OH⁻?'),
        ], bien: 'Diluir y neutralizar no son lo mismo. Mira.' }],
        despues: [{ vamos: 16, otra: 'Diluir es como echarle agua a un jugo muy dulce: sabe menos dulce, pero nunca salado. Para salarlo hay que echarle sal.' }],
      },
      18: { pistas: ['Seis H⁺ necesitan su pareja exacta.'] },
      19: q('Ácido clorhídrico más soda cáustica. Además de agua, ¿qué más sale?', [
        no('Un gas', 'Aquí nada burbujea. Piensa en los iones que no se volvieron agua: Na⁺ y Cl⁻.'),
        si('Una sal'),
        no('Nada más: solo agua', 'El H⁺ y el OH⁻ hacen el agua, pero el sodio y el cloruro siguen ahí. ¿Juntos qué forman?'),
      ], 'Y esa sal te suena de la cocina.'),
      21: q('A un ácido de pH 2 le echas base gota a gota. ¿Cómo sube el pH?', [
        no('Parejo, de a poquito todo el tiempo', 'Recuerda que cada paso de pH es por diez. ¿Cuesta lo mismo pasar de 2 a 3 que de 6 a 7?'),
        si('Casi nada al inicio y de golpe cerca de 7'),
        no('Salta a 7 con la primera gota', 'Al principio hay muchísimos H⁺. ¿Una gota alcanza para todos?'),
      ]),
      23: q('Una piscina está en pH 9. ¿Qué le agregas para bajarla a 7?', [
        no('Cal, que es una base', 'Ya está básica. Una base la empuja aún más lejos de 7.'),
        si('Un poco de ácido'),
        no('Agua, hasta que baje a 5', 'El agua sola acerca a 7, pero nunca lo cruza. Y la piscina no debe quedar en 5.'),
      ]),
      25: q('¿Cuál de estas es una idea equivocada muy común?', [
        si('Que un pH más alto es más ácido'),
        no('Que un ácido fuerte quema', 'Eso es cierto: por algo traen guantes y avisos. Busca la que está al revés.'),
        no('Que el 7 es neutro', 'Eso es justo lo que dice la escala. Busca la que confunde el lado.'),
      ], 'Mira esa y otras dos.'),
      27: q('Te pica una hormiga y deja ácido. ¿Qué te conviene: leche de magnesia, vinagre, agua o limpiador de pH 13?', [
        no('Vinagre', 'El vinagre es ácido. ¿Le echas más ácido a un ácido?'),
        no('Limpiador de pH 13', 'Sí es base, pero tan fuerte que quema la piel. Busca una suave.'),
        si('Leche de magnesia'),
        no('Agua', 'El agua solo diluye: el ácido sigue ahí. Lo que gasta un ácido es lo contrario.'),
      ]),
      28: { antes: [{ solo: 'cero', di: 'Un pH 8 está un poquito del lado del jabón. Para bajarlo se usa lo contrario, en poca cantidad y midiendo.' }] },
      30: { pistas: ['1 000 son tres dieces: tres pasos.', 'Diluir acerca al 7. Desde pH 1, ¿hacia dónde caminas tres pasos?'] },
    },
    final: { elige: 'Para cerrar: el suelo de una huerta tiene pH 4.5 y las plantas quieren 6.5. ¿Qué haces?', opciones: [
      no('Regar con vinagre', 'El vinagre es ácido. El suelo ya está por debajo de 7: ¿lo acercas o lo alejas?'),
      si('Agregar cal de a poco, midiendo'),
      no('Regar con muchísima agua hasta que llegue', 'El agua acerca a 7, pero haría falta un mar. ¿Qué lo mueve de verdad hacia arriba?'),
    ], bien: 'Ácido y base, pasos de a diez y neutralizar con cuidado: ya lees el pH.' },
    nota: 'El pH «de 0 a 14» es lo común en agua a 25 °C; existen casos fuera de ese rango. Los colores del repollo morado varían un poco según la mezcla.',
  };
})();
;
//#archivo js/tutor-icf-en-avisos-1.js
// Clase con tutor de icf-en-avisos-1 (leer avisos y letreros: lugar, regla o dato, sinónimos, EXCEPT y lo que se deduce).
// Errores típicos de un hispanohablante: «exit» por éxito, «push» por halar, «library» por librería, escoger la opción que copia palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-1'] = {
    saludo: 'Hoy vas a leer **avisos** como los de la calle, el bus o la biblioteca: dónde están, qué te piden y qué dicen con otras palabras. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Un letrero dice arriba «CAR PARK» y abajo «Visitors only». ¿Qué parte es el título?', [
        no('«Visitors only»', 'Esa parte dice quién puede. El título dice de qué lugar o asunto se habla.'),
        si('«CAR PARK»'),
        no('Ninguna: los letreros no tienen título', 'Mira cuál va grande y arriba.'),
      ], 'Así se llaman las partes de un aviso.'),
      1: q('En una máquina dice «Out of order». ¿Qué te avisa?', [
        no('Que está desordenada', '«Order» parece «orden», pero junto a «out of» cambia todo. ¿Puedes usar la máquina?'),
        si('Que está dañada'),
        no('Que hay que hacer fila', 'Hacer fila no tiene que ver. Piensa en una máquina que no responde.'),
      ], 'Los avisos se saltan palabras.'),
      3: q('Un estudiante ve «Library» y piensa en comprar cuadernos. ¿Qué es en realidad?', [
        no('Una librería', 'Falso amigo clásico. En ese lugar los libros no se compran: se leen y se prestan.'),
        si('Una biblioteca'),
        no('Una papelería', 'No venden nada. ¿Dónde pides un libro prestado?'),
      ], 'Los lugares que más salen.'),
      5: q('Una señal amarilla dice «Wet paint». ¿Qué crees que te pide?', [
        no('Que pintes la pared', 'Nadie te pide trabajar. El aviso habla de cómo está la pared.'),
        si('Que no la toques: la pintura está fresca'),
        no('Que hay una exposición de cuadros', '«Paint» aquí no son cuadros. «Wet» es mojado: ¿qué pasa si la tocas?'),
      ], 'Qué es un aviso.'),
      7: q('En la puerta de un centro comercial dice «EXIT». ¿Qué es?', [
        no('Éxito', 'Se parecen, pero es un falso amigo. ¿Qué buscas cuando quieres irte del lugar?'),
        si('La salida'),
        no('La entrada', 'La entrada es otra palabra de la lista. Esta es para irte.'),
      ], 'Unas pocas palabras salen en casi todos.'),
      9: q('Un aviso dice «Fasten your seat belt». ¿Dónde lo verías?', [
        no('En un parque', 'En un parque nadie se sienta con cinturón. ¿Qué palabra solo cabe en un sitio?'),
        si('En un carro o un avión'),
        no('En una tienda de ropa', '«Belt» puede ser correa de pantalón, pero «seat belt» va con un asiento que se mueve.'),
      ], 'Una palabra delata el lugar.'),
      12: q('«Do not feed the monkeys.» ¿Qué palabra delata el lugar?', [
        no('«Feed», dar comida', 'Se da comida en muchos sitios: casa, restaurante, granja. ¿Cuál solo cabe en uno?'),
        si('«Monkeys»'),
        no('«Do not»', 'Esa palabra prohíbe, pero sale en avisos de cualquier lugar.'),
      ], 'Busca la palabra delatora.'),
      13: q('Un aviso dice «Please ask the waiter for the menu». ¿Dónde estás?', [
        no('En un hospital', 'En el hospital atienden enfermeras. Aquí piden la carta. ¿Quién la trae?'),
        si('En un restaurante'),
        no('En un salón de clase', 'El profe no trae carta. «Waiter» atiende mesas.'),
      ], 'Personas y cosas que delatan lugares.'),
      15: q('Pregunta: «When does the show start?». ¿Qué te preguntan?', [
        no('Dónde es la función', 'Dónde sería «where». Esta pregunta empieza con otra palabra.'),
        si('A qué hora empieza la función'),
        no('Qué es la función', 'Qué sería «what». Mira la primera palabra.'),
      ], 'Primero entiende la pregunta.'),
      17: q('«No running.» ¿Qué hace este aviso?', [
        no('Informa que no hay carrera hoy', 'Con «no» y un verbo en -ing, el aviso no cuenta una noticia. ¿Qué te pide a ti?'),
        si('Prohíbe correr'),
        no('Pide correr', 'Fíjate en el «no» del comienzo.'),
      ], 'El verbo dice si ordena o informa.'),
      19: {
        antes: [{ elige: '«The office is on the second floor.» ¿Es una regla o un dato?', opciones: [
          no('Una regla', 'Una regla te pide hacer o no hacer algo. ¿Te piden algo aquí?'),
          si('Un dato'),
          no('Una prohibición', 'No hay «no» ni «mustn\'t». Solo te dicen dónde queda algo.'),
        ], bien: 'Míralo con más ejemplos.' }],
        despues: [{ vamos: 19, otra: 'Piensa en el colegio: «Entregar la tarea el lunes» es una orden; «La cafetería abre a las 7» es un dato. Pregúntate si alguien te regañaría.' }],
      },
      20: q('«The match is cancelled.» ¿Qué tipo de aviso es?', [
        no('Regla: te prohíben jugar', 'Nadie te prohíbe nada. Te cuentan qué pasó con el partido.'),
        si('Información: ya no hay partido'),
        no('Regla: tienes que irte', 'No hay verbo que te mande. Solo cuentan una novedad.'),
      ], 'Cada grupo tiene sus señales.'),
      22: q('«Return the books by Monday.» ¿Hasta cuándo puedes devolverlos?', [
        no('Solo el lunes', '«By» aquí no es «el». Piensa en «a más tardar»: ¿sirve el domingo?'),
        si('El lunes o antes'),
        no('Después del lunes', 'Después ya vas tarde. Ese día es el límite.'),
      ], 'Palabras de plazos.'),
      23: q('En un parque: «Dogs must be on a lead». ¿Qué piden?', [
        no('Que los perros vayan adelante', '«Lead» puede ser guiar, pero aquí es una cosa. ¿Qué se le pone a un perro para pasear?'),
        si('Que los perros lleven correa'),
        no('Que los perros no entren', 'Si no pudieran entrar, el aviso lo diría con «no». Aquí entran, pero de cierta forma.'),
      ], 'Palabras del parque.'),
      25: q('«Free entry. Show your card.» ¿Cuánto pagas?', [
        no('Pagas con tarjeta', '«Card» aquí es carné. Y «free» no es libre de hacer lo que quieras...'),
        si('Nada'),
        no('Lo que quieras', '«Free» casi siempre en avisos quiere decir otra cosa. ¿Hay que sacar plata?'),
      ], 'Palabras del museo y del piso mojado.'),
      26: q('«Lost and found.» ¿Qué oficina es?', [
        no('Donde venden cosas usadas', 'No venden. Lo que llega ahí lo perdió alguien.'),
        si('Objetos perdidos'),
        no('Donde reportas un robo', 'No hay ladrones. Alguien perdió algo y otro lo encontró.'),
      ], 'La oficina de objetos perdidos.'),
      28: {
        antes: [{ elige: 'Aviso: «Children under five travel free». Un niño tiene cinco años. ¿Viaja gratis?', opciones: [
          no('Sí, porque dice «five»', 'Que la opción repita el número no basta. Mira qué significa «under» y si un niño de justo cinco años cumple esa condición.'),
          si('No'),
          no('Solo con un adulto', 'El aviso no dice nada de adultos. Concéntrate en «under».'),
        ], bien: 'Mira por qué copiar palabras engaña.' }],
        despues: [{ vamos: 28, otra: 'Es como un amigo que repite tus palabras pero cambia lo que quisiste decir. No importa cuántas palabras coincidan: importa si la idea es la misma.' }],
      },
      29: { antes: [{ solo: 'cero', di: '«Cash» es efectivo: billetes y monedas. Si solo reciben eso, ¿qué no puedes usar?' }] },
      30: q('«The class starts at 8.» ¿Qué palabra puede ir en lugar de «starts»?', [
        no('Stops', 'Esa dice lo contrario. Busca una que diga lo mismo.'),
        si('Begins'),
        no('Ends', 'Esa es el final de la clase, no el comienzo.'),
      ], 'Palabras distintas, misma idea.'),
      31: q('«Please pick up your litter.» ¿Qué te piden?', [
        no('Que escojas tu literatura', '«Litter» no es literatura. Piensa en lo que queda tirado después de un picnic.'),
        si('Que recojas tu basura'),
        no('Que levantes la mano', '«Pick up» sí es levantar, pero ¿qué cosa? Mira la palabra que sigue.'),
      ], 'Verbos de dos palabras.'),
      33: q('Te preguntan qué dicen los avisos EXCEPT. ¿Qué buscas?', [
        no('La frase que más se repite', 'EXCEPT es excepto: busca lo contrario de lo común.'),
        no('La frase más lógica', 'Lo lógico engaña: puede sonar bien y no estar escrito.'),
        si('La frase que ningún aviso dice'),
      ], 'Así se hace, aviso por aviso.'),
      35: q('Aviso: «Bank closed for repairs. Cash machine outside». ¿Qué pasa con «hoy no puedo entrar al banco»?', [
        no('Está escrito', 'Busca «you cannot enter»: no aparece. ¿De dónde sale entonces?'),
        si('Se deduce'),
        no('No aparece', 'Hay una pista fuerte: un banco cerrado. ¿Puedes entrar a algo cerrado?'),
      ], 'Tres casos con avisos.'),
      37: {
        antes: [{ elige: 'Frase falsa: «You can eat in the lab». ¿Qué buscas en los avisos para probarlo?', opciones: [
          no('Cualquier aviso del laboratorio', 'Muchos avisos hablan del laboratorio. Hace falta uno que hable de lo mismo que la frase.'),
          si('Una oración sobre comida que diga lo contrario'),
          no('La misma frase escrita igual', 'Si estuviera escrita igual, sería verdad. Buscas la que la contradice.'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 37, otra: 'Como un árbitro con la repetición: no basta decir «fue falta», hay que mostrar la jugada exacta. Aquí la jugada es la oración que dice lo contrario.' }],
      },
      39: q('«Book your table» en un restaurante. ¿Qué te piden?', [
        no('Que leas un libro en la mesa', '«Book» como cosa es libro, pero aquí va antes de «your table». ¿Qué se hace con una mesa antes de llegar?'),
        si('Que reserves la mesa'),
        no('Que compres la mesa', 'Nadie compra la mesa del restaurante. Piensa en apartarla.'),
      ], 'Los errores más comunes.'),
      41: q('Aviso: «Keep your ticket until the end of your journey». ¿Dónde lo ves?', [
        no('En la taquilla, porque dice «ticket»', 'En la taquilla se compra, no se viaja. La palabra repetida es la trampa.'),
        si('Dentro del tren'),
        no('En un cine, porque hay tiquete', 'Hay tiquete, sí, pero ¿hay «journey» en un cine?'),
      ], 'La palabra repetida puede ser trampa.'),
      43: { pistas: ['Olvídate de «fish»: está en los tres.', 'Mira el verbo: ¿pescar, comprar o comer? Cada uno vive en un lugar.'] },
      44: q('Aviso: «Please turn off your phones during the show». ¿Qué opción dice lo mismo?', [
        no('Phones are sold at the show', 'Repite palabras, pero habla de vender. ¿Es la misma idea?'),
        no('Keep your phone on during the show', '«On» es encendido. ¿El aviso pide eso?'),
        si('Your phone must be off while you watch'),
      ], 'Descarta lo que copia o dice lo contrario.'),
      45: { pistas: ['«Back» es de vuelta.', 'No busques «lunch»: busca la hora.'] },
    },
    final: { elige: 'Para cerrar: «No swimming after 6 p.m. Lifeguard on duty until 6.» ¿Qué frase dice lo mismo?', opciones: [
      no('You can swim all night', 'Mira el «No» y la hora. ¿Se puede nadar de noche?'),
      no('Lifeguards cannot swim after 6', 'Repite palabras, pero cambia de quién habla la regla.'),
      si('You can swim until six, when the lifeguard is there'),
    ], bien: 'Lugar, regla o dato, y la idea antes que las palabras: ya lees cualquier aviso.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («sáin», «miusíam»): son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-avisos-2.js
// Clase con tutor de icf-en-avisos-2 (un texto y sus bordes, definiciones, sinónimos, tiempos del verbo, pronombres y párrafos).
// Errores típicos de un hispanohablante: falsos amigos (carpet, arm, library), confundir buy y sell, «it» apuntando al nombre equivocado.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-2'] = {
    saludo: 'Hoy vas a leer textos cortos de una plaza de mercado: mirar sus bordes, adivinar palabras por su descripción y seguir a quién apunta cada «he» o «it». Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Antes de leer un texto ves «Author: Mrs. Ortiz». ¿Qué te dice eso?', [
        no('De qué trata el texto', 'De eso se encarga el título. «Author» dice otra cosa.'),
        si('Quién lo escribió'),
        no('Dónde se publicó', 'Eso lo dice la fuente, «source». «Author» es una persona.'),
      ], 'Los bordes de un texto.'),
      1: q('Un texto en una revista dice «Buy one, get one free!». ¿Qué clase de texto es?', [
        no('Un artículo que informa', 'Un artículo cuenta algo. Este quiere que hagas algo con tu plata.'),
        si('Un anuncio para vender'),
        no('Un poema', 'No tiene versos ni rima. Fíjate en «buy».'),
      ], 'La clase de texto y su para qué.'),
      3: q('En el mercado, una señora tiene un «stall» de frutas. ¿Qué es?', [
        no('Una canasta', 'La canasta es «basket». Un «stall» es más grande: ella atiende ahí.'),
        si('Un puesto de venta'),
        no('Un camión', 'El camión es «truck». El «stall» se queda quieto en la plaza.'),
      ], 'Las palabras del mercado.'),
      4: q('«The town council meets on Monday.» ¿Qué es «town»?', [
        no('Torre', 'Suena parecido a «tower», pero no. Piensa en un lugar más pequeño que una ciudad.'),
        si('Pueblo'),
        no('Tienda', 'Tienda es «shop». «Town» es donde vive mucha gente.'),
      ], 'Comida, pueblo y clima.'),
      6: q('«The farmer sells potatoes and the customer buys them.» ¿Quién paga?', [
        no('El campesino', 'Él es quien entrega las papas a cambio de plata. Mira el verbo de cada uno.'),
        si('El cliente'),
        no('Los dos', 'Uno entrega papas y el otro entrega plata. ¿Cuál de los dos compra?'),
      ], 'Comprar, vender y pagar.'),
      8: q('«This person works in a school and teaches children.» ¿Qué palabra es?', [
        no('School', 'La pista dice «this person». Un colegio no es una persona.'),
        si('Teacher'),
        no('Children', 'Los niños están en la descripción, pero no son quienes enseñan.'),
      ], 'Te describen algo y tú pones el nombre.'),
      10: {
        antes: [{ elige: 'Título: «Rivers in danger». Fuente: una revista de naturaleza. ¿Para qué crees que se escribió?', opciones: [
          no('Para vender ríos', 'Nadie vende ríos en una revista. «Danger» es peligro: ¿qué quieren que sepas?'),
          si('Para alertar de un problema'),
          no('Para invitar a una fiesta', 'Una invitación diría «come to». Aquí el título habla de peligro.'),
        ], bien: 'Mira cómo se lee con solo los bordes.' }],
        despues: [{ vamos: 10, otra: 'Como la portada de una película: el título, quién la hizo y dónde la dan ya te dicen si es de terror, comedia o documental, antes de verla.' }],
      },
      12: q('«You use it to cut bread.» ¿Qué buscas primero?', [
        no('Una persona', '«You use it»: ¿usas a una persona?'),
        si('Una cosa'),
        no('Un lugar', 'Un lugar no se usa para cortar. Mira el «it».'),
      ], 'La descripción dice qué clase de palabra es.'),
      14: q('«Farmers grow potatoes.» ¿Qué hacen los campesinos?', [
        no('Las compran', 'Comprar es «buy». Ellos están en la finca, no en la tienda.'),
        si('Las cultivan'),
        no('Las cargan', 'Cargar es «carry». «Grow» pasa en la tierra.'),
      ], 'Los verbos del mercado.'),
      16: q('«This person fixes cars.» ¿Cuál es?', [
        no('Garage', 'El taller es un lugar. La pista pide una persona.'),
        no('Wheel', 'La llanta es una cosa que se arregla, no quien arregla.'),
        si('Mechanic'),
      ], 'Clase de palabra y luego el detalle.'),
      18: q('«She starts work at seven.» ¿Qué palabra puede reemplazar a «starts»?', [
        no('Finishes', 'Esa voltea la idea: ella terminaría a las siete.'),
        si('Begins'),
        no('Started', 'Tiene el sentido, pero cambia el tiempo: ya no sería de todos los días.'),
      ], 'La palabra nueva debe decir lo mismo.'),
      20: q('«My aunt has lived in Tunja for ten years.» ¿Vive allí todavía?', [
        no('No, ya se fue', 'Si ya se hubiera ido, usarían «lived» solo. «Has... for» cuenta algo que empezó y...'),
        si('Sí, empezó hace diez años y sigue'),
        no('No se sabe', 'El verbo sí lo dice. Mira la forma «has lived».'),
      ], 'El verbo dice cuándo.'),
      22: q('«Ten years ago he had one shop. Now he has two.» ¿Cuántas tiene hoy?', [
        no('Una', 'Esa es la de hace diez años. «Had» es el pasado.'),
        si('Dos'),
        no('Tres', 'Una tercera aparecería con «will». ¿Hay alguna?'),
      ], 'Antes, ahora y después.'),
      23: q('«She worked there two years ago.» ¿Cuándo trabajó?', [
        no('Ahora', '«Ago» mira hacia atrás. ¿Puede ser ahora?'),
        si('Antes, en el pasado'),
        no('En el futuro', 'El futuro pide «will». Aquí el verbo termina en -ed.'),
      ], 'Palabras de tiempo que ayudan.'),
      25: q('«Ana lost the keys. Her brother found them.» ¿Qué es «them»?', [
        no('Ana y su hermano', '«Them» va después del verbo: recibe la acción. ¿Qué encontró el hermano?'),
        si('Las llaves'),
        no('El hermano', 'Él es quien encuentra, no lo encontrado. Y es uno solo.'),
      ], 'Palabras que apuntan atrás.'),
      27: {
        antes: [{ elige: '«The florist sells roses. She wraps them in paper.» ¿Quién es «she»?', opciones: [
          no('Las rosas', 'Las rosas no envuelven nada. «She» es una persona.'),
          si('La florista'),
          no('Una clienta', 'No se ha nombrado a ninguna clienta. Devuélvete a ver quién está en la oración.'),
        ], bien: 'Sigue la flecha hacia atrás.' }],
        despues: [{ vamos: 27, otra: 'Como en un chat de grupo: si alguien escribe «ella ya llegó», subes para ver de quién hablaban. El pronombre siempre apunta a algo de más arriba.' }],
      },
      28: q('«Sara has a cake and a knife. She cuts it.» ¿Qué es «it»?', [
        no('El cuchillo', 'Prueba: «Sara corta el cuchillo». ¿Tiene sentido?'),
        si('La torta'),
        no('Sara', 'Sara es «she», quien corta. «It» es lo cortado.'),
      ], 'Gana el que tiene sentido con el verbo.'),
      30: q('«The market is small. However, it is very busy.» ¿Qué anuncia «however»?', [
        no('Una razón', 'Una razón sería «because». Aquí lo segundo choca con lo primero.'),
        si('Un contraste'),
        no('Algo más del mismo lado', 'Para sumar está «also». Pequeño pero muy lleno: ¿suman o chocan?'),
      ], 'Palabras que unen ideas.'),
      32: q('Un párrafo empieza «However, the roof is broken». ¿Qué trabajo hace?', [
        no('Presenta a una persona', 'No aparece ningún nombre. Mira la palabra que lo abre.'),
        si('Cuenta un problema'),
        no('Cuenta un chiste', 'Un techo roto no es chiste. «However» prepara algo que complica.'),
      ], 'Cada párrafo tiene un trabajo.'),
      34: q('«I think the bread here is the best.» ¿Qué da esa oración?', [
        no('Un dato', 'Un dato se puede comprobar. ¿Se puede comprobar que es el mejor?'),
        si('Una opinión'),
        no('Un problema', 'No dice nada malo. Fíjate en «I think».'),
      ], 'Hora, opinión, problema o solución.'),
      36: q('«Put the carpet in the living room.» ¿Qué es «carpet»?', [
        no('Una carpeta', 'Se parecen, pero es un falso amigo. Va en el piso de la sala.'),
        si('Un tapete'),
        no('Un carro', 'Suena a «car», pero no cabe en la sala.'),
      ], 'Las palabras que engañan.'),
      38: {
        antes: [{ elige: '«You put food in it and it keeps it cold.» ¿Cuál es?', opciones: [
          no('Oven', 'También guarda comida, pero ¿la enfría o la calienta?'),
          no('Kitchen', 'La pista dice «in it» como una cosa. La cocina es un cuarto.'),
          si('Fridge'),
          no('Ice', 'Repite la idea de frío, pero no guardas la comida dentro del hielo.'),
        ], bien: 'Mira cómo decide cada detalle.' }],
        despues: [{ vamos: 38, otra: 'Es como buscar a alguien por varias señas: alto, con gafas y camiseta roja. Muchos tienen una seña; solo uno tiene las tres.' }],
      },
      39: { antes: [{ solo: 'cero', di: '«Checks» es revisar y «teeth», dientes. Busca la persona que trabaja solo con eso.' }] },
      40: q('«You need it to travel to another country. It has your photo.» ¿Cuál es?', [
        no('Photo', 'Repite una palabra de la pista: es la trampa. ¿Viajas con una foto suelta?'),
        no('Ticket', 'Sirve para viajar, pero ¿lleva tu foto?'),
        si('Passport'),
      ], 'Gana la que cumple todas las pistas.'),
      41: { pistas: ['Son dos pistas: da la hora y se lleva puesto.', 'El de la pared también da la hora, pero ¿lo llevas en el brazo?'] },
    },
    final: { elige: 'Para cerrar: «Pedro has sold fruit in the square for twenty years. He loves it.» ¿Qué es cierto?', opciones: [
      no('Pedro compra fruta en una plaza cuadrada', 'Revisa el verbo «sold»: ¿compra o vende? Y «square» en un pueblo...'),
      si('Pedro todavía vende fruta en la plaza y le encanta'),
      no('Pedro vendió fruta hace veinte años y ya no', '«Has sold... for» no dice que terminó. ¿Qué dice?'),
    ], bien: 'Bordes, palabras, tiempos y pronombres: ya lees un texto completo.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («ózor», «cástomer»): son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-base-1.js
// Clase con tutor de icf-en-base-1 (to be: am, is, are; pronombres, posesivos, negar y preguntar). Antes de cada explicación
// el estudiante predice; los errores son los de un hispanohablante (quitar el sujeto, «have» para la edad, «parents» = parientes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-1'] = {
    saludo: 'Hoy vas a armar tus primeras oraciones en inglés: quién es quién, «am», «is» y «are», negar y preguntar. Yo pregunto primero y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 15] },
    pasos: {
      0: q('En español decimos «soy Diego» sin nombrar a nadie más. ¿Crees que en inglés se puede decir solo «am Diego»?', [
        no('Sí, igual que en español', 'En español el «soy» ya te dice que eres tú. ¿El inglés cambia tanto el verbo según la persona?'),
        si('No, hay que decir quién: «I am Diego»'),
        no('Sí, pero solo en preguntas', 'Las preguntas no tienen nada especial aquí. Piensa en si el verbo inglés, solo, dice quién habla.'),
      ], 'Mira cómo se arma el saludo.'),
      1: q('En «Diego is happy», ¿cuál palabra dice de quién se habla?', [
        no('«happy»', 'Esa palabra cuenta cómo está alguien. Pregúntate: ¿quién está así?'),
        si('«Diego»'),
        no('«is»', 'Esa palabra une las otras dos, como un puente. ¿Qué hay al comienzo del puente?'),
      ], 'A eso se le llama sujeto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Truco: el sujeto casi siempre va **al comienzo** de la oración en inglés, antes del verbo.' }] },
      3: q('Si «boy» es muchacho, ¿cómo crees que se dice «dos muchachos»?', [
        no('«two boy»', 'Con el número basta en algunos idiomas, pero en español decimos «muchachos». ¿El inglés marcará también el plural?'),
        si('«two boys»'),
        no('«two boyes»', 'Casi, pero la mayoría de palabras inglesas no agregan una «e» extra. Fíjate en cómo termina «boy».'),
      ]),
      4: q('«My parents are at home.» ¿Quiénes están en casa?', [
        no('Mis parientes: tíos, primos…', '«Parents» se parece a «parientes», pero es un falso amigo: suena igual y dice otra cosa. ¿Quiénes son los dos más cercanos?'),
        si('Mi mamá y mi papá'),
        no('Mis padrinos', 'No hay nada de bautizo aquí. Piensa en las dos personas que más te cuidan en la casa.'),
      ], 'Ojo con esa palabra. Mira la familia.'),
      5: { pistas: ['Una de las palabras es un falso amigo: no es lo que parece en español.', 'Piensa en quién te enseña en el colegio y en quién vive contigo.'] },
      7: q('Hablas de tu mamá y no quieres repetir «my mother». ¿Qué palabra usas?', [
        no('«he»', 'Esa palabra es para un hombre. ¿Tu mamá es hombre o mujer?'),
        no('«it»', 'Esa se usa para una cosa o un animal. Tu mamá es una persona.'),
        si('«she»'),
      ], 'Mira toda la familia de pronombres.'),
      8: { antes: [{ solo: 'cero', di: 'Hazte dos preguntas: ¿es una persona o varias? Si es una, ¿es hombre o mujer?' }] },
      10: {
        antes: [{ elige: '«Pablo and I» son Pablo y yo. ¿Qué pronombre los reemplaza?', opciones: [
          no('«they»', 'Esa palabra es para varios en los que tú no estás. ¿Estás tú en el grupo?'),
          si('«we»'),
          no('«he»', 'Pablo es uno, pero ahí también estás tú. ¿Cuántos son en total?'),
        ], bien: 'Mira las dos preguntas que lo deciden.' }],
        despues: [{ vamos: 10, otra: 'Piénsalo como una lista de asistencia: si en la foto estás tú con otros, es «we»; si estás mirando la foto de otros, es «they».' }],
      },
      11: q('«The book» es el libro. ¿Qué pronombre le toca a una sola cosa?', [
        no('«he», porque «libro» es masculino', 'En español los objetos tienen género, pero en inglés no. ¿Un libro es hombre?'),
        si('«it»'),
        no('«they»', 'Ese es para varios. ¿Cuántos libros hay?'),
      ]),
      12: { pistas: ['Para el lápiz piensa: ¿es persona o cosa?', 'Tus papás son dos personas: ¿cuál pronombre es para varios?'] },
      13: q('Para decir «tengo once años» en inglés, ¿qué verbo crees que se usa?', [
        no('«have», que es tener', 'En español la edad se «tiene», pero el inglés la dice como algo que eres. Piensa en «estoy» o «soy».'),
        si('El mismo verbo de ser o estar'),
        no('No lleva verbo', 'Toda oración en inglés necesita su verbo. ¿Cuál une a una persona con cómo es?'),
      ], 'En inglés la edad se «es». Mira.'),
      14: q('«I am at school today.» ¿Qué quiere decir?', [
        no('Soy del colegio hoy', 'El origen se dice con otra palabra, «from». Aquí «at» dice dónde estás.'),
        si('Estoy en el colegio hoy'),
        no('Voy al colegio hoy', 'No hay nada de moverse: «am» es ser o estar. ¿Dónde estás?'),
      ]),
      15: { pistas: ['«Years old» siempre habla de la edad, aunque no diga «have».'] },
      16: {
        antes: [{ elige: 'Con «I» va «am». ¿Qué forma crees que va con «she»?', opciones: [
          no('«am» también', 'Esa forma es solo para el yo. ¿Ella eres tú?'),
          si('«is»'),
          no('«are»', 'Esa es para varios. ¿Cuántas personas es «she»?'),
        ], bien: 'Mira la regla completa.' }],
        despues: [{ vamos: 16, otra: 'Como camisetas por talla: «am» es solo tuya, «is» le queda a uno solo que no eres tú, y «are» es la talla para el grupo (y para «you»).' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Recuerda la regla: yo, am; una persona o cosa, is; varios, «you» y «we», are.' }] },
      18: q('«Andrés and Julia ___ friends.» ¿Qué va en el hueco?', [
        no('«is», porque Julia está pegada al hueco', 'El verbo no mira solo la palabra de al lado: mira todo el sujeto. ¿Cuántos son?'),
        si('«are»'),
        no('«am»', 'Esa forma solo va con «I». ¿Estás tú en la oración?'),
      ], 'Primero el sujeto, luego contar, luego elegir.'),
      19: q('«My new teacher ___ ready.» Son tres palabras antes del hueco. ¿Qué va?', [
        no('«are», porque son tres palabras', 'Cuenta personas, no palabras. ¿Cuántos profesores hay?'),
        si('«is»'),
        no('«am»', 'Esa forma es solo con «I». ¿Quién está listo?'),
      ], 'Un truco: cambia el sujeto largo por un pronombre.'),
      20: { pistas: ['Cambia cada sujeto por he, she, it, we o they.'] },
      21: q('«My sisters are tall.» ¿Cómo crees que cambia «tall» si son varias?', [
        no('Se vuelve «talls»', 'En español decimos «altas», pero en inglés las palabras que describen no se ponen en plural.'),
        no('Se vuelve «tallas», en femenino', 'El inglés no marca femenino en esas palabras. ¿Cambiará entonces?'),
        si('No cambia: sigue «tall»'),
      ]),
      22: q('Alguien es «talkative». Por la palabra «talk», que es hablar, ¿cómo es?', [
        no('Callado', 'Eso es lo contrario. Si «talk» es hablar, ¿alguien «talkative» habla poco o mucho?'),
        si('Conversador, habla mucho'),
        no('Mentiroso', 'No dice nada de mentir. Solo mira la raíz «talk».'),
      ]),
      23: { pistas: ['Busca primero quién es el sujeto: «we», «she», «he» o «I».'] },
      24: q('«Julia is a nurse. She is at work.» ¿Quién está en el trabajo?', [
        no('Otra persona nueva', 'El pronombre casi nunca trae a alguien nuevo: señala a alguien que ya se nombró. ¿A quién?'),
        si('Julia'),
        no('No se puede saber', 'Mira la oración anterior: ¿hay una mujer nombrada?'),
      ], 'El pronombre mira hacia atrás.'),
      25: {
        antes: [{ elige: 'En un texto hay un señor, dos amigas y tu hermana. Luego dice «They are at the park». ¿Quiénes?', opciones: [
          no('El señor y tu hermana', 'Podrían ser dos, sí, pero el texto no los juntó. ¿Quiénes venían ya de a dos?'),
          si('Las dos amigas'),
          no('Tu hermana', 'Ella es una sola. ¿Para cuántos es «they»?'),
        ], bien: 'Mira cómo se descarta.' }],
        despues: [{ vamos: 25, otra: 'Es como un juego de adivinar: cada pronombre es una pista. «He» deja solo hombres; «they», grupos. Tacha los que no cumplen.' }],
      },
      26: { pistas: ['«They» pide varios: ¿quiénes van juntos?', 'Entre la señora y Andrés, ¿quién es mujer?'] },
      27: q('El libro es de tu hermano. ¿Cómo dices «su libro» (el de él)?', [
        no('«her book»', 'Esa es para una dueña mujer. ¿Tu hermano es mujer?'),
        si('«his book»'),
        no('«he book»', '«He» es el que hace algo, no el dueño. Para dueño hay otra palabra.'),
      ]),
      28: q('«Laura\'s bag.» ¿Qué crees que quiere decir?', [
        no('Laura es una maleta', 'El apóstrofo con «s» aquí no es el verbo. Mira qué tiene Laura.'),
        si('La maleta de Laura'),
        no('Las maletas de Laura', 'La «s» va pegada a Laura, no a «bag». ¿Cuántas maletas hay?'),
      ], 'En español el dueño va al final; en inglés va primero.'),
      29: { pistas: ['La primera palabra de cada grupo es el dueño.'] },
      30: q('¿Dónde crees que va el «not» en «He is at school» para negarla?', [
        no('Antes de todo: «Not he is…»', 'En español decimos «no está», pegado al verbo. ¿Dónde está el verbo aquí?'),
        no('Antes del verbo: «He not is…»', 'Eso es pensar en español, «él no está». En inglés el «not» se pone del otro lado del verbo.'),
        si('Después del verbo: «He is not…»'),
      ]),
      31: { pistas: ['La negación puede estar escondida en «n\'t».'] },
      32: q('«Window» se parece a una palabra de computador. ¿Qué es en un salón?', [
        no('Una pantalla', 'En el computador se llama así por los recuadros. ¿Qué cosa del salón es un recuadro por donde miras afuera?'),
        si('Una ventana'),
        no('Un pupitre', 'El pupitre es «desk». Piensa en lo que deja entrar la luz.'),
      ]),
      33: q('Te presentan a alguien: «This is my coach.» ¿Qué quiere decir?', [
        no('Este es mi carro', 'Se parece a «coche», pero es un falso amigo. ¿Qué persona te entrena?'),
        si('Este es mi entrenador'),
        no('Esta es mi casa', '«This is» presenta, sí, pero «coach» no es un lugar. Piensa en deportes.'),
      ]),
      34: q('«My favourite subject is art.» ¿Qué es «subject» aquí?', [
        no('Sujeto', 'Se parece a «sujeto», pero aquí hablamos del colegio. ¿Qué tienes en el horario?'),
        si('Materia'),
        no('Profesor', 'El profesor es «teacher». ¿Qué hay en el horario además de personas?'),
      ]),
      35: q('«The room is full of books.» ¿Qué dice?', [
        no('El cuarto no tiene libros', '«Full» no es vacío. Piensa en un vaso «full»: ¿tiene poco o mucho?'),
        si('El cuarto está lleno de libros'),
        no('El cuarto es de libros', '«Of» aquí va con «full»: juntas dicen cómo está el cuarto. ¿Cómo está?'),
      ]),
      36: { pistas: ['Una de las palabras dice debajo, otra cerca y otra presenta a alguien.'] },
      37: q('En español preguntamos «¿Tú eres…?» solo con la entonación. ¿Cómo crees que pregunta el inglés?', [
        no('Igual, solo con el signo: «You are…?»', 'El inglés no se fía solo del tono. Algo cambia de lugar en la oración.'),
        si('Pone el verbo primero: «Are you…?»'),
        no('Agrega «question» al final', 'No hay palabra extra. Mira el orden de las que ya están.'),
      ]),
      38: { pistas: ['Las preguntas empiezan con «Is» o «Are».'] },
      39: { antes: [{ solo: 'cero', di: 'Si te preguntan con «you», respondes hablando de ti, con «I». Si preguntan por tu hermana, ella es «she».' }] },
      40: {
        antes: [{ elige: '«Is Diego tall?» Diego sí es alto. ¿Cuál es la respuesta corta?', opciones: [
          no('«Yes, Diego is tall»', 'Es correcta pero larga. La respuesta corta no repite el nombre ni la descripción.'),
          si('«Yes, he is»'),
          no('«Yes, he\'s»', 'Esa forma pegada no puede quedar sola al final. ¿Qué pasa con la respuesta con «yes»?'),
        ], bien: 'Mira cómo se arma.' }],
        despues: [{ vamos: 40, otra: 'Es como el eco de la pregunta: devuelves el mismo verbo con el pronombre, sin repetir todo lo demás.' }],
      },
      41: q('«___ Rosa and Elena nurses?» ¿Cómo empieza la pregunta?', [
        no('«Is», porque Rosa va primero', 'No mires solo a Rosa: el sujeto es todo. ¿Cuántas son?'),
        si('«Are»'),
        no('«Am»', 'Esa forma es solo para «I». ¿Te preguntan por ti?'),
      ]),
      42: { pistas: ['Si la pregunta es sobre ti, tu respuesta empieza con «I».', 'Tus amigos son varios: el pronombre es «they».'] },
      43: { pistas: ['La pregunta empieza con el verbo.'] },
      44: q('«He is» dicho rápido se pega. ¿Cómo crees que se escribe?', [
        no('«Hes»', 'Falta una marca que diga que se quitó una letra. ¿Qué signo usa el inglés para eso?'),
        si('«He\'s»'),
        no('«H\'is»', 'Se quita la primera letra del verbo, no del pronombre. ¿Cuál se pierde?'),
      ]),
      45: { pistas: ['El apóstrofo está donde había letras: ¿cuáles faltan?'] },
      46: q('Lees «Is he a doctor? No, he isn\'t. He is a baker.» ¿Cuál oración dice que NO es médico?', [
        no('«Is he a doctor?»', 'Esa solo pregunta; todavía no afirma ni niega nada.'),
        si('«No, he isn\'t»'),
        no('«He is a baker»', 'Esa cuenta qué es. Por lógica no es médico, pero no lo niega.'),
      ]),
      47: { pistas: ['Busca una respuesta con «no» y lee la pregunta de antes.'] },
      48: {
        antes: [{ elige: 'Una presentación tiene cuatro párrafos. ¿Dónde miras para saber de quién habla cada uno?', opciones: [
          no('Al final de cada párrafo', 'A veces sirve, pero lo usual es que la persona se presente apenas empieza. ¿Dónde?'),
          si('Al comienzo de cada párrafo'),
          no('Hay que traducir todo el párrafo', 'No hace falta tanto. Busca solo el nombre o la palabra de persona, y suele estar en un lugar fijo.'),
        ], bien: 'Mira una presentación.' }],
      },
      49: { pistas: ['Busca una palabra de persona o de animal en cada párrafo.'] },
      50: {
        antes: [{ elige: 'El texto dice: «Mr. Rojas is a driver. He is at home today.» ¿Qué pasa con «He is not at work today»?', opciones: [
          no('Está escrita en el texto', 'Busca esas palabras: ¿aparece «at work»?'),
          si('Se deduce de lo que dice'),
          no('No aparece, no se sabe', 'Piensa: si hoy está en casa, ¿puede estar trabajando fuera?'),
        ], bien: 'Mira las tres clases de frases.' }],
        despues: [{ vamos: 50, otra: 'Como un detective: lo escrito es la huella que ves; lo deducido sale de juntar huellas; lo que no aparece es un rumor sin prueba.' }],
      },
      51: q('«Elena has twins.» ¿Qué quiere decir?', [
        no('Elena es gemela', '«Has» no es ser: es tener. ¿Qué tiene Elena?'),
        si('Elena tiene gemelos'),
        no('Elena tiene dos hijos de edades distintas', 'Si nacieran en años distintos no serían gemelos. ¿Qué tienen de especial?'),
      ]),
      52: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿está escrita?, ¿sale de pensar con lo escrito?, ¿o nadie habló de eso?' }], pistas: ['Con cinco años, ¿es adulta o niña?'] },
      53: q('¿Cuál de estas está bien dicha?', [
        no('«I is ready»', 'Con «I» solo va una forma de «to be», y no es esa.'),
        no('«Is happy»', 'Falta algo que en español sí se puede quitar. ¿Quién está feliz?'),
        si('«I am ready»'),
      ]),
      54: q('¿Cuál pregunta está bien hecha?', [
        no('«Tomás is sad?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
        si('«Is Tomás sad?»'),
        no('«Is sad Tomás?»', 'El verbo va primero, pero el sujeto debe venir enseguida, antes de lo que describe.'),
      ]),
      55: { pistas: ['Mira el verbo de cada una con su sujeto, y cómo se dice la edad.'] },
      56: q('«My parents ___ doctors.» A: are, B: is, C: am, D: be. ¿Cuál va?', [
        no('B: is', 'Esa forma es para una sola persona. ¿Cuántos son tus papás?'),
        si('A: are'),
        no('D: be', 'Esa es solo el nombre del verbo; en la oración cambia de forma.'),
      ]),
      57: { pistas: ['Cambia «your teacher» por un pronombre.'] },
      58: { pistas: ['Tus amigos son varios.'] },
    },
    final: { elige: 'Para cerrar: tu prima Sara tiene doce años y está en el parque. ¿Cuál oración está bien?', opciones: [
      no('«She has twelve years and is at the park»', 'En inglés la edad no se tiene. ¿Con qué verbo se dice?'),
      no('«Is twelve years old and at the park»', 'Falta quién. En inglés el sujeto no se puede quitar.'),
      si('«She is twelve years old and she is at the park»'),
    ], bien: 'Sujeto siempre, la forma justa de «to be» y la edad con ese verbo: ya tienes la base.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas: sirven para empezar, pero el sonido real conviene oírlo.',
  };
})();
;
//#archivo js/tutor-icf-en-base-2.js
// Clase con tutor de icf-en-base-2 (números, la hora, días, meses, on/at/in, horarios y precios). Los errores son los de un
// hispanohablante: confundir -teen con -ty, leer «half past» al revés, «in Monday» y días sin mayúscula.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-2'] = {
    saludo: 'Hoy vas a leer en inglés números, horas, días y precios, como en un aviso de verdad. Antes de cada explicación te pregunto qué crees tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 20, 21] },
    pasos: {
      0: q('Del 1 al 12, ¿crees que el inglés arma los números con piezas, como «dieci-séis», o cada uno tiene su palabra?', [
        no('Todos se arman con piezas', 'Incluso en español el once y el doce no se arman: tienen palabra propia. ¿Será distinto en inglés?'),
        si('Cada uno tiene su propia palabra'),
        no('Se dicen igual que en español', 'Algunos se parecen un poco, pero suenan muy distinto. Escucha «uán», «tu», «zri».'),
      ], 'Mira y escucha cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Recita despacio: one, two, three… y cuenta con los dedos hasta llegar a la palabra pedida.' }] },
      3: q('«Six» es seis. ¿Qué número crees que es «sixteen»?', [
        no('60', 'Las decenas tienen otra terminación. «Teen» suena parecido a «ten», diez: ¿seis más diez?'),
        si('16'),
        no('6', 'Algo se le añadió a «six». ¿Qué significa ese pedazo «teen»?'),
      ], 'El final «teen» es la clave. Mira.'),
      5: {
        antes: [{ elige: '«Four» es cuatro. ¿Cómo crees que se escribe cuarenta?', opciones: [
          no('«fourty», con la «u» de four', 'Es el error más común. Las decenas a veces cambian la palabra base. Mira con cuidado esta.'),
          si('«forty»'),
          no('«fourteen»', 'Esa termina en «teen»: es del 13 al 19. Las decenas tienen otra terminación.'),
        ], bien: 'Mira todas las decenas.' }],
        despues: [{ vamos: 5, otra: 'Piénsalo como apellidos: los «teen» son los hermanos menores, del 13 al 19; los «ty» son los grandes, que van de diez en diez.' }],
      },
      6: { pistas: ['Cuatro barras de diez.'] },
      7: q('«Thirteen» y «thirty» se parecen mucho. ¿Cuál es treinta?', [
        no('«thirteen»', 'Ese termina en «teen», como los del 13 al 19.'),
        si('«thirty»'),
        no('Las dos son treinta', 'Si fueran iguales no tendrían finales distintos. ¿Qué dice cada final?'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Fíjate solo en el final de cada palabra: «-teen» es del 13 al 19, «-ty» son decenas y sin nada es del 1 al 12.' }] },
      10: q('¿Cómo crees que se dice 23 en inglés?', [
        no('«three-twenty»', 'Esa es la forma del español antiguo o del alemán. En inglés, como en «veintitrés», ¿qué va primero?'),
        si('«twenty-three»'),
        no('«twenty and three»', 'Nada de «and» en medio. Las dos palabras se pegan con otra marca.'),
      ], 'Mira cómo se pegan.'),
      11: { pistas: ['«Sixty» son seis barras.', 'Luego «two»: ¿cuántos cuadritos sueltos?'] },
      13: q('En el reloj, «half» es la mitad. ¿Dónde está la aguja larga a la media hora?', [
        no('En el 12', 'En el 12 la hora está en punto: no ha pasado nada de la vuelta.'),
        no('En el 3', 'En el 3 va un cuarto de vuelta, no la mitad.'),
        si('En el 6'),
      ]),
      14: { pistas: ['«O\'clock» es en punto: la aguja larga arriba.'] },
      15: q('«Quarter past nine.» Si «quarter» es un cuarto y «past» es pasadas, ¿qué hora es?', [
        no('Las 9:45', 'Eso sería un cuarto «para» las diez. «Past» dice que ya pasó la hora: ¿cuánto?'),
        si('Las 9:15'),
        no('Las 9:25', 'Un cuarto de hora no son 25 minutos. ¿Cuánto es la cuarta parte de 60?'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'Pon primero la aguja corta en el 2. Luego la larga: «quarter» es un cuarto de vuelta.' }] },
      17: {
        antes: [{ elige: '«Quarter to five.» ¿Qué hora es?', opciones: [
          no('Las 5:15', 'Esa sería «quarter past five». «To» dice que todavía no llegas a las cinco.'),
          si('Las 4:45'),
          no('Las 5:45', 'Con «to» la hora nombrada aún no llega. ¿Son ya más de las cinco?'),
        ], bien: 'Mira «past» y «to».' }],
        despues: [{ vamos: 17, otra: 'Como un bus que va a la estación «five»: con «past» ya la dejó atrás; con «to» todavía le faltan unos minutos para llegar.' }],
      },
      18: { pistas: ['«Half» son treinta minutos; la hora es la que va después de «past».'] },
      19: { pistas: ['Todavía no son las ocho.', 'Faltan quince minutos: ¿dónde va la aguja larga?'] },
      20: q('«Wednesday» es miércoles. ¿Cómo crees que suena?', [
        no('«uéd-nes-dei», con todas las letras', 'El inglés a veces tiene letras que no se dicen. ¿Cuál podría estar muda?'),
        si('«uénsdei», sin la primera «d»'),
        no('«miércoles», igual que en español', 'Los días tienen nombres propios en inglés. Todos terminan en «day».'),
      ]),
      22: q('En español escribimos «el lunes» con minúscula. ¿Y en inglés «monday»?', [
        no('También con minúscula', 'En inglés días y meses se tratan como nombres propios. ¿Cómo se escriben los nombres?'),
        si('Con mayúscula: Monday'),
        no('Solo al comienzo de la oración', 'No depende del lugar: siempre se escribe igual, como un nombre de persona.'),
      ]),
      23: { pistas: ['Monday es el primero; cuenta hacia adelante.'] },
      24: q('«July» se escribe parecido a julio. ¿Cómo crees que suena?', [
        no('«júli»', 'Así lo leeríamos en español. La «y» final en inglés suena distinto.'),
        si('«yulái»'),
        no('«jóli»', 'Cambiaste la vocal. Mira la «u» y la «y» final.'),
      ]),
      26: q('¿Qué es «half past four»?', [
        no('Un día', 'Los días terminan en «day». ¿Esta palabra termina así?'),
        no('Un mes', 'No es uno de los doce nombres del calendario.'),
        si('Una hora'),
      ]),
      28: q('Un aviso dice «CLOSED». ¿Puedes entrar?', [
        no('Sí: se parece a «closet», un lugar', 'No tiene nada de armario. Piensa en «close the door»: ¿qué haces con la puerta?'),
        si('No: está cerrado'),
        no('Sí, solo los socios', 'No habla de quién: habla del estado del lugar.'),
      ]),
      29: q('En un club, «members» y «visitors». ¿Quiénes son los «visitors»?', [
        no('Los socios', 'Los socios son «members». ¿Quién llega de visita?'),
        si('Los visitantes'),
        no('Los vigilantes', 'Suena parecido, pero mira la raíz «visit»: visitar.'),
      ]),
      30: { pistas: ['Una habla de empezar y otra de un descanso largo del colegio.'] },
      31: {
        antes: [{ elige: '«Te veo ___ Friday.» ¿Qué palabra crees que va con un día?', opciones: [
          no('«in», como «en»', 'Traducir «el viernes» como «en viernes» engaña. El inglés usa una palabra fija para los días.'),
          si('«on»'),
          no('«at»', 'Esa se usa para la hora exacta del reloj. ¿El viernes es una hora?'),
        ], bien: 'Cada una tiene su terreno. Mira.' }],
        despues: [{ vamos: 31, otra: 'Piensa en tamaños: «at» es un punto (una hora), «on» es una hoja del calendario (un día) e «in» es una caja grande (un mes o una parte del día).' }],
      },
      32: { pistas: ['Sunday es día, August es mes y ten o\'clock es hora.'] },
      33: q('«I study ___ Monday to Friday.» ¿Qué va en el hueco?', [
        no('«on», porque viene un día', 'Hay un día, sí, pero mira más adelante: aparece «to». Juntas forman una pareja.'),
        si('«from»'),
        no('«of»', '«Of» es de pero no sirve para tiempos. Aquí es desde… hasta.'),
      ]),
      34: { pistas: ['April es un mes; «half past one» es una hora; y al final hay un «to».'] },
      35: q('Para la noche, ¿crees que se dice «in the night», igual que «in the morning»?', [
        no('Sí, igual que las otras partes', 'Mañana, tarde y anochecer van con «in», pero la noche es la excepción.'),
        si('No: se dice «at night»'),
        no('Se dice «on night»', '«On» es para días del calendario. La noche no es un día.'),
      ]),
      36: q('«Chess class is in the afternoon.» ¿Cuándo es la clase de ajedrez?', [
        no('Por la mañana', '«Morning» es la mañana; aquí dice otra cosa. ¿Qué viene después del mediodía?'),
        si('Por la tarde'),
        no('Por la noche', 'La noche es «night». «After noon» quiere decir después del mediodía.'),
      ]),
      37: { pistas: ['A.m. es antes del mediodía y p.m. después.'] },
      38: q('La boleta cuesta «fifteen thousand». ¿Cuánto es?', [
        no('Cincuenta mil', 'Cincuenta termina en «ty». ¿Cómo termina esta palabra?'),
        si('Quince mil'),
        no('Cinco mil', '«Five» sería cinco. Aquí hay un final extra.'),
      ]),
      39: { pistas: ['Mira el final: ¿-teen o -ty?'] },
      40: q('«The museum is free on Sunday.» ¿Qué crees que quiere decir «free»?', [
        no('Libre de gente, vacío', '«Free» puede ser libre, pero en un aviso de precios dice otra cosa. ¿Cuánto pagas?'),
        si('Gratis'),
        no('Cerrado', 'Cerrado es «closed». «Free» habla de dinero.'),
      ]),
      41: { pistas: ['Busca «players» y el verbo «pay».'] },
      42: q('Preguntan dónde queda la biblioteca y ningún párrafo dice un lugar. ¿Qué haces?', [
        no('Escojo el lugar más lógico', 'Lo lógico no es lo escrito. ¿El texto lo dijo?'),
        si('Digo que el texto no lo dice'),
        no('Tomo el párrafo con más palabras', 'El tamaño no responde. Busca la palabra clave: un lugar.'),
      ]),
      43: { pistas: ['Busca un día, un precio o unas edades.'] },
      44: q('¿Cuál está bien escrito?', [
        no('«in Friday»', 'Con un día va otra palabra. Piensa en la hoja del calendario.'),
        no('«on march»', 'Dos errores: los meses van con «in» y con mayúscula.'),
        si('«in March»'),
      ]),
      45: { pistas: ['Mes con in, hora con at, día con on.'] },
      46: q('Un aviso: «Open Monday to Friday, 8 a.m. to 4 p.m.» ¿Cuándo puedes ir?', [
        no('El sábado a las 10', 'Revisa primero los días: ¿el sábado está entre lunes y viernes?'),
        no('El viernes a las 6 p.m.', 'El día sirve, pero mira la hora: ¿a las seis de la tarde sigue abierto?'),
        si('El miércoles a las 9 a.m.'),
      ]),
      47: { pistas: ['Revisa el día y después «evening».'] },
      48: { pistas: ['«Half past» es y media de la hora que viene después.'] },
    },
    final: { elige: 'Para cerrar: «The pool is open on Saturday from half past seven to ten o\'clock.» ¿Cuándo puedes nadar?', opciones: [
      no('El sábado a las 6:30', 'Mira la hora: «half past seven» es después de las siete. ¿Ya abrió a las 6:30?'),
      no('El domingo a las 8', 'El aviso nombra un solo día con «on». ¿Es el domingo?'),
      si('El sábado a las 8'),
    ], bien: 'Día con «on», hora con «past» y «to», y leer el aviso entero: ya lees horarios.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas. En el inglés de Estados Unidos también se dice la hora con cifras, como «nine fifteen».',
  };
})();
;
//#archivo js/tutor-icf-en-base-3.js
// Clase con tutor de icf-en-base-3 (cosas, familia, casa y calle; a, an y plural; there is y there are; on, under, next to, in).
// Errores de hispanohablante: «library» = librería, «a apple», «there is three…», plural en «a keys».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-3'] = {
    saludo: 'Hoy vas a nombrar en inglés tu casa, tu familia y tu calle, y a decir qué hay y dónde está. Tú predices primero; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Ves una silla y quieres decir «esto es una silla». ¿Cuál suena bien?', [
        no('«This is chair»', 'En español dices «una silla», con su «una». ¿Falta algo así antes de «chair»?'),
        si('«This is a chair»'),
        no('«Is a chair this»', 'El sujeto va primero y el verbo después, como en las oraciones que ya viste.'),
      ], 'Mira las cosas de cada día.'),
      1: q('«Umbrella» suena «ambréla». ¿Qué es?', [
        no('Una sombra', 'Va por ahí, pero no es la sombra misma: es algo que llevas y abres cuando llueve.'),
        si('Un paraguas o una sombrilla'),
        no('Un abrigo', 'El abrigo se pone; esto se abre sobre la cabeza.'),
      ]),
      2: { pistas: ['Dos son partes de un cuarto: una para mirar afuera y otra que lo rodea.'] },
      3: q('«My grandfather lives with us.» ¿Quién vive con nosotros?', [
        no('Mi papá', 'Papá es «father». ¿Qué le agrega «grand»?'),
        si('Mi abuelo'),
        no('Mi tío', 'El tío es «uncle». «Grand» marca una generación más arriba.'),
      ]),
      4: { pistas: ['Busca la hermana y la abuela.'] },
      5: q('Para aprender muchas palabras nuevas, ¿qué crees que funciona mejor?', [
        no('Una lista larga en orden alfabético', 'El orden de letras no une las palabras por su sentido. ¿Qué las haría fáciles de recordar?'),
        si('Agruparlas por tema: familia, casa, calle'),
        no('Aprender solo las más largas', 'El tamaño no importa. Mejor que cada palabra tenga vecinas parecidas.'),
      ]),
      6: { pistas: ['Pregúntate: ¿persona, cuarto de la casa o lugar de la ciudad?'] },
      8: {
        antes: [{ elige: '«Bed» es cama y «room» es cuarto. ¿Qué crees que es «bedroom»?', opciones: [
          no('Una tienda de camas', 'No hay tienda aquí. Junta las dos piezas: cuarto de la cama.'),
          si('La habitación donde duermes'),
          no('La sala', 'La sala es para sentarse a charlar. ¿Dónde está la cama?'),
        ], bien: 'Muchos cuartos se arman así. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como armar con fichas: «bed» + «room» es el cuarto de la cama, «bath» + «room» el del baño. El nombre te dice para qué sirve.' }],
      },
      9: { pistas: ['La comida se prepara en un cuarto que empieza con «k».'] },
      11: {
        antes: [{ elige: 'Vas a la «library». ¿Qué haces allí?', opciones: [
          no('Compro libros', 'Es un falso amigo: suena a «librería», pero ahí no se vende. ¿Qué haces con los libros allí?'),
          si('Leo o presto libros'),
          no('Compro remedios', 'Los remedios se compran en «drugstore».'),
        ], bien: 'Ojo con esa. Mira la calle.' }],
        despues: [{ vamos: 11, otra: 'Truco para no caer: «library» se parece a «libre», y en la biblioteca los libros son libres, no cuestan. La que vende es «bookshop».' }],
      },
      12: { pistas: ['Una es de remedios, otra de pan, otra de libros y otra dice dónde.'] },
      13: q('¿En qué grupo va «garage»?', [
        no('Calle, porque guarda un carro', 'El carro es de afuera, pero el lugar donde se guarda, ¿de qué es parte?'),
        si('Casa'),
        no('Familia', 'Familia es para personas. ¿Es una persona?'),
      ]),
      14: { pistas: ['Primero piensa qué quiere decir cada una.'] },
      15: q('«My aunt is a nurse. ___ works at night.» ¿Qué pronombre va?', [
        no('«He»', 'Esa es para un hombre. ¿La tía es hombre?'),
        si('«She»'),
        no('«They»', 'Esa es para varios. ¿Cuántas tías hay?'),
      ]),
      16: { pistas: ['Uno pide varios, otro un hombre y otro una mujer.'] },
      17: q('¿Cuál crees que está bien: «a apple» o «an apple»?', [
        no('«a apple»', 'Dilo en voz alta: dos vocales seguidas chocan. El inglés pone algo para separarlas.'),
        si('«an apple»'),
        no('Las dos están bien', 'El inglés escoge según el sonido que viene. ¿Con qué sonido empieza «apple»?'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Lee cada palabra en voz alta: si empieza con sonido de vocal, a, e, i, o, u, va «an».' }] },
      19: q('Tienes tres cajas. «Box» termina en «x». ¿Cómo crees que se dice?', [
        no('«three box»', 'Con varias, la palabra cambia en inglés. ¿Qué le falta?'),
        no('«three boxs»', 'Casi. Intenta decir «boxs» en voz alta: se traba. Esa terminación necesita una letra más.'),
        si('«three boxes»'),
      ]),
      20: { pistas: ['«Orange» empieza con vocal.'] },
      21: q('En español «hay» sirve para uno o para varios. ¿Y en inglés?', [
        no('Una sola forma para todo', 'En inglés el verbo cambia con la cantidad, como «is» y «are».'),
        si('«There is» para uno y «there are» para varios'),
        no('Se dice «have», que es tener', '«Have» es tener, no haber. Es un error muy común al traducir palabra a palabra.'),
      ]),
      22: { pistas: ['Cuenta las cosas y mira si aparece «any».'] },
      23: {
        antes: [{ elige: '«___ four chairs in the kitchen.» ¿Qué va?', opciones: [
          no('«There is»', 'Esa forma va con una sola cosa. ¿Cuántas sillas hay?'),
          si('«There are»'),
          no('«It has»', 'Traducir «hay» como «tiene» suena a español. El inglés tiene una expresión fija para «hay».'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un inventario: cuentas lo que hay. Si anotas un 1, «there is»; si anotas 2 o más, «there are»; si anotas 0, lleva «n\'t».' }],
      },
      24: { pistas: ['La última dice que no hay: lleva «n\'t».'] },
      25: q('El gato está metido en la caja. ¿Qué palabra usas?', [
        no('«on the box»', 'Esa es encima de la caja, sobre la tapa. ¿El gato está afuera o adentro?'),
        si('«in the box»'),
        no('«under the box»', 'Esa es debajo de la caja.'),
      ]),
      26: { antes: [{ solo: 'cero', di: '«Next to» son dos palabras que juntas quieren decir **al lado de**. Pon al gato junto a la silla, no encima.' }] },
      27: q('«The ball is under the car.» ¿Dónde está el balón?', [
        no('Encima del carro', 'Encima es «on». «Under» es lo contrario.'),
        si('Debajo del carro'),
        no('Dentro del carro', 'Dentro es «in». Piensa en «underground», bajo tierra.'),
      ]),
      28: { pistas: ['Mira las primeras palabras de cada línea.'] },
      29: q('«There ___ a small window in the bathroom.» ¿Qué va?', [
        no('«are»', 'Esa forma es para varias. ¿Cuántas ventanas hay?'),
        si('«is»'),
        no('«have»', '«There have» no existe para decir «hay».'),
      ]),
      30: { pistas: ['Cuenta las cosas y en la última busca dónde está.'] },
      31: q('El texto dice «The ball is under the piano». Alguien afirma «The ball is on the piano». ¿Es verdad?', [
        no('Sí: habla del mismo balón y del mismo piano', 'Que coincidan las cosas no basta. Compara la palabra que dice el lugar.'),
        si('No: cambia la palabra de lugar'),
        no('No se puede saber', 'El texto sí habla del balón. Compara palabra por palabra.'),
      ]),
      32: { pistas: ['Busca la oración del libro y mira su palabra de lugar.'] },
      33: q('«Nurse» es enfermera. ¿Dónde crees que suele trabajar?', [
        no('En un colegio', 'Puede haber enfermeras en un colegio, pero el lugar típico es otro. ¿Dónde están los enfermos?'),
        si('En un hospital'),
        no('En un restaurante', 'Allí trabaja el «cook». ¿Quién cuida a los enfermos?'),
      ]),
      34: { pistas: ['La palabra del oficio se parece a su lugar o a lo que hace.'] },
      35: {
        antes: [{ elige: 'El texto dice que tu tía es profesora en un colegio. ¿Qué pasa con «She works with students»?', opciones: [
          no('Está escrita', 'Busca esas palabras: ¿aparece «students»?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: una profesora en un colegio, ¿con quién trabaja?'),
        ], bien: 'Mira las tres clases.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: no te dijo que llueve, pero lo deduces. Si nada lo insinúa, simplemente no aparece.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si algo está «opposite» tu casa, está justo enfrente. Pregúntate: ¿eso queda cerca o lejos?' }] },
      37: q('Te preguntan qué trabajo tiene el tío. Un párrafo empieza «My uncle\'s job…». ¿Dónde buscas?', [
        no('En el primer párrafo, siempre', 'El primero suele presentar a quien escribe. ¿Qué palabra de la pregunta ves en otro comienzo?'),
        si('En el párrafo que empieza con «job»'),
        no('Hay que leer todo palabra por palabra', 'No hace falta. Los comienzos anuncian el tema: busca el que promete la respuesta.'),
      ]),
      38: { pistas: ['Un comienzo habla de la casa, otro de afuera y otro de quien escribe.'] },
      39: q('¿Cuál está bien escrita?', [
        no('«There is two beds»', 'Dos camas son varias. ¿Qué forma va con varias?'),
        no('«a keys»', 'La «a» es solo para una. ¿Cuántas llaves hay?'),
        si('«an apple»'),
      ]),
      40: { pistas: ['Revisa si es uno o son varios, y con qué letra empieza.'] },
      41: q('Definición: «a room where you cook». ¿Cuál es?', [
        no('bedroom', 'Ese es el cuarto de la cama. ¿Allí cocinas?'),
        no('garden', 'El jardín no es un cuarto: está afuera.'),
        si('kitchen'),
      ]),
      42: { pistas: ['«Ill» es enfermo.'] },
      43: { pistas: ['«In» es dentro.'] },
    },
    final: { elige: 'Para cerrar: en tu sala hay una lámpara al lado del sofá y dos gatos debajo. ¿Cuál lo dice bien?', opciones: [
      no('«There is a lamp next to the sofa and there is two cats on it»', 'Dos errores: los gatos son varios, y «on» sería encima. ¿Dónde están?'),
      si('«There is a lamp next to the sofa and there are two cats under it»'),
      no('«It has a lamp next to the sofa and two cat under it»', '«It has» traduce «tiene», no «hay», y dos gatos llevan plural.'),
    ], bien: 'Contar, la palabra de lugar justa y «a» o «an»: ya describes tu casa.' },
    nota: '«Drugstore» es más de Estados Unidos; en Inglaterra se dice «chemist». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-base-4.js
// Clase con tutor de icf-en-base-4 (verbos, órdenes, don't, can, must, letreros con No + -ing). Errores de hispanohablante:
// poner sujeto o «to» en la orden, confundir «can» con «can't», «mustn't» = no hace falta, y «No smoke».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-4'] = {
    saludo: 'Hoy vas a leer letreros y reglas en inglés: qué te mandan, qué te prohíben y qué te dejan hacer. Antes de cada explicación, adivina tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    pasos: {
      0: q('Un letrero dice «STOP». ¿Qué te pide?', [
        no('Que sigas rápido', 'Es al revés. Piensa en la señal roja de tránsito que tiene esa palabra.'),
        si('Que te detengas'),
        no('Que esperes tu turno en fila', 'Esperar en fila es otra palabra. Este pide algo más corto y directo.'),
      ], 'Mira otras acciones.'),
      1: { pistas: ['Dos son contrarios, como lo que haces con una puerta.'] },
      2: q('«Walk slowly» está en el pasillo de un hospital. ¿Qué te pide?', [
        no('Corre', 'Correr es «run». ¿Qué pide el «slowly», que suena a lento?'),
        si('Camina despacio'),
        no('Habla en voz baja', 'Hablar es «talk». Aquí se trata de los pies.'),
      ]),
      3: { pistas: ['Piensa en cuáles te mueven de un lugar a otro.'] },
      4: q('«Wear a uniform.» ¿Qué te piden?', [
        no('Lava el uniforme', 'Lavar es «wash». «Wear» tiene que ver con tu cuerpo.'),
        si('Usa uniforme puesto'),
        no('Trae el uniforme en la maleta', 'Traer es «bring». «Wear» es llevarlo encima.'),
      ]),
      5: q('En la piscina dice «Wear a helmet» en la zona de bicis. ¿Qué es un «helmet»?', [
        no('Un chaleco', 'Se usa para proteger, sí, pero en otra parte del cuerpo. ¿Qué protege una bici en una caída?'),
        si('Un casco'),
        no('Un guante', 'Los guantes son para las manos. Piensa en la cabeza.'),
      ]),
      6: { pistas: ['Uno se hace con la ropa y otro con un aparato.'] },
      7: q('En español decimos «cierra la ventana» sin «tú». ¿Cómo crees que es la orden en inglés?', [
        no('«You close the window»', 'Eso suena a describir lo que haces, no a ordenar. ¿Qué pasa si quitas el «you»?'),
        si('«Close the window»'),
        no('«To close the window»', 'El «to» es para el nombre del verbo, no para mandar.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'En una orden, la primera palabra es el verbo. Traduce solo esa y ya sabes qué te piden.' }] },
      9: q('«You must pay.» Comparada con «You can pay», ¿qué cambia?', [
        no('Nada: las dos son iguales', 'Una te deja escoger y la otra no. ¿Cuál suena a obligación?'),
        si('Con «must» no tienes opción'),
        no('Con «must» pagas menos', 'No dice nada del precio: habla de si es obligatorio o no.'),
      ]),
      10: { pistas: ['Busca la que te deja escoger.'] },
      11: q('Un letrero de piscina: «Pets are not allowed». ¿Quiénes no pueden entrar?', [
        no('Los niños', 'Los niños son «children». «Pets» son de otra especie.'),
        si('Las mascotas'),
        no('Los objetos de vidrio', 'El vidrio es «glass». «Pets» respiran y ladran.'),
      ]),
      12: { pistas: ['Una es una persona, otra un material, otra animales y otra sirve para secarse.'] },
      13: q('Para decir «no abras la puerta», ¿cuál crees que está bien?', [
        no('«No open the door»', 'Así se dice en español, pero en inglés la orden negativa necesita otra palabrita.'),
        si('«Don\'t open the door»'),
        no('«Open not the door»', 'Ese orden es raro hasta en inglés. La negación va al comienzo.'),
      ]),
      14: { pistas: ['Busca la palabra que niega al comienzo.'] },
      15: q('«Please don\'t sit here.» El «please» lo hace amable. ¿Te piden sentarte?', [
        no('Sí, porque dice «please»', '«Please» solo suaviza. Fíjate en lo que viene justo antes del verbo.'),
        si('No, te piden que no te sientes'),
        no('Solo si hay puesto', 'No pone condiciones. Mira la palabra que niega.'),
      ]),
      16: { pistas: ['Mira la primera palabra de cada aviso.'] },
      17: q('«You can\'t swim here.» ¿Qué dice?', [
        no('Puedes nadar aquí', 'Mira el final de «can»: hay un «n\'t» pegado. ¿Qué hace esa terminación?'),
        si('No puedes nadar aquí'),
        no('No sabes nadar', '«Can» puede hablar de habilidad, pero con «here» habla de un lugar. ¿Es permiso o no?'),
      ]),
      18: { pistas: ['Mira si hay «n\'t» y de quién se habla.'] },
      19: {
        antes: [{ elige: '«Visitors mustn\'t run.» ¿Qué quiere decir?', opciones: [
          no('No hace falta que corran', 'Es la trampa más común. «Mustn\'t» no quita la obligación: la vuelve otra cosa más fuerte.'),
          si('Está prohibido que corran'),
          no('Deben correr', 'Hay un «n\'t» pegado. ¿Qué hace la negación con el deber?'),
        ], bien: 'Mira las tres palabras juntas.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un semáforo: «must» es la flecha verde que te obliga a girar, «mustn\'t» es la luz roja y «can» es el paso libre si quieres.' }],
      },
      20: { pistas: ['Busca «must» sin terminación negativa.'] },
      21: {
        antes: [{ elige: '«The grass is green.» ¿Qué hace esta frase?', opciones: [
          no('Manda pisar el pasto', 'No empieza con un verbo de acción. ¿Te pide algo?'),
          no('Prohíbe pisar el pasto', 'No hay «Don\'t», «can\'t» ni «No». ¿Te frena?'),
          si('Solo informa cómo es el pasto'),
        ], bien: 'Cada frase hace una de cuatro cosas.' }],
        despues: [{ vamos: 21, otra: 'Como un portero: a veces te dice «pasa» (orden), «no pasas» (prohíbe), «puedes pasar si quieres» (permite) o solo «hoy hace frío» (informa).' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Busca la palabra que manda: un verbo al comienzo, «can», «can\'t» o nada de eso.' }] },
      23: q('Un letrero dice solo «Staff only». ¿Qué quiere decir?', [
        no('Solo hay un empleado', '«Only» no cuenta personas: limita quién puede hacer algo.'),
        si('Solo entra el personal'),
        no('El personal no puede entrar', 'No hay negación. «Only» deja entrar a unos y deja fuera a los demás.'),
      ]),
      24: { pistas: ['«Only» limita, «No» prohíbe y «please» pide.'] },
      25: q('¿Cuál crees que es el letrero correcto para prohibir fumar?', [
        no('«No smoke»', 'Casi. Con «No» el verbo cambia su terminación.'),
        si('«No smoking»'),
        no('«Don\'t smoking»', 'Con «Don\'t» el verbo va sin cambios. La terminación «ing» va con otra palabra.'),
      ]),
      26: { pistas: ['Quita «ing» y reconoce el verbo.'] },
      27: q('«Players must arrive early.» ¿Qué palabra manda aquí?', [
        no('«Players»', 'Esa dice a quién va la regla, no qué tipo de regla es.'),
        si('«must»'),
        no('«early»', 'Esa dice cuándo. Busca la palabra que obliga, permite o prohíbe.'),
      ]),
      28: { pistas: ['Empieza por la palabra que manda en cada letrero.'] },
      29: {
        antes: [{ elige: '«The door ___ be closed.» La puerta tiene que estar cerrada. ¿Qué va?', opciones: [
          no('«can»', 'Esa da permiso, como «si quieres». ¿La regla te deja escoger?'),
          si('«must»'),
          no('«don\'t»', 'Esa va al comienzo de una orden. Aquí ya hay sujeto: «The door».'),
        ], bien: 'Primero decide si permite, prohíbe u obliga.' }],
      },
      30: { pistas: ['Lee primero lo que va entre paréntesis: dice si permite, prohíbe u obliga.'] },
      31: q('Buscas lo que SÍ puedes hacer. ¿Cuál frase lo dice?', [
        no('«You can\'t eat here»', 'Mira el final de «can»: lleva algo pegado que la vuelve prohibición.'),
        si('«You can use the computers»'),
        no('«You must speak quietly»', 'Esa no te deja escoger: es obligación.'),
      ]),
      32: { pistas: ['Descarta la que niega y la que obliga.'] },
      33: q('Te preguntan si hay regla sobre los celulares, y ningún párrafo dice «phone». ¿Qué respondes?', [
        no('Que están prohibidos, como en casi todo lugar', 'Eso es lo que pasa en muchos sitios, no lo que dice el texto. ¿Está escrito?'),
        si('Que el texto no tiene esa regla'),
        no('Que están permitidos', 'Si no se habla de ellos, tampoco se permiten por escrito.'),
      ]),
      34: { pistas: ['Busca en cada párrafo una cosa que conozcas.'] },
      35: {
        antes: [{ elige: 'El texto dice: «The bakery is closed on Sunday.» ¿Qué pasa con «You can\'t buy bread there on Sunday»?', opciones: [
          no('Está escrito', 'Busca «buy» o «bread»: ¿aparecen?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: si está cerrada, ¿puedes comprar?'),
        ], bien: 'Mira las tres clases.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si el parque está cerrado, ¿se puede jugar en él? Esa es la que sale de pensar.' }] },
      37: q('¿Cuál está bien escrita?', [
        no('«You can to sit here»', 'Después de «can» sobra una palabrita. ¿Cuál?'),
        no('«You must to pay»', 'Igual que con «can»: después de «must» el verbo va solo.'),
        si('«You can sit here»'),
      ]),
      38: { pistas: ['Fíjate si sobra la palabra «to».'] },
      39: q('Un letrero dice «The film starts at 7». ¿Dónde lo verías?', [
        no('En un paradero de bus', 'Allí empiezan rutas, no películas.'),
        si('En un cine'),
        no('En un parque', 'En el parque no hay funciones. ¿Dónde se ve un «film»?'),
      ]),
      40: { pistas: ['¿Dónde te prestan libros?'] },
      41: { pistas: ['Fíjate en «n\'t» después de «must».'] },
    },
    final: { elige: 'Para cerrar: en el gimnasio hay tres letreros: «Wear sports shoes», «No eating» y «You can use the towels». ¿Qué dicen?', opciones: [
      no('Puedes usar tenis, puedes comer y debes usar toalla', 'Revisa cada palabra que manda: un verbo al comienzo no es opcional, y «No» no permite.'),
      si('Debes usar tenis, no se come y puedes usar toallas'),
      no('No uses tenis, come aquí y no toques las toallas', 'Ninguno de los tres lleva «Don\'t». Mira de nuevo cuál prohíbe.'),
    ], bien: 'Orden, prohibición y permiso: ya lees cualquier letrero.' },
    nota: '«Mustn\'t» es más de Inglaterra; en Estados Unidos se oye más «can\'t» o «don\'t» para prohibir.',
  };
})();
;
//#archivo js/tutor-icf-en-corto-1.js
// Clase con tutor de icf-en-corto-1 (mensajes cortos: quién escribe, para qué, los datos y el dato que cambia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-1'] = {
    saludo: 'Hoy vas a leer notas, chats y correos cortos en inglés como si fueran tuyos: quién escribe, qué quiere y qué dato manda. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Te llega una nota pegada en la nevera. ¿Dónde buscas primero quién la escribió?', [
        no('En la primera palabra de arriba', 'Arriba suele ir a quién se le habla, como «Hola, mamá». ¿Quién escribe esa nota, la mamá?'),
        si('Abajo, en la firma'),
        no('En la oración más larga', 'La oración larga trae el recado, no el nombre de quien lo manda. ¿Dónde pones tu nombre en una carta?'),
      ], 'Una nota corta tiene tres partes. Mira.'),
      2: {
        antes: [{ elige: 'Un correo dice arriba «Dear Ms Gil» y abajo «Regards, Omar». ¿Quién escribe?', opciones: [
          no('Ms Gil', '«Dear» va antes del nombre de quien recibe, como «Querida» en una carta. ¿A quién le habla entonces?'),
          si('Omar'),
          no('No se puede saber', 'Sí se puede: el correo trae dos nombres, uno en cada punta. ¿Cuál punta es la de quien escribe?'),
        ], bien: 'Mira cómo saludo y firma te dicen quién es «I» y quién es «you».' }],
        despues: [{ vamos: 2, otra: 'Piensa en un sobre: el nombre de adelante es a quién le llega; el remitente, el que lo manda, va en otro lado. Saludo y firma hacen ese trabajo.' }],
      },
      3: { pistas: ['«I» siempre es quien escribe el mensaje.', 'Busca el nombre que va después de «Regards».'] },
      4: q('Alguien escribe «Could you lend me your notes?». ¿Para qué es el mensaje?', [
        no('Para avisar algo', 'Avisar es contar un dato, como «está cerrado». ¿Aquí te cuentan algo o te piden algo?'),
        si('Para pedir un favor'),
        no('Para agradecer', 'Agradecer es por algo que ya pasó, con «thanks». ¿Ya te prestaron algo?'),
      ], 'Casi todo mensaje corto quiere una de cuatro cosas.'),
      5: { antes: [{ solo: 'cero', di: 'Tres señales: «can you» o «could you» piden, «would you like» invita y un dato nuevo, como un cierre o un cambio, avisa.' }] },
      6: q('«Buy a cake at the new bakery, not at Luigi\'s. Remember: she doesn\'t eat sugar.» ¿Qué se entiende si unes los datos?', [
        no('Que en Luigi\'s ya no venden pasteles', 'El mensaje no dice nada de lo que venden allá. ¿Por qué otra razón querrías ir a otra panadería?'),
        no('Que el pastel es para quien escribe', 'Mira el «she»: el pastel es para otra persona. ¿Qué sabes de ella?'),
        si('Que la nueva tiene pastel sin azúcar'),
      ], 'Primero los datos sueltos, luego lo que dicen juntos.'),
      7: { pistas: ['¿Qué deja una noche entera de lluvia en un camino de tierra?', 'Van a pie y les piden botas: ¿qué hay en el camino?'] },
      8: {
        antes: [{ elige: '«The meeting is on Tuesday, not Monday.» Te preguntan el día de la reunión. ¿Qué respondes?', opciones: [
          no('Monday', 'Esa palabra va justo después de «not»: es la que se tacha. ¿Cuál queda en pie?'),
          si('Tuesday'),
          no('Los dos días', 'Una reunión no se hace dos veces. Una de las palabras está tachada por «not».'),
        ], bien: 'Mira las palabras que marcan el dato viejo.' }],
        despues: [{ vamos: 8, otra: 'Es como un tablero con una hora tachada a mano y otra escrita al lado: el bus sale a la que quedó sin tachar. «Not» e «instead of» son la raya.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Instead of» es «en vez de»: lo que va después es lo que ya **no** va. Lo mismo pasa con «not».' }] },
      10: q('En el examen, una opción usa casi las mismas palabras del mensaje, pero cambia una sola. ¿Cómo la tratas?', [
        no('Es correcta: casi todo coincide', 'Un solo verbo cambia el sentido: traer no es comprar. ¿Pagarías por algo que te pidieron llevar?'),
        si('Es falsa: una palabra cambiada basta'),
        no('Depende de cuántas palabras coincidan', 'No se cuenta cuánto se parece; se mira si dice lo mismo. Una palabra puede voltearlo todo.'),
      ], 'Mira cómo se descartan una a una.'),
      11: { pistas: ['Busca el verbo «drive»: ¿quién lo hace?', '«Don\'t wait for dinner» te dice si Eva come en casa.'] },
    },
    final: { elige: 'Para cerrar: «Hi Sam, the party is at Paula\'s instead of my house. Could you bring ice? Lucy». ¿Qué es cierto?', opciones: [
      no('Lucy le pide a Sam ir a su casa', '«Instead of» tacha un lugar. ¿Cuál de los dos queda en pie?'),
      si('Sam debe llevar hielo a donde Paula'),
      no('Paula escribe para invitar a Sam', 'Mira la firma: ¿qué nombre va abajo?'),
      no('Sam debe comprar la fiesta en casa de Lucy', 'Mezcla el lugar viejo con un pedido que no está. «Bring» es traer, no comprar.'),
    ], bien: 'Firma, propósito, dato nuevo y opciones comparadas palabra por palabra: ya lees un mensaje corto.' },
    nota: 'Los mensajes del ejemplo son inventados y cortos; en la vida real a veces faltan saludo o firma y hay que mirar el contexto.',
  };
})();
;
//#archivo js/tutor-icf-en-corto-2.js
// Clase con tutor de icf-en-corto-2 (tema, idea principal y detalle; correct, wrong, doesn't say; palabra por el contexto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-2'] = {
    saludo: 'Hoy vas a decir de qué trata un texto corto en inglés y a no caer en las opciones que suenan ciertas pero no están. Yo pregunto, tú lees.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un texto cuenta que los vecinos siembran flores en la calle y que los niños riegan. Si lo dices en una frase, ¿cuál sería?', [
        no('Los niños riegan las flores', 'Eso pasa, sí, pero ¿y los vecinos que siembran? Esa frase deja por fuera parte del texto.'),
        si('Los vecinos cuidan un jardín nuevo'),
        no('Las flores necesitan agua', 'Eso lo sabes de la vida; el texto habla de unas personas y lo que hacen. ¿Quiénes son?'),
      ], 'Hay tres palabras para hablar de un texto. Mira.'),
      2: {
        antes: [{ elige: 'Un texto: Rosa hace juguetes, usa botellas viejas y ya hizo «300 toys». ¿Cuál es la idea principal?', opciones: [
          no('Rosa hizo 300 juguetes', 'Ese número es cierto, pero solo habla del último renglón. ¿Dice algo de las botellas?'),
          no('Las botellas contaminan', 'El texto no habla de contaminar. Quédate con lo que dicen los tres renglones.'),
          si('Una mujer convierte botellas en juguetes'),
        ], bien: 'Mira cómo cada renglón aporta y uno solo no basta.' }],
        despues: [{ vamos: 2, otra: 'Piensa en el título de una película: no cuenta una escena, sino de qué va toda. La idea principal es el título; un detalle, una escena.' }],
      },
      3: { pistas: ['Prueba cada opción con las tres oraciones: ¿sirve para todas?', 'Las pinturas y el mapa pasan dentro de un lugar. ¿Qué lugar y qué es hoy?'] },
      4: q('El texto dice «She has a small dog». Una opción dice «She has a big dog». ¿Qué marcas?', [
        no('Doesn\'t say: no habla de perros grandes', 'Sí habla del perro y de su tamaño. ¿Dice lo mismo o lo contrario?'),
        si('Wrong: el texto dice lo contrario'),
        no('Correct: sí tiene perro', 'Que tenga perro está bien, pero mira el tamaño. «Small» y «big» no son lo mismo.'),
      ], 'Hay una diferencia fina entre las dos marcas falsas.'),
      5: { antes: [{ solo: 'cero', di: 'Un truco: si puedes poner el dedo en la oración que lo dice, es «correct»; si la oración dice lo opuesto, «wrong»; si no hay oración, «doesn\'t say».' }] },
      6: q('«Two men could not lift the bag. It was very heavy.» ¿Qué será «heavy»?', [
        no('Grande', 'Algo grande puede ser liviano, como un globo. ¿Por qué dos hombres no pudieron levantarla?'),
        si('Pesada'),
        no('Cara', 'El precio no impide levantar algo. Fíjate en lo que intentaron hacer con la bolsa.'),
      ], 'Lo que rodea a una palabra la explica.'),
      8: {
        antes: [{ elige: 'Texto: «Coffee grows well in the mountains of Caldas». Opción: «Colombia sells coffee to other countries». ¿Qué haces con ella?', opciones: [
          no('La marco, porque es verdad', 'Puede ser verdad en la vida, pero ¿en qué parte del texto se habla de vender?'),
          si('La descarto: el texto no lo dice'),
          no('La marco: habla de café y de Colombia', 'Compartir el tema no basta. Busca la oración que lo dice: ¿la encuentras?'),
        ], bien: 'Mira la trampa más frecuente del examen.' }],
        despues: [{ vamos: 8, otra: 'Es como un juez: aunque sepa que alguien es culpable, solo decide con las pruebas del expediente. Tu expediente es el texto.' }],
      },
      9: { pistas: ['Dos opciones son ciertas sobre los búhos, pero mira si el texto las nombra.', 'Si cazan de noche, ¿cómo están de noche?'] },
      10: q('En el examen te preguntan de qué trata un texto. ¿Qué tipo de opción buscas?', [
        no('La que trae un número exacto del texto', 'Un número es un detalle: cubre un pedazo. La pregunta es por todo el texto.'),
        no('La que habla de algo más grande, como todo un país', 'Si va más allá del texto, ya no es su idea: es otra. ¿El texto habla de un país entero?'),
        si('La que cubre todo el texto, ni más ni menos'),
      ], 'Mira cómo caen las otras tres.'),
      11: { pistas: ['La historia tiene tres pasos: encontrar, arreglar y regalar.', 'La buena opción menciona los tres, no solo uno.'] },
      12: { antes: [{ solo: 'cero', di: 'Aquí la respuesta no está escrita: se arma uniendo dos datos. Llevaron diez sillas y la gente se sentó en el piso.' }] },
    },
    final: { elige: 'Para cerrar: «Tom planted a tree in 2010. Now birds live in it and children play under it.» ¿Cuál es la idea principal?', opciones: [
      no('Los árboles dan oxígeno', 'Verdad en la vida, pero no lo puedes señalar en el texto.'),
      no('Tom plantó el árbol en 2010', 'Es cierto, pero es un detalle. Te pedí lo que resume todo.'),
      si('Un árbol que sembró Tom hoy da vida al lugar'),
      no('Tom ya no vive cerca', 'Nada en el texto habla de dónde vive Tom. Sin oración que lo diga, no se marca.'),
    ], bien: 'Idea que cubre todo, detalle que es una parte y lo que no se señala no se marca: ya lees como en el examen.' },
    nota: 'En el examen las opciones vienen en inglés; aquí van en español para fijarse en la idea, no en traducir.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-1.js
// Clase con tutor de icf-en-dialogos-1 (preguntas y respuestas: palabra que pregunta, auxiliar que se repite, la hora y quién habla).
// Errores típicos de un hispanohablante: preguntar solo con el tono, «half past two» como 1:30, responder repitiendo palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-1'] = {
    saludo: 'Hoy vas a contestar en inglés como lo haría una persona de verdad: en el paradero, en el colegio, en la tienda. Antes de cada explicación, tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Un compañero te pisa sin querer y dice «Sorry!». ¿Qué le respondes para tranquilizarlo?', [
        no('Excuse me', 'Esa se dice antes de pedir algo o pasar entre la gente. Él no te está pidiendo paso.'),
        si('Don\'t worry'),
        no('How are you?', 'Eso es un saludo. Él necesita saber que no pasa nada.'),
      ], 'Saludar, pedir paso y tranquilizar.'),
      2: q('Llueve y llegas con los zapatos «wet». ¿Cómo están?', [
        no('Secos', 'Secos es lo contrario. ¿Qué le hace la lluvia a tus zapatos?'),
        si('Mojados'),
        no('Nuevos', 'Nuevo es «new». «Wet» habla de agua.'),
      ], 'Las cosas de la historia.'),
      4: q('«I forgot my umbrella.» ¿Qué le pasó?', [
        no('Perdió la sombrilla en el bus', 'Perder es «lose». «Forgot» viene de «forget».'),
        si('Olvidó la sombrilla'),
        no('Encontró la sombrilla', 'Encontrar es «find». Aquí la sombrilla se quedó en casa.'),
      ], 'Lo que hace la gente de la historia.'),
      6: q('«The bus arrives at half past two.» ¿A qué hora llega?', [
        no('A la 1:30', 'Es la trampa de muchos: «half past» es media hora después, no antes.'),
        si('A las 2:30'),
        no('A las 2:00', 'Eso sería «two o\'clock». «Half past» le suma algo.'),
      ], 'La hora se dice distinto en inglés.'),
      8: q('¿Cómo preguntarías «¿te gusta el café?»?', [
        no('You like coffee?', 'En español la pregunta se hace con el tono. En inglés hace falta un verbo pequeño adelante.'),
        si('Do you like coffee?'),
        no('Like you coffee?', 'Cambiar el verbo de puesto solo sirve con «is», «are» o «can». Con los demás entra un ayudante.'),
      ], 'Así se arma una pregunta en inglés.'),
      10: q('«When is the party?» ¿Qué respuesta trae el dato pedido?', [
        no('At my house', 'Eso responde a «where». Esta pregunta pide otra clase de dato.'),
        si('On Friday'),
        no('Because it is my birthday', 'Eso es una razón, la respuesta de «why».'),
      ], 'La primera palabra dice qué dato se pide.'),
      13: q('«Can you swim?» ¿Cuál es la respuesta corta correcta?', [
        no('Yes, I do', '«Do» no estaba en la pregunta. ¿Qué verbo pequeño la abrió?'),
        no('Yes, you can', 'Te preguntan a ti: si respondes, hablas de ti mismo.'),
        si('Yes, I can'),
      ], 'El auxiliar de la pregunta vuelve.'),
      16: {
        antes: [{ elige: '«How long is the film?» ¿Qué dato te piden?', opciones: [
          no('Qué tan larga es la cinta, en metros', '«Long» es largo, pero con una película habla de tiempo, no de metros.'),
          si('Cuánto dura'),
          no('A qué hora empieza', 'La hora la pide «what time». «How long» es otra cosa.'),
        ], bien: 'Mira qué dato pide cada comienzo.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un formulario: cada casilla pide algo distinto (fecha, nombre, edad). La primera palabra de la pregunta te dice qué casilla llenar.' }],
      },
      18: q('«Why don\'t you stay for lunch?» ¿Qué es?', [
        no('Una pregunta por la razón', 'Empieza con «why», pero nadie espera un «because». ¿Te ofrecen algo?'),
        si('Una invitación'),
        no('Un pedido de ayuda', 'No te piden que hagas algo por ellos. Te ofrecen un plan.'),
      ], 'Invitar o pedir un favor.'),
      20: q('«"I\'m hungry," says Rosa. "Me too," answers Juan.» ¿Quién dice «Me too»?', [
        no('Rosa', 'Rosa habló primero. Mira el nombre pegado a la segunda frase.'),
        si('Juan'),
        no('Los dos', 'Cada frase tiene su verbo de decir y su nombre.'),
      ], 'Las comillas y quién habla.'),
      22: {
        antes: [{ elige: '«How much is the ticket?» ¿Cuál responde?', opciones: [
          no('The ticket is blue', 'Repite «ticket», pero ¿te dice cuánto cuesta?'),
          si('Twenty thousand pesos'),
          no('I have a ticket', 'Repite palabras y cuenta otra cosa. Te piden un precio.'),
        ], bien: 'Repetir no es responder.' }],
        despues: [{ vamos: 22, otra: 'Como cuando preguntas «¿a qué hora es el partido?» y te dicen «el partido es muy bueno». Usó tu palabra, pero no te dio lo que buscabas.' }],
      },
      25: q('«Camilo has a kite and a book. He flies it.» ¿Qué es «it»?', [
        no('El libro', 'Prueba: ¿un libro se hace volar?'),
        si('La cometa'),
        no('Camilo', 'Camilo es «he», el que actúa. «It» es lo que vuela.'),
      ], 'He, she e it reemplazan nombres.'),
      27: q('Pregunta: «Why can\'t Marta hear?». ¿Qué párrafo buscas?', [
        no('El que dice dónde está', 'Dónde está responde a «where». Esta pregunta pide un motivo.'),
        si('El que habla de ruido'),
        no('El que trae la hora', 'La hora responde a «when». «Why» busca una causa.'),
      ], 'Lee solo el comienzo de cada párrafo.'),
      29: q('«I am glad to see you.» ¿Qué palabra dice lo mismo que «glad»?', [
        no('Angry', 'Esa voltea la idea: estarías bravo de verlo.'),
        si('Happy'),
        no('Sad', 'Triste también voltea la idea. ¿Cómo te sientes al ver a un amigo?'),
      ], 'Prueba cada opción en la oración.'),
      31: q('Frase falsa: «The café is open». El texto dice «The café is closed on Sundays». ¿Sirve como prueba?', [
        no('No: no repite la palabra «open»', 'Para desmentir no hace falta repetir: hace falta decir lo contrario.'),
        si('Sí: dice lo contrario'),
        no('No: habla de otro tema', 'Habla del mismo café. Mira si trae la palabra opuesta.'),
      ], 'Muchas frases falsas son lo contrario.'),
      33: q('«Are you tired?» ¿Cuál está bien contestada?', [
        no('Yes, I do', 'La pregunta no empezó con «do». ¿Qué verbo la abrió y cómo se dice con «I»?'),
        si('Yes, I am'),
        no('Yes, I are', '«Are» va con «you». Con «I» ese verbo cambia de forma.'),
      ], 'Los tropiezos más comunes.'),
      34: { antes: [{ solo: 'cero', di: 'Ve diálogo por diálogo: subraya el **primer verbo** de la pregunta y mira si la respuesta lo repite.' }] },
      35: q('Te preguntan «What do you do?». ¿Qué te están preguntando?', [
        no('Qué estás haciendo ahora', 'Eso sería «What are you doing?». Esta pregunta va más allá del momento.'),
        si('En qué trabajas'),
        no('Qué vas a hacer mañana', 'No hay «will» ni «tomorrow». Esta es una pregunta de siempre.'),
      ], 'Preguntas que no se traducen palabra por palabra.'),
      37: q('«Is this seat free?» ¿Qué responderías tú?', [
        no('Yes, it costs nothing', '«Free» aquí no es gratis. ¿De qué está hablando alguien que quiere sentarse?'),
        si('Yes, sit down'),
        no('Yes, I am free on Saturday', 'Repite «free», pero habla de tu tiempo libre. Ella pregunta por la silla.'),
      ], 'Escoge lo que diría una persona de verdad.'),
      39: { pistas: ['«Why don\'t we...» no espera un «because».', 'Es un plan: se acepta o se dice que no.'] },
    },
    final: { elige: 'Para cerrar: en el paradero te preguntan «Does this bus go to the centre?». ¿Qué respondes?', opciones: [
      no('Yes, it goes', 'Casi: pero la respuesta corta repite el verbo pequeño de la pregunta.'),
      no('The bus is red', 'Repite «bus», pero no dice si va o no.'),
      si('Yes, it does'),
    ], bien: 'Primera palabra, auxiliar y respuesta natural: ya contestas como en una charla de verdad.' },
    nota: 'Se trabajan respuestas cortas y frases fijas. En una charla real hay más formas de contestar.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-2.js
// Clase con tutor de icf-en-dialogos-2 (cortesía: pedir, ofrecer, dar permiso, «Do you mind?», gracias, quejas y disculpas).
// Errores típicos de un hispanohablante: «Do you mind?» respondido con «yes» para dar permiso, «I'm afraid» como miedo, «please» ante unas gracias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-2'] = {
    saludo: 'Hoy estás en una tienda de ropa y vas a hablar con **cortesía** en inglés: pedir, ofrecer, dar permiso y responder a unas gracias o a una queja. Tú apuestas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My shirt has a hole.» ¿Qué le pasa a la camisa?', [
        no('Tiene un color nuevo', 'Nada habla de colores. «Hole» es algo que no debería estar en la tela.'),
        si('Tiene un hueco'),
        no('Está completa', 'Si estuviera completa, no se quejaría. «Hole» es un problema.'),
      ], 'Las cosas y la gente de la tienda.'),
      2: q('«I didn\'t expect a gift.» ¿Qué quiere decir «expect»?', [
        no('Esperar en la fila', 'Esperar en fila es «wait». «Expect» es otra clase de espera: en la cabeza.'),
        si('Contar con que algo pase'),
        no('Explicar', 'Explicar es «explain». Este verbo se parece, pero habla de una sorpresa.'),
      ], 'Lo que hacen quien vende y quien compra.'),
      4: q('«These boots are expensive.» ¿Cómo son las botas?', [
        no('Baratas', 'Barato es «cheap». ¿Por qué alguien diría esto con cara de susto?'),
        si('Caras'),
        no('Grandes', 'El tamaño sería «big». «Expensive» habla del precio.'),
      ], 'Cómo está alguien o cómo es algo.'),
      6: q('Pisas sin querer a alguien en el bus. ¿Qué dices después?', [
        no('Excuse me', 'Esa se dice antes, para llamar la atención o pedir paso. Ya pisaste: ¿qué toca ahora?'),
        si('Sorry'),
        no('Thank you', 'No tienes nada que agradecer. Le hiciste daño a alguien.'),
      ], 'Cuatro palabras de cortesía.'),
      8: q('«Could you help me, please?» ¿Qué hace esta persona?', [
        no('Ofrece ayuda', 'Ofrecer sería «Would you like...?». Aquí ella necesita algo.'),
        si('Pide un favor'),
        no('Pide permiso', 'Pedir permiso es para algo que va a hacer ella. Aquí quiere que tú hagas algo.'),
      ], 'La cortesía tiene fórmulas fijas.'),
      11: {
        antes: [{ elige: '«Do you mind if I open the window?» Quieres dejarla. ¿Qué dices?', opciones: [
          no('Yes, I do', 'Mira la pregunta: «mind» es molestar. Si dices que sí, ¿qué estás diciendo?'),
          si('No, not at all'),
          no('Yes, please', 'Suena amable, pero con «mind» un «yes» dice que te molesta.'),
        ], bien: 'Esta es al revés de lo que parece.' }],
        despues: [{ vamos: 11, otra: 'Piensa en «¿te molesta si me siento?». Si quieres que se siente, respondes «no, para nada». En inglés pasa igual: la pregunta es por la molestia.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Recuerda: «mind» es molestar. Para **dar** permiso tienes que decir que **no** te molesta.' }] },
      13: q('«Can I get you a taxi?» ¿Quién va a hacer la acción?', [
        no('Tú: te piden que consigas el taxi', 'Fíjate en «I» y en «you»: ¿quién consigue y para quién?'),
        si('Quien habla: te ofrece conseguirlo'),
        no('El taxista', 'El taxista no habla aquí. Mira quién es «I».'),
      ], 'Quién hace la acción y qué busca la frase.'),
      15: q('«Can I sit here?» — «I\'m afraid it\'s taken.» ¿Puede sentarse?', [
        no('Sí, la persona solo tiene miedo', '«I\'m afraid» aquí no habla de miedo. Suaviza algo. Mira «it\'s taken».'),
        si('No: el puesto está ocupado'),
        no('Sí, pero con cuidado', 'Nada dice «con cuidado». «Taken» es que alguien ya lo tomó.'),
      ], 'Hay que leer la respuesta completa.'),
      17: q('Un cliente dice «Thank you so much!». ¿Qué respondes?', [
        no('Please', '«Please» sirve para pedir. Él te está dando las gracias.'),
        si('You\'re welcome'),
        no('That\'s all right', 'Esa es más para cuando alguien se disculpa. Aquí te agradecen.'),
      ], 'Escoge según lo que el otro siente.'),
      20: q('Tu amiga va a cantar en un escenario. ¿Qué le dices antes?', [
        no('Congratulations', 'Felicitar va después, cuando ya lo logró. Todavía no sube al escenario.'),
        si('Good luck'),
        no('My pleasure', 'Eso responde a unas gracias. Ella no te agradeció nada.'),
      ], 'Primero nombra la situación.'),
      22: q('Un párrafo empieza «Then a sad child came in». ¿Qué trabajo hace?', [
        no('Presenta el lugar', 'El lugar ya se presentó antes. Este trae algo que pasó.'),
        si('Cuenta un caso'),
        no('Cierra la historia', 'Un cierre trae la despedida. Este apenas empieza algo.'),
      ], 'Cada párrafo hace un trabajo.'),
      24: q('«He sang and whistled while he worked.» ¿Qué pasa con «estaba de buen ánimo»?', [
        no('Está escrito', 'Busca «good mood» en la oración: no está.'),
        si('Se deduce'),
        no('No aparece', 'Hay pistas fuertes: cantar y silbar. ¿Qué te dicen de su ánimo?'),
      ], 'Escrito, deducido o ausente.'),
      26: q('«The room is quiet.» ¿Qué palabra dice lo mismo?', [
        no('Quite', 'Se parece en la forma, pero «quite» es bastante. No te guíes por cómo se ve.'),
        si('Calm'),
        no('Loud', 'Esa es lo contrario: ruidoso.'),
      ], 'Por el sentido, no por el parecido.'),
      28: q('Frase falsa: «Ana pays in cash». El texto dice «Ana pays by card». ¿Qué detalle cambió?', [
        no('La persona', 'En las dos es Ana. Busca otra cosa.'),
        si('La forma de pagar'),
        no('El precio', 'No se habla de cuánto. Mira cómo paga.'),
      ], 'La frase falsa cambia un detalle.'),
      30: {
        antes: [{ elige: 'Te ofrecen «Some tea?». ¿Cuál es la respuesta correcta para aceptar?', opciones: [
          no('Yes, I like', 'Es la traducción de «sí, me gusta», pero aquí te ofrecen. ¿Qué fórmula acepta?'),
          si('Yes, please'),
          no('You\'re welcome', 'Esa responde a unas gracias. Aquí nadie te agradeció.'),
        ], bien: 'Estos son los tropiezos más comunes.' }],
        despues: [{ vamos: 30, otra: 'Cada situación tiene su llave, como las llaves de una casa: la de las gracias no abre la puerta de la disculpa, aunque se parezcan.' }],
      },
      32: q('«Shall I close the door?» ¿Quién la va a cerrar?', [
        no('Tú: te lo piden', 'Pedir sería «Could you...?». Aquí el «I» es quien habla.'),
        si('Quien pregunta: ofrece hacerlo'),
        no('Nadie: pregunta si se puede', 'Pedir permiso sería «Can I...?». «Shall I» suena a ofrecer.'),
      ], 'Misma puerta, distinto protagonista.'),
      34: q('«I\'m so sorry, I broke your glass.» ¿Qué respondes?', [
        no('You\'re welcome', 'Esa es para unas gracias. Aquí te piden perdón.'),
        si('Don\'t worry, it\'s OK'),
        no('Yes, you broke it', 'Repite «broke» y no calma a nadie. Ella necesita que la tranquilices.'),
      ], 'La trampa: una fórmula de otra situación.'),
      36: { pistas: ['Te piden un favor porque estás molestando.', 'Acepta y, como fuiste tú quien molestó, pide disculpas.'] },
    },
    final: { elige: 'Para cerrar: en la tienda un cliente pregunta «Do you mind if I try this jacket on?». ¿Qué respondes?', opciones: [
      no('Yes, I mind', 'Eso dice que te molesta: el cliente no se la podría medir.'),
      si('Of course not, go ahead'),
      no('Yes, please', 'Suena amable, pero con «mind» un «yes» niega el permiso.'),
    ], bien: 'Situación, quién actúa y su fórmula: ya hablas con cortesía.' },
    nota: 'Las fórmulas de cortesía cambian según el país y la confianza. Aquí van las más comunes y neutras.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-3.js
// Clase con tutor de icf-en-dialogos-3 (reaccionar a sentimientos, planes con going to y will, estar de acuerdo y «so do I»).
// Errores típicos de un hispanohablante: «I am agree», «I'm boring» por aburrido, «I will to go», «so I am» copiado del español.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-3'] = {
    saludo: 'Hoy tu curso organiza un viaje y vas a **reaccionar** en inglés: alegrarte, lamentar, proponer planes y decir si estás de acuerdo. Tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Para juntar plata, el curso hace una «fair». ¿Qué es?', [
        no('Algo justo', '«Fair» también es justo, pero aquí es un evento para juntar plata. ¿Dónde venden cosas los estudiantes?'),
        si('Una feria'),
        no('Una fiesta de cumpleaños', 'No celebran a nadie. Montan puestos y venden.'),
      ], 'Las cosas del paseo.'),
      2: q('En la reunión, Sara «suggested» ir al desierto. ¿Qué hizo?', [
        no('Sugirió que no fueran', '«Suggested» no niega nada. ¿Qué hace alguien que tira una idea en una reunión?'),
        si('Lo propuso'),
        no('Lo prohibió', 'Prohibir sería otra palabra. Ella está ofreciendo una idea.'),
      ], 'Los verbos para hacer planes.'),
      4: q('«I am disappointed with the trip.» ¿Cómo se siente?', [
        no('Emocionado', 'Emocionado es «excited». «Disappointed» llega cuando algo salió peor de lo esperado.'),
        si('Decepcionado'),
        no('Desapareció', 'Se parece a «disappear», pero habla de un sentimiento, no de irse.'),
      ], 'Más palabras de ánimo.'),
      6: q('«I have a test tomorrow and I didn\'t study.» ¿Cómo se siente?', [
        no('Happy', '¿Alguien está feliz con una prueba sin estudiar?'),
        si('Worried'),
        no('Tired', 'Cansado es por esfuerzo o sueño. Aquí lo que pesa es lo que viene mañana.'),
      ], 'Nombra lo que siente el otro.'),
      8: q('Tu amigo dice «My dog is ill». ¿Qué respondes?', [
        no('Congratulations!', 'Felicitar va con algo bueno. ¿Es buena esa noticia?'),
        si('I\'m sorry to hear that'),
        no('Sounds great!', 'Eso acepta un plan. Aquí nadie propone nada.'),
      ], 'La reacción va con el sentimiento.'),
      11: {
        antes: [{ elige: 'Un amigo dice «My bag is very heavy». ¿Qué le dices?', opciones: [
          no('What a pity', 'Lamentar sirve si ya no hay nada que hacer. Aquí puedes hacer algo por él.'),
          si('Let me help you'),
          no('Have a nice day', 'Eso se dice cuando alguien se va. Él tiene un problema ahora mismo.'),
        ], bien: 'Cada noticia tiene su reacción.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un buen amigo: si le cuentas algo triste, te acompaña; si ganaste algo, te abraza; si cargas mucho, te ayuda; si te vas, te dice «que te vaya bien».' }],
      },
      13: q('«Hugo was nervous before the play. Ana told him a joke. After that, he felt calm.» ¿Qué oración prueba el cambio?', [
        no('Ana told him a joke', 'Es lo que pasó, pero no dice cómo se sintió él.'),
        si('After that, he felt calm'),
        no('Hugo was nervous before the play', 'Eso es cómo estaba antes. Buscas el sentimiento nuevo.'),
      ], 'Antes, después y la prueba.'),
      15: q('«I\'m going to visit my aunt on Sunday.» ¿Qué es?', [
        no('Una promesa del momento', 'Una promesa nace ahí mismo, con «will». Esta suena a algo pensado antes.'),
        si('Un plan ya decidido'),
        no('Una sugerencia', 'Sugerir sería «what about...». Aquí no le pregunta a nadie.'),
      ], 'Planes y promesas.'),
      18: q('«On Monday we chose the songs. Tomorrow we will sing.» ¿Qué ya pasó?', [
        no('Cantar', 'Fíjate en «will»: eso todavía no llega.'),
        si('Escoger las canciones'),
        no('Las dos cosas', 'Una lleva pasado y la otra futuro. Mira los verbos.'),
      ], 'Cada hecho tiene su momento.'),
      20: q('Tu amigo dice «I love pizza». Tú también. ¿Qué dices?', [
        no('So I am', 'Se parece al «yo también» del español, pero en inglés el orden y el verbo cambian. ¿Qué verbo usó él?'),
        si('So do I'),
        no('Neither do I', 'Esa es para cuando la frase niega. Él dice que le encanta.'),
      ], 'De acuerdo o prefiero otra cosa.'),
      22: q('Proponen pizza. Alguien dice «I\'d prefer chicken». ¿Apoya?', [
        no('Sí, porque también habla de comida', 'Hablar del mismo tema no es apoyar. ¿Seguiría con la pizza?'),
        si('No: propone otra cosa'),
        no('Sí, porque es amable', 'Puede ser amable y aun así no estar de acuerdo. Mira lo que prefiere.'),
      ], 'Apoya o prefiere otra cosa.'),
      24: q('«"Let\'s paint it yellow," suggested Iris. "No way," replied Beto.» ¿De quién es la idea del amarillo?', [
        no('De Beto', 'Beto respondió. Mira quién «suggested».'),
        si('De Iris'),
        no('De los dos', 'Uno propone y el otro se niega. No es de ambos.'),
      ], 'El nombre va pegado al verbo de decir.'),
      26: q('«She was scared of the dog.» ¿Qué palabra dice lo mismo que «scared»?', [
        no('Proud', 'Orgulloso es otro sentimiento. ¿Qué sientes frente a un perro bravo?'),
        si('Afraid'),
        no('Happy', 'Eso es lo contrario de lo que se siente con un perro que asusta.'),
      ], 'El sentimiento con otras palabras.'),
      28: q('Frase falsa: «They travel by boat». El texto dice «They go by train». ¿Qué detalle cambió?', [
        no('El día', 'No se habla de días en esas dos frases. Mira cómo viajan.'),
        si('El transporte'),
        no('Quiénes viajan', 'En las dos son «they». El cambio está en otra parte.'),
      ], 'La falsa cambia un detalle.'),
      30: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I am agree with you', 'En español decimos «estoy de acuerdo», pero en inglés «agree» ya es el verbo: sobra algo.'),
          no('I\'m boring in this class', 'Así dirías que tú aburres a los demás. ¿Es eso lo que quieres decir?'),
          si('I agree with you'),
        ], bien: 'Los tropiezos más comunes al reaccionar.' }],
        despues: [{ vamos: 30, otra: 'Con «boring» y «bored» piensa en una película: la película es la que aburre (-ing) y tú eres quien se aburre (-ed).' }],
      },
      31: { antes: [{ solo: 'cero', di: 'Truco: después de «will» y de «I\'d rather» el verbo va **solo**, sin nada en medio.' }] },
      32: q('Alguien dice «I can swim». Tú también. ¿Qué dices?', [
        no('So do I', 'El «do» copia otro verbo. ¿Qué verbo pequeño usó él?'),
        si('So can I'),
        no('Me can too', 'No existe así. «Yo también» en inglés repite el verbo pequeño de la otra persona.'),
      ], 'El auxiliar justo.'),
      33: { pistas: ['Mira el verbo pequeño de la frase: «I\'m» esconde uno.', 'Empieza por «So», luego ese verbo y al final «I».'] },
      34: q('«I lost my job yesterday.» ¿Qué respuesta es natural?', [
        no('Congratulations!', 'Felicitar va con logros. ¿Perder el trabajo es un logro?'),
        no('Sounds great!', 'Eso acepta un plan. Aquí te cuentan una mala noticia.'),
        si('Oh no, I\'m so sorry'),
      ], 'La emoción de quien habla manda.'),
    },
    final: { elige: 'Para cerrar: «I\'m not going to the party. I\'m too tired.» Tú tampoco irás. ¿Qué dices?', opciones: [
      no('So am I', 'Esa sirve si la frase dice que sí. Mira el «not».'),
      no('Congratulations!', 'No hay ningún logro. Él te cuenta que está cansado.'),
      si('Neither am I'),
    ], bien: 'Emoción, plan y auxiliar: ya reaccionas como alguien que escucha.' },
    nota: 'Las reacciones son las más comunes. En una charla real hay muchas otras formas de alegrarse o lamentar.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-1.js
// Clase con tutor de icf-en-gramatica-1 (los tiempos: pasado, presente perfecto con since y for, was -ing, futuro y if).
// Errores típicos de un hispanohablante: «I have seen him yesterday», «has went», «if it will rain», «since ten years».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-1'] = {
    saludo: 'Hoy vas a leer el verbo como un reloj: si ya terminó, si estaba pasando, si llega hasta hoy o si todavía viene. Yo te pregunto primero y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«I will cook tonight.» ¿Cuándo cocina?', [
        no('Ayer', 'Para ayer el verbo llevaría -ed. ¿Qué palabra va antes de «cook»?'),
        no('Ahora mismo', 'Para «ahora mismo» haría falta «am» y -ing. Aquí hay otra palabra adelante.'),
        si('Más tarde, en el futuro'),
      ], 'El verbo cuenta cuándo pasa.'),
      2: q('«My grandfather has an old blanket.» ¿Qué tiene el abuelo?', [
        no('Una cobija blanca', '«Blanket» suena a blanco, pero es un falso amigo. ¿Con qué te tapas en la noche?'),
        si('Una cobija vieja'),
        no('Un banco viejo', 'Banco sería «bench» o «bank». «Blanket» es para dormir.'),
      ], 'La gente y las cosas de las historias.'),
      3: q('«We stayed together.» ¿Qué quiere decir «together»?', [
        no('Todo el día', 'No habla de cuánto tiempo. Habla de con quién.'),
        si('Juntos'),
        no('Al otro lado', 'Al otro lado sería separados. «Together» es lo contrario.'),
      ], 'Cómo es algo y cómo pasa.'),
      5: q('«Find» es encontrar. ¿Cómo crees que se dice «encontró»?', [
        no('Finded', 'Este verbo no sigue la regla de -ed. Cambia por dentro.'),
        si('Found'),
        no('Fond', 'Cerca, pero le falta una letra. Piensa en la oficina de objetos perdidos: «lost and…».'),
      ], 'Algunos verbos cambian en el pasado.'),
      6: q('«Please turn off the light.» ¿Qué te piden?', [
        no('Prender la luz', 'Prender es «turn on». «Off» es lo contrario.'),
        si('Apagar la luz'),
        no('Mover la lámpara', '«Turn» sí es girar, pero con «off» cambia el sentido. ¿Qué haces con el interruptor?'),
      ], 'Los demás verbos de las historias.'),
      8: q('«Yesterday I ___ to school.» El verbo es «walk». ¿Qué va?', [
        no('walk', 'Así es de hoy o de siempre. «Yesterday» pide que el verbo cambie.'),
        si('walked'),
        no('will walk', '«Will» mira hacia adelante, pero ayer ya pasó.'),
      ], 'El mismo verbo cambia con el día.'),
      10: q('«The ticket cost ten dollars.» ¿Es de hoy o ya pasó?', [
        no('De hoy, porque no lleva -ed', '«Cost» no cambia en pasado. Para hoy, con «ticket», ¿qué le faltaría al verbo?'),
        si('Ya pasó'),
        no('Es futuro', 'No hay «will». El futuro siempre lo anuncia una palabra.'),
      ], 'Mira solo el verbo.'),
      12: {
        antes: [{ elige: '«I ___ in Medellín since 2015.» Sigues viviendo allá. ¿Qué va?', opciones: [
          no('lived', 'Así la acción terminó. «Since» dice que llega hasta hoy.'),
          si('have lived'),
          no('live', 'En español decimos «vivo aquí desde 2015», pero en inglés «since» pide otra forma.'),
        ], bien: 'Mira cómo la palabra de tiempo escoge el verbo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un puente: «in 2015» es una isla en el pasado; «since 2015» es un puente que sale de ahí y llega hasta tus pies, hoy.' }],
      },
      14: q('«She ___ eaten.» ¿Qué va?', [
        no('have', 'Con «she», una sola persona, la forma cambia. ¿Qué pasa con «have» y la -s?'),
        si('has'),
        no('is', '«Is» va con -ing o con la pasiva. Con «eaten» va otro ayudante.'),
      ], 'Have, has y el participio.'),
      16: q('«Rosa has studied English for two months.» ¿Sigue estudiando?', [
        no('No, ya terminó', 'Si hubiera terminado, sería «studied» solo. Mira el «has».'),
        si('Sí, llega hasta hoy'),
        no('Todavía no empieza', 'Ya lleva dos meses. Algo ya pasó.'),
      ], '¿Terminó o sigue?'),
      18: {
        antes: [{ elige: '«I ___ dinner when the phone rang.» ¿Qué va?', opciones: [
          no('cooked', 'Así sonaría como si cocinaras después de la llamada. Buscas lo que estaba pasando.'),
          si('was cooking'),
          no('am cooking', 'Es una historia de antes: el teléfono «rang». ¿Va un ayudante de hoy?'),
        ], bien: 'Acción larga y acción corta.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una película: la acción larga es el fondo que corre (alguien cocinando) y la corta es el golpe que la interrumpe (suena el teléfono).' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Dos preguntas: ¿es la acción **larga** o la que interrumpe? ¿El sujeto es **uno** o son **varios**?' }] },
      20: q('Miras el cielo negro y crees que va a llover. ¿Qué dices?', [
        no('It is raining', 'Con -ing sería que ya está lloviendo o es algo fijado. Aquí solo lo crees.'),
        si('It will rain'),
        no('It rains', 'Eso es de siempre, como una costumbre. Tú hablas de lo que viene.'),
      ], 'Varias maneras de hablar del futuro.'),
      21: { pistas: ['Mira en qué mitad está el hueco: la del «if».', 'Esa mitad va en presente, como en español: «si recoges...».'] },
      22: q('«I won\'t be late.» ¿Qué dice?', [
        no('No quiero llegar tarde', '«Won\'t» no es «want». Es la negación del futuro.'),
        si('No llegaré tarde'),
        no('No llegué tarde', 'Para el pasado haría falta «wasn\'t». Esta mira hacia adelante.'),
      ], 'El futuro también se niega.'),
      24: q('«She was singing.» ¿Qué cuenta?', [
        no('Una acción terminada', 'Terminada sería «sang». Aquí hay «was» con -ing.'),
        si('Una acción que estaba en curso'),
        no('Algo que llega hasta hoy', 'Lo que llega hasta hoy lleva «has» o «have».'),
      ], 'El ayudante dice el tiempo.'),
      26: q('«Iván buys an apple. He washes it.» ¿Qué es «it»?', [
        no('Iván', 'Iván es «he», el que lava. «It» es lo lavado.'),
        si('La manzana'),
        no('El agua', 'No se habla de agua. ¿Qué cosa compró Iván?'),
      ], 'Pronombres que evitan repetir.'),
      28: q('«I don\'t live there any more.» ¿Qué dice?', [
        no('Vivo allí más tiempo', '«More» suena a más, pero con «not any» cambia todo. ¿Sigue viviendo allí?'),
        si('Ya no vivo allí'),
        no('Nunca he vivido allí', 'Nunca sería «never». Esta dice que antes sí.'),
      ], 'Decir lo mismo con otras palabras.'),
      30: q('«As a child she planted a tree. Yesterday she saw it again.» ¿Qué pasó primero?', [
        no('Verlo otra vez', '«Yesterday» está cerca de hoy. «As a child» queda mucho más atrás.'),
        si('Sembrarlo'),
        no('No se puede saber', 'Las palabras de tiempo lo dicen. ¿Cuál queda más lejos de hoy?'),
      ], 'Edades, años y palabras de tiempo.'),
      32: q('Frase falsa: «The shop opens at seven». ¿Qué oración del texto buscas?', [
        no('La que dice qué vende la tienda', 'Eso es otro tema. La frase falsa habla de una hora.'),
        si('La que dice a qué hora abre'),
        no('Cualquiera que diga «seven»', 'Si dijera «seven», le daría la razón. Buscas la que cuenta otra cosa.'),
      ], 'La oración que desmiente.'),
      34: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I have seen him yesterday', '«Yesterday» cierra el momento. ¿Va con algo que llega hasta hoy?'),
          no('She has went home', 'Después de «has» va la tercera forma. «Went» es la segunda.'),
          si('I saw him yesterday'),
        ], bien: 'Los tropiezos más comunes.' }],
        despues: [{ vamos: 34, otra: 'Piensa en una caja cerrada con fecha: «yesterday», «last year» o «in 2010» la cierran. Si la caja está cerrada, no la puedes conectar con hoy.' }],
      },
      36: q('Son las doce y tu hermano sigue durmiendo. ¿Qué palabra usas?', [
        no('Already', 'Esa dice que algo pasó antes de lo esperado. Él no ha hecho nada todavía.'),
        si('Still'),
        no('Yet', '«Yet» va sobre todo al final de preguntas y negaciones. Aquí la acción sigue.'),
      ], 'Formas casi iguales.'),
      38: q('«When he was twenty, he ___ a doctor.» ¿Qué forma de «become» va?', [
        no('has become', 'Llega hasta hoy, pero «when he was twenty» es un momento cerrado.'),
        si('became'),
        no('becoming', 'Le falta un ayudante y no está en pasado.'),
      ], 'La palabra de tiempo decide.'),
      40: { pistas: ['«For years» une el pasado con hoy.', '«Nobody» cuenta como uno solo, igual que «she».'] },
    },
    final: { elige: 'Para cerrar: «My cousin ___ in Cali for five years, and he still lives there.» ¿Qué va?', opciones: [
      no('lived', 'Así sonaría a que ya se fue. Pero «still lives» dice otra cosa.'),
      no('is living since', 'Copia el español «vive desde», pero en inglés el puente hasta hoy se arma con otro ayudante.'),
      si('has lived'),
    ], bien: 'Terminó, estaba pasando, llega hasta hoy o viene: ya lees el reloj del verbo.' },
    nota: 'Se trabajan los tiempos más comunes. Hay otros, como «had done» o «will have done», que no entran en esta lección.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-2.js
// Clase con tutor de icf-en-gramatica-2 (palabras pequeñas: lugar, tiempo, cantidad, conectores, pronombres y cómo se preguntan).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: traducir palabra por palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-2'] = {
    saludo: 'Hoy vas con las palabras pequeñas del inglés: in, on, for, much, so, them… Son cortas, pero cambian todo. Yo pregunto antes y tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('En una finca de café: «The coffee plants grow in the shade of banana trees.» ¿Qué será «shade»?', [
        no('Sol', 'Piensa en un árbol de banano con sus hojas grandes: ¿qué hay debajo de ellas cuando el día está brillante?'),
        si('Sombra'),
        no('Sede', 'Se parece un poco en las letras, pero en una finca no hay oficinas bajo los bananos. Mira dónde crecen las matas.'),
      ], 'Vamos con las cosas de la finca.'),
      1: q('Un letrero dice «Visitors: bring a hat and comfortable shoes». ¿A quién le habla?', [
        no('A los trabajadores de la finca', 'Ellos ya viven ahí. ¿Quién llega de afuera y necesita que le digan qué traer?'),
        si('A la gente que viene a conocer la finca'),
        no('A los vendedores de sombreros', '«Hat» aparece en el letrero, pero como algo que se trae. ¿Quién lo trae?'),
      ], 'Ahora las palabras de quienes visitan.'),
      3: q('«After the harvest, they dry the beans in the sun.» ¿Qué hacen con los granos?', [
        no('Los riegan', 'Al sol no se riega nada; el sol hace lo contrario con lo mojado. ¿Qué le pasa a la ropa al sol?'),
        si('Los secan'),
        no('Los venden', 'Vender es otro verbo, «sell». Aquí el sol tiene un trabajo. ¿Cuál?'),
      ], 'Los verbos que vas a encontrar en el texto.'),
      5: q('«This coffee is very bitter: add some sugar.» ¿Cómo es el café?', [
        no('Dulce', 'Si ya fuera dulce, ¿para qué echarle azúcar?'),
        si('Amargo'),
        no('Barato', 'El precio no se arregla con azúcar. ¿Qué arregla el azúcar en un café?'),
      ], 'Palabras de cómo, cuándo y cuánto.'),
      6: q('«Most people drink coffee in the morning.» ¿Qué dice «most people»?', [
        no('Toda la gente', '«All» sería toda. ¿Conoces a alguien que no tome café?'),
        no('Muy poca gente', 'Eso sería «few people». «Most» se parece a «más». ¿Más o menos de la mitad?'),
        si('La mayoría de la gente'),
      ], 'Unas pocas más y quedas listo.'),
      8: q('«The phone is ___ the bag.» Tienes que abrir el bolso para sacarlo. ¿Qué palabra va?', [
        no('on', 'Esa es para lo que va encima, como un libro sobre la mesa. ¿El celular está encima del bolso?'),
        si('in'),
        no('under', 'Esa es debajo. Si estuviera debajo, ¿tendrías que abrir el bolso?'),
      ], 'Las palabras pequeñas de lugar.'),
      9: { antes: [{ solo: 'cero', di: 'En español «en» sirve para todo: en la mesa, en el bolso. En inglés no: dentro es una palabra y encima es otra.' }] },
      10: {
        antes: [{ elige: 'Mi cumpleaños es el 5 de mayo. ¿Cómo dices «en mayo»?', opciones: [
          no('«on May»', '«On» va con un día concreto, como un lunes o una fecha. ¿Mayo es un día?'),
          no('«at May»', '«At» es para un punto pequeño, como una hora. Un mes es mucho más grande.'),
          si('«in May»'),
        ], bien: 'De lo más grande a lo más pequeño. Mira.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una dirección: el país es una caja grande (in), la calle es una superficie (on) y tu puerta es un punto (at). Con el tiempo pasa igual: mes, día, hora.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Atajo: mes o año con **in**, un día o una fecha con **on**, una hora con **at**.' }] },
      12: q('«I studied English ___ two years.» ¿Qué palabra va?', [
        no('during', 'En español diríamos «durante dos años», pero en inglés esa palabra va con un evento, como un partido. ¿Dos años es un evento?'),
        si('for'),
        no('from', 'Esa necesita su pareja: de un punto a otro. Aquí no hay un punto de llegada.'),
      ], 'Lo que viene después decide. Mira.'),
      13: { pistas: ['Después del hueco viene un número de días.', 'Recuerda cuál de las cuatro mide cuánto dura algo.'] },
      15: q('¿Cómo dices «mucha agua» en inglés?', [
        no('«many water»', 'Esa va con lo que se cuenta, como tres manzanas. ¿Dirías «tres aguas» para medir agua?'),
        si('«much water»'),
        no('«a few water»', 'Además de que es poca, esa también es para cosas que se cuentan una por una.'),
      ], 'Hay palabras que cuentan y otras que miden.'),
      16: { pistas: ['¿Puedes decir «dos leches»? ¿Y «dos huevos»?', 'Una casilla es para algo que no se cuenta y la otra para algo que sí.'] },
      17: q('¿Cuál de estas palabras en inglés NO se cuenta?', [
        no('«chair»', 'Puedes decir «two chairs», dos sillas. Prueba el truco del número con las otras.'),
        no('«egg»', '«Three eggs» suena bien: tiene plural. ¿Cuál no aguanta un número delante?'),
        si('«rice»'),
      ], 'La prueba del número. Mira.'),
      19: {
        antes: [{ elige: '«It was raining, ___ we stayed at home.» ¿Qué palabra une las dos ideas?', opciones: [
          no('because', 'Esa trae la causa. Mira el orden: la lluvia ya es la causa, y lo que sigue es lo que pasó después.'),
          si('so'),
          no('although', 'Esa anuncia una sorpresa. ¿Quedarse en casa con lluvia sorprende?'),
        ], bien: 'Cada palabra que une tiene su oficio.' }],
        despues: [{ vamos: 19, otra: 'Piensa en fichas de dominó: «so» es la ficha que cae después; «because» señala la que la empujó; «although» es la ficha que no se cayó aunque la empujaron.' }],
      },
      20: { pistas: ['Estar cansado y terminar la carrera: ¿se esperaba?', 'Busca la palabra que une dos ideas que chocan.'] },
      21: q('«We stayed inside ___ it was very cold.» ¿Qué va?', [
        no('so', 'Esa trae un resultado. ¿El frío es lo que pasó después de quedarse adentro?'),
        no('or', 'Esa sirve para escoger entre dos cosas. Aquí no se escoge nada.'),
        si('because'),
      ], 'Lee las dos ideas por separado. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Pregunta qué hace la segunda idea con la primera: si es lo que pasó después, es resultado; si explica, es causa; si choca, es sorpresa.' }] },
      23: q('«I have two cats. Please feed ___.» ¿Qué palabra va?', [
        no('it', 'Esa reemplaza a uno solo. ¿Cuántos gatos son?'),
        no('they', 'Esa son varios, sí, pero los que hacen la acción. Aquí los gatos reciben la comida.'),
        si('them'),
      ], 'Para no repetir, el inglés usa pronombres.'),
      25: q('Un texto de cuatro párrafos y la pregunta «What can you buy?». ¿Dónde buscas?', [
        no('Releo todo desde el principio', 'Funciona, pero gasta mucho tiempo. ¿Qué parte de cada párrafo te dice de qué habla?'),
        si('En el párrafo que empieza hablando del mercado'),
        no('En el último, que siempre tiene la respuesta', 'El último cierra, pero no lo trae todo. Une lo que pide la pregunta con el tema de cada párrafo.'),
      ], 'El comienzo de cada párrafo es un letrero.'),
      27: q('Tienes que cambiar «bitter» sin cambiar la idea. ¿Qué opción sirve?', [
        no('«sweet»', 'Cabe en la oración, pero dice lo contrario. ¿Contaría lo mismo?'),
        si('«not sweet»'),
        no('«cold»', 'Habla de temperatura, no de sabor. ¿Un café frío es amargo por eso?'),
      ], 'Prueba cada opción en el hueco. Mira.'),
      29: {
        antes: [{ elige: 'El texto dice «The market opens only on weekends». La frase es «The market opens every day». ¿Qué la desmiente?', opciones: [
          no('La palabra «market»', 'Esa está en las dos: muestra que hablan de lo mismo, no que se contradicen.'),
          si('La palabra «only»'),
          no('Nada, las dos dicen lo mismo', 'Fíjate: ¿los fines de semana son todos los días?'),
        ], bien: 'Busca el mismo tema y la palabra que voltea la idea.' }],
        despues: [{ vamos: 29, otra: 'Es como revisar un recibo: buscas el mismo producto y comparas el precio. Primero encuentras el tema; después, la palabrita que no cuadra.' }],
      },
      30: { pistas: ['La frase falsa habla de la noche. Busca la oración del texto que también habla de la noche.', 'Si hay gente caminando, ¿está vacío?'] },
      31: q('Un estudiante escribe «Although it rained, but we played». ¿Qué falla?', [
        no('Nada, está perfecto', 'En español a veces se dice «aunque llovió, pero jugamos», y suena mal. En inglés sobra algo.'),
        si('Sobra una de las dos palabras que contrastan'),
        no('Falta un «so»', 'No hay resultado que unir. El problema es que hay contraste repetido.'),
      ], 'Los tropiezos más comunes. Mira.'),
      32: { pistas: ['¿Los libros se cuentan?', 'Una hora es un punto en el reloj.'] },
      33: q('«This is the girl ___ won the race.» ¿Qué va?', [
        no('which', 'Esa se usa con cosas. ¿La niña es una cosa?'),
        no('where', 'Esa es para lugares. ¿La niña es un lugar?'),
        si('who'),
      ], 'Parejas que el examen pone juntas.'),
      34: { antes: [{ solo: 'cero', di: 'Mira la palabra de antes del hueco: si es una persona, un lugar o una cosa, eso decide qué palabra va.' }] },
      35: q('«There were ___ people at the concert, so we got good seats.» ¿Qué va?', [
        no('a lot of', 'La gramática está bien, pero lee el final: con mucha gente, ¿consigues buenos puestos?'),
        no('little', 'Esa es para lo que no se cuenta. ¿«People» se cuenta?'),
        si('few'),
      ], 'Gramática y sentido, las dos. Mira.'),
      37: { pistas: ['«Wasn\'t» ya niega.', 'En inglés no se niega dos veces: busca la palabra que no lleva «no».'] },
    },
    final: { elige: 'Para cerrar: «I lived in Pasto ___ three years, ___ I know the city well.» ¿Qué pareja completa?', opciones: [
      no('during / because', '«Three years» es una duración, no un evento. Y conocer la ciudad es lo que pasó después, no la causa.'),
      si('for / so'),
      no('for / although', 'La primera va bien. Pero vivir allá y conocerla bien, ¿es una sorpresa?'),
      no('in / so', 'Antes de una cantidad de años no va la de los meses. ¿Qué palabra mide cuánto dura algo?'),
    ], bien: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.' },
    nota: 'Las reglas de in, on, at y de contar o medir tienen excepciones; aquí van las que más salen.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-3.js
// Clase con tutor de icf-en-gramatica-3 (comparar: adjetivos, -er y more, as… as, the -est, voltear la comparación, quién lo dijo).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: «more big», «a house big», «that» por «than».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-3'] = {
    saludo: 'Hoy vas a comparar en inglés: más que, tan como, el más de todos. Son reglas cortas, y el examen vive de ellas. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My sister lives in a small town near the sea.» ¿Qué es «town»?', [
        no('Torre', 'Se parecen en las letras, pero «tower» es la torre. Aquí alguien vive ahí: ¿en una torre o en un lugar?'),
        si('Un pueblo'),
        no('Una ciudad grande, como la capital', 'Para eso está «city». Fíjate en «small» justo antes.'),
      ], 'Vamos con las cosas que se van a comparar.'),
      2: q('«The room is tiny: only a bed fits.» ¿Cómo es el cuarto?', [
        no('Muy grande', 'Si solo cabe una cama, ¿sobra espacio?'),
        si('Diminuto'),
        no('Muy ruidoso', 'El ruido sería «loud». Aquí se habla de lo que cabe: el tamaño.'),
      ], 'Los adjetivos que vas a comparar.'),
      4: q('«My sisters argue every day about the TV.» ¿Qué hacen?', [
        no('Están de acuerdo', 'Si estuvieran de acuerdo, no habría nada que contar. ¿Qué pasa cuando dos quieren ver canales distintos?'),
        si('Discuten'),
        no('Argumentan en un debate del colegio', 'Se parece a «argumentar», pero aquí es en casa y por la tele. ¿Suena a debate o a pelea?'),
      ], 'Los verbos de la historia de las dos hermanas.'),
      6: q('¿Cómo se dice «una casa grande» en inglés?', [
        no('«a house big»', 'Es el orden del español, pero en inglés el que describe va en otro lugar. ¿Antes o después de la cosa?'),
        si('«a big house»'),
        no('«a bigs house»', 'En inglés ese tipo de palabra nunca cambia, ni con varias casas.'),
      ], 'Antes de comparar, el adjetivo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Dos reglas: el adjetivo va **antes** de la cosa y **nunca** lleva s, aunque sean muchas.' }] },
      8: {
        antes: [{ elige: '¿Cómo dices «Bogotá es más fría que Cali»?', opciones: [
          no('«Bogotá is more cold than Cali»', 'Es traducir «más fría» palabra por palabra. «Cold» es corta: las cortas cambian su final.'),
          si('«Bogotá is colder than Cali»'),
          no('«Bogotá is more colder that Cali»', 'Aquí hay dos marcas a la vez y una palabra equivocada después. «That» no es «que» al comparar.'),
        ], bien: 'Cortas por un lado, largas por otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una maleta: si la palabra es corta, le cabe un -er pegado; si es larga, ya no le cabe y el «more» va en otra maleta adelante. Nunca las dos.' }],
      },
      9: { pistas: ['La palabra termina en -y.', 'Si termina en -y, cambia esa letra antes de agregar el final.'] },
      10: q('«Juan is not as tall as Pedro.» ¿Quién es más alto?', [
        no('Juan', '«Not» le quita algo a Juan. ¿Llega a la altura del otro?'),
        no('Son iguales', 'Serían iguales sin el «not». Esa palabrita cambia todo.'),
        si('El otro, Pedro'),
      ], 'Tan como, y no tan como. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Traduce despacio: «no es tan rápido como». Luego pregúntate quién gana.' }] },
      12: q('«My bag is not as heavy as yours.» ¿Qué dice lo mismo?', [
        no('«My bag is heavier than yours»', 'Esa voltea quién gana. ¿El mío alcanza el peso del tuyo?'),
        si('«Your bag is heavier than mine»'),
        no('«Our bags are the same»', 'Eso sería sin el «not». Aquí uno de los dos pesa más.'),
      ], 'Dos frases distintas, la misma idea.'),
      13: { pistas: ['Primero di en español quién tiene menos años.', 'Si Pablo tiene menos, ¿cómo es Rita a su lado?'] },
      14: q('¿Cómo dices «la mejor película del año»?', [
        no('«the most good film»', '«Good» es de las rebeldes: no sigue la regla. Cambia entera.'),
        no('«the goodest film»', 'Suena lógico, pero esa palabra no existe. «Good» tiene su propia forma.'),
        si('«the best film»'),
      ], 'El primero de todos. Mira.'),
      15: { pistas: ['«Of the year» compara con todas las películas.', 'Recuerda la forma especial de «good».'] },
      16: {
        antes: [{ elige: '«Lima is warmer than Tunja.» ¿Qué hace la frase?', opciones: [
          no('Escoge la más cálida de todas las ciudades', 'Nombra solo dos ciudades. ¿Hay alguna palabra como «of all» o «in the world»?'),
          si('Compara dos ciudades'),
          no('Dice que las dos son igual de cálidas', 'Para iguales se usa «as… as». Aquí una gana.'),
        ], bien: 'Comparar dos o escoger el primero: dos tareas. Mira.' }],
        despues: [{ vamos: 16, otra: 'Es como un partido y un campeonato: «than» es un partido entre dos equipos; «the -est» es la copa, el ganador de todo el torneo.' }],
      },
      17: { pistas: ['Busca «than», «of» o «in the».', '¿Cuántos entran en juego: dos o un grupo entero?'] },
      18: q('«The tower is taller than the church.» ¿Cómo lo dices empezando por la iglesia?', [
        no('«The church is taller than the tower»', 'Cambiaste quién va primero, pero no la palabra. ¿La iglesia es la más alta?'),
        si('«The church is shorter than the tower»'),
        no('«The church is as tall as the tower»', 'Eso dice que son iguales. Pero la torre le gana.'),
      ], 'Al voltear la frase, la palabra se voltea.'),
      20: { antes: [{ solo: 'cero', di: 'Con cantidades, **higher** es una cifra mayor y **lower**, menor. Compara B con A, línea por línea.' }] },
      21: q('«I live in Neiva and my cousin lives in Tunja. My city is hotter.» ¿De qué ciudad habla «my city»?', [
        no('De Tunja', 'Tunja es la del primo. ¿De quién es «my»?'),
        si('De Neiva'),
        no('De las dos', 'Para las dos se diría «both» o «each city». «My» es de uno solo.'),
      ], 'Cada dato es de uno, del otro o de los dos.'),
      22: { pistas: ['Vuelve a cada oración: ¿de qué ciudad habla?', '«Both» es las dos.'] },
      23: {
        antes: [{ elige: '«Luis never eats meat. Today he ate only rice.» ¿Comió pollo hoy?', opciones: [
          no('No se sabe: el texto no habla de pollo', 'La palabra no está, pero hay pistas. ¿El pollo es carne?'),
          si('No, se deduce de las pistas'),
          no('Sí, el arroz suele ir con pollo', 'Eso lo traes tú de la vida, no del texto. Además, «only rice».'),
        ], bien: 'Escrito, deducido o ausente. Mira.' }],
        despues: [{ vamos: 23, otra: 'Es como mirar por la ventana: si ves calles mojadas, no lo dice nadie, pero deduces que llovió. Si nadie habla de perros, de perros no sabes nada.' }],
      },
      25: q('«Sol says that I talk a lot.» ¿De quién es la idea de que hablo mucho?', [
        no('De quien escribe, porque dice «I»', '«I» es quien escribe, sí, pero mira el verbo de decir: ¿quién dice esa idea?'),
        si('De Sol'),
        no('No se sabe de quién', 'Busca el sujeto de «says». Ahí está.'),
      ], 'Busca el verbo de decir. Mira.'),
      27: q('El texto dice «The library is the quietest place in town». Te dicen que «The library is very loud». ¿Qué lo desmiente?', [
        no('La palabra «library»', 'Esa está en las dos: dice que hablan de lo mismo, no que se contradicen.'),
        no('La palabra «town»', 'Eso solo ubica el lugar. ¿Cuál palabra dice cómo suena?'),
        si('«the quietest»'),
      ], 'La prueba habla de lo mismo y no puede ser cierta a la vez.'),
      29: q('¿Cuál de estas está bien escrita?', [
        no('«This shop is more cheap than that one»', '«Cheap» es corta. ¿Qué le pasa a una palabra corta al comparar?'),
        no('«This shop is cheaper that the other»', 'El final está bien, pero después va otra palabra. «That» no compara.'),
        si('«This shop is cheaper than the other»'),
      ], 'Los tropiezos más comunes. Mira.'),
      30: { pistas: ['Cuenta las sílabas de cada adjetivo.', 'Corta con final pegado, larga con palabra adelante.'] },
      31: q('Un jugo cuesta 2 000 pesos y otro 4 000. ¿Cómo es el de 4 000?', [
        no('«half as expensive»', '«Half» es la mitad. ¿El de 4 000 cuesta la mitad del otro?'),
        si('«twice as expensive»'),
        no('«as expensive as» el otro', 'Eso sería si costaran igual. 4 000 y 2 000 no son lo mismo.'),
      ], 'Comparar con números. Mira.'),
      33: {
        antes: [{ elige: '«Tunja is ___ than Cali.» Opciones: cold, more cold, the coldest, colder. ¿Cuál?', opciones: [
          no('cold', 'Sola no compara nada, y el «than» pide comparar.'),
          no('the coldest', 'Esa escoge el primero de un grupo. ¿Cuántas ciudades hay aquí?'),
          si('colder'),
          no('more cold', '«Cold» es corta: esa forma mezcla la regla de las largas.'),
        ], bien: 'Mira cómo se descarta cada una.' }],
        despues: [{ vamos: 33, otra: 'Es como un candado de dos números: «than» te da el primero (comparar dos) y el largo del adjetivo te da el segundo (final pegado o «more»). Con los dos, abre.' }],
      },
      35: { pistas: ['Si Leo y Sam miden lo mismo, lo que vale para uno vale para el otro.', '¿Quién es más alto que Leo?'] },
    },
    final: { elige: 'Para cerrar: «Medellín is not as big as Bogotá, but it is the most beautiful city of all.» ¿Qué dice quien escribe?', opciones: [
      no('Que Medellín es más grande que Bogotá', 'Mira el «not» antes de «as big as». ¿Quién gana en tamaño?'),
      si('Que Bogotá es más grande, pero Medellín es la más bonita'),
      no('Que Medellín y Bogotá son iguales de grandes', 'Serían iguales sin el «not». Esa palabrita cambia la comparación.'),
      no('Que Bogotá es la más bonita de todas', 'La frase con «the most… of all» habla de otra ciudad. Busca su sujeto.'),
    ], bien: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.' },
    nota: 'La regla de corta y larga tiene casos dudosos (como «clever»); aquí van los adjetivos que más salen.',
  };
})();
;
//#archivo js/tutor-icf-en-inferencia-1.js
// Clase con tutor de icf-en-inferencia-1 (inferir: unir datos, leer gestos, must, might, can't y no pasarse de las pistas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-1'] = {
    saludo: 'Hoy vas a leer entre líneas en inglés, como un detective: descubrir lo que el texto no dice, pero sin inventar nada. Yo pregunto y tú buscas pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ana takes a towel and her swimsuit and leaves the house.» Nadie dice adónde va. ¿Qué puedes concluir?', [
        no('Nada: si no lo dice, no se sabe', 'A veces el texto no lo escribe, pero deja pistas. ¿Para qué se lleva una toalla y un vestido de baño?'),
        si('Que probablemente va a nadar'),
        no('Que va a la playa de Santa Marta', 'Ir a nadar sí tiene pistas, pero ¿cuál palabra dice Santa Marta? Eso ya es inventar.'),
      ], 'Eso tiene nombre. Mira.'),
      2: q('«His umbrella is wet and he is taking off his coat.» ¿Qué se deduce?', [
        no('Que tiene frío', 'Si tuviera frío, ¿se quitaría el abrigo? Mira el otro dato.'),
        si('Que afuera llueve'),
        no('Que perdió el bus', 'Nada habla de buses. ¿Qué dato puedes señalar para eso?'),
      ], 'Dos datos señalados, una idea.'),
      3: { antes: [{ solo: 'cero', di: 'Pon el dedo en cada dato del texto. Lo que infieres tiene que salir de esos datos, no de lo que te imaginas.' }] },
      4: {
        antes: [{ elige: '«Laura read the letter three times.» ¿Qué muestra ese gesto?', opciones: [
          no('Que no sabe leer bien', 'Puede ser, pero ¿por qué lees tú algo tres veces? Casi nunca es porque no sepas leer.'),
          si('Que la carta le importa mucho'),
          no('Que la carta es muy larga', 'Una carta larga se lee despacio, no tres veces. Piensa en un mensaje que esperabas con ansias.'),
        ], bien: 'Lo que alguien hace dice lo que siente.' }],
        despues: [{ vamos: 4, otra: 'Es como ver una telenovela sin sonido: nadie dice «estoy triste», pero la cara y las manos te lo cuentan. En el texto, el gesto es la cara.' }],
      },
      5: { pistas: ['¿Cuándo miras tú el reloj una y otra vez?', 'Piensa en alguien que espera algo que no llega.'] },
      6: q('«The lights are off and the car isn\'t there.» ¿Qué frase es la más justa?', [
        no('«They can\'t be out»', '«Can\'t» dice imposible. Sin luz y sin carro, ¿es imposible que hayan salido?'),
        si('«They must be out»'),
        no('«They must be at the cinema»', 'Que salieron tiene pistas fuertes. ¿Pero qué dato dice cine? Ahí basta un «quizá».'),
      ], 'Cada palabra tiene su fuerza. Mira.'),
      7: { pistas: ['La pista es muy fuerte: un almuerzo enorme.', '¿Casi seguro, quizá o imposible?'] },
      8: {
        antes: [{ elige: '«Every Sunday, Pablo bakes a cake.» ¿Qué inferencia es la más segura?', opciones: [
          no('Pablo siempre cocina para su mamá', 'La mamá no aparece y «siempre» va más allá de los domingos. ¿Qué dato la apoya?'),
          si('El domingo hay algo dulce en su casa'),
          no('Pablo nunca come pan', 'Nada habla de pan, y «nunca» es un absoluto. Desconfía de esas palabras.'),
        ], bien: 'Mira cuál no se pasa de las pistas.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un médico: con fiebre y tos dice «puede ser gripa», no «tienes la peor enfermedad». Infiere lo que las pistas aguantan, ni un paso más.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Cuando dos opciones parecen buenas, quédate con la que dice **menos** y tiene pista. Las que usan «always» o «never» casi siempre exageran.' }] },
      10: q('Marta llega a casa: la tele está prendida, hay dos tazas en la mesa y el perro está tranquilo. ¿Qué se infiere?', [
        no('Que no había nadie en casa', 'Choca con las pistas: ¿quién prendió la tele y usó las tazas?'),
        no('Que entró un ladrón', 'Asusta, pero ¿cómo estaría el perro con un desconocido adentro?'),
        si('Que alguien conocido estaba en casa'),
      ], 'Mira cómo la buena une todas las pistas.'),
      12: { pistas: ['La guardó justo antes de que él entrara. ¿Por qué el apuro?', 'Piensa en algo que escondes cuando alguien llega.'] },
    },
    final: { elige: 'Para cerrar: «Juan\'s shoes are full of mud and he is very tired.» ¿Qué frase es la más justa?', opciones: [
      no('«He must hate walking»', 'Estar cansado no dice si algo le gusta o no. ¿Qué dato apoya el odio?'),
      no('«He can\'t have been outside»', 'Barro en los zapatos dice todo lo contrario. Mira la fuerza de «can\'t».'),
      si('«He must have walked a long way outside»'),
      no('«He always walks in the rain»', '«Always» exagera: una vez con barro no es siempre.'),
    ], bien: 'Pistas señaladas, la fuerza justa y nada de absolutos: así se lee entre líneas.' },
    nota: '«Must» y «might» tienen otros usos (obligación, permiso); aquí solo se usan para lo que uno deduce.',
  };
})();
;
//#archivo js/tutor-icf-en-inferencia-2.js
// Clase con tutor de icf-en-inferencia-2 (hecho u opinión, opinión con razón, aceptar y cambiar de idea, de quién es la opinión).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-2'] = {
    saludo: 'Hoy vas a separar lo que se comprueba de lo que alguien piensa, y a descubrir de quién es cada opinión en un texto en inglés.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Bogotá is 2 600 metres above sea level» y «Bogotá is the best city». ¿Qué diferencia hay?', [
        no('La segunda es mentira', 'No es mentira: para mucha gente es cierto. ¿Se puede medir «la mejor»?'),
        si('La primera se mide; la segunda depende de quien la dice'),
        no('Las dos son opiniones', 'La altura se mide con un aparato y da lo mismo quién mida. ¿Pasa eso con «la mejor»?'),
      ], 'A eso se le llama opinar. Mira.'),
      2: q('«The town should plant more trees.» ¿Es hecho u opinión?', [
        no('Hecho: los árboles existen', 'Que existan árboles es un hecho, pero la frase dice lo que alguien cree que es mejor. ¿Todos estarían de acuerdo?'),
        si('Opinión'),
        no('Hecho, porque se puede hacer', 'Que algo se pueda hacer no lo vuelve comprobable. Fíjate en «should».'),
      ], 'Hay palabras que delatan una opinión.'),
      4: {
        antes: [{ elige: 'Opinión: «Students should have a longer break.» ¿Cuál sería una razón que la sostiene?', opciones: [
          no('«The school has a big yard»', 'Une con «because» y escúchalo: ¿un patio grande explica por qué el descanso debe ser más largo?'),
          si('«They come back more focused after resting»'),
          no('«Breaks are at ten o\'clock»', 'Eso es un dato, pero no responde el porqué. ¿Qué cambia si el descanso es a las diez?'),
        ], bien: 'Mira cómo se prueba una razón.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir permiso en casa: «quiero salir» es la opinión; «porque ya terminé la tarea» es la razón que convence. Sin el porqué, no hay trato.' }],
      },
      5: { pistas: ['Une cada opción con «because» y escucha si suena.', 'Busca la que explique un daño de las bolsas.'] },
      6: q('«You are right that the bus is cheap, but I don\'t agree that it is fast.» ¿Qué piensa quien habla?', [
        no('Que está de acuerdo en todo', 'Acepta una parte, sí. Pero hay un «but». ¿Qué rechaza después?'),
        no('Que el bus es caro y lento', 'Mira bien la primera parte: «you are right that the bus is cheap».'),
        si('Que es barato, pero no rápido'),
      ], 'Aceptar algo no es aceptarlo todo.'),
      7: { antes: [{ solo: 'cero', di: '«I see your point» es «entiendo lo que dices», no «estoy de acuerdo». Y «still» es «todavía»: sigue pensando igual.' }] },
      8: {
        antes: [{ elige: '«Some parents say homework is useless. However, I believe it helps.» ¿Qué opina el autor?', opciones: [
          no('Que las tareas no sirven', 'Esa idea viene con «some parents say»: la dicen otros. ¿Qué dice él después de «however»?'),
          si('Que las tareas ayudan'),
          no('No se sabe, solo cuenta lo que otros dicen', 'Sí se sabe: hay un «I believe». Ahí habla él.'),
        ], bien: 'En un texto puede haber varias voces. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una noticia de fútbol: «los hinchas dicen que el técnico debe irse» no es lo que piensa el periodista. Su voz llega con «en mi opinión».' }],
      },
      9: { pistas: ['Separa la voz de «many people» de la de quien escribe.', 'Busca «in my view»: ahí empieza lo suyo.'] },
      10: q('Un texto dice: «Some people think old buses are dangerous. I think they are not pretty, but they are safe.» ¿Qué opina el autor?', [
        no('Que los buses viejos son peligrosos', 'Eso viene con «some people think». ¿Es su voz o la de otros?'),
        no('Que los buses viejos son bonitos', 'Lee despacio: él acepta que no son bonitos. Eso dice lo contrario.'),
        si('Que no son bonitos, pero son seguros'),
        no('Que todos los buses son seguros', '«Todos» exagera: él habla de los buses viejos, no de todos.'),
      ], 'Mira cómo se separan las voces en el examen.'),
      11: { pistas: ['Lo de los amigos va antes de «I don\'t agree».', 'Él acepta que es pequeño. ¿Qué dice a favor del parque?'] },
    },
    final: { elige: 'Para cerrar: «Many students claim that the library is boring. I disagree: it is quiet, and that helps me study.» ¿Qué opina el autor?', opciones: [
      no('Que la biblioteca es aburrida', 'Esa voz llega con «many students claim». Mira qué dice él después.'),
      si('Que la biblioteca le sirve, porque es tranquila'),
      no('Que la biblioteca es tranquila: es un hecho y ya', 'Que sea tranquila es su razón, pero ¿para qué la usa? Te falta la opinión que sostiene.'),
      no('Que todos deben estudiar allí', 'Habla de él, «helps me». No dice nada de todos.'),
    ], bien: 'Hecho u opinión, de quién es y con qué razón: ya separas las voces.' },
    nota: 'Hecho y opinión no siempre se separan tan limpio: «la ciudad es ruidosa» se puede medir, pero «demasiado» depende de quien escucha.',
  };
})();
;
//#archivo js/tutor-icf-en-largo-1.js
// Clase con tutor de icf-en-largo-1 (textos largos: párrafos con su tarea, mapa del texto, otras palabras y el mejor título).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-1'] = {
    saludo: 'Hoy le pierdes el miedo a los textos largos en inglés. No vas a traducir palabra por palabra: vas a saber dónde buscar. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ves un texto en inglés de cuatro párrafos y no conoces varias palabras. ¿Qué conviene hacer primero?', [
        no('Traducir palabra por palabra desde el inicio', 'Así gastas el tiempo en palabras que tal vez ni preguntan. ¿Necesitas saber cada palabra para saber de qué habla un párrafo?'),
        si('Ver qué hace cada párrafo'),
        no('Saltar al último párrafo y responder con él', 'El final cierra, pero no lo cuenta todo. ¿Y si la pregunta es sobre cómo pasó algo?'),
      ], 'Piensa en un tren. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Casi siempre el primer párrafo presenta, los del medio cuentan cómo pasó y el último **cierra**: mira hacia hoy o vuelve al comienzo.' }] },
      2: q('Te dan un texto titulado con una doctora que viaja en canoa. Antes de leerlo completo, ¿qué miras?', [
        no('Las palabras que no conoces', 'Las palabras raras asustan, pero no te dicen dónde está cada cosa. ¿Qué parte de cada párrafo te lo dice rápido?'),
        si('El título y las primeras oraciones de cada párrafo'),
        no('Las preguntas, y busco las mismas palabras', 'Las preguntas ayudan, pero muchas veces usan otras palabras que el texto. Primero necesitas un mapa.'),
      ], 'Con eso armas un mapa.'),
      3: { pistas: ['Cada párrafo tiene una tarea: viaje, herramientas, lo que hizo después.', 'Para hablar con gente lejana se usa un aparato. ¿En qué párrafo está?'] },
      4: {
        antes: [{ elige: 'El texto dice «She used to live in Cali». ¿Qué significa?', opciones: [
          no('Que está acostumbrada a vivir en Cali', 'Es el falso amigo más común: «used to» más un verbo habla de un tiempo. ¿Vive allá ahora?'),
          si('Que antes vivía en Cali y ya no'),
          no('Que usa Cali para vivir', '«Used» aquí no es «usar». Va pegado a «to live»: mira de qué tiempo habla.'),
        ], bien: 'La pregunta puede decir lo mismo con otras palabras. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir «gaseosa» en una tienda y que el letrero diga «refresco»: es lo mismo con otro nombre. Busca la idea, no el letrero.' }],
      },
      5: { pistas: ['Piensa en alguien que se rinde con algo: lo deja.', 'Busca la opción que diga que ya no lo hace.'] },
      6: q('Un texto cuenta cómo un barrio limpió su río. Una opción dice algo cierto del texto, pero solo de un párrafo. ¿Es la idea principal?', [
        no('Sí: si es cierta, sirve', 'Cierta y principal no son lo mismo. ¿Cubre lo que dicen los otros párrafos?'),
        si('No: es un detalle'),
        no('Sí, si usa palabras del texto', 'Copiar palabras no la hace principal. Mira cuánto del texto abarca.'),
      ], 'Mira cómo se separan las tres opciones.'),
      8: {
        antes: [{ elige: 'Te preguntan «Why did the factory close?», pero «close» no aparece en el texto. ¿Qué haces?', opciones: [
          no('Concluyo que el texto no lo dice', 'Que falte la palabra no quiere decir que falte la idea. ¿Hay otra forma de decir «cerrar» en inglés?'),
          si('Busco otra forma de decir cerrar en el texto'),
          no('Respondo con lo que me imagino', 'En el examen se responde con el texto, no con lo que suena lógico. La respuesta sí está, disfrazada.'),
        ], bien: 'Sigamos la pista por los párrafos.' }],
        despues: [{ vamos: 8, otra: 'Es como buscar a un amigo en una foto grupal: no buscas su nombre escrito, buscas su cara. En el texto buscas la idea, no la palabra.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«How long» pregunta **cuánto tiempo**. En el texto busca un «for» seguido de una cantidad de tiempo.' }] },
      10: q('Un texto cuenta que en un pueblo de La Guajira unas mujeres tejen mochilas con una técnica antigua. ¿Cuál sería el mejor título?', [
        no('El arte en el mundo', 'Ese título serviría para mil textos. ¿El texto habla de todo el mundo?'),
        no('Los colores del hilo', 'Eso es una parte pequeña. ¿Dice quién teje y dónde?'),
        si('Las tejedoras de un pueblo guajiro'),
      ], 'Mira cómo se descarta cada opción en el examen.'),
      12: { pistas: ['«Although» es aunque: une dos cosas que chocan.', 'Compara cuántos empezaron con cuántos terminaron.'] },
    },
    final: { elige: 'Para cerrar: un texto de tres párrafos sobre un niño que «no longer» le teme al agua desde que aprendió a nadar. ¿Mejor título?', opciones: [
      no('El agua es peligrosa', 'Va en contra del texto: él dejó de temerle. Y además es más amplio que la historia.'),
      no('Su primera clase un lunes', 'Es un detalle de un párrafo. ¿Dice qué cambió en él?'),
      si('El niño que perdió el miedo al agua'),
      no('Por qué todos deben nadar', 'El texto cuenta una historia, no da consejos a todos. Promete algo que no está.'),
    ], bien: 'Mapa de párrafos, la idea con otras palabras y un título justo: ya lees textos largos.' },
    nota: 'El mapa de párrafos es una costumbre, no una ley: a veces la idea de un párrafo no va en su primera oración.',
  };
})();
;
//#archivo js/tutor-icf-en-largo-2.js
// Clase con tutor de icf-en-largo-2 (quién escribe y para qué, hecho u opinión, «however», el tono y el propósito).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-2'] = {
    saludo: 'Hoy vas a leer detrás de las palabras: quién escribe, para qué y en qué tono, aunque nunca lo diga. Yo pregunto y tú escuchas al autor.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una carta empieza con «Dear Sir» y la firma una vecina. ¿Qué te dice ese saludo?', [
        no('Que la vecina conoce mucho al lector', 'Entre amigos se escribe «Hi». ¿Le escribirías «Estimado señor» a tu mejor amigo?'),
        si('Que le escribe a alguien con un cargo, con respeto'),
        no('Que la carta es de un hombre', '«Sir» es a quién se le escribe, no quién escribe. ¿Dónde está el nombre de quien escribe?'),
      ], 'Detrás de cada texto hay dos personas. Mira.'),
      2: q('Un texto dice «You should drink more water». ¿Qué quiere quien escribe?', [
        no('Contar una historia', 'Una historia cuenta lo que pasó, como «when I was six». ¿Aquí pasa algo o te dicen qué hacer?'),
        si('Aconsejarte'),
        no('Quejarse', 'Quejarse es decir que algo está mal y no puede seguir. ¿Hay un problema que reclama?'),
      ], 'Cada propósito tiene sus señales.'),
      3: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo de quien escribe: si enseña pasos, **explica**; si dice que algo está mal, **se queja**; si da gracias, **agradece**.' }] },
      4: {
        antes: [{ elige: '«The film lasts two hours. It is too long.» ¿Cuál de las dos es una opinión?', opciones: [
          no('«The film lasts two hours»', 'Esa se puede medir con un reloj. ¿Alguien podría discutirla?'),
          si('«It is too long»'),
          no('Las dos son hechos', 'A unos dos horas les parecen poco y a otros mucho. ¿Eso se mide o se discute?'),
        ], bien: 'Mira cómo separar hechos y opiniones.' }],
        despues: [{ vamos: 4, otra: 'Piensa en un partido: «ganaron 2 a 1» lo dice el marcador; «jugaron horrible» lo dice cada hincha a su modo. El marcador es hecho; el hincha, opinión.' }],
      },
      5: { pistas: ['Busca una frase con la que alguien podría decir «no estoy de acuerdo».', 'Las fechas y los lugares se comprueban; los «should» y los adjetivos fuertes, no.'] },
      6: q('«I understand that phones are useful. However, I am asking for one hour without them.» ¿Qué piensa quien escribe?', [
        no('Que los teléfonos son malos', 'Empieza aceptando algo bueno de ellos. ¿Dice que los quiten del todo?'),
        no('Que los teléfonos son útiles y ya', 'Eso lo reconoce, pero hay un «however» después. ¿Qué viene tras esa palabra?'),
        si('Que son útiles, pero pide una hora sin ellos'),
      ], 'Mira el papel de «however».'),
      7: { pistas: ['«However» es «sin embargo»: lo que viene después pesa más.', 'Le gustan los perros, pero ¿en qué lugar no?'] },
      8: {
        antes: [{ elige: 'Una carta dice «This is the third time I write. I expect an answer this week.» ¿Cómo suena quien escribe?', opciones: [
          no('Emocionado', 'La emoción alegre se nota en cosas como «can\'t wait!». ¿Escribir tres veces da alegría?'),
          si('Molesto y firme'),
          no('Preocupado por alguien', 'La preocupación suena a «I hope… all right». Aquí no teme por nadie: reclama.'),
        ], bien: 'El tono no se dice: se nota.' }],
        despues: [{ vamos: 8, otra: 'Es como un audio de WhatsApp: aunque no diga «estoy bravo», lo notas en cómo habla. En lo escrito, el tono está en las palabras que escoge.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«I\'m afraid I can\'t» no habla de miedo: es una forma suave de decir «lo siento, no puedo».' }] },
      10: q('Un texto habla del calor en un colegio y al final pide a cada estudiante traer una planta. ¿Para qué se escribió?', [
        no('Para describir el edificio del colegio', 'Nombrar el colegio no es describirlo. ¿Habla de salones o de pisos?'),
        no('Para culpar a los estudiantes del calor', 'Menciona un problema, pero ¿acusa a alguien? Mira qué les pide.'),
        si('Para invitar a traer una planta'),
      ], 'Mira cómo el final destapa el propósito.'),
      12: { pistas: ['Las gracias son amables. Pero ¿qué dice de la casa?', '«Still won\'t» es «aún no lo haré».'] },
    },
    final: { elige: 'Para cerrar: «Thank you for the new park. However, it has no lights, and I am worried about the children at night. Please add some.» ¿Qué es?', opciones: [
      no('Una carta enojada contra el parque', 'Empieza dando gracias. ¿Alguien bravo agradece primero?'),
      si('Una carta amable que agradece y pide luces'),
      no('Un texto que explica cómo se hizo el parque', 'No hay pasos ni datos de construcción. Mira qué pide al final.'),
      no('Una opinión de que los parques son peligrosos', 'No habla de todos los parques ni dice que sean peligrosos. Le preocupa algo de este, de noche.'),
    ], bien: 'Quién escribe, con qué tono y para qué: ya escuchas al autor.' },
    nota: 'Las etiquetas de tono (polite, angry, worried) son una ayuda: un mismo texto puede tener más de un tono.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-1.js
// Clase con tutor de icf-en-modales-1 (have to, don't have to, mustn't y should en un club deportivo).
// Los errores son los típicos de un hispanohablante: confundir «don't have to» con prohibir, «should to», «Does she has to».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-1'] = {
    saludo: 'Hoy vas a leer las reglas de un club deportivo y a medir **cuánto obliga** cada frase: si manda, si prohíbe, si deja escoger o si aconseja. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('En un club te piden tu «member card». ¿Qué crees que es?', [
        no('Una tarjeta de crédito', 'Nadie te cobra en la puerta. «Member» dice quién pertenece al club. ¿Qué te identifica como parte de él?'),
        si('El carné de socio'),
        no('Una tarjeta de recuerdo', 'Te la piden para dejarte entrar, no para guardarla. ¿Qué muestra que eres del club?'),
      ], 'Estas son las palabras del club.'),
      1: q('En la piscina un letrero dice «Wet floor». ¿Qué te avisa?', [
        no('Que la piscina está llena', 'No habla del agua de la piscina. «Floor» es donde pones los pies.'),
        no('Que hay flores mojadas', '«Floor» suena parecido a flor, pero es un falso amigo. ¿Qué pisas al caminar?'),
        si('Que el piso está mojado'),
      ], 'Las cosas del club y sus lugares.'),
      3: q('«Stay» suena un poco a «estar». ¿Qué crees que quiere decir en «Stay near the pool»?', [
        no('Estar en la piscina nadando', 'Fíjate en «near»: habla de distancia, no de meterse. ¿Qué haces si no te mueves de un sitio?'),
        si('Quedarse'),
        no('Parar de nadar', 'Parar es otra palabra. «Stay» es no irse del lugar.'),
      ], 'Los verbos del club.'),
      4: q('«Everybody can use the café.» ¿Quiénes pueden usar la cafetería?', [
        no('Solo los socios', 'Busca la palabra que dice quiénes. ¿Dice «members» o dice otra cosa?'),
        si('Todos'),
        no('Nadie', 'Para prohibir haría falta un «not». ¿Ves alguno?'),
      ], 'Dos palabras más que hacen falta.'),
      6: q('«Rule» y «advice» se parecen. ¿Qué diferencia crees que tienen?', [
        no('Son lo mismo', 'Piensa en «no fumar en el bus» y «duerme más». ¿Pesan igual si no las cumples?'),
        si('Una se cumple a la fuerza y la otra se puede seguir o no'),
        no('«Advice» es más fuerte', 'Un aviso suena serio en español, pero «advice» no es aviso: es un falso amigo. ¿Qué te da un amigo cuando te preocupa algo?'),
      ], 'Cada expresión de hoy tiene su fuerza.'),
      8: q('¿Cómo dirías «ella tiene que cocinar»?', [
        no('She have to cook', 'Con una sola persona el verbo suele llevar -s. ¿Pasa lo mismo aquí?'),
        si('She has to cook'),
        no('She has to cooks', 'La -s va una sola vez, en la primera palabra. Lo que sigue va sin cambios.'),
      ], 'Mira cómo cambia con he, she e it.'),
      10: {
        antes: [{ elige: '«You don\'t have to cook today.» ¿Qué te están diciendo?', opciones: [
          no('Que está prohibido cocinar', 'Si quisieran prohibir, usarían otra palabra. Aquí solo niegan la obligación. ¿Puedes cocinar si quieres?'),
          si('Que no hace falta, pero puedes'),
          no('Que tienes que cocinar mañana', 'No dice nada de mañana. Fíjate en el «don\'t»: le quita algo a «have to».'),
        ], bien: 'Esta es la trampa más famosa de la lección.' }],
        despues: [{ vamos: 10, otra: 'Piensa en el uniforme del colegio un viernes de jean: no hace falta llevarlo, pero nadie te castiga si vas con él. Eso es muy distinto a que te lo prohíban.' }],
      },
      12: q('Un amigo te dice «You should sleep early». ¿Qué es eso?', [
        no('Una orden que tienes que cumplir', 'Nadie te castiga si no lo haces. ¿Es la regla de alguien o la opinión de un amigo?'),
        si('Un consejo: deberías'),
        no('Algo que ya hiciste', 'No habla del pasado. Te sugiere algo para esta noche.'),
      ], 'Así se aconseja en inglés.'),
      15: {
        antes: [{ elige: 'Ordena de lo prohibido a lo obligatorio. ¿Cuál va justo después de «mustn\'t»?', opciones: [
          no('Have to', 'Esa es la más fuerte hacia el otro lado: obliga. Busca la que está en medio y no obliga a nada.'),
          si('Don\'t have to'),
          no('Should', 'Should ya empuja un poco hacia hacerlo. Busca la que te deja totalmente libre.'),
        ], bien: 'Mira la escala completa.' }],
        despues: [{ vamos: 15, otra: 'Imagina un semáforo con cuatro luces: rojo, no pases; blanco, haz lo que quieras; amarillo, mejor hazlo; verde fuerte, tienes que pasar ya.' }],
      },
      16: q('«Nurses have to wash their hands.» ¿Qué parte de la oración dice cuánto obliga?', [
        no('«Nurses», quienes lo hacen', 'Si cambias «nurses» por «players», ¿cambia la fuerza? Busca lo que va antes de la acción.'),
        no('«Wash their hands», la acción', 'La acción dice qué se hace, no qué tan obligatorio es. Mira lo que va antes de ella.'),
        si('«Have to»'),
      ], 'Más palabras para medir oraciones.'),
      18: q('Un letrero de cine dice «Babies don\'t have to buy tickets». ¿Qué pasa con los bebés?', [
        no('No pueden entrar', 'Nada dice que no entren. Habla de la boleta. ¿Les prohíbe algo o les quita una obligación?'),
        no('Tienen que comprar boleta', 'Mira el «don\'t»: niega algo. ¿Qué niega?'),
        si('Entran sin pagar boleta'),
      ], 'Lee quién, qué fuerza y qué acción.'),
      19: q('«Borrow» aparece en un letrero de biblioteca. ¿Qué crees que quiere decir?', [
        no('Borrar', 'Falso amigo: se parece a borrar, pero en una biblioteca, ¿qué haces con los libros?'),
        si('Pedir prestado'),
        no('Comprar', 'En la biblioteca no se compra. Te llevas el libro y lo devuelves.'),
      ], 'Más palabras de letreros.'),
      21: q('Alguien dice «I am thirsty». ¿Qué le pasa?', [
        no('Tiene treinta años', 'Suena parecido a «thirty», pero no es número. ¿Qué te pasa después de correr al sol?'),
        si('Tiene sed'),
        no('Tiene hambre', 'Hambre es otra palabra de la lista. Esta se calma con agua.'),
      ], 'Primero entiende qué le pasa a la persona.'),
      22: q('Tu amigo dice «I have a cold». ¿Qué consejo le sirve?', [
        no('You should go swimming', 'Con gripa, ¿meterse al agua fría lo ayuda o lo empeora?'),
        si('You should stay home'),
        no('You have to run', 'Eso es una orden, no un consejo, y correr no cura la gripa.'),
      ], 'Un buen consejo responde al problema.'),
      24: q('Regla: hay que lavarse las manos. «Pedro didn\'t wash.» ¿Pasa Pedro?', [
        no('Sí, porque no lleva comida', 'No llevar comida está bien, pero falta revisar lo obligatorio. ¿Lo cumplió?'),
        si('No, no cumplió lo obligatorio'),
        no('Sí, lavarse es solo un consejo', 'Mira la regla: dice que hay que hacerlo. ¿Un consejo se dice así?'),
      ], 'Así se comparan los datos con las reglas.'),
      25: q('«She has no towel.» ¿Qué dice de ella?', [
        no('Que tiene una toalla', 'Fíjate en «no» antes de la cosa. ¿Tiene o le falta?'),
        si('Que no tiene toalla'),
        no('Que no quiere la toalla', 'No habla de lo que quiere. Dice lo que lleva.'),
      ], 'Palabras para leer los casos.'),
      26: { antes: [{ solo: 'cero', di: 'Revisa a cada persona dos veces: primero si cumple lo **obligatorio**, después si hace algo **prohibido**. Solo entra quien pasa las dos.' }] },
      27: q('¿Cómo preguntarías «¿Marta tiene que venir?»', [
        no('Marta has to come?', 'En español basta el tono, pero en inglés una pregunta pide un ayudante al principio.'),
        no('Does Marta has to come?', 'Vas bien con el ayudante. Pero ¿cuántas veces hace falta la -s?'),
        si('Does Marta have to come?'),
      ], 'Así se pregunta con have to.'),
      29: q('¿Cómo se dice «mi primo no tiene que correr»?', [
        no('My cousin doesn\'t has to run', 'La -s ya está en el ayudante. ¿Hace falta otra vez?'),
        si('My cousin doesn\'t have to run'),
        no('My cousin don\'t have to run', 'El primo es uno solo. ¿Qué forma lleva el ayudante con he o she?'),
      ], 'Se arma por pedazos, en orden.'),
      30: { pistas: ['Empieza por quién: «Our teacher».', 'Una sola persona y negación: el ayudante lleva la -s y lo que sigue no.'] },
      31: q('«___ my cousins have to come?» ¿Qué va al principio?', [
        no('Does', 'Cuenta: ¿«my cousins» es una persona o varias?'),
        si('Do'),
        no('Has', 'Para preguntar se usa un ayudante, no «has». Y además, ¿cuántos primos son?'),
      ], 'La forma depende de quién se habla.'),
      33: q('¿Cuál de estas está bien escrita?', [
        no('You should to sleep', 'En español decimos «deberías dormir», sin nada en medio. En inglés tampoco: sobra algo.'),
        no('She have to work', 'Con «she» falta la -s en el primer verbo.'),
        si('You mustn\'t shout'),
      ], 'Cuatro errores que se repiten mucho.'),
      35: {
        antes: [{ elige: 'El texto dice «Welcome, Tom!». No dice «Tom is new». ¿Qué pasa con «Tom acaba de llegar»?', opciones: [
          no('Lo dice el texto', 'Busca «new» en el texto: no está. Entonces no está escrito.'),
          si('Se deduce'),
          no('No aparece', 'Hay una pista: ¿a quién se le da la bienvenida, sino a alguien que llega?'),
        ], bien: 'Son tres casos. Míralos.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: nadie te dijo que llueve, pero lo deduces. Si no hay paraguas ni nada, no puedes afirmarlo.' }],
      },
      37: q('Un aviso dice «No need to book». ¿Qué frase dice lo mismo?', [
        no('You have to book', 'Eso obliga. El aviso dice «no need»: no hace falta. ¿Obliga o libera?'),
        no('You mustn\'t book', 'Eso prohíbe reservar. El aviso no te prohíbe nada, solo te quita el trabajo.'),
        si('You don\'t have to book'),
      ], 'Primero la fuerza del aviso, luego la opción.'),
      38: { pistas: ['«Do not use» no te deja escoger.', 'De las cuatro expresiones, busca la que está arriba de la escala.'] },
    },
    final: { elige: 'Para cerrar: en un museo, la entrada es libre los domingos y no se pueden tomar fotos. ¿Qué letrero es correcto?', opciones: [
      no('You mustn\'t pay on Sundays. You don\'t have to take photos.', 'Las fuerzas quedaron al revés: pagar no está prohibido y las fotos no son opcionales.'),
      si('You don\'t have to pay on Sundays. You mustn\'t take photos.'),
      no('You should pay on Sundays. You have to take photos.', 'Eso aconseja pagar y obliga a tomar fotos. ¿Es lo que quiere el museo?'),
    ], bien: 'Obligar, liberar, prohibir y aconsejar: ya mides cualquier regla.' },
    nota: 'La pronunciación se escribe como suena en español («jaf tu», «shud»): es aproximada.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-2.js
// Clase con tutor de icf-en-modales-2 (if con will, won't y might en un paseo al lago).
// Los errores son los de un hispanohablante: «if it will rain», «she will goes», confundir «won't» con «want».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-2'] = {
    saludo: 'Hoy vas a planear un paseo al lago en inglés: **qué pasa si** llueve, si hay sol o si alguien llega tarde. Antes de cada explicación, tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«The bus will leave at seven.» ¿Qué hace el bus a las siete?', [
        no('Llega', 'Llegar es otra palabra del paseo. «Leave» es lo contrario: el bus se va.'),
        si('Sale'),
        no('Espera', 'Esperar es «wait». «Leave» es cuando el bus arranca del colegio.'),
      ], 'Las palabras del viaje.'),
      1: q('«The turtle is shy.» ¿Cómo es la tortuga?', [
        no('Brillante', '«Shy» suena a «shine», pero no lo es. Piensa en un animal que esconde la cabeza.'),
        si('Tímida'),
        no('Rápida', 'Una tortuga no es famosa por eso. Y mira qué hace cuando alguien se acerca.'),
      ], 'El clima y la naturaleza del paseo.'),
      3: q('A mediodía todos comen. ¿Cómo se dice mediodía?', [
        no('Night', '«Night» es la noche. Busca la hora del almuerzo.'),
        si('Noon'),
        no('Now', '«Now» es ahora, a cualquier hora. Mediodía es una hora fija.'),
      ], 'Comer, contar historias y volver.'),
      4: q('«I am hungry, I will eat later.» ¿Cuándo va a comer?', [
        no('Ya mismo', 'Fíjate en «later»: ¿suena a ahora o a dentro de un rato?'),
        si('Más tarde'),
        no('Ayer', 'Con «will» se habla de lo que viene, no de lo que pasó.'),
      ], 'Lo que le pasa a la gente.'),
      6: q('«Suena la alarma y te despiertas.» ¿Cuál es la causa?', [
        no('Que te despiertas', 'Eso pasa después, por culpa de algo. ¿Qué lo provocó?'),
        si('Que suena la alarma'),
        no('Las dos son causas', 'Una trae a la otra. ¿Cuál pasa primero?'),
      ], 'Causa y efecto, en inglés.'),
      8: q('¿Qué crees que quiere decir «if» en «If it is hot, we will open the windows»?', [
        no('Y', 'Si fuera «y», abrirías las ventanas pase lo que pase. ¿Las abres siempre?'),
        si('Si (la condición)'),
        no('Porque', '«Porque» da una razón que ya pasó. Aquí todavía no se sabe si hará calor.'),
      ], 'La condición va primero.'),
      10: q('¿Cómo dirías «si olvidas la planta, no crecerá»?', [
        no('If you forget it, it want grow', 'Ojo: «want» es querer. La planta no está queriendo. Buscas la negación del futuro.'),
        si('If you forget it, it won\'t grow'),
        no('If you will forget it, it won\'t grow', 'En español decimos «si olvidas», en presente. En inglés también: junto al «if» no va el futuro.'),
      ], 'Mira el resultado con will y won\'t.'),
      12: q('El cielo está gris y nadie sabe si va a llover. ¿Qué dirías?', [
        no('It will rain', 'Con «will» suenas seguro. ¿Lo estás?'),
        no('It won\'t rain', 'Eso dice que seguro no lloverá. Pero el cielo está gris...'),
        si('It might rain'),
      ], 'Tres grados de seguridad.'),
      14: q('Regla: «If it is dark, the light will turn on». Quieres que se prenda la luz. ¿Qué tiene que pasar?', [
        no('Que haga frío', 'El frío trae otro resultado. Mira qué condición va pegada a la luz.'),
        si('Que esté oscuro'),
        no('Nada: la luz se prende sola siempre', 'Si fuera siempre, no haría falta el «if». ¿Qué pide la condición?'),
      ], 'Busca la causa que trae el resultado.'),
      16: q('Una oración con «if» tiene dos mitades. ¿Dónde va la coma cuando el «if» va primero?', [
        no('Antes del «if»', 'El «if» abre la oración: no hay nada antes que separar.'),
        si('Al final de la condición'),
        no('No lleva coma', 'Cuando la condición va primero, algo separa las dos mitades. ¿Dónde termina la primera?'),
      ], 'Las dos mitades encajan.'),
      18: q('«If he ___ hard, he will win.» ¿Qué va?', [
        no('will work', 'En español: «si él trabaja duro», en presente. El futuro ya está en la otra mitad.'),
        no('work', 'Casi. Pero «he» es una sola persona: ¿qué le falta al verbo en presente?'),
        si('works'),
      ], 'Revisa cada pedazo.'),
      19: q('«If you hurry, you won\'t be late.» ¿Qué quiere decir «hurry»?', [
        no('Herir', '«Hurry» se parece a «hurt», que es doler. Aquí hablan de no llegar tarde. ¿Qué haces cuando vas tarde?'),
        si('Apurarse'),
        no('Esperar', 'Si esperas, llegas más tarde. Busca lo contrario.'),
      ], 'Palabras para oraciones con if.'),
      21: {
        antes: [{ elige: 'El horario dice que el bus sale a las siete. ¿Qué palabra usas?', opciones: [
          no('Might', 'Might deja la duda. ¿Un horario fijo deja dudas?'),
          si('Will'),
          no('Won\'t', 'Eso dice que no saldrá. Pero el horario dice lo contrario.'),
        ], bien: 'Las pistas dicen cuánto de seguro es algo.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el pronóstico del clima: «seguro hay sol», «quizá llueva» o «imposible que nieve en la costa». Cada uno es una de las tres palabras.' }],
      },
      23: {
        antes: [{ elige: 'Primera: «If I plant a seed, a tree will grow.» ¿Con qué empieza la que sigue en la cadena?', opciones: [
          no('If I plant a seed', 'Eso es repetir la primera. La siguiente arranca donde la anterior terminó.'),
          si('If the tree grows'),
          no('If the birds sing', 'Las aves vienen más adelante. ¿Qué fue lo último que pasó en la primera?'),
        ], bien: 'Mira cómo se encadenan.' }],
        despues: [{ vamos: 23, otra: 'Es como fichas de dominó: el número del final de una ficha tiene que ser el del comienzo de la siguiente.' }],
      },
      24: q('«If I miss the bus, I will walk.» ¿Qué quiere decir «miss the bus»?', [
        no('Extrañar el bus', '«Miss» sí puede ser extrañar, pero con un bus... ¿qué te pasa si llegas tarde al paradero?'),
        si('Perder el bus'),
        no('Subirse al bus', 'Si te subes, no tendrías que caminar. ¿Por qué caminas?'),
      ], 'Palabras de la mañana.'),
      26: q('«I will go if she calls.» ¿Cuál es la condición?', [
        no('I will go', 'Eso es lo que pasará. La condición es lo que tiene que pasar antes.'),
        si('If she calls'),
        no('No tiene condición porque el if no va primero', 'El «if» puede ir en la mitad. Lo que va pegado a él sigue siendo la condición.'),
      ], 'El if puede ir al comienzo o en la mitad.'),
      28: q('«If the bell ___, we will go out.» El hueco está junto al «if». ¿Qué va?', [
        no('will ring', 'La mitad con «if» no lleva futuro. ¿Cómo lo dirías en español? «Si el timbre...»'),
        si('rings'),
        no('ring', 'El timbre es una sola cosa. ¿Qué le falta al verbo?'),
      ], 'Primero mira en qué mitad está el hueco.'),
      29: q('«If you practise, you will play better.» ¿Qué gana quien practica?', [
        no('Jugar peor', 'Practicar no empeora. Mira la palabra «better».'),
        si('Jugar mejor'),
        no('Jugar más tiempo', 'No dice cuánto tiempo. «Better» habla de qué tan bien.'),
      ], 'Más palabras para las oraciones.'),
      31: q('¿Cuál está bien escrita?', [
        no('She might goes', 'Después de «might» el verbo va sin cambios, aunque sea «she».'),
        no('If it will rain, we will stay', 'Esa mitad con «if» tiene un futuro de más.'),
        si('We won\'t forget'),
      ], 'Errores que se repiten con if.'),
      33: q('«If you arrive late, the film will start without you.» ¿Qué se deduce?', [
        no('Que la película es de miedo', 'No hay ni una pista sobre el tipo de película.'),
        si('Que conviene llegar a tiempo'),
        no('Que no te dejan entrar', 'El texto dice que la película empieza, no que te cierren la puerta.'),
      ], 'Una condición puede esconder un consejo.'),
      34: { antes: [{ solo: 'cero', di: 'Para deducir, pregúntate **por qué** se haría así. Si cambian el partido a un sitio cuando llueve, ¿qué tiene ese sitio?' }] },
      35: q('Aviso: «If you lose your ticket, you will pay again». ¿Qué frase dice lo mismo?', [
        no('You won\'t pay if you lose your ticket', 'Cambió el resultado. ¿El aviso dice que no pagas?'),
        no('You will get a free ticket', 'Nada en el aviso regala tiquetes. Compara condición y resultado.'),
        si('If your ticket is lost, you have to pay again'),
      ], 'Compara la condición y el resultado.'),
      36: { pistas: ['El hueco está en la mitad sin «if».', 'Volver mañana es algo que pasará: ¿qué palabra anuncia el futuro?'] },
    },
    final: { elige: 'Para cerrar: «If it ___ sunny tomorrow, we ___ swim in the lake.» ¿Qué va?', opciones: [
      no('will be / swim', 'Los tiempos quedaron al revés: el futuro va en el resultado, no junto al «if».'),
      si('is / will'),
      no('is / might swims', 'La primera mitad está bien, pero después de «might» el verbo no lleva -s.'),
    ], bien: 'Condición, resultado y qué tan seguro: ya planeas cualquier paseo.' },
    nota: 'Solo se trabaja el «if» de lo posible (primer condicional). Hay otros usos de «if» que no entran en esta lección.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-3.js
// Clase con tutor de icf-en-modales-3 (la voz pasiva en una fábrica de chocolate: is, are, was, were, will be y by).
// Errores típicos de un hispanohablante: «is make», «the doors is closed», leer «by the window» como quien actúa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-3'] = {
    saludo: 'Hoy recorres una fábrica de chocolate y aprendes a contar **lo que le pasa** a algo: el cacao se tuesta, se muele, se envuelve. Tú predices y luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    pasos: {
      0: q('Dentro de la mazorca de cacao hay «beans». ¿Qué crees que son?', [
        no('Frijoles para comer', '«Beans» sí puede ser frijol, pero aquí estamos dentro del fruto del cacao. ¿De qué está hecho el chocolate?'),
        si('Los granos de cacao'),
        no('Las hojas del árbol', 'Las hojas están por fuera. Dentro de la mazorca hay algo pequeño y duro.'),
      ], 'Las palabras de la fábrica.'),
      1: q('Al final el chocolate se pone en un «mould». ¿Para qué sirve?', [
        no('Para que se dañe', 'Suena a «moho», pero es un falso amigo. ¿Qué le da su forma a una barra?'),
        si('Para darle forma'),
        no('Para hornearlo', 'Para calentar está el «oven». El «mould» es otra cosa.'),
      ], 'Las cosas de la fábrica.'),
      3: q('«Grind» es moler. ¿Cómo crees que se dice «molido»?', [
        no('Grinded', 'Este verbo no sigue la regla de -ed. Cambia por dentro, como «find, found».'),
        si('Ground'),
        no('Grind', 'Esa es la acción. Buscas lo ya hecho, y cambia de forma.'),
      ], 'Cada acción tiene su participio.'),
      4: q('«Keep» es guardar. ¿Cuál crees que es su participio?', [
        no('Keeped', 'Este es de los especiales: no lleva -ed. Piensa en «sleep, slept».'),
        si('Kept'),
        no('Keeping', 'Con -ing la acción todavía sigue. Buscas lo ya guardado.'),
      ], 'Sigue el chocolate hasta la caja.'),
      6: q('En la tienda dice «Chocolate is sold here». ¿Qué pasa con el chocolate?', [
        no('Está solo', '«Sold» se parece a «solo», pero es un falso amigo. ¿Qué se hace en una tienda?'),
        si('Se vende'),
        no('Se regala', 'Regalar es «give». En una tienda se hace otra cosa.'),
      ], 'La tienda y las reglas de la visita.'),
      7: q('«Thirty thousand bars.» ¿Cuántas barras son?', [
        no('Trescientas', '«Thousand» no es cien. Cien es «hundred». ¿Qué número es más grande?'),
        si('Treinta mil'),
        no('Trece mil', '«Thirty» y «thirteen» se confunden. Thirty termina en -ty, como las decenas.'),
      ], 'Cantidades y tiempo.'),
      9: q('«We are not sure yet.» ¿Qué dice «yet» aquí?', [
        no('Ya', 'En una oración negativa, «yet» no es «ya». ¿Están seguros, o les falta un poco para estarlo?'),
        si('Todavía'),
        no('Nunca', 'Nunca es «never». «Yet» deja abierta la puerta: quizá luego sí.'),
      ], 'Unas palabras más para el final.'),
      10: q('«My dad washes the car.» Si quieres que el carro sea el protagonista, ¿qué va primero?', [
        no('My dad', 'Así ya está: él es quien hace. El protagonista nuevo es lo que recibe.'),
        si('The car'),
        no('Washes', 'Una oración en inglés casi nunca empieza por la acción. ¿Qué cosa recibe el lavado?'),
      ], 'Quién hace y qué recibe.'),
      12: q('«The car is washed.» ¿Qué sabes de quién lo lavó?', [
        no('Que lo lavó el carro mismo', 'Un carro no se lava solo. ¿La oración nombra a alguien?'),
        si('Nada: no lo dice'),
        no('Que fue el papá', 'El papá estaba en otra oración. En esta, ¿aparece?'),
      ], 'Lo que le pasa a una cosa.'),
      14: q('«The apples ___ washed.» ¿Qué va?', [
        no('is', 'Cuenta las manzanas: ¿una o varias?'),
        si('are'),
        no('wash', 'Ya está «washed». Falta el verbo que va antes y que cambia según cuántas cosas son.'),
      ], 'La receta de la pasiva.'),
      16: {
        antes: [{ elige: '«The basket is made by hand.» ¿Qué dice «by hand»?', opciones: [
          no('Quién la hizo: una mano', 'Una mano no es una persona. ¿Dice quién, o de qué manera se hizo?'),
          si('Cómo se hizo: a mano'),
          no('Dónde está: junto a la mano', 'Nada dice que esté junto a algo. Habla de la manera de hacerla.'),
        ], bien: '«By» tiene tres trabajos. Míralos.' }],
        despues: [{ vamos: 16, otra: 'Piensa en «por» en español: «escrito por Ana» dice quién, «por correo» dice cómo y «por aquí» dice dónde. Lo que sigue decide.' }],
      },
      18: {
        antes: [{ elige: '«My uncle fixes the radio.» ¿Cuál es la pasiva?', opciones: [
          no('The radio fixes my uncle', 'Así el radio arreglaría al tío. Falta el verbo que marca que lo arreglan.'),
          no('The radio is fix by my uncle', 'Vas bien, pero después de «is» va la forma de lo ya hecho.'),
          si('The radio is fixed by my uncle'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 18, otra: 'Como cambiar la foto de perfil: la misma escena, pero ahora sale de frente el radio y el tío queda en la esquina, con «by».' }],
      },
      19: q('«My aunt makes bread.» En pasiva, ¿cómo queda el verbo?', [
        no('is maked', '«Make» es de los especiales: no lleva -ed.'),
        si('is made'),
        no('are made', 'Cuenta lo que pasa al frente: ¿«bread» es una cosa o varias?'),
      ], 'Practica con otras palabras.'),
      20: { antes: [{ solo: 'cero', di: 'Ve por cajas: primero lo que **recibe** (las puertas), luego «are» porque son varias, luego el participio y al final «by» con quien actúa.' }] },
      21: q('¿Cuál de estos «by» dice **quién** actúa?', [
        no('by the tree', 'Un árbol no hace nada aquí. Ese «by» dice dónde está algo.'),
        no('by hand', 'Eso dice la manera. Busca una persona.'),
        si('by the neighbours'),
      ], 'Para hallar quién actúa, mira lo que sigue a «by».'),
      22: q('«The sacks are brought by women.» ¿Qué es «brought»?', [
        no('Comprado', 'Comprado es «bought», casi igual. Mira la «r»: viene de «bring».'),
        si('Traído'),
        no('Roto', 'Roto es «broken». Este viene de «bring», traer.'),
      ], 'Palabras de la fábrica.'),
      24: q('Una receta dice «Finally, the juice is served». ¿Cuándo pasa eso?', [
        no('Al principio', '«First» es el comienzo. «Finally» suena a otra cosa.'),
        si('Al final'),
        no('En la mitad', 'En la mitad van «next» y «then». Esta palabra cierra.'),
      ], 'Un proceso se cuenta en orden.'),
      26: q('¿Cómo dirías «las cartas fueron enviadas»?', [
        no('The letters was sent', 'Es pasado, bien, pero cuenta las cartas.'),
        si('The letters were sent'),
        no('The letters were send', 'El pasado ya lo marca el primer verbo. El segundo va en la forma de lo hecho.'),
      ], 'La pasiva también va al pasado y al futuro.'),
      28: q('«Tomorrow the bars ___ wrapped.» ¿Qué va?', [
        no('will', '«Will» solo no alcanza: le falta un compañero antes del participio.'),
        no('are', '«Are» es de hoy. ¿Qué palabra avisa cuándo pasa?'),
        si('will be'),
      ], 'Dos preguntas: cuándo y cuántas cosas.'),
      29: q('«The pot is filled with milk.» ¿Qué le pasa a la olla?', [
        no('Se vacía', 'Fíjate en «with milk»: ¿le ponen o le quitan?'),
        si('Se llena de leche'),
        no('Se calienta', 'Calentar sería otra acción. «Filled» habla de lo que tiene adentro.'),
      ], 'Más palabras para completar.'),
      31: q('Un aviso: «Shoes ___ left outside». ¿Qué va?', [
        no('is', 'Los zapatos son dos o más. ¿Qué forma pide eso?'),
        si('are'),
        no('leave', 'Ya está «left». Falta el verbo de antes.'),
      ], 'Así se completa un aviso.'),
      32: q('Un aviso dice «Pay at the desk». ¿Dónde pagas?', [
        no('En el escritorio de tu casa', '«Desk» sí puede ser escritorio, pero estás en una tienda. ¿Dónde se paga ahí?'),
        si('En el mostrador'),
        no('En la puerta', 'Puerta es «door». «Desk» es una mesa donde atienden.'),
      ], 'Palabras de avisos.'),
      34: q('¿Cuál está bien escrita?', [
        no('The cake is make', 'Después de «is» no va la acción sin cambiar: va lo ya hecho.'),
        no('The doors is closed', 'Cuenta las puertas: ¿una o varias? El verbo de antes tiene que coincidir.'),
        si('The doors are closed'),
      ], 'Cuatro errores de la pasiva.'),
      36: q('«We are cooking lunch.» ¿Es pasiva?', [
        no('Sí, porque tiene «are»', 'Tener «are» no basta. ¿Lo que sigue es una forma con -ing o lo ya hecho?'),
        si('No: nosotros hacemos la acción'),
        no('Sí, porque habla del almuerzo', 'El almuerzo está ahí, pero va después. ¿Quién va adelante, y hace o le hacen?'),
      ], 'La pregunta clave: ¿hace o le hacen?'),
      38: q('Regla: no hay comida en el salón. «So we ate in the garden.» ¿Qué se deduce?', [
        no('Que comieron sándwiches', 'Qué comieron no aparece por ningún lado.'),
        si('Que no comieron en el salón'),
        no('Nada: no se puede deducir', 'Junta la regla y lo que hicieron. ¿Dónde no comieron?'),
      ], 'Una regla deja pistas.'),
      40: q('Aviso: «Bikes are repaired here on Saturdays». ¿Cuál dice lo mismo?', [
        no('You can buy bikes here on Saturdays', 'Comprar no es arreglar. Mira bien la acción.'),
        no('The shop is closed on Saturdays', 'Si cerraran, no arreglarían nada. Es lo contrario.'),
        si('Someone fixes bikes here on Saturdays'),
      ], 'Activa y pasiva pueden decir lo mismo.'),
      41: { pistas: ['Mira la palabra de tiempo del comienzo.', 'Son dos ventanas: busca la forma del pasado para varias.'] },
    },
    final: { elige: 'Para cerrar: «Mañana las cajas serán llevadas por los campesinos.» ¿Cuál es?', opciones: [
      no('The boxes are carried by the farmers tomorrow', 'Ese verbo es de hoy, pero la frase habla de mañana.'),
      si('The boxes will be carried by the farmers'),
      no('The farmers will be carried by the boxes', 'Quedó al revés: las cajas cargarían a los campesinos.'),
    ], bien: 'Lo que recibe al frente, be con su tiempo y el participio: ya cuentas cualquier proceso.' },
    nota: 'Solo se trabaja la pasiva con is, are, was, were y will be. Hay otras formas, como «has been made», que no entran aquí.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-1.js
// Clase con tutor de icf-en-palabras-1 (mercado, comida, a/an/some, precios, pedir en un restaurante). Errores de
// hispanohablante: «How many» para el precio, «a orange», «I like» por «quisiera», «Can I has».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-1'] = {
    saludo: 'Hoy vamos de mercado en inglés: la comida, cuánto comprar, cuánto cuesta y cómo pedir en un restaurante. Tú adivinas antes de cada explicación.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Tu mamá escribe una «shopping list». ¿Qué es?', [
        no('Una lista de tiendas para visitar', 'No es de lugares. «Shopping» es hacer compras: ¿qué anotas antes de ir?'),
        si('La lista del mercado'),
        no('El recibo de lo que ya pagaste', 'El recibo llega después. Esta se escribe antes de salir.'),
      ], 'Mira las palabras del lugar.'),
      1: q('«We do not need sugar.» ¿Compras azúcar?', [
        no('Sí, la necesitamos', 'Fíjate en «do not» antes del verbo: ¿qué hace con «need»?'),
        si('No: no la necesitamos'),
        no('Sí, pero poca', 'No dice cantidad. El «do not» niega toda la necesidad.'),
      ]),
      2: q('«The market is busy.» ¿Cómo está el mercado?', [
        no('Cerrado', 'Cerrado sería «closed». «Busy» habla de la gente.'),
        si('Lleno de gente'),
        no('Ocupado en otra cosa, sin atender', 'Es la traducción literal de «ocupado», pero un lugar «busy» es otra cosa. ¿Cómo se ve un mercado a mediodía?'),
      ]),
      3: { pistas: ['Una es de tiempo y dos dicen lo que se hace.'] },
      4: q('«Rice» suena «rais». ¿Qué es?', [
        no('Risa', 'Suena parecido a «risa», pero es comida. Piensa en lo que va con el pollo.'),
        si('Arroz'),
        no('Ración', 'No es una cantidad: es un alimento blanco en granos.'),
      ]),
      5: { pistas: ['Una se hornea, otra se cocina en olla y otra la pone la gallina.'] },
      7: q('«Carrot» suena «kérot». ¿Qué crees que es?', [
        no('Carro', 'Suena parecido, pero estamos en el mercado. Es una verdura naranja.'),
        si('Zanahoria'),
        no('Caramelo', 'Es dulce a veces, pero sale de la tierra y es naranja.'),
      ]),
      8: { pistas: ['Una es una fruta roja pequeña; las otras dos salen de la tierra.'] },
      9: q('La lista dice «a bag of beans». ¿Qué compras?', [
        no('Una bolsa vacía', 'La bolsa viene con algo adentro. ¿Qué dice después de «of»?'),
        si('Una bolsa de fríjoles'),
        no('Fríjoles sueltos, los que quieras', 'La lista dice cuánto: una bolsa. No es a tu gusto.'),
      ]),
      10: q('«A glass of milk.» ¿Qué es «glass» aquí?', [
        no('Vidrio', '«Glass» también es vidrio, pero aquí mide una bebida. ¿En qué tomas leche?'),
        si('Un vaso'),
        no('Una botella', 'Botella es «bottle». Esto es lo que usas en la mesa.'),
      ]),
      11: { pistas: ['Mira el primer pedazo de cada renglón: número, bolsa o vaso.'] },
      12: { antes: [{ solo: 'cero', di: 'Lee de a pedazos: primero el número o el recipiente, después la cosa. Solo eso compras.' }] },
      13: q('¿Cómo dices «una cebolla»: «a onion» o «an onion»?', [
        no('«a onion»', 'Dilo en voz alta: dos vocales chocan. ¿Qué agrega el inglés para separarlas?'),
        si('«an onion»'),
        no('«some onion»', '«Some» es para varias o para algo sin contar. Es una sola cebolla.'),
      ]),
      14: { pistas: ['Mira la palabra de antes y si la fruta termina en «s».'] },
      15: {
        antes: [{ elige: '¿Qué va con «sugar», que no se cuenta?', opciones: [
          no('«a sugar»', 'No dices «un azúcar» en el mercado. ¿Se pueden contar los granos uno a uno?'),
          no('«an sugar»', 'Además empieza con consonante. Pero el problema es otro: ¿se cuenta?'),
          si('«some sugar»'),
        ], bien: 'Dos preguntas lo deciden. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una caja de huevos: los cuentas uno por uno (a, an). La leche la mides en vasos: no cuentas «una leche», dices «algo de» (some).' }],
      },
      16: q('«___ apple pie.» ¿«A» o «an»?', [
        no('«a», porque «pie» empieza con p', 'Lo que manda es la palabra que va justo después del hueco. ¿Cuál es?'),
        si('«an», porque sigue «apple»'),
        no('«some», porque es un pastel', 'Es un solo pastel. Solo falta decidir entre las dos para una cosa.'),
      ]),
      17: { pistas: ['Cuenta y escucha el primer sonido.'] },
      18: { pistas: ['Revisa el número y el sonido con que empieza.'] },
      19: q('¿Cómo crees que se pregunta el precio en inglés?', [
        no('«How many is it?»', '«Many» es para contar cosas: cuántas. El precio no se cuenta así.'),
        si('«How much is it?»'),
        no('«What cost?»', 'Le faltan piezas. El inglés usa dos palabras fijas para preguntar cuánto.'),
      ]),
      20: { pistas: ['Una de las palabras de precio quiere decir que cuesta poco.'] },
      21: { antes: [{ solo: 'cero', di: 'Cuando alguien entrega algo, en inglés dice «Here you are»: aquí tienes. Y el precio se pide con «How much».' }] },
      22: {
        antes: [{ elige: '«The bread costs nine thousand pesos.» ¿Cuánto vale el pan?', opciones: [
          no('Novecientos pesos', '«Thousand» no es cien. ¿Cuántos ceros tiene mil?'),
          si('Nueve mil pesos'),
          no('Noventa mil pesos', 'Noventa sería «ninety». Aquí dice «nine».'),
        ], bien: 'Mira cómo se leen los miles.' }],
        despues: [{ vamos: 22, otra: 'Es como leer un billete: el número grande te dice cuántos billetes de mil necesitas. «Nine thousand» son nueve billetes de mil.' }],
      },
      23: q('«The mangoes ___ cheap.» ¿«Is» o «are»?', [
        no('«is», porque es un precio', 'Fíjate en el sujeto: ¿cuántos mangos son?'),
        si('«are»'),
        no('Ninguno: no lleva verbo', 'En inglés toda oración lleva verbo. Solo falta escoger según cuántos son.'),
      ]),
      24: { pistas: ['Busca la palabra del número antes de «thousand».'] },
      25: { pistas: ['«Eight» es ocho.'] },
      26: q('En el restaurante, ¿cuál es la forma más cortés de pedir sopa?', [
        no('«I want soup»', 'Se entiende, pero suena brusco, como «quiero sopa ya». Hay una forma más suave.'),
        si('«I would like soup, please»'),
        no('«I like soup»', 'Eso dice que te gusta la sopa en general, no que la estás pidiendo.'),
      ]),
      27: q('«They sit at a small table.» ¿Qué hacen?', [
        no('Se paran junto a una mesa grande', 'Pararse es «stand». Y «small» no es grande.'),
        si('Se sientan en una mesa pequeña'),
        no('Ponen una mesa pequeña', 'Poner es «put». «Sit» es lo que haces con el cuerpo en una silla.'),
      ]),
      28: q('«Rice with chicken. No salad.» ¿Qué te traen?', [
        no('Arroz, pollo y ensalada', 'Mira la palabra «No» antes de la ensalada: ¿qué hace?'),
        si('Arroz con pollo, sin ensalada'),
        no('Solo ensalada', 'La ensalada es justo la que se quita. «With» une el arroz y el pollo.'),
      ]),
      29: { pistas: ['«No» quita una comida; «with» la acompaña.'] },
      30: { pistas: ['Busca «please» y la expresión de quisiera.'] },
      31: q('«Put the cheese in the fridge.» ¿Dónde va el queso?', [
        no('En la alacena', 'La alacena es «cupboard», para lo seco. El queso necesita frío.'),
        si('En la nevera'),
        no('En la mesa', 'La mesa es «table». ¿Dónde se guarda lo que se daña con el calor?'),
      ]),
      32: { pistas: ['Mira la última palabra de cada oración.'] },
      33: q('Preguntas el precio de los mangos. ¿Cuál está bien?', [
        no('«How much is the mangoes?»', 'Los mangos son varios. ¿Qué forma del verbo va con varios?'),
        si('«How much are the mangoes?»'),
        no('«How much the mangoes are?»', 'En la pregunta el verbo va antes de la cosa, no al final.'),
      ]),
      34: q('Quieres que te den agua. ¿Cuál pregunta está bien?', [
        no('«Can I has water, please?»', 'Después de «can» el verbo no cambia por la persona. ¿Cómo queda?'),
        si('«Can I have water, please?»'),
        no('«Can I to have water, please?»', 'Después de «can» no va «to». El verbo va solo.'),
      ]),
      35: { antes: [{ solo: 'cero', di: 'Orden fijo: «How much», luego el verbo, luego la cosa. Las zanahorias son varias: piensa qué verbo pide eso.' }], pistas: ['Las zanahorias son varias.'] },
      36: { pistas: ['Empieza con «Can I» y el verbo va sin «s».'] },
      37: {
        antes: [{ elige: '«I would like» y «I like» se parecen. ¿Qué es «I would like»?', opciones: [
          no('Me gusta', 'Esa es la otra. «Would» le da un tono de pedir algo ahora.'),
          si('Quisiera'),
          no('Me gustaba antes', '«Would» no habla del pasado aquí: suaviza un pedido.'),
        ], bien: 'Mira los tres pares que confunden.' }],
        despues: [{ vamos: 37, otra: '«I like pizza» es tu gusto de siempre, como decir que eres hincha de un equipo. «I would like pizza» es lo que pides hoy en la mesa.' }],
      },
      38: { pistas: ['Busca «would», «favourite» y «not».'] },
      39: q('«It is a white drink. It comes from a cow.» ¿Qué es?', [
        no('water', 'El agua se bebe, sí, pero ¿es blanca y viene de la vaca?'),
        no('bread', 'El pan es comida, no se bebe.'),
        si('milk'),
      ]),
      40: { pistas: ['Amarillo, dulce y le gusta al mico.'] },
      41: { pistas: ['Las dos palabras que preguntan cuánto, y una sola piña.'] },
    },
    final: { elige: 'Para cerrar: en la tienda quieres dos naranjas y preguntar cuánto valen. ¿Qué dices?', opciones: [
      no('«I like two orange. How many is it?»', 'Tres problemas: «like» no es pedir, dos naranjas llevan «s» y el precio no se pregunta con «many».'),
      si('«I would like two oranges, please. How much are they?»'),
      no('«Can I has two oranges? How much is they?»', 'Después de «can» el verbo no cambia, y con varias cosas va «are».'),
    ], bien: 'Pedir con cortesía, el plural y el precio: ya haces mercado en inglés.' },
    nota: '«Favourite» es la forma británica; en Estados Unidos se escribe «favorite». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-2.js
// Clase con tutor de icf-en-palabras-2 (el cuerpo, «me duele», males, quién atiende, recetas y órdenes del cuerpo).
// Errores de hispanohablante: «The head hurts me», «my eyes hurts», «teeths», confundir left y right o hand y head.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-2'] = {
    saludo: 'Hoy vas a hablar del cuerpo en inglés: decir qué te duele, a quién ir y entender una receta. Primero adivinas tú; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«Sick» es enfermo. ¿Cuál crees que es lo contrario?', [
        no('«busy»', '«Busy» es ocupado: tiene mucho que hacer, no habla de salud.'),
        si('«healthy»'),
        no('«nurse»', 'Esa es una persona que te cuida, no cómo estás.'),
      ]),
      1: q('«Many students wait near her door.» ¿Qué hacen los estudiantes?', [
        no('Entran por su puerta', 'Entrar es «come in». «Wait» es otra cosa que haces en una fila.'),
        si('Esperan cerca de su puerta'),
        no('Preguntan por ella', 'Preguntar es «ask». Mira el verbo justo después de «students».'),
      ]),
      2: q('La enfermera pregunta «What is the matter?». ¿Qué quiere saber?', [
        no('De qué está hecho algo', 'Es un falso amigo de «materia». En una enfermería, ¿qué te preguntan primero?'),
        si('Qué te pasa'),
        no('Qué hora es', 'La hora se pregunta con «time». Ella quiere saber de tu malestar.'),
      ]),
      3: { pistas: ['Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.'] },
      4: q('«Tooth» es un diente. ¿Cómo crees que se dice «dientes»?', [
        no('«tooths»', 'Es lo lógico, pero esta palabra es rebelde: no agrega «s», cambia por dentro.'),
        si('«teeth»'),
        no('«toothes»', 'Tampoco agrega «es». Fíjate en las vocales del medio.'),
      ]),
      5: { pistas: ['Una huele, otra ve y otra come.'] },
      6: q('«Foot» es un pie. ¿Y dos pies?', [
        no('«foots»', 'Como «tooth», esta también es rebelde: cambia sus vocales.'),
        si('«feet»'),
        no('«footes»', 'No agrega letras al final. Piensa en lo que pasó con los dientes.'),
      ]),
      7: { pistas: ['Piensa dónde está cada una en el muñeco.'] },
      8: q('«Knee» se escribe con «k». ¿Cómo crees que suena?', [
        no('«kní», con la k', 'En inglés esa «k» antes de «n» está muda, como la «h» del español.'),
        si('«ni», sin la k'),
        no('«kéne»', 'Ni la «k» ni la «e» final suenan. Prueba con un sonido corto.'),
      ]),
      9: q('«I hear with my ___.» ¿Qué parte va?', [
        no('«eyes»', 'Con los ojos ves, «I see». ¿Con qué oyes?'),
        si('«ears»'),
        no('«hands»', 'Con las manos escribes o tocas.'),
      ], 'Une cada parte con lo que hace.'),
      10: { pistas: ['Una dobla la pierna, otra une el brazo y otra está en la mano.'] },
      11: { pistas: ['Dos de ellas quedan arriba de la cintura.'] },
      12: {
        antes: [{ elige: 'Quieres decir «me duele el brazo». ¿Cuál crees que está bien?', opciones: [
          no('«The arm hurts me»', 'Es traducir palabra a palabra desde el español. En inglés el brazo es «tuyo» y él duele solo.'),
          si('«My arm hurts»'),
          no('«I hurt the arm»', 'Eso sería que tú lastimaste el brazo, como un golpe que diste.'),
        ], bien: 'Mira el orden inglés.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como el carro que «hace ruido»: en inglés la parte es la que se queja. «My arm hurts»: mi brazo se queja.' }],
      },
      13: { pistas: ['Con varias partes, el verbo va sin «s».'] },
      14: { antes: [{ solo: 'cero', di: '«How long» pregunta cuánto tiempo hace. Primero responde qué te duele y luego desde cuándo.' }] },
      15: q('«My teeth ___.» ¿«Hurt» o «hurts»?', [
        no('«hurts», porque «teeth» no lleva «s»', '«Teeth» no tiene «s», pero ya es plural: son varios dientes.'),
        si('«hurt»'),
        no('Las dos sirven', 'El verbo depende de cuántas partes duelen. ¿Uno o varios dientes?'),
      ]),
      16: q('Tu hermano tiene gripa. ¿Cuál está bien?', [
        no('«He have a cold»', 'Con «he» el verbo «have» cambia de forma. ¿Cómo?'),
        si('«He has a cold»'),
        no('«He is a cold»', 'Él no «es» una gripa: la tiene.'),
      ]),
      17: { pistas: ['«Tooth» es muela o diente; «ache» es dolor.'] },
      18: { pistas: ['Son varios dedos.'] },
      19: q('Necesitas comprar un jarabe. ¿A quién le pides?', [
        no('Al «doctor»', 'El médico te revisa y receta, pero no vende.'),
        si('Al «pharmacist»'),
        no('Al «dentist»', 'Ese solo cuida dientes.'),
      ]),
      20: { pistas: ['Cada persona se ocupa de una cosa distinta.'] },
      21: q('Te duele una muela. ¿A quién vas?', [
        no('Al «pharmacist»', 'Puede venderte algo para el dolor, pero no te arregla la muela.'),
        no('Al «doctor»', 'El médico general atiende el cuerpo. Para muelas hay un especialista.'),
        si('Al «dentist»'),
      ]),
      22: q('Te diste un golpe y se hinchó. La enfermera dice «Put some ice on it». ¿Qué te pone?', [
        no('Una pastilla', 'La pastilla es «pill». Esto se pone encima y está frío.'),
        si('Hielo'),
        no('Jarabe', 'El jarabe es «syrup» y se toma con cuchara.'),
      ]),
      23: { pistas: ['Dientes, todo el cuerpo o comprar.'] },
      24: { pistas: ['Es un líquido para la tos.'] },
      25: q('La receta dice «Take it twice a day». ¿Cuántas veces al día?', [
        no('Una vez', 'Una vez es «once». «Twice» suena parecido a «two».'),
        si('Dos veces'),
        no('Cada dos horas', 'Eso sería «every two hours». «Twice a day» cuenta veces en el día.'),
      ]),
      26: {
        antes: [{ elige: '«Every four hours», empezando a las 8:00. ¿Cuándo es la tercera toma?', opciones: [
          no('A las 12:00', 'Esa es la segunda. Cuenta otra vez desde ahí.'),
          si('A las 16:00'),
          no('A las 20:00', 'Esa sería la cuarta. Cuenta: 8:00 es la primera.'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 26, otra: 'Como el bus que pasa cada cuatro horas por el paradero: anotas la primera salida y vas sumando cuatro cada vez.' }],
      },
      27: q('«Drink water and rest in bed.» ¿Qué te piden?', [
        no('Comer y salir a caminar', 'Comer es «eat». «Rest in bed» es lo contrario de salir.'),
        si('Tomar agua y descansar en cama'),
        no('Tomar el remedio en el desayuno', 'Desayuno es «breakfast»; no aparece aquí.'),
      ]),
      28: { pistas: ['Once, twice y three times.'] },
      29: q('El médico dice «Open your mouth». ¿Qué haces?', [
        no('Cierro la boca', 'Cerrar es «close». «Open» es lo contrario.'),
        si('Abro la boca'),
        no('Me toco la boca', 'Tocar es «touch». Mira el verbo del comienzo.'),
      ]),
      30: { pistas: ['Mira el verbo y después la parte del cuerpo.'] },
      31: q('«Raise your left hand.» ¿Qué haces?', [
        no('Levanto la mano derecha', 'Derecha es «right». «Left» es la otra.'),
        si('Levanto la mano izquierda'),
        no('Doblo la mano izquierda', 'Doblar es «bend». «Raise» es subir.'),
      ]),
      32: {
        antes: [{ elige: '«Put your right hand on your stomach.» ¿Dónde pones la mano derecha?', opciones: [
          no('En la cabeza', 'La cabeza es «head». Busca la última parte de la orden.'),
          si('Sobre el estómago'),
          no('En la espalda', 'La espalda es «back». Lee la palabra después de «on your».'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 32, otra: 'Como una receta de cocina: primero el verbo (qué haces), luego el lado (cuál), luego la parte y al final dónde. Un ingrediente a la vez.' }],
      },
      33: q('«The children wash their hands.» ¿Las manos de quién?', [
        no('Las del profesor', 'Si fueran de él diría «his». «Their» mira a un grupo.'),
        si('Las de los niños'),
        no('Las de ella', 'Las de ella serían «her hands».'),
      ]),
      34: { pistas: ['Mira el verbo y luego el lado.'] },
      35: { antes: [{ solo: 'cero', di: 'Doblar es «bend», derecha es «right» y rodilla es «knee». Busca la orden que tiene las tres.' }] },
      36: q('¿Cuál está bien?', [
        no('«The head hurts me»', 'Es la forma del español. En inglés la parte lleva «my» y duele sola.'),
        si('«My head hurts»'),
        no('«My hand hurts», si te duele la cabeza', 'Ojo, «hand» es mano. Se parecen pero son partes distintas.'),
      ]),
      37: { pistas: ['Dos se parecen: mira las letras del medio.'] },
      38: q('«What\'s the matter?» ¿Cuál es la mejor respuesta?', [
        no('«It\'s ten o\'clock»', 'Eso responde la hora. Te preguntaron otra cosa.'),
        si('«My leg hurts»'),
        no('«Yes, I am»', 'Esa contesta una pregunta de sí o no. Esta pide que cuentes algo.'),
      ]),
      39: { pistas: ['Te preguntan si necesitas ayuda porque te ves enfermo.'] },
      40: { pistas: ['«Tooth» es diente o muela.'] },
    },
    final: { elige: 'Para cerrar: tu prima tiene tos y le duelen los ojos. ¿Qué dices?', opciones: [
      no('«She have a cough and the eyes hurt her»', 'Con «she» va «has», y en inglés la parte lleva «her» delante y duele sola.'),
      no('«She has a cough and her eyes hurts»', 'Casi. Los ojos son dos: ¿el verbo lleva «s»?'),
      si('«She has a cough and her eyes hurt»'),
    ], bien: 'El mal con «has», la parte con su dueño y el verbo según cuántas: ya cuentas qué te pasa.' },
    nota: '«Cold» es resfriado; en Colombia lo llamamos gripa, aunque la gripa fuerte en inglés es «flu».',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-3.js
// Clase con tutor de icf-en-palabras-3 (ropa, colores, clima, empacar, first/then/finally). Errores de hispanohablante:
// el color después de la cosa («a shirt blue»), «a trousers», «blues shoes», «Is sunny» y «she wear».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-3'] = {
    saludo: 'Hoy vas a vestirte en inglés: la ropa, los colores, el clima y qué empacar para un viaje. Primero adivinas tú y después lo vemos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('«It is cold.» ¿Qué crees que quiere decir?', [
        no('Hace calor', 'Calor sería «hot». Esta palabra empieza con «c», como «congelado».'),
        si('Hace frío'),
        no('Está nublado', 'Las nubes son «clouds». Esta habla de la temperatura.'),
      ]),
      1: q('«We need jackets because it is cold.» ¿Qué hace «because»?', [
        no('Dice cuándo', 'Cuándo se dice con «on Friday» o «today». Esta palabra explica algo.'),
        si('Da la razón: porque'),
        no('Agrega otra cosa: y', '«Y» es «and». Esta responde el por qué.'),
      ]),
      2: { pistas: ['La palabra del frío empieza con «c».'] },
      3: {
        antes: [{ elige: 'Llegas a casa con frío y te quitas el abrigo. ¿Qué frase usas?', opciones: [
          no('«Put on your coat»', 'Esa es para ponerte algo. Tú te lo estás quitando.'),
          si('«Take off your coat»'),
          no('«Wear your coat»', '«Wear» es llevarlo puesto, no el momento de quitártelo.'),
        ], bien: 'Mira las tres.' }],
        despues: [{ vamos: 3, otra: 'Piénsalo como una película: «put on» es la escena en que te lo pones, «wear» es todo el rato que lo llevas y «take off» la escena en que te lo quitas.' }],
      },
      4: { pistas: ['Fíjate en las primeras palabras de cada una.'] },
      5: q('Un pantalón es uno solo. ¿Cómo se dice en inglés?', [
        no('«a trouser»', 'En español también decimos «pantalones» aunque sea uno. El inglés lo dice así siempre.'),
        si('«trousers», en plural'),
        no('«a trousers»', 'Con plural no va «a». Y esta palabra siempre es plural.'),
      ], 'Mira toda la ropa.'),
      6: { pistas: ['Una se pone encima, otra en los pies y otra en la cintura.'] },
      7: q('«Hat» y «cap» van en la cabeza. ¿Qué es un «hat»?', [
        no('Una gorra', 'La gorra es «cap». Esta tiene ala por todo alrededor.'),
        si('Un sombrero'),
        no('Una bufanda', 'La bufanda va en el cuello y es «scarf».'),
      ]),
      8: q('«Raincoat» junta «rain» y «coat». ¿Qué es?', [
        no('Un paraguas', 'El paraguas es «umbrella» y se sostiene con la mano. Este se pone.'),
        si('Un impermeable'),
        no('Una chaqueta para el sol', '«Rain» no es sol: es lluvia.'),
      ]),
      9: { pistas: ['Una es para los dedos, otra para caminar y otra para el cuello.'] },
      10: q('Compras dos pares de medias. ¿Cómo lo dices?', [
        no('«two socks»', 'Eso son dos medias sueltas, una sola pareja. ¿Qué palabra cuenta parejas?'),
        si('«two pairs of socks»'),
        no('«two pair socks»', 'Faltan piezas: el plural de «pair» y la palabra que une con las medias.'),
      ]),
      11: { pistas: ['Van de la cintura hacia abajo.'] },
      12: {
        antes: [{ elige: '¿Cómo crees que se dice «una camisa azul»?', opciones: [
          no('«a shirt blue»', 'Así se dice en español, con el color al final. El inglés lo pone en otro lugar.'),
          si('«a blue shirt»'),
          no('«a blues shirt»', 'El color no cambia en inglés, ni siquiera en plural.'),
        ], bien: 'El orden es al revés que en español. Mira.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como una etiqueta pegada antes del producto: primero lees «blue» y luego sabes qué cosa es azul.' }],
      },
      13: { pistas: ['Primero el color, luego la prenda correcta.'] },
      14: q('«Red boots.» ¿Por qué no lleva «a»?', [
        no('Porque «red» empieza con consonante', 'Eso decidiría entre «a» y «an», no si va o no.'),
        si('Porque son varias botas'),
        no('Porque los colores nunca llevan «a»', '«A blue sweater» sí lleva. El problema es otro.'),
      ]),
      15: q('«She takes a white scarf.» ¿Qué lleva ella?', [
        no('Una camisa blanca', 'La camisa es «shirt». Mira la última palabra.'),
        si('Una bufanda blanca'),
        no('Una bufanda negra', 'Negro es «black». Mira el color justo antes de la prenda.'),
      ]),
      16: q('«A white shirt, pink shorts and brown shoes.» ¿De qué color es la pantaloneta?', [
        no('Blanca', 'El blanco va con la prenda que le sigue: la camisa.'),
        si('Rosada'),
        no('Café', 'El café va con los zapatos, que vienen después de él.'),
      ]),
      17: { pistas: ['El color está justo antes de la prenda.'] },
      18: { pistas: ['Primero va el color.'] },
      19: q('«Rain» es lluvia. ¿Cómo crees que se dice «está lluvioso»?', [
        no('«Is rainy»', 'En inglés el sujeto no se quita. ¿Qué falta al comienzo?'),
        si('«It is rainy»'),
        no('«It has rain»', 'Es traducir «hay lluvia». El clima en inglés se dice con «It is».'),
      ]),
      20: { pistas: ['«Wind» es viento.'] },
      21: q('«It is cool and windy.» ¿Cómo está el día?', [
        no('Muy caliente y sin viento', '«Cool» no es caliente: es fresco.'),
        si('Fresco y con viento'),
        no('Frío y lluvioso', 'Lluvioso sería «rainy». Mira la palabra que viene de «wind».'),
      ]),
      22: {
        antes: [{ elige: 'Ordena de menos a más calor: «warm», «cold», «hot», «cool». ¿Cuál va de segunda?', opciones: [
          no('«warm»', 'Esa ya es tibia, casi caliente. Antes viene una más fresca.'),
          si('«cool»'),
          no('«hot»', 'Esa es la más caliente: va de última.'),
        ], bien: 'Míralo como un termómetro.' }],
        despues: [{ vamos: 22, otra: 'Como el agua de la ducha: «cold» recién abierta, «cool» empezando, «warm» agradable y «hot» quemando.' }],
      },
      23: { pistas: ['Mira las dos palabras de cada frase.'] },
      24: { pistas: ['Ordénalas de frío a calor.'] },
      25: q('«I do not pack my skirt.» ¿La falda va en la maleta?', [
        no('Sí, va', 'Mira lo que hay antes de «pack». ¿Qué hace el «do not»?'),
        si('No, se queda en casa'),
        no('Va, pero sin empacar', 'O va en la maleta o no va. El «do not» decide.'),
      ]),
      26: q('«I do not pack shorts or sandals.» ¿Qué pasa con las sandalias?', [
        no('Sí van: «or» las salva', 'Con «do not», el «or» suma otra cosa a la lista de lo que no va.'),
        si('Tampoco van'),
        no('Van solo si no hay pantaloneta', 'No es una elección entre las dos. Lee el «do not» del comienzo.'),
      ]),
      27: { pistas: ['Busca «do not» antes de cada cosa.'] },
      28: q('Cuentas cómo te vistes. ¿Qué palabra va al final?', [
        no('«first»', 'Esa abre: es lo primero.'),
        no('«then»', 'Esa va en el medio: luego.'),
        si('«finally»'),
      ]),
      29: { antes: [{ solo: 'cero', di: 'First es primero, then es luego, after that es después de eso y finally es por último.' }] },
      30: q('Mamá pregunta «What is the weather like?». ¿Qué quiere saber?', [
        no('Qué te gusta del clima', '«Like» aquí no es gustar: con «What is… like?» se pregunta cómo es algo.'),
        si('Cómo está el clima'),
        no('Si quieres salir', 'No pregunta por ti. Pregunta por el cielo.'),
      ]),
      31: q('«My little brother gets dressed slowly.» ¿Cómo se viste?', [
        no('Rápido', 'Rápido sería «quickly». «Slowly» es lo contrario.'),
        si('Despacio'),
        no('Con ropa pequeña', '«Little» es de su hermano, no de la ropa. Mira la última palabra.'),
      ]),
      32: { pistas: ['Mira cuál es pregunta y cuál lleva «Do not».'] },
      33: q('¿Cuál está bien escrita?', [
        no('«She wear a skirt»', 'Con «she» el verbo cambia. ¿Qué le falta?'),
        no('«She wears a trousers»', '«Trousers» ya es plural: la «a» sobra.'),
        si('«She wears a blue skirt»'),
      ]),
      34: { pistas: ['Revisa la «s» del verbo y el orden del color.'] },
      35: q('Mensaje: «It is very cold. Wear a warm coat.» ¿Qué quiere decir?', [
        no('Quítate el abrigo', 'Eso sería «take off». El mensaje pide algo puesto.'),
        si('Vístete abrigado'),
        no('Ponte pantaloneta', 'Con mucho frío nadie te pediría eso. ¿Qué prenda nombra?'),
      ]),
      36: { pistas: ['Hace mucho sol: ¿qué tapa la cabeza?'] },
      37: { pistas: ['Busca lo que te tapa del agua.'] },
    },
    final: { elige: 'Para cerrar: viajas a una ciudad fría y lluviosa. ¿Qué escribes en tu lista?', opciones: [
      no('«It is cold. I pack shorts and a sandals.»', 'La pantaloneta no sirve con frío y «sandals» es plural: sin «a».'),
      si('«It is cold and rainy. I pack a black raincoat and two pairs of gloves.»'),
      no('«Is cold. I pack a raincoat black.»', 'Falta el «It» del clima y el color va antes de la prenda.'),
    ], bien: 'El clima con «It is», el color antes y la ropa justa: ya empacas en inglés.' },
    nota: '«Trousers» y «jumper» son más de Inglaterra; en Estados Unidos se dice «pants» y «sweater». Las pronunciaciones son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-4.js
// Clase con tutor de icf-en-palabras-4 (el pueblo, ubicar lugares, direcciones, el bus, tiempo libre y oficios). Errores de
// hispanohablante: «library» = librería, «pan» = pan, confundir leave y arrive o left y right, y «he play».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-4'] = {
    saludo: 'Hoy recorres un pueblo en inglés: dónde queda cada lugar, cómo llegar, el bus y lo que hace la gente. Antes de cada explicación, predice tú.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Ves un letrero a la entrada de un pueblo: «Welcome». ¿Qué dice?', [
        no('Adiós', 'El adiós va a la salida. Este está a la entrada: ¿qué te dicen al llegar?'),
        si('Bienvenidos'),
        no('Vamos', '«Welcome» no te pide moverte: te recibe.'),
      ]),
      1: q('«The second building on the left.» ¿Cuál edificio es?', [
        no('El primero de la izquierda', 'Primero es «first». «Second» va después.'),
        si('El segundo de la izquierda'),
        no('El segundo de la derecha', 'Derecha es «right». Mira la última palabra.'),
      ]),
      2: { pistas: ['Tiene adentro la palabra «week».'] },
      3: q('«Corner» se parece al «córner» del fútbol. ¿Qué es en una calle?', [
        no('El centro de la calle', 'En el fútbol el córner está en una punta de la cancha, no en el medio.'),
        si('La esquina'),
        no('El andén', 'El andén va a lo largo de la calle. El córner es una punta.'),
      ]),
      4: { pistas: ['Una es por donde pasan los carros y otra donde se cruzan dos.'] },
      5: {
        antes: [{ elige: 'Necesitas comprar un libro para el colegio. ¿A cuál vas: «library» o «bookshop»?', opciones: [
          no('A la «library», que suena a librería', 'Es un falso amigo: suena a «librería» pero ahí no venden. ¿Qué hacen allí con los libros?'),
          si('A la «bookshop»'),
          no('Da igual, son lo mismo', 'Una presta y la otra vende. Para comprar, ¿cuál sirve?'),
        ], bien: 'Ojo con esa. Mira los lugares.' }],
        despues: [{ vamos: 5, otra: '«Bookshop» se arma como «book» + «shop», tienda de libros: ahí pagas. En la «library» te los prestan y los devuelves.' }],
      },
      6: { pistas: ['Una es abierta, otra tiene campanas y otra tiene libros.'] },
      7: q('«The bakery is between the bank and the church.» ¿Dónde queda la panadería?', [
        no('Al frente del banco', 'Al frente sería «opposite». «Between» habla de dos lugares a la vez.'),
        si('En medio del banco y la iglesia'),
        no('Al lado del banco, lejos de la iglesia', 'Si estuviera lejos de la iglesia no estaría «between». Toca a los dos.'),
      ]),
      8: q('Te dicen: el banco es el primero; la iglesia está al lado del banco; el restaurante, al otro lado de la iglesia. ¿Qué hay en medio?', [
        no('El banco', 'El banco es el primero: está en una punta.'),
        si('La iglesia'),
        no('El restaurante', 'El restaurante llegó al final, en la otra punta.'),
      ]),
      9: {
        antes: [{ elige: '«The church is opposite the bank.» ¿Qué lugar sirve de guía?', opciones: [
          no('La iglesia', 'La iglesia es lo que estás ubicando, no la referencia.'),
          si('El banco'),
          no('La palabra «opposite»', 'Esa dice cómo se relacionan, no es un lugar.'),
        ], bien: 'Mira las piezas de la oración.' }],
        despues: [{ vamos: 9, otra: 'Como dar tu dirección a un domicilio: «mi casa queda al frente de la tienda». La tienda es el punto que todos conocen; tu casa, lo que buscan.' }],
      },
      10: q('«The first building on Green Street.» ¿Qué es «Green Street»?', [
        no('Una calle con mucho pasto', 'Aquí no describe la calle: es su nombre propio, con mayúscula.'),
        si('El nombre de una calle: calle Verde'),
        no('Un parque', 'El parque es «park». «Street» es calle.'),
      ]),
      11: { pistas: ['«Between» marca al que queda en medio.'] },
      12: q('«Go straight on.» ¿Qué haces?', [
        no('Giro a la derecha', 'Girar es «turn». Aquí no hay giro.'),
        si('Sigo derecho'),
        no('Me devuelvo', 'Devolverse sería «go back». «Straight» es recto.'),
      ]),
      13: { pistas: ['«Left» es izquierda.'] },
      14: { antes: [{ solo: 'cero', di: 'A «Where is…?» se responde con el camino (go, turn). A «Is it far?», con la distancia o los minutos.' }], pistas: ['Primero el camino; después, qué tan lejos.'] },
      15: q('«Pass the first corner.» ¿Qué haces en esa esquina?', [
        no('Giro ahí', 'Girar es «turn». «Pass» es pasar sin detenerte.'),
        si('Sigo de largo'),
        no('Me detengo', '«Pass» no es parar: es seguir.'),
      ]),
      16: q('«Go straight on, turn right, turn left.» ¿Cuántas veces te mueves?', [
        no('Una sola vez', 'Cada orden es un movimiento. Cuéntalas.'),
        si('Tres veces, una por orden'),
        no('Dos veces: solo cuentan los giros', 'Seguir derecho también te mueve. Cuenta todas.'),
      ]),
      17: {
        antes: [{ elige: 'Caminas hacia arriba en el mapa y te dicen «turn left». ¿Hacia qué lado de la pantalla giras?', opciones: [
          no('Hacia la derecha de la pantalla', 'Si subes por el mapa, miras en la misma dirección que tú frente a la pantalla. ¿Se invierte?'),
          si('Hacia la izquierda de la pantalla'),
          no('Depende de dónde esté el banco', 'Izquierda es izquierda: depende de hacia dónde caminas, no de los edificios.'),
        ], bien: 'Mira cómo se gira.' }],
        despues: [{ vamos: 17, otra: 'Pon el celular sobre la mesa y camina con el dedo hacia arriba: tu mano izquierda queda a la izquierda del dedo. Si caminaras hacia abajo, se invertiría.' }],
      },
      18: q('Le preguntas algo a un desconocido en la calle. ¿Cómo empiezas?', [
        no('«Hello, where the park?»', 'Le falta el verbo: «where is». Y hay una forma más cortés de abrir.'),
        si('«Excuse me, where is the park?»'),
        no('«Sorry, the park?»', 'Muy corto: no es una pregunta completa. Falta «where is».'),
      ]),
      19: { pistas: ['«Pass» es pasar de largo.'] },
      20: {
        antes: [{ elige: '«The bus leaves at two and arrives at six.» ¿A qué hora sale?', opciones: [
          no('A las seis', 'Esa es la otra hora. «Leaves» es el comienzo del viaje.'),
          si('A las dos'),
          no('A las ocho', 'No se suma: son dos horas distintas, una de salida y una de llegada.'),
        ], bien: 'Mira el viaje.' }],
      },
      21: { pistas: ['Dos son verbos del viaje y una es donde te sientas.'] },
      22: q('El tiquete dice «Price: 15 000». ¿Qué dato es?', [
        no('El puesto', 'El puesto es «Seat». «Price» habla de pagar.'),
        si('El precio'),
        no('La hora de salida', 'La hora va en «Leaves».'),
      ]),
      23: q('El bus sale a las «three thirty». ¿Qué hora es?', [
        no('Las 3:13', 'Trece es «thirteen», con -teen. Mira cómo termina la palabra.'),
        si('Las 3:30'),
        no('Las 3:03', 'Tres sería «three». Aquí hay una decena.'),
      ]),
      24: { pistas: ['«Leaves», «costs» y «seat» dan la pista.'] },
      25: q('«She is a farmer.» ¿Qué hace?', [
        no('Trabaja en una farmacia', 'Falso amigo: suena a «farmacia», pero la farmacia es «drugstore». «Farm» es finca.'),
        si('Trabaja la tierra en una finca'),
        no('Atiende mesas', 'Quien atiende mesas es el «waiter». Mira la raíz «farm» de esta palabra.'),
      ]),
      26: { pistas: ['Un oficio es el trabajo de una persona.'] },
      27: q('Cuentas lo que hace tu primo. ¿Cuál está bien?', [
        no('«On Saturday he play football»', 'Con «he» el verbo lleva una letra más.'),
        si('«On Saturday he plays football»'),
        no('«He on Saturday plays football»', 'El momento va al comienzo o al final, no entre la persona y el verbo.'),
      ]),
      28: q('«She plays the drums.» ¿Qué hace?', [
        no('Juega con tambores', '«Play» con un instrumento no es jugar: es otra cosa que haces con música.'),
        si('Toca la batería'),
        no('Juega fútbol', 'El fútbol sería «football». Aquí hay «drums».'),
      ]),
      29: { pistas: ['Mira el momento que va antes de cada verbo.'] },
      30: {
        antes: [{ elige: 'Un cocinero usa un «pan». ¿Qué es?', opciones: [
          no('El pan que se come', 'Es un falso amigo. El pan de comer es «bread». Esto se usa en la estufa.'),
          si('Una olla o sartén'),
          no('Una bandeja', 'La bandeja es «tray», la del mesero.'),
        ], bien: 'Mira las herramientas.' }],
      },
      31: q('«He drives a bus.» ¿Qué oficio tiene?', [
        no('Mecánico', 'El mecánico arregla. «Drive» es lo que haces con el timón.'),
        si('Conductor'),
        no('Pasajero', 'El pasajero va sentado atrás. «Drive» es manejar.'),
      ]),
      32: { pistas: ['Uno sirve mesas, otro cocina y otra trabaja la tierra.'] },
      33: q('«Leave» y «arrive». ¿Cuál es el final del viaje?', [
        no('«leave»', 'Esa es la salida, el comienzo.'),
        si('«arrive»'),
        no('Las dos, según la ciudad', 'Son contrarias: una abre el viaje y otra lo cierra.'),
      ]),
      34: { pistas: ['Con «he» el verbo lleva una letra más.'] },
      35: q('«Here you can borrow books and read in silence.» ¿Qué lugar es?', [
        no('bank', 'En el banco te prestan plata, no libros.'),
        no('bookshop', 'Allí compras libros. Aquí los pides prestados.'),
        si('library'),
      ]),
      36: { pistas: ['«Old things» son cosas antiguas.'] },
      37: { pistas: ['Busca el verbo que quiere decir llegar.'] },
    },
    final: { elige: 'Para cerrar: un turista pregunta por la biblioteca, que está al frente del banco. ¿Qué le dices?', opciones: [
      no('«Go to the bookshop, it is next to the bank»', 'La «bookshop» vende; además, «next to» es al lado, no al frente.'),
      si('«Go straight on. The library is opposite the bank.»'),
      no('«Turn left. The library is between the bank»', '«Between» necesita dos lugares, y aquí solo hay uno.'),
    ], bien: 'Lugares, cómo ubicarlos y cómo llegar: ya te mueves por un pueblo en inglés.' },
    nota: '«Drugstore» es más de Estados Unidos y «bookshop» de Inglaterra (allá también «bookstore»). Las pronunciaciones son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-verbos-1.js
// Clase con tutor de icf-en-verbos-1 (presente simple: sujeto y verbo, la -s, do/does, frecuencia y deducir con horas).
// Errores de hispanohablante: quitar el sujeto, olvidar la -s, «Does she walks?», «She don't», «isn't cook» y doble negación.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-1'] = {
    saludo: 'Hoy vas a contar en inglés lo que la gente hace todos los días: la famosa -s, «do» y «does», y qué tan seguido pasa algo. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    pasos: {
      0: q('En «Samuel swims every day», ¿cuál es la palabra de la acción?', [
        no('«Samuel»', 'Samuel es quien la hace. Pregúntate: ¿qué hace Samuel?'),
        si('«swims»'),
        no('«every day»', 'Eso dice cuándo pasa, no qué pasa.'),
      ], 'Esa palabra es el verbo. Mira otros.'),
      1: q('En español decimos «llueve» sin sujeto. ¿Cómo crees que lo dice el inglés?', [
        no('«Rains»', 'En inglés el sujeto no se quita nunca, ni con la lluvia. ¿Qué palabrita le pondrías?'),
        si('«It rains»'),
        no('«Is rain»', 'Lluvia no «es»: llueve, es una acción. Y también le falta el sujeto.'),
      ]),
      2: { pistas: ['Busca en cada línea qué se hace.'] },
      3: q('«My parents» son tus papás. ¿Con qué pronombre los cambias?', [
        no('«he», porque mi papá es hombre', 'Tu papá solo sería «he», pero son dos personas. ¿Qué pronombre es para varios?'),
        si('«they»'),
        no('«we»', '«We» te incluye a ti. ¿Tú eres uno de tus papás?'),
      ]),
      4: { antes: [{ solo: 'cero', di: 'Cuenta primero: ¿uno o varios? Si es uno, ¿hombre, mujer o cosa? Un bus es una cosa.' }] },
      5: q('«Go to bed» suena a «ir a la cama». ¿Qué quiere decir?', [
        no('Hacer la cama', 'Hacer la cama es otra cosa: «make the bed». Esto pasa al final del día.'),
        si('Acostarse'),
        no('Levantarse', 'Es lo contrario: levantarse es «get up».'),
      ]),
      6: q('«My neighbour has a fish shop.» ¿Quién tiene la pescadería?', [
        no('Mi hijo', 'Hijo es «son». «Neighbour» vive en la casa de al lado.'),
        si('Mi vecino'),
        no('Mi esposa', 'Esposa es «wife». Piensa en quien vive cerca de ti.'),
      ]),
      7: { pistas: ['En cada línea busca la acción y la persona.'] },
      8: q('Para contar lo que haces todos los días, ¿cómo crees que cambia el verbo con «I», «we» o «they»?', [
        no('Lleva una -s', 'La -s es solo para un grupo de sujetos, y no es este.'),
        si('No cambia: va igual'),
        no('Lleva -ing', 'El -ing es para lo que está pasando ahora mismo, no para costumbres.'),
      ]),
      9: { pistas: ['Busca «every» o un día en plural.'] },
      10: { pistas: ['El verbo es la segunda palabra de cada oración.'] },
      11: q('«I work from eight to four.» ¿Qué dice?', [
        no('Trabajo ocho horas, desde las cuatro', 'No se cuentan horas. «From» y «to» marcan el comienzo y el final.'),
        si('Trabajo desde las ocho hasta las cuatro'),
        no('Trabajo a las ocho y a las cuatro', 'No son dos momentos sueltos: es un tramo, de una hora a otra.'),
      ]),
      12: { pistas: ['Una palabra dice primero y otra al final.'] },
      13: {
        antes: [{ elige: '«I study» es yo estudio. ¿Cómo crees que se dice «ella estudia»?', opciones: [
          no('«She study»', 'Igual que con «I» no puede ser: con él o ella el verbo cambia un poco.'),
          no('«She studys»', 'Casi: la -s sí va, pero «study» termina en consonante y «y». Esa «y» cambia.'),
          si('«She studies»'),
        ], bien: 'Mira la regla de la -s.' }],
        despues: [{ vamos: 13, otra: 'Piensa en la -s como un sello que solo reciben los que van solos y no son ni tú ni yo: él, ella o una cosa. A los demás no se les pone.' }],
      },
      14: { pistas: ['Mira cuántos hacen la acción y si el verbo lleva -s.'] },
      15: q('«Wash» termina en «sh». ¿Cómo queda con «she»?', [
        no('«washs»', 'Dilo en voz alta: se traba. Tras «sh» se mete una vocal para que suene.'),
        si('«washes»'),
        no('«wash», sin cambio', 'Con «she» siempre hay marca. Solo falta saber cuál.'),
      ]),
      16: { pistas: ['Mira cómo termina cada verbo y aplica su regla.'] },
      17: q('¿Con qué sujeto va «teaches»?', [
        no('Con «they»', 'Con varios el verbo va sin marca. «Teaches» tiene una.'),
        si('Con «he»'),
        no('Con «I»', 'Con «I» el verbo va solo, sin -s ni -es.'),
      ]),
      18: { pistas: ['Mira solo la terminación de cada forma.'] },
      19: {
        antes: [{ elige: '«My aunt ___ the bus every day.» ¿Cuál va: «take», «takes» o «taking»?', opciones: [
          no('«take»', 'Tu tía es una sola mujer, como «she». ¿Qué marca le toca?'),
          si('«takes»'),
          no('«taking»', 'El -ing no va solo, y es para lo que pasa ahora. Esto es costumbre.'),
        ], bien: 'Primero cuenta el sujeto. Mira.' }],
        despues: [{ vamos: 19, otra: 'Como en un mostrador: primero preguntas «¿para cuántos?». Si es para uno solo (él, ella), le sirves el verbo con -s; si es para varios, sin -s.' }],
      },
      20: { pistas: ['Cuenta quién hace la acción en cada línea.'] },
      21: q('¿Cuál pregunta crees que está bien?', [
        no('«Does she dances?»', 'Ya hay una -s en «does». ¿Hace falta otra en el verbo?'),
        si('«Does she dance?»'),
        no('«Do she dance?»', 'Con «she» la palabra de ayuda también cambia.'),
      ]),
      22: { pistas: ['Mira el sujeto y si la oración pregunta o niega.'] },
      23: { antes: [{ solo: 'cero', di: 'Si te preguntan con «Do you…?», contestas con «I do» o «I don\'t». Si es tu hermano, «he does» o «he doesn\'t».' }] },
      24: q('«___ Mr. Silva play chess?» ¿Qué va al comienzo?', [
        no('«Do»', 'El señor Silva es uno solo, como «he». ¿Qué palabra le toca?'),
        si('«Does»'),
        no('«Is»', '«Is» va con descripciones, no con un verbo de acción como «play».'),
      ]),
      25: { pistas: ['Mira el sujeto de cada una y decide cuál palabra le toca.'] },
      26: {
        antes: [{ elige: 'Quieres decir «Lina no cocina». ¿Cuál está bien?', opciones: [
          no('«Lina isn\'t cook»', 'Es mezclar el «ser» con una acción. Para negar acciones hay otra palabra.'),
          no('«Lina don\'t cook»', 'Lina es una sola mujer. ¿Esa forma va con ella?'),
          si('«Lina doesn\'t cook»'),
        ], bien: 'Mira la negación.' }],
        despues: [{ vamos: 26, otra: '«Does» y «doesn\'t» son como una mochila que carga la -s: si la mochila ya la lleva, el verbo camina liviano, sin -s.' }],
      },
      27: { pistas: ['Dos preguntan y dos niegan. Cuenta el sujeto de cada una.'] },
      28: q('«Does Paola sell cheese?» Ella sí vende. ¿Qué respondes en corto?', [
        no('«Yes, she sells»', 'La respuesta corta no repite el verbo de la acción: repite la palabra de ayuda.'),
        si('«Yes, she does»'),
        no('«Yes, she is»', '«Is» respondería una pregunta con «Is». Esta empezó con «Does».'),
      ]),
      29: { pistas: ['La respuesta repite la palabra de ayuda de la pregunta.'] },
      30: q('«I never eat fish.» ¿Cuántas veces comes pescado?', [
        no('A veces', 'A veces sería «sometimes». «Never» es más fuerte.'),
        si('Ninguna vez'),
        no('Siempre', 'Siempre es «always». Este es lo contrario.'),
      ]),
      31: { pistas: ['Una es todos los días, otra de vez en cuando y otra ninguna vez.'] },
      32: q('Lina come fruta cinco días de siete. ¿Qué palabra usas?', [
        no('«always»', 'Esa es para los siete días. Le faltan dos.'),
        si('«usually»'),
        no('«sometimes»', 'Esa es para unos pocos días. Cinco de siete es mucho más.'),
      ]),
      33: { pistas: ['Ni ninguno ni casi todos: unos pocos días.'] },
      34: q('¿Cuál está bien para decir que Iván nunca va caminando?', [
        no('«Iván doesn\'t never walk»', 'Son dos negaciones juntas. En español se usan, pero en inglés una sola basta.'),
        si('«Iván never walks»'),
        no('«Iván never walk»', '«Never» no se lleva la -s. Iván sigue siendo uno solo.'),
      ]),
      35: { pistas: ['Busca la que habla de Sara y niega.'] },
      36: q('Quieres saber dónde vive tu amiga. ¿Con qué palabra empiezas?', [
        no('«What»', 'Esa pregunta qué cosa. Tú buscas un lugar.'),
        si('«Where»'),
        no('«When»', 'Esa pregunta cuándo, un momento.'),
      ]),
      37: { pistas: ['La primera palabra dice qué se busca.'] },
      38: {
        antes: [{ elige: 'Una enfermera trabaja de 10 de la noche a 6 de la mañana. ¿Qué pasa con «She works at midnight»?', opciones: [
          no('Está escrita', 'Busca «midnight» en el texto: ¿aparece?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: la medianoche, ¿está entre las 10 de la noche y las 6?'),
        ], bien: 'Mira cómo se deduce con horas.' }],
      },
      39: { antes: [{ solo: 'cero', di: 'Pon las horas en una línea: de 7 a 12 está en clase. Luego mira dónde cae cada hora que te nombran.' }], pistas: ['¿Las 9 caen entre las 7 y las 12?'] },
      40: q('¿Cuál está bien?', [
        no('«He walk home»', 'Con «he» falta el sello de siempre.'),
        no('«She don\'t walk home»', 'Con «she» la negación cambia de forma.'),
        si('«He walks home»'),
      ]),
      41: { pistas: ['Mira el sujeto de cada una y la forma que lo sigue.'] },
      42: q('«Paula ___ English on Mondays.» ¿Qué va?', [
        no('«study»', 'Paula es una sola: le falta el sello del verbo.'),
        si('«studies»'),
        no('«studying»', 'El -ing no va solo, y «on Mondays» es una costumbre.'),
      ]),
      43: { pistas: ['«My friends» son varias personas.'] },
      44: { pistas: ['«My father» es uno; «go» termina en «o».'] },
    },
    final: { elige: 'Para cerrar: tu hermana va al colegio en bus casi todos los días y nunca camina. ¿Cuál lo dice bien?', opciones: [
      no('«She usually go by bus and she doesn\'t never walk»', 'Le falta la marca a «go», y sobra una negación con «never».'),
      si('«She usually goes by bus and she never walks»'),
      no('«She always goes by bus and she don\'t walk»', '«Always» es todos los días, y con «she» la negación es otra.'),
    ], bien: 'Sujeto, la -s, «does» y la frecuencia: ya cuentas una rutina en inglés.' },
    nota: '«Neighbour» es la forma británica; en Estados Unidos se escribe «neighbor». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-verbos-2.js
// Clase con tutor de icf-en-verbos-2 (presente continuo: am/is/are + -ing, negar, preguntar, ahora o costumbre).
// Errores de hispanohablante: «She singing» sin «is», «Do you dancing?», «I am like it», «makeing», «siting».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-2'] = {
    saludo: 'Hoy vas a contar en inglés lo que está pasando ahora mismo y a separarlo de lo que pasa siempre. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«Tomo café» y «estoy tomando café». ¿Crees que en inglés también son dos formas distintas?', [
        no('No, en inglés se dice igual', 'En español ya cambia la forma según si es costumbre o es ahora. ¿Por qué el inglés no lo marcaría?'),
        si('Sí: una para costumbre y otra para ahora'),
        no('Sí, pero solo cambia la palabra de tiempo', 'La palabra de tiempo ayuda, pero el verbo también cambia de forma.'),
      ], 'Mira la diferencia.'),
      1: { pistas: ['Busca la forma del verbo y la palabra de tiempo.'] },
      2: q('«My brother and I ___.» ¿Qué forma de «to be» va?', [
        no('«am», porque está «I» al lado', 'No mires solo la palabra más cercana: el sujeto completo es tu hermano y tú.'),
        si('«are»'),
        no('«is», porque es mi hermano', 'Tu hermano solo sería «is», pero estás tú también. ¿Cuántos son?'),
      ]),
      3: { pistas: ['Cuenta el sujeto de cada una antes de decidir.'] },
      4: q('«Dad is fixing the bicycle.» ¿Qué hace papá?', [
        no('Pinta la bicicleta', 'Pintar es «paint». «Fix» tiene que ver con herramientas.'),
        si('Arregla la bicicleta'),
        no('Monta en bicicleta', 'Montar es «ride». «Fix» es dejar algo funcionando otra vez.'),
      ]),
      5: q('«The baby is asleep.» ¿Cómo está el bebé?', [
        no('Despierto', 'Es lo contrario. Fíjate en la raíz «sleep», dormir.'),
        si('Dormido'),
        no('Llorando', 'Llorar es «cry». «Asleep» viene de «sleep».'),
      ]),
      6: { pistas: ['Busca el verbo de cada oración y recuerda su sentido.'] },
      7: {
        antes: [{ elige: 'Para decir «estoy cocinando», ¿qué piezas crees que necesitas?', opciones: [
          no('Solo «cooking»', 'En español tampoco basta «cocinando»: falta el «estoy». ¿Cuál es su pareja inglesa?'),
          si('«am» y «cooking»'),
          no('«do» y «cook»', '«Do» ayuda en las costumbres, no en lo que pasa ahora.'),
        ], bien: 'Son dos piezas. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un tren de dos vagones: el primero (am, is, are) dice quién va, y el segundo (verbo con -ing) dice qué está pasando. Sin uno de los dos, no arranca.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Es la misma regla de «to be»: «I» con am, una persona o cosa con is y varios con are.' }] },
      9: { pistas: ['Busca «am» o «is» antes de un verbo con -ing.'] },
      10: q('«Felipe and Nico ___ dancing.» ¿Qué va?', [
        no('«is», porque Nico va al lado', 'El verbo mira a todo el sujeto, no solo a la palabra vecina.'),
        si('«are»'),
        no('«do»', '«Do» no va con un verbo en -ing.'),
      ]),
      11: { pistas: ['Cuenta cuántos son en cada línea.'] },
      12: q('«Make» termina en «e». ¿Cómo crees que queda con -ing?', [
        no('«makeing»', 'Dilo en voz alta: la «e» no suena y estorba. ¿Qué le pasará?'),
        si('«making»'),
        no('«makking»', 'Doblar la consonante es para otros verbos cortos, como «sit». Aquí el cambio es otro.'),
      ]),
      13: { pistas: ['Una pierde la «e», otra dobla la «m» y otra no cambia.'] },
      14: {
        antes: [{ elige: '«Mónica is ___ a letter.» ¿Cuál va: «read», «reads» o «reading»?', opciones: [
          no('«read»', 'Después de «is» el verbo solo no dice que está pasando. Le falta algo.'),
          no('«reads»', 'La -s es de costumbre, y ya hay un «is». ¿Qué terminación pide «is»?'),
          si('«reading»'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un enchufe: «is» es el enchufe y solo encaja la clavija con -ing. La forma sola o con -s es de otro aparato, el de las costumbres.' }],
      },
      15: { pistas: ['Mira lo que está antes del hueco: is o are.'] },
      16: q('¿Cómo crees que se pregunta «¿está durmiendo el bebé?»?', [
        no('«Does the baby sleeping?»', '«Does» es para costumbres y no va con -ing. ¿Qué palabra ya está en la oración?'),
        si('«Is the baby sleeping?»'),
        no('«The baby is sleeping?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
      ]),
      17: { pistas: ['Las preguntas empiezan con «to be».'] },
      18: q('«She ___ studying.» Quieres decir que NO está estudiando. ¿Qué va?', [
        no('«doesn\'t»', 'Esa niega costumbres. Con -ing, la negación se pega a otra palabra.'),
        si('«isn\'t»'),
        no('«not is»', 'El «not» va después de «is», no antes.'),
      ]),
      19: { pistas: ['Cuenta el sujeto de cada línea.'] },
      20: q('«Is Sara baking?» Sí está horneando. ¿Qué respondes?', [
        no('«Yes, she does»', 'La pregunta empezó con «Is», no con «Does». ¿Qué palabra se repite?'),
        si('«Yes, she is»'),
        no('«Yes, she\'s»', 'Con «yes» la respuesta corta no se junta: va completa.'),
      ]),
      21: { pistas: ['Mira con qué palabra empieza la pregunta.'] },
      22: q('«Every day she ___.» ¿Cuál va: «runs» o «is running»?', [
        no('«is running»', '«Every day» habla de lo que se repite. ¿Esa forma es de ahora o de siempre?'),
        si('«runs»'),
        no('Las dos van igual', 'Cada palabra de tiempo pide su forma. Esta es de costumbre.'),
      ]),
      23: { pistas: ['Una pasa ahora y la otra es una costumbre.'] },
      24: {
        antes: [{ elige: '«He cooks on Mondays.» ¿En qué punto de la línea va?', opciones: [
          no('«right now»', 'No tiene «is» ni -ing. ¿Pasa en este instante?'),
          si('«usually»'),
          no('«in the past»', 'El verbo no termina en -ed. ¿Ya pasó?'),
        ], bien: 'Mira la línea.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Tres pistas: con -ed, ya pasó; con am, is o are y -ing, es ahora; solo o con -s, es costumbre.' }] },
      26: q('«She skates.» ¿Pasa ahora mismo?', [
        no('Sí, porque tiene -s', 'La -s sola es la marca de costumbre con «she». ¿Hay «is» delante?'),
        si('No: dice lo que hace en general'),
        no('Sí, porque no dice cuándo', 'Que no haya palabra de tiempo no la vuelve de ahora. Mira la forma.'),
      ]),
      27: { pistas: ['Busca la pareja de «to be» con un verbo en -ing.'] },
      28: q('Un párrafo empieza «And me?». ¿De quién habla?', [
        no('Del profesor', 'El profesor sería «my teacher». «Me» es otra persona.'),
        si('De quien escribe'),
        no('De un amigo', 'Un amigo sería «my friend». «Me» es yo.'),
      ]),
      29: { pistas: ['Mira cómo empieza cada uno: yo, otra persona o un saludo.'] },
      30: {
        antes: [{ elige: 'El texto dice que Valentina barre. Alguien dice: «Her brother is sweeping». ¿Qué cambió?', opciones: [
          no('Qué hace', 'La acción, barrer, es la misma. Mira la persona.'),
          si('Quién lo hace'),
          no('Cuándo lo hace', 'Las dos frases son de ahora. ¿Quién barre?'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 30, otra: 'Como revisar una foto del grupo: si alguien dice que tu primo tiene el balón, miras la foto y ves quién lo tiene de verdad. Esa imagen lo desmiente.' }],
      },
      31: { pistas: ['Busca la que dice qué está haciendo Mateo.'] },
      32: q('«Sit» y «stop» son cortos. ¿Cómo quedan con -ing?', [
        no('«siting» y «stoping»', 'Así la vocal sonaría larga. El inglés protege su sonido corto con un truco.'),
        si('«sitting» y «stopping»'),
        no('«sitng» y «stopng»', 'No se quita nada: se agrega -ing completo.'),
      ]),
      33: { pistas: ['Revisa la «e» final y las consonantes dobles.'] },
      34: q('Te gusta la pizza ahora mismo. ¿Cuál está bien?', [
        no('«I am liking pizza»', '«Like» es un gusto, no una acción que dure. No se pone en -ing.'),
        no('«I am like pizza»', 'Sobra el «am»: con «like» no se usa «to be».'),
        si('«I like pizza»'),
      ]),
      35: { pistas: ['Revisa que estén las dos piezas y que «to be» concuerde.'] },
      36: q('«Listen! Someone ___ the piano.» ¿Qué va?', [
        no('«plays»', '«Listen!» avisa que pasa en este instante. ¿Esa forma es de ahora?'),
        si('«is playing»'),
        no('«are playing»', '«Someone» es una sola persona.'),
      ]),
      37: { pistas: ['«At the moment» es ahora y «we» son varios.'] },
      38: { pistas: ['«Be quiet!» avisa que pasa ahora; «the children» son varios.'] },
    },
    final: { elige: 'Para cerrar: tu hermano siempre juega fútbol los sábados, pero hoy está estudiando. ¿Cuál lo dice bien?', opciones: [
      no('«He is playing football on Saturdays, but today he studies»', 'Las formas quedaron cruzadas: la costumbre lleva la -s y lo de hoy lleva «is» con -ing.'),
      si('«He plays football on Saturdays, but today he is studying»'),
      no('«He plays football on Saturdays, but today he studying»', 'Casi. A lo de hoy le falta una pieza antes del -ing.'),
    ], bien: 'Costumbre con la -s, lo de ahora con «is» y -ing: ya distingues los dos presentes.' },
    nota: '«Lie», acostarse, también es «mentir»: las dos dan «lying». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-verbos-3.js
// Clase con tutor de icf-en-verbos-3 (el pasado: was y were, -ed, irregulares, did y didn't, leer una historia).
// Antes de cada explicación el estudiante predice; los errores son los de un hispanohablante (goed, didn't went, «no» delante).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-verbos-3'] = {
    saludo: 'Hoy vas a contar lo que **ya pasó** en inglés: un paseo al campo, ayer y la semana pasada. Yo te pregunto primero y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('En «I saw her two days ago», ¿qué crees que quiere decir «ago»?', [
        no('Dentro de (dos días)', 'Fíjate en «saw»: es algo que ya viste. ¿Puede ser algo que todavía no llega?'),
        si('Hace (dos días)'),
        no('Durante (dos días)', 'No dice cuánto duró, sino cuándo fue. Piensa en el reloj mirando hacia atrás.'),
      ], 'Mira las palabras que anuncian el pasado.'),
      2: q('En una historia del campo aparece «The weather was warm». ¿De qué habla?', [
        no('Del tiempo que duró el viaje', 'En español «tiempo» sirve para las dos cosas, pero en inglés no. «Warm» es una sensación del aire.'),
        si('Del clima: estaba tibio'),
        no('De que el viaje fue aburrido', 'Aburrido es otra palabra de la lista. «Warm» habla de la temperatura, no del ánimo.'),
      ], 'Estas son las palabras del paseo.'),
      3: q('«Lose» y «look for» se parecen en la historia de un balón perdido. ¿Qué crees que es «look for»?', [
        no('Mirar hacia', '«Look» solo es mirar, pero con «for» cambia. ¿Qué haces cuando algo se te perdió?'),
        si('Buscar'),
        no('Encontrar', 'Encontrar es el final feliz. Antes de eso, ¿qué estás haciendo con los ojos y las manos?'),
      ], 'Los verbos del paseo, en su forma normal.'),
      5: q('Hoy dirías «I am at home». ¿Cómo crees que se dice «yo estaba en casa»?', [
        no('I were at home', 'Hay dos formas del pasado de «to be». Cuenta: ¿«I» es uno o son varios?'),
        si('I was at home'),
        no('I am at home yesterday', 'Una palabra de tiempo no basta: el verbo mismo tiene que cambiar a pasado.'),
      ], 'Mira con quién va cada forma.'),
      8: q('«You» puede ser una sola persona. En pasado, ¿qué crees que lleva: «you was» o «you were»?', [
        no('«You was», porque es uno', 'Contar funciona con casi todos, pero «you» tiene su propia costumbre. ¿Qué lleva hoy: «you is» o «you are»?'),
        si('«You were», siempre'),
        no('Depende de si es hombre o mujer', 'El inglés no cambia el verbo por eso. Piensa en qué forma lleva «you» en el presente.'),
      ], 'Hay un truco que conecta hoy con ayer.'),
      10: q('¿Cómo dirías «los perros no estaban adentro»?', [
        no('The dogs no were inside', 'En español el «no» va delante, pero en inglés el «not» se pega después del verbo.'),
        no('The dogs wasn\'t inside', 'La negación está bien puesta, pero cuenta: ¿cuántos perros son?'),
        si('The dogs weren\'t inside'),
      ], 'Mira las cuatro formas juntas.'),
      12: q('«Play» es jugar. ¿Cómo crees que se dice «jugó»?', [
        no('Plays', 'Esa -s es de costumbre: «she plays every day». ¿Habla de algo que ya terminó?'),
        si('Played'),
        no('Playing', 'Con -ing la acción sigue en curso. Buscas algo que ya acabó.'),
      ], 'Muchos verbos hacen lo mismo.'),
      14: q('«Stop» es parar. ¿Cómo crees que se escribe «paró»?', [
        no('Stoped', 'Suena bien, pero mira el final: consonante, vocal, consonante. Hay algo que se repite antes de la terminación.'),
        si('Stopped'),
        no('Stopt', 'Así suena, sí, pero no se escribe como suena. La terminación del pasado es la de siempre.'),
      ], 'Hay unas pocas reglas para escribir y oír la -ed.'),
      16: q('«Yesterday Mateo ___ soccer.» ¿Qué forma va?', [
        no('Play', 'La forma normal no dice que ya pasó. ¿Qué te avisa «yesterday»?'),
        no('Plays', 'La -s es de lo que se hace siempre. ¿Ayer es una costumbre?'),
        si('Played'),
      ], 'Mira cómo se descarta cada una.'),
      18: q('«Go» es ir. Muchos dicen «goed» para «fue». ¿Crees que está bien?', [
        no('Sí, todos los verbos suman -ed', 'Muchos sí, pero no todos. ¿Has oído «goed» en alguna canción o serie?'),
        si('No, «go» tiene su propio pasado'),
        no('Sí, pero solo al hablar', 'Ni al hablar ni al escribir. Algunos verbos muy comunes no siguen la regla.'),
      ], 'Estos son los que cambian a su manera.'),
      20: q('«Find» es encontrar. ¿Cuál crees que es su pasado?', [
        no('Finded', 'La regla de -ed no le sirve a este verbo. Busca una forma que cambie por dentro.'),
        si('Found'),
        no('Fand', 'Cambiar solo una vocal funciona con «drink, drank», pero este verbo cambia más.'),
      ], 'Más parejas de presente y pasado.'),
      22: q('¿«Bought» es regular o irregular?', [
        no('Regular, porque termina en «t»', 'Los regulares terminan en una letra fija, y no es esa. ¿Se parece «bought» a «buy» más una terminación?'),
        si('Irregular'),
        no('No es pasado', '«Bought» sí es pasado: compró. La pregunta es si siguió la regla para llegar ahí.'),
      ], 'Mira cómo se clasifica uno por uno.'),
      24: q('«She gave me a book», sin palabra de tiempo. ¿Cuándo pasó?', [
        no('Pasa ahora mismo', 'Para «ahora mismo» haría falta «is» y -ing. ¿Ves algo de eso?'),
        no('Lo hace siempre', 'Para costumbre sería «gives», con -s. Mira bien la forma del verbo.'),
        si('Ya pasó'),
      ], 'Ubiquemos todo en la línea del tiempo.'),
      26: q('Para preguntar «¿dormiste?», ¿cuál crees que va?', [
        no('You slept?', 'Así se pregunta en español, solo con el tono. En inglés hace falta una palabra que abra la pregunta.'),
        si('Did you sleep?'),
        no('Did you slept?', 'Vas bien con la palabra de adelante, pero ¿hace falta marcar el pasado dos veces?'),
      ], 'Una sola palabrita lleva el pasado.'),
      28: {
        antes: [{ elige: '¿Cómo dirías «no encontramos el balón»?', opciones: [
          no('We didn\'t found the ball', 'La negación ya está y ya marca el pasado. ¿Necesita el verbo marcarlo otra vez?'),
          no('We no found the ball', 'Ese «no» delante es la costumbre del español. En inglés la negación pide su ayudante.'),
          si('We didn\'t find the ball'),
        ], bien: 'Míralo en la historia.' }],
        despues: [{ vamos: 28, otra: 'Piensa en una mochila que solo carga una cosa: si «did» ya lleva el pasado, el verbo va con las manos vacías, en su forma normal.' }],
      },
      29: { antes: [{ solo: 'cero', di: 'Truco: busca «did» o su negación. Si aparece, el verbo que sigue va **sin** -ed y sin cambiar.' }], pistas: ['Revisa el verbo que va justo después de «did».', 'Si ese verbo ya está en pasado, la oración marca el pasado dos veces.'] },
      30: q('En «We arrived at the farm and I took photos», ¿qué tienen de distinto los dos verbos?', [
        no('Nada: los dos suman -ed', 'Mira el segundo: ¿termina en -ed? ¿Se parece a «take»?'),
        si('Uno suma -ed y el otro cambia'),
        no('Uno es pasado y el otro presente', 'Los dos cuentan lo que ya pasó en el paseo. La diferencia está en cómo llegaron al pasado.'),
      ], 'En una historia se mezclan.'),
      32: q('Una historia dice «In the evening we ate fish» y luego «In the morning we packed». ¿Qué pasó primero?', [
        no('Comer pescado, porque se lee primero', 'El orden del texto no siempre es el orden de los hechos. ¿Qué parte del día llega antes?'),
        si('Empacar'),
        no('No se puede saber', 'Sí se puede: las palabras de tiempo lo dicen. ¿Cuál es antes, «morning» o «evening»?'),
      ], 'Las palabras de tiempo ordenan la historia.'),
      34: {
        antes: [{ elige: 'Una niña compartió la mitad de su comida con un amigo. La historia no dice «kind». ¿Se puede decir que fue amable?', opciones: [
          no('No, porque no está escrito', 'No todo lo que se sabe está escrito. ¿Qué te dicen sus acciones de ella?'),
          si('Sí, se deduce de lo que hizo'),
          no('Sí, porque está escrito', 'Busca la palabra «kind» en la historia: no aparece. Entonces, ¿de dónde sale?'),
        ], bien: 'Hay tres casos. Míralos.' }],
        despues: [{ vamos: 34, otra: 'Como un detective: si ves huellas de barro en el piso, nadie te dijo que alguien entró, pero lo deduces. Si no hay nada, no puedes afirmarlo.' }],
      },
      36: q('Te preguntan qué pasó en la historia, EXCEPT. ¿Qué buscas?', [
        no('Lo que más se repite', 'EXCEPT pide lo contrario de lo común. ¿Qué frase se queda sin lugar en el texto?'),
        si('La frase que no está en ningún párrafo'),
        no('Lo que pasó al final', 'El orden no importa aquí. Ata cada opción a su párrafo y mira cuál sobra.'),
      ], 'Así se hace, párrafo por párrafo.'),
      38: q('¿Cuál de estas oraciones está bien escrita?', [
        no('Did she came?', 'Tras «did» el verbo vuelve a su forma normal. ¿Está así aquí?'),
        no('They was late', 'Mira el sujeto: ¿es uno o son varios?'),
        si('We were hungry'),
      ], 'Estos son los tropiezos más comunes.'),
      40: q('«Last year we ___ to the sea.» ¿Qué palabra decide la respuesta?', [
        no('«We», el sujeto', 'En pasado la forma es igual para todos. ¿Qué parte de la oración dice cuándo pasó?'),
        si('«Last year»'),
        no('«The sea», el lugar', 'El lugar no cambia el verbo. Busca la que dice cuándo.'),
      ], 'Mira cómo se descartan las opciones.'),
      41: { pistas: ['Es una pregunta en pasado: ¿qué palabra la abre?', 'Fíjate en «see»: no cambió. Eso pasa solo con un ayudante.'] },
    },
    final: { elige: 'Para cerrar: «___ your brother call you yesterday? No, he ___.» ¿Qué va en los dos huecos?', opciones: [
      no('Was / wasn\'t', 'Esas son del verbo «to be». Aquí ya hay otro verbo, «call». ¿Qué ayudante pide?'),
      si('Did / didn\'t'),
      no('Did / didn\'t called', 'El ayudante ya marca el pasado. ¿Hace falta repetirlo en el verbo?'),
    ], bien: 'Was y were, -ed, irregulares y did: ya cuentas el pasado.' },
    nota: 'Los sonidos de la -ed se escribieron como suenan en español («jelpt», «uónted»): son aproximados.',
  };
})();
;
//#archivo js/tutor-icf-en-vocabulario-1.js
// Clase con tutor de icf-en-vocabulario-1 (contexto, la palabra que encaja, parejas de palabras, partículas y falsos amigos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-1'] = {
    saludo: 'Hoy vas a escoger la palabra justa en inglés sin diccionario: mirando lo que la rodea y desconfiando de las que se parecen al español.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«I drink milk from a glass» y «The window is made of glass». ¿Qué pasa con «glass»?', [
        no('Significa lo mismo en las dos', 'Tomar leche de una ventana sería raro. ¿Qué cosa sostienes al tomar leche?'),
        si('Cambia de sentido: vaso en una y vidrio en otra'),
        no('Una de las dos frases está mal escrita', 'Las dos son correctas. En español también pasa: «banco» para sentarse y para guardar plata.'),
      ], 'Las palabras de alrededor deciden. Mira.'),
      2: {
        antes: [{ elige: '«It was raining, so I took my ___.» ¿Qué encaja?', opciones: [
          no('sunglasses', 'Mira lo que va antes: «raining». ¿Para qué sirven unas gafas de sol con lluvia?'),
          si('umbrella'),
          no('sing', 'Fíjate en «my»: después va una cosa tuya. ¿«Mi cantar» suena bien?'),
        ], bien: 'Mira cómo se revisan sentido y gramática.' }],
        despues: [{ vamos: 2, otra: 'Es como una pieza de rompecabezas: tiene que tener el dibujo correcto y también la forma de los bordes. Sentido es el dibujo; gramática, el borde.' }],
      },
      3: { pistas: ['Si algo está muy caliente, ¿qué haces antes de comerlo?', 'Busca una acción que tenga que ver con el tiempo, un minuto.'] },
      4: q('Quieres decir «hacer la tarea». ¿Cómo va en inglés?', [
        no('«make my homework»', 'En español todo es «hacer», pero en inglés «make» es para crear algo nuevo, como un pastel. ¿La tarea se fabrica o se realiza?'),
        si('«do my homework»'),
        no('Las dos valen igual', 'Un hablante nativo nota la diferencia de inmediato. Algunas palabras tienen su compañía fija.'),
      ], 'En inglés, cada verbo tiene su compañía.'),
      5: { antes: [{ solo: 'cero', di: 'Truco: «say» va con lo que se dice («say hello») y «tell» va con **a quién** se le dice («tell me»).' }] },
      6: q('«My grandmother looks after my little brother.» ¿Qué hace la abuela?', [
        no('Lo mira por detrás', 'Es traducir pieza por pieza: «look» y «after». Juntos dicen otra cosa. ¿Qué hace una abuela con un niño pequeño?'),
        si('Lo cuida'),
        no('Lo busca', 'Buscar sería «look for». Aquí la partícula es otra y cambia el sentido.'),
      ], 'La partícula manda. Mira.'),
      7: { pistas: ['No encuentra las llaves: ¿qué está haciendo?', 'Recuerda los verbos con partícula que acabas de ver.'] },
      8: {
        antes: [{ elige: '«Actually, I don\'t like coffee.» ¿Qué significa «actually»?', opciones: [
          no('Actualmente', 'Se parece al español, pero aquí es un falso amigo. ¿Tiene sentido «actualmente no me gusta el café» como corrección?'),
          si('En realidad'),
          no('Activamente', 'Ni la forma ni el sentido cuadran. La frase corrige algo que el otro creía.'),
        ], bien: 'Hay más disfrazadas. Mira.' }],
        despues: [{ vamos: 8, otra: 'Son como gemelos que no son la misma persona: se parecen por fuera, pero cada uno tiene su nombre. Si el sentido no encaja, desconfía del parecido.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Embarrassed» parece «embarazada», pero no tiene nada que ver con bebés. Piensa en lo que se siente al olvidar un nombre.' }] },
      10: q('«We missed the bus, so we ___ a taxi.» ¿Qué verbo encaja?', [
        no('missed', 'Esa palabra ya está antes en la oración. Copiar una palabra del texto no la hace correcta.'),
        no('made', '«Make» es fabricar. ¿Alguien fabrica un taxi para ir a casa?'),
        si('took'),
      ], 'Mira cómo el examen pone cada trampa.'),
      12: { pistas: ['Le ofrecieron un trabajo y luego hay un «but». ¿Lo aceptó?', 'Recuerda «turn down» del paso de las partículas.'] },
    },
    final: { elige: 'Para cerrar: «I was so ___ when I fell in front of the whole class.» ¿Qué completa?', opciones: [
      no('pregnant', 'Esa sería la palabra para «embarazada». ¿Tiene que ver con caerse en clase?'),
      si('embarrassed'),
      no('excited', 'Emocionado es una alegría. ¿Te alegra caerte frente a todos?'),
      no('library', 'Además del sentido, mira la gramática: después de «so» va cómo te sientes, no un lugar.'),
    ], bien: 'Contexto, compañía, partícula y desconfianza del parecido: así se escoge la palabra.' },
    nota: 'Las parejas como «make» y «do» tienen excepciones; aquí van las más comunes.',
  };
})();
;
//#archivo js/tutor-icf-en-vocabulario-2.js
// Clase con tutor de icf-en-vocabulario-2 (clases de palabras, familias por el final, prefijos, -ed o -ing y conectores).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-vocabulario-2'] = {
    saludo: 'Hoy vas a ver que el final de una palabra en inglés te dice qué clase es, y que un conector decide si dos ideas chocan o se suman.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En «The music is loud», ¿qué hace la palabra «loud»?', [
        no('Nombra una cosa', 'La cosa ya está nombrada: «music». ¿«Loud» es otra cosa o dice algo de ella?'),
        si('Dice cómo es la música'),
        no('Es una acción', 'La acción de la frase es «is». ¿Se puede «loud» algo, como se puede «play»?'),
      ], 'Hay cuatro clases que se usan todo el tiempo. Mira.'),
      2: {
        antes: [{ elige: '«care» es cuidado. Si alguien maneja «con cuidado», ¿qué palabra usas?', opciones: [
          no('careful', 'Esa dice cómo es una persona: «a careful driver». Aquí preguntas cómo se hace la acción.'),
          si('carefully'),
          no('caretion', 'Ese final forma cosas, no maneras, y esa palabra ni existe. ¿Qué final dice cómo se hace algo?'),
        ], bien: 'Mira qué dice cada final.' }],
        despues: [{ vamos: 2, otra: 'Los finales son como uniformes: por la camiseta sabes de qué equipo es el jugador. «-ly» es el uniforme de los que dicen cómo se hace algo.' }],
      },
      3: { pistas: ['Pregúntate: ¿la palabra dice cómo es él o cómo maneja?', 'Busca el final que viste para «cómo se hace».'] },
      4: q('La película no te gustó: te dio sueño. ¿Qué dices?', [
        no('«I am boring»', 'Así dices que tú aburres a los demás. ¿Eres tú el que causa el aburrimiento?'),
        si('«I am bored» y «The film is boring»'),
        no('«The film is bored»', 'Una película no siente nada. El final que dice «siente» va con personas.'),
      ], 'Mira los prefijos y los finales -ed e -ing.'),
      5: { antes: [{ solo: 'cero', di: 'Regla corta: **-ed** es como se siente alguien; **-ing** es lo que causa ese sentimiento. Una noticia no siente: causa.' }] },
      6: q('«It was raining. ___, we went to the beach.» ¿Qué conector va?', [
        no('Therefore', '¿La lluvia es la razón para ir a la playa? «Therefore» presenta un resultado esperado.'),
        no('Moreover', '«Moreover» suma algo del mismo lado. ¿Ir a la playa va en la misma dirección que la lluvia?'),
        si('However'),
      ], 'Cada conector hace un trabajo distinto.'),
      7: { pistas: ['¿Pequeño y cómodo van en la misma dirección o chocan?', 'Busca el conector de contraste que viste.'] },
      8: {
        antes: [{ elige: '«She studied a lot. ___, she passed the exam.» ¿Qué conector va?', opciones: [
          no('However', 'Suena bien, pero «however» anuncia una sorpresa. ¿Te sorprende que pase quien estudió?'),
          si('Therefore'),
          no('Although', '«Although» une dos ideas que chocan en una sola oración. ¿Estudiar y pasar chocan?'),
        ], bien: 'Mira cómo un conector cambia la lógica.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una carretera: «therefore» sigue derecho, hacia lo que se esperaba; «however» es una curva, un giro que no se esperaba. Antes de escoger, mira si el camino gira.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿lo segundo se esperaba después de lo primero? Si sí, es un resultado; si no, es una sorpresa.' }] },
      10: q('«She is very ___. She always smiles.» Las opciones son friend, friendship, unfriendly y friendly. ¿Cuál?', [
        no('friend', 'Después de «very» va cómo es alguien, no una cosa. ¿Se puede ser «muy amigo» con esa palabra en inglés?'),
        no('unfriendly', 'La clase está bien, pero «un-» voltea el sentido. ¿Alguien que siempre sonríe es antipático?'),
        si('friendly'),
        no('friendship', 'El final «-ship» nombra una cosa, la amistad. Después de «very» no va una cosa.'),
      ], 'Primero la clase, luego el sentido. Mira.'),
      12: { pistas: ['«Although» pide algo que choque con «delicious».', '¿Cómo esperarías que no estuviera una sopa rica?'] },
    },
    final: { elige: 'Para cerrar: «The trip was long. ___, the children were not ___.» ¿Qué pareja completa?', opciones: [
      no('Therefore / bored', 'Si fue un viaje largo, lo esperado sería aburrirse. ¿Decir «por eso no se aburrieron» tiene lógica?'),
      si('However / bored'),
      no('However / boring', 'El conector va bien, pero los niños sienten, no causan. Revisa el final.'),
      no('Moreover / boringly', 'Ese conector suma del mismo lado y después de «were» no va un «cómo se hace».'),
    ], bien: 'Clase de palabra, final y conector: cada pista dice qué va en el hueco.' },
    nota: 'Los finales son una guía: hay palabras como «friendly», que termina en -ly y es adjetivo, no adverbio.',
  };
})();
;
//#archivo js/tutor-icf-lc-argumento-1.js
// Clase con tutor de icf-lc-argumento-1 (tesis, tema, razones, objeción y respuesta, premisas y tesis al final).
// Antes de cada explicación, el estudiante predice qué parte de un argumento es cada oración.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-1'] = {
    saludo: 'Hoy vas a ver el esqueleto de un argumento: qué se defiende y con qué se sostiene. Es lo mismo que haces cuando pides permiso para salir. Yo pregunto y tú lo armas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Le pides a tu mamá ir al paseo: «Ya hice las tareas y vuelvo antes de las seis». ¿Qué quieres que ella acepte?', [
        no('Que ya hiciste las tareas', 'Eso lo dices para algo, no es lo que buscas. ¿Para qué le cuentas lo de las tareas?'),
        no('Que vuelves a las seis', 'Esa también es una de las cosas que das para convencerla. ¿Qué es lo que pides?'),
        si('Que te deje ir al paseo'),
      ], 'Eso que se quiere lograr tiene nombre. Mira.'),
      2: q('¿Cuál de estas es una tesis?', [
        no('«El reciclaje en el colegio»', 'Eso dice de qué se habla, pero no afirma nada. ¿Alguien podría decir «no estoy de acuerdo» con eso?'),
        no('«El colegio tiene tres canecas»', 'Eso se cuenta y se comprueba contando. ¿Hay algo que discutir?'),
        si('«El colegio debería separar la basura»'),
      ], 'Hay una prueba sencilla para reconocerla.'),
      1: { antes: [{ solo: 'cero', di: 'La tesis es lo que se **pide** o se **defiende**. Las razones responden «¿por qué?». Busca la oración que pide algo.' }] },
      4: {
        antes: [{ elige: 'Tesis: «Hay que cerrar la calle los domingos para jugar». ¿Cuál NO es una razón?', opciones: [
          no('«Los niños no tienen dónde jugar»', 'Prueba: «Hay que cerrarla porque los niños no tienen dónde jugar». ¿Suena bien?'),
          si('«La calle es la número 12»'),
          no('«En otro barrio funcionó»', 'Prueba unirla con «porque». ¿Que haya funcionado en otra parte apoya la idea?'),
        ], bien: 'Una razón responde «¿por qué?».' }],
        despues: [{ vamos: 4, otra: 'Piensa en una mesa: la tesis es el tablero y las razones son las patas. El color del mantel no sostiene nada, aunque esté encima.' }],
      },
      5: { pistas: ['Une cada oración con la tesis usando «porque» y escucha si suena.', 'Las puertas y el calendario no dicen por qué abrir el sábado.'] },
      6: q('Propones una huerta en el colegio. ¿Por qué conviene nombrar lo que diría alguien que no está de acuerdo?', [
        no('Para darle la razón y cambiar de idea', 'Nombrar una objeción no es rendirse. ¿Qué pasa si la contestas bien?'),
        si('Para contestarla y que la propuesta quede más firme'),
        no('No conviene: debilita la propuesta', 'Si nadie la nombra, el que no está de acuerdo igual la piensa. ¿Quién gana si ya tienes la respuesta?'),
      ], 'Mira cómo se hace con tres palabras.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «conviene» propone, «dirán» trae lo que piensa otro y «sin embargo» le contesta.' }] },
      8: { pistas: ['Empieza por lo que el texto pide: esa es la tesis.', 'Luego busca la voz contraria y la oración que le contesta.'] },
      9: {
        antes: [{ elige: '«El río se desborda cada invierno. Las casas están en la orilla. Por eso, hay que reubicar a las familias». ¿Dónde está la tesis?', opciones: [
          no('En la primera oración, porque la tesis siempre va primero', 'No siempre. ¿La primera pide algo o da un dato?'),
          si('En la última'),
          no('En la segunda', 'Esa dice dónde están las casas. ¿Pide algo que se pueda discutir?'),
        ], bien: 'Mira cómo la anuncia «por eso».' }],
        despues: [{ vamos: 9, otra: 'Es como un detective que reúne pistas y al final dice quién fue. Las pistas son las premisas; el «fue él» es la tesis, aunque llegue de último.' }],
      },
      10: { pistas: ['Busca un verbo que pida: «debería», «hay que», «conviene».', 'Las demás oraciones dan datos que la apoyan.'] },
      11: { pistas: ['Pregúntale a cada oración: ¿a cuál de las otras estás sosteniendo?', 'La tesis es la única a la que todas apuntan.'] },
      12: q('Te preguntan «¿cuál es la tesis?» de un texto sobre los parques. ¿Qué opción es la trampa más común?', [
        no('La que pide algo y se puede discutir', 'Esa es justo lo que buscas. La trampa se le parece, pero no pide nada.'),
        si('La que solo dice el tema: «los parques del barrio»'),
        no('La más larga', 'El largo no es la trampa típica. Piensa qué se confunde con la tesis.'),
      ], 'Así se resuelve en el examen.'),
      14: { pistas: ['Busca la oración que dice «hay que».', '«Aunque sea bonito» le reconoce algo al otro lado: no es la tesis.'] },
    },
    final: { elige: 'Para cerrar: «Muchos estudiantes llegan sin desayunar. Les cuesta concentrarse. El colegio debería dar desayuno». ¿Cuál es la tesis y qué hacen las otras?', opciones: [
      no('La tesis es «llegan sin desayunar»; las otras la explican', 'Esa es un dato. ¿Pide algo que se pueda discutir?'),
      si('La tesis es dar desayuno; las otras dos son las razones'),
      no('La tesis es el desayuno; no hay razones', '«El desayuno» es el tema. Y las otras dos sí responden «¿por qué?».'),
    ], bien: 'Tesis que se defiende y premisas que la sostienen: ya ves el esqueleto.' },
    nota: 'Aquí razones y premisas se tratan como lo mismo; en lógica formal hay diferencias que no hacen falta para leer.',
  };
})();
;
//#archivo js/tutor-icf-lc-argumento-2.js
// Clase con tutor de icf-lc-argumento-2 (pesar un argumento: razones firmes y débiles, fortalecer y debilitar, otra causa,
// generalizar de pocos casos, dato, ejemplo, imagen y autoridad). Antes de cada explicación, el estudiante predice qué pesa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-2'] = {
    saludo: 'Hoy vas a pesar argumentos: qué razones sostienen de verdad y qué dato hace que una idea se tambalee. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tesis: «Esta tienda es la más barata del barrio». ¿Cuál razón te convence más?', [
        no('«Me lo dijo el dueño»', 'Piensa: ¿al dueño le conviene que creas eso? Una razón pesa menos si quien la da gana algo.'),
        si('«Comparé diez productos y aquí costaban menos»'),
        no('Las dos pesan igual', 'Una se puede comprobar y la otra no. ¿Cuál revisarías tú mismo si quisieras?'),
      ], 'Un argumento es como una mesa: unas patas sostienen más que otras.'),
      2: {
        antes: [{ elige: 'Tesis: «Leer de noche ayuda a dormir». Te cuentan que quienes leyeron también apagaron el celular. ¿Qué le pasa a la tesis?', opciones: [
          no('Se hace más firme', 'Pregúntate: si durmieron mejor, ¿fue por el libro o por algo más que hicieron?'),
          si('Se debilita: quizá fue el celular'),
          no('Nada: el celular no tiene que ver', 'Las pantallas también cambian el sueño. ¿Puede haber otra explicación?'),
        ], bien: 'Un dato nuevo cambia cuánto crees. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como cuando alguien jura que su amuleto le hizo ganar el partido, y luego ves que también entrenó toda la semana. El amuleto ya no explica tanto.' }],
      },
      3: { pistas: ['Pregúntate si algo distinto del semáforo pudo bajar los choques.', 'Si la avenida estaba cerrada, ¿habría tantos carros para chocar?'] },
      4: { antes: [{ solo: 'cero', di: 'Primero busca la tesis: lo que se pide. Después mira qué oraciones dicen por qué, y cuál solo cuenta un gusto personal.' }] },
      5: q('Tres vecinos tuyos madrugan y son alegres. ¿Qué puedes concluir?', [
        no('Que todo el que madruga es alegre', 'Viste tres casos. ¿Conoces a todos los que madrugan en el mundo?'),
        si('Que esos tres madrugan y son alegres'),
        no('Que madrugar da alegría', 'Eso pone una causa que nadie probó. ¿Y si son alegres por otra cosa y además madrugan?'),
      ], 'La conclusión no puede ser más grande que la prueba.'),
      6: { pistas: ['Busca palabras que lleguen más lejos de lo visto: «todos», «siempre».', 'Una de las tres dice justo lo que pasó en los dos colegios.'] },
      7: q('«El agua es como la paciencia: se acaba». ¿Eso prueba que hay que ahorrar agua?', [
        no('Sí, porque es una comparación muy clara', 'Que se entienda fácil no la vuelve prueba. ¿Contó algo o solo te hizo ver?'),
        si('No: hace ver la idea, pero no la prueba'),
        no('Sí, porque todos lo saben', 'Que algo suene sabido no lo prueba. ¿Hay algún conteo o caso ahí?'),
      ], 'No todo lo que convence prueba. Mira cuatro maneras.'),
      8: { antes: [{ solo: 'cero', di: 'Un número o un conteo es un **dato**; un caso de una persona es un **ejemplo**; un «es como» es una **imagen**.' }] },
      9: {
        antes: [{ elige: 'Tesis: «La música subió las notas de matemáticas». ¿Qué dato la haría MÁS firme?', opciones: [
          no('Que los de música tenían más tutorías', 'Ese dato trae otra explicación posible de las notas. ¿Eso ayuda o estorba a la música?'),
          si('Que los dos grupos tenían las mismas tutorías'),
          no('Que la profesora de música es nueva', 'Que sea nueva, ¿cambia algo de por qué subieron las notas?'),
        ], bien: 'Quitar la duda también fortalece.' }],
        despues: [{ vamos: 9, otra: 'Como en un experimento de cocina: si cambias la sal y además el horno, no sabes cuál mejoró el pan. Si solo cambiaste la sal, ya sabes a quién darle el crédito.' }],
      },
      10: { pistas: ['Busca el dato que deja al horario solo, sin otra explicación.', 'Un puente nuevo es otra causa; lo que buscas dice que nada más cambió.'] },
      11: q('«Desde que hay cámaras, bajaron los robos. Las cámaras evitan el delito». ¿Qué dato lo debilitaría?', [
        no('«Las cámaras son costosas»', 'El precio habla de cámaras, pero ¿cambia por qué bajaron los robos?'),
        si('«Ese año llegó una patrulla fija al barrio»'),
        no('«Los vecinos están contentos con las cámaras»', 'El gusto de los vecinos no explica los robos. ¿Pesa sobre la causa?'),
      ], 'Así se resuelve en el examen.'),
      12: { pistas: ['Busca otra cosa que también podría subir las notas.', 'Si los que desayunan también duermen más, ¿qué explica las notas?'] },
      13: { pistas: ['Descarta lo que no pesa y lo que va en contra.', 'Busca el dato que deja todo lo demás igual.'] },
    },
    final: { elige: 'Para cerrar: «Desde que pintaron el salón, los estudiantes se portan mejor. El color calma». ¿Qué lo debilita más?', opciones: [
      no('«El color es azul claro»', 'Saber el color no cambia la causa. ¿Pesa?'),
      no('«Todos los salones deberían pintarse»', 'Eso es otra propuesta, no un dato sobre por qué se portan mejor.'),
      si('«Ese mes también cambiaron de profesor»'),
    ], bien: 'Pesar, buscar otra causa y cuidar el alcance: ya mides la fuerza de un argumento.' },
    nota: 'Aquí «fortalecer» y «debilitar» se tratan como más o menos creíble; un dato no prueba ni tumba una tesis del todo.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-1.js
// Clase con tutor de icf-lc-bases-1 (texto, oración y párrafo; leer rápido; tema e idea principal; talla justa de un resumen;
// columnas y adornos; lo escrito frente a lo que suena cierto; la idea que hay que armar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-1'] = {
    saludo: 'Hoy vas a encontrar **de qué habla** un texto y **qué dice** de eso, con la medida justa. Yo te pregunto antes y tú lo compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 6, 7, 8] },
    pasos: {
      0: q('Ves un bloque de cuatro renglones con dos puntos seguidos adentro. ¿Cuántas oraciones tiene ese bloque?', [
        no('Cuatro: una por renglón', 'Un renglón se acaba porque se llena la hoja, no porque acabe la idea. ¿Qué marca el final de una idea?'),
        si('Dos: una por cada punto'),
        no('Una: todo el bloque', 'El bloque entero tiene su propio nombre. Adentro, ¿cuántas veces se cierra una idea?'),
      ], 'Tres palabras que vamos a usar todo el tiempo. Mira.'),
      3: q('Tienes poco tiempo para leer un texto. ¿Cómo se lee rápido sin perderse?', [
        no('Saltando palabras al azar', 'Si saltas al azar, puedes saltarte justo el dato que importa. ¿Y si en vez de palabras sueltas lees bloques?'),
        si('Por grupos de palabras, y más despacio donde se complica'),
        no('Leyendo todo igual de rápido', 'Una cifra o una palabra nueva no se lee igual que «había una vez». ¿Dónde conviene frenar?'),
      ], 'Mira el orden: título, primera oración y grupos.'),
      5: { antes: [{ solo: 'cero', di: 'Frena cuando veas un número o una palabra que no usas a diario. Lo sencillo se puede leer de corrido.' }] },
      6: q('«Los gatos duermen mucho. Cazan de noche. Buscan lugares tibios.» ¿Cuál es el tema?', [
        no('El sueño', 'Dormir sale en una oración, pero ¿cazar también es dormir? Busca lo que está en las tres.'),
        si('Los gatos'),
        no('La noche', 'La noche aparece en una sola oración. ¿De qué hablan las tres?'),
      ], 'El título lo suele avisar. Mira.'),
      9: {
        antes: [{ elige: 'Tres oraciones cuentan lo que hace la tortuga para poner huevos en la arena. ¿Qué tema tiene la medida justa?', opciones: [
          no('Los animales', 'Ahí caben perros, vacas y mil más. ¿Es un cajón del tamaño de lo que cuenta el texto?'),
          no('La arena', 'La arena es solo una parte del cuento. ¿Las tres oraciones hablan de arena?'),
          si('Los huevos de la tortuga marina'),
        ], bien: 'Ni tan grande ni tan pequeño. Mira cómo se mide.' }],
        despues: [{ vamos: 9, otra: 'Es como escoger una caja para una camisa: la de nevera es enorme, la de anillo no le cabe; buscas la que le queda justa.' }],
      },
      11: q('Ves el título «Del silencio al aplauso: el coro de Mompox». ¿Qué apuestas que cuenta el texto?', [
        no('Que el coro siempre fue famoso', '«Del silencio» dice cómo empezó. ¿Fue siempre aplaudido?'),
        si('Cómo un coro pasó de nadie oírlo a ser aplaudido'),
        no('Que en Mompox no hay ruido', 'Lee el título completo: habla de un coro, no del ruido del pueblo. ¿Qué cambio anuncia?'),
      ], 'Con el título y la ficha se apuesta. Mira.'),
      13: q('«Las abejas llevan polen de flor en flor. Sin él, muchas plantas no darían fruto.» ¿Cuál es la idea principal?', [
        no('Las abejas', 'Eso dice de qué se habla. Pero la idea principal dice algo más: ¿qué afirma el texto de ellas?'),
        si('Las abejas ayudan a que las plantas den fruto'),
        no('El polen es amarillo', 'Busca eso en el texto: ¿dónde dice de qué color es el polen?'),
      ], 'Tema e idea principal no son lo mismo. Mira.'),
      15: q('Quieres un título que diga la idea de un texto sobre una banda de pueblo. ¿Qué preguntas te ayudan a armarlo?', [
        no('¿Cuándo?, ¿a qué hora? y ¿con qué ropa?', 'Esas preguntas dan detalles. Un título con la idea no habla del horario: ¿de qué habla?'),
        si('¿Quién?, ¿qué hace? y ¿con qué efecto?'),
        no('¿Cuántas palabras?, ¿rima?, ¿es corto?', 'Eso es sobre la forma del título, no sobre lo que dice el texto. Piensa en el contenido.'),
      ], 'Mira cómo se arma con tres respuestas.'),
      18: q('¿Dónde crees que suele estar la oración que dice la idea principal?', [
        no('Siempre en el medio', 'En el medio suelen ir los ejemplos y los hechos. ¿Dónde se presenta o se recoge todo?'),
        si('Al comienzo o al final'),
        no('En cualquier lado, al azar', 'Los textos tienen un orden. ¿Dónde pondrías tú una oración que presenta o recoge todo?'),
      ], 'Mira los dos casos.'),
      19: { pistas: ['Pregúntale a cada oración: ¿hablas de un solo hecho o de todos juntos?', 'Basura, limpieza y flores son hechos sueltos. Busca la que dice qué lograron todos.'] },
      20: q('«Le tenía miedo al agua. Tragó mucha. Aprendió a flotar. Hoy nada y ya no siente miedo.» ¿Cuál sirve para todo el texto?', [
        no('«Tragó mucha agua»', 'Es un momento difícil, pero uno solo. ¿Dice algo del final?'),
        no('«Aprendió a flotar»', 'Es un avance, sí. ¿Habla del miedo del comienzo y de cómo terminó?'),
        si('La última, que vuelve al miedo del comienzo'),
      ], 'La que sirve para el comienzo y para el final. Mira.'),
      22: q('Un texto cuenta cómo varias veredas cuidan el agua. Un resumen dice «todo el país cuida el agua». ¿Qué tal?', [
        no('Justo: cubre todo', 'El texto habla de unas veredas. ¿«Todo el país» es lo mismo?'),
        no('Corto: es un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o se pasa?'),
        si('Exagera: dice más que el texto'),
      ], 'La talla justa no se queda ni se pasa. Mira.'),
      24: {
        antes: [{ elige: 'Antes de comparar resúmenes de un párrafo, ¿qué conviene hacer primero?', opciones: [
          no('Leer las opciones y elegir la más larga', 'El largo no mide si cubre el párrafo. ¿Con qué vas a comparar cada resumen?'),
          si('Decir tú de qué trata el párrafo entero'),
          no('Buscar la opción que copie más palabras', 'Copiar palabras no garantiza la talla. Un detalle copiado sigue siendo un detalle.'),
        ], bien: 'Con eso en la mano, cada resumen se mide. Mira.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una cobija: si tapa solo los pies es corta, si cubre la cama y medio cuarto es enorme; la justa tapa la cama entera.' }],
      },
      26: q('Idea: «el comedor ayudó a los niños». La oración «las sillas son azules», ¿la sostiene?', [
        no('Sí: está en el texto', 'Estar en el texto no la vuelve prueba. Si las sillas fueran verdes, ¿cambiaría la idea?'),
        si('No: solo adorna'),
        no('Sí: sin sillas no hay comedor', 'Las sillas existen, claro. Pero ¿el color prueba que el comedor ayudó?'),
      ], 'Columnas y adornos. Mira.'),
      28: q('Texto: «Las calles están más limpias y los vecinos aprendieron a separar el vidrio». Frase: «ahora ahorran dinero». ¿Está?', [
        no('Sí: limpiar ahorra', 'Puede pasar en la vida, pero ¿puedes señalar la palabra «dinero» en el texto?'),
        si('No: no se puede señalar'),
        no('Sí: se entiende entre líneas', 'Entre líneas solo cabe lo que sale a la fuerza. ¿Separar vidrio obliga a ahorrar?'),
      ], 'Regla: está solo si lo puedes señalar. Mira.'),
      30: q('Al resumir la historia de un equipo de barrio, ¿qué se puede quitar sin perder nada?', [
        no('El problema que tenían', 'Sin el problema, la solución no tiene sentido. ¿Qué parte puedes quitar y la historia se entiende igual?'),
        si('Un detalle como el color de las camisetas'),
        no('El final: cómo quedó todo', 'Una historia sin final queda en el aire. Busca algo que no cambie nada.'),
      ], 'Mira qué no puede faltar.'),
      31: { antes: [{ solo: 'cero', di: 'Prueba tapar cada oración con el dedo. Si la historia se entiende igual sin ella, esa sobra.' }] },
      32: q('«Ana aprendió a arreglar celulares. Beto aprendió carpintería. Luz aprendió a coser.» ¿Qué tienen en común?', [
        no('Arreglar celulares', 'Eso solo lo hizo Ana. ¿Qué comparten los tres?'),
        si('Los tres aprendieron un oficio'),
        no('Los tres ya ganan dinero', 'Busca el dinero en las tres oraciones. ¿Alguna lo dice?'),
      ], 'Lo común se junta sin agregar nada. Mira.'),
      34: q('«La quebrada se secó. Los peces murieron. Ahora compran agua.» Ninguna oración resume. ¿Qué haces?', [
        no('Elijo la primera: siempre es la principal', 'Aquí la primera cuenta solo el comienzo. ¿Dice algo de los peces o del agua comprada?'),
        no('Digo que no hay idea principal', 'Siempre la hay, aunque no esté escrita. ¿Qué une a las tres?'),
        si('La armo con lo que tienen en común'),
      ], 'Mira cómo se arma.'),
      36: q('Entre cuatro opciones de idea principal, una copia una frase del texto palabra por palabra. ¿Es la correcta?', [
        no('Sí: si está escrita, es la principal', 'Un detalle también está escrito igual. ¿Copiar asegura que cubra todo?'),
        si('No necesariamente: puede ser un detalle'),
        no('Sí, siempre es la que más se parece', 'La correcta puede decir lo mismo con otras palabras. ¿Qué tiene que cubrir?'),
      ], 'Mira las cuatro trampas.'),
      38: q('Pregunta del examen: ¿cuál expresa mejor la idea principal de un texto sobre una radio comunitaria? ¿Cuál descartas primero?', [
        no('La que dice lo mismo con otras palabras', 'Decirlo distinto no es un error. ¿Qué opciones se quedan cortas, se pasan o cambian de tema?'),
        si('La que habla de otro tema'),
        no('La más corta', 'El largo no dice nada. Busca primero la que ni siquiera habla de la radio.'),
      ], 'Descarta y queda la justa. Mira.'),
    },
    final: { elige: 'Para cerrar: un texto cuenta que un grupo de jóvenes pintó murales y que ahora el barrio recibe turistas. ¿Cuál es la idea principal?', opciones: [
      no('Los jóvenes usaron pintura azul', 'Eso, si estuviera, sería un adorno. ¿Cubre lo que pasó con el barrio?'),
      no('El arte salva a todos los barrios del país', 'El texto habla de un barrio. ¿«Todos los del país» es la talla justa?'),
      si('Los murales de unos jóvenes atrajeron visitantes al barrio'),
    ], bien: 'Tema, idea principal con la talla justa y apoyada en lo que se puede señalar: ya tienes la base.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En textos largos la idea puede repartirse en varios párrafos; el método de medir la talla es el mismo.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-2.js
// Clase con tutor de icf-lc-bases-2 (palabras desconocidas: pistas de contexto, signos que explican, referentes por género y
// número, significado que encaja, expresiones que no se dicen en serio y comprobar con el texto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-2'] = {
    saludo: 'Hoy vas a perderle el miedo a las palabras que no conoces: casi siempre el texto mismo te explica lo que quieren decir. Yo pregunto y tú lo buscas en la hoja.',
    salta: { repaso: [0, 1, 2, 3, 4, 14, 15] },
    pasos: {
      0: q('«La vecina compró una **totuma** para echarle agua al bebé cuando lo baña.» No conoces la palabra. ¿Qué es una totuma?', [
        no('Una comida para bebés', 'Mira para qué la usa: ¿el bebé se la come o con ella le echan algo?'),
        si('Un recipiente para echar agua'),
        no('No se puede saber sin diccionario', 'El resto de la oración ya te cuenta para qué sirve. ¿Qué cosa sirve para echar agua?'),
      ], 'Las palabras de alrededor te lo dijeron. Mira.'),
      2: q('Lees «el chulo es un ave carroñera» y no sabes qué es carroñera. ¿Qué haces?', [
        no('Dejo de leer: sin esa palabra no entiendo', 'Una palabra rara no es una pared. ¿Qué podría venir justo después?'),
        si('Sigo leyendo: la explicación suele estar al lado'),
        no('Me la salto y nunca vuelvo', 'Saltarla sin mirar alrededor puede dejarte sin el dato. Busca primero cerca.'),
      ], 'Mira qué viene después de los dos puntos.'),
      5: q('Un párrafo dice: «Los patos nadan en el juncal, es decir, un grupo apretado de juncos». ¿Qué te anuncia «es decir»?', [
        no('Que viene un ejemplo', 'Un ejemplo sería un caso, como «por ejemplo, el de mi finca». ¿Aquí dan un caso o lo dicen con otras palabras?'),
        si('Que lo anterior se va a decir con otras palabras'),
        no('Que viene algo contrario', 'Lo contrario lo anunciaría un «pero» o un «en cambio». ¿Choca lo que sigue con el juncal?'),
      ], 'Se busca en dos pasos. Mira.'),
      7: {
        antes: [{ elige: '«Su alegría fue **efímera**; en cambio, la tristeza le duró años.» ¿Qué quiere decir efímera?', opciones: [
          no('Muy grande', 'Mira lo que se le opone: «le duró años». ¿Eso habla de tamaño o de tiempo?'),
          si('Que dura poco'),
          no('Que dura para siempre', 'Eso es lo que se dice de la tristeza. «En cambio» avisa que la alegría es lo opuesto.'),
        ], bien: 'Ese «en cambio» fue la pista. Mira las demás.' }],
        despues: [{ vamos: 7, otra: 'Es como adivinar quién llegó por las huellas: una explicación es que te lo digan, un ejemplo es ver otros zapatos iguales y un contraste es saber quién no fue.' }],
      },
      9: q('«El búho es **nocturno**, como el murciélago.» ¿Qué clase de pista te da el murciélago?', [
        no('Una explicación con otras palabras', 'Una explicación diría qué es nocturno. ¿Aquí lo definen o te muestran otro animal parecido?'),
        si('Un ejemplo de algo parecido'),
        no('Un contraste', 'Un contraste pone al lado algo distinto. ¿El murciélago es lo opuesto del búho en esto?'),
      ], 'Vamos con calma por las cuatro pistas.'),
      10: { pistas: ['Para cada oración, busca la palabrita clave: «es decir», «como», «en apariencia» o un caso con nombre.', 'Si compara con algo de otra clase, como un cuchillo, es la pista que pone dos cosas al lado.'] },
      11: q('«Vende **chócolo** (maíz tierno) en la esquina.» Si quitas lo del paréntesis, ¿qué pasa?', [
        no('La oración queda rota', 'Léela sin el paréntesis: «Vende chócolo en la esquina». ¿Le falta algo para entenderse?'),
        si('La oración sigue completa, pero sin la aclaración'),
        no('Cambia lo que vende', 'Sigue vendiendo lo mismo. Lo de adentro, ¿agrega un producto o explica la palabra?'),
      ], 'Los signos también explican. Mira.'),
      14: q('¿Qué tienen en común «las flores» y «estas»?', [
        no('Que las dos son masculinas', 'Pon «las» al lado de «el». ¿Cuál de los dos acompaña a «flores»?'),
        si('Femenino y plural'),
        no('Que las dos son singulares', '«Flores» habla de varias. ¿Singular es una sola o varias?'),
      ], 'Género y número, dos datos que vamos a usar. Mira.'),
      16: q('«Laura encontró un perro en la calle y **lo** llevó a su casa.» ¿Qué llevó?', [
        no('La calle', '«Lo» es masculino. ¿«La calle» lo es? Y además, ¿se puede llevar una calle?'),
        si('El perro'),
        no('A Laura', 'Laura es quien lleva. «Lo» apunta a lo que fue llevado.'),
      ], 'Se busca hacia atrás lo que concuerde. Mira.'),
      18: q('«Las hormigas hallaron un terrón de azúcar y **ellas** lo llevaron al nido.» Para hallar a «ellas», ¿qué buscas hacia atrás?', [
        no('Lo último que se nombró', 'Lo último es el terrón. ¿Concuerda con «ellas»?'),
        si('Algo femenino y plural'),
        no('Algo masculino y singular', 'Mira la forma de «ellas»: ¿es masculina?, ¿es una sola?'),
      ], 'Con calma y comprobando al final. Mira.'),
      19: { antes: [{ solo: 'cero', di: 'Para cada palabra, dilo así: «los» busca algo masculino y varios; «ella», una mujer; «él», un hombre. Luego cámbiala y lee.' }] },
      20: q('«Me senté en el **banco** del parque» y «fui al **banco** a pagar». ¿Cómo sabes qué banco es cada uno?', [
        no('Siempre es el de sentarse', 'Fíjate en «a pagar». ¿Pagas en un asiento?'),
        si('Probando el significado dentro de cada oración'),
        no('Por la primera vez que aparece', 'La palabra no se queda con un sentido fijo. ¿Qué deciden las palabras de al lado?'),
      ], 'Se queda el que encaja. Mira.'),
      22: {
        antes: [{ elige: '«La junta **aprobó** la idea.» ¿Cuál la reemplaza sin cambiar el sentido?', opciones: [
          no('Rechazó', 'Ponla en la oración: «La junta rechazó la idea». ¿Dice lo mismo o lo contrario?'),
          no('Pasó', 'Aprobar una materia es pasarla. Pero aquí se habla de una idea en una junta: ¿una idea se pasa?'),
          si('Aceptó'),
        ], bien: 'Sinónimo y antónimo tienen nombre. Mira.' }],
        despues: [{ vamos: 22, otra: 'Es como probarse unos zapatos: no basta que sean de tu talla en la caja; hay que caminar con ellos. La palabra se prueba dentro de la oración.' }],
      },
      24: q('«La noticia le cayó como un **balde de agua fría** a la familia.» ¿Qué pasó?', [
        no('Les echaron agua fría encima', 'Al pie de la letra no tiene sentido: ¿quién mojaría a una familia por una noticia?'),
        si('La noticia los sorprendió y les dolió'),
        no('La noticia los refrescó', 'Mira la situación: es una noticia para una familia. ¿Se siente bien o la golpea?'),
      ], 'Hay frases que no se dicen en serio. Mira.'),
      26: q('«El mangle **respira por sus raíces**: algunas salen del barro y toman aire.» ¿Qué quiere decir?', [
        no('Que hace ruido al respirar', 'Busca ruido en el texto. ¿Lo mencionan?'),
        no('Que tiene pulmones en las raíces', 'Eso es tomarlo palabra por palabra. Lee lo que viene después de los dos puntos.'),
        si('Que sus raíces salen del barro y toman aire'),
      ], 'El mismo texto lo explica. Mira.'),
      28: q('Alguien cree que **ileso** quiere decir «muy herido». ¿Qué oración lo desmentiría?', [
        no('«Se levantó enseguida»', 'Uno herido también puede levantarse. ¿Esa oración habla de heridas?'),
        no('«La bicicleta quedó con un golpe»', 'Esa habla de la bicicleta, no de la persona. ¿De quién se dice que está ileso?'),
        si('«No tenía ni un raspón»'),
      ], 'Comprobar es buscar la oración que choca de frente. Mira.'),
      30: q('«El enfermo sigue **estable**: la fiebre no subía ni bajaba.» Alguien piensa en un establo. ¿Qué error comete?', [
        no('Ninguno: suena parecido, debe ser eso', 'Que suene parecido no es una pista del texto. ¿Qué dicen los dos puntos?'),
        si('Guiarse por el sonido y no por la pista'),
        no('Leer muy despacio', 'Leer despacio no es el problema. El problema es de dónde saca el significado.'),
      ], 'Hay tres errores típicos. Míralos.'),
      31: { pistas: ['Lee lo que sigue a los dos puntos: «tenía varios días y estaba duro».', 'Pan de varios días no es recién hecho. ¿Qué significado habla de tiempo?'] },
      32: q('«El bosque es muy **húmedo**: las nubes lo atraviesan todos los días.» En el examen, ¿qué opción buscas?', [
        no('La que dice algo cierto de cualquier bosque', 'Algo puede ser cierto de los bosques y no ser lo que dice la palabra. ¿Con qué pista la pruebas?'),
        si('La que encaja con la pista de las nubes'),
        no('La que dice lo contrario, por si acaso', '¿Con nubes todos los días puede ser seco? Prueba la opción en la oración.'),
      ], 'Se prueba cada una. Mira.'),
    },
    final: { elige: 'Para cerrar: «Las calles quedaron **desiertas**: por el aguacero nadie salió de su casa». ¿Qué hiciste para saber qué es desiertas?', opciones: [
      no('Pensé en el desierto de arena', 'Eso es guiarse por el sonido. ¿Hay arena en esas calles?'),
      no('Me salté la palabra', 'Saltarla sin mirar alrededor te deja sin dato. ¿Qué venía justo después?'),
      si('Leí lo que sigue a los dos puntos: sin gente'),
    ], bien: 'Sigue leyendo, busca la pista y prueba la palabra en su oración: así ninguna palabra te detiene.' },
    nota: 'Los ejemplos traen la pista muy cerca para ver el método. En textos reales a veces está una o dos oraciones más allá: igual se busca alrededor.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-3.js
// Clase con tutor de icf-lc-bases-3 (conectores: causa y consecuencia, sumar y oponer, las cuatro familias, llenar el hueco,
// ejemplo y orden, línea del tiempo, «aunque» y qué hace cada párrafo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-3'] = {
    saludo: 'Hoy vas a mirar las palabritas que unen ideas: un «pero» o un «por eso» cambian todo lo que se entiende. Yo pregunto primero y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Sonó la alarma. Todos salieron.» Así, sueltas, ¿qué sabes de cómo se relacionan?', [
        no('Que salir causó la alarma', 'Nada en esas dos oraciones lo dice. ¿Hay alguna palabra entre ellas que diga cuál vino por cuál?'),
        si('Nada seguro: falta algo que las una'),
        no('Que no tienen nada que ver', 'Pueden tener mucho que ver. El problema es que, sueltas, nadie te lo dice.'),
      ], 'Mira qué pasa cuando se les pone un puente.'),
      2: q('«Llovió; **por eso** se suspendió el partido.» ¿Qué te dice «por eso»?', [
        no('Que las dos cosas pasaron por casualidad', 'Si fuera casualidad, no haría falta unirlas así. ¿Qué tiene que ver la lluvia con suspender?'),
        si('Que se suspendió a causa de la lluvia'),
        no('Que el partido hizo llover', 'Lee el orden: primero la lluvia, luego la suspensión. ¿Qué vino primero?'),
      ], 'Esa bisagra tiene nombre. Mira.'),
      4: q('«El puente se cayó **porque** el río creció.» Lo que sigue a «porque», ¿qué es?', [
        no('Lo que resultó', 'Pregúntale a la oración: ¿por qué se cayó el puente? ¿Qué te contesta lo que sigue a «porque»?'),
        si('La razón: la causa'),
        no('Un ejemplo', 'Un ejemplo sería un caso de otra cosa. ¿El río crecido es un caso o la razón?'),
      ], 'La misma historia se puede contar de dos maneras. Mira.'),
      6: {
        antes: [{ elige: '«Los cuadernos se mojaron porque dejaron la ventana abierta.» ¿Cuál es la causa?', opciones: [
          no('Los cuadernos mojados', 'Eso es lo que pasó al final. Pregunta: ¿por qué se mojaron?'),
          si('La ventana abierta'),
          no('La palabra «porque»', '«Porque» es el puente que anuncia algo. ¿Qué viene después de él?'),
        ], bien: 'Mira cómo se distinguen sin enredos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dominós: la ficha que empuja es la causa; la que cae, la consecuencia. Puedes contarlo empezando por cualquiera, pero la que empuja es siempre la misma.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Truco: pregunta «¿por qué pasó esto?». Lo que conteste esa pregunta es la causa.' }] },
      8: q('«Ana estudia mucho; **sin embargo**, perdió el examen.» ¿Qué hace «sin embargo»?', [
        no('Suma otra cosa buena de Ana', 'Sumar sería «además». ¿Perder el examen va en la misma dirección que estudiar mucho?'),
        si('Opone: pasó algo que no se esperaba'),
        no('Da la causa de perder', 'Estudiar mucho no es razón para perder. ¿Esperabas que perdiera?'),
      ], 'Unos suman y otros oponen. Mira.'),
      10: q('«Allá hace frío; **en cambio**, aquí hace calor.» ¿En qué familia guardas «en cambio»?', [
        no('En la que suma', 'Frío y calor, ¿van en la misma dirección o son distintos?'),
        si('En la que opone'),
        no('En la que da la consecuencia', '¿El calor de aquí resulta del frío de allá? Mira qué hace con los dos lugares.'),
      ], 'Cuatro familias, cuatro trabajos. Mira.'),
      12: {
        antes: [{ elige: '«Entrenó poco; ___, ganó la carrera.» ¿Qué conector va en el hueco?', opciones: [
          no('por eso', 'Con «por eso» diría que ganó gracias a entrenar poco. ¿Eso tiene lógica?'),
          no('además', '«Además» suma algo del mismo lado. Aquí hay una sorpresa: ¿qué se esperaba?'),
          si('sin embargo'),
        ], bien: 'Mira los cuatro pasos para no adivinar.' }],
        despues: [{ vamos: 12, otra: 'Es como armar un rompecabezas: primero miras la forma del hueco (la relación) y solo después buscas la ficha (el conector) que encaja.' }],
      },
      13: { pistas: ['Para cada oración, di primero si las ideas chocan, si una resulta de la otra o si una explica por qué.', 'Tener sed lleva a tomar agua; la llave seca choca con querer agua. Busca el conector de cada relación.'] },
      14: q('«Pintaron la casa **ya que** estaba muy vieja.» ¿Qué marca «ya que»?', [
        no('Consecuencia', 'Pregunta: ¿por qué la pintaron? ¿Qué te contesta lo que sigue a «ya que»?'),
        si('Causa'),
        no('Contraste', 'Un contraste pone dos cosas que chocan. ¿Pintar y estar vieja chocan?'),
      ], 'Ahora al revés: la oración ya está completa. Mira.'),
      16: q('«Hay deportes de equipo, **por ejemplo**, el fútbol.» ¿Qué trae «por ejemplo»?', [
        no('Un orden de pasos', 'Ordenar sería «primero, luego, al final». ¿El fútbol es un paso?'),
        si('Un caso de lo que se acaba de decir'),
        no('Una consecuencia', '¿El fútbol resulta de que existan deportes de equipo? ¿O es uno de ellos?'),
      ], 'Unos traen casos y otros ordenan. Mira.'),
      18: q('Un texto empieza con «hoy la calle está pavimentada» y luego dice «hace veinte años era de barro». ¿Qué pasó primero?', [
        no('El pavimento, porque se cuenta primero', 'El orden en que se cuenta no siempre es el orden en que pasó. ¿Qué dice «hace veinte años»?'),
        si('El barro'),
        no('No se puede saber', 'Las palabras de tiempo te lo dicen. Busca «hoy» y «hace veinte años».'),
      ], 'Las palabras de tiempo arman la línea. Mira.'),
      20: q('Un texto revuelto trae: «En segundo lugar…», «En resumen…», «En primer lugar…». ¿Cuál va de último?', [
        no('«En segundo lugar»', 'Después de una segunda razón todavía puede venir algo que recoja todo. ¿Cuál lo recoge?'),
        si('«En resumen»'),
        no('«En primer lugar»', '«Primer lugar» abre la lista de razones. ¿Abrir va al final?'),
      ], 'Hay un orden muy común. Mira.'),
      21: { antes: [{ solo: 'cero', di: 'La presentación no suele traer conector: solo dice de qué se va a hablar. Ubícala primero y el resto se ordena con sus señales.' }] },
      22: q('«**Aunque** el camino era largo, llegamos a tiempo.» ¿Qué es lo que de verdad quiere decir quien escribe?', [
        no('Que el camino era largo', 'Eso lo reconoce, sí. Pero ¿es lo que más le importa contar?'),
        si('Que llegaron a tiempo'),
        no('Que el camino era corto', 'El texto dice que era largo. Nadie lo niega: ¿qué pesa más en la oración?'),
      ], 'Con «aunque», lo importante está en la otra parte. Mira.'),
      24: q('Frase falsa: «**Nadie** se molesta con la feria». ¿Qué basta para tumbarla?', [
        no('Que a muchos les guste la feria', 'Que a muchos les guste no dice nada de los que se molestan. ¿Qué tendrías que encontrar?'),
        si('Encontrar a una sola persona que sí se moleste'),
        no('Que el texto diga que la feria es grande', 'El tamaño no tiene que ver con molestarse. Busca algo que hable de quejas.'),
      ], '«Nadie» y «solo» caen con un caso en contra. Mira.'),
      26: q('Un párrafo empieza con «**Sin embargo**, el ruido de la feria…». ¿Qué crees que hace ese párrafo?', [
        no('Presenta el tema', 'Para presentar no hace falta oponerse a nada. ¿Qué anuncia «sin embargo»?'),
        no('Suma un beneficio', 'Sumar sería «además». ¿El ruido suena a beneficio?'),
        si('Muestra el lado malo'),
      ], 'El conector de cada párrafo dice su oficio. Mira.'),
      28: q('«Estudió toda la noche, ___ se durmió en clase.» Si pones «pero» o «por eso», ¿cambia lo que se entiende?', [
        no('No: los dos dicen casi lo mismo', 'Con «pero», dormirse choca con el esfuerzo. Con «por eso», es su resultado. ¿Es lo mismo?'),
        si('Sí: uno opone y el otro da el resultado'),
        no('Solo cambia el sonido', 'El conector no es adorno: decide cómo se relacionan las ideas.'),
      ], 'Mira los errores más comunes.'),
      30: q('En el examen: «El bus es popular; ___, de noche casi nadie lo toma». Antes de ver las opciones, ¿qué haces?', [
        no('Elijo el conector que más suene', 'Elegir por el sonido es uno de los errores. ¿Qué te conviene decir antes de mirar?'),
        si('Digo si la segunda idea suma, opone o resulta'),
        no('Busco el conector más largo', 'El largo no dice nada. La relación entre las ideas es la que decide.'),
      ], 'Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: «El río creció ___ evacuaron el barrio. Aunque fue difícil, nadie salió herido». ¿Qué es lo correcto?', opciones: [
      no('En el hueco va «porque» y lo importante es que fue difícil', 'Evacuar no es la causa de que el río crezca. Y con «aunque», ¿qué parte pesa más?'),
      si('En el hueco va «así que» y lo importante es que nadie salió herido'),
      no('En el hueco va «sin embargo» y lo importante es el río', 'Evacuar por una creciente no es una sorpresa. ¿Choca o resulta?'),
    ], bien: 'Causa, consecuencia, oposición y lo que pesa tras «aunque»: ya sigues los puentes de un texto.' },
    nota: 'Las familias de conectores son una guía. Algunos conectores cambian de trabajo según la oración, por eso siempre se prueban dentro de ella.',
  };
})();
;
//#archivo js/tutor-icf-lc-bases-4.js
// Clase con tutor de icf-lc-bases-4 (textos largos: un párrafo a la vez, el mapa, leer primero la pregunta, resumir, la palabra
// clave, ordenar un proceso y sellar cada opción en las preguntas EXCEPTO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-4'] = {
    saludo: 'Hoy vas a ver que un texto largo no es un muro: con un mapa de sus párrafos y leyendo bien la pregunta, vas derecho a la respuesta. Yo pregunto y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una pregunta dice: «**Según el párrafo 2**, ¿dónde hacen nido los pájaros?». ¿Por dónde empiezas a buscar?', [
        no('Releo todo el texto desde el principio', 'La pregunta ya te dio una dirección. ¿Para qué recorrer todo el texto?'),
        si('Voy derecho al párrafo 2'),
        no('Respondo con lo que sé de pájaros', '«Según» pide lo que dice esa parte del texto, no lo que tú sabes. ¿Qué parte te señala?'),
      ], 'Así van juntos el texto y sus preguntas. Mira.'),
      2: q('Te toca un texto de cinco párrafos. ¿Cuál es la mejor forma de leerlo?', [
        no('De un tirón, sin parar', 'Al final de un tirón se te mezclan las partes. ¿Y si te detienes un momento en cada una?'),
        si('Párrafo a párrafo, poniéndole a cada uno una etiqueta'),
        no('Solo el primero y el último', 'En los del medio puede estar justo el dato que te piden. ¿Cómo los tienes presentes sin releer?'),
      ], 'Mira cómo se etiqueta cada párrafo.'),
      4: q('El párrafo 3 de un texto sobre el agua dice cómo la limpian antes de llegar a las casas. ¿Qué etiqueta le pones?', [
        no('Presenta el tema', 'Presentar es lo que hace el que abre el texto. Este ya está en la mitad: ¿qué cuenta?'),
        si('Explica cómo se limpia el agua'),
        no('Cierra con una invitación', 'Un cierre suele ir al final y pedirte algo. ¿Este te pide algo?'),
      ], 'Cinco etiquetas cortas forman el mapa. Mira.'),
      6: q('Ante un texto largo con preguntas, ¿qué lees primero?', [
        no('Las opciones de respuesta', 'Sin saber qué te piden, las opciones solo confunden. ¿Qué te dice dónde y qué buscar?'),
        si('La pregunta'),
        no('Solo el título', 'El título dice el tema, pero no qué te van a preguntar. ¿Qué te guía hacia un párrafo?'),
      ], 'La pregunta tiene partes que guían. Mira.'),
      8: {
        antes: [{ elige: '«En el párrafo 4 están todos los animales de la finca, **EXCEPTO**…» ¿Qué te piden de verdad?', opciones: [
          no('Todos los animales del párrafo 4', '«Están todos» anuncia una lista, pero ¿qué pide la palabra en mayúsculas?'),
          si('El animal que no se nombra en el párrafo 4'),
          no('El animal más importante de la finca', 'Nadie habla de importancia. «Excepto» significa «menos»: ¿menos cuál?'),
        ], bien: 'Dónde, de qué y cuál: las tres partes de la orden. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una dirección: «calle 4» es dónde, «la casa azul» es de qué, y «la que NO tiene perro» es cuál. Si te saltas el NO, tocas la puerta equivocada.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Busca tres cosas en la pregunta: un número de párrafo (dónde), el asunto (de qué) y una palabra como NO o EXCEPTO (cuál).' }] },
      10: q('Tienes el mapa de un texto: empezó pequeña, creció, hoy es grande, quiere ir a los barrios. ¿Qué es un buen resumen?', [
        no('Copiar el párrafo más largo', 'Un párrafo es una sola parte. ¿Cubre lo de los otros?'),
        si('Juntar las etiquetas en orden'),
        no('Contar todos los detalles', 'Un resumen con todos los detalles ya no es corto. ¿Qué dejas por fuera?'),
      ], 'Las etiquetas juntas son el resumen. Mira.'),
      12: q('Un párrafo habla del cuidado al transportar banano. Un resumen dice «**ningún** banano se daña nunca». ¿Qué tal?', [
        no('Justo: cubre todo', '¿El párrafo promete que ninguno se daña? Busca esa promesa.'),
        no('Corto: un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o promete de más?'),
        si('Exagera'),
      ], 'Corto, justo o exagerado. Mira.'),
      14: q('Resumes cómo se hace la sal: entra el agua, se seca y se vende. Una oración dice que el trabajador usa botas negras. ¿Va?', [
        no('Sí: todo lo del texto va', 'Si todo fuera, el resumen sería igual de largo que el texto. ¿Las botas cambian el viaje de la sal?'),
        si('No: no es un paso del proceso'),
        no('Sí: da color a la historia', 'Dar color no es lo que busca un resumen. ¿Qué pasa si la quitas?'),
      ], 'Una idea por cada parte, lo demás se tacha. Mira.'),
      15: { pistas: ['Tapa cada oración con el dedo: si el camino de la lana se entiende igual, esa sobra.', 'Una tienda y un perro, ¿cambian lo que le pasa a la lana?'] },
      16: q('Preguntan «¿qué **quieren hacer** los organizadores?» y tu mapa dice: 1 inicio, 2 crecimiento, 3 hoy, 4 planes. ¿A cuál vas?', [
        no('Al 1: ahí empieza todo', 'El comienzo cuenta cómo nació. ¿«Quieren hacer» habla del pasado o del futuro?'),
        no('Al 3: lo que pasa hoy', 'Hoy es lo que ya es. Lo que quieren hacer todavía no pasa: ¿qué etiqueta habla de eso?'),
        si('Al 4'),
      ], 'El mapa te lleva directo. Mira.'),
      18: q('Pregunta: «¿Qué **dificultad** tiene el museo?». Ningún comienzo de párrafo dice «dificultad». ¿Qué buscas?', [
        no('Me rindo: no está', 'El texto puede decir lo mismo con otra palabra. ¿Cómo más se le dice a una dificultad?'),
        si('Un comienzo con una palabra parecida, como «problema»'),
        no('El primer párrafo, por si acaso', 'Ir por si acaso es adivinar. Busca la palabra que signifique casi lo mismo.'),
      ], 'La palabra clave puede venir disfrazada. Mira.'),
      20: q('Para hacer queso: echar cuajo, calentar la leche, llenar el molde, sacar el suero. ¿Qué va primero?', [
        no('Llenar el molde', '¿Qué echarías en el molde si la leche todavía no ha cambiado?'),
        no('Sacar el suero', 'El suero es lo que queda después de que la leche espesa. ¿Ya espesó al empezar?'),
        si('Calentar la leche'),
      ], 'Las palabras de tiempo y la lógica ordenan. Mira.'),
      21: { pistas: ['Fíjate en la palabra de tiempo con que empieza cada paso.', 'No se fríe algo antes de lavarlo y salarlo. ¿Qué paso tiene que ir antes de la sartén?'] },
      22: q('«El mercado vende frutas, verduras y queso.» Pregunta: vende todo esto, **EXCEPTO**: frutas, verduras, queso, pescado. ¿Cómo la resuelves?', [
        no('Elijo lo que un mercado no suele vender', 'Lo que suele o no suele no importa. ¿Qué dice este texto?'),
        si('Busco cada opción en el texto: la que no está es la respuesta'),
        no('Elijo la primera que encuentre en el texto', 'La que encuentras está, y te piden la que no. Lee otra vez «excepto».'),
      ], 'Así se resuelve un EXCEPTO. Mira.'),
      24: {
        antes: [{ elige: 'Un taller presta herramientas y enseña a arreglar frenos. Opción: «vende bicicletas nuevas». Un taller podría venderlas. ¿La sellas?', opciones: [
          no('Sí: es lógico que un taller venda', 'Lo lógico no es un párrafo. ¿Puedes ponerle al lado el número donde lo dice?'),
          si('No: ningún párrafo la dice'),
          no('Sí, en el párrafo 1, con las herramientas', 'El párrafo 1 habla de prestar, no de vender. ¿Prestar y vender son lo mismo?'),
        ], bien: 'Sellar es ponerle a cada opción su párrafo. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como revisar el equipaje en el aeropuerto: cada maleta lleva su etiqueta con el número del vuelo. La que llega sin etiqueta no viajó en ese avión.' }],
      },
      26: q('Te preguntan por el párrafo 1 y recuerdas un dato muy claro del párrafo 2. ¿Lo usas?', [
        no('Sí: un dato claro es un buen dato', 'Claro, pero ¿de qué párrafo te preguntaron? Un dato de otro lado responde otra pregunta.'),
        si('No: vuelvo al párrafo 1'),
        no('Sí, si suena a respuesta', 'Sonar bien no basta. ¿De dónde tiene que salir la respuesta?'),
      ], 'Ese es uno de cuatro errores por afán. Mira.'),
      28: q('Mapa: 1 cómo nació el club, 2 quiénes van, 3 qué leen, 4 qué les falta. ¿Dónde buscas qué libros leen?', [
        no('En el 2: ahí están los lectores', 'El 2 habla de las personas. ¿Habla de los libros?'),
        si('En el 3'),
        no('En el 4: ahí piden libros', 'El 4 habla de lo que les falta. Te preguntan lo que ya leen.'),
      ], 'El mapa responde. Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: texto de 5 párrafos y la pregunta «En el párrafo 3, el colegio hace todo esto, EXCEPTO…». ¿Qué haces?', opciones: [
      no('Leo las opciones y elijo la más rara', 'La más rara para ti no es la que falta en el texto. ¿Dónde tienes que buscar?'),
      no('Releo los cinco párrafos con calma', 'La pregunta ya te dijo dónde. ¿Para qué gastar tiempo en los otros cuatro?'),
      si('Voy al párrafo 3 y sello cada opción: la que no tiene sitio es la respuesta'),
    ], bien: 'Dónde, de qué y cuál; mapa, resumen y sellos: un texto largo ya no te asusta.' },
    nota: 'En la lección los textos son cortos y los mapas ya vienen hechos para ver el método. Con un texto real, el mapa lo armas tú en una pasada.',
  };
})();
;
//#archivo js/tutor-icf-lc-comparar-1.js
// Clase con tutor de icf-lc-comparar-1 (leer dos textos a la vez: tema común, propósito y tono, y si uno ejemplifica,
// amplía, matiza o contradice al otro). Antes de cada explicación, una predicción sobre cómo se relacionan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-1'] = {
    saludo: 'Hoy vas a leer dos textos a la vez, como quien compara dos fotos del mismo lugar. Yo pregunto primero y tú buscas qué se repite y qué cambia.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('T1: «La plaza de mercado abre a las cinco y vende frutas de la región». T2: «Desde niña voy a la plaza con mi abuela; huele a guayaba». ¿Qué tienen en común?', [
        no('Los dos cuentan un recuerdo', 'T1 da horarios y productos. ¿Eso es un recuerdo de alguien?'),
        si('Los dos hablan de la plaza de mercado'),
        no('Los dos hablan de la abuela', 'La abuela solo aparece en uno. Busca algo que puedas señalar en los dos.'),
      ], 'Mira qué hace distinto cada uno.'),
      2: q('T1: «Las bicicletas reducen el ruido y el humo». T2: «Mi bicicleta cruje, pero me lleva». ¿Qué se puede decir de los dos?', [
        no('Los dos hablan del humo', 'Busca la palabra humo en T2. ¿Aparece?'),
        si('Los dos hablan de bicicletas'),
        no('Los dos informan un efecto', 'T2 cuenta algo de su propia bicicleta. ¿Eso es informar un efecto?'),
      ], 'Para decir «los dos», tiene que estar en los dos. Mira.'),
      4: q('Tres textos sobre el agua: «Hierva el agua cinco minutos», una broma de una tía y «El 30 % de los pozos no es potable». ¿Qué cambia entre ellos?', [
        no('El tema', 'Los tres hablan del agua. Busca lo que cambia en lo que cada uno quiere de ti.'),
        si('Lo que cada uno busca en el lector'),
        no('Nada: los tres dicen lo mismo', 'Uno da una orden, otro hace reír y otro da un número. ¿Eso es decir lo mismo?'),
      ], 'Mismo tema, otro propósito y otro tono. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'Para cada texto pregúntate: ¿me da datos?, ¿me hace sentir algo?, ¿me avisa para que actúe? Esa respuesta es su propósito.' }] },
      6: {
        antes: [{ elige: 'T1: «Caminar hace bien». Otro texto: «Caminar hace bien, salvo con calor extremo». ¿Qué hace el segundo con T1?', opciones: [
          no('Lo contradice', 'Contradecir sería decir que caminar no hace bien. ¿El segundo niega eso?'),
          si('Lo acepta, pero le pone un límite'),
          no('Lo repite igual', 'Lee el final: «salvo con calor extremo». Eso no estaba en T1.'),
        ], bien: 'Hay cuatro relaciones posibles. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como «puedes salir a jugar». Si tu mamá agrega «pero vuelve antes de las seis», no te prohibió salir: le puso una condición.' }],
      },
      7: { pistas: ['¿T2 dice que las redes NO informan rápido?', 'Si acepta lo de T1 y le agrega un cuidado, ¿cómo se llama esa relación?'] },
      8: {
        antes: [{ elige: 'T1: «Caminar media hora protege el corazón». Otro: «Mi tío camina cada mañana y su médico lo felicitó». ¿Qué hace con T1?', opciones: [
          no('Lo amplía: agrega un beneficio nuevo', 'El tío no trae un beneficio distinto. ¿Es una idea nueva o una persona que vive lo mismo?'),
          si('Lo ejemplifica: muestra un caso'),
          no('Lo contradice', 'El tío y su médico están del mismo lado que T1. ¿Dónde hay una negación?'),
        ], bien: 'Mira la diferencia entre un caso, algo nuevo y lo mismo.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta de arepas: ejemplificar es mostrar una arepa hecha; ampliar es decir «además se pueden rellenar»; repetir es leer la receta otra vez.' }],
      },
      9: { pistas: ['Para cada texto pregunta: ¿es una persona concreta, una idea nueva o lo mismo con otras palabras?', 'Fíjate cuál trae una palabra como «además».'] },
      10: q('T1: «Las vacunas protegen a los niños». T2: «Las vacunas protegen, pero hay que ponerlas a tiempo». ¿Qué relación hay?', [
        no('T2 contradice a T1', 'T2 empieza diciendo «las vacunas protegen». ¿Eso niega a T1?'),
        si('T2 matiza a T1: le agrega una condición'),
        no('T2 repite a T1', 'Mira lo que viene después del «pero». ¿Eso estaba en T1?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['¿T2 niega el reciclaje, le pone un límite o cuenta algo que pasó?', 'El conjunto de T2 es un lugar concreto donde se vio lo que dice T1.'] },
    },
    final: { elige: 'Para cerrar: T1: «Leer antes de dormir relaja». T2: «Leer antes de dormir relaja, aunque en pantalla puede quitar el sueño». ¿Qué hace T2?', opciones: [
      no('Contradice a T1', 'T2 empieza diciendo lo mismo que T1. ¿Dónde está la negación?'),
      no('Muestra un caso de T1', 'Un caso sería una persona concreta. ¿T2 habla de alguien?'),
      si('Matiza a T1: acepta la idea y le pone un límite'),
    ], bien: 'Tema común, propósito de cada uno y cómo se relacionan: ya comparas dos textos.' },
    nota: 'En textos reales las relaciones se mezclan: un texto puede ejemplificar y matizar a la vez. Aquí se pide la que domina.',
  };
})();
;
//#archivo js/tutor-icf-lc-comparar-2.js
// Clase con tutor de icf-lc-comparar-2 (posturas de dos autores: tesis de cada uno, cómo responde uno al otro, lo que
// nadie contestó y qué le diría uno al otro). Antes de cada explicación, una predicción sobre el debate.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-2'] = {
    saludo: 'Hoy vas a leer un debate entre dos textos: qué defiende cada uno, cómo se responden y qué quedó sin contestar. Yo pregunto y tú lo encuentras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Asunto: ¿uniforme obligatorio? Sara dice: «Sí, pero solo para las salidas». ¿Cuál es su postura?', [
        no('A favor, sin más', 'Fíjate en el «pero». ¿Acepta el uniforme en todos los casos?'),
        no('En contra', 'Empieza con «sí». ¿Alguien en contra diría sí?'),
        si('A favor, con una condición'),
      ], 'Hay tres lados posibles. Mira.'),
      2: q('T1: «Cierren la pista: hace ruido». T2: «No la cierren: pónganle horario». ¿Cuál es la mejor comparación?', [
        no('T1 habla de ruido y T2 de horas', 'Eso nombra temas, no lo que propone cada uno. ¿Qué pide hacer cada texto?'),
        si('T1 pide cerrar; T2, regular'),
        no('Los dos quieren cerrar la pista', 'T2 empieza con «no la cierren». Vuelve a leer.'),
      ], 'Tesis contra tesis, no tema contra tema. Mira.'),
      3: { pistas: ['Busca la opción que dice qué pone primero cada uno.', 'Una comparación buena nombra lo que defiende T1 y lo que defiende T2, no solo el tema.'] },
      4: {
        antes: [{ elige: 'Alguien critica unos paneles solares por caros. Le responden: «Su propio dato dice que se pagan en seis años». ¿Qué hace esa respuesta?', opciones: [
          no('Ataca a la persona', 'No dice nada de quién habla. ¿De dónde saca la razón?'),
          si('Usa el dato del otro para responderle'),
          no('Le da toda la razón', 'No acepta que sea mala idea. Le devuelve algo que el otro mismo dijo.'),
        ], bien: 'Hay varias formas de responder. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como en un partido: conceder es aceptar que el rival hizo un buen pase; refutar, quitarle el balón; atacar, empujar al jugador. Usar su dato es meter gol con su propio pase.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿reconoce algo del otro?, ¿le da una razón en contra? o ¿habla de la persona y no de la idea?' }] },
      6: q('A defiende una obra con dos razones: da empleo y acorta el viaje. B solo discute lo del viaje. ¿Qué pasa con la razón del empleo?', [
        no('B la refutó', 'Mira lo que dice B: ¿menciona el empleo?'),
        si('Quedó en pie: nadie la contestó'),
        no('Ya no cuenta, porque B respondió', 'B respondió una sola de las dos. La otra, ¿desapareció?'),
      ], 'Eso no da toda la razón a A, pero dice algo. Mira.'),
      7: { pistas: ['Pon cada razón de A al lado de la respuesta de B.', 'Una alarma cuida, sí. ¿Hace también lo otro que dice A del perro?'] },
      8: {
        antes: [{ elige: 'T1: «Hay que construir más vías para acabar el trancón». T2: «Más vías atraen más carros; el trancón vuelve». ¿Qué le diría T2 a T1?', opciones: [
          no('Hagan vías más anchas', 'Eso le da la razón a T1. ¿T2 cree que más espacio para carros arregla algo?'),
          si('Las vías nuevas se llenarán pronto'),
          no('El trancón no existe', 'T2 habla de que el trancón vuelve: sí cree que existe.'),
        ], bien: 'Usa la idea de uno contra la propuesta del otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un clóset: si compras uno más grande porque tienes mucha ropa, y sigues comprando ropa, al poco tiempo también se llena.' }],
      },
      9: { pistas: ['Primero di qué causa la basura según T2.', 'Si la causa es otra, ¿multar ataca esa causa?'] },
      10: q('T1: «El festival del río debe cancelarse: deja toneladas de basura». T2: «La basura es un problema, sí; pongamos canecas en vez de cancelarlo». ¿En qué coinciden?', [
        no('Los dos quieren cancelar el festival', 'T2 dice «en vez de cancelarlo». ¿Eso es querer cancelarlo?'),
        si('En que hay un problema de basura, no en la salida'),
        no('En que hay que poner canecas', 'Las canecas son la salida de uno solo. ¿Cuál?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Busca el «sí» de T2: ¿qué acepta de T1?', 'Lo que aceptan los dos está antes del «pero».'] },
    },
    final: { elige: 'Para cerrar: T1: «Hay que prohibir el celular en clase: distrae». T2: «Distrae, es cierto; enseñemos a usarlo para aprender». ¿Qué hace T2 con T1?', opciones: [
      no('Le da toda la razón', 'T2 no pide prohibirlo. ¿Qué propone en cambio?'),
      no('Niega que el celular distraiga', 'T2 dice «es cierto». ¿Eso es negar?'),
      si('Concede el problema y propone otra salida'),
    ], bien: 'Tesis de cada uno, cómo se responden y qué quedó sin contestar: ya lees un debate.' },
    nota: 'Los debates de la lección son de una o dos frases; en textos largos la tesis puede estar al final o repartida.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-1.js
// Clase con tutor de icf-lc-discontinuo-1 (textos discontinuos: infografías, tamaño y color, números con su total y lo
// que una tabla no dice). Antes de cada explicación, una predicción sobre cómo se lee la pieza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-1'] = {
    saludo: 'Hoy vas a leer textos que no van en fila: carteles, tablas, etiquetas. Yo pregunto, tú miras cada pieza y descubrimos juntos qué dice y qué no.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una noticia y un cartel de precios de la tienda. ¿Cómo lees el cartel?', [
        no('Renglón por renglón, de principio a fin, como la noticia', 'Piensa en la última vez que miraste un menú. ¿Leíste todo en orden o fuiste directo al plato?'),
        si('Saltando al dato que buscas'),
        no('Solo miro los dibujos', 'En un cartel los números importan mucho. ¿Cómo encuentras el precio que te interesa?'),
      ], 'Esa forma de leer tiene nombre. Mira.'),
      2: q('Una infografía sobre el sueño de los perros trae al final, en letra chica: «Datos de 60 perros de ciudad». ¿Para qué sirve esa nota?', [
        no('Para rellenar el espacio', 'Si sobrara, no la pondrían. ¿Valdrían igual los datos para un perro de finca?'),
        si('Para decir de dónde salen los datos'),
        no('Para dar la idea principal', 'La idea principal suele estar arriba y en grande. La nota hace un oficio más chiquito, pero importante.'),
      ], 'Cada parte tiene su oficio. Mira las demás.'),
      4: q('Un aviso dice «¡Gratis!» en letra enorme y, abajo, en letra diminuta: «Aplican condiciones». ¿Por qué crees que lo diseñaron así?', [
        no('Porque no cabía más grande', 'Había espacio de sobra para la palabra gratis. ¿Qué querían que vieras primero y qué de último?'),
        si('Para que veas lo que conviene y casi no leas lo demás'),
        no('Porque lo pequeño no importa', 'Las condiciones pueden cambiarlo todo. ¿Será que no importa, o que no conviene que lo mires?'),
      ], 'La forma también habla. Mira.'),
      6: {
        antes: [{ elige: 'Barrio A: 30 robos. Barrio B: 20. ¿En cuál es más peligroso vivir?', opciones: [
          no('En el A, porque tiene más robos', 'Te falta un dato: ¿cuánta gente vive en cada barrio? Treinta entre muchísimos no es lo mismo que treinta entre pocos.'),
          no('Son iguales: la diferencia es pequeña', 'No se puede decir sin saber de cuántas personas hablamos. ¿Qué número te hace falta?'),
          si('No se sabe todavía: falta saber cuánta gente vive en cada uno'),
        ], bien: 'Mira qué pasa cuando aparece ese dato.' }],
        despues: [{ vamos: 6, otra: 'Es como dos ollas de sopa: 3 cucharadas de sal en una olla gigante saben suave; 2 en una ollita quedan saladísimas.' }],
      },
      7: { pistas: ['No compares 6 con 5: compara qué parte del curso es cada número.', 'Saca la fracción de cada curso y simplifícala: ¿cuál parte es mayor?'] },
      8: {
        antes: [{ elige: 'En abril se vendió el triple de sombrillas y hubo el triple de gripas que en enero. ¿Qué puedes afirmar con solo esa tabla?', opciones: [
          no('Que las sombrillas causan gripa', 'Que dos cosas suban juntas no dice que una cause la otra. ¿La tabla habla de causas?'),
          no('Que en abril llovió más', 'Puede ser cierto, pero mira bien: ¿la tabla dice algo de lluvia?'),
          si('Que en abril se vendió el triple de sombrillas'),
        ], bien: 'Mira cuál se queda en los números.' }],
        despues: [{ vamos: 8, otra: 'En verano se vende más helado y hay más quemaduras de sol. Nadie se quema por comer helado: las dos cosas suben por otra razón.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Un truco: lee cada opción y pregúntate «¿esto lo veo en los números o lo estoy suponiendo yo?». Quédate con lo que ves.' }] },
      10: q('Grado 6 (40 estudiantes): 20 van a pie. Grado 11 (100 estudiantes): 30 van a pie. ¿Qué es correcto?', [
        no('En grado 11 caminan más, porque son 30', 'Treinta es más que veinte, sí. Pero ¿de cuántos estudiantes sale cada número?'),
        si('En grado 6 camina la mitad; en grado 11, menos de un tercio'),
        no('Nadie en grado 11 llega en bus', 'La tabla solo cuenta a los que caminan. ¿Dice algo del bus?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['No te quedes con el número más grande: busca cuántos hay en cada barrio.', 'Pasa cada cantidad a «tantos de cada 10» y compara.'] },
    },
    final: { elige: 'Para cerrar: un cartel dice en grande «¡El 90 % lo recomienda!» y en letra chica: «Encuesta a 10 empleados de la marca». ¿Qué se concluye?', opciones: [
      no('Que el producto es excelente para todos', 'El número grande impresiona. ¿A cuántas personas y a quiénes les preguntaron?'),
      si('Que el dato vale poco: son pocos y trabajan para la marca'),
      no('Que la letra chica no importa', 'Ahí está justo de dónde salen los datos. ¿Qué oficio cumple una nota así?'),
    ], bien: 'Mira cada pieza, compara con el total y no leas lo que no está: ya lees un texto discontinuo.' },
    nota: 'Las tablas y carteles de la lección son inventados y muy simples, para que se vea la idea; uno real trae más datos y notas.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-2.js
// Clase con tutor de icf-lc-discontinuo-2 (cómics y caricaturas: viñetas, globos, planos y color, lo que pasa entre
// viñetas e ironía). Antes de cada explicación, una predicción sobre cómo se lee el dibujo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-2'] = {
    saludo: 'Hoy vas a leer cómics como un detective: el borde de un globo, un color o un cuadro vacío también dicen cosas. Yo pregunto y tú miras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tres cuadros: una niña mira la lluvia, busca sus botas y salta en un charco. ¿En qué orden se leen?', [
        no('En cualquier orden: son dibujos sueltos', 'Si saltara al charco antes de buscar las botas, ¿la historia tendría sentido?'),
        si('De izquierda a derecha, como los renglones'),
        no('Primero el más llamativo', 'Lo llamativo atrae la vista, pero no cuenta la historia. ¿Cómo lees una página de un libro?'),
      ], 'Cada cuadro tiene su nombre. Mira.'),
      2: q('Un personaje dice «Ya voy» en un globo con forma de nube. ¿Qué significa esa nube?', [
        no('Que lo grita', 'Para gritar, los cómics usan otra forma, con puntas. ¿Qué pasa con lo que va dentro de una nube?'),
        no('Que lo dice el narrador', 'El narrador va en un recuadro, no en un globo. Este sale del personaje.'),
        si('Que lo piensa y nadie lo oye'),
      ], 'El borde dice cómo habla cada uno. Mira los cuatro.'),
      4: q('Primero se ve una niña diminuta en un patio enorme, todo en gris. ¿Qué te hace sentir ese dibujo?', [
        no('Que es muy importante', 'Lo importante suele verse grande y de cerca. Aquí es diminuta. ¿Cómo se siente alguien así?'),
        si('Que está sola'),
        no('Nada: el tamaño no dice nada', 'Prueba: ¿se siente igual un patio vacío y enorme que uno lleno de amigos?'),
      ], 'Nadie escribió una emoción. Mira cómo la dice el dibujo.'),
      6: {
        antes: [{ elige: 'Viñeta 1: un jarrón en la mesa y un balón en el aire. Viñeta 2: un niño barre con cara inocente. ¿Qué pasó entre las dos?', opciones: [
          no('Nada: el niño solo barre', 'Si no pasó nada, ¿por qué el balón estaba en el aire y por qué esa cara de inocente?'),
          si('El balón rompió el jarrón'),
          no('No se puede saber nada', 'No se dibujó, pero las pistas están. ¿Qué une el balón volando con alguien que barre?'),
        ], bien: 'No se ve, pero lo completas tú. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como llegar a la cocina y ver harina en el piso y a tu hermano con la cara blanca: nadie te lo contó, pero lo sabes.' }],
      },
      8: {
        antes: [{ elige: 'Una calle llena de huecos, un carro hundido hasta el techo y el alcalde diciendo: «¡Nuestras vías son un ejemplo!». ¿Qué piensa el caricaturista?', opciones: [
          no('Que las vías están muy bien', 'Eso dice el alcalde. Pero mira el dibujo: ¿el autor nos muestra vías buenas?'),
          si('Que las vías están mal y el alcalde no lo reconoce'),
          no('Que los carros son muy pesados', 'El carro no es el tema. ¿Qué choca entre lo que dice el globo y lo que se ve?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como cuando llueve a cántaros y alguien dice «qué día tan lindo para ir a la playa»: dice lo contrario y todos entienden la burla.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Separa dos voces: la del personaje, que va en el globo, y la del autor, que es todo el dibujo. Si no coinciden, cree al dibujo.' }] },
      10: q('Un señor carga diez bolsas plásticas y dice: «Yo sí cuido el planeta: traje mi termo». ¿Qué critica la caricatura?', [
        no('Nada: el señor cuida el planeta, como dice', 'Esa es la voz del personaje. ¿Qué muestran sus manos cargadas?'),
        no('Que los termos dañan el planeta', 'El termo aparece, pero no es lo criticado. ¿Qué contradice al señor en el dibujo?'),
        si('A quien dice cuidar el planeta y no lo hace'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Lee el globo del gerente y luego mira qué hay alrededor en el dibujo.', 'Si lo dicho y lo dibujado no coinciden, ¿a quién le cree el autor?'] },
    },
    final: { elige: 'Para cerrar: en una viñeta, un estudiante rodeado de libros cerrados y el celular en la mano dice: «Llevo cinco horas estudiando». ¿Qué expresa?', opciones: [
      no('Que el estudiante es muy juicioso', 'Esa es su voz. ¿Qué muestran los libros cerrados y el celular?'),
      si('Una burla: lo que dice no coincide con lo que hace'),
      no('Que los libros son aburridos', 'El autor no opina de los libros. Compara el globo con lo que se ve.'),
    ], bien: 'Viñetas en orden, globos, lo que falta y la ironía: ya lees un cómic de verdad.' },
    nota: 'En los cómics reales los globos y los planos se usan con más libertad; aquí se muestran las formas más comunes.',
  };
})();
;
//#archivo js/tutor-icf-lc-discontinuo-3.js
// Clase con tutor de icf-lc-discontinuo-3 (textos mixtos: titular, dato, voz y foto; piezas que se completan o se
// contradicen; la conclusión que cabe en todas; la foto que no prueba). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-discontinuo-3'] = {
    saludo: 'Hoy vas a leer una página con muchas piezas a la vez: titular, foto, datos y voces. Yo pregunto y tú pruebas qué aporta cada una.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una página de periódico hay titular, foto y texto largo. ¿Cuál da los datos con detalle?', [
        no('El titular', 'El titular es corto a propósito. ¿Caben ahí todos los detalles?'),
        no('La foto', 'La foto deja ver, pero no cuenta cifras ni explica. ¿Dónde se explica con calma?'),
        si('El texto'),
      ], 'Cada pieza aporta algo distinto. Mira.'),
      2: q('Una noticia del río trae: titular, «de 3 especies a 11 en cinco años», la voz de un pescador y una foto. ¿Qué pieza dice **cuánto** cambió?', [
        no('El titular', 'El titular da la noticia, pero ¿trae algún número?'),
        si('El dato de las especies'),
        no('La voz del pescador', 'Luis cuenta lo que significó para él. ¿Dice cuántas especies hay?'),
      ], 'Cada una aporta lo que las otras no tienen. Mira.'),
      4: {
        antes: [{ elige: 'Una encuesta dice: «9 de cada 10 exalumnos que contestaron tienen empleo». ¿Qué te preguntarías antes de creer que casi todos tienen empleo?', opciones: [
          no('Nada: 9 de 10 es un número claro', 'Fíjate en «que contestaron». ¿Contestaron todos?'),
          si('Quiénes no contestaron y por qué'),
          no('Cuánto gana cada uno', 'El sueldo es otro tema. La duda está en el grupo que respondió.'),
        ], bien: 'Mira qué trae la otra pieza.' }],
        despues: [{ vamos: 4, otra: 'Es como preguntar en un salón «¿quién trajo la tarea?» y contar solo las manos levantadas: los que no la trajeron no levantan la mano.' }],
      },
      5: { pistas: ['Piensa en cómo se respondía esa encuesta.', '¿Qué necesitaba una persona para poder contestar en una página web?'] },
      6: q('Una tabla dice: menos basura en el parque y más en el río. Un niño del parque dice: «Da gusto jugar aquí». ¿Qué conclusión es justa?', [
        no('La basura se acabó', 'Esa cabe en la voz del niño, pero choca con una parte de la tabla. ¿Qué pasó en el río?'),
        si('La basura bajó en el parque y subió en el río'),
        no('El parque está igual que antes', 'Choca con la tabla y con el niño. Revisa qué dice cada pieza.'),
      ], 'La buena cabe en todas las piezas. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Un método: toma cada conclusión y pásala por la tabla y luego por la voz. Si una de las dos la contradice, descártala.' }] },
      8: {
        antes: [{ elige: 'Foto: una cancha llena de niños. Pie: «Domingo en el barrio Las Flores». ¿Qué puedes afirmar?', opciones: [
          no('Que en la ciudad los niños juegan mucho', 'La foto es de un barrio. ¿Sabes qué pasa en los demás?'),
          no('Que la cancha siempre está llena', 'La foto es de un día. ¿Sabes cómo está el lunes?'),
          si('Que ese domingo había niños jugando en esa cancha'),
        ], bien: 'Mira por qué las otras dicen de más.' }],
        despues: [{ vamos: 8, otra: 'Una foto es como una ventana abierta un segundo: ves ese pedacito, en ese momento. No ves la calle entera ni lo que pasa mañana.' }],
      },
      9: { pistas: ['Busca las palabras que agrandan: «nadie», «toda la ciudad», «siempre».', 'La que se queda solo en lo que el pie de foto dice (cuándo y dónde) no se tacha.'] },
      10: q('Titular: «Más turistas en el pueblo». Gráfica: de 2 000 a 5 000. Una vendedora: «Vendo más, pero el arriendo se me duplicó». ¿Qué se concluye?', [
        no('A todos en el pueblo les fue mejor', 'Pruébala con la voz de la vendedora. ¿A ella todo le salió mejor?'),
        no('La vendedora vende menos que antes', 'Ella misma dice lo contrario. Vuelve a leer su frase.'),
        si('Llegaron más turistas, aunque no todo fue ganancia'),
      ], 'Mira cómo se prueba cada opción con las tres piezas.'),
    },
    final: { elige: 'Para cerrar: titular «Los jóvenes ya no leen». Gráfica: libros prestados bajaron. Voz: «Leo todo en el celular», dice una joven. ¿Qué crítica al titular es justa?', opciones: [
      no('Ninguna: la gráfica lo prueba', 'La gráfica habla de libros prestados. ¿Y lo que cuenta la joven?'),
      si('Dice de más: bajó el préstamo, pero algunos leen de otra forma'),
      no('Que la joven miente', 'Nada en las piezas dice que mienta. Pon la conclusión a prueba con cada una.'),
    ], bien: 'Qué aporta cada pieza y qué conclusión cabe en todas: ya lees una página completa.' },
    nota: 'Las noticias y gráficas de la lección son inventadas para practicar; los datos no son reales.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-1.js
// Clase con tutor de icf-lc-estructura-1 (función de párrafos y oraciones: qué hace cada parte, comienzos que anuncian,
// sostener o adornar, idea y prueba, respuesta a otro). Antes de cada explicación, el estudiante predice qué hace un fragmento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-1'] = {
    saludo: 'Hoy vas a leer un texto como se mira un equipo en la cancha: no solo de qué habla, sino qué trabajo hace cada parte. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Cayó un árbol. El viento sopló toda la noche». Las dos hablan de lo mismo. ¿Hacen el mismo trabajo?', [
        no('Sí: si hablan de lo mismo, hacen lo mismo', 'Un martillo y un serrucho trabajan en la misma mesa, pero no hacen lo mismo. ¿Qué aporta la segunda que la primera no?'),
        si('No: una cuenta el hecho y la otra dice por qué pasó'),
        no('No: la segunda cambia de tema', 'Las dos tratan del árbol y del viento de esa noche. El tema sigue; lo que cambia es otra cosa.'),
      ], 'Eso que cambia tiene nombre: la función. Mira.'),
      2: q('Un texto tiene tres párrafos sobre un barrio sin agua. ¿Qué crees que hace cada uno?', [
        no('Los tres dicen lo mismo con otras palabras', 'Si repitieran lo mismo, sobrarían dos. Piensa en un equipo: ¿todos juegan de arqueros?'),
        si('Cada uno cumple un papel distinto, como en un equipo'),
        no('Solo el primero importa; los demás rellenan', 'Si quitas el último y era el que traía la salida, ¿el texto queda completo?'),
      ], 'Mira qué papel juega cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Un truco: para cada oración pregúntate si **cuenta** algo que pasó, **explica por qué** pasó o **pide** que algo pase.' }] },
      4: {
        antes: [{ elige: 'Un párrafo dice que el 40 % de los estudiantes llega tarde. El siguiente empieza «Eso significa que pierden la primera clase». ¿Qué hace ese segundo párrafo?', opciones: [
          no('Da otro dato distinto', 'No trae un número nuevo: mira la palabra «eso». ¿A qué apunta y qué hace con ella?'),
          si('Muestra por qué el dato es un problema'),
          no('Propone una solución', 'Proponer sería decir qué hacer. ¿Esa oración dice qué hacer o qué pasa por el dato?'),
        ], bien: 'Un párrafo se entiende frente al anterior. Mira la cadena completa.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una conversación en familia: uno cuenta, otro se preocupa, otro propone, alguien no está de acuerdo y el primero le contesta. Cada turno responde al anterior.' }],
      },
      5: { pistas: ['Las primeras palabras de cada párrafo delatan su trabajo.', '«Conviene» dice qué hacer; «algunos creen» trae una voz que no está de acuerdo.'] },
      6: q('«Hay que poner semáforo en la esquina». ¿Qué oficio cumple esa oración?', [
        no('Da la causa de algo', 'Una causa explica por qué pasó algo. ¿Esa oración explica algo o dice qué hacer?'),
        no('Compara dos situaciones', 'Para comparar se necesitan dos cosas lado a lado. ¿Cuántas situaciones ves ahí?'),
        si('Propone qué hacer'),
      ], 'Ese es uno de los oficios más usados. Mira los demás.'),
      8: q('Un texto sobre las cartas abre con: «¿Por qué ya casi nadie escribe cartas?». ¿Qué hace ese primer párrafo?', [
        no('Responde la pregunta de una vez', 'Una pregunta abre algo, no lo cierra. ¿Ya sabes la respuesta con solo leerla?'),
        si('Pone el asunto sobre la mesa'),
        no('Da un ejemplo de alguien que escribe', 'Un ejemplo cuenta un caso concreto. ¿Aparece alguna persona o caso en esa pregunta?'),
      ], 'Sigue párrafo por párrafo.'),
      9: { antes: [{ solo: 'cero', di: 'Lee solo las tres o cuatro primeras palabras de cada párrafo. Casi siempre ahí está su oficio: «conviene» aconseja, «porque» explica, «así» muestra lo que resulta.' }] },
      10: q('Un párrafo empieza «La primera causa es…». ¿Qué esperas encontrar más adelante?', [
        no('Un ejemplo de esa causa, y nada más', 'Fíjate en la palabra «primera». Si hay primera, ¿qué número esperas después?'),
        si('Otra causa más'),
        no('La conclusión de inmediato', 'Se puede concluir al final, sí, pero «primera» promete algo antes de cerrar.'),
      ], 'Los comienzos son el mapa del texto.'),
      12: {
        antes: [{ elige: '¿Cuál de estos comienzos NO puede abrir un texto?', opciones: [
          no('«Muchas casas botan el aceite por el lavaplatos»', 'Esa oración presenta algo nuevo sin apoyarse en nada. ¿Necesita que algo venga antes?'),
          si('«Ese hábito tapa las tuberías»'),
          no('«El aceite usado se puede reciclar»', 'Esa se entiende sola: cuenta algo sin señalar hacia atrás.'),
        ], bien: 'Las palabras que apuntan hacia atrás ordenan el texto.' }],
        despues: [{ vamos: 12, otra: 'Es como un chiste que empieza «Y entonces él le dijo…»: si nadie sabe quién es «él», falta algo antes. Una palabra como «ese» funciona igual.' }],
      },
      14: q('«Todavía recuerdo el olor del pan en casa de mi abuela». ¿Qué hace esa oración?', [
        no('Define qué es el pan', 'Definir sería decir qué es algo: «el pan es…». ¿Dice eso la oración?'),
        si('Evoca: trae un recuerdo'),
        no('Recomienda comer pan', 'Recomendar sería «hay que…» o «es mejor…». ¿Aparece alguna de esas?'),
      ], 'Mira los cuatro oficios con sus palabras pista.'),
      16: q('Idea: «Las ferias del barrio ayudan a la economía». ¿Cuál oración NO la sostiene?', [
        no('«Dan trabajo a muchos vecinos»', 'Si quitas esa, ¿la idea pierde una razón? Dar trabajo tiene mucho que ver con la economía.'),
        si('«Las carpas son de colores»'),
        no('«Los vendedores pagan sus arriendos con lo que ganan»', 'Pagar arriendos con lo ganado habla de dinero. ¿Quitarla deja la idea igual de firme?'),
      ], 'Hay una prueba fácil para saberlo.'),
      18: q('Idea: «Leer en voz alta ayuda a los niños». «El libro tenía tapa azul». ¿Qué hace esa oración frente a la idea?', [
        no('La prueba con un caso', 'Una prueba muestra que la idea se cumple. ¿El color de la tapa demuestra que leer ayude?'),
        no('Explica por qué leer ayuda', 'Explicar sería decir cómo o por qué ayuda. ¿Qué dice el color sobre eso?'),
        si('Solo adorna'),
      ], 'Mira las cuatro oraciones y cuáles sostienen.'),
      20: {
        antes: [{ elige: '«El agua quita la sed rápido. En la obra, los obreros tomaban agua y seguían trabajando». ¿Cuál resumen es justo?', opciones: [
          no('Los obreros de la obra tomaban agua', 'Eso es cierto, pero solo cuenta la escena. ¿Para qué se contó lo de la obra?'),
          no('Sin agua es imposible hacer cualquier cosa', 'Fíjate en «imposible» y «cualquier». ¿El texto promete tanto?'),
          si('El agua quita la sed rápido, como se vio en la obra'),
        ], bien: 'La prueba apoya; la idea es lo que demuestra.' }],
        despues: [{ vamos: 20, otra: 'Como un abogado: la foto del choque es la prueba, pero lo que defiende es quién tuvo la culpa. Resumir solo la foto se queda corto.' }],
      },
      21: { pistas: ['Pon cada resumen al lado de las dos oraciones y mira si se pasa, cubre o se queda corto.', 'Uno de ellos promete más que «necesitan luz»; otro solo habla del clóset.'] },
      22: q('Te preguntan qué función cumple: «Por ejemplo, mi primo ahorró así para su bicicleta». ¿Cómo empiezas a responder?', [
        no('Diciendo que habla de una bicicleta', 'Eso dice de qué habla. Te preguntan otra cosa: ¿para qué está ahí esa oración?'),
        si('Con un verbo: qué hace frente a lo anterior'),
        no('Mirando si es la última oración', 'El puesto no basta. Una oración del final puede dar un dato y no cerrar nada.'),
      ], 'Función se responde con un verbo.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntale a la segunda oración: ¿para qué estás aquí? Si contesta «por qué» de la primera, ya tienes su función.' }] },
      24: q('«Hay quien pide cerrar la biblioteca. No obstante, es el único lugar con internet gratis». ¿De quién es la idea de cerrarla?', [
        no('Del autor', 'Fíjate en «hay quien pide». ¿Habla el autor por sí mismo o cuenta lo que dicen otros?'),
        si('De otras personas, y el autor le contesta'),
        no('De nadie: es un dato', 'Un dato no se «pide». Alguien quiere algo: ¿quién?'),
      ], 'Hay que distinguir la idea ajena, la respuesta y la salida.'),
      26: q('«Solo los socios pueden sacar libros. A Ana le prestaron uno». ¿Qué puedes asegurar de Ana?', [
        no('Que le gusta leer', 'Ninguna oración cuenta qué siente Ana. ¿Lo dicho obliga a aceptarlo?'),
        si('Que es socia'),
        no('Nada: no se dice nada de ella', 'Sí se dice algo: le prestaron un libro. Júntalo con la palabra «solo».'),
      ], 'Ese es el escalón de lo deducido.'),
      28: q('En «Como llovió, se suspendió el partido», ¿qué hace «como»?', [
        no('Compara la lluvia con el partido', 'Prueba cambiar «como» por «porque». ¿La oración sigue teniendo sentido?'),
        si('Da la causa'),
        no('Da un ejemplo', 'Un ejemplo muestra un caso de algo dicho. ¿De qué sería caso la lluvia?'),
      ], 'Una misma palabra puede hacer trabajos distintos. Mira los errores.'),
      30: {
        antes: [{ elige: 'Alguien dice que los libros de papel van a desaparecer. El autor responde: «Claro, se venden menos que antes». ¿Qué hace esa oración?', opciones: [
          no('Muestra que el autor está de acuerdo con todo', 'El autor discute la idea del comienzo. Aceptar un pedacito no es aceptarlo todo.'),
          si('Concede una parte del otro lado'),
          no('Da un ejemplo de un libro', 'No aparece ningún libro concreto. Mira la palabra que abre la oración.'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 30, otra: 'Como en una discusión de amigos: «Bueno, sí, el bus es más barato… pero el metro llega primero». El «sí» da algo para luego ganar el punto.' }],
      },
      32: { pistas: ['Fíjate qué hace la última con la idea del veneno.', '¿El agua limpia apoya lo del veneno o lo pone en duda?'] },
    },
    final: { elige: 'Para cerrar: «Hay que sembrar árboles en el colegio. En el patio no hay sombra y a mediodía nadie aguanta». ¿Qué función cumple la segunda oración?', opciones: [
      no('Habla del patio del colegio', 'Eso es el tema. La pregunta es para qué está esa oración frente a la primera.'),
      no('Concluye el texto', 'Va al final, pero no recoge nada. Mira qué hace con lo de sembrar.'),
      si('Da una razón para sembrar los árboles'),
      no('Solo adorna la escena', 'Quítala: ¿la propuesta queda igual de firme o pierde su porqué?'),
    ], bien: 'Pregúntale a cada parte qué hace y ya lees la estructura de cualquier texto.' },
    nota: 'Los nombres de las funciones (proponer, objetar, conceder…) son una guía: un fragmento real puede cumplir dos a la vez.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-2.js
// Clase con tutor de icf-lc-estructura-2 (conectores y relaciones: sumar, oponer, limitar, causa y resultado, pronombres,
// signos y alcance). Antes de cada explicación, el estudiante predice qué relación arma una palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-2'] = {
    saludo: 'Hoy vas a ver cómo unas palabras pequeñas, los conectores, deciden qué tienen que ver dos ideas. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«No compré pan ___ había arepas». ¿Qué palabra deja la segunda idea como la razón de la primera?', [
        no('«y»', '«Y» pone una idea al lado de la otra, como en una lista. ¿Dice por qué no compraste pan?'),
        si('«porque»'),
        no('«pero»', '«Pero» anuncia un choque. ¿Chocan no comprar pan y tener arepas, o una explica la otra?'),
      ], 'La palabra que junta dos ideas se llama conector. Mira.'),
      2: q('«Hizo sol ___ fuimos a la playa». Si cambias el conector, ¿qué cambia?', [
        no('Nada: los hechos son los mismos', 'Los hechos sí, pero compara «y fuimos» con «pero no fuimos». ¿Te cuentan lo mismo?'),
        si('La relación entre las dos ideas'),
        no('El tema de la oración', 'El sol y la playa siguen ahí con cualquier conector. Lo que se mueve es otra cosa.'),
      ], 'El conector es como una bisagra. Mira tres.'),
      1: { antes: [{ solo: 'cero', di: 'Tapa el conector con el dedo y pregúntate: ¿la segunda idea se **suma**, **choca**, **explica** la primera o **resulta** de ella?' }] },
      4: q('«La película es larga. Ahora bien, no aburre». ¿Qué hace «ahora bien»?', [
        no('Niega que sea larga', 'Fíjate: el texto no retira lo de «larga». ¿Sigue siendo larga al final?'),
        si('Lo acepta y le pone un tope'),
        no('Da la causa de que sea larga', 'Una causa diría por qué es larga. ¿Explica eso «no aburre»?'),
      ], 'Unos conectores chocan; otros solo ponen un tope.'),
      6: {
        antes: [{ elige: '«La ruta nueva es rápida. Ahora bien, pasa poco». Después de eso, ¿la ruta sigue siendo rápida?', opciones: [
          no('No: «ahora bien» borra lo anterior', 'Piensa en «la sopa está rica; ahora bien, un poco salada». ¿Dejó de estar rica?'),
          si('Sí, pero con un límite'),
          no('Ya no se sabe', 'El texto no se contradice: dijo dos cosas que pueden ser ciertas juntas.'),
        ], bien: 'Chocar no siempre es borrar. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como un semáforo en amarillo: no dice «para», dice «sigue, pero con cuidado». «Ahora bien» deja pasar la idea con una advertencia.' }],
      },
      8: q('«Llegó tarde, ya que perdió el bus». ¿Qué viene después de «ya que»?', [
        no('El resultado de llegar tarde', 'Pregúntate qué pasó primero: ¿perder el bus o llegar tarde?'),
        si('La causa'),
        no('Una idea que se opone', 'Perder el bus y llegar tarde no chocan: van en la misma dirección.'),
      ], 'Hay conectores de causa y conectores de resultado.'),
      10: {
        antes: [{ elige: '«Llevé paraguas; ___, llegué empapado». Antes de elegir el conector, ¿qué conviene decir?', opciones: [
          no('Cuál conector suena más elegante', 'Sonar bonito no dice si encaja. ¿Qué pasa entre llevar paraguas y mojarse?'),
          si('Qué relación hay: aquí las ideas chocan'),
          no('Cuál conector es más corto', 'El largo no importa. Un conector corto puede decir lo contrario de lo que necesitas.'),
        ], bien: 'Primero la relación y luego la ficha.' }],
        despues: [{ vamos: 10, otra: 'Como en la ferretería: primero dices «necesito algo para apretar un tornillo» y después escoges el destornillador. No al revés.' }],
      },
      11: { pistas: ['Tapa el hueco y di qué pasa entre las dos partes.', 'Una parte resulta de la otra, otra da una razón y otra choca con el sueño.'] },
      12: q('«El parque es bonito. ___, es seguro». ¿Qué conector agrega otra idea del mismo lado?', [
        no('«Por ejemplo»', '«Por ejemplo» trae un caso concreto de lo dicho. ¿Ser seguro es un caso de ser bonito?'),
        no('«Es decir»', '«Es decir» repite con otras palabras. ¿Seguro significa lo mismo que bonito?'),
        si('«Además»'),
      ], 'Hay conectores que suman, muestran o resumen.'),
      14: q('«Asimismo» y «además», ¿son de la misma familia?', [
        no('No: «asimismo» opone', 'Prueba: «El barrio es limpio; asimismo, es tranquilo». ¿Chocan las dos cosas?'),
        si('Sí: los dos suman'),
        no('No: «asimismo» trae una causa', 'Pregunta si la segunda idea explica la primera. ¿Ser tranquilo explica ser limpio?'),
      ], 'Mira las tres familias con más palabras.'),
      16: q('Se fue la luz, la nevera no enfrió, la leche se dañó. ¿Cuál va primero en la cadena?', [
        no('La leche se dañó', 'Pregúntale a la leche: ¿por qué te dañaste? Si hay un porqué, algo pasó antes.'),
        no('La nevera no enfrió', 'Pregúntale a la nevera por qué no enfrió. ¿Hay algo en la lista que lo explique?'),
        si('Se fue la luz'),
      ], 'Cada hecho empuja al siguiente. Mira.'),
      18: {
        antes: [{ elige: '«El pescador arregla las redes y las cuelga». ¿Qué cuelga?', opciones: [
          no('Al pescador', '«Las» es femenino y plural. ¿«El pescador» es así?'),
          si('Las redes'),
          no('No se puede saber', 'Sí se puede: busca un nombre femenino y plural antes de «las».'),
        ], bien: 'Las palabras cortas apuntan a algo dicho antes.' }],
        despues: [{ vamos: 18, otra: 'Es como cuando alguien dice «pásamela» en la mesa: miras qué cosa femenina está cerca y tiene sentido pasar. Con «lo», «la», «les» haces lo mismo.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Primero mira si «lo» es masculino o femenino, y si es uno o varios. Después prueba poner el nombre en su lugar.' }] },
      20: q('Texto: «El pueblo creció porque llegó la carretera». ¿Cuál opción cambia la relación?', [
        no('«La carretera hizo crecer el pueblo»', 'Ahí la carretera sigue siendo la que provoca. Mira quién causa a quién.'),
        si('«Llegó la carretera porque el pueblo creció»'),
        no('«Llegó la carretera; por eso, el pueblo creció»', '«Por eso» trae el resultado, y el resultado sigue siendo que creció. ¿Se volteó algo?'),
      ], 'Las mismas palabras pueden esconder otra flecha.'),
      21: { pistas: ['Busca en cada opción qué pone como causa.', 'Solo una deja el precio como lo que provocó la caída.'] },
      22: q('«Necesito tres cosas: arroz, huevos y sal». ¿Qué hacen los dos puntos?', [
        no('Cierran la oración', 'Después de los dos puntos todavía viene algo. ¿Quién cierra de verdad?'),
        si('Anuncian lo que viene'),
        no('Separan dos ideas opuestas', '¿Chocan «tres cosas» y la lista? La lista cumple lo que se prometió.'),
      ], 'Los signos también relacionan ideas.'),
      24: q('«El salón hoy sirve para danza y reuniones. Antes prestaba bicicletas, pero se suspendió». Hoy sirve para todo, EXCEPTO…', [
        no('Danza', 'Esa aparece y el texto la da como algo de hoy.'),
        no('Reuniones', 'Esa también sigue activa. Busca la que el texto da por terminada.'),
        si('Prestar bicicletas'),
      ], 'Que la palabra aparezca no basta.'),
      26: q('El texto dice «la feria cambia de lugar cada año». ¿Cuál frase dice lo mismo?', [
        no('La feria nunca cambia de lugar', 'Eso dice lo contrario. Compara «cada año» con «nunca».'),
        si('Cada año la feria se hace en otro sitio'),
        no('La feria cambia de lugar cada día', 'Ahí el tiempo se encoge mucho. ¿Cada año o cada día?'),
      ], 'El alcance es hasta dónde llega lo dicho.'),
      28: {
        antes: [{ elige: '«Perdió el bus; ___, llegó tarde». ¿Cuál completa bien?', opciones: [
          no('«por el contrario»', 'Se parece a la buena, pero mira: ¿llegar tarde es lo contrario de perder el bus?'),
          si('«por lo tanto»'),
          no('«es decir»', '«Es decir» repetiría lo mismo con otras palabras. ¿Perder el bus es lo mismo que llegar tarde?'),
        ], bien: 'Mira los tres tropiezos más comunes.' }],
        despues: [{ vamos: 28, otra: 'Es como confundir dos llaves que se parecen: entran, pero no abren. Un conector parecido no sirve si arma otra relación.' }],
      },
      29: { pistas: ['En cada oración, di qué provocó qué.', 'Una dice que abrir ventanas calienta; otra usa un conector que solo repite.'] },
      30: q('«Bajó los precios. ___, vendió menos». ¿Qué relación hay entre las dos ideas?', [
        no('Resultado: bajar precios hizo vender menos', 'Lo esperado al bajar precios es vender más. ¿Pasó lo esperado?'),
        si('Choque: pasó lo contrario de lo esperado'),
        no('Ejemplo: vender menos es un caso de bajar precios', 'Un caso muestra lo dicho. Aquí la segunda idea sorprende, no ilustra.'),
      ], 'Así se resuelve en el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de mirar las fichas, piensa qué se esperaba de una buena cosecha y compáralo con lo que pasó.' }] },
    },
    final: { elige: 'Para cerrar: «Estudió toda la semana. ___, el examen le salió mal». ¿Qué conector va?', opciones: [
      no('«Por eso»', 'Eso diría que estudiar hizo que le fuera mal. ¿Tiene lógica?'),
      si('«Sin embargo»'),
      no('«Además»', '«Además» suma algo del mismo lado. ¿Estudiar y que salga mal van para el mismo lado?'),
      no('«Es decir»', 'Aquí no se repite nada con otras palabras: son dos hechos distintos.'),
    ], bien: 'Primero la relación, luego el conector: así se leen los textos por dentro.' },
    nota: 'Las familias de conectores son una guía: algunos, como «como» o «mientras», cambian de familia según la oración.',
  };
})();
;
//#archivo js/tutor-icf-lc-estructura-3.js
// Clase con tutor de icf-lc-estructura-3 (voces en una crónica: quién cuenta, quién habla, citas directas e indirectas,
// para qué se cita, pronombres, tiempo y actitudes). Antes de cada explicación, el estudiante predice de quién es cada idea.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-3'] = {
    saludo: 'Hoy vas a escuchar un texto como una conversación: quién cuenta, quién habla y de quién es cada idea. Yo pregunto y tú buscas las marcas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Llegué al taller temprano. “Este cuero viene de lejos”, me dijo el artesano». ¿Quién cuenta la historia?', [
        no('El artesano', 'El artesano habla, sí, pero solo dentro de las comillas. ¿Quién dice «llegué»?'),
        si('Alguien que estuvo ahí y habla de sí mismo'),
        no('Nadie en especial: es un texto informativo', 'Fíjate en «llegué» y en «me dijo». Esas palabras tienen dueño.'),
      ], 'Ese que cuenta se llama narrador o, en una crónica, cronista.'),
      2: q('«Mi papá dice: “Mañana llueve”». ¿De quién es la idea de que mañana llueve?', [
        no('De quien escribe', 'Quien escribe solo la cuenta. ¿Quién la dijo con sus propias palabras?'),
        si('Del papá'),
        no('De la radio', 'En la oración no aparece ninguna radio. Mira quién va antes de las comillas.'),
      ], 'Quien escribe no siempre es quien dice cada idea.'),
      1: { antes: [{ solo: 'cero', di: 'Busca un verbo hecho por «yo»: caminé, llegué, vi. Esa es la primera persona.' }] },
      4: q('«Según la capitanía, el puerto cierra a las seis». ¿Quién sostiene que cierra a las seis?', [
        no('El narrador', 'El narrador lo trae, pero «según» le pasa la palabra a alguien. ¿A quién?'),
        si('La capitanía'),
        no('Todo el mundo lo sabe', 'Nada en la oración dice que lo sepan todos. Hay una marca que tiene dueño.'),
      ], 'En un texto suenan varias voces. Mira sus marcas.'),
      6: {
        antes: [{ elige: '«Algunos visitantes la llaman la mejor playa del país». ¿Es una opinión del autor?', opciones: [
          no('Sí, porque está en su texto', 'Estar escrito en el texto no lo vuelve suyo. ¿Quiénes la llaman así?'),
          si('No, es de algunos visitantes'),
          no('Sí, porque no lleva comillas', 'No todas las voces van entre comillas. «La llaman» también le da la idea a otros.'),
        ], bien: 'Cada idea tiene una marca que dice de quién es.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un chat de grupo: cada mensaje lleva el nombre de quien lo envió. En un texto, ese nombre lo ponen las comillas, «según» o «creo».' }],
      },
      7: { pistas: ['Mira el verbo de cada idea: «consideran», «dice» o una primera persona.', 'Hay una idea con comillas, otra con «consideran» y otra con «salí».'] },
      8: q('«Juan dijo: “Tengo hambre”» y «Juan dijo que tenía hambre». ¿Qué cambia?', [
        no('El significado: en una tiene hambre y en la otra no', 'Las dos dicen que Juan tiene hambre. Lo que cambia es cómo llegan sus palabras.'),
        si('Una copia sus palabras y la otra las cuenta'),
        no('Nada: son idénticas', 'Mira las comillas y el verbo: «tengo» frente a «tenía». Algo sí cambió.'),
      ], 'Citar tal cual o contar con otras palabras.'),
      10: q('«Según la dueña, cerraban a las nueve». ¿Es cita directa o indirecta?', [
        no('Directa, porque nombra a la dueña', 'Nombrar a alguien no basta. ¿Ves sus palabras exactas entre comillas?'),
        si('Indirecta'),
        no('No es cita: es un dato', 'La idea viene de alguien: «según» lo indica. Sí se está citando.'),
      ], 'Mira cuatro citas y decide.'),
      11: { antes: [{ solo: 'cero', di: 'Para saber si es directa, busca dos cosas a la vez: **comillas** y las palabras **tal cual** las dijo esa persona.' }] },
      12: q('El alcalde dice «reubicación» y los vendedores dicen «desalojo» del mismo hecho. ¿Por qué?', [
        no('Porque no saben lo que pasó', 'Los dos estuvieron ahí. Lo que cambia no es lo que saben, sino lo que quieren mostrar.'),
        si('Cada uno escoge la palabra que le sirve a su interés'),
        no('Porque son palabras sinónimas', 'Compara cómo suena cada una. ¿Te da la misma impresión «reubicar» que «desalojar»?'),
      ], 'La palabra escogida delata a quien habla.'),
      14: {
        antes: [{ elige: 'Un tendero dice: «El parque nuevo será un imán». ¿Qué quiere decir?', opciones: [
          no('Que tiene piezas de metal', 'Es una imagen, no un dato. ¿Qué hace un imán con lo que está cerca?'),
          si('Que va a atraer gente'),
          no('Que es peligroso', 'Un imán no hace daño: atrae. Piensa qué le conviene a un tendero.'),
        ], bien: 'Las imágenes se traducen a una frase sencilla.' }],
        despues: [{ vamos: 14, otra: 'Es como cuando dices «estoy muerto» después del partido: nadie piensa que moriste. Traduces: «estoy muy cansado». Con las imágenes de un texto haces lo mismo.' }],
      },
      15: { pistas: ['Pregúntale a cada imagen qué hace en la vida real: una puerta, el pan, un atajo.', 'Una puerta deja pasar a algo mejor; quedarse sin pan es quedarse sin con qué vivir.'] },
      16: q('Preguntan: «¿Qué piensa el artesano de la competencia?». ¿Qué comienzo de párrafo buscarías?', [
        no('El que usa la palabra «competencia» exacta', 'Puede que el texto diga lo mismo con otras palabras. ¿Quiénes compiten con un artesano?'),
        si('El que habla de quienes venden lo mismo, como las fábricas'),
        no('El primero, porque ahí está todo', 'El primero presenta al personaje. Cada párrafo promete algo distinto.'),
      ], 'Une la palabra clave con un comienzo que signifique lo mismo.'),
      18: q('«El concejal dice que sobran bibliotecas. Pero cada tarde hay fila para entrar». ¿El autor está de acuerdo con el concejal?', [
        no('Sí, porque lo cita', 'Citar no es firmar. ¿Qué hace el «pero» con lo que dijo el concejal?'),
        si('No: lo cita para discutirle'),
        no('No se puede saber', 'Sí hay señal: la palabra que viene después de la cita y el dato que trae.'),
      ], 'Un autor cita para algo. Mira dos casos.'),
      20: {
        antes: [{ elige: '«El periodista miró el fogón de leña. Él lo fotografió». ¿Quién tomó la foto?', opciones: [
          no('El fogón', '«Él» puede apuntar a los dos nombres masculinos. ¿Cuál de ellos puede tomar fotos?'),
          si('El periodista'),
          no('No se puede saber', 'Género y número no deciden aquí, pero el sentido sí. Pregunta quién puede hacer eso.'),
        ], bien: 'Cuando dos nombres coinciden, manda el sentido.' }],
        despues: [{ vamos: 20, otra: 'Como en una foto con dos personas de camiseta roja: si dicen «el que está tocando guitarra», ya no importa el color, importa qué está haciendo.' }],
      },
      22: q('«Don Luis devolvió la billetera que encontró. Nunca cobra de más». ¿Qué puedes decir de él?', [
        no('Que es rico', 'Ninguna acción habla de su dinero. ¿Qué muestran devolver y no cobrar de más?'),
        si('Que es honrado'),
        no('Nada: el texto no lo califica', 'No lo dice con un adjetivo, pero lo muestra con lo que hace. Eso también cuenta.'),
      ], 'Una actitud se deduce de las acciones.'),
      23: { antes: [{ solo: 'cero', di: 'Hay tres escalones: lo que **está escrito**, lo que **muestran** sus gestos y lo que **nada apoya**. Ubica cada frase en uno.' }] },
      24: q('Una crónica dice: «A las diez sonó el timbre del recreo». ¿Esa marca para qué sirve?', [
        no('Para decir quién habla', 'Una hora no tiene dueño de voz. ¿Qué te ubica?'),
        si('Para ubicar cuándo pasó'),
        no('Para dar la opinión del cronista', 'Una hora no opina. Es un dato que pone el hecho en algún lugar.'),
      ], 'Las marcas de tiempo arman la línea de la crónica.'),
      26: q('«Según una encuesta, la mitad del barrio no lee». ¿Eso es una verdad probada?', [
        no('Sí: si hay encuesta, es cierto', 'Una encuesta es una voz más. ¿El autor dice que la revisó o solo la trae?'),
        si('No: es lo que dice esa encuesta'),
        no('Sí, porque el autor lo escribió', 'Escribirlo no es afirmarlo como suyo. Mira la palabra que abre la oración.'),
      ], 'Mira los tres errores más comunes con las voces.'),
      28: {
        antes: [{ elige: '«Algunos padres quieren más tareas. La rectora dice que basta con leer. Yo creo que lo importante es jugar». Según el autor, ¿qué es lo importante?', opciones: [
          no('Más tareas', 'Esa idea tiene dueño: «algunos padres». ¿Es la voz de quien escribe?'),
          no('Leer', '«Dice que» le da esa idea a otra persona. Busca la marca de primera persona.'),
          si('Jugar'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 28, otra: 'Es como un presentador de noticias que pasa el micrófono: primero habla un padre, luego la rectora, y solo al final él dice lo que piensa. «Según el autor» pregunta por ese último turno.' }],
      },
      30: { pistas: ['Mira qué palabra abre la primera oración.', 'La otra persona dice «a mí me sonó igual»: ella no cree que mejoró.'] },
    },
    final: { elige: 'Para cerrar: «El vendedor jura que su mango es el más dulce. Lo probé: estaba ácido». ¿Qué piensa el autor del mango?', opciones: [
      no('Que es el más dulce', 'Esa es la voz del vendedor: «jura que». ¿Qué dice quien lo probó?'),
      no('No da su opinión', 'Sí la da, en primera persona. Busca «probé».'),
      si('Que estaba ácido'),
    ], bien: 'Cada idea tiene dueño: ya sabes buscar sus marcas.' },
    nota: 'Las marcas de voz (comillas, «según», «creo») son las más comunes; un texto también puede dar una idea ajena sin marcarla.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-1.js
// Clase con tutor de icf-lc-evalua-1 (supuestos, intención del autor, recursos y límites, supuesto frente a premisa).
// Antes de cada explicación, una predicción sobre lo que el texto da por hecho o busca en el lector.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-1'] = {
    saludo: 'Hoy vas a leer lo que un texto no escribe pero necesita, y para qué fue escrito. Yo pregunto antes y tú lo compruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu mamá te dice: «Lleva sombrilla». Nadie habló del clima. ¿Qué está dando por hecho?', [
        no('Que la sombrilla es bonita', 'Si fuera por bonita, no te diría que la lleves justo hoy. ¿Para qué sirve una sombrilla?'),
        si('Que va a llover'),
        no('Nada: es solo un consejo', 'Todo consejo tiene una razón. Si hiciera un sol seco, ¿tendría sentido decirlo?'),
      ], 'Eso que no se dice tiene nombre. Mira.'),
      2: {
        antes: [{ elige: '«Hay que poner más buses para que la gente deje el carro». ¿Qué necesita ser cierto para que esa idea funcione?', opciones: [
          no('Que los buses son grandes', 'Es cierto, pero si los buses fueran pequeños, ¿la idea se caería?'),
          si('Que si hay más buses, la gente los usará'),
          no('Que la gente deja el carro por gusto', 'Si la gente lo dejara por puro gusto, no harían falta más buses. ¿Ayuda eso a la idea?'),
        ], bien: 'Mira cómo se prueba un supuesto.' }],
        despues: [{ vamos: 2, otra: 'Un supuesto es como la pata escondida de una mesa: no la ves desde arriba, pero si la quitas, todo se viene al piso.' }],
      },
      3: { pistas: ['Niega cada opción en voz alta: «los niños NO…». ¿Con cuál la propuesta ya no sirve?', 'Regalar libros solo sirve si, al tenerlos, los niños hacen algo con ellos.'] },
      4: q('Un texto dice: «Vuelva a mirar su plato antes de botarlo», da un dato de toneladas botadas y habla del abuelo que sembró. ¿Qué busca el autor en ti?', [
        no('Solo informarte cuánta comida se bota', 'El dato está, pero mira la primera frase: le habla a usted y le pide algo.'),
        no('Que sientas lástima por los campesinos', 'La emoción está en una frase. Pero ¿qué quiere que hagas después de sentirla?'),
        si('Que no desperdicies comida'),
      ], 'La intención es del texto completo. Mira.'),
      6: q('Alguien dice: «Mi vecina tomó esa agua y se curó». ¿Qué tanto prueba eso?', [
        no('Que el agua cura a todos', 'Es un solo caso. ¿Basta una vecina para hablar de todo el mundo?'),
        si('Muestra un caso, pero no prueba que funcione siempre'),
        no('Nada: las anécdotas siempre mienten', 'Una anécdota puede ser verdad. El problema no es si es cierta, sino cuánto alcanza.'),
      ], 'Cada recurso tiene su efecto. Mira.'),
      7: { pistas: ['Busca palabras de duda como «quizá», «puede que» o «no sé».', 'La frase que reconoce un límite deja abierta otra explicación.'] },
      8: {
        antes: [{ elige: '«El colegio debe tener psicóloga, porque muchos estudiantes están tristes». ¿Cuál es el supuesto, lo que no está escrito?', opciones: [
          no('Que muchos estudiantes están tristes', 'Vuelve a leer el texto: eso ya está escrito, después de «porque».'),
          si('Que una psicóloga puede ayudar a quien está triste'),
          no('Que las psicólogas ganan poco', 'Eso no hace falta para pedir una psicóloga. Si fuera falso, ¿la idea se caería?'),
        ], bien: 'Mira la diferencia entre lo escrito y lo supuesto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta: los ingredientes de la lista son las premisas. Que la estufa prenda nadie lo escribe, pero sin eso no hay comida: ese es el supuesto.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos filtros: primero tacha lo que ya está escrito en la frase. Luego niega lo que queda: el supuesto es el que tumba la propuesta.' }] },
      10: q('«Para que los jóvenes lean más, la biblioteca debe prestar libros por celular». ¿Qué da por sentado el autor?', [
        no('Que los jóvenes deben leer más', 'Esa es la meta y ya está escrita. Busca lo que no se dice.'),
        si('Que los jóvenes usan el celular y leerían en él'),
        no('Que todos los jóvenes odian los libros de papel', 'Fíjate en «todos» y «odian». ¿La propuesta necesita algo tan fuerte?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Tacha la opción que ya está en la frase y la que exagera.', 'Vender fruta solo cambia algo si alguien hace una cosa con ella. ¿Cuál?'] },
    },
    final: { elige: 'Para cerrar: «Pongamos música en el comedor y los estudiantes estarán más tranquilos». ¿Qué da por hecho quien lo dice?', opciones: [
      no('Que en el comedor hay estudiantes', 'Es cierto, pero casi está escrito y no es lo que sostiene la idea. ¿Qué tiene que hacer la música?'),
      si('Que la música calma a los estudiantes'),
      no('Que a todos les gusta la misma canción', 'Eso exagera. Niega la opción: ¿la idea necesita que a todos les guste igual?'),
    ], bien: 'Supuesto, intención y recursos: ya lees lo que el texto no dice.' },
    nota: 'Los textos son frases cortas inventadas; en un artículo real los supuestos están más escondidos y puede haber varios.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-2.js
// Clase con tutor de icf-lc-evalua-2 (validez de un enunciado: respaldo que alcanza, trampas con nombre, quién habla y
// muestras que no representan). Antes de cada explicación, una predicción sobre si el respaldo alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-2'] = {
    saludo: 'Hoy vas a medir si lo que sostiene una frase alcanza para lo que afirma. Yo pregunto primero y tú lo pruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Alguien afirma: «Esta panadería hace el mejor pan del barrio». ¿Qué respaldo alcanza mejor para decir eso?', [
        no('«Me gusta»', 'Es un gusto válido, pero «el mejor del barrio» compara con otras. ¿Con «me gusta» se comparó con alguna?'),
        si('Vecinos que probaron el pan de todas las panaderías del barrio'),
        no('«Siempre está llena»', 'Puede estar llena por estar cerca o ser barata. ¿Eso compara el sabor?'),
      ], 'Mira cuál se acerca de verdad.'),
      2: {
        antes: [{ elige: '12 personas tomaron té y 9 durmieron mejor. ¿Qué se puede decir con eso?', opciones: [
          no('El té hace dormir a todo el mundo', 'Fueron doce personas. ¿Alcanzan doce para hablar de todo el mundo?'),
          si('En ese grupo, la mayoría durmió mejor'),
          no('Nada: el experimento no sirve', 'Algo sí se vio. La pregunta es cuánto se puede decir, no si se puede decir algo.'),
        ], bien: 'Mira qué más le falta a ese dato.' }],
        despues: [{ vamos: 2, otra: 'Probar una cucharada de sopa te dice cómo está esa olla. No te dice cómo cocinan en todos los restaurantes de la ciudad.' }],
      },
      3: { pistas: ['Fíjate en cuántas son y quiénes son las que probaron el champú.', 'Busca la frase que habla solo de esas ocho, sin agrandar.'] },
      4: q('«Siempre se ha hecho así, entonces está bien». ¿Por qué esa razón es una trampa?', [
        no('Porque ataca a una persona', 'Aquí nadie habla de una persona. Mira a qué tiempo apunta la frase.'),
        si('Porque la costumbre no prueba que algo sea bueno'),
        no('Porque solo deja dos opciones', 'La frase no ofrece opciones. Fíjate en la palabra «siempre».'),
      ], 'Hay varias trampas así. Mira sus nombres.'),
      5: { antes: [{ solo: 'cero', di: 'Tres preguntas para cada frase: ¿mira al pasado?, ¿deja solo dos salidas?, ¿habla de la persona y no de la idea?' }] },
      6: q('Un vendedor dice: «Nuestro colchón cura la espalda». ¿Por qué conviene revisarlo con más cuidado?', [
        no('Porque los vendedores siempre mienten', 'Tener interés no es lo mismo que mentir. ¿Qué gana él si le crees?'),
        si('Porque gana si le crees'),
        no('Porque los colchones no importan', 'El colchón sí puede importar. La duda está en quién lo dice.'),
      ], 'Mira qué confiesa la letra gris.'),
      8: {
        antes: [{ elige: 'Preguntaron a 200 personas a la salida de un gimnasio y el 90 % dijo hacer ejercicio. Titular: «Casi todo el país hace ejercicio». ¿Qué falla?', opciones: [
          no('Que 200 personas son muy pocas', 'El tamaño importa, pero aunque fueran 2 000 en el mismo sitio el problema seguiría. ¿Dónde preguntaron?'),
          si('Que a la salida de un gimnasio casi todos hacen ejercicio'),
          no('Que la gente mintió', 'Nada dice que mintieran. Piensa en quiénes salen de un gimnasio.'),
        ], bien: 'Mira por qué esa muestra no representa.' }],
        despues: [{ vamos: 8, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: claro que sí. No es mentira, es que ahí solo hay amantes del helado.' }],
      },
      9: { pistas: ['¿Quién va a un concierto de rock?', 'Compara a ese público con toda la ciudad: ¿se parecen?'] },
      10: q('Un estudiante usó una aplicación de inglés un mes y subió su nota. Concluye que mejora el inglés de cualquiera. ¿Por qué no es válido?', [
        no('Porque las aplicaciones son caras', 'El precio no toca el respaldo. ¿Cuántos casos sostienen la conclusión?'),
        no('Porque el estudiante mintió', 'Nada en el texto dice que mintiera. Mira el tamaño de la prueba.'),
        si('Porque un solo caso no alcanza para hablar de cualquiera'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Cuenta los casos y mira de dónde son.', 'Compara a quiénes se observó con a quiénes se aplica «toda familia».'] },
    },
    final: { elige: 'Para cerrar: una marca de cereal dice: «Probamos con 15 empleados y todos sacaron mejores notas. El cereal hace inteligente a cualquiera». ¿Qué falla?', opciones: [
      no('Que el cereal tiene azúcar', 'Puede ser cierto, pero no toca el respaldo. Mira cuántos, quiénes y con qué se comparó.'),
      si('Pocos casos, elegidos por quien vende y sin comparar con nadie'),
      no('Nada: si todos mejoraron, funciona', 'Pregunta: ¿qué pasó con quienes no comieron cereal? ¿Y a quién le conviene el resultado?'),
    ], bien: 'Cuántos, quiénes, con qué se comparó y quién habla: ya mides el respaldo.' },
    nota: 'Las trampas de razonamiento tienen nombres técnicos (falacias) que aquí se cambiaron por palabras sencillas.',
  };
})();
;
//#archivo js/tutor-icf-lc-evalua-3.js
// Clase con tutor de icf-lc-evalua-3 (valores, imágenes que delatan una mirada, acuerdos y choques, palabras que revelan
// una visión del mundo). Antes de cada explicación, una predicción sobre qué pone primero quien habla.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-3'] = {
    saludo: 'Hoy vas a descubrir qué valora un autor aunque nunca lo diga. Yo pregunto primero y tú lo encuentras en lo que elige y en sus palabras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ana rechazó un trabajo mejor pagado para cuidar a su mamá. ¿Qué pone Ana primero?', [
        no('El dinero', 'Si el dinero fuera lo primero, ¿habría rechazado el trabajo mejor pagado?'),
        si('Su familia'),
        no('Su comodidad', 'Cuidar a alguien suele ser cansado. ¿Por quién hizo ese esfuerzo?'),
      ], 'Lo que alguien pone primero tiene nombre. Mira.'),
      2: q('En una fila alguien dice: «Primero los que más lo necesitan». ¿Qué valora?', [
        no('El orden de llegada', 'Si valorara el orden, diría «primero el que llegó primero». ¿En qué se fija esta persona?'),
        si('La necesidad de cada uno'),
        no('La libertad de cada quien', 'No deja que cada uno decida: propone un criterio. ¿Cuál?'),
      ], 'Mira las tres posturas juntas.'),
      3: { pistas: ['¿Quiere que todos paguen lo mismo o que se reparta distinto?', 'Piensa en qué quiere que quede más parejo entre los que ganan mucho y los que ganan poco.'] },
      4: {
        antes: [{ elige: 'Alguien dice: «La escuela es una fábrica». ¿Qué ve en la escuela?', opciones: [
          no('Un lugar donde cada uno crece a su paso', 'Eso se parece más a un jardín. ¿Qué hace una fábrica con lo que produce?'),
          si('Un lugar que produce estudiantes iguales'),
          no('Un lugar donde alguien gana y alguien pierde', 'Esa sería otra imagen, la de una cancha. Piensa en una línea de producción.'),
        ], bien: 'Mira cómo cambia la escuela con cada imagen.' }],
        despues: [{ vamos: 4, otra: 'Una imagen es como el lente de una cámara: un gran angular muestra el paisaje y un zoom muestra un detalle. Lo que elige mostrar dice cómo mira el fotógrafo.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Pregúntate para qué sirve lo que nombra la imagen. Un banco guarda plata para gastarla: ¿qué del bosque no cabe en esa idea?' }] },
      6: q('Uno: «Hubo injusticia. Pongan una placa». Otro: «Hubo injusticia. Quiten el busto». ¿En qué están de acuerdo?', [
        no('En nada: piensan lo contrario', 'Lee la primera frase de cada uno. ¿Dicen algo distinto ahí?'),
        si('En que hubo injusticia'),
        no('En qué hay que hacer', 'Uno quiere poner algo y el otro quitar algo. ¿Eso es estar de acuerdo?'),
      ], 'Mira dónde coinciden y dónde chocan.'),
      8: {
        antes: [{ elige: 'Uno escribe «El gasto en bibliotecas es muy alto» y otro «La inversión en bibliotecas es muy alta». ¿Cuál ve las bibliotecas como algo que deja beneficios?', opciones: [
          no('El que dice «gasto»', 'Piensa en el gasto de tu casa: ¿esa plata vuelve o se va?'),
          si('El que dice «inversión»'),
          no('Los dos piensan igual: hablan de la misma plata', 'La plata es la misma, sí. Pero escogieron palabras distintas. ¿Qué hace pensar cada una?'),
        ], bien: 'Una palabra delata toda una mirada. Mira.' }],
        despues: [{ vamos: 8, otra: 'Decir «ese señor es terco» o «ese señor es firme» describe al mismo señor. Pero el primero lo critica y el segundo lo admira.' }],
      },
      9: { pistas: ['Fíjate en el nombre que cada uno les da a los vendedores.', '¿«Invasores» suena a problema o a personas que trabajan?'] },
      10: q('«Construir el estadio en el humedal sería un error. Las aves y el agua de ese lugar no se reponen con ninguna obra». ¿Qué valor defiende el autor?', [
        no('La diversión de los hinchas', 'El texto habla del estadio, pero ¿lo defiende o se opone?'),
        no('El progreso económico de la ciudad', 'Eso es justo lo que el autor deja de lado. ¿Qué dice que no se repone?'),
        si('La protección de la naturaleza'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Ser el mejor del salón es lo que el autor deja en segundo lugar.', 'Busca lo que el autor quiere en lugar de ganar.'] },
    },
    final: { elige: 'Para cerrar: «No tumben el árbol del parque para ampliar la vía. Ese árbol vio crecer a tres generaciones». ¿Qué valora el autor?', opciones: [
      no('La rapidez del tráfico', 'Eso es lo que propone dejar de lado. ¿Qué prefiere cuando hay que escoger?'),
      si('La memoria del barrio, más que una vía amplia'),
      no('El precio de la madera', 'Nada en el texto habla de vender el árbol. Mira qué dice que vio el árbol.'),
    ], bien: 'Lo que pone primero, las imágenes y las palabras que escoge: ya lees los valores de un texto.' },
    nota: 'Un mismo texto puede mezclar varios valores; aquí se tomó el que el autor pone primero cuando debe escoger.',
  };
})();
;
//#archivo js/tutor-icf-lc-filosofico-1.js
// Clase con tutor de icf-lc-filosofico-1 (textos filosóficos: la pregunta que no se cierra con datos, probar y objetar,
// experimento mental, contraejemplo y estrategias). Antes de cada explicación, el estudiante predice cómo se argumenta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-1'] = {
    saludo: 'Hoy vas a leer filosofía: preguntas que no se responden buscando en internet, como qué es un amigo o qué es justo. Yo pregunto y tú piensas en voz alta.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«¿Cuánto cuesta el pasaje del bus?» y «¿Es justo que el pasaje sea igual para todos?». ¿Cuál se responde averiguando un dato?', [
        no('Las dos', 'Para la segunda, ¿qué dato miras? Aunque sepas el precio, la discusión sigue.'),
        si('Solo la del precio'),
        no('Solo la de lo justo', 'Lo justo no está escrito en ninguna tarifa. ¿Cuál sí se cierra mirando un letrero?'),
      ], 'Esa otra pregunta es la que hace la filosofía.'),
      1: { antes: [{ solo: 'cero', di: 'La prueba: si alguien te da un dato, ¿la pregunta se acaba? Si se acaba, es de dato. Si sigue la discusión, es de pensar.' }] },
      2: q('¿Cuál de estas es una pregunta filosófica?', [
        no('«¿Quién ganó el partido?»', 'Mira el marcador y se acabó. ¿Queda algo por discutir?'),
        si('«¿Qué es ganar justamente?»'),
        no('«¿Cuánto mide la cancha?»', 'Un metro la resuelve. ¿Hace falta pensar qué significa algo?'),
      ], 'Hay una prueba para reconocerla.'),
      4: {
        antes: [{ elige: '«¿Qué es un amigo? Alguien que siempre está de acuerdo conmigo». ¿Qué problema tiene esa respuesta?', opciones: [
          no('Ninguno: así son los amigos', 'Piensa en alguien que te da la razón en todo solo para caerte bien. ¿Es tu mejor amigo?'),
          si('Un adulador sería el mejor amigo'),
          no('Que es muy corta', 'El largo no es el problema. Busca un caso que cumpla la respuesta y aun así no sea amistad.'),
        ], bien: 'Así trabaja el filósofo: prueba y busca problemas.' }],
        despues: [{ vamos: 4, otra: 'Es como probar unos zapatos: te los pones, caminas y si aprietan, buscas otros. La primera respuesta se prueba, el caso que aprieta es la objeción y la nueva talla es lo que se defiende.' }],
      },
      5: { pistas: ['Busca «sería»: así se presenta una respuesta que se va a probar.', '«Pero» trae el caso que la tumba; la última es lo que queda en pie.'] },
      6: q('«Supongamos una máquina que te da placer para siempre, pero sin amigos ni proyectos». ¿Para qué sirve imaginar eso?', [
        no('Para contar un invento real', 'No importa si la máquina existe. ¿Qué idea se pone a prueba con ella?'),
        si('Para probar si ser feliz es solo sentir placer'),
        no('Para decir que el placer es malo', 'Nadie dice que sea malo. La pregunta es si alcanza para ser feliz.'),
      ], 'Eso se llama experimento mental.'),
      7: { antes: [{ solo: 'cero', di: 'Después de «supongamos», pregúntate: ¿qué idea quedaría en duda si respondo que sí o que no?' }] },
      8: {
        antes: [{ elige: '«Se dice que lo que hace la mayoría es correcto. Pero una vez la mayoría del salón se burló de un compañero». ¿Qué hace ese caso?', opciones: [
          no('Confirma que la mayoría tiene razón', 'Burlarse de alguien, ¿es correcto? Si no, el caso no confirma: hace otra cosa.'),
          si('Muestra que la idea general falla'),
          no('Cuenta lo que defiende el autor', 'El autor expone esa idea para revisarla. ¿Él cree que burlarse está bien?'),
        ], bien: 'Ese caso se llama contraejemplo.' }],
        despues: [{ vamos: 8, otra: 'Si alguien dice «todas las aves vuelan» y tú le muestras un pingüino, ya no puede decir «todos». Un solo caso basta para tumbar un «siempre».' }],
      },
      9: { pistas: ['Busca la palabra «siempre» y el caso que no la cumple.', 'Quien estudió mucho y perdió: ¿cumple o no la idea general?'] },
      10: q('«Imagina que pudieras saber todo lo que piensan los demás. ¿Seguirías teniendo amigos?». ¿Qué estrategia usa el autor?', [
        no('Cita a un experto', 'No aparece ningún nombre ni cita. ¿Qué palabra abre el texto?'),
        si('Plantea un caso imaginado para probar una idea'),
        no('Da datos de una encuesta', 'No hay ningún número. Mira qué pide el autor que hagas.'),
        no('Cuenta una historia real', '«Imagina» no cuenta algo que pasó. ¿Qué te invita a hacer?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira qué hace el caso del amigo con el «siempre».', 'Ese caso no se imagina como una máquina: tumba una idea general.'] },
      12: { pistas: ['Busca lo que el autor afirma en primera persona.', 'La primera se descarta y la segunda es el caso que la tumba.'] },
    },
    final: { elige: 'Para cerrar: «Dicen que ser libre es hacer lo que uno quiera. Pero quien no puede dejar el celular hace lo que quiere y no es libre. Sostengo que ser libre es poder elegir». ¿Qué defiende el autor?', opciones: [
      no('Que ser libre es hacer lo que uno quiera', 'Esa idea se expone para tumbarla. ¿Qué viene después del «pero»?'),
      no('Que el celular es malo', 'El celular es solo el caso que tumba la primera idea. ¿Qué dice después de «sostengo»?'),
      si('Que ser libre es poder elegir'),
    ], bien: 'Pregunta, prueba, objeción y estrategia: ya lees un texto filosófico.' },
    nota: 'Las estrategias de la lección (experimento mental, contraejemplo) son algunas de muchas; un texto real las suele mezclar.',
  };
})();
;
//#archivo js/tutor-icf-lc-filosofico-2.js
// Clase con tutor de icf-lc-filosofico-2 (conceptos en un texto filosófico: definir, distinguir, ejemplo, analogía,
// objeción y la palabra que el autor redefine). Antes de cada explicación, una predicción sobre cómo se lee el texto.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-2'] = {
    saludo: 'Hoy vas a leer como lee un filósofo: fijándote en cómo el autor usa cada palabra. Yo pregunto primero y tú miras el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una silla de madera, una de plástico y una de ruedas se ven muy distintas. ¿Por qué a las tres las llamamos «silla»?', [
        no('Porque están hechas del mismo material', 'Una es de madera y otra de plástico. ¿Qué tienen en común si no es el material?'),
        si('Porque las tres sirven para que alguien se siente'),
        no('Porque tienen la misma forma', 'Una lleva ruedas y las otras no. Mira mejor para qué sirven, no cómo se ven.'),
      ], 'Eso que comparten tiene nombre. Mira.'),
      2: q('Un autor escribe «Llamaré "saber" a un dato que sé usar». ¿Qué está haciendo con esa frase?', [
        no('Está contando una anécdota', 'No cuenta algo que le pasó. ¿Qué anuncia la palabra «llamaré»?'),
        si('Está definiendo cómo usará esa palabra'),
        no('Está dando un ejemplo de saber', 'Un ejemplo sería un caso concreto, como arreglar algo. Aquí no hay ningún caso: hay otra cosa.'),
      ], 'Y con dos definiciones separa dos ideas. Mira.'),
      4: q('«La costumbre nos vuelve ciegos. Es como unas gafas: terminas por no verlas». ¿Qué papel cumplen las gafas ahí?', [
        no('Son un caso de costumbre', 'Usar gafas no es una costumbre que nos ciegue. ¿El autor habla de gafas o las trae para parecerse a otra cosa?'),
        si('Son una comparación para imaginar la idea'),
        no('Son la idea principal del texto', 'La idea principal está en la primera frase. Las gafas aparecen después, para ayudar a algo.'),
      ], 'El ejemplo y la comparación no son lo mismo. Mira la diferencia.'),
      6: {
        antes: [{ elige: '«Mentir siempre está mal». Alguien objeta: «¿y una fiesta sorpresa?». Si el autor es honesto, ¿qué hace?', opciones: [
          no('Ignora la objeción y repite su idea', 'Repetir no responde el caso de la fiesta. ¿Un buen pensador puede hacerse el que no oyó?'),
          no('Abandona su idea por completo', 'Un solo caso no tumba todo. ¿Engañar para sacar provecho dejó de estar mal?'),
          si('La acepta y ajusta su idea'),
        ], bien: 'Mira cómo queda la idea después.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un sastre: si el pantalón queda largo, no bota la tela; lo recorta para que quede justo. Precisar es eso.' }],
      },
      7: { pistas: ['Lee la idea antes de «preciso» y después: ¿a cuántos trabajos se aplica en cada caso?', 'El autor sigue creyendo en el pago. Lo que cambió es el tamaño del grupo del que habla.'] },
      8: {
        antes: [{ elige: '«Llamo pobreza a no poder elegir cómo vivir». Según ese autor, ¿puede alguien con mucha plata ser pobre?', opciones: [
          no('No: pobre es quien no tiene dinero', 'Ese es el sentido de siempre. Pero el autor acaba de decir cómo usará la palabra. ¿Qué dice él?'),
          si('Sí, si no puede elegir cómo vivir'),
          no('Depende de cuánta plata tenga', 'Para este autor la plata no decide. Vuelve a leer qué llama pobreza.'),
        ], bien: 'Suena raro, pero así funciona. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un juego de mesa con reglas de la casa: si en tu casa el 6 hace retroceder, juegas con esa regla, no con la del manual.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Olvida por un momento lo que «pobreza» significa en la calle. Usa solo la frase del autor y pruébala en cada caso.' }] },
      10: q('Un texto dice: «Entiendo por generosidad no dar lo que sobra, sino dar tiempo a quien lo necesita». Para el autor, generosidad es…', [
        no('Dar las cosas que sobran', 'Mira la palabra «no» en la frase: el autor descarta justo esa idea.'),
        no('Regalar mucho dinero', 'Ese es el sentido de diccionario. ¿Aparece el dinero en la definición del autor?'),
        si('Dedicar tiempo a quien lo necesita'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Fíjate en el «no a obedecer»: esa opción queda por fuera.', 'Busca un caso en el que la persona misma decidió la meta y la cumplió.'] },
    },
    final: { elige: 'Para cerrar: un ensayo dice «Llamo valentía a decir lo que piensas aunque te cueste». Según el autor, ¿qué caso es valentía?', opciones: [
      no('Saltar de un puente por apostar', 'Eso es valentía en el sentido de siempre. ¿Hay ahí algo dicho, una idea propia?'),
      si('Contarle al grupo que no estás de acuerdo, aunque se burlen'),
      no('No tenerle miedo a nada', 'El autor no habla de no tener miedo. Usa su definición: qué hace la persona y qué le cuesta.'),
    ], bien: 'Definición del autor, ejemplo, analogía y objeción: ya lees un texto filosófico por dentro.' },
    nota: 'Los textos de la lección son cortos y escritos para practicar: un ensayo filosófico real define y precisa a lo largo de varias páginas.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-1.js
// Clase con tutor de icf-lc-inferir-1 (deducir: leer entre líneas con pistas, sumar pistas, sentimientos por los gestos,
// no pasarse de lo que las pistas permiten e ironía).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-1'] = {
    saludo: 'Hoy vas a leer lo que el texto **no dice**, pero deja ver con pistas. Como un detective: nada de inventar, solo juntar lo que está. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: '«Juan entró empapado, con barro en los zapatos y un paraguas goteando.» El texto no lo dice, pero ¿qué pasaba afuera?', opciones: [
          no('Hacía un sol fuerte', 'Con sol nadie entra empapado ni con el paraguas goteando. ¿Qué explica las tres cosas?'),
          si('Estaba lloviendo'),
          no('No se puede saber: no está escrito', 'No está escrito, cierto. Pero las pistas sí lo están: ¿qué deja a alguien empapado y con barro?'),
        ], bien: 'Lo supiste sin que nadie lo escribiera. Mira cómo.' }],
        despues: [{ vamos: 0, otra: 'Es como llegar a casa y ver platos sucios y la estufa tibia: nadie te dijo que cocinaron, pero lo sabes. Las pistas están; la conclusión la armas tú.' }],
      },
      2: { antes: [{ solo: 'cero', di: 'Para cada escena pregúntate: ¿en qué momento o situación pasa algo así? Esa respuesta es lo que se deduce.' }] },
      3: q('Un perro ladra. ¿Ya puedes saber qué quiere?', [
        no('Sí: tiene hambre', 'Puede ser hambre, pero también susto o un extraño. ¿Una sola pista cierra todas esas puertas?'),
        si('Todavía no: una pista sola deja muchas posibilidades'),
        no('Sí: quiere salir', 'Podría, pero también podría tener sed o miedo. ¿Qué más necesitarías ver?'),
      ], 'Mira qué pasa cuando se suman pistas.'),
      4: { pistas: ['Pregúntate de cada pista: ¿cambia si alguien cocinó o no?', 'Las baldosas y el reloj están igual siempre. Busca lo que queda justo después de cocinar.'] },
      5: q('Camila mira el reloj una y otra vez y mueve el pie sin parar. El texto no dice cómo se siente. ¿Cómo está?', [
        no('Aburrida y sin nada que hacer', 'El aburrido no suele mirar el reloj como quien espera algo importante. ¿Y el pie que no para?'),
        si('Nerviosa, esperando algo'),
        no('Feliz y tranquila', 'Alguien tranquilo no mueve el pie sin parar. ¿Qué muestran esos gestos?'),
      ], 'Los gestos hablan. Mira.'),
      7: {
        antes: [{ elige: 'De una mujer solo sabes que carga una caja de herramientas. ¿Qué puedes deducir?', opciones: [
          no('Que es la mejor mecánica del país', '¿Dónde está la pista de que es la mejor? Una caja no dice nada de premios.'),
          si('Que quizás usa herramientas en su trabajo'),
          no('Que va a arreglar un carro rojo', 'Nadie habla de un carro ni de su color. ¿Qué pista lo apoya?'),
        ], bien: 'Una deducción no se pasa de las pistas. Mira.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una cuerda: la deducción puede llegar hasta donde alcanza la cuerda de las pistas. Si quieres llegar más lejos, se rompe y ya es una suposición.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Para tachar, señala la pista de cada idea. Si nadie en el texto la apoya, se tacha.' }] },
      9: q('«—Qué puntual eres —le dijo a Andrés, que llegó una hora tarde, mientras ella miraba el reloj con la frente arrugada.» ¿Qué quiso decir?', [
        no('Que Andrés llega a tiempo', 'Llegó una hora tarde. ¿Ella de verdad cree que es puntual?'),
        si('Lo contrario: le está reclamando'),
        no('Que el reloj está dañado', 'Nadie habla de un reloj dañado. Mira su cara: ¿está contenta?'),
      ], 'Cuando las pistas chocan con las palabras, pasa algo especial. Mira.'),
      11: q('«El parqueadero de bicicletas del colegio ya no alcanza.» Opción: «**todos** los estudiantes llegan en bicicleta». ¿Se deduce?', [
        no('Sí: si no alcanza es porque van todos', 'Que no alcance dice que son muchas. ¿Dice que son todos los estudiantes?'),
        si('No: la pista no llega tan lejos'),
        no('Sí: es lo más lógico', 'Lógico no es lo mismo que obligado. ¿Cuántos estudiantes caminan o van en bus? El texto no lo dice.'),
      ], 'Así se descarta en el examen. Mira.'),
    },
    final: { elige: 'Para cerrar: «La tienda tiene la reja a medio bajar, las luces apagadas y un letrero de "Volvemos ya"». ¿Qué se puede deducir?', opciones: [
      no('Que la tienda cerró para siempre', '«Volvemos ya» choca con eso. ¿Para siempre o por un rato?'),
      si('Que el dueño salió un momento'),
      no('Que al dueño lo robaron', '¿Qué pista habla de un robo? Una reja a medio bajar no basta.'),
    ], bien: 'Juntar pistas, no pasarse y mirar si las palabras chocan con los hechos: eso es deducir.' },
    nota: 'Una deducción es la conclusión más segura con las pistas que hay. Siempre puede haber un caso raro; en el examen se elige la que mejor apoyan las pistas.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-2.js
// Clase con tutor de icf-lc-inferir-2 (el propósito de un texto: informar, contar, instruir o convencer; la forma que lo delata,
// la parte y el todo, y el propósito disfrazado).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-2'] = {
    saludo: 'Hoy vas a descubrir **para qué** se escribió un texto, aunque no lo diga. Detrás de cada texto alguien quiere algo de ti. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una receta, una noticia y un aviso de «¡Salga ya del edificio!». ¿Qué tienen en común?', [
        no('Que los tres cuentan una historia', 'Una receta no cuenta que a alguien le pasó algo. ¿Qué busca cada uno de ti?'),
        si('Que cada uno se escribió para algo'),
        no('Nada: son textos muy distintos', 'Son distintos en forma, sí. Pero ¿alguno se escribió porque sí, sin buscar nada?'),
      ], 'Cada uno quiere algo distinto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Informar es solo dar un dato, sin pedirte nada. Si el texto te anima a ir o te cuenta una historia, ya busca otra cosa.' }] },
      3: q('Antes de leer, ves que el texto viene de un **manual** de una licuadora. ¿Para qué crees que se escribió?', [
        no('Para convencerte de comprarla', 'Si ya tienes el manual, ya la compraste. ¿Qué necesitas saber ahora?'),
        si('Para enseñarte a usarla'),
        no('Para contar la historia de la marca', 'Un manual no cuenta historias. ¿Qué tienen los manuales numerados y con órdenes?'),
      ], 'La fuente, los verbos y la forma avisan. Mira.'),
      5: q('«El parque abre de 6 a 6.» Ese texto, ¿qué busca?', [
        no('Convencerte de ir al parque', '¿Te pide algo o te anima a ir? Solo dice el horario.'),
        si('Informar: solo da un dato'),
        no('Instruirte paso a paso', 'Instruir es decir cómo se hace algo. ¿Hay pasos aquí?'),
      ], 'Cuatro propósitos para casi todo. Mira.'),
      6: { pistas: ['Para cada texto pregunta: ¿da un dato, narra algo que pasó o dice qué hacer?', 'Si alguien perdió su sombrero, eso le pasó a alguien. ¿Eso es un dato suelto o una historia?'] },
      7: {
        antes: [{ elige: '«Ayer un niño se cayó en el hueco. Hay tres huecos en la cuadra. ¡Pidamos que los tapen!» ¿Qué busca todo el texto?', opciones: [
          no('Contar lo del niño', 'Lo del niño es solo la primera parte. ¿Para qué crees que la pusieron ahí?'),
          no('Informar cuántos huecos hay', 'El dato está, pero no es el final. ¿Qué te pide la última oración?'),
          si('Convencer de pedir que los tapen'),
        ], bien: 'Las partes sirven al todo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un abogado: cuenta lo que pasó y muestra pruebas, pero todo eso es para que el juez le dé la razón. Las partes sirven a lo que busca al final.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Lee primero la última oración: casi siempre ahí se ve lo que el texto quiere. Lo demás suele estar para apoyarla.' }] },
      9: {
        antes: [{ elige: 'Un texto empieza como cuento: «Pedro siempre llegaba tarde…» y termina: «Con el reloj Tic, eso cambió. ¡Pide el tuyo!». ¿Qué es?', opciones: [
          no('Un cuento sobre Pedro', 'Un cuento no te habla a ti al final para que hagas algo. ¿Qué te pide la última frase?'),
          si('Publicidad que usa una historia'),
          no('Una noticia sobre relojes', 'Una noticia informa lo que pasó, sin pedirte comprar. ¿Qué te dice «pide el tuyo»?'),
        ], bien: 'El disfraz se cae en el final. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como un vendedor que te saluda como amigo y te pregunta por la familia: la conversación es amable, pero al final saca el catálogo. Mira hacia dónde va.' }],
      },
      11: q('Un texto da un dato sobre el dengue, dice cómo lavar los tanques y termina pidiendo que lo hagas. ¿Cuál es su propósito principal?', [
        no('Informar qué es el dengue', 'El dato está, pero es una parte. ¿Explica eso los pasos y la petición del final?'),
        si('Que la gente actúe para prevenir el dengue'),
        no('Contar la historia de un enfermo', '¿Hay algún enfermo con nombre en el texto? Nadie cuenta una historia.'),
      ], 'El propósito principal explica todas las partes. Mira.'),
    },
    final: { elige: 'Para cerrar: «Este año se perdieron 200 perros en la ciudad. Lucas encontró a Toby gracias a su placa. Ponle placa al tuyo». ¿Para qué se escribió?', opciones: [
      no('Para informar cuántos perros se pierden', 'El dato está, pero no es lo último. ¿Qué te pide el final?'),
      no('Para contar la historia de Lucas y Toby', 'La historia es una parte. ¿Para qué la usan?'),
      si('Para convencerte de ponerle placa a tu perro'),
    ], bien: 'La fuente, los verbos y sobre todo el final delatan el propósito.' },
    nota: 'Los cuatro propósitos son una guía. Hay textos que mezclan, como el humor que también critica; en el examen se busca el que explique todas las partes.',
  };
})();
;
//#archivo js/tutor-icf-lc-inferir-3.js
// Clase con tutor de icf-lc-inferir-3 (hechos y opiniones: lo que se comprueba y lo que se juzga, palabras que avisan, opiniones
// citadas, opiniones con apoyo y opiniones disfrazadas de hecho).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-inferir-3'] = {
    saludo: 'Hoy vas a separar lo que **se puede comprobar** de lo que alguien **juzga**. Parece fácil, pero hay opiniones muy bien disfrazadas. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«La cancha mide 40 metros» y «la cancha es la más bonita del barrio». ¿Cuál se puede comprobar?', [
        no('La segunda: todos lo dicen', 'Que muchos lo digan no la vuelve medible. ¿Con qué instrumento comprobarías que es bonita?'),
        si('La primera: se revisa con un metro'),
        no('Las dos por igual', 'Para una tienes un metro. ¿Qué tienes para la otra, además del gusto de cada quien?'),
      ], 'Mira la diferencia.'),
      2: { antes: [{ solo: 'cero', di: 'Pregúntate de cada oración: ¿se podría revisar con un reloj, un recibo o contando? Si no, es un juicio y se tacha.' }] },
      3: q('«**Para mí**, esta es la mejor arepa.» ¿Qué te avisa «para mí»?', [
        no('Que viene un dato medido', 'Un dato no depende de quién lo diga. ¿«Para mí» habla de una medida o de una persona?'),
        si('Que viene un juicio personal'),
        no('Que viene una orden', 'Una orden te pide hacer algo, como «compra». ¿Aquí te piden algo?'),
      ], 'Hay palabras que avisan. Mira.'),
      5: {
        antes: [{ elige: '«El lunes, la alcaldesa dijo: "Nuestras calles son las mejores del país".» ¿Qué parte es hecho?', opciones: [
          no('Que las calles son las mejores', 'Eso lo juzga ella. ¿Se puede medir que unas calles sean «las mejores»?'),
          si('Que la alcaldesa habló el lunes'),
          no('Todo: lo dijo una autoridad', 'Que lo diga una autoridad no cambia lo que es. ¿Qué se puede revisar en una grabación?'),
        ], bien: 'Que alguien opine es un hecho; lo que opina, no. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como una foto de alguien diciendo «hace calor»: la foto prueba que lo dijo, pero no mide la temperatura. Para eso hace falta un termómetro.' }],
      },
      7: q('«Conviene un semáforo en la esquina. Este año hubo seis choques ahí.» ¿Qué hace la segunda oración?', [
        no('Es otra opinión igual de suelta', '¿Los seis choques se pueden contar en un registro? Entonces, ¿es un juicio?'),
        si('Es un hecho que apoya la opinión'),
        no('Convierte la primera en un hecho', 'Con apoyo la opinión pesa más, pero ¿«conviene» se puede medir?'),
      ], 'Los hechos dan peso a una opinión. Mira.'),
      8: { pistas: ['Busca algo que se pueda contar y que muestre el daño de la gotera.', 'Una oración con un número de cosas mojadas se revisa yendo al salón.'] },
      9: {
        antes: [{ elige: '«**Es un hecho** que el reguetón es la peor música.» ¿Qué es?', opciones: [
          no('Un hecho: lo dice la frase', 'Escribir «es un hecho» no mide nada. ¿Qué cuenta o registro probaría que es la peor?'),
          si('Una opinión disfrazada de hecho'),
          no('Un dato científico', '¿Qué experimento mediría «peor»? Mira si hay algo que se pueda contar.'),
        ], bien: 'Hay opiniones con disfraz. Mira cómo se descubren.' }],
        despues: [{ vamos: 9, otra: 'Es como un billete falso: tiene el dibujo, los colores y hasta el número, pero al ponerlo a la luz no tiene marca de agua. La prueba es si algo lo puede revisar.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'No te fíes de lo seguro que suene. «Sin duda» o «cualquiera sabe» no son pruebas: busca lo que se mide con un reloj o se cuenta.' }] },
      11: q('En el examen: «¿Cuál enunciado es una opinión?». Tres hablan de fechas, cantidades y horarios; uno dice «más agradable». ¿Cómo eliges?', [
        no('El que suene más seguro', 'Sonar seguro no lo hace hecho ni opinión. ¿Qué pregunta le haces a cada uno?'),
        si('Descarto lo que se puede contar o revisar'),
        no('El que tenga un número', 'Un número suele ir con lo que se mide. ¿Eso lo hace opinión?'),
      ], 'Lo que queda juzgando es la opinión. Mira.'),
    },
    final: { elige: 'Para cerrar: «El concierto duró tres horas y vendió 2 000 boletas; sin duda fue el mejor del año». ¿Qué es lo correcto?', opciones: [
      no('Todo es hecho: tiene números', 'Los números van con una parte. ¿«El mejor del año» se puede contar?'),
      si('Duración y boletas son hechos; «el mejor del año» es opinión'),
      no('Todo es opinión: lo dice un fan', 'Las horas y las boletas se revisan aunque las diga un fan. ¿Cuál parte juzga?'),
    ], bien: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.' },
    nota: 'Un hecho se puede comprobar, pero eso no lo hace verdadero: una cifra puede estar mal y por eso se revisa. Aquí «hecho» quiere decir comprobable.',
  };
})();
;
//#archivo js/tutor-icf-lc-literal-1.js
// Clase con tutor de icf-lc-literal-1 (leer lo que el texto dice: propósito, dato, párrafo, apuesta, volver al texto,
// dice / se deduce / no está, talla de un resumen, EXCEPTO y dueño de cada frase).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-1'] = {
    saludo: 'Hoy vas a aprender a encontrar lo que un texto **sí dice**, sin inventar ni recordar de memoria. Yo pregunto primero y tú compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Lees: «Corte la cebolla en cuadritos y sofríala dos minutos». ¿Para qué crees que se escribió esa frase?', [
        no('Para contar una historia', 'En una historia alguien vive algo. Aquí nadie vive nada: ¿qué te está pidiendo que hagas?'),
        si('Para enseñar a hacer algo'),
        no('Para dar una opinión', 'Una opinión dice lo que alguien piensa. ¿Esta frase dice qué piensa alguien o qué hacer?'),
      ], 'Eso, para qué se escribe algo, tiene nombre. Mira.'),
      2: q('«La tienda vende pan. Abre a las seis. Fía solo a los vecinos.» ¿Cuántos datos hay ahí?', [
        no('Uno solo: la tienda', 'La tienda es de lo que se habla. Pero cada oración dice algo distinto de ella. ¿Cuántas cosas te cuentan?'),
        si('Tres: uno por oración'),
        no('Ninguno: no hay números', 'Un dato no tiene que ser un número. «Vende pan» también te informa algo, ¿verdad?'),
      ], 'Cada cosa que el texto afirma es un dato. Míralo.'),
      4: q('¿Cómo sabes dónde termina una oración y empieza otra?', [
        no('Cuando cambia de renglón', 'Una oración larga puede ocupar dos renglones. ¿Qué marca de puntuación la cierra?'),
        si('Por el punto'),
        no('Cuando aparece una coma', 'La coma es una pausa corta dentro de la misma idea. ¿Qué signo cierra la idea del todo?'),
      ], 'Y varias oraciones juntas forman algo más grande.'),
      6: q('Ves solo el título «Cómo sembrar cilantro en tu balcón» y la fuente: un vivero. ¿Qué clase de texto esperas?', [
        no('Un cuento sobre una planta', 'Un vivero vende y cuida plantas. ¿Para qué escribiría algo con «cómo» en el título?'),
        no('Una noticia de última hora', 'Las noticias cuentan algo que pasó. «Cómo sembrar» no cuenta un hecho: ¿qué promete?'),
        si('Unas instrucciones con pasos'),
      ], 'Bien apostado. Mira de dónde sale cada pista.'),
      8: {
        antes: [{ elige: 'Te preguntan qué días abre la feria. Leíste el texto hace un rato y recuerdas «los jueves». ¿Qué haces?', opciones: [
          no('Respondo «los jueves»: ya lo leí', 'La memoria suelta pedazos. ¿Y si el texto decía algo más justo después?'),
          si('Vuelvo al texto y busco la oración'),
          no('Elijo el día más lógico para una feria', 'Lo lógico para ti no es lo que dice el texto. ¿Dónde está la prueba?'),
        ], bien: 'Mira qué se pierde si respondes de memoria.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con lo que crees que tienes en el bolsillo: mejor sacar la billetera y contar. En lectura, la billetera es el texto.' }],
      },
      10: q('Un texto tiene cuatro párrafos sobre un problema del barrio. ¿Qué crees que suele hacer el último?', [
        no('Presentar el problema por primera vez', 'Lo primero que se lee suele ser lo que abre el asunto. ¿Qué queda para el final?'),
        si('Recoger todo en una idea'),
        no('Dar un dato suelto que sobra', 'Un buen texto no guarda el final para lo que sobra. ¿Qué haría falta después de contar todo?'),
      ], 'Cada párrafo tiene su oficio. Mira el mapa.'),
      12: q('«Sembraron árboles en la ladera.» Si eso arregla un problema, ¿cómo llamarías a esa acción?', [
        no('Causa', 'La causa explica por qué pasa el problema. Sembrar no explica el derrumbe: ¿qué hace con él?'),
        si('Medida'),
        no('Resultado', 'El resultado es lo que pasó después. Aquí todavía es la acción que alguien hizo.'),
      ], 'Mira las palabras del margen, cada una con su ejemplo.'),
      13: { antes: [{ solo: 'cero', di: 'Un truco para el margen: si alguien **hace** algo, es medida; si algo **explica por qué**, causa; si algo **cambió**, resultado; si **toca a la gente**, lado social.' }] },
      14: q('Un párrafo empieza: «Un trapiche es un molino que exprime la caña». ¿Qué hace ese párrafo?', [
        no('Cuenta un recuerdo', 'Contar es narrar algo que pasó. ¿Aquí pasa algo o te explican qué es una cosa?'),
        no('Compara dos cosas', 'Para comparar hacen falta dos cosas lado a lado. ¿Ves dos aquí?'),
        si('Define qué es algo'),
      ], 'Al margen va un verbo. Mira los seis párrafos.'),
      16: q('Solo ves los comienzos de cada párrafo. Preguntan «¿cuánto vale mantener el banco de semillas?». ¿Cuál comienzo buscas?', [
        no('El que dice «vale», palabra por palabra', 'El texto puede usar otra palabra que dice casi lo mismo. ¿Qué palabra habla de lo que algo vale?'),
        si('El que habla del costo'),
        no('El primero, porque ahí está todo', 'El primero presenta el tema. Cada dato tiene su propio párrafo: ¿cuál promete dinero?'),
      ], 'La pista viene a veces disfrazada. Mira.'),
      18: q('Un bus salió a las ocho y llegó a las once. Alguien dice «el viaje duró tres horas». ¿Eso está escrito?', [
        no('Sí, está escrito', 'Busca «tres horas» en el texto. ¿Aparece así o lo sacaste tú?'),
        si('No, pero sale de juntar las dos horas'),
        no('No, es inventado', 'Inventado es lo que no tiene de dónde salir. ¿De verdad no tienes con qué calcularlo?'),
      ], 'Hay tres casos distintos. Míralos.'),
      20: {
        antes: [{ elige: 'Si algo **podría ser falso** aunque todo lo escrito sea cierto, ¿se deduce del texto?', opciones: [
          no('Sí, si es probable', 'Probable no es obligatorio. ¿Basta que algo sea posible para decir que el texto lo asegura?'),
          si('No: deducir es que salga a la fuerza'),
          no('Sí, si suena lógico', 'Muchas cosas suenan lógicas y son falsas. ¿Qué le pide la deducción a lo escrito?'),
        ], bien: 'Esa es la diferencia entre deducir e inventar. Mira los tres escalones.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un detective: «la puerta estaba cerrada por dentro y no hay otra salida» obliga una conclusión. «El vecino es raro» no obliga nada.' }],
      },
      21: { pistas: ['Para cada frase pregúntate: ¿la puedo señalar tal cual?', 'Si Rita es hermana de Lucho, ¿es parte de su familia? Mira qué dice la otra oración de esa familia.'] },
      22: q('Texto: «Las frutas se conservan mejor en la nevera». Opción: «Las frutas tienen vitaminas». ¿El texto lo dice?', [
        no('Sí, porque es verdad', 'Que sea cierto en el mundo no lo pone en el texto. ¿Puedes señalar la palabra «vitaminas»?'),
        si('No, aunque sea cierto'),
        no('Sí, se deduce de la nevera', 'Guardar algo en frío no obliga a pensar en vitaminas. ¿Sale a la fuerza o lo agregas tú?'),
      ], 'Esa es la trampa más peligrosa. Mira.'),
      24: q('Un párrafo dice que el domingo cierran la vía y familias y niños salen a montar. Un resumen dice «garantiza que nadie se caiga». ¿Qué tal?', [
        no('Bien: resume todo', 'Busca en el párrafo algo sobre caídas. ¿Aparece?'),
        no('Corto: se queda en un detalle', 'Un detalle es una parte cierta del párrafo. ¿Esto es una parte o algo que nadie escribió?'),
        si('Promete de más'),
      ], 'Un resumen se mide por su talla. Mira.'),
      26: {
        antes: [{ elige: 'Preguntan: «La biblioteca hace todo esto, EXCEPTO…». ¿Qué opción buscas?', opciones: [
          no('La que más se repite en el texto', 'Repetirse no dice nada de quién lo hace. ¿Qué pide la palabra «excepto»?'),
          si('La que el texto no prueba'),
          no('La que suena más importante', 'La importancia no cuenta aquí. Excepto significa «menos»: ¿menos cuál?'),
        ], bien: 'Y ojo con la palabra trampa. Mira.' }],
        despues: [{ vamos: 26, otra: 'Es como pasar lista: cada opción levanta la mano y muestra su párrafo. La que no tiene párrafo que la respalde se queda sin puesto.' }],
      },
      28: q('«El agua del pozo está limpia», explica la enfermera. ¿De quién es esa afirmación?', [
        no('Del autor: él la escribió', 'Escribirla no es lo mismo que afirmarla. ¿Qué dicen las comillas y «explica»?'),
        si('De la enfermera'),
        no('De nadie: es un dato', 'Todo dato tiene alguien que lo sostiene. Mira quién «explica».'),
      ], 'Cada frase tiene dueño. Mira cómo se reconoce.'),
      30: q('Texto: «La piscina abre de martes a domingo». Opción: «abre todos los días». ¿Qué trampa es?', [
        no('Ninguna: es lo mismo', 'Cuenta los días de martes a domingo. ¿Cuál falta?'),
        si('Leer rápido y no ver que falta un día'),
        no('Que es cierto en la vida, pero no está', 'Aquí no se trata de algo del mundo: la opción habla del mismo horario. ¿Qué cambió?'),
      ], 'Hay más trampas así. Míralas.'),
      31: { antes: [{ solo: 'cero', di: 'Antes de tachar, toma cada frase y busca con el dedo la oración que la respalda. Si no la encuentras, se tacha.' }] },
      32: q('En el examen, ¿cómo crees que suelen ser las opciones falsas de una pregunta «Según el texto…»?', [
        no('Absurdas, fáciles de ver', 'Si fueran absurdas nadie caería. ¿Qué tienen que tener para engañar?'),
        si('Suenan bien, pero no se pueden señalar'),
        no('Las más largas', 'El largo no dice si algo está escrito. ¿Qué prueba usas tú?'),
      ], 'Mira cómo cae cada una.'),
    },
    final: { elige: 'Para cerrar: «El gimnasio abre a las seis y presta toallas». Opción: «el gimnasio cuida la salud de todos». ¿Qué haces con ella?', opciones: [
      no('La elijo: es verdad', 'Que sea cierto en la vida no lo pone en el texto. ¿Dónde está escrito?'),
      no('La elijo: se deduce de las toallas', 'Prestar toallas no obliga a pensar en la salud de todos. ¿Sale a la fuerza?'),
      si('La descarto: no la puedo señalar ni deducir'),
    ], bien: 'Apostar, hacer el mapa y buscar la prueba: así se lee lo que el texto dice.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En un texto largo el método es el mismo: volver, señalar y no agregar.',
  };
})();
;
//#archivo js/tutor-icf-lc-literal-2.js
// Clase con tutor de icf-lc-literal-2 (palabras en contexto, referentes, conectores y signos, sinónimos que no encajan,
// oficio de cada oración y opciones falsas que cambian un dato, un dueño o la fuerza).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-2'] = {
    saludo: 'Hoy vas a mirar el texto de cerca: qué quiere decir una palabra **en su oración**, a quién apunta un «ella» y qué hace un «pero». Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«El panadero madruga. Él abre a las cinco, pero cierra temprano.» ¿Qué hace la palabra «él»?', [
        no('Nombra a una persona nueva', 'Si fuera alguien nuevo, ¿quién sería? Fíjate si ya se habló de alguien antes.'),
        si('Apunta a alguien ya nombrado'),
        no('Une dos ideas', 'Las palabras que unen van entre dos ideas, como «pero». ¿«Él» está entre dos ideas o señala a alguien?'),
      ], 'Cada palabra tiene su trabajo. Mira los tres.'),
      2: q('«Tomó el bus» y «tomó una decisión». ¿La palabra «tomó» significa lo mismo en las dos?', [
        no('Sí: una palabra tiene un solo sentido', 'Piensa en «banco»: el de sentarse y el del dinero. ¿Una palabra siempre dice lo mismo?'),
        si('No: lo deciden las palabras vecinas'),
        no('No se puede saber sin diccionario', 'No hace falta diccionario. ¿Qué palabras tiene al lado cada «tomó»?'),
      ], 'Eso que deciden las vecinas tiene nombre. Mira.'),
      4: q('«El rumor corre por el barrio.» ¿Qué significa «corre» aquí?', [
        no('Va rápido con las piernas', 'Un rumor no tiene piernas. Pon esa idea en la oración: ¿tiene sentido?'),
        si('Se extiende'),
        no('Paga los gastos', 'Ese sentido existe, como en «corre con los gastos». ¿Un rumor paga algo?'),
      ], 'Una palabra vale lo que vale en su oración. Mira tres casos.'),
      6: q('Piden otra forma de decir «Colombia **encabeza** la tabla». ¿Cuál dirías?', [
        no('Colombia dibuja la tabla', 'Cambia «encabeza» por «dibuja» y lee: ¿cuenta lo mismo del partido?'),
        si('Colombia va de primera en la tabla'),
        no('Colombia tapa la tabla', 'Tapar algo es cubrirlo. ¿Eso es lo que hace un equipo en una tabla de posiciones?'),
      ], 'La buena puede ser una frase entera. Mira la prueba.'),
      8: q('«La jardinera habló con el dueño del rosal. Ella sabía que este no aguanta el sol.» ¿A quién apunta «ella»?', [
        no('Al dueño', '«Ella» es femenino. ¿«El dueño» es femenino?'),
        si('A la jardinera'),
        no('Al rosal', 'Mira el género: ¿«el rosal» va con «ella»? Y además, ¿un rosal sabe cosas?'),
      ], 'Hay tres pruebas para seguir un hilo hacia atrás. Mira.'),
      10: {
        antes: [{ elige: 'Candidatos: los pescadores, las redes y el bote. «**Estas** estaban rotas.» ¿Qué descartas primero?', opciones: [
          no('Lo que está más lejos en el texto', 'La distancia no decide. ¿Qué te dice «estas» sobre el género y el número?'),
          si('Lo que no es femenino y plural'),
          no('Lo que no se puede romper', 'El sentido sirve, pero va después. Hay una prueba más rápida que mira la forma de la palabra.'),
        ], bien: 'Primero la forma, luego el sentido. Mira.' }],
        despues: [{ vamos: 10, otra: 'Es como buscar a alguien en una fiesta: primero descartas por lo que salta a la vista (mujer, grupo) y, si quedan dos, preguntas quién hizo lo que se cuenta.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Pon cada candidato en lugar de «Este» y lee la oración completa. El que no tiene sentido se cae solo.' }] },
      12: q('«Entrenó todo el año; **sin embargo**, no lo eligieron.» ¿Qué hace «sin embargo»?', [
        no('Trae una consecuencia', 'Una consecuencia es lo que se espera que pase. ¿Era de esperar que no lo eligieran tras entrenar tanto?'),
        si('Opone: pasó lo contrario de lo esperado'),
        no('Suma otra idea del mismo lado', 'Sumar sería «además». ¿Las dos ideas van en la misma dirección o chocan?'),
      ], 'Los conectores y los signos dicen cómo se unen las ideas. Mira.'),
      14: q('«Entrené mucho ___ llegué de último.» ¿Qué conector va?', [
        no('así que', '«Así que» trae lo que resulta. ¿Llegar de último resulta de entrenar mucho?'),
        si('pero'),
        no('además', '«Además» suma ideas del mismo lado. ¿Entrenar y llegar de último van del mismo lado?'),
      ], 'Primero di qué hace la segunda idea. Mira.'),
      15: { pistas: ['Para cada renglón, dilo en voz baja: ¿la segunda idea choca, resulta o se suma?', 'El trancón vino primero y hace que llegues tarde. ¿Qué conector trae lo que resulta?'] },
      16: q('«La junta (elegida en marzo) pidió el parque.» Si quitas el paréntesis, ¿qué pasa?', [
        no('La oración queda incompleta', 'Léela sin lo de adentro: «La junta pidió el parque». ¿Le falta algo para entenderse?'),
        si('La oración sigue completa'),
        no('Cambia quién pidió el parque', 'Sin el paréntesis la junta sigue siendo la que pide. ¿Qué agregaba entonces lo de adentro?'),
      ], 'El paréntesis aclara. Mira qué hacen los demás signos.'),
      18: q('«Fue una derrota **dura**.» ¿Qué palabra la reemplaza sin cambiar el sentido?', [
        no('Rígida', 'Rígida sirve para una piedra o una tabla. ¿Una derrota es sólida?'),
        no('Lenta', 'Cabe en la oración, pero dice otra cosa: que tardó. ¿Eso quería decir «dura»?'),
        si('Dolorosa'),
      ], 'Un sinónimo de diccionario puede romper la oración. Mira.'),
      20: {
        antes: [{ elige: '«Doña Rosa, de Pasto, vende arepas desde 1990.» ¿Qué oficio tiene esa oración dentro de un texto?', opciones: [
          no('Da un consejo', 'Un consejo dice qué hacer, con «es mejor» o «debes». ¿Esta oración te recomienda algo?'),
          si('Presenta un caso concreto'),
          no('Dice para qué sirve algo', 'La utilidad suele venir con «sirve para». ¿Habla de para qué sirve una cosa?'),
        ], bien: 'Nombre, lugar y fecha delatan el caso. Mira los otros oficios.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un partido: unas jugadas muestran a un jugador (caso), otras explican la táctica (utilidad), el marcador cambia (resultado) y el técnico grita qué hacer (consejo).' }],
      },
      22: q('Apuesta: «Con el semáforo las filas serán más largas». ¿Qué oración la desmiente?', [
        no('«Los choferes se quejan del semáforo»', 'Una queja no mide nada. ¿Esa oración dice si la fila creció o bajó?'),
        si('La que dice que la fila es más corta ahora'),
        no('«Los peatones cruzan más tranquilos»', 'Los peatones son otro asunto. La apuesta habla de algo preciso: ¿de qué?'),
      ], 'Desmiente la que habla de lo mismo y dice lo contrario. Mira.'),
      24: q('Texto: «La junta compró libros que se prestan a veces». Opción: «la rectora compró libros». ¿Qué cambió la opción?', [
        no('Un número', '¿Hay algún número en esa opción que no coincida? Mira mejor quién hace la acción.'),
        si('Quién lo hizo'),
        no('La fuerza: agrandó lo dicho', 'Agrandar es cambiar «a veces» por «siempre». Aquí la acción es la misma: ¿qué otra cosa cambió?'),
      ], 'Hay tres trampas típicas. Míralas caer.'),
      25: { pistas: ['Pon cada opción junto a las dos oraciones y busca qué palabra no coincide.', 'Una dice «todas» cuando el texto habla de una; otra cambia el número de canchas; otra cambia a quien prometió.'] },
      26: q('«Le pusimos velas al pastel y lo partimos.» Alguien dice que «lo» son las velas. ¿Por qué falla?', [
        no('Porque las velas no se parten', 'El sentido ayuda, pero hay una razón antes: mira la forma de «lo» y de «velas».'),
        si('«Lo» es masculino singular y «velas» no'),
        no('Porque «lo» siempre apunta a lo primero que se nombró', 'No hay una regla de primero o último. Lo que manda es si concuerdan. ¿Concuerdan?'),
      ], 'Elegir lo más cercano es uno de tres errores. Mira los otros.'),
      28: q('Pregunta: ¿qué palabra puede reemplazar a «frenó» en «la lluvia frenó la obra»?', [
        no('Calmó', 'Calmar sirve para una persona brava. ¿Una obra se pone brava?'),
        no('Aceleró', 'Ponla en la oración: dice justo lo contrario. ¿Era eso?'),
        si('Detuvo'),
      ], 'El método del examen es el mismo. Mira.'),
    },
    final: { elige: 'Para cerrar: «Los vecinos pintaron las bancas del parque; sin embargo, al otro día las rayaron». ¿Qué es lo correcto?', opciones: [
      no('«Las» apunta al parque', '«Las» es femenino y plural. ¿«El parque» lo es?'),
      no('«Sin embargo» trae una consecuencia de pintarlas', 'Rayarlas no resulta de pintarlas: pasó lo que nadie quería. ¿Eso es resultado o choque?'),
      si('«Las» son las bancas y «sin embargo» opone'),
    ], bien: 'Palabra en su oración, hilo por género, número y sentido, y el conector que dice cómo se unen: ya lees de cerca.' },
    nota: 'Los ejemplos son oraciones sueltas para ver la idea. En un texto largo el referente puede estar varias oraciones atrás; la prueba es la misma.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-1.js
// Clase con tutor de icf-lc-literario-1 (texto literario: narrador y autor, personajes por sus actos, el cambio del cuento,
// el narrador que sabe poco). Antes de cada explicación, el estudiante predice qué muestra el cuento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-1'] = {
    saludo: 'Hoy vas a leer un cuento por dentro: quién lo cuenta, cómo son sus personajes y qué cambia de principio a fin. Yo pregunto y tú buscas las pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ayer llovió en Medellín» y «La lluvia recorrió el barrio buscando a Rosa». ¿En qué se diferencian?', [
        no('En nada: las dos hablan de lluvia', 'El tema se parece, pero ¿la lluvia de verdad puede buscar a alguien?'),
        si('Una informa algo real y la otra inventa un mundo'),
        no('La segunda es una noticia más larga', 'Una noticia cuenta hechos que pasaron. ¿Pasó de verdad que la lluvia buscara a Rosa?'),
      ], 'Eso que inventa un mundo con palabras es la literatura.'),
      2: {
        antes: [{ elige: 'Un señor de 80 años escribe un cuento que empieza: «Tengo siete años y hoy perdí un diente». ¿Quién cuenta?', opciones: [
          no('El señor de 80 años', 'Él escribió el libro, sí. Pero ¿quién dice «tengo siete años»?'),
          si('Un niño inventado por el autor'),
          no('Nadie: es una descripción', '«Tengo» y «perdí» están en primera persona. Alguien habla de sí mismo.'),
        ], bien: 'Autor y narrador no son lo mismo. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como un actor que hace de villano: el actor puede ser amable, pero el villano no. El autor es el actor; el narrador es el papel que interpreta.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si quien cuenta dice «yo», «mi» o «me», está dentro de la historia. Si dice «él» o «ella», cuenta desde afuera.' }] },
      4: q('En el pueblo dicen que don Ramiro es tacaño. Pero cada noche deja pan en la puerta de un vecino sin que lo vean. ¿Cómo es él?', [
        no('Tacaño, porque lo dice el pueblo', 'Eso es lo que dicen otros. ¿Qué muestra lo que hace él cada noche?'),
        si('Generoso, y no busca que lo sepan'),
        no('No se puede saber', 'El texto no usa un adjetivo, pero sí cuenta acciones. Las acciones hablan.'),
      ], 'A un personaje se le conoce por sus actos.'),
      5: { pistas: ['¿Por qué alguien revisaría tres veces la misma cerradura?', 'Acostarse y volver a levantarse: ¿está tranquilo o algo no lo deja en paz?'] },
      6: q('Una niña le tiene miedo al perro del vecino. Un día lo oye llorar, enredado en una cerca, y lo suelta. ¿Dónde buscas el tema del cuento?', [
        no('Solo en la primera oración', 'El comienzo es solo una parte. ¿Qué cambia entre la niña del principio y la del final?'),
        si('En lo que cambia entre el comienzo y el final'),
        no('En el nombre del perro', 'Un nombre no dice de qué trata el cuento. Mira qué cambió en la niña.'),
      ], 'Un cuento vive de un cambio.'),
      7: { antes: [{ solo: 'cero', di: 'Tres marcas: «nunca» o «siempre» suelen abrir la situación; «un día» la rompe; «ahora» o «desde entonces» la cierran.' }] },
      8: {
        antes: [{ elige: 'Narra un niño: «Mi papá viaja por gusto. Vuelve con las manos rotas y la ropa llena de cemento». ¿Por qué viaja el papá?', opciones: [
          no('Por gusto, como dice el niño', 'El niño cree eso, pero mira las pistas: manos rotas y cemento. ¿Suena a paseo?'),
          si('Para trabajar duro'),
          no('No se sabe nada', 'Sí hay pistas: el cemento y las manos. ¿Qué tipo de viaje deja eso?'),
        ], bien: 'El lector puede entender más que el narrador.' }],
        despues: [{ vamos: 8, otra: 'Como cuando un amigo te cuenta que «el profe lo tiene montado»: le crees a medias y miras los hechos. Las notas y las faltas pueden contar otra historia.' }],
      },
      9: { pistas: ['Junta lo que dice la hermana con lo que se oye.', 'Si dijo que no le gusta bailar, ¿por qué cruje el piso con música cada noche?'] },
      10: q('Te preguntan: «Del personaje se puede afirmar que…». ¿Dónde buscas la respuesta?', [
        no('En lo que dicen de él los vecinos', 'Las opiniones de otros pueden ser la trampa. ¿Qué es más confiable?'),
        si('En lo que el personaje hace'),
        no('En su oficio, aunque el texto no lo diga', 'Inventar un dato es salirse del texto. Quédate con lo que está.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['No abrirla y limpiarla cada día: junta las dos acciones.', '¿Alguien cuida cada día algo que no le importa?'] },
    },
    final: { elige: 'Para cerrar: narra una niña: «Mi abuelo dice que ya no extraña el campo. Cada mañana riega sus matas del balcón y les habla». ¿Qué se deduce?', opciones: [
      no('Que no extraña el campo', 'Eso dice él. ¿Qué muestra lo que hace cada mañana?'),
      si('Que sí extraña el campo, aunque diga otra cosa'),
      no('Que la niña es la autora del cuento', 'Ella cuenta, pero el autor puede ser otra persona. Además, la pregunta es por el abuelo.'),
    ], bien: 'Narrador, actos y cambio: ya lees un cuento por dentro.' },
    nota: 'Los cuentos de las figuras son cortos y escritos para la lección; en un cuento largo el cambio puede ser más sutil.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-2.js
// Clase con tutor de icf-lc-literario-2 (lenguaje figurado: literal y figurado, símil y metáfora, personificación,
// hipérbole, ironía, símbolo y contexto). Antes de cada explicación, el estudiante traduce una figura.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-2'] = {
    saludo: 'Hoy vas a traducir frases que no dicen lo que parecen: «me muero de hambre», «un corazón de oro». Las usas todos los días. Yo pregunto y tú las descifras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu amigo dice: «Ese examen fue un hueso». ¿Qué quiere decir?', [
        no('Que el examen tenía un dibujo de un hueso', 'Eso sería leerlo tal cual. ¿Alguna vez un examen ha sido de verdad un hueso?'),
        si('Que el examen fue difícil'),
        no('Que el examen estuvo fácil', 'Piensa en morder un hueso: ¿es algo que se hace sin esfuerzo?'),
      ], 'Hay dos maneras de leer una frase. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: si esto pasara tal cual, ¿sería posible? Si no, tradúcelo a lo que de verdad le pasa a la persona.' }] },
      2: q('«Sus manos eran como la corteza de un árbol» y «Sus manos eran corteza». ¿Qué tienen en común?', [
        no('Nada: una es real y la otra inventada', 'Las dos hablan de las mismas manos. ¿Qué se parece entre una mano y una corteza?'),
        si('Las dos dicen que las manos están ásperas y gastadas'),
        no('Las dos dicen que la persona es un árbol', 'Solo se habla de las manos, y no se vuelven árbol de verdad. ¿Qué rasgo comparten?'),
      ], 'Cambia una sola palabra entre las dos. Mira cuál.'),
      3: { pistas: ['Busca la frase que no usa «como».', 'De las otras, una compara con «como» y otra describe tal cual.'] },
      4: q('«La puerta se quejó al abrirla». ¿Qué pasó de verdad?', [
        no('La puerta habló', 'Una puerta no tiene voz. ¿Qué ruido hace una puerta vieja al abrirse?'),
        si('La puerta chirrió, como si se quejara'),
        no('Alguien se quejó de la puerta', 'La frase dice que la puerta hizo algo. Piensa qué sonido le dieron como si fuera de persona.'),
      ], 'Se puede dar vida a las cosas o exagerar. Mira.'),
      5: { pistas: ['Pregúntale a cada frase: ¿le da vida a algo, exagera o dice lo contrario?', 'Decir «¡qué silencio!» en medio del ruido es decir lo contrario.'] },
      6: {
        antes: [{ elige: 'En una casa siempre ponían un plato de más en la mesa. Nadie lo usaba. ¿Qué crees que representa?', opciones: [
          no('Que la familia tenía platos de sobra', 'Si fuera por sobrar, cualquier día lo quitarían. ¿Por qué nadie lo quita?'),
          si('Que esperan a alguien que falta'),
          no('Que les gusta la mesa bien puesta', 'Eso no explica por qué siempre es uno solo y nadie lo toca. ¿Para quién sería?'),
        ], bien: 'Un objeto puede cargar con algo más.' }],
        despues: [{ vamos: 6, otra: 'Piensa en la camiseta de un hermano que se fue a estudiar lejos: nadie la usa, nadie la bota. Cuando por fin la guardan, algo cambió en la familia.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Un símbolo cambia junto con el personaje. Mira cómo está la ventana al comienzo y al final, y cómo está ella.' }] },
      8: {
        antes: [{ elige: '«Cuando el hijo se fue, la casa quedó en invierno». ¿De qué habla «invierno»?', opciones: [
          no('Del clima: empezaron las lluvias', 'Fíjate qué pasó justo antes: el hijo se fue. ¿Tiene que ver con el clima?'),
          si('De la tristeza que dejó su partida'),
          no('De que la casa quedó fría porque se dañó algo', 'Nada en la oración habla de daños. ¿Qué cambió en la casa cuando él salió?'),
        ], bien: 'Una figura no tiene un sentido fijo. Mira tres usos de la misma palabra.' }],
        despues: [{ vamos: 8, otra: 'Es como la palabra «brutal»: si un amigo dice que el concierto estuvo brutal, es buenísimo; si es un noticiero hablando de un choque, es terrible. Decide lo que está pasando.' }],
      },
      9: { pistas: ['Pregúntate qué pasa entre dos personas después de pelear.', 'Un muro separa. ¿Hay ladrillos de verdad entre los hermanos?'] },
      10: q('«Desde que cerró la fábrica, el pueblo es un reloj parado». ¿Qué quiere decir?', [
        no('Que el reloj del pueblo se dañó', 'Esa lectura se queda en las palabras. ¿Qué pasó con la fábrica y qué hace un reloj parado?'),
        si('Que en el pueblo la vida se detuvo'),
        no('Que el pueblo llega tarde a todo', 'Usa la idea de tiempo, pero le cambia el sentido. ¿Un reloj parado atrasa o no se mueve?'),
        no('Que el pueblo desapareció', 'Un reloj parado sigue ahí, solo quieto. ¿El pueblo dejó de existir?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['¿El mundo se le cayó encima de verdad?', 'Piensa cómo se siente alguien que recibe una noticia muy dura.'] },
      12: { pistas: ['Un reloj no muere: ¿a quién se parece aquí?', 'Darle cuerda sería seguir adelante. ¿Por qué nadie quiere?'] },
    },
    final: { elige: 'Para cerrar: «Desde que llegó la nieta, la abuela es una planta recién regada». ¿Qué quiere decir?', opciones: [
      no('Que la abuela cuida plantas', 'Eso sería leerlo tal cual. ¿Qué le pasa a una planta seca cuando la riegan?'),
      si('Que la abuela revivió y está contenta'),
      no('Que la abuela está mojada', 'Nadie le echó agua a la abuela. Traduce lo que le pasa a la planta.'),
      no('Que la abuela está cansada', 'Una planta recién regada se levanta. ¿Eso suena a cansancio?'),
    ], bien: 'Traducir y mirar el contexto: ya lees las figuras.' },
    nota: 'Los nombres de las figuras (metáfora, hipérbole, ironía) ayudan a hablar de ellas, pero lo que se pregunta casi siempre es qué quieren decir.',
  };
})();
;
//#archivo js/tutor-icf-lc-literario-3.js
// Clase con tutor de icf-lc-literario-3 (poesía: verso, estrofa, voz poética, repetición, tema y tono, el tono que choca).
// Antes de cada explicación, el estudiante predice quién habla y con qué sentimiento.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literario-3'] = {
    saludo: 'Hoy vas a leer poemas sin miedo: quién habla, qué se repite y con qué sentimiento. Un poema es corto, pero cada palabra pesa. Yo pregunto y tú escuchas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un poema dice: «Soy el árbol de la esquina, / me cuelgan cometas y nidos». ¿Quién habla?', [
        no('El poeta, que se llama Árbol', 'El poeta escribe, pero aquí le presta la voz a alguien. ¿Quién dice «soy»?'),
        si('Un árbol al que el poeta le dio voz'),
        no('Nadie: es una descripción', '«Soy» y «me cuelgan» están en primera persona. Alguien habla de sí mismo.'),
      ], 'Ese que habla tiene nombre. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Busca la palabra «soy» o «yo»: quien la dice es la voz poética, aunque sea un objeto.' }] },
      2: q('«Soy la silla del patio, / guardo el peso de los que se fueron». ¿Es la voz del poeta?', [
        no('Sí: el poeta siempre habla de sí', 'Fíjate en «soy la silla». ¿El poeta es una silla?'),
        si('No: es una silla que el poeta inventó para decir algo'),
        no('Sí, porque el poeta la firma', 'Firmar es escribir, no hablar dentro del poema. Pregunta quién dice «soy».'),
      ], 'La voz y el poeta no son la misma persona.'),
      4: {
        antes: [{ elige: '«Vuelvo a la casa, / vuelvo a la puerta, / vuelvo a tu nombre. / Y no estás». ¿Dónde crees que está el golpe del poema?', opciones: [
          no('En el primer verso', 'El primero abre la serie. ¿Pasa algo distinto ahí o se repite?'),
          no('En la palabra «puerta»', 'Una palabra suelta no basta. Mira cuál verso no sigue el «vuelvo».'),
          si('En el verso que rompe la repetición'),
        ], bien: 'Repetir hace que algo pese. Mira.' }],
        despues: [{ vamos: 4, otra: 'Como un tambor que golpea igual tres veces y a la cuarta se calla: ese silencio se oye más que los golpes. El verso que rompe el patrón es ese silencio.' }],
      },
      5: { pistas: ['Tres versos empiezan con la misma palabra. Cuéntalos.', 'Busca el verso que ya no empieza con «nadie».'] },
      6: q('«Cosía mi abuela botones, / cosía la tarde al mantel, / y una noche, sin hilo, / se nos descosió». ¿De qué habla en el fondo?', [
        no('De costura y botones', 'Eso está en la superficie. ¿Qué querrá decir que la abuela «se descosió» sin hilo?'),
        si('De perder a quien une a la familia'),
        no('De que la abuela se cansó de coser', 'Mira el último verso: no habla de la tela, habla de «nos». ¿Qué se rompió?'),
      ], 'Ahí se ven tema y tono.'),
      7: { antes: [{ solo: 'cero', di: 'El **tono** es el sentimiento con que habla la voz. Fíjate si cambia después de una palabra como «aun así».' }] },
      8: {
        antes: [{ elige: '«Qué bonita la fiesta, / todos bailan en la sala; / yo cuido tu silla vacía / por si vuelves a la casa». ¿Cuál es el tono?', opciones: [
          no('Alegre, porque hay fiesta', 'La fiesta es de los demás. ¿Qué hace la voz mientras todos bailan?'),
          si('Triste: la voz espera a alguien que no está'),
          no('Enojado con los que bailan', 'La voz no les reclama nada. Mira qué cuida y para qué.'),
        ], bien: 'Mira cómo choca lo de afuera con lo que siente la voz.' }],
        despues: [{ vamos: 8, otra: 'Es como estar en un cumpleaños con música a todo volumen mientras esperas un mensaje que no llega. La fiesta suena, pero tú no estás en ella.' }],
      },
      9: { pistas: ['Un regalo bonito no garantiza un tono alegre.', 'Mira la última palabra: ¿cómo mira la voz el mar?'] },
      10: q('«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana». ¿Qué expresa la voz?', [
        no('Que el poeta vive junto a una quebrada', 'Ojo: aquí no habla el poeta. ¿Quién dice «soy»?'),
        si('Que reprocha el daño, pero sigue dando'),
        no('Que está feliz con la basura', 'Nadie está feliz con llantas encima. ¿Qué cambia con el «aun así»?'),
        no('Que enseña a reciclar', 'El poema no da instrucciones. Escucha la queja y lo que hace después.'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira con qué sueña cada noche.', 'Tiene luz, ruido y prisa. ¿Y qué no tiene?'] },
      12: { pistas: ['Compara por qué canta el mar.', 'La voz sí tiene memoria. ¿Qué hace en vez de cantar?'] },
    },
    final: { elige: 'Para cerrar: «Soy la cancha del barrio, / me llenaron de huecos, / y aun así cada tarde / me llueven goles». ¿Qué expresa la voz?', opciones: [
      no('El poeta cuenta que juega fútbol', 'Aquí habla otro. ¿Quién dice «soy»?'),
      no('Solo una queja por los huecos', 'La queja está, pero después llega un «aun así». ¿Qué agrega?'),
      si('Una cancha maltratada que igual sigue dando alegría'),
    ], bien: 'Quién habla, qué se repite y con qué tono: ya lees un poema.' },
    nota: 'En los poemas de la lección la voz casi siempre se presenta con «soy»; en otros poemas hay que deducirla de pistas más sutiles.',
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-1.js
// Clase con tutor de icf-ma-argumenta-1 (validar afirmaciones: razón, «si… entonces», basta o hace falta, pasos justificados
// y razones que suenan bien pero fallan). Las preguntas se responden antes de ver cada explicación.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-1'] = {
    saludo: 'Hoy vas a aprender a no creerle a una frase solo porque suena bien: a revisarla con una razón o con un caso. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Alguien dice: «todo número que termina en 4 es múltiplo de 4». ¿Cómo lo revisas?', [
        no('Le creo: suena razonable', 'Sonar bien no es una razón. ¿Qué número que termina en 4 podrías probar?'),
        si('Pruebo con un caso, como el 14'),
        no('Pregunto a cuántas personas les parece cierto', 'En matemáticas no se vota. ¿Qué puedes hacer tú con un número concreto?'),
      ], 'Mira cómo se revisa.'),
      1: q('Un precio de 100 baja el 20 % y después sube el 20 %. ¿En cuánto queda?', [
        no('En 100: bajó y subió lo mismo', 'El segundo 20 % no se saca de 100. ¿De cuánto se saca si el precio ya bajó?'),
        si('En 96'),
        no('En 104', 'Después de bajar, el precio es más pequeño. ¿El 20 % de algo más pequeño es más o es menos?'),
      ], 'Ese error suena muy lógico. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Darle la vuelta a una frase es otra frase. Busca un número par cualquiera y mira en qué termina.' }] },
      3: q('«Si un número es múltiplo de 6, es par.» ¿Vale también al revés: «si es par, es múltiplo de 6»?', [
        no('Sí, es la misma frase', 'Cambiar el orden cambia lo que se afirma. ¿El 8 es par? ¿Es múltiplo de 6?'),
        si('No: hay pares que no son de 6'),
        no('Sí, porque 6 es par', 'Que el 6 sea par no hace que todo par sea de 6. Busca un par pequeño que no esté en la tabla del 6.'),
      ], 'Mira los conjuntos.'),
      4: {
        antes: [{ solo: 'cero', di: 'Piensa en círculos: «llueve» está dentro de «piso mojado». Si estás fuera del grande, ¿puedes estar en el chico?' }],
        pistas: ['El piso seco está fuera del círculo grande.', 'Si estás fuera del grande, ¿puedes estar dentro del pequeño?'],
      },
      5: {
        antes: [{ elige: 'Para que un número sea múltiplo de 10, ¿ser par basta o solo hace falta?', opciones: [
          no('Basta: todo par es de 10', 'Prueba con el 6. ¿Es par? ¿Es múltiplo de 10?'),
          si('Solo hace falta'),
          no('Ni basta ni hace falta', 'Busca un múltiplo de 10 que sea impar. ¿Lo encuentras?'),
        ], bien: 'Mira la diferencia.' }],
        despues: [{ vamos: 5, otra: 'Tener cédula hace falta para votar, pero no basta: además hay que estar inscrito. Hacer falta es una puerta; bastar es entrar.' }],
      },
      6: { pistas: ['Un equilátero tiene sus tres lados iguales.', 'Deja dos lados iguales y haz el tercero distinto.'] },
      7: q('Para hallar el 12 % de 500, alguien saca el 10 % y el 2 % y los suma. ¿Vale ese camino?', [
        no('No, solo vale multiplicar por 0.12', 'Pregúntate si 10 % más 2 % es 12 %. Si cada paso es cierto, ¿por qué no valdría?'),
        si('Sí, si cada paso es cierto'),
        no('No, porque los porcentajes no se suman', 'Porcentajes de la misma cantidad sí se suman: la mitad más la mitad es el todo.'),
      ], 'Mira los pasos.'),
      8: { pistas: ['Cada casilla es el 5 %.', '¿Cuántas veces cabe 5 % en 15 %?'] },
      9: {
        antes: [{ elige: 'Camila: «subió el 20 % y luego bajó el 20 %, así que quedó igual». ¿Qué harías antes de creerle?', opciones: [
          no('Nada: más veinte y menos veinte se anulan', 'Eso pasa si se suman y restan cantidades fijas. ¿Aquí los 20 % salen de la misma base?'),
          si('Probar con un precio, como 100'),
          no('Pedirle otra razón que suene mejor', 'Otra frase bonita tampoco prueba nada. ¿Qué cuenta harías tú?'),
        ], bien: 'Mira qué pasa con 100.' }],
        despues: [{ vamos: 9, otra: 'Si un caminante avanza el 20 % del camino que le falta y luego retrocede el 20 % de lo que lleva, no vuelve al punto de partida: las bases son distintas.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'El área de un cuadrado es lado por lado. Si los dos lados crecen, el área crece por los dos lados.' }],
        pistas: ['Calcula el área con lado 3 y con lado 6.', 'Compara las dos áreas: ¿una es el doble de la otra?'],
      },
      11: q('3 camisetas de 20 mil por 50 mil: «ahorras más del 15 %». ¿Sobre qué base se saca el ahorro?', [
        no('Sobre 50 mil, lo que pagas', 'El ahorro se compara con lo que habrías pagado sin oferta. ¿Cuánto era eso?'),
        si('Sobre 60 mil, el precio sin oferta'),
        no('Sobre 20 mil, una camiseta', 'Ahorraste en las tres, no en una. ¿Cuánto costaban las tres juntas?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Saca 2 entre 5 como decimal.', 'Compara ese decimal con 0.5.'] },
      13: { pistas: ['La frase va de «ser de 9» a «ser de 3».', '¿Luis la usó en esa misma dirección?'] },
      14: q('«Todos los primos son impares.» Tres, cinco, siete y once la cumplen. ¿Qué la tumba?', [
        no('Nada: ya hay muchos casos a favor', 'Mil casos a favor no cierran el asunto. ¿Hay algún primo que no sea impar?'),
        si('Un solo primo que sea par'),
        no('Muchos primos pares', 'Para tumbar un «todos» no hace falta una lista. ¿Cuántos casos en contra bastan?'),
      ], 'Ese caso tiene nombre. Mira.'),
    },
    final: { elige: 'Para cerrar: un aviso dice «si compras 2, el segundo va a mitad de precio: ahorras el 50 %». ¿Es cierto?', opciones: [
      no('Sí: la mitad es el 50 %', 'La mitad es solo del segundo. ¿Sobre qué total se saca el ahorro?'),
      si('No: ahorras el 25 % del total'),
      no('No: no ahorras nada', 'Pagas menos que dos precios completos. ¿Cuánto menos?'),
    ], bien: 'Tu propia cuenta, la base correcta y una razón que lo demuestre: así se valida.' },
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-2.js
// Clase con tutor de icf-ma-argumenta-2 (contraejemplos: todos, algunos y ninguno; uno basta; cumplir la condición y fallar
// la conclusión; siempre o a veces; negativos, ceros y decimales). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-2'] = {
    saludo: 'Hoy vas a ser abogado de los números: para tumbar una frase con «todos» basta un solo caso. Yo pregunto y tú buscas el que la tumba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En un salón de ocho, siete usan gafas y uno no. ¿«Todos usan gafas» es verdad?', [
        no('Sí, casi todos usan', 'Casi todos no es todos. ¿Qué pasa con esa persona sin gafas?'),
        si('No: basta uno sin gafas'),
        no('Depende de cuántos haya en total', 'Aquí ya sabes cuántos hay. ¿Todos cumplen o alguien falla?'),
      ], 'Mira las tres palabras.'),
      1: q('Del 1 al 24, casi todos los primos son impares. ¿Qué basta para que «todos los primos son impares» sea falsa?', [
        no('Que la mayoría sean pares', 'No hace falta tanto. ¿Cuántos casos en contra bastan para tumbar un «todos»?'),
        si('Un solo primo par'),
        no('Que haya un impar que no sea primo', 'Eso habla de los impares, no de los primos. La frase dice algo sobre los primos.'),
      ], 'Mira la criba.'),
      2: { antes: [{ solo: 'cero', di: 'Repasa los meses: la mayoría tiene 30 o 31 días. Busca el que se queda corto.' }] },
      3: q('«Todos los impares son primos.» El 3 y el 5 la cumplen. ¿Qué número la tumba?', [
        no('El 4', 'El 4 no es impar: la frase no habla de él. Busca un impar que no sea primo.'),
        si('El 9'),
        no('El 7', 'El 7 es impar y también primo: la cumple. Busca uno que se pueda partir en factores.'),
      ], 'Con uno basta. Mira.'),
      4: { pistas: ['Tiene que estar en la tabla del 3.', 'Y además tiene que ser par.'] },
      5: {
        antes: [{ elige: '«Si un número es mayor que 2, su cuadrado es mayor que 5.» ¿Cuál de estos sirve como contraejemplo?', opciones: [
          no('El 1', 'El 1 no es mayor que 2. Si no cumple la condición, la frase no habla de él.'),
          no('El 3', '3 al cuadrado es 9, que sí es mayor que 5. ¿Cumple o falla la conclusión?'),
          si('El 2.1'),
        ], bien: 'Cumple lo primero y falla lo segundo. Mira.' }],
        despues: [{ vamos: 5, otra: 'Un contraejemplo es como un cliente que cumple todos los requisitos de una promoción y aun así no recibe el regalo: ahí falla la promesa.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Sumar no siempre hace crecer. Piensa qué pasa si al 3 le sumas algo que no es positivo.' }],
        pistas: ['Prueba con números cerca del cero.', '¿Y si el segundo número es negativo?'],
      },
      7: {
        antes: [{ elige: '$6n + 5$ da primo con n de 0 a 4. ¿Qué n podría dar un número que no sea primo?', opciones: [
          no('Ninguno: si dio cinco veces, da siempre', 'Cinco casos a favor no prueban un «todos». Busca un n que comparta factor con el 5.'),
          si('n = 5'),
          no('n = 6', 'Con 6, los sumandos son 36 y 5: no comparten factor. Busca un n que se parezca al número que se suma.'),
        ], bien: 'Mira el factor común.' }],
        despues: [{ vamos: 7, otra: 'Si cada fila de sillas tiene 5 y agregas otra fila de 5, siempre puedes armar un rectángulo de ancho 5: el total no puede ser primo.' }],
      },
      8: { pistas: ['Busca un n que comparta factor con el 3.', 'Prueba con n igual al número que se suma.'] },
      9: q('Pruebas con 2 + 4 y con 6 + 8, y las dos sumas dan par. ¿Ya puedes decir que la suma de dos pares es siempre par?', [
        no('Sí, ya probé dos casos', 'Dos casos no son todos los pares. ¿Qué podrías escribir que valga para cualquiera?'),
        si('No: hace falta una razón general'),
        no('No: hay que probar con cien casos', 'Cien casos tampoco son todos. ¿Hay forma de hablar de todos los pares a la vez?'),
      ], 'Las letras valen por todos. Mira.'),
      10: { pistas: ['Prueba con un n impar y con uno par.', 'Si n es par, ¿n² es par o impar? ¿Y al sumarle 1?'] },
      11: {
        antes: [{ elige: '«Si a es mayor que b, a² es mayor que b².» Con positivos funciona. ¿Dónde buscarías un contraejemplo?', opciones: [
          no('En números muy grandes', 'Con positivos grandes la frase sigue cumpliéndose. ¿Qué otra clase de números no has probado?'),
          si('En los negativos'),
          no('No hay: es una regla de álgebra', 'No es una regla general. Prueba con 1 y con un número por debajo de cero.'),
        ], bien: 'Mira con uno y menos tres.' }],
        despues: [{ vamos: 11, otra: 'Al cuadrado le importa la distancia al cero, no el lado. Quien debe 3 está más abajo que quien tiene 1, pero más lejos del cero.' }],
      },
      12: { pistas: ['Con positivos, la mitad queda a la izquierda.', 'Prueba con el cero y con un negativo.'] },
      13: q('«La suma de dos primos siempre es par.» ¿Qué debe tener la pareja que la tumba?', [
        no('Que sume impar, sean primos o no', 'Si no son primos, la frase no habla de ellos. ¿Qué tienen que cumplir primero?'),
        no('Que sean primos y sumen par', 'Esa pareja apoya la frase. Para tumbarla, ¿qué tiene que fallar?'),
        si('Que sean primos y sumen impar'),
      ], 'Mira cómo se descartan las opciones.'),
      14: { pistas: ['Busca números que terminen en 4.', 'Divídelos entre 4: ¿alguno no da exacto?'] },
      15: { pistas: ['¿Cada cuántos minutos coinciden un 4 y un 6?', 'Busca el primer número que esté en las dos tablas.'] },
      16: q('Solo sabes que $x + y = 8$, con enteros desde 0. ¿Cuántas parejas cumplen?', [
        no('Una sola', 'Prueba: 0 y 8, 1 y 7, 2 y 6… ¿se acaba en una?'),
        si('Nueve parejas'),
        no('Infinitas', 'Con enteros desde 0 no puedes pasarte de 8. Cuenta desde x = 0 hasta x = 8.'),
      ], 'Ahí hace falta otro dato.'),
    },
    final: { elige: 'Para cerrar: «todo número multiplicado por sí mismo da más que él». ¿Cuál la tumba?', opciones: [
      no('El 3', '3 por 3 da 9, que es más que 3. La cumple.'),
      si('El 0.5'),
      no('El −3', 'Un negativo por sí mismo da positivo, más grande que él. La cumple.'),
    ], bien: 'Cumple la condición, falla la conclusión: ya cazas contraejemplos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-argumenta-3.js
// Clase con tutor de icf-ma-argumenta-3 (suficiencia de datos: una sola respuesta, lo que sobra, datos solos o juntos y el
// dato escondido). Antes de cada explicación, el estudiante decide si la información alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-3'] = {
    saludo: 'Hoy no vas a resolver todo: vas a decidir si con los datos alcanza. Es como saber qué falta en la lista del mercado. Yo pregunto y tú juzgas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Compraste 4 cuadernos iguales. ¿Puedes saber cuánto pagaste?', [
        no('Sí: 4 cuadernos', 'Cuatro cuadernos de qué precio. ¿Pagarías lo mismo si cada uno costara mil o diez mil?'),
        si('No: falta el precio de cada uno'),
        no('Sí: siempre son 12 mil', 'Los cuadernos no tienen un precio fijo. ¿Qué dato te dice cuánto vale uno?'),
      ], 'Mira cuándo alcanza.'),
      1: q('Solo sabes que el promedio de tres compras es 12 mil. ¿Puedes saber cuánto se gastó en total?', [
        no('No: faltan las tres compras', 'El promedio reparte el total en partes iguales. ¿Puedes deshacer ese reparto?'),
        si('Sí: 36 mil'),
        no('Sí: 12 mil', 'Ese es lo de una compra en promedio. ¿Cuántas compras hubo?'),
      ], 'El dato estaba escondido. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'El volumen de una caja es largo por ancho por alto. Si sabes tres de esos cuatro números, el otro sale.' }] },
      3: {
        antes: [{ elige: 'Un rectángulo tiene perímetro 20. ¿Alcanza para saber su área?', opciones: [
          no('Sí: el área es 20', 'El perímetro es el borde y el área lo de adentro: son cosas distintas. Prueba con dos rectángulos de borde 20.'),
          si('No: hay varios rectángulos posibles'),
          no('Sí: el área es 25', 'Eso sería si fuera un cuadrado. ¿Te dijeron que es cuadrado?'),
        ], bien: 'Mira dos casos.' }],
        despues: [{ vamos: 3, otra: 'Con el mismo cordón de 20 m puedes cercar un corral cuadrado o uno largo y angosto. El cordón es igual; lo que cabe adentro, no.' }],
      },
      4: { pistas: ['Cada dato solo permite muchos precios.', 'Busca el punto que está en las dos rectas.'] },
      5: q('Se pregunta cuántos litros le caben a un tanque. Dan sus medidas, su color y su precio. ¿Qué datos sobran?', [
        no('Las medidas', 'Sin medidas, ¿cómo sabrías cuánto cabe? Cambia el largo y mira si cambia la respuesta.'),
        si('El color y el precio'),
        no('Ninguno: todo dato sirve', 'Si el tanque fuera azul en vez de rojo, ¿le cabría distinto?'),
      ], 'Mira cómo se prueba.'),
      6: { pistas: ['Si el promedio de tres es 15, ¿cuánto suman los tres?', 'Quita lo que ya suman los otros dos.'] },
      7: q('Tienes dos datos sobre un número. ¿Cómo sabes si alcanzan?', [
        no('Los uso juntos desde el principio', 'Si los juntas de una vez, no sabrás si uno solo ya bastaba.'),
        si('Pruebo cada uno solo y después los dos'),
        no('Me quedo con el que parezca más útil', 'Parecer útil no es probar. ¿Qué respuestas deja cada dato por su cuenta?'),
      ], 'En ese orden. Mira.'),
      8: {
        antes: [{ solo: 'cero', di: 'Para mostrar que un dato no decide, basta encontrar dos casos que lo cumplan con respuestas distintas.' }],
        pistas: ['Pon y en un número fijo, como 5.', 'Busca un x par que quede por encima de y.'],
      },
      9: {
        antes: [{ elige: 'Ana tiene tres notas (3, 4 y 3) y su promedio de cuatro notas es 3.5. ¿Se puede saber la cuarta?', opciones: [
          no('No: falta la cuarta nota', 'El promedio por la cantidad de notas da el total. ¿Puedes sacar ese total?'),
          si('Sí: sale del promedio'),
          no('Sí: es 3.5, como el promedio', 'Una nota puede ser distinta del promedio. ¿Cuánto deben sumar las cuatro?'),
        ], bien: 'Mira cómo sale.' }],
        despues: [{ vamos: 9, otra: 'Si cuatro amigos pagan una cuenta a partes iguales y cada uno puso 3.5, la cuenta fue 14. Lo que falta sale restando lo que ya pusieron.' }],
      },
      10: { pistas: ['¿Cuánto tiempo pasó entre 8:20 y 10:50?', 'Distancia es velocidad por tiempo.'] },
      11: q('El 30 % de todo el colegio usa bus. ¿Sirve para saber cuántos de once lo usan?', [
        no('Sí: el 30 % de 120', 'Eso supone que en once el porcentaje es igual al del colegio. ¿Te lo dijeron?'),
        si('No: once puede tener otro porcentaje'),
        no('Sí, con el total del colegio', 'Con el total sabrías cuántos usan bus en todo el colegio, pero no cuántos de esos están en once.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Recuerda la fórmula del área de un triángulo.', 'Ya tienes la base: ¿qué otra medida usa la fórmula?'] },
      13: { pistas: ['Lo que no pongan los dos primeros lo pone el tercero.', '¿Cuánto es lo más que pueden poner los dos primeros juntos?'] },
    },
    final: { elige: 'Para cerrar: se quiere la edad de Marta. Dato 1: tiene 5 años más que su hermano. Dato 2: su hermano tiene 9. ¿Qué alcanza?', opciones: [
      no('El dato 1 solo', 'Con el dato 1, Marta puede tener cualquier edad mayor que 5. ¿Cuántas respuestas deja?'),
      no('El dato 2 solo', 'Saber la edad del hermano no dice nada de Marta sin la relación entre ellos.'),
      si('Los dos datos juntos'),
    ], bien: 'Una sola respuesta: la información alcanza. Ya juzgas datos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-azar-1.js
// Clase con tutor de icf-ma-azar-1 (contar casos: principio de multiplicación, de suma, casillas con reglas, repetidos y «al menos uno»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-1'] = {
    saludo: 'Hoy vas a contar de cuántas maneras puede pasar algo sin escribirlas todas: cuándo se multiplica, cuándo se suma y cuándo hay que restar. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Puedes escoger una fruta entre 3. ¿De cuántas maneras puede pasar?', [
        no('1, porque escoges una sola', 'Escoges una, sí, pero ¿cuántas frutas distintas podrías haber escogido?'),
        si('3'),
        no('6', 'Para 6 tendrías que escoger dos cosas. Aquí es una sola fruta.'),
      ], 'Cada manera es un caso. Y hay signos para contarlos.'),
      1: q('Hay 3 sabores y 4 toppings, y cada copa lleva uno de cada uno. ¿Cuántas copas distintas hay?', [
        no('7', 'Sumar sería pedir una sola cosa suelta. Aquí cada copa lleva sabor y además topping.'),
        si('12'),
        no('4', 'Cada sabor puede ir con cada topping. ¿Cuántas veces sale cada sabor en la vitrina?'),
      ], 'Mira cómo crece la vitrina.'),
      3: q('3 camisas y 2 gorras. Si pones las camisas en filas y las gorras en columnas, ¿qué es cada casilla?', [
        no('Una camisa', 'Una camisa es toda una fila. Cada casilla cruza una fila con una columna.'),
        si('Una pinta: una camisa con una gorra'),
        no('Una gorra', 'Una gorra es toda una columna. ¿Qué junta la casilla?'),
      ], 'Contar parejas es contar casillas.'),
      5: q('2 camisas y 3 pantalones. ¿Cuántas pintas distintas hay?', [
        no('5', 'Sumar sería ponerte o una camisa o un pantalón. Te pones los dos a la vez.'),
        si('6'),
        no('3', 'Con cada camisa salen 3 pintas. ¿Y con la otra camisa?'),
      ], 'Cada rama se abre en tres.'),
      6: { antes: [{ solo: 'cero', di: 'Cada sopa va con cada jugo. Busca cuántos jugos hacen que 3 sopas den 15 parejas.' }] },
      7: {
        antes: [{ elige: '4 sabores, 2 tamaños y algunas salsas dan 40 helados. ¿Cuántas salsas hay?', opciones: [
          no('34', 'Restar no deshace un «por». Los helados salen de multiplicar las tres decisiones.'),
          no('10', 'Dividiste solo entre los sabores. ¿Y los tamaños?'),
          si('5'),
        ], bien: 'Mira cómo se halla la decisión que falta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en cajas: cada salsa es una caja con las 8 parejas de sabor y tamaño. Si en total hay 40 helados, cuentas cuántas cajas de 8 caben.' }],
      },
      8: { pistas: ['Multiplica colores por sillas.', 'Divide 45 entre ese resultado.'] },
      9: q('4 buses y 6 trenes. Si vas en bus o en tren, ¿cuántas formas de ir hay?', [
        no('24', 'Multiplicar sería ir en bus y además volver en tren. Aquí escoges uno solo para ir.'),
        si('10'),
        no('6', 'Esos son solo los trenes. Los buses también te llevan.'),
      ], 'Una sola cosa suma; dos decisiones multiplican.'),
      11: q('Pides un solo producto: un buñuelo o un café. Hay 4 buñuelos y 3 cafés. ¿Cuántas opciones?', [
        no('12', 'Doce sería si te llevaras un buñuelo y además un café. ¿Con cuántas cosas te quedas?'),
        si('7'),
        no('4', 'Esos son solo los buñuelos. También podrías pedir un café.'),
      ], 'La clave no está en los números.'),
      12: { pistas: ['Pregúntate con cuántas cosas te quedas al final en cada situación.', 'Si al final tienes dos cosas o haces dos planes, se multiplica.'] },
      13: {
        antes: [{ elige: 'De la casa al parque hay 3 calles y del parque al estadio 5. ¿Cuántos caminos pasan por el parque?', opciones: [
          no('8', 'Sumar sería escoger una sola calle de todas. Pero haces los dos tramos.'),
          si('15'),
          no('5', 'Esos son los del segundo tramo. Cada una de las 3 primeras calles se combina con ellos.'),
        ], bien: 'Y si hay caminos directos, se suman aparte.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un viaje con escala: cada vuelo de ida a la escala se junta con cada vuelo de la escala al destino. Los vuelos directos son otra lista aparte.' }],
      },
      14: { pistas: ['Los 2 directos se suman aparte: quítalos de 14.', 'Lo que queda debe ser 4 por las calles del segundo tramo.'] },
      15: q('Dos letras distintas entre R, S, T, U y V. Si en la primera casilla ya pusiste R, ¿cuántas opciones quedan en la segunda?', [
        no('5', '«Distintas» prohíbe repetir. ¿Puedes volver a usar la R?'),
        si('4'),
        no('3', 'Solo usaste una letra. Quita una, no dos.'),
      ], 'Mira toda la clave.'),
      16: { antes: [{ solo: 'cero', di: 'Prueba un número de letras, por ejemplo 6: la primera casilla tiene 6, la segunda una menos y el número tiene 4.' }], pistas: ['Divide 120 entre los 4 números.', 'Busca dos números seguidos que multiplicados den lo que quedó.'] },
      17: {
        antes: [{ elige: 'Cada luz está prendida o apagada. Con 3 luces, ¿de cuántas maneras puede quedar el grupo?', opciones: [
          no('6', 'Eso es 2 más 2 más 2, o 2 por 3. Pero cada luz nueva combina con todo lo de antes.'),
          si('8'),
          no('3', 'Tres son las luces, no las maneras. Con una sola luz ya hay 2 maneras.'),
        ], bien: 'Cada luz nueva duplica.' }],
        despues: [{ vamos: 17, otra: 'Es como un chisme: cada persona que lo sabe se lo cuenta a otra y los que saben se duplican. Con cada luz pasa lo mismo con las maneras.' }],
      },
      18: { pistas: ['Pon una luz más: ¿las maneras suben en 2 o se duplican?', 'Multiplica doses hasta llegar a 128 y cuenta cuántos usaste.'] },
      19: q('Un candado de 3 ruedas del 1 al 8, y la última solo acepta pares. ¿Qué cambia?', [
        no('Todas las ruedas pierden opciones', 'La regla es solo para la última. ¿Las otras dos ruedas saben de esa regla?'),
        si('Solo la última rueda pierde opciones'),
        no('Nada, la regla no importa', 'Si la última solo acepta pares, no puede tener los 8 números. Algo sí cambia.'),
      ], 'Primero la casilla con regla, después se multiplica.'),
      20: { pistas: ['Si llegan hasta n, la primera rueda tiene n opciones.', 'La segunda solo tiene los impares: prueba números hasta que dé 45.'] },
      21: {
        antes: [{ elige: '16 van a nadar, 12 a correr y 4 hacen las dos cosas. ¿Cuántas personas hacen alguna?', opciones: [
          no('28', 'Sumar cuenta a los 4 del centro dos veces: una en cada grupo.'),
          si('24'),
          no('32', 'Sumar los 4 otra vez los cuenta tres veces. Ellos ya estaban en los dos grupos.'),
        ], bien: 'Lo que está en los dos se cuenta una vez.' }],
        despues: [{ vamos: 21, otra: 'Si 16 compañeros te siguen en una red y 12 en otra, y 4 te siguen en las dos, esas 4 personas no son 8: son las mismas 4.' }],
      },
      22: { pistas: ['Suma los que cantan y los que bailan.', 'Lo que sobra sobre 14 es el cruce, contado dos veces.'] },
      23: q('Dos preguntas de sí o no. ¿Qué es lo contrario de «al menos un sí»?', [
        no('Exactamente un sí', 'Con un sí ya se cumple «al menos uno». Lo contrario no puede tener ninguno.'),
        si('Ningún sí'),
        no('Dos síes', 'Dos síes también cumplen «al menos uno». Busca lo que no lo cumple.'),
      ], 'Juntos completan todos los casos.'),
      24: { pistas: ['Escribe las 8 formas: SSS, SSN…', 'Solo una forma no tiene ninguna S.'] },
      25: {
        antes: [{ elige: 'Claves de 3 dígitos del 0 al 9. Para contar las que tienen al menos un 7, ¿qué es más fácil?', opciones: [
          no('Contar las de un 7, dos 7 y tres 7', 'Se puede, pero hay muchos puestos posibles y es fácil enredarse. ¿Hay un camino más corto?'),
          si('Contar todas y quitar las que no tienen ningún 7'),
          no('Multiplicar 1 por 10 por 10', 'Así fijas el 7 en el primer puesto y olvidas las claves con el 7 en otro lugar.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 25, otra: 'Es como contar cuántos de tu curso tienen al menos un hermano: es más fácil contar a los hijos únicos y restarlos de todo el curso.' }],
      },
      26: { pistas: ['Con n letras hay n por n placas, y sin ninguna A hay una letra menos en cada puesto.', 'Prueba números hasta que la resta dé 11.'] },
      27: q('Con las cifras 1, 2, 3 y 4, ¿cuántos números de dos cifras distintas hay?', [
        no('16', 'Así contaste el 11, el 22, el 33 y el 44. Las cifras deben ser distintas.'),
        si('12'),
        no('8', 'Sumar 4 y 4 no arma parejas. Cada cifra de adelante va con varias de atrás.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { antes: [{ solo: 'cero', di: 'Dibuja dos círculos que se cruzan. Pon primero los 9 del cruce y después reparte el resto de cada grupo.' }] },
      29: q('3 sopas, 5 platos y 2 postres. Un almuerzo lleva uno de cada uno. ¿Cuántos almuerzos hay?', [
        no('10', 'Sumar contaría escoger una sola cosa del menú. El almuerzo lleva tres.'),
        no('15', 'Te faltó el postre: cada sopa con plato puede ir con cualquiera de los 2 postres.'),
        si('30'),
      ], 'Mira cómo cae cada opción.'),
      30: { pistas: ['¿Ana camina y además toma el bus, o escoge uno de los dos?', 'Si es una sola elección, los caminos se juntan.'] },
      32: q('Con 7 letras distintas llenas dos puestos sin repetir. ¿Cuántas opciones tiene el segundo?', [
        no('7', 'La letra del primer puesto ya se usó. ¿Puede repetirse?'),
        si('6'),
        no('5', 'Solo llenaste un puesto antes. Se gasta una opción, no dos.'),
      ], 'Esa idea es la puerta a lo que sigue.'),
    },
    final: { elige: 'Para cerrar: un menú tiene 4 jugos y 3 postres. Pides un jugo y un postre, pero uno de los postres no se vende con el jugo de mora. ¿Cuántos pedidos hay?', opciones: [
      no('12', 'Ese es el total sin la regla. Una pareja está prohibida.'),
      no('7', 'Sumar sería pedir una sola cosa. Aquí pides dos.'),
      si('11'),
    ], bien: 'Multiplicar elecciones, sumar caminos aparte y restar lo que no sirve: ya cuentas sin escribir la lista.' },
    nota: 'Todas las cuentas suponen que cada opción es distinta y se puede escoger. En problemas con reglas raras, a veces toca hacer la lista.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-2.js
// Clase con tutor de icf-ma-azar-2 (permutaciones y combinaciones: llenar puestos, factorial, si importa el orden y grupos sin orden).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-2'] = {
    saludo: 'Hoy vas a contar podios, filas y grupos. La pregunta que lo decide todo es una sola: si cambio a dos de lugar, ¿sale otra cosa? Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Entre 5 voluntarios, uno barre y otro trapea, y nadie hace los dos. ¿Cuántos pueden trapear después de escoger quién barre?', [
        no('5', 'Quien barre ya tiene oficio. ¿Puede hacer los dos a la vez?'),
        si('4'),
        no('1', 'Solo se ocupó una persona. Las demás siguen libres.'),
      ], 'Cada puesto gasta una opción.'),
      1: q('Seis finalistas y tres premios distintos. ¿Cuántos pueden ganar la plata después del oro?', [
        no('6', 'Quien ganó el oro no puede ganar también la plata.'),
        si('5'),
        no('3', 'Tres son los premios, no las personas que quedan.'),
      ], 'Mira cómo se llena el podio.'),
      3: q('Tres libros en un estante. ¿De cuántas maneras se pueden ordenar?', [
        no('3', 'Con 3 maneras cada libro solo podría ir en un orden. Prueba: el primero puede ser cualquiera de los tres, ¿y el segundo?'),
        si('6'),
        no('9', 'Eso es 3 por 3, como si un libro pudiera ir en dos puestos. ¿Cuántos quedan para el segundo?'),
      ], 'Esa cadena tiene nombre.'),
      4: { antes: [{ solo: 'cero', di: 'Multiplica bajando: 1, luego por 2, por 3, por 4… y para cuando llegues a 720. Ahí cuentas cuántos números usaste.' }] },
      5: q('7 cuadernos en 7 puestos. ¿Cuántas opciones tiene el último puesto?', [
        no('7', 'A esa altura ya acomodaste 6 cuadernos. ¿Cuántos te quedan en la mano?'),
        no('0', 'Si quedaran cero, el último puesto quedaría vacío. Hay tantos cuadernos como puestos.'),
        si('1'),
      ], 'Se multiplica hasta llegar a 1.'),
      7: q('Mango y mora en un vaso, o mora y mango. ¿Es otro jugo?', [
        no('Sí: el orden cambió', 'Cambió cómo lo nombras, pero ¿el vaso sabe distinto?'),
        si('No: es el mismo vaso'),
        no('Depende de cuál se echó primero', 'Al revolver da igual cuál cayó primero. ¿Cambia lo que tomas?'),
      ], 'A veces el orden importa y a veces no.'),
      8: { pistas: ['Cambia dos de lugar en cada caso.', 'Si el resultado queda igual, el orden no importa.'] },
      9: {
        antes: [{ elige: 'Ana preside y Luis es vocero. Si los cambias, ¿qué pasa?', opciones: [
          no('Nada: son las mismas personas', 'Son las mismas personas, pero ¿hacen lo mismo? Ahora Luis preside.'),
          si('Es otro resultado'),
          no('Se anula la elección', 'No se anula: solo queda otra asignación. ¿Es la misma o distinta?'),
        ], bien: 'Esa es la prueba del cambio.' }],
        despues: [{ vamos: 9, otra: 'Piensa en las placas de un carro: ABC y CBA son placas distintas. Pero si invitas a Ana y a Luis a una fiesta, la lista es la misma escrita al revés.' }],
      },
      10: { pistas: ['Cambia dos de lugar en cada situación.', 'Si alguien notaría la diferencia, el orden importa.'] },
      11: q('Siete corredoras y tres medallas. ¿Cuántos podios distintos hay?', [
        no('21', 'Eso sería 7 por 3. Pero cada medalla no tiene 7 opciones: cada una gasta a una corredora.'),
        si('210'),
        no('18', 'Sumar 7, 6 y 5 no combina las decisiones. Son decisiones seguidas.'),
      ], 'Con orden, cada puesto gasta una opción.'),
      12: { pistas: ['Multiplica bajando desde 8.', 'Para cuando el producto llegue a 336 y cuenta los factores.'] },
      13: {
        antes: [{ elige: 'Nueve poemas, tres premios distintos. ¿Hasta qué número se multiplica bajando?', opciones: [
          no('Hasta 1', 'Bajar hasta 1 llenaría nueve puestos. ¿Cuántos premios hay?'),
          si('Hasta 7: tres números'),
          no('Hasta 3', 'El 3 es la cantidad de premios, no el último factor. Cuenta tres números desde 9.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 13, otra: 'Es como repartir tres sillas de un bus entre nueve pasajeros: cuando se llenan las tres sillas se acaba la cuenta, aunque haya más gente de pie.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Hay 4 premios: cuenta cuatro números bajando desde 6. Si el renglón sigue después del cuarto, ahí hay algo de más.' }], pistas: ['¿Cuántos puestos hay que llenar?', 'Compara cuántos factores usó la cuenta con la cantidad de premios.'] },
      15: q('Monitor y secretario se pueden elegir de 132 maneras. ¿Cuántas personas son?', [
        no('66', 'Dividir entre 2 serviría si no hubiera cargos. Aquí son dos cargos distintos.'),
        no('11', 'Con 11 personas: 11 por 10. ¿Da 132?'),
        si('12'),
      ], 'Se prueba con números seguidos.'),
      16: { pistas: ['Busca dos números seguidos que multiplicados den 182.', 'Prueba con números cerca de 13 y 14.'] },
      17: q('Sol, Luz y Mar forman un grupo. ¿De cuántas maneras se puede nombrar ese mismo grupo?', [
        no('3', 'Hay tres formas de escoger quién va primero, pero después aún se ordenan los otros dos.'),
        si('6'),
        no('1', 'El grupo es uno, sí. Pero la pregunta es de cuántas formas se puede nombrar en orden.'),
      ], 'Eso es lo que se repite al contar con orden.'),
      18: { pistas: ['La primera baja de uno en uno: 5 por 4 por 3…', 'Las otras dos son divisiones: reparte en montones iguales.'] },
      19: {
        antes: [{ elige: 'Con 7 personas hay 210 maneras de escoger 3 con orden. Sin orden, ¿cuántos grupos hay?', opciones: [
          no('70', 'Dividiste entre 3. Pero un grupo de 3 se puede ordenar de más de 3 maneras.'),
          si('35'),
          no('210', 'Así cuentas el mismo grupo varias veces. Ana, Beto y Caro es el mismo grupo que Caro, Ana y Beto.'),
        ], bien: 'Sin orden se divide.' }],
        despues: [{ vamos: 19, otra: 'Es como contar parejas de baile en una lista que anotó «Ana con Beto» y también «Beto con Ana»: cada pareja salió dos veces, así que divides entre 2.' }],
      },
      20: { pistas: ['Cada saludo es una pareja sin orden.', 'Prueba con n personas: n por n − 1, entre 2.'] },
      21: q('De 9 poemas se escogen 3 para publicar, sin premios. Con orden salen 504. ¿Entre cuánto se divide?', [
        no('Entre 3', 'Tres son los poemas, pero un grupo de 3 se puede ordenar de más maneras.'),
        si('Entre 6'),
        no('No se divide', 'Sin premios, P, Q y R publicados en otro orden son el mismo grupo.'),
      ], 'Tres pasos. Mira.'),
      22: { pistas: ['¿De cuántas maneras se ordenan A, B y C?', 'Esas son las veces que aparece el mismo grupo.'] },
      23: q('De 8 cuadros se escogen 4 y se cuelgan en orden en una pared. ¿Se divide al final?', [
        no('Sí, entre 24', 'Dividir sirve cuando el orden no importa. Aquí decides qué va en cada lugar.'),
        si('No, el orden importa'),
        no('Sí, entre 4', 'Si dividieras, juntarías paredes distintas. ¿Cambiar dos cuadros de lugar da otra pared?'),
      ], 'Renglón por renglón.'),
      24: { pistas: ['Portada y contraportada son lugares distintos.', 'La foto de la portada ya no puede ir atrás.'] },
      25: {
        antes: [{ elige: 'Cinco amigos en fila, y Ana debe ir primera. ¿Cuántas fotos hay?', opciones: [
          no('120', 'Eso es si cualquiera puede ir primero. El puesto de Ana ya está decidido.'),
          si('24'),
          no('5', 'Ana fija un puesto, pero los otros cuatro todavía se ordenan entre sí.'),
        ], bien: 'Y si dos deben ir juntos, se amarran.' }],
        despues: [{ vamos: 25, otra: 'Amarrar es como poner a dos amigos dentro de un mismo abrigo grande: el abrigo se mueve como una sola pieza, pero adentro pueden cambiar de lado.' }],
      },
      26: { pistas: ['El libro de arte ya tiene puesto: no cuenta.', 'Los demás se ordenan libres: busca qué factorial da 120.'] },
      27: q('De 18 personas se escogen jefe y ayudante. ¿Cuántas maneras hay?', [
        no('35', 'Sumar las opciones no combina las decisiones: cada jefe va con cada posible ayudante.'),
        si('306'),
        no('153', 'Dividiste entre 2, pero jefe y ayudante son cargos distintos. ¿Cambiarlos da lo mismo?'),
      ], 'Ese es uno de los cuatro errores.'),
      28: { pistas: ['Con capitán y suplente, cambiar los nombres da otro resultado.', 'Si cargan juntos, cada pareja salió dos veces.'] },
      29: q('De 8 estudiantes se escogen 2 con los mismos deberes. Camilo dice 56. ¿Tiene razón?', [
        no('Sí: son 8 por 7', 'Esa cuenta cuenta a Ana y Beto aparte de Beto y Ana. ¿Son distintos si tienen los mismos deberes?'),
        si('No: son 28'),
        no('No: son 15', 'Sumar 8 y 7 no cuenta parejas. Dos decisiones seguidas no se suman.'),
      ], 'Mira cómo caen las razones.'),
      30: { pistas: ['Un grupo de 3 se puede ordenar de varias maneras: ¿cuántas?', 'Divide 120 entre ese número.'] },
      32: q('En una mesa de 6 hay 15 saludos. Si se sortea uno para la foto, ¿cuántos casos hay?', [
        no('6, uno por persona', 'Un saludo es entre dos personas. ¿Cuántas parejas distintas hay?'),
        si('15'),
        no('30', 'Así cuentas cada saludo dos veces: Ana saluda a Beto y Beto saluda a Ana es el mismo saludo.'),
      ], 'Contar todos los casos abre la puerta a la probabilidad.'),
    },
    final: { elige: 'Para cerrar: de 10 estudiantes se arma un comité de 3 con presidente, tesorero y secretario. ¿Se divide al final?', opciones: [
      no('Sí, entre 6', 'Dividir junta los órdenes de un mismo grupo. Aquí cada cargo es distinto: cambiar a dos da otro comité.'),
      no('Sí, entre 3', 'Hay tres personas, pero los cargos hacen que cada orden cuente. Prueba cambiando al presidente con el tesorero.'),
      si('No: son 10 por 9 por 8'),
    ], bien: 'Llenar puestos, la prueba del cambio y dividir lo repetido: ya sabes contar con y sin orden.' },
    nota: 'En la lección se cuentan personas y cosas todas distintas. Cuando hay objetos repetidos, como letras iguales, la cuenta cambia un poco.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-3.js
// Clase con tutor de icf-ma-azar-3 (probabilidad: favorables entre posibles, escala de 0 a 1, lo contrario, dos dados y
// comparar urnas). Antes de cada explicación va una predicción con ruletas, bolsas y dados; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-3'] = {
    saludo: 'Hoy vas a aprender a medir qué tan fácil es que algo pase cuando no sabes qué va a salir. Yo pregunto, tú predices y la figura te dice si tenías razón.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una barra se corta en 4 partes iguales y pintas 3. ¿Qué parte del total pintaste?', [
        no('3 partes, y ya', '¿Tres de cuántas? Tres de cuatro no es lo mismo que tres de cien. Falta decir el total.'),
        si('Tres de cuatro, o sea $\\tfrac34$'),
        no('$\\tfrac43$', 'Arriba van las partes que pintaste y abajo todas. ¿Pintaste más de lo que había?'),
      ], 'Esa misma parte se puede escribir de tres formas. Mira.'),
      1: q('Una ruleta tiene 8 casillas iguales y 3 son de oro. De cada 8 giros, ¿cuántas veces esperas oro, más o menos?', [
        no('Una de cada 3', 'Las casillas que no son de oro también cuentan: la aguja puede caer en cualquiera de las 8.'),
        no('La mitad de las veces', 'Para ser la mitad, el oro tendría que ocupar 4 de las 8. ¿Cuántas ocupa?'),
        si('Unas 3 de cada 8'),
      ], 'Eso se puede decir antes de girar. Mira.'),
      3: q('Una bolsa tiene 10 bolas y 3 son rojas. Sacas una sin mirar. ¿Qué número mide qué tan fácil es roja?', [
        no('$\\tfrac37$, rojas entre las que no son rojas', 'Las bolas rojas también pueden salir. ¿Entre cuántas bolas en total estás escogiendo?'),
        si('$\\tfrac{3}{10}$'),
        no('3, porque hay tres rojas', 'Tres rojas en una bolsa de 10 no es lo mismo que tres en una bolsa de 1000. Algo falta.'),
      ], 'Contar es todo el secreto. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un dado tiene 6 caras. Si te piden «mayor que» un número, cuenta solo las caras que quedan por encima de él, sin incluirlo.' }] },
      5: {
        antes: [{ elige: 'Bolsa A: 2 doradas de 8 bolas. Bolsa B: 4 doradas de 16. ¿En cuál es más fácil sacar dorada?', opciones: [
          no('En B, porque tiene más doradas', 'B también tiene muchas más bolas. ¿Qué parte de cada bolsa es dorada?'),
          si('Igual en las dos'),
          no('En A, porque es más pequeña', 'Ser pequeña no ayuda por sí solo. Mira qué fracción de cada bolsa es dorada.'),
        ], bien: 'Mira cómo se compara la parte y no la cantidad.' }],
        despues: [{ vamos: 5, otra: 'Piensa en dos pizzas: 2 porciones de una pizza de 8 son tanta pizza como 4 de una de 16 partes más delgadas.' }],
      },
      6: { pistas: ['Piensa cuántas casillas hay en cada quinta parte de la ruleta.', 'Una quinta parte de 15 son 3 casillas. ¿Cuántas quintas partes te piden?'] },
      7: q('Una caja tiene 20 fichas y 7 son doradas. En una recta de 0 a 1, ¿dónde queda la probabilidad de dorada?', [
        no('Pasando la mitad', 'Para pasar la mitad, tendrían que ser doradas más de 10 de las 20. ¿Cuántas son?'),
        si('Entre 0.3 y 0.4'),
        no('En el 7', 'La recta solo llega hasta 1. Hay que convertir «7 de 20» en un decimal.'),
      ], 'Mira cómo se ubica.'),
      9: {
        antes: [{ elige: 'La urna A tiene 4 naranjas de 16 bolas. La B tiene 6 naranjas. ¿Cuántas bolas en total debe tener B para ser igual de probable?', opciones: [
          no('18 bolas', 'Ese número son solo las que no son naranjas. ¿Las naranjas no cuentan en el total?'),
          no('16 bolas, como A', 'Con 6 naranjas de 16 ya no sería un cuarto. B tiene más naranjas, así que necesita más bolas.'),
          si('24 bolas'),
        ], bien: 'Ahora mira el paso a paso.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta: si A usa 1 taza de naranja por cada 4, B con 6 tazas de naranja debe llegar a 4 veces eso en total.' }],
      },
      10: { pistas: ['Compara las naranjas de B con las de A: ¿cuántas veces más tiene?', 'Si B tiene el doble de naranjas, su total debe ser el doble del total de A.'] },
      11: q('Con un dado de seis caras, ¿qué probabilidad tiene que salga un 7?', [
        no('$\\tfrac17$', 'El 7 no está en ninguna cara. ¿Cuántas caras sirven?'),
        si('0, es imposible'),
        no('$\\tfrac16$, como cualquier número', 'Cada cara tiene $\\tfrac16$, sí, pero el 7 no es una cara. ¿Cuántos casos favorables hay?'),
      ], 'Hay un piso y un techo. Mira.'),
      12: { antes: [{ solo: 'cero', di: '**Seguro** quiere decir que sirven todas las tarjetas. Prueba cada frase con el 1, el 2, el 3… hasta el 6.' }] },
      13: q('Tarjetas del 1 al 12. ¿Cuántas son múltiplos de 4?', [
        no('4 tarjetas', 'Cuenta de 4 en 4 sin pasarte de 12. ¿Cuántos saltos das?'),
        si('3: el 4, el 8 y el 12'),
        no('2 tarjetas', 'No olvides la última tarjeta del mazo. ¿Es múltiplo de 4?'),
      ], 'Mira cómo se cuentan y qué pasa con «mayor que».'),
      15: q('Si la probabilidad de lluvia es 30 %, ¿cuál es la de que no llueva?', [
        no('30 % también', 'Si fueran iguales, entre las dos no completarían todo. ¿Cuánto falta para llegar a 100 %?'),
        si('70 %'),
        no('No se puede saber', 'O llueve o no llueve: no hay otra opción. Entre las dos suman todo.'),
      ], 'Y con dos dados la historia tiene su truco. Mira.'),
      16: { pistas: ['Primero cuenta en cuántas parejas sale la suma; lo contrario es lo que falta para 36.', 'Para no salir con $\\tfrac{31}{36}$, la suma debe salir en 5 parejas.'] },
      17: {
        antes: [{ elige: 'Lanzas dos dados. ¿En cuántas parejas suman 6?', opciones: [
          no('3: (1, 5), (2, 4) y (3, 3)', 'El primer dado y el segundo son distintos. Sacar 1 y 5 no es lo mismo que sacar 5 y 1.'),
          si('5 parejas'),
          no('6 parejas', 'La pareja (3, 3) volteada es ella misma. ¿Cuenta dos veces?'),
        ], bien: 'Mira la tabla.' }],
        despues: [{ vamos: 17, otra: 'Imagina un dado rojo y uno azul: rojo 2 y azul 4 es otra jugada que rojo 4 y azul 2, aunque sumen lo mismo.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Ve fila por fila: si el primer dado es 2, al segundo le falta 6; si es 3, le falta 5… Si lo que falta pasa de 6, esa fila no tiene casilla.' }] },
      19: q('Lo contrario de «todos los buses llegan a tiempo» es…', [
        no('«Ningún bus llega a tiempo»', 'Si uno solo se retrasa, ya no llegaron todos. ¿Hace falta que fallen todos?'),
        si('«Al menos un bus no llega a tiempo»'),
        no('«Todos llegan tarde»', 'Con que falle uno basta para romper el «todos». Piensa en la lista del salón: falta uno y ya no vino «todo el curso».'),
      ], 'Lo que pasa y lo que no completan el todo. Mira.'),
      21: q('Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas. ¿Probabilidad de naranja o dorada?', [
        no('$\\tfrac{6}{9}$', 'Abajo va el total de canicas, no solo las azules. ¿Cuántas hay en la caja?'),
        no('$\\tfrac{4}{15}$', 'Así solo cuentas las naranjas. Con «o» también te sirven las doradas.'),
        si('$\\tfrac{6}{15}$, que es $\\tfrac25$'),
      ], 'Tres renglones. Mira.'),
      22: { pistas: ['Las de coco y las de limón sirven las dos; arriba va su suma.', 'Si la probabilidad es $\\tfrac23$, por cada 3 galletas 2 sirven: las de avena son la tercera parte del total.'] },
      23: {
        antes: [{ elige: 'Lanzas dos monedas. ¿Qué probabilidad tiene salir una cara y un sello?', opciones: [
          no('$\\tfrac13$: hay tres resultados', 'Esos tres resultados no son igual de fáciles. ¿De cuántas maneras sale «una de cada una»?'),
          si('$\\tfrac12$'),
          no('$\\tfrac14$', 'Hay cuatro casos, sí, pero el mixto aparece en más de uno de ellos.'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 23, otra: 'Piensa en una moneda de 100 y una de 500: cara en la de 100 y sello en la de 500 es otra jugada que al revés.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Con 1 moneda hay 2 casos; cada moneda nueva duplica los casos. Y «exactamente una cara» sale tantas veces como monedas haya: la cara puede estar en cualquiera.' }] },
      25: q('Urna A: 3 doradas de 5. Urna B: 13 doradas de 20. ¿En cuál es más fácil sacar dorada?', [
        no('En A: es más fácil con pocas bolas', 'El tamaño solo no decide. Pon las dos sobre el mismo total y compara.'),
        si('En B, por poco'),
        no('En B, porque tiene 13 doradas', 'Esa urna sí gana, pero no por tener más doradas: también tiene más bolas. ¿Qué parte es dorada en cada una?'),
      ], 'Mira cómo se comparan.'),
      27: q('Una bolsa tiene 3 fichas doradas y 7 azules. ¿Probabilidad de dorada?', [
        no('$\\tfrac37$', 'El 7 son solo las azules. Las doradas también pueden salir: ¿cuántas fichas hay en total?'),
        si('$\\tfrac{3}{10}$'),
        no('$\\tfrac{10}{3}$', 'Una probabilidad nunca pasa de 1. ¿Cuál número va arriba y cuál abajo?'),
      ], 'Ese es uno de los cuatro errores que quitan puntos. Mira los demás.'),
      29: q('Ruleta de 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál es más probable?', [
        no('Todos los colores igual: son tres colores', 'Los colores ocupan distinto número de casillas. ¿Cae la aguja en colores o en casillas?'),
        si('Rojo'),
        no('Verde, porque «ya le toca»', 'La ruleta no recuerda los giros anteriores. Cada giro empieza igual.'),
      ], 'Mira cómo se descarta cada opción.'),
      30: { pistas: ['Suma todos los lápices antes de dividir.', 'Revisa cada frase: ¿divide entre todos los lápices o solo entre algunos?'] },
      32: q('De 21 galletas sacas una de limón y no la devuelves. ¿Cuántas quedan para el segundo saque?', [
        no('21, la bolsa es la misma', 'Esa galleta te la comiste: ya no está en la bolsa. ¿Cambia el total?'),
        si('20'),
        no('14', 'Ese era el número de las que servían. Aquí te preguntan por todas las que quedan.'),
      ], 'Eso cambia la segunda probabilidad. Mira.'),
    },
    final: { elige: 'Para cerrar: en una rifa hay 50 boletas y compras 5. Tu amigo, en otra rifa de 20 boletas, compra 3. ¿Quién tiene más probabilidad de ganar?', opciones: [
      no('Tú, porque compraste más boletas', 'Tu rifa también es más grande. ¿Qué parte de cada rifa tiene cada uno?'),
      si('Tu amigo'),
      no('Los dos igual', 'Pásalas a decimal: 5 entre 50 y 3 entre 20. ¿Dan lo mismo?'),
    ], bien: 'Favorables entre posibles, y se compara la parte: ya sabes medir el azar.' },
    nota: 'Todo supone casos igual de probables: dados y monedas justos y ruletas con casillas iguales. En la vida real eso casi nunca es perfecto.',
  };
})();
;
//#archivo js/tutor-icf-ma-azar-4.js
// Clase con tutor de icf-ma-azar-4 (probabilidad en tablas de doble entrada, «entre quiénes», sin devolver, árboles,
// independencia y «al menos uno»). Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-4'] = {
    saludo: 'Hoy vas a leer probabilidades en tablas y a sacar dos cosas seguidas sin enredarte. La pregunta clave será siempre: ¿entre quiénes se escoge?',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuánto es la mitad de $\\tfrac34$?', [
        no('$\\tfrac32$', 'La mitad tiene que ser más pequeña que lo que tenías. ¿$\\tfrac32$ es menos que $\\tfrac34$?'),
        si('$\\tfrac38$'),
        no('$\\tfrac14$', 'Partir en dos no es quitar una parte de cuatro. Imagina pintar solo la fila de arriba de lo pintado.'),
      ], 'Mira cómo se multiplica una parte de una parte.'),
      1: q('De 40 estudiantes, 15 son de la tarde y 10 de ellos usan bus. Si escoges entre los de la tarde, ¿probabilidad de bus?', [
        no('$\\tfrac{10}{40}$', 'Ya no escoges entre los 40: los de la mañana quedaron fuera. ¿Cuántos hay en tu grupo?'),
        si('$\\tfrac{10}{15}$'),
        no('$\\tfrac{15}{40}$', 'Esa es la probabilidad de ser de la tarde. Te preguntan otra cosa: usar bus.'),
      ], 'El total de abajo cambia según la pregunta. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para multiplicar: arriba con arriba y abajo con abajo. Para restar de 1, piensa el 1 como tantas partes como diga el número de abajo.' }] },
      3: q('En una tabla con totales, ¿dónde está el número de todos los estudiantes?', [
        no('En la primera casilla de arriba', 'Esa casilla cruza dos cosas a la vez: una fila y una columna. Busca la que junta todo.'),
        no('Hay que sumar todas las casillas a mano', 'Se puede, pero la tabla ya te lo regala. ¿Qué suman las filas y columnas de los bordes?'),
        si('En la esquina de abajo a la derecha'),
      ], 'Mira cómo se lee.'),
      5: {
        antes: [{ elige: 'Grupo de 20: 10 mujeres y 6 con gafas; 4 mujeres usan gafas. Entre las mujeres, ¿probabilidad de gafas?', opciones: [
          no('$\\tfrac{4}{20}$', 'Escoges solo entre mujeres. ¿Los hombres siguen en el total de abajo?'),
          no('$\\tfrac46$', 'Ese 6 son los de gafas. Aquí el grupo del que escoges son las mujeres.'),
          si('$\\tfrac{4}{10}$'),
        ], bien: 'El mismo 4 cambia de valor según el total. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como un concurso: no es lo mismo ganar entre 10 que entre 20. El grupo con el que compites va abajo.' }],
      },
      6: { pistas: ['Los 18 del día no cuentan: abajo van solo los de la noche.', 'Un cuarto de los 12 de la noche, ¿cuántos son?'] },
      7: q('Hay 28 niñas y 20 niños; 12 niñas usan gorra. Se escoge **entre todos**. ¿Probabilidad de niña sin gorra?', [
        no('$\\tfrac{16}{28}$', 'Así escoges solo entre niñas. La frase dice «entre todos»: ¿cuántas personas hay?'),
        si('$\\tfrac{16}{48}$, o sea $\\tfrac13$'),
        no('$\\tfrac{12}{48}$', 'Esas 12 son las niñas que sí usan gorra. ¿Cuántas quedan sin ella?'),
      ], 'Mira cómo se arma cada cuenta.'),
      8: { pistas: ['Abajo van las 40 personas. ¿Cuántos ciclistas hacen falta para $\\tfrac{3}{10}$?', 'Si en total deben ir 12 en bici y 5 son mujeres, ¿cuántos hombres faltan?'] },
      9: q('Bolsa con 3 naranjas de 5. Sacas una naranja y **no** la devuelves. ¿Probabilidad de naranja la segunda vez?', [
        no('$\\tfrac35$, igual que antes', 'La que sacaste ya no está en la bolsa. ¿Cambió algo adentro?'),
        no('$\\tfrac25$', 'Ya quitaste una naranja de arriba, bien. ¿Y el total de bolas sigue siendo 5?'),
        si('$\\tfrac24$'),
      ], 'Cambian los dos números. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Tras sacar una roja quedan 3 rojas. Busca cuántas bolas debe haber en total para que 3 sea un tercio; las blancas son el resto.' }] },
      11: {
        antes: [{ elige: 'Bolsa con 6 azules y 3 doradas. Sale azul y no se devuelve. ¿Probabilidad de dorada en la segunda?', opciones: [
          no('$\\tfrac39$', 'La azul que salió ya no está. ¿Cuántas bolas quedan?'),
          si('$\\tfrac38$'),
          no('$\\tfrac28$', 'Salió una azul, no una dorada. ¿Cuántas doradas siguen adentro?'),
        ], bien: 'Mira el árbol completo.' }],
        despues: [{ vamos: 11, otra: 'Piensa en una fila de concierto: cada persona que entra deja la fila con una menos, y lo que pasa después depende de quién ya entró.' }],
      },
      12: { pistas: ['Multiplica a lo largo de la rama: la primera dorada y luego la segunda, con una bola menos.', 'Prueba con 7 azules: ¿cuántas bolas hay y qué da la rama?'] },
      13: q('Bolsa con 3 doradas de 8. Sacas dos **devolviendo** la primera. ¿Probabilidad de dos doradas?', [
        no('$\\tfrac68$', 'Sumar haría que dos doradas fuera más fácil que una. ¿Es más fácil lograr dos cosas que una?'),
        si('$\\tfrac{9}{64}$'),
        no('$\\tfrac{3}{28}$', 'Esa cuenta sería sin devolver. Aquí la dorada regresa a la bolsa.'),
      ], 'Y mira qué cambia si no se devuelve.'),
      14: { pistas: ['Con devolución la caja está igual en el segundo turno; sin devolución falta una roja.', 'Sin devolver, la blanca de la segunda vez es 4 de 6: multiplícala por la primera.'] },
      15: q('Eliges dos monitores de un curso de 30, uno tras otro. ¿El primero cambia las opciones del segundo?', [
        no('No, cada elección es nueva', 'El primero ya fue escogido: ¿puede volver a salir de monitor?'),
        si('Sí: para el segundo queda uno menos'),
        no('Solo si son amigos', 'No es cuestión de amistad. Fíjate en cuántos quedan para escoger.'),
      ], 'Eso es depender. Mira otros casos.'),
      16: { pistas: ['Pregúntate en cada caso: lo que salió, ¿vuelve a estar disponible?'] },
      17: q('Uno acierta con $\\tfrac12$ y otro, por su lado, con $\\tfrac14$. ¿Probabilidad de que acierte alguno?', [
        no('$\\tfrac34$: se suman', 'Al sumar, las veces que aciertan los dos se cuentan doble. ¿Cuándo no acierta ninguno?'),
        si('$\\tfrac58$'),
        no('$\\tfrac18$: se multiplican', 'Multiplicar los aciertos da que acierten los dos. Te preguntan por «alguno», que es más fácil.'),
      ], 'El truco es mirar lo contrario. Mira.'),
      18: { pistas: ['Primero piensa: ¿con qué probabilidad deben fallar los dos?', 'Fallan los dos con $\\tfrac16$. ¿Por cuánto hay que multiplicar $\\tfrac12$ para llegar ahí?'] },
      19: {
        antes: [{ elige: 'Ana encesta con $\\tfrac14$ y Beto con $\\tfrac25$. ¿Qué conviene calcular primero para saber si alguno encesta?', opciones: [
          no('Sumar $\\tfrac14$ y $\\tfrac25$', 'Esa suma cuenta doble las veces que encestan ambos. ¿Qué es lo único que no es «alguno encesta»?'),
          si('Que fallen los dos'),
          no('Que encesten los dos', 'Eso es solo un caso de «alguno». Faltarían los casos en que encesta uno solo.'),
        ], bien: 'Mira la rejilla.' }],
        despues: [{ vamos: 19, otra: 'Es como preguntar si alguien del salón trajo paraguas: más fácil contar cuándo nadie trajo y restar eso del todo.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Cosas que no se afectan entre sí se multiplican. Busca qué fracción, por $\\tfrac25$, da $\\tfrac{6}{25}$.' }] },
      21: q('Club de 30: juegan ajedrez 6 mujeres y 4 hombres. Escoges **entre quienes no juegan**. ¿Cuál es el total de abajo?', [
        no('30, todo el club', 'La frase deja por fuera a los que juegan. ¿Cuántos quedan?'),
        no('10', 'Ese número son los que sí juegan. Te piden el grupo contrario.'),
        si('20'),
      ], 'Mira los tres renglones.'),
      22: { pistas: ['Escoges solo entre varones: las niñas no entran ni arriba ni abajo.'] },
      23: q('Tabla de 40: con gafas hay 15 y de ellos 9 son niñas. ¿Cuántos niños usan gafas?', [
        no('9', 'Ese número ya son las niñas. ¿Qué falta para completar a los 15?'),
        si('6'),
        no('24', 'Sumar te aleja: los niños con gafas son parte de los 15, no más que ellos.'),
      ], 'Así se llenan los huecos. Mira.'),
      24: { pistas: ['Las 18 son de ropa y tarjeta; abajo va el total de la fila de ropa.', '¿18 son tres cuartos de qué número?'] },
      25: q('Lanzas una moneda y un dado. ¿Probabilidad de cara y un 6?', [
        no('$\\tfrac46$', 'Esa suma da más que solo la cara. ¿Puede ser más fácil lograr dos cosas que una de ellas?'),
        si('$\\tfrac{1}{12}$'),
        no('$\\tfrac18$', 'El dado tiene 6 caras, no 4. Multiplica los totales con cuidado.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      26: { pistas: ['La primera es azul sobre el total; la segunda, dorada sobre una bola menos.', 'Prueba con 4 azules: ¿cuánto vale cada rama?'] },
      27: q('De 80 personas, 30 viven en el campo y 12 de ellas tienen moto. Escoges a alguien **del campo**. ¿Probabilidad de moto?', [
        no('$\\tfrac{12}{80}$', 'La frase «del campo» saca a los de la ciudad. ¿Siguen siendo 80?'),
        si('$\\tfrac{12}{30}$'),
        no('$\\tfrac{30}{80}$', 'Esa es la probabilidad de vivir en el campo. Te preguntan por la moto.'),
      ], 'Mira cómo se descartan las demás.'),
      28: { pistas: ['Multiplica la primera de mora por la segunda, con un jugo menos y una mora menos.'] },
      30: q('Alguien dice: «usar bus en la tarde es $\\tfrac{10}{40}$». ¿Qué opinas?', [
        no('Está bien: son 40 estudiantes', 'Se escogía entre los de la tarde. ¿Los de la mañana deberían estar abajo?'),
        si('Está mal: dividió entre todos y no entre los de la tarde'),
        no('Está mal: debía ser $\\tfrac{40}{10}$', 'Una probabilidad nunca pasa de 1. El problema está en el total que usó.'),
      ], 'Saber por qué está mal es lo que sigue.'),
    },
    final: { elige: 'Para cerrar: en un colegio, 50 de 200 estudiantes juegan fútbol; de ellos, 20 son de once. Escoges a uno de los futbolistas. ¿Probabilidad de que sea de once?', opciones: [
      no('$\\tfrac{20}{200}$', 'Escoges entre los futbolistas, no entre todos. ¿Quiénes van abajo?'),
      si('$\\tfrac{20}{50}$, o sea $\\tfrac25$'),
      no('$\\tfrac{50}{200}$', 'Esa es la parte del colegio que juega fútbol. Te preguntan otra cosa.'),
    ], bien: 'Entre quiénes, qué queda y qué se multiplica: ya lees cualquier tabla.' },
    nota: 'Se supone que cada persona o bola tiene la misma oportunidad de salir y que «por su lado» quiere decir que una cosa no afecta a la otra.',
  };
})();
;
//#archivo js/tutor-icf-ma-base-1.js
// Clase con tutor de icf-ma-base-1 (enteros: recta, sumar y restar con signo, dos signos juntos, multiplicar).
// Antes de cada explicación va una predicción con termómetros, deudas y ascensores; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-1'] = {
    saludo: 'Hoy vas a entender los números con signo: deber, tener, bajo cero y sobre cero. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('No tienes plata y además le debes 2 mil a un amigo. ¿Cómo describirías lo que tienes?', [
        no('Cero: no tengo nada', 'Con cero estarías a mano con todos. Pero todavía debes: ¿estás en la nada o por debajo?'),
        si('Menos que nada'),
        no('2 mil, porque es la cantidad', 'Tener 2 mil y deber 2 mil son situaciones opuestas. ¿Qué las diferencia?'),
      ], 'Para eso la fila sigue a la izquierda.'),
      2: { antes: [{ solo: 'cero', di: 'La calle es el piso 0. Arriba van los pisos 1, 2, 3; abajo, los sótanos, que llevan signo menos.' }] },
      3: q('¿Qué temperatura es más fría: −6 °C o −2 °C?', [
        no('−2 °C, porque 2 es menor que 6', 'Bajo cero, entre más grande el número, más lejos del cero. ¿Deber 6 es mejor o peor que deber 2?'),
        si('−6 °C'),
        no('Son igual de frías: las dos son negativas', 'Las dos están bajo cero, pero no a la misma distancia. ¿Cuál está más abajo en el termómetro?'),
      ], 'Mira dónde quedan en la recta.'),
      6: {
        antes: [{ elige: '¿Qué número es −(−7)?', opciones: [
          no('−7', 'El menos de afuera no se ignora: pide el opuesto. ¿El opuesto queda del mismo lado del cero?'),
          si('7'),
          no('−14', 'No se están juntando dos sietes. El menos de afuera es una instrucción: «al otro lado».'),
        ], bien: 'Mira el espejo en el cero.' }],
        despues: [{ vamos: 6, otra: 'Piensa en «no es cierto que no vino»: dos negaciones dicen que sí vino. El menos de afuera voltea al de adentro.' }],
      },
      8: q('Un termómetro marca 2 grados y la temperatura baja 7. ¿Qué marca ahora?', [
        no('5 grados', 'Ese es el tamaño del cambio sin el lado. Al bajar 7 desde 2, ¿pasas por el cero?'),
        no('−9 grados', 'Eso sería bajar 7 desde −2. Pero partes de 2 sobre cero.'),
        si('−5 grados'),
      ], 'Sumar es moverse. Mira.'),
      10: { pistas: ['Primero cuenta los pasos que hay entre 1 y −5.', 'Caminaste hacia la izquierda: el número que sumaste lleva ese signo.'] },
      11: q('El termómetro marca 1 grado, baja 6 y luego sube 3. ¿Desde dónde se cuenta la subida?', [
        no('Desde 1, el punto de partida', 'Cuando sube, el termómetro ya no está en 1. ¿Dónde lo dejó la bajada?'),
        si('Desde donde quedó tras bajar'),
        no('Desde 0, siempre', 'El cero no es siempre el punto de partida. ¿Qué marcaba el termómetro justo antes de subir?'),
      ], 'Un cambio a la vez.'),
      12: { antes: [{ solo: 'cero', di: 'Haz un cambio a la vez y anota dónde queda. El segundo cambio sale de ahí, no del principio.' }] },
      13: {
        antes: [{ elige: 'Tienes 4 mil y te perdonan una deuda de 3 mil, es decir 4 − (−3). ¿Cómo quedas?', opciones: [
          no('Con 1 mil', 'Eso sería pagar 3 mil. Si te perdonan una deuda, ¿quedas mejor o peor?'),
          si('Con 7 mil'),
          no('Con −7 mil', 'Quitarte una deuda no te hunde. ¿Hacia qué lado se mueve tu saldo?'),
        ], bien: 'Restar es caminar al revés. Mira.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un globo con sacos de arena: los sacos son negativos. Quitarle un saco no lo hunde: lo hace subir.' }],
      },
      15: { pistas: ['Sumar −4 te movería a la izquierda. Restarlo es lo contrario.'] },
      16: q('¿Cómo queda − (−3) con un solo signo?', [
        no('− 3', 'Te quitan una deuda: ¿eso te baja o te sube?'),
        si('+ 3'),
        no('Queda igual, con dos signos', 'Dos signos seguidos siempre se pueden resumir en uno. Mira si son iguales o distintos.'),
      ], 'Hay cuatro casos.'),
      18: {
        antes: [{ elige: 'Quieres ir de un saldo de 6 a uno de −2. ¿Cuánto tienes que moverte en total?', opciones: [
          no('Bajar 4', 'De 6 a 2 son 4, pero la meta está bajo el cero. ¿Cuántos pasos faltan después del cero?'),
          no('Subir 8', 'La meta es un número menor. ¿Hacia dónde queda en la recta?'),
          si('Bajar 8'),
        ], bien: 'Con eso se eligen tarjetas.' }],
        despues: [{ vamos: 18, otra: 'Es como un ascensor: del piso 6 al sótano 2 bajas 6 hasta la calle y 2 más. Las tarjetas son los botones que te llevan.' }],
      },
      19: { pistas: ['Primero escribe cada tarjeta como un solo movimiento: cuánto sube o baja.'] },
      20: q('Cuatro grupos de 5 monedas. ¿Cómo se escribe corto 5 + 5 + 5 + 5?', [
        no('5 + 4', 'Sumar 4 una vez no repite el 5. ¿Cuántas veces aparece el 5?'),
        si('5 · 4'),
        no('5 · 5 · 5 · 5', 'Eso multiplica cinco por sí mismo. Aquí el 5 se suma, no se multiplica.'),
      ], 'Eso es multiplicar.'),
      21: { antes: [{ solo: 'cero', di: 'Cada semana es un salto de −3. Cuenta cuántos saltos necesitas para llegar a −12.' }] },
      22: q('Si le debes 2 mil a cada uno de 3 amigos, ¿cuánto debes en total?', [
        no('5 mil', 'Sumar 2 y 3 mezcla la deuda con la cantidad de amigos. ¿Cuántas veces se repite la deuda?'),
        no('6 mil a favor', 'Una deuda repetida sigue siendo deuda. ¿Tienes plata o la debes?'),
        si('6 mil de deuda: −6'),
      ], 'Y si las veces son negativas, pasa algo curioso.'),
      24: q('Multiplicas cuatro números y dos de ellos son negativos. ¿Qué signo tiene el producto?', [
        no('Negativo: hay negativos', 'Cada menos le da media vuelta al resultado. Dos medias vueltas, ¿adónde te dejan?'),
        si('Positivo'),
        no('Depende de cuáles sean los negativos', 'Prueba con distintos: lo único que importa es cuántos signos menos hay.'),
      ], 'Se cuentan los menos.'),
      26: q('Con las veces negativas quieres caer en −15. ¿Qué signo debe tener cada salto?', [
        no('Negativo, para llegar a un negativo', 'Las veces negativas ya voltean la cadena. Si el salto también es negativo, ¿cuántas vueltas da?'),
        si('Positivo'),
        no('Da igual el signo', 'Con salto −5 y veces −3, la cadena da dos vueltas. ¿Dónde caería?'),
      ], 'Mira la cadena volteada.'),
      28: q('Con 2, 3 y 6 quieres producto positivo y suma negativa. ¿Cuántos signos menos pones?', [
        no('Uno', 'Con un solo menos, el producto queda negativo. ¿Eso es lo que pides?'),
        si('Dos'),
        no('Tres', 'Con tres menos el producto da negativo. Cuenta las vueltas.'),
      ], 'Y además importa dónde van.'),
      29: { pistas: ['Para que la suma quede negativa, las deudas deben pesar más que lo positivo.'] },
      30: {
        antes: [{ elige: 'De madrugada hacía −5 grados y al mediodía 2. ¿Cuánto subió la temperatura?', opciones: [
          no('3 grados', 'Restar 5 menos 2 olvida el tramo bajo el cero. ¿Cuántos pasos hay hasta el cero y cuántos después?'),
          si('7 grados'),
          no('−3 grados', 'Si la temperatura subió, el cambio no puede ser negativo.'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 30, otra: 'Es como subir de un sótano: del piso −5 al piso 2 subes 5 hasta la calle y otros 2 encima. Los dos tramos cuentan.' }],
      },
      32: q('Tienes 20 mil y pagas un recibo de 32 mil. ¿Cómo queda tu cuenta?', [
        no('En 12 mil a favor', 'Pagaste más de lo que tenías. ¿Te queda plata o quedas debiendo?'),
        si('En −12 mil: en rojo'),
        no('En cero: el banco no deja pagar más', 'En la figura el banco sí lo permite. ¿Qué le pasa al saldo si sale más de lo que hay?'),
      ], 'Un movimiento a la vez.'),
      33: { antes: [{ solo: 'cero', di: 'Pagar es restar y recibir es sumar. Pon la primera barra tras el pago y la segunda tras lo que llega.' }] },
      34: q('Estás en −9 y subes 4. ¿Dónde quedas?', [
        no('En −13', 'Subir acerca al cero desde abajo. ¿−13 está más arriba o más abajo que −9?'),
        si('En −5'),
        no('En 5', 'Cuatro pasos desde −9 no alcanzan a cruzar el cero. Cuenta hasta dónde llegas.'),
      ], 'Ese es el primer error. Hay más.'),
      36: q('Un minero está a 50 m bajo tierra. Sube 20 y luego baja dos veces 15. ¿Dónde queda?', [
        no('A −80 m', 'Olvidaste la subida. ¿Qué hizo el minero antes de bajar?'),
        no('A −45 m', 'Bajó dos veces, no una. ¿Cuánto bajó en total?'),
        si('A −60 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Escribe cada movimiento con su signo y haz uno a la vez.'] },
    },
    final: { elige: 'Para cerrar: un congelador está a −4 °C. Lo desconectan y sube 10 grados; luego lo prenden y baja 8. ¿Qué marca?', opciones: [
      no('−22 °C', 'La subida no se resta. ¿Qué hace la temperatura al desconectarlo?'),
      si('−2 °C'),
      no('2 °C', 'Después de subir quedó en 6. ¿Al bajar 8 cruzas el cero?'),
    ], bien: 'Recta, signos y un cambio a la vez: ya lees cualquier cuenta con signo.' },
  };
})();
;
//#archivo js/tutor-icf-ma-base-2.js
// Clase con tutor de icf-ma-base-2 (fracciones: repartir, equivalentes, pedazo común, sumar y restar, parte de una parte).
// Antes de cada explicación va una predicción con arepas, cintas, tanques y sueldos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-2'] = {
    saludo: 'Hoy vas a entender las fracciones partiendo cosas de verdad: arepas, cintas, terrenos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Repartes 12 arepas entre 3 personas, todas con lo mismo. ¿Cuántas le tocan a cada una?', [
        no('9', 'Restar 3 es darle 3 a una sola persona. ¿Y las otras dos?'),
        si('4'),
        no('36', 'Multiplicar haría aparecer más arepas de las que hay. Al repartir, ¿cada una recibe más o menos que el total?'),
      ], 'Mira el reparto.'),
      2: q('Partes una barra en 5 pedazos y tomas 3. Para que eso sea la fracción tres quintos, ¿qué deben cumplir los pedazos?', [
        no('Nada: basta con que sean 5', 'Si un pedazo es enorme y otros diminutos, ¿«tres de cinco» diría cuánto tomaste?'),
        si('Ser del mismo tamaño'),
        no('Ser pequeños', 'El tamaño depende de la barra. Lo que importa es compararlos entre sí.'),
      ], 'Mira los nombres de cada número.'),
      4: q('Una cinta de 20 cm se parte en 5 partes iguales. ¿Cuántos cortes haces?', [
        no('5', 'Prueba con algo más simple: para partir una cinta en 2, ¿cuántos cortes haces?'),
        si('4'),
        no('6', 'Cada corte separa dos partes vecinas. ¿Puede haber más cortes que partes?'),
      ], 'Mira dónde van.'),
      5: { antes: [{ solo: 'cero', di: 'Primero reparte los 18 cm entre las 3 partes. El primer corte va a esa distancia de la punta.' }] },
      6: {
        antes: [{ elige: 'Tienes dos tercios de una barra. Partes cada tercio en dos pedazos. ¿Qué fracción tienes ahora?', opciones: [
          no('Dos sextos', 'Partiste los pedazos, pero también los que tenías se partieron. ¿Cuántos pedazos tomados hay ahora?'),
          si('Cuatro sextos'),
          no('Cuatro tercios', 'Los pedazos ahora son más pequeños: ya no son tercios. ¿En cuántos quedó la barra?'),
        ], bien: 'Lo pintado no cambia. Mira.' }],
        despues: [{ vamos: 6, otra: 'Es como una pizza: media pizza es lo mismo que dos cuartos o cuatro octavos. Cortar más fino no te da más pizza.' }],
      },
      8: q('Quieres simplificar 6/14. ¿Qué haces?', [
        no('Restar 2 arriba y abajo: 4/12', 'Restar cambia el tamaño de lo pintado. Prueba con 2/3 menos 1: ¿1/2 es lo mismo?'),
        si('Dividir arriba y abajo entre 2'),
        no('Dividir solo el de abajo', 'Si solo cambia el de abajo, los pedazos cambian de tamaño pero no los que tomas.'),
      ], 'Mira los dos sentidos.'),
      9: { pistas: ['Cada quinto se parte en dos décimos. ¿Cuántos décimos son tres quintos?'] },
      10: q('¿Qué es más: 3/4 o 2/3?', [
        no('2/3, porque es más cercano a 1', 'Para saber qué tan cerca están de 1, mira cuánto le falta a cada uno: ¿un cuarto o un tercio?'),
        si('3/4'),
        no('Valen igual: a los dos les falta un pedazo', 'Les falta un pedazo, pero no del mismo tamaño. ¿Un tercio y un cuarto miden igual?'),
      ], 'Con pedazos iguales se compara contando.'),
      11: { antes: [{ solo: 'cero', di: 'Medios y tercios no caben juntos. Busca un corte donde los dos queden exactos: cuenta de a 2 y de a 3.' }] },
      12: q('Para comparar 2/5 y 1/3 buscas pedazos comunes. ¿En cuántas partes conviene cortar?', [
        no('En 8, que es 5 + 3', 'Prueba si los quintos caben exactos en 8 partes. ¿Sale un número entero de pedazos?'),
        si('En 15'),
        no('En 2, el que divide a los dos', 'Partir en 2 no sirve para quintos ni para tercios. Buscas un número que esté en las dos tablas.'),
      ], 'Mira las dos listas.'),
      13: { pistas: ['Cuenta de 4 en 4 y de 6 en 6: el primer número que aparece en las dos listas es donde terminan juntas.'] },
      14: {
        antes: [{ elige: 'En sextos, 1/2 son 3/6 y 2/3 son 4/6. ¿Qué haces para encontrar una fracción en medio?', opciones: [
          no('Decir que no hay ninguna', 'Entre dos números siempre se puede meter otro si cortas más fino. ¿Qué pasa si partes cada sexto?'),
          si('Cortar cada sexto en dos y volver a mirar'),
          no('Sumar arriba y abajo: 7/12', 'Esa cuenta da un número, pero no sabes por qué cae en medio. Busca un camino que se vea en la barra.'),
        ], bien: 'Mira en la recta.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una regla: entre 3 cm y 4 cm parece que no hay nada, pero si miras los milímetros aparecen 3.5 cm y muchos más.' }],
      },
      16: q('Un tanque estaba en 5/6 y quedó en 1/4. ¿Cuánto se usó?', [
        no('4/2', 'Restar arriba y abajo por separado no respeta el tamaño de los pedazos. ¿Sextos y cuartos miden igual?'),
        si('7/12'),
        no('1/6', 'Eso pasaría si quedara en 4/6. ¿Un cuarto es lo mismo que cuatro sextos?'),
      ], 'Primero pedazos iguales.'),
      17: { pistas: ['Pasa las dos fracciones a sextos antes de restar.'] },
      18: q('Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', [
        no('15', 'Eso es la mitad. Dos de cinco partes, ¿es lo mismo que la mitad?'),
        si('12'),
        no('6', 'Ese es un solo quinto. ¿Cuántos quintos pides?'),
      ], 'Mira el reparto en grupos.'),
      19: { antes: [{ solo: 'cero', di: 'Un cuarto es repartir en 4 partes iguales. Después tomas cuantas partes diga el número de arriba.' }] },
      20: {
        antes: [{ elige: 'Las flores ocupan 3/5 de un terreno y un tercio de las flores son rosas. ¿Qué parte del terreno son rosas?', opciones: [
          no('Un tercio del terreno', 'El tercio no se saca del terreno sino de las flores. ¿Las flores ocupan todo el terreno?'),
          si('Un quinto del terreno'),
          no('Tres octavos', 'Sumar arriba y abajo no saca una parte de otra. ¿Cuántas casillas de flores son rosas?'),
        ], bien: 'Mira las casillas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un salón: 3 de cada 5 estudiantes son mujeres y un tercio de ellas juega fútbol. Las futbolistas son una parte de una parte.' }],
      },
      22: q('Tienes 40 mil, gastas un cuarto y luego un tercio de lo que queda. ¿De cuánto se saca ese tercio?', [
        no('De los 40 mil', 'Después del almuerzo ya no tienes 40 mil. ¿Qué dice «de lo que queda»?'),
        si('De los 30 mil que quedaron'),
        no('De los 10 mil del almuerzo', 'Esos 10 mil ya se gastaron. ¿De qué plata estás sacando el segundo gasto?'),
      ], 'Mira la barra que cambia.'),
      24: q('De un sueldo de 900 mil, un tercio va a transporte y un quinto del sueldo a mercado. ¿De cuánto se saca el quinto?', [
        no('De los 600 mil que quedaron', 'Lee bien: dice «del sueldo», no «de lo que queda». ¿Cuál es el sueldo?'),
        si('De los 900 mil'),
        no('De los 300 mil del transporte', 'Ese es otro gasto. El quinto se refiere a una cantidad que se nombra en la frase.'),
      ], 'Leer bien cambia la cuenta.'),
      25: { pistas: ['Las dos fracciones se sacan de los 800 mil.'] },
      26: q('¿Cuánto es 1/5 + 2/5?', [
        no('3/10', 'Sumar los de abajo cambiaría el tamaño del pedazo. ¿Juntar pedazos los vuelve más pequeños?'),
        si('3/5'),
        no('2/25', 'Multiplicar no es juntar. Cuenta los pedazos: uno y dos.'),
      ], 'Ese es el primer error. Hay más.'),
      28: q('Pedro tiene 36 000. Gasta un cuarto en un libro y un tercio de lo que le queda en comida. ¿Cuánto le queda?', [
        no('12 000', 'El tercio no sale de los 36 000. ¿Cuánto le quedaba después del libro?'),
        no('27 000', 'Esa es la plata después del libro. Falta la comida.'),
        si('18 000'),
      ], 'Así lo pregunta el examen.'),
      29: { pistas: ['El tercio se saca de lo que quedó sin maíz.'] },
    },
    final: { elige: 'Para cerrar: una botella de 2 litros está llena hasta 3/4. Te tomas la mitad de lo que hay. ¿Cuánto tomaste?', opciones: [
      no('1 litro', 'Esa es la mitad de la botella entera. Pero no estaba llena: ¿de qué cantidad sacas la mitad?'),
      si('0.75 litros: tres octavos de la botella'),
      no('1.5 litros', 'Eso es lo que había. Falta tomar solo la mitad.'),
    ], bien: 'Pedazos iguales, equivalentes y leer de qué se saca: ya manejas fracciones.' },
    nota: 'En el cierre se usan los litros con punto (0.75) aunque las fracciones con punto son el tema de la próxima lección.',
  };
})();
;
//#archivo js/tutor-icf-ma-base-3.js
// Clase con tutor de icf-ma-base-3 (decimales, correr el punto, porcentajes por piezas, factores y volver atrás).
// Antes de cada explicación va una predicción con chocolate, cuadrículas y precios; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-3'] = {
    saludo: 'Hoy vas a entender el punto decimal y los porcentajes, los de las etiquetas y los recibos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Partes una barra de chocolate en 10 trozos iguales y tomas 7. ¿Cómo se escribe con punto?', [
        no('7.10', 'Ese número tiene 7 enteros: siete barras completas. ¿Tomaste barras enteras o trozos?'),
        si('0.7'),
        no('0.07', 'Eso serían 7 trozos de cien. ¿En cuántos trozos partiste la barra?'),
      ], 'Mira el punto.'),
      2: q('¿Qué es más: 0.5 o 0.25?', [
        no('0.25, porque tiene más cifras', 'Más cifras no es más cantidad. Pinta cada uno en una cuadrícula de 100: ¿cuántas casillas son?'),
        si('0.5'),
        no('Valen igual', 'Uno es la mitad y el otro un cuarto. ¿Media arepa es lo mismo que un cuarto?'),
      ], 'Mira la cuadrícula.'),
      4: q('¿Dónde queda 0.02 en una recta de 0 a 1?', [
        no('En el mismo lugar que 0.2', 'El cero después del punto empuja el 2 a las centésimas. ¿Dos centésimas o veinte?'),
        si('Casi pegado al 0'),
        no('Cerca del 1', 'Para estar cerca de 1 necesitaría muchas centésimas. ¿Cuántas tiene?'),
      ], 'Mira las rayitas.'),
      5: { antes: [{ solo: 'cero', di: 'Pasa 0.65 a centésimas y mira cuántas veces cabe 5 en ese número: esas son las rayitas desde el 0.' }] },
      6: {
        antes: [{ elige: '¿Cuánto es 2.45 · 100?', opciones: [
          no('2.4500', 'Agregar ceros al final de un decimal no lo cambia. ¿Cien veces algo es lo mismo que ese algo?'),
          si('245'),
          no('0.0245', 'Ese número es más pequeño, y multiplicar por 100 agranda. ¿Hacia dónde va el punto?'),
        ], bien: 'Mira cómo corre el punto.' }],
        despues: [{ vamos: 6, otra: 'Piensa en el cambio de unidades: 2.45 metros son 245 centímetros. Las cifras son las mismas; solo cambia dónde va el punto.' }],
      },
      8: q('¿Cuánto es 7 · 0.01?', [
        no('700', 'Por 0.01 el número se achica: es una centésima de 7. ¿Puede dar algo más grande?'),
        no('0.7', 'Eso es correr un solo lugar. ¿Cuántos ceros tiene 0.01 antes del 1?'),
        si('0.07'),
      ], 'Dos preguntas: lado y lugares.'),
      9: { pistas: ['Si el número crece, el punto va a la derecha; si se achica, a la izquierda.'] },
      10: q('¿Cómo se escribe el 8 % como decimal?', [
        no('0.8', 'Eso son 80 de cada 100. ¿Cuántas casillas de la cuadrícula son el 8 %?'),
        si('0.08'),
        no('8.0', 'Eso son ocho enteros, ochocientos por ciento. ¿El 8 % es más o menos que el total?'),
      ], 'Mira la cuadrícula.'),
      12: {
        antes: [{ elige: 'En un salón de 80 sillas, ¿cuántas son el 5 %?', opciones: [
          no('5', 'El 5 % no son 5 sillas: es 5 de cada 100. ¿Cuántas sillas hay?'),
          si('4'),
          no('16', 'Eso es dividir 80 entre 5, que sería el 20 %. ¿Cuánto es el 10 % primero?'),
        ], bien: 'Tres piezas sirven para casi todo.' }],
        despues: [{ vamos: 12, otra: 'Es como pagar con monedas: el 10 % es tu moneda grande, el 5 % media moneda y el 1 % la moneda chiquita. Juntas armas cualquier precio.' }],
      },
      13: { antes: [{ solo: 'cero', di: 'El 25 % se arma con dos veces el 10 % y una vez el 5 %. Saca primero el 10 % de 40.' }] },
      14: q('Para el 36 % de 400 juntas 25 %, 10 % y 1 %. ¿Cuánto es el 25 %?', [
        no('25', 'El 25 % no son 25 unidades: es una cuarta parte. ¿Cuánto es la cuarta parte de 400?'),
        si('100'),
        no('40', 'Ese es el 10 %. El 25 % es una porción más grande.'),
      ], 'Mira cómo se arma.'),
      15: { pistas: ['Saca el 10 % de 600 y de ahí la mitad y la décima.'] },
      16: q('Un arriendo de 600 mil sube 15 %. ¿Por cuánto se multiplica para el precio nuevo en un solo paso?', [
        no('Por 0.15', 'Eso da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('Por 1.15'),
        no('Por 15', 'Eso haría el precio quince veces más caro. Un aumento del 15 % es pequeño.'),
      ], 'Ese número tiene nombre: el factor.'),
      17: { antes: [{ solo: 'cero', di: 'Multiplicar por 0.65 es quedarse con 65 de cada 100. Lo que falta para 100 es lo que bajó.' }] },
      18: {
        antes: [{ elige: 'Un precio de 100 sube 30 % y luego baja 20 %. ¿Cuánto queda?', opciones: [
          no('110', 'Restar los porcentajes supone que los dos se sacan de 100. ¿De qué precio se saca la bajada?'),
          si('104'),
          no('100', 'Para volver a 100, la bajada tendría que ser igual a lo que subió. ¿El 20 % de 130 es 30?'),
        ], bien: 'Mira los factores.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una escalera eléctrica: subes 30 escalones y luego bajas el 20 % de donde estás, no de donde empezaste.' }],
      },
      19: { pistas: ['El segundo cambio se saca de lo que quedó tras subir, no de 100.'] },
      20: {
        antes: [{ elige: 'Con 20 % de descuento, un abrigo quedó en 160 mil. ¿Cuánto costaba antes?', opciones: [
          no('192 mil', 'Sumarle el 20 % a 160 lo calcula sobre el precio rebajado. ¿El descuento se sacó de 160?'),
          si('200 mil'),
          no('180 mil', 'Sumar 20 mil es tratar el porcentaje como pesos. ¿De qué precio era el 20 %?'),
        ], bien: 'Para volver se divide.' }],
        despues: [{ vamos: 20, otra: 'Es como deshacer una receta: si duplicaste una receta, para volver no restas, divides entre 2. El factor se deshace dividiendo.' }],
      },
      21: { pistas: ['5 000 es el 125 % del precio de antes. ¿Qué operación deshace multiplicar por 1.25?'] },
      22: q('Una bicicleta de 900 000 sube 8 %. ¿De cuánto es el aumento?', [
        no('8 pesos', 'Un porcentaje no son pesos sueltos: es una parte del precio.'),
        no('720 000', 'Eso sería el 80 %. ¿Cómo se escribe el 8 % como decimal?'),
        si('72 000'),
      ], 'Hay dos caminos.'),
      24: q('Un precio de 100 sube 10 % y después baja 10 %. ¿Cómo queda?', [
        no('Igual, 100', 'La bajada se saca de 110, no de 100. ¿Cuánto es el 10 % de 110?'),
        si('En 99'),
        no('En 101', 'Si la bajada se saca de un número mayor, quita más de lo que subió. ¿El resultado sube o baja?'),
      ], 'Es uno de los errores. Hay más.'),
      26: q('Un televisor de 1 200 000 baja 25 %. ¿Por cuánto multiplicas?', [
        no('Por 0.25', 'Eso da lo que te descuentan, no lo que pagas.'),
        no('Por 1.25', 'Eso sube el precio. ¿El televisor subió o bajó?'),
        si('Por 0.75'),
      ], 'Así lo pregunta el examen.'),
      27: { pistas: ['Subir 6 % es quedarse con el precio más una parte pequeña.'] },
    },
    final: { elige: 'Para cerrar: un celular cuesta 800 000 y tiene 15 % de descuento. ¿Cuánto pagas?', opciones: [
      no('920 000', 'Eso le sumó el 15 %. ¿Un descuento hace pagar más?'),
      si('680 000'),
      no('785 000', 'Restar 15 mil es tratar el porcentaje como pesos. ¿Cuánto es el 10 % de 800 000?'),
    ], bien: 'Punto que corre, piezas de 10 %, 5 % y 1 %, y factores: ya lees cualquier etiqueta.' },
  };
})();
;
//#archivo js/tutor-icf-ma-base-4.js
// Clase con tutor de icf-ma-base-4 (signos, letras, orden por capas, expresiones, máquinas al revés y ecuaciones).
// Antes de cada explicación va una predicción con parqueaderos, láminas y balanzas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-4'] = {
    saludo: 'Hoy vas a ver que una letra es solo un número escondido y que una ecuación es una balanza. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('¿Qué significa el numerito de arriba en $5^2$?', [
        no('5 por 2', 'Si fuera 5 · 2 se escribiría con el punto. El numerito dice cuántas veces aparece el 5.'),
        si('5 por 5'),
        no('5 más 2', 'Sumar se escribe con +. El numerito de arriba pide repetir algo: ¿qué se repite?'),
      ], 'Mira cada signo.'),
      2: q('Un parqueadero cobra $C = 3 + 2h$ mil. Si te quedas 4 horas, ¿cuánto pagas?', [
        no('20 mil', 'Sumar 3 + 2 primero y luego multiplicar cambia la cuenta. ¿Qué operación va primero?'),
        si('11 mil'),
        no('9 mil', 'La h no se suma, se multiplica por 2. ¿Qué quiere decir 2h?'),
      ], 'Reemplazar es poner el número. Mira.'),
      4: {
        antes: [{ elige: '¿Cuánto da $4 + 2 \\cdot (7 - 3)^2$?', opciones: [
          no('96', 'Sumar 4 + 2 primero se salta el orden. ¿Qué capa va al final?'),
          si('36'),
          no('20', 'Elevar al cuadrado no es duplicar. ¿Cuánto es 4 por 4?'),
        ], bien: 'Por capas. Mira.' }],
        despues: [{ vamos: 4, otra: 'Piensa en vestirte: medias antes de zapatos. La cuenta también tiene un orden: paréntesis, potencias, por y entre, y al final más y menos.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Antes de tocar, busca: ¿hay paréntesis? ¿potencias? Si no, la multiplicación va antes que la resta.' }] },
      7: q('Con $3 + 5 \\cdot 4 - 2$ quieres que dé 30. ¿Dónde pones el paréntesis?', [
        no('Encerrando $4 - 2$', 'Haz la cuenta completa con ese paréntesis: ¿cuánto da al final?'),
        si('Encerrando $3 + 5$'),
        no('No hace falta: ya da 30', 'Sin paréntesis va primero 5 · 4. Termina la cuenta y mira si llega a 30.'),
      ], 'Se prueba cada lugar.'),
      8: { pistas: ['Sin paréntesis la cuenta da menos. ¿Qué suma conviene hacer antes de multiplicar?'] },
      9: {
        antes: [{ elige: 'Rosa tiene $x + 7$. Tomás tiene el doble de Rosa. ¿Cómo se escribe?', opciones: [
          no('$2x + 7$', 'Ahí solo se dobló la x. ¿Tomás tiene el doble de todo lo de Rosa o solo de una parte?'),
          si('$2(x + 7)$'),
          no('$x + 14$', 'Ahí se dobló solo el 7. Prueba con x = 1: Rosa tiene 8, ¿cuánto es el doble?'),
        ], bien: 'El paréntesis importa. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como duplicar un pedido de pan con gaseosa: llegan dos panes y dos gaseosas, no dos panes y una gaseosa.' }],
      },
      10: { pistas: ['Para Iris, todo lo de Hugo va entre paréntesis.'] },
      11: q('El parqueadero ($C = 3 + 2h$) cobró 17 mil. ¿Qué deshaces primero para hallar las horas?', [
        no('Dividir entre 2', 'Lo último que hizo la máquina fue sumar 3. Al revés, ¿qué se deshace primero?'),
        si('Quitar los 3 mil'),
        no('Restar 2', 'El 2 multiplica a la h, no se suma. ¿Cuál es lo contrario de multiplicar?'),
      ], 'Al revés, lo último primero.'),
      12: { antes: [{ solo: 'cero', di: 'Prueba con varias horas: 5, 7, 9… y mira cuál da 21 mil. Luego busca el camino al revés.' }] },
      13: q('Una máquina multiplica por 4 y suma 6. Salió 38. ¿Qué entró?', [
        no('11', 'Dividir 38 entre 4 deshace primero lo que se hizo primero. ¿Qué se hizo de último?'),
        si('8'),
        no('9.5', 'No salió un número entero: señal de que el orden falló. Deshaz la suma antes.'),
      ], 'Cada operación tiene su contraria.'),
      14: { pistas: ['Primero deshaz el + 1, después el × 6.'] },
      15: {
        antes: [{ elige: 'Una balanza está derecha: $5x + 2$ pesa lo mismo que $2x + 17$. Quitas 2x solo del plato izquierdo. ¿Qué pasa?', opciones: [
          no('Sigue derecha', 'El plato izquierdo quedó más liviano y el derecho no cambió. ¿Pueden seguir pesando igual?'),
          si('Se inclina'),
          no('Sigue derecha si x vale 0', 'Eso sería un caso especial. Piensa en un número cualquiera para la x.'),
        ], bien: 'Lo mismo a los dos lados. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta 2 mil, siguen igual. Si solo uno gasta, ya no.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Primero quita una x de cada plato. Luego quita 3 de cada plato. Lo que quede se reparte.' }] },
      17: q('La balanza $2x + 7 = 13$ está nivelada. Duplicas todo lo de cada plato. ¿Cómo queda?', [
        no('Se inclina: un lado creció más', 'Duplicar lo pesado da más que duplicar lo liviano, pero aquí los dos pesan igual. ¿Siguen iguales?'),
        si('Sigue nivelada'),
        no('Se nivela solo si duplicas también la x', 'Duplicar todo el plato incluye la x. Lo importante es si hiciste lo mismo en los dos lados.'),
      ], 'La pregunta clave.'),
      19: q('En $7x - 4 = 3x + 20$, ¿qué haces primero para juntar las x?', [
        no('Sumar 3x a los dos lados', 'Sumar 3x deja 6x a la derecha. ¿Así se van las x de ese lado?'),
        si('Quitar 3x de los dos lados'),
        no('Quitar 3x solo a la derecha', 'Si cambias un solo lado, la balanza se inclina.'),
      ], 'Renglón por renglón.'),
      20: { pistas: ['Primero junta las x de un lado; luego deshaz el −2.'] },
      21: q('«El doble de un número, más 6, da 30». ¿Cuál ecuación lo dice?', [
        no('$2(x + 6) = 30$', 'Eso sería «el doble de la suma». ¿Qué se dobla aquí: el número solo o el número con el 6?'),
        si('$2x + 6 = 30$'),
        no('$x + 6 = 30 \\cdot 2$', 'El doble es del número, no del resultado. ¿A quién le toca el 2?'),
      ], 'Primero traducir.'),
      22: { pistas: ['Primero el triple del número, luego se quitan 4.'] },
      23: {
        antes: [{ elige: 'Un plan cobra 15 000 fijos y 500 por cada giga. Pagaste 22 000. ¿Cuántas gigas?', opciones: [
          no('44', 'Repartir 22 000 entre 500 olvida que los 15 000 no son gigas. ¿Qué parte pagó las gigas?'),
          no('7 000', 'Esa es la plata que pagó las gigas, no cuántas son. ¿Cuánto vale cada una?'),
          si('14'),
        ], bien: 'Lo fijo se quita primero.' }],
        despues: [{ vamos: 23, otra: 'Es como un taxi: el banderazo se paga una vez, y lo demás es cada cuadra. Para saber las cuadras, primero quitas el banderazo.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Quita primero lo fijo del total. Lo que queda son solo piezas: mira cuántas de 6 000 caben.' }] },
      25: q('¿Cuánto da $12 - 2 \\cdot 4$?', [
        no('40', 'Restar 12 − 2 primero se salta el orden. ¿Qué capa va antes?'),
        si('4'),
        no('8', 'El 2 · 4 sí va primero, pero luego hay que terminar con la resta.'),
      ], 'Es el primer error. Hay más.'),
      27: q('Domicilio de 4 000 y 2 500 por libra de arroz. El pedido costó 19 000. ¿Cuántas libras?', [
        no('7.6', 'Repartir 19 000 sin quitar el domicilio cuenta el domicilio como arroz.'),
        si('6'),
        no('15 000', 'Esa es la plata del arroz, no las libras. Falta repartir.'),
      ], 'Así lo pregunta el examen.'),
      28: { pistas: ['La inscripción se paga una sola vez.'] },
    },
    final: { elige: 'Para cerrar: un bus cobra 2 500 fijos y 300 por cada kilómetro. Un viaje costó 5 800. ¿Cuántos kilómetros fueron?', opciones: [
      no('19.3', 'Repartir todo entre 300 cuenta lo fijo como kilómetros. ¿Qué se quita primero?'),
      si('11'),
      no('3 300', 'Esa es la plata de los kilómetros. Falta saber cuántos son.'),
    ], bien: 'Escribir con letras, deshacer al revés y cuidar la balanza: ya resuelves ecuaciones.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-1.js
// Clase con tutor de icf-ma-cuentas-1 (valor posicional, el cero, la recta, comparar y redondear). Antes de cada explicación
// va una predicción con huevos, bloques y billetes; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-1'] = {
    saludo: 'Hoy vas a entender por qué un mismo 5 a veces vale cinco y a veces quinientos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 12, 13] },
    pasos: {
      0: q('¿Cuántos signos distintos crees que se necesitan para escribir todos los números que existen?', [
        no('Infinitos: uno para cada número', 'Si fuera así, nadie podría aprenderlos todos. ¿Cuántas teclas de números tiene una calculadora?'),
        si('Diez, del 0 al 9'),
        no('Nueve, del 1 al 9', 'Piensa cómo escribirías «no hay ninguno». ¿Qué signo usarías?'),
      ], 'Mira qué pasa cuando se acaban.'),
      2: q('Doña Rosa amarra sus piedritas en grupos. Para escribir números como lo hacemos, ¿de cuántas piedritas crees que es cada grupo?', [
        no('De cinco, como los dedos de una mano', 'Con grupos de cinco, ¿qué cifra pondrías cuando tienes seis sueltas? Mira cuántas cifras tenemos.'),
        si('De diez'),
        no('De cien', 'Antes de llegar a cien hay muchos números de dos cifras. ¿Qué grupo pequeño los arma?'),
      ], 'Y los grupos también se agrupan. Mira.'),
      3: { antes: [{ solo: 'cero', di: 'Cuenta primero lo grande: una caja son 10 cubetas de 10 huevos. Luego suma lo que traen las cubetas sueltas.' }] },
      4: {
        antes: [{ elige: 'En el número 352, ¿cuánto vale el 5?', opciones: [
          no('5', 'Si valiera cinco, 352 y 325 valdrían casi lo mismo. ¿En qué columna está el 5?'),
          si('50'),
          no('500', 'El que vale cientos es el que está más a la izquierda. Cuenta en qué lugar está el 5 desde la derecha.'),
        ], bien: 'El lugar manda. Míralo.' }],
        despues: [{ vamos: 4, otra: 'Piensa en billetes: un 5 en la columna de las decenas son cinco billetes de diez. El mismo papel con otro número de lugar vale distinto.' }],
      },
      6: q('En una mesa hay 1 placa de cien, ninguna barra de diez y 5 cubitos. ¿Qué número es?', [
        no('15', 'Así parecería que la placa es una barra de diez. ¿Cuánto vale la placa sola?'),
        si('105'),
        no('150', 'Los 5 cubitos son sueltos. ¿Deben ir en la columna de las decenas?'),
      ], 'Mira cómo se cuenta por tamaños.'),
      7: { pistas: ['Diez cuentas sueltas se cambian por una cuenta en la varilla de las decenas.', 'Las 15 unidades son una decena y algunas sueltas. ¿Cuántas sueltas quedan?'] },
      8: q('Quieres escribir 4 centenas y 8 unidades, sin decenas. Si no escribes nada en las decenas, ¿qué número queda?', [
        no('408, igual', 'Sin nada en medio, el 4 queda pegado al 8. ¿Cuántas cifras tiene el número entonces?'),
        si('48, otro número muy distinto'),
        no('480', 'Para eso el 8 tendría que irse a las decenas. ¿Se movió el 8 o desapareció una columna?'),
      ], 'Por eso existe el cero en medio.'),
      10: q('Te dictan «dos mil trescientos nueve». ¿Cuál es el número?', [
        no('2 39', 'Nadie nombró las decenas, pero la columna existe. ¿Qué se escribe en una columna vacía?'),
        no('20 309', 'Ese tiene cinco cifras: serían veinte mil. ¿Cuántas cifras necesita «dos mil»?'),
        si('2 309'),
      ], 'Columna por columna. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe las cuatro columnas: millares, centenas, decenas, unidades. Llena las que se nombran y mira cuál quedó vacía.' }] },
      12: q('En una recta numérica, ¿hacia dónde crecen los números?', [
        no('Hacia la izquierda', 'Piensa en una regla: el 0 está a un lado y el 30 al otro. ¿Hacia qué lado lees los números grandes?'),
        si('Hacia la derecha'),
        no('Da igual: depende de quien la dibuje', 'La recta tiene un acuerdo fijo, como leer de izquierda a derecha. Si cambiara, nadie se entendería.'),
      ]),
      14: {
        antes: [{ elige: 'Entre 0 y 400 hay 10 espacios iguales. ¿Cuánto vale cada espacio?', opciones: [
          no('10', 'Diez espacios de 10 llegarían solo a 100. ¿Alcanzan para 400?'),
          no('400', 'Ese es el total del camino, no un pedazo. ¿Entre cuántos espacios se reparte?'),
          si('40'),
        ], bien: 'Con eso se salta. Mira.' }],
        despues: [{ vamos: 14, otra: 'Es como una escalera de 10 peldaños que sube 400 cm: cada peldaño sube lo mismo, y para llegar a 280 cuentas peldaños.' }],
      },
      15: { pistas: ['Primero averigua cuánto vale un espacio: reparte 600 entre los 12.', 'Ahora cuenta cuántos de esos saltos necesitas para llegar a 450.'] },
      16: q('¿Cuál es mayor: 2 847 o 2 874?', [
        no('2 847: tiene el 8 antes', 'Los dos tienen un 8 en las centenas. Busca la primera columna donde son distintos.'),
        si('2 874'),
        no('Son iguales: tienen las mismas cifras', 'Mismas cifras en otro orden no es lo mismo. ¿352 y 253 valen igual?'),
      ], 'Se compara de izquierda a derecha.'),
      17: { pistas: ['Cuenta cuántas cifras tiene cada número: el de menos cifras es el menor.'] },
      18: q('Un producto cuesta 368 pesos y quieres decir «más o menos» con una centena. ¿Cuál escoges?', [
        no('300: la que tiene el mismo 3', 'Copiar la primera cifra no mira la distancia. ¿Cuánto le falta para cada centena?'),
        si('400'),
        no('350', 'Redondear a la centena es caer en una centena exacta. ¿350 es una centena?'),
      ], 'Mira dónde queda la mitad.'),
      20: {
        antes: [{ elige: 'Redondea 2 683 a la centena. ¿Qué queda?', opciones: [
          no('2 600', 'Cortar las últimas cifras no es redondear. ¿Ya pasó 2 683 la mitad entre las dos centenas?'),
          si('2 700'),
          no('3 000', 'Eso sería redondear a los miles. ¿Cuáles son las dos centenas que lo encierran?'),
        ], bien: 'Mira las dos vecinas.' }],
        despues: [{ vamos: 20, otra: 'Piensa en dos paradas de bus: si ya pasaste la mitad del trayecto, te bajas en la siguiente.' }],
      },
      21: { antes: [{ solo: 'cero', di: 'Primero di cuáles dos centenas encierran 5 218. Luego busca la mitad entre ellas y mira de qué lado queda.' }] },
      22: q('Tienes 5 fichas de diez y 34 sueltas. Si cambias cada diez sueltas por una ficha de diez, ¿la cantidad total…', [
        no('aumenta, porque hay más fichas de diez', 'Entregas diez sueltas y recibes una de diez. ¿Ganaste algo en el cambio?'),
        no('disminuye, porque hay menos fichas', 'Menos fichas no es menos valor: un billete de diez mil vale lo mismo que diez de mil.'),
        si('queda igual, solo se escribe distinto'),
      ], 'Mira los cambios.'),
      24: q('Para leer 4 206 053 sin perderte, ¿cómo conviene partirlo?', [
        no('De a dos cifras desde la izquierda', 'Los nombres «mil» y «millón» aparecen cada tres lugares. ¿Por qué lado se empieza a contar?'),
        si('De a tres cifras desde la derecha'),
        no('De a tres cifras desde la izquierda', 'Desde la izquierda, el primer grupo depende de cuántas cifras haya. El final del número siempre son las unidades.'),
      ], 'Mira los grupos.'),
      26: q('Hay 3 cajas de mil tornillos, 21 bolsas de cien y 4 sueltos. ¿Cuántos tornillos son?', [
        no('3 214', 'Las 21 bolsas no son 21 centenas en una sola columna. ¿Cuánto son veinte bolsas de cien?'),
        si('5 104'),
        no('5 140', 'Los 4 sueltos son unidades. ¿En qué columna van?'),
      ], 'Por partes. Míralo.'),
      27: { pistas: ['Diez bolsas de cien forman un millar: ¿cuántos millares hay en total?'] },
      28: q('¿A cuánto redondearías 4 249 a los miles?', [
        no('5 000: el 2 está cerca del 5', 'Para los miles no importa el 2 solo: importa si el número ya pasó la mitad entre sus dos miles vecinos. ¿Dónde queda esa mitad?'),
        si('4 000'),
        no('4 200', 'Eso es redondear a la centena. A los miles solo quedan dos vecinas.'),
      ], 'Hay más trampas. Míralas.'),
      30: q('Una bodega tiene 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos?', [
        no('752', 'Ese número no tiene millares. ¿Cuántas cifras necesita uno que tenga miles?'),
        no('7 520', 'Corriste las cifras: el 5 quedó en las centenas. ¿Qué columna no se nombró?'),
        si('7 052'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 6 billetes de mil, ninguna moneda de cien, 3 de diez y 8 de un peso. ¿Cuánta plata hay?', opciones: [
      no('638', 'Así desaparecieron los miles. ¿Cuántas columnas tiene un número con millares?'),
      si('6 038'),
      no('6 380', 'Las monedas de diez quedaron en las centenas. ¿Qué columna está vacía?'),
    ], bien: 'Lugar, cero que guarda puesto y diez por diez: ya escribes cualquier cantidad.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-2.js
// Clase con tutor de icf-ma-cuentas-2 (sumar llevando, restar prestando, multiplicar por partes, dividir con residuo).
// Antes de cada explicación va una predicción con tornillos, billetes y baldosas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-2'] = {
    saludo: 'Hoy vas a entender por qué funcionan las cuatro cuentas, no solo cómo se hacen. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 11, 12] },
    pasos: {
      0: q('Tienes 8 fichas y llegan 5. Un truco para sumar sin contar con los dedos es…', [
        no('Contar las 13 desde el uno', 'Eso funciona, pero es lento. ¿Hay un número redondo cerca de 8 que ayude?'),
        si('Completar 10 primero y luego sumar lo que queda'),
        no('Restar 8 menos 5', 'Restar es quitar, y aquí llegan fichas nuevas. ¿Hay más o menos que antes?'),
      ], 'Míralo.'),
      2: q('Vas a sumar 305 y 42. ¿Cómo se escriben uno debajo del otro?', [
        no('Pegados por la izquierda', 'Así el 4 de 42 caería bajo las centenas de 305. ¿El 4 de 42 son centenas?'),
        si('Alineados por la derecha'),
        no('Da igual cómo, la suma es la misma', 'Si se corren, se suman cosas de distinto tamaño: billetes de cien con billetes de diez.'),
      ], 'Unidades con unidades. Mira.'),
      4: {
        antes: [{ elige: 'En 357 + 285, las unidades dan 7 + 5 = 12. ¿Qué se hace con ese 12?', opciones: [
          no('Se escribe 12 completo abajo', 'Una columna guarda una sola cifra. Si escribes dos, ¿dónde queda la decena?'),
          si('Se escribe 2 y se lleva 1 a las decenas'),
          no('Se escribe 1 y se lleva 2', 'Lo que se lleva es lo que formó un grupo de diez. ¿Cuántos grupos de diez hay en 12?'),
        ], bien: 'Mira toda la suma.' }],
        despues: [{ vamos: 4, otra: 'Es como pagar con monedas: si juntas doce de mil, cambias diez por un billete de diez mil y te quedan dos monedas sueltas.' }],
      },
      6: { pistas: ['Revisa cada columna: si sus cifras suman 10 o más, se lleva algo a la de la izquierda.', 'No olvides que lo que llega de la derecha también entra en la suma de la columna.'] },
      7: {
        antes: [{ elige: 'En 524 − 268, las unidades piden 4 − 8. ¿Qué se hace?', opciones: [
          no('Se resta al revés: 8 − 4', 'Darle la vuelta cambia la cuenta. ¿Quién tenía 4 y a quién le quitan 8?'),
          no('Se pone 0, porque no alcanza', 'Si pones 0, las 8 unidades nunca se quitaron. ¿De dónde podrías sacar más unidades?'),
          si('Se pide una decena prestada: quedan 14 unidades'),
        ], bien: 'Mira cómo se presta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una tienda sin monedas: para darte 8 de vuelto, el tendero cambia un billete de diez por diez monedas.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Una resta se puede pensar al revés: ¿cuánto le falta a 17 para llegar a 52? Prueba números y suma.' }] },
      9: q('41 son 4 barras de diez y 1 cubito. Rompes una barra en diez cubitos. ¿Cuánto hay ahora?', [
        no('Menos: rompiste una barra', 'La barra no se botó, se volvió cubitos. ¿Se perdió alguno?'),
        no('51: aparecieron diez cubitos más', 'Los diez cubitos salieron de la barra. ¿La barra sigue estando?'),
        si('Siguen siendo 41'),
      ], 'Prestar no cambia la cantidad. Mira.'),
      10: { pistas: ['Solo hace falta romper lo justo para poder quitar 9 cubitos.'] },
      11: q('Hay 3 filas de 6 puntos. Si giras el dibujo quedan 6 filas de 3. ¿Cuántos puntos hay ahora?', [
        no('Más, porque hay más filas', 'Girar el papel no agrega puntos. ¿Alguien dibujó alguno nuevo?'),
        si('Los mismos'),
        no('Menos, porque cada fila es más corta', 'Las filas son más cortas, pero hay más. Cuenta: ¿se borró algún punto al girar?'),
      ], 'Así se ve multiplicar.'),
      12: { antes: [{ solo: 'cero', di: 'Multiplicar es contar grupos iguales: arma una fila de 6 y sigue poniendo filas iguales hasta llegar a 24.' }] },
      13: q('No te sabes 9 · 6 de memoria. ¿Cuál truco te da el resultado?', [
        no('9 · 6 es 9 + 6', 'Sumar una vez no es repetir. ¿Cuántas veces se suma el 6?'),
        si('Sacar 10 · 6 y quitarle un 6'),
        no('Sacar 10 · 6 y quitarle un 9', 'Diez seises menos uno son nueve seises. ¿Qué se repite en la cuenta?'),
      ], 'Las tablas se arman. Mira.'),
      15: {
        antes: [{ elige: 'Hay 6 filas de 24 cuadritos. Para contar sin tabla del 24, ¿qué conviene?', opciones: [
          no('6 · 2 y 6 · 4, y pegar los resultados', 'El 2 de 24 son dos decenas, no dos unidades. ¿Cuánto vale ese 2?'),
          si('Partir el 24 en 20 y 4, multiplicar cada parte y sumar'),
          no('Sumar 6 + 24', 'Sumar una vez no cuenta las 6 filas. ¿Cuántas veces aparece el 24?'),
        ], bien: 'Mira el rectángulo partido.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar 6 almuerzos de 24 mil: pagas 6 veces 20 mil y aparte 6 veces 4 mil. Al final juntas las dos cuentas.' }],
      },
      17: q('9 estantes con 35 cajas cada uno. Partes 35 en 30 y 5. ¿Cuánto da 9 · 30?', [
        no('27', 'Eso es 9 · 3. El 30 son tres decenas: ¿qué le pasa al resultado?'),
        si('270'),
        no('39', 'Sumar 9 y 30 no repite el 30 nueve veces.'),
      ]),
      18: { pistas: ['Busca un corte donde un pedazo tenga un número redondo de columnas.'] },
      19: q('Repartes 23 dulces en 4 bolsas iguales, lo más que se pueda. ¿Qué sobra?', [
        no('Nada: 23 se divide justo entre 4', 'Prueba la tabla del 4: ¿alguna da justo 23?'),
        si('Sobran 3'),
        no('Sobran 7', 'Con 7 dulces todavía alcanza otra ronda para las 4 bolsas.'),
      ], 'Lo que sobra tiene nombre.'),
      20: { antes: [{ solo: 'cero', di: 'Reparte por rondas: un color a cada niño cuesta 3. ¿Cuántas rondas completas caben en 26?' }] },
      21: q('Tres amigos reparten 7 billetes de 10 mil y 5 de mil. Cada uno toma 2 de diez y sobra 1. ¿Qué se hace con él?', [
        no('Se lo queda el primero', 'El reparto debe ser igual para todos. ¿Cómo se podría partir ese billete?'),
        si('Se cambia por 10 billetes de mil'),
        no('Se bota del reparto', 'Esos 10 mil también son de los tres. ¿Por qué billetes se pueden cambiar?'),
      ], 'Mira cómo termina.'),
      23: q('Empacas 33 jugos de a 4. ¿Cuántos paquetes llenos salen?', [
        no('9', 'Nueve paquetes de 4 necesitan 36 jugos. ¿Tienes tantos?'),
        si('8'),
        no('7', 'Siete paquetes usan 28 y sobran 5. ¿Alcanza para otro?'),
      ], 'Sin pasarse. Míralo.'),
      25: q('Un piso de 5 filas tiene 40 baldosas. ¿Cuántas columnas tiene?', [
        no('35', 'Restar 5 no reparte las baldosas en filas. ¿Cuántas van en cada fila?'),
        no('200', 'Multiplicar daría un piso enorme. Aquí ya sabes el total y buscas un pedazo.'),
        si('8'),
      ], 'Dividir es buscar el factor que falta.'),
      27: q('Compras 3 bolsas de 12 mil y un balón de 25 mil, y pagas con 100 mil. ¿Qué haces primero?', [
        no('100 − 25', 'El balón no es lo único que pagas. ¿Qué otra cosa cuesta?'),
        si('3 · 12, lo que se repite'),
        no('12 + 25', 'Así pagarías una sola bolsa. ¿Cuántas compraste?'),
      ], 'Una cuenta a la vez. Mira.'),
      28: { pistas: ['Primero el costo de los cuadernos, luego el total, luego la devuelta.'] },
      29: {
        antes: [{ elige: '14 gorras de 23 mil. Partes 23 en 20 y 3. ¿Cuánto cuestan las 14?', opciones: [
          no('280', 'Esas son solo las 14 veces 20 mil. ¿Y los 3 mil de cada gorra?'),
          si('322'),
          no('37', 'Sumar 14 y 23 no repite el precio para cada gorra.'),
        ], bien: 'Y después, la devuelta.' }],
        despues: [{ vamos: 29, otra: 'Piensa en una fila de 14 personas pagando: primero todos dan un billete de 20 mil y después todos dan 3 mil más.' }],
      },
      30: { antes: [{ solo: 'cero', di: 'Doce son diez y dos: multiplica 35 por cada parte, suma, y luego resta ese costo de los 500.' }] },
      31: q('Alguien hizo 52 − 38 y le dio 26. ¿Qué haces para saber si está bien?', [
        no('Volver a restar igual', 'Si repites el mismo método, repites el mismo error. ¿Qué operación deshace una resta?'),
        si('Sumar 26 + 38 y ver si da 52'),
        no('Restar 52 − 26', 'Puede servir, pero es otra resta con el mismo riesgo. ¿Cuál operación es la contraria?'),
      ], 'Comprobar destapa los errores.'),
      32: { pistas: ['Comprueba cada opción con la operación contraria: la que vuelva al número de partida es la buena.'] },
      33: q('7 salones de 32 niños y hoy faltaron 15. ¿Cuántos asistieron?', [
        no('224', 'Esos son todos los niños. ¿Ya quitaste los que no fueron?'),
        si('209'),
        no('239', 'Los que faltaron no se suman. ¿Vinieron o no?'),
      ], 'Así lo pregunta el examen.'),
      34: { pistas: ['Primero cuenta todos los puestos de los 6 viajes.'] },
    },
    final: { elige: 'Para cerrar: 5 cajas de 48 lápices se reparten entre 6 salones. ¿Cuántos lápices recibe cada salón?', opciones: [
      no('59', 'Sumar 5, 48 y 6 no cuenta grupos ni reparte. ¿Cuántos lápices hay en total?'),
      si('40'),
      no('240', 'Ese es el total de lápices. Falta repartirlos entre los salones.'),
    ], bien: 'Multiplicar junta grupos, dividir reparte y comprobar te cuida.' },
  };
})();
;
//#archivo js/tutor-icf-ma-cuentas-3.js
// Clase con tutor de icf-ma-cuentas-3 (múltiplos, divisores, primos, mcm y mcd). Antes de cada explicación va una
// predicción con tapas, conejos, campanas y varillas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-3'] = {
    saludo: 'Hoy vas a descubrir qué números se reparten sin que sobre nada y cuándo dos cosas que se repiten vuelven a coincidir. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Tienes 10 tapas. ¿En filas de cuántas quedan todas las filas completas?', [
        no('De a 3', 'Prueba: 3, 6, 9… ¿qué pasa con la tapa que queda?'),
        si('De a 5'),
        no('De a 4', 'Dos filas de 4 son 8. ¿Alcanzan las 2 que quedan para otra fila?'),
      ], 'Mira qué pasa con cada ancho.'),
      2: q('Repartes 22 entre 5 grupos. ¿Es una división exacta?', [
        no('Sí, a cada uno le tocan 4', 'A cada grupo le tocan 4, sí. Pero 5 por 4 son 20: ¿qué pasó con los otros dos?'),
        si('No, sobran 2'),
        no('Sí, porque 22 es par', 'Ser par sirve para repartir entre 2, no entre 5. Mira la tabla del 5.'),
      ]),
      3: { antes: [{ solo: 'cero', di: 'Prueba anchos de fila mayores que 5, uno a uno: 6, 7, 8… y mira con cuál no sobra ningún tornillo.' }] },
      4: q('Saltas de 5 en 5 desde el 0. ¿Hasta dónde llegan esos saltos?', [
        no('Hasta el 50, donde acaba la tabla', 'La tabla del colegio para en 10 veces, pero tú puedes seguir saltando. ¿Hay un último salto?'),
        si('No se acaban nunca'),
        no('Hasta el 25, cinco veces cinco', 'Nada te obliga a parar en cinco saltos. ¿Qué pasa si das uno más?'),
      ], 'Esos lugares tienen nombre.'),
      6: {
        antes: [{ elige: 'Con 12 puntos, ¿cuál de estos anchos de fila **no** sirve para acomodarlos sin sobrante?', opciones: [
          no('4', 'Cuenta: 4, 8, 12. ¿Sobró alguno?'),
          no('6', 'Dos filas de 6, ¿cuántos puntos usan?'),
          si('5'),
        ], bien: 'Míralo con los puntos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una bandeja de 12 huevos: se puede empacar en cajitas de 2, 3, 4 o 6 sin que quede ninguno suelto, pero no de a 5.' }],
      },
      8: q('Buscas los divisores de 28 probando en orden: 1, 2, 3… ¿Cuándo puedes parar?', [
        no('Hasta llegar al 28', 'Funciona, pero hay atajo: cada ancho que sirve trae su pareja. ¿Cuándo empiezan a repetirse?'),
        si('Cuando las parejas empiezan a repetirse al revés'),
        no('En el 10, porque nadie pasa de ahí', 'El 14 también divide a 28. ¿Qué número lo trajo como pareja?'),
      ], 'Mira las parejas.'),
      9: { pistas: ['Cada pareja multiplica 32. Si un lado es 2, ¿cuánto falta para el otro?'] },
      10: q('Un conejo salta de 4 en 4 y otro de 10 en 10, desde el 0. ¿Dónde caen juntos por primera vez?', [
        no('En el 40, que es 4 · 10', 'Ahí coinciden, sí. Pero antes de eso, ¿hay algún número en las dos listas?'),
        no('En el 14, que es 4 + 10', 'Sumar no es saltar. ¿Algún conejo cae en el 14?'),
        si('En el 20'),
      ], 'Mira las dos listas.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe la tabla del 6 y la del 9 una al lado de la otra. El primer número que aparece en las dos es la respuesta.' }] },
      12: {
        antes: [{ elige: '¿Cómo sabes, sin dividir, si 372 se divide exacto entre 3?', opciones: [
          no('Mirando si termina en 3', 'El 13 termina en 3 y no está en la tabla del 3. La última cifra no decide aquí.'),
          si('Sumando sus cifras'),
          no('Mirando si es impar', 'El 372 es par y aun así puede ir en la tabla del 3. Ser impar no tiene que ver.'),
        ], bien: 'Hay una regla para cada uno.' }],
        despues: [{ vamos: 12, otra: 'Es como revisar una placa de carro: para el 2, el 5 y el 10 basta mirar el último número; para el 3 y el 9 hay que sumar todos.' }],
      },
      13: { pistas: ['Para el 2 y el 5 mira la última cifra; para el 3 suma todas.'] },
      14: q('Con 7 puntos, ¿cuántos rectángulos distintos puedes armar?', [
        no('Muchos, como con el 12', 'Prueba filas de 2, de 3, de 4… ¿alguna queda completa?'),
        si('Solo una fila larga, de 7'),
        no('Ninguno', 'Una sola fila de 7 también cuenta como rectángulo delgado.'),
      ], 'Esos números son especiales.'),
      15: { antes: [{ solo: 'cero', di: 'Para cada número, prueba si está en la tabla del 2, del 3 o del 5. Si está en alguna, se parte.' }] },
      16: q('Para hallar los primos hasta 30 se tachan múltiplos. ¿Se tacha también el 2?', [
        no('Sí, es múltiplo de 2', 'El 2 tiene solo dos divisores: el 1 y él mismo. ¿Qué tipo de número es?'),
        si('No: se tachan sus múltiplos, no él'),
        no('Sí, porque es par', 'Ser par significa estar en la tabla del 2. ¿Qué otros divisores tiene el 2?'),
      ], 'Mira la criba.'),
      17: { pistas: ['Los pares y los terminados en 5 ya caen. Revisa los otros con la tabla del 3 y del 7.'] },
      18: {
        antes: [{ elige: 'Partes el 90 en primos: 90 = 2 · 45. ¿Ya terminaste?', opciones: [
          no('Sí, ya tiene dos factores', 'Dos factores no bastan: todos deben ser primos. ¿Lo es el 45?'),
          si('No, el 45 todavía se parte'),
          no('No, falta partir el 2', 'El 2 solo se divide entre 1 y 2. ¿Se puede partir más?'),
        ], bien: 'Mira el árbol.' }],
        despues: [{ vamos: 18, otra: 'Es como desarmar un juguete de bloques: sigues hasta que cada pieza ya no se puede separar. Esas piezas son los primos.' }],
      },
      20: q('Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12, 18… ¿Cuál es el primero que comparten?', [
        no('24', 'Lo comparten, pero hay uno antes. Mira bien las dos listas.'),
        si('12'),
        no('2', 'Ese divide a los dos, pero no está en sus tablas. ¿Es múltiplo o divisor?'),
      ], 'Y los divisores también se comparten.'),
      22: q('Varillas de 18 y 24 cm se cortan en trozos iguales, sin sobrante y lo más largos posible. ¿De cuánto es cada trozo?', [
        no('8 cm', 'En la de 24 sirve. Prueba en la de 18: ¿cuánto sobra?'),
        si('6 cm'),
        no('72 cm', 'Un trozo no puede ser más largo que la varilla. ¿Buscas algo que cabe o algo que contiene?'),
      ], 'Mira cada largo.'),
      23: { antes: [{ solo: 'cero', di: 'El trozo tiene que caber exacto en 20 y en 30. Escribe los divisores de cada uno y busca el mayor que se repite.' }] },
      24: q('De 28 = 4 · 7, ¿cuál frase es cierta?', [
        no('4 es múltiplo de 28', 'Los múltiplos de 28 son 28, 56, 84… ¿Aparece el 4 ahí?'),
        si('28 es múltiplo de 4'),
        no('28 es divisor de 7', 'Un divisor parte al número sin sobrar. ¿Puedes repartir 7 en grupos de 28?'),
      ], 'Son las dos caras de una cuenta.'),
      26: {
        antes: [{ elige: 'Una campana suena cada 4 minutos y otra cada 14. Sonaron juntas. ¿Cuándo vuelven a sonar juntas?', opciones: [
          no('A los 56 minutos', 'A los 56 coinciden, pero antes ya lo hicieron. Revisa las dos listas.'),
          si('A los 28 minutos'),
          no('A los 2 minutos', 'El 2 divide a los dos, pero ninguna campana suena a los 2 minutos.'),
        ], bien: 'Mira las listas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos que trotan en una pista: uno da la vuelta en 4 minutos y otro en 14. Se vuelven a cruzar en la salida cuando los dos completan vueltas justas.' }],
      },
      27: { pistas: ['Escribe la lista de 15 en 15 y revisa cuál está también en la tabla del 9.'] },
      28: q('¿Es primo el 9?', [
        no('Sí, porque es impar', 'Ser impar solo dice que no está en la tabla del 2. Prueba otras tablas.'),
        no('Sí, porque no se parte por 2', 'Ese es solo el primer divisor a probar. Sigue con el siguiente primo.'),
        si('No: se parte en 3 filas de 3'),
      ], 'Hay más trampas.'),
      30: q('Un bus pasa cada 8 minutos y otro cada 12. Pasan juntos a las 6:00. ¿Cuándo coinciden otra vez?', [
        no('A las 6:20', 'Sumar 8 y 12 no busca coincidencias. ¿Algún bus pasa a los 20 minutos?'),
        no('A las 6:04', 'El 4 divide a los dos, pero a los 4 minutos no ha pasado ningún bus.'),
        si('A las 6:24'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['El número de estuches debe partir exacto a los dos totales. Busca el mayor.'] },
    },
    final: { elige: 'Para cerrar: tienes 30 galletas y 45 chocolatinas para armar bolsas iguales sin que sobre nada. ¿Cuántas bolsas, como máximo?', opciones: [
      no('90', 'Eso es un múltiplo: las bolsas no pueden ser más que las galletas. ¿Coincidir o repartir?'),
      si('15'),
      no('5', 'Con 5 bolsas sí se reparte, pero se pueden hacer más. Busca el mayor que parte a los dos.'),
    ], bien: 'Coincidir pide múltiplos; repartir sin sobras, divisores.' },
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-1.js
// Clase con tutor de icf-ma-curvas-1 (la parábola: x², simetría, ceros como producto, máximo o mínimo, tiempo o altura y
// lectura de gráficas). Las preguntas usan chorros de agua, balones y piedras que se lanzan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-1'] = {
    saludo: 'Hoy vas a entender la curva que hace un balón en el aire: dónde sale, dónde cae y qué tan alto llega. Yo pregunto y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $y = x^2$, ¿cuánto vale y cuando $x = -2$?', [
        no('$-4$', 'Menos por menos, ¿qué signo da? Multiplica $-2$ por $-2$ con cuidado.'),
        si('4'),
        no('$-2$', 'Elevar al cuadrado es multiplicar el número por sí mismo, no dejarlo igual.'),
      ], 'Mira los saltos de la curva.'),
      1: q('En la recta $y = 2x$ cada paso sube 2. En $y = x^2$, de 0 a 1 sube 1 y de 1 a 2 sube 3. ¿Y de 2 a 3?', [
        no('Sube 3 otra vez', 'Si subiera siempre lo mismo, sería una recta. ¿Cuánto es 3 al cuadrado menos 2 al cuadrado?'),
        si('Sube 5'),
        no('Sube 9', 'El 9 es la altura en x = 3, no el salto. ¿Cuánto subió desde la altura anterior?'),
      ], 'Por eso se curva. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica el número por sí mismo. Con un negativo, menos por menos da más.' }] },
      3: {
        antes: [{ elige: 'Un chorro de agua sale en x = 2 y cae en x = 10. ¿Dónde está el punto más alto?', opciones: [
          no('En x = 10, donde termina', 'En x = 10 el agua ya está en el suelo. ¿Está ahí lo más alto?'),
          si('En x = 6'),
          no('En x = 5, la mitad de 10', 'El chorro no sale del 0, sale del 2. ¿Cuál es la mitad entre la salida y la caída?'),
        ], bien: 'La curva es un espejo. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos viven en las calles 2 y 10 y se encuentran a mitad de camino, se ven en la calle que está justo entre los dos: así se halla el eje.' }],
      },
      4: { pistas: ['El punto más alto queda justo entre la salida y la caída.', 'Suma 1 y 7 y parte entre dos.'] },
      5: q('Una curva vale $(x - 3)(x - 4)$. ¿Cuándo vale cero?', [
        no('Cuando x vale 12', 'Doce es lo que dan 3 por 4, pero reemplaza 12 en los paréntesis: ¿alguno da cero?'),
        no('Cuando x vale −3 o −4', 'Reemplaza −3 en $x - 3$: ¿da cero? Cuida el signo.'),
        si('Cuando x vale 3 o 4'),
      ], 'Un producto es cero si un factor es cero. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: 'Iguala cada paréntesis a cero por separado. Cuidado: $x + 5$ se anula con un número negativo.' }],
        pistas: ['¿Qué número hace cero a $x - 2$?', '¿Y qué número hace cero a $x + 5$?'],
      },
      7: q('¿Cómo sabes si una parábola tiene máximo o mínimo?', [
        no('Por el número suelto del final', 'El número suelto dice dónde corta el eje y. ¿Qué término decide hacia dónde abre?'),
        si('Por el signo del término con x²'),
        no('Por cuántos ceros tiene', 'Una parábola con dos ceros puede abrir hacia arriba o hacia abajo. Busca otro detalle.'),
      ], 'Mira cómo abre.'),
      8: { pistas: ['Busca el término con x².', '¿Cuál tiene un menos delante de x²?'] },
      9: {
        antes: [{ elige: 'Un balón sigue $h = -t^2 + 8t$ y cae a los 8 s. Te piden la **altura máxima**. ¿Qué haces?', opciones: [
          no('Respondo 4', 'El 4 sale de la mitad del tiempo: está en segundos. ¿Te piden un tiempo o una altura?'),
          no('Respondo 8', 'Ese es cuándo cae. La altura máxima pasa antes. ¿En qué momento está arriba?'),
          si('Reemplazo la mitad del tiempo en la fórmula'),
        ], bien: 'Mira las tres preguntas de la misma curva.' }],
        despues: [{ vamos: 9, otra: 'Es como un viaje de ida y vuelta: el «cuándo» del punto más lejano lo da el reloj; el «qué tan lejos» lo dice el mapa. Son dos datos distintos.' }],
      },
      10: { pistas: ['Saca primero los ceros: $t$ por algo igual a cero.', 'En la mitad de los ceros, reemplaza para hallar la altura.'] },
      11: q('Una piedra se lanza hacia arriba desde un puente de 15 m. ¿Dónde empieza su gráfica de altura?', [
        no('En cero', 'Al lanzarla, ¿la piedra está en el suelo o arriba del puente?'),
        si('En 15'),
        no('En el punto más alto', 'Al principio todavía no ha subido. ¿Dónde está en el instante cero?'),
      ], 'Mira cómo se descartan las gráficas.'),
      12: { pistas: ['¿Desde qué altura despega?', '¿Sube o baja primero? ¿Dónde termina?'] },
      13: {
        antes: [{ solo: 'cero', di: 'Saca $-5t$ como factor común para hallar los ceros. El punto más alto está en la mitad de los ceros.' }],
        pistas: ['Factoriza: $-5t(t - 6)$.', 'La mitad entre 0 y 6 es el instante del punto más alto.'],
      },
      14: q('Una parábola abre hacia arriba y su vértice está a altura 1. ¿Qué alturas alcanza?', [
        no('Todas, también por debajo de 1', 'Si abre hacia arriba, el vértice es el punto más bajo. ¿Puede bajar de ahí?'),
        si('De 1 hacia arriba'),
        no('Solo la altura 1', 'Desde el vértice la curva sube por los dos lados. ¿Se queda en una sola altura?'),
      ], 'Eso es el rango.'),
    },
    final: { elige: 'Para cerrar: un clavadista sigue $h = -t^2 + 6t$. Te preguntan **cuándo** está más alto. ¿Qué respondes?', opciones: [
      no('A los 9 m', 'Esa es la altura, no el momento. Te preguntan cuándo, en segundos.'),
      si('A los 3 segundos'),
      no('A los 6 segundos', 'A los 6 vuelve a la altura cero. Lo más alto está en el medio.'),
    ], bien: 'Ceros, mitad y reemplazo, y mirar qué piden: ya lees parábolas.' },
    nota: 'Las curvas de los lanzamientos ignoran el aire; con viento o resistencia, el camino real deja de ser una parábola perfecta.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-2.js
// Clase con tutor de icf-ma-curvas-2 (exponenciales y logaritmos: potencias, multiplicar por lo mismo, decaimiento, el
// logaritmo como exponente y distinguir lineal de exponencial). Las preguntas usan bacterias, medicamentos y videos virales.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-2'] = {
    saludo: 'Hoy vas a entender lo que crece multiplicando: bacterias, videos virales, deudas. Al principio parece poco y luego se dispara. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una bacteria se parte en dos cada hora. ¿Cuántas hay a la hora 3?', [
        no('6', 'Eso sería sumar 2 cada hora. Pero cada bacteria se parte: ¿se suma o se multiplica?'),
        si('8'),
        no('3', 'A la hora 1 ya hay 2. ¿Cuántas habrá cuando cada una se vuelva a partir?'),
      ], 'Eso es una potencia. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica 3 por 3, y otra vez por 3, contando cuántas veces lo haces hasta llegar a 243.' }] },
      3: {
        antes: [{ elige: 'Empiezas con 4 y cada paso duplica. Al principio va 4, 8, 16… ¿Cómo sigue la gráfica?', opciones: [
          no('Como una recta que sube parejo', 'Una recta suma lo mismo cada paso. Aquí, ¿cuánto suma en cada paso?'),
          si('Cada vez sube más rápido'),
          no('Sube y luego se aplana', 'Duplicar algo grande da un salto aún más grande. ¿Por qué se frenaría?'),
        ], bien: 'Mira cómo se dispara.' }],
        despues: [{ vamos: 3, otra: 'Un rumor: tú se lo cuentas a dos, cada uno a otros dos, y así. Al principio lo saben pocos; en pocas rondas lo sabe todo el colegio.' }],
      },
      4: { pistas: ['Cualquier número elevado a 0 da 1.', 'Para x = 2, multiplica 5 por 3 dos veces.'] },
      5: q('Hay 128 gramos y cada hora queda la mitad. ¿Llega a cero algún día?', [
        no('Sí, a las 128 horas', 'Eso sería quitar un gramo por hora. Aquí, ¿se quita lo mismo o la mitad de lo que hay?'),
        si('No: se acerca a cero sin llegar'),
        no('Sí, a las 2 horas', 'A las 2 horas queda la mitad de la mitad. ¿Eso es cero?'),
      ], 'Mira cómo baja.'),
      6: {
        antes: [{ solo: 'cero', di: 'Cada hora queda el 75 % de lo que había: siempre se pierde una cuarta parte de lo que hay ahora, no de los 60 mg.' }],
        pistas: ['Fíjate cuánto baja en la primera hora y cuánto en la última.', 'Cada hora se pierde un cuarto de lo que queda: ¿llega a cero?'],
      },
      7: {
        antes: [{ elige: '¿A qué exponente hay que elevar 2 para que dé 8?', opciones: [
          no('4', 'Ocho entre dos es cuatro, pero aquí no se divide. Multiplica 2 por sí mismo y cuenta las veces.'),
          si('3'),
          no('6', 'Dos por tres es seis, pero el exponente no multiplica a la base: cuenta cuántas veces se repite.'),
        ], bien: 'Esa pregunta es el logaritmo. Mira.' }],
        despues: [{ vamos: 7, otra: 'El logaritmo es como preguntar «¿cuántas veces doblé esta hoja?» mirando cuántas capas tiene. Cuenta los dobleces, no las capas.' }],
      },
      8: { pistas: ['Cada salto multiplica por 10: 10, 100, 1 000…', 'Cuenta los ceros de 100 000.'] },
      9: q('Dos tablas empiezan en 3 y siguen en 6. ¿Cómo sabes cuál es exponencial?', [
        no('Miro cuál tiene números más grandes', 'Al principio son iguales. Necesitas una prueba que funcione desde el comienzo.'),
        si('Divido cada dato entre el anterior'),
        no('Resto los datos seguidos', 'Restar sirve para reconocer la lineal. Para la que multiplica, ¿qué operación usarías?'),
      ], 'Mira las dos pruebas.'),
      10: { pistas: ['Divide cada número entre el anterior.', 'La exponencial da siempre el mismo cociente.'] },
      11: q('Un lago tiene 400 peces y pierde el 25 % cada año. ¿Qué número va en la base?', [
        no('0.25', 'El 0.25 es lo que se pierde. La base multiplica lo que hay: ¿qué parte queda?'),
        si('0.75'),
        no('1.25', 'Más de 1 haría crecer la población. ¿Los peces aumentan o disminuyen?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pierde el 15 %: ¿qué porcentaje queda?', 'Ese porcentaje, como decimal, va en la base.'] },
      13: { pistas: ['Multiplica por 3 cada día: 300, …', 'Detente en el primer día que pase de 2 500.'] },
      14: q('Un cultivo se duplica cada día y otro suma lo mismo cada día. Empiezan parecido. ¿Qué pasa con el tiempo?', [
        no('El que suma siempre va adelante', 'Al principio puede ir adelante, pero duplicar algo grande da saltos enormes. ¿Qué pasa después?'),
        si('El que se duplica termina pasándolo'),
        no('Van iguales para siempre', 'Uno sube en escalones iguales y el otro en escalones que crecen. ¿Pueden ir siempre juntos?'),
      ], 'Así se reconoce en los datos.'),
    },
    final: { elige: 'Para cerrar: un celular de 2 millones pierde el 30 % de su valor cada año. ¿Qué expresión da su valor tras t años?', opciones: [
      no('$2 \\cdot 0.3^t$', 'El 0.3 es lo que pierde. Multiplica por lo que conserva cada año.'),
      si('$2 \\cdot 0.7^t$'),
      no('$2 - 0.3t$', 'Restar lo mismo cada año sería una recta. Aquí pierde un porcentaje de lo que vale ahora.'),
    ], bien: 'Multiplicar por lo mismo, poner en la base lo que queda: ya reconoces una exponencial.' },
    nota: 'Las bacterias no se duplican para siempre: se les acaba el espacio o la comida. El modelo exponencial sirve solo por un tiempo.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-3.js
// Clase con tutor de icf-ma-curvas-3 (funciones periódicas: periodo, línea media, amplitud y seno).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-3'] = {
    saludo: 'Hoy vas a entender las cosas que se repiten: una noria, una marea, una luz que titila. Con tres números las describes todas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una cabina gira en una noria de 10 m de radio. Cuando el radio forma 30° con la horizontal, ¿a qué altura está sobre el centro?', [
        no('A 10 m', 'Esa sería la altura en lo más alto, con el radio de pie. A 30° el radio va bastante inclinado.'),
        si('A 5 m: el radio por el seno de 30°'),
        no('A 30 m', 'Los grados no son metros. Y la cabina nunca se aleja del centro más que el radio, ¿cierto?'),
      ], 'Mira cómo la altura sale del seno.'),
      2: { antes: [{ solo: 'cero', di: 'Primero ubica el centro a 7 m. Estar a 1 m del suelo es estar 6 m **por debajo** del centro: justo un radio.' }],
        pistas: ['¿Cuánto hay que bajar desde 7 m para llegar a 1 m?', 'Si bajas un radio entero desde el centro, la cabina queda en el punto más bajo.'] },
      3: q('Una luz sube y baja de brillo una y otra vez. ¿Cómo medirías cuánto tarda en repetirse?', [
        no('De una cresta al valle siguiente', 'Del alto al bajo la luz todavía no ha vuelto a empezar. ¿Ya hizo el ciclo completo?'),
        si('De una cresta a la cresta siguiente'),
        no('Desde el cero hasta la primera cresta', 'Ese tramo es apenas un pedazo del ciclo. Falta que baje y vuelva a subir.'),
      ], 'Eso es el periodo. Mira.'),
      5: {
        antes: [{ elige: 'Un nivel de agua va de 2 a 10. ¿Cuánto mide su amplitud?', opciones: [
          no('8: de 2 a 10', 'Esa es la distancia del mínimo al máximo. La amplitud se mide desde el centro, no desde el fondo.'),
          si('4: de la línea media al máximo'),
          no('6: donde está el centro', 'Ese número dice dónde queda la línea media, no cuánto se aleja de ella. Mide desde ahí hasta arriba.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un columpio: la amplitud es cuánto se aleja del punto donde cuelga quieto, no todo el arco de un lado al otro.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Primero la línea media: la mitad entre el mínimo y el máximo. Luego cuenta cuánto falta desde ahí hasta la cresta.' }],
        pistas: ['Suma 4 y 20 y parte entre dos para el centro.', 'Del centro a 20, ¿cuánto hay? Esa distancia cabe dos veces en el recorrido total.'] },
      7: q('Un punto gira en un círculo de radio 1. Su altura es el seno. ¿Hasta dónde puede llegar esa altura?', [
        no('Hasta 360', 'Eso son los grados de la vuelta, no la altura. ¿Puede subir más alto que el borde del círculo?'),
        si('Entre −1 y 1'),
        no('De 0 a 1, nunca negativa', 'Cuando el punto pasa por debajo del centro, ¿su altura sigue siendo positiva?'),
      ], 'Mira cómo sube y baja.'),
      9: {
        antes: [{ elige: 'La marea marca 3, 5, 3, 1 y 3 m, cada tres horas. ¿Cuál es su periodo?', opciones: [
          no('6 horas', 'En 6 horas va de lo alto a lo bajo, pero aún no ha vuelto a lo alto. ¿Ya se repitió?'),
          si('12 horas'),
          no('3 horas', 'Ese es el tiempo entre dos lecturas de la tabla, no lo que tarda el agua en repetirse.'),
        ], bien: 'Mira cómo salen las tres cosas.' }],
        despues: [{ vamos: 9, otra: 'Es como un reloj de péndulo: ir de un lado al otro es media oscilación; ida y vuelta es el periodo.' }],
      },
      10: { pistas: ['La cresta queda una amplitud arriba del centro: halla el centro entre 3 y 9.', 'Sale del centro subiendo: llega arriba a un cuarto del periodo. ¿Cuánto es un cuarto de 12 s?'] },
      11: q('Un cuarto frío va de −4 °C a 6 °C. ¿Dónde queda su línea media?', [
        no('En 5 °C', 'Esa es la mitad del recorrido, no el punto del medio. Ubica la mitad entre las dos temperaturas.'),
        no('En 10 °C', 'Ese es el recorrido total, y queda por encima del máximo. La línea media va entre el mínimo y el máximo.'),
        si('En 1 °C'),
      ], 'Ahora revisa cada opción con eso.'),
      12: { pistas: ['La mitad entre 20 y 80 es el centro.', 'Busca la expresión con ese centro, la distancia al 80 como amplitud y que se repita cada 2 s.'] },
      14: q('Una onda va de 4 a 14 una y otra vez. ¿Qué alturas toma?', [
        no('Solo 4 y 14', 'Para ir de abajo a arriba pasa por todas las alturas del camino, ¿o salta?'),
        si('Todas las alturas de 4 a 14'),
        no('Todas desde 0 hasta 14', 'Nunca baja de 4. ¿Por qué incluirías alturas donde no llega?'),
      ], 'Eso se llama rango. Mira.'),
    },
    final: { elige: 'Para cerrar: una rueda de chicago lleva tu cabina entre 2 m y 42 m del suelo y da una vuelta cada 10 minutos. ¿Qué describe mejor su altura?', opciones: [
      no('Centro 22, amplitud 40, periodo 10', 'El 40 es todo el recorrido de abajo a arriba. ¿Desde dónde se mide la amplitud?'),
      no('Centro 20, amplitud 20, periodo 5', 'Revisa el centro: la mitad entre 2 y 42. Y en 5 minutos va solo media vuelta.'),
      si('Centro 22, amplitud 20, periodo 10'),
    ], bien: 'Centro a la mitad, amplitud desde el centro y periodo de cresta a cresta: ya lees cualquier vaivén.' },
    nota: 'Las mareas reales no son ondas perfectas: el modelo con seno es una aproximación útil.',
  };
})();
;
//#archivo js/tutor-icf-ma-curvas-4.js
// Clase con tutor de icf-ma-curvas-4 (funciones: una salida por entrada, dominio, rango y cortes con los ejes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-4'] = {
    saludo: 'Hoy vas a ver una función como una máquina: entra un número y sale otro. Vas a saber qué puede entrar, qué puede salir y dónde corta los ejes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una máquina tiene la regla «sumar tres». Si le entra un 2, ¿qué sale?', [
        no('Sale 6', 'Eso sería multiplicar por tres. La regla dice sumar: ¿qué es 2 más 3?'),
        si('Sale 5'),
        no('Sale 3', 'El 3 es lo que la regla añade, no el resultado. Falta juntarlo con lo que entró.'),
      ], 'Mira cómo esa pareja se vuelve un punto.'),
      2: { antes: [{ solo: 'cero', di: '«El triple más dos» quiere decir: multiplica la entrada por 3 y luego súmale 2. Hazlo con cada entrada por separado.' }] },
      3: q('A una máquina le entra el 3 y a veces sale 7, a veces sale 9. ¿Es una función?', [
        no('Sí, mientras salga algo', 'Si le pides a una calculadora 3 × 2, ¿aceptarías que a veces diga 6 y a veces 8?'),
        si('No: una entrada no puede dar dos salidas'),
        no('Sí, si las dos salidas son impares', 'Que sean impares no importa. Lo que importa es cuántas salidas tiene la misma entrada.'),
      ], 'Mira la regla con calma.'),
      5: {
        antes: [{ elige: '¿Cuál de estas entradas **no** puede entrar en y = 1 ÷ x?', opciones: [
          no('Un número negativo', 'Prueba con −2: ¿puedes partir 1 entre −2? Da un número, aunque sea negativo.'),
          no('Un decimal como 0.5', 'Partir 1 entre 0.5 da un número normal. Busca una división que no se pueda hacer.'),
          si('El cero'),
        ], bien: 'Mira qué más pone límites.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una taquilla de cine: el dominio son los pedidos que acepta (no media boleta ni menos dos) y el rango, lo que puede cobrar.' }],
      },
      6: { pistas: ['¿Qué valor de x hace que lo de abajo, x − 3, valga cero?', 'Prueba entradas cerca de ella: ¿cuál deja la división sin poderse hacer?'] },
      7: q('La recta y = 2x − 10 corta el eje y. ¿Cuánto vale x en ese punto?', [
        no('Vale lo mismo que y', 'Sobre el eje vertical no te has movido nada a los lados. ¿Qué número dice «nada a los lados»?'),
        si('x vale 0'),
        no('Vale 10', 'El 10 está en la fórmula, pero no dice dónde estás. ¿Cuánto te corres a la derecha para estar sobre el eje y?'),
      ], 'Mira las dos cuentas, una por eje.'),
      8: { antes: [{ solo: 'cero', di: 'Dos cuentas: para el eje y pon x = 0; para el eje x pon y = 0 y despeja.' }],
        pistas: ['Con x = 0, ¿cuánto da 2 · 0 − 6?', 'Para el otro corte: 2x − 6 = 0. ¿Qué número por 2 da 6?'] },
      9: {
        antes: [{ elige: 'Un tanque de 500 L pierde 25 L por minuto. ¿Cuánto tarda en vaciarse?', opciones: [
          no('475 minutos', 'Restar te dice cuánto queda tras un minuto, no cuántos minutos caben. ¿Cuántas veces cabe 25 en 500?'),
          si('20 minutos'),
          no('Nunca se vacía', 'Si sale agua cada minuto y no entra, en algún momento se acaba. ¿Cuándo?'),
        ], bien: 'Mira qué dominio y qué rango deja eso.' }],
        despues: [{ vamos: 9, otra: 'Como la batería del celular: el dominio es cuánto tiempo dura prendido y el rango, los porcentajes que va mostrando.' }],
      },
      10: { pistas: ['¿Cuántas horas de 6 % caben en el 90 %?', 'Cuando la batería llega a 0 % ya no hay más horas: ahí acaba el dominio.'] },
      11: q('Para f(x) = (x − 1)(x − 5), ¿dónde corta el eje y?', [
        no('En 1 y en 5', 'Esos salen poniendo y = 0: son los cortes con el eje x. Para el eje y, ¿qué letra vale cero?'),
        no('En −4, el punto más bajo', 'El punto más bajo está en x = 3, no sobre el eje y. Pon la entrada que te deja sobre ese eje.'),
        si('En 5, al poner x = 0'),
      ], 'Ahora revisa las opciones con eso.'),
      12: { pistas: ['Calcula g(0) y g(10): son los bordes de lo que sale.', 'Busca también qué x da g igual a cero: 2x − 8 = 0.'] },
      13: { pistas: ['El menor cobro es con 0 km y el mayor con 30 km.', 'El rango va en miles de pesos, no en kilómetros.'] },
      14: q('Una gráfica de barras muestra visitas a una biblioteca de lunes a viernes. ¿Qué es el dominio?', [
        no('Las alturas de las barras', 'Las alturas son lo que salió en cada día. ¿Qué es lo que «entra» en esta gráfica?'),
        si('Los días de lunes a viernes'),
        no('El número total de visitas', 'Eso es una suma de salidas. El dominio es lo que se midió, abajo en el eje.'),
      ], 'Mira cómo se lee.'),
    },
    final: { elige: 'Para cerrar: un ascensor sube 3 m por segundo desde el piso de 0 m, durante 10 s. ¿Cuál es el rango de su altura?', opciones: [
      no('De 0 a 10', 'Eso son los segundos: el dominio. El rango va en metros, lo que sale.'),
      si('De 0 a 30 metros'),
      no('Solo 30 metros', 'Antes de llegar arriba pasa por todas las alturas del camino. ¿Desde dónde arranca?'),
    ], bien: 'Una salida por entrada, dominio lo que entra y rango lo que sale: ya lees cualquier función.' },
    nota: 'Las funciones de los problemas son modelos: valen solo dentro del dominio que tiene sentido en el contexto.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-1.js
// Clase con tutor de icf-ma-datos-1 (tablas, gráficas de barras y de línea, cambio porcentual y torta).
// Antes de cada explicación va una predicción con huevos, lluvias, visitas y cafeterías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-1'] = {
    saludo: 'Hoy vas a leer tablas y gráficas sin dejarte engañar: escala, cambios y tortas. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Hay 12 mangos y se reparten entre 4 personas por igual. ¿Qué signo describe eso?', [
        no('El −, porque se quitan', 'Quitar sería que algunos se van y el resto queda. Aquí todos se entregan en partes iguales.'),
        si('El ÷, porque se reparten'),
        no('El ·, porque son 4 personas', 'El punto repite grupos para juntar más. Aquí se parte un total, no se agranda.'),
      ], 'Mira cada signo.'),
      3: q('En una gráfica de barras, ¿cómo sabes cuánto vale una barra?', [
        no('Por lo ancha que es', 'Todas las barras suelen tener el mismo ancho. ¿Qué cambia de una a otra?'),
        si('Siguiendo su punta hasta el eje'),
        no('Contando las rayas sin mirar los números', 'Si las rayas van de 10 en 10, contar rayas no da el valor. ¿Dónde se ven los números?'),
      ], 'Mira las partes.'),
      4: { antes: [{ solo: 'cero', di: 'Busca en el eje el número de cada dato y lleva la punta de su barra hasta esa altura.' }] },
      5: q('¿Dónde está la piña vendida el martes en una tabla de días y frutas?', [
        no('Al final de la columna de la piña', 'Al final suele ir el total. Busca el día también.'),
        si('Donde se cruzan la fila del martes y la columna de la piña'),
        no('En la primera casilla de la fila del martes', 'Esa casilla es de otra fruta. ¿Qué columna es la de la piña?'),
      ], 'Como un casillero.'),
      7: q('Pintas 10 de 20 casillas. ¿Qué porcentaje es?', [
        no('10 %', 'El porcentaje no es cuántas pintaste: es cuántas de cada 100. ¿Qué parte del total pintaste?'),
        si('50 %'),
        no('20 %', 'Ese es el total, no lo pintado. ¿Pintaste todo, la mitad o poco?'),
      ], 'De cada cien.'),
      8: { antes: [{ solo: 'cero', di: '6 de 20 es lo mismo que cuántas de 100: piensa por cuánto multiplicas 20 para llegar a 100.' }] },
      9: q('Las rayas van de 50 en 50 y una barra llega a la mitad entre 50 y 100. ¿Cuánto vale?', [
        no('55', 'Eso sería si cada raya valiera 10. ¿Cuánto hay entre 50 y 100?'),
        si('75'),
        no('1.5', 'Una raya y media no es el valor: falta multiplicar por lo que vale cada raya.'),
      ], 'Primero, la escala.'),
      11: {
        antes: [{ elige: 'Rayas de 200 en 200. Una barra pasa la raya del 400 y sube tres de cuatro pedazos del hueco. ¿Cuánto vale?', opciones: [
          no('403', 'Cada pedazo no vale 1: hay que repartir el hueco entre 4. ¿Cuánto vale un pedazo?'),
          si('550'),
          no('600', 'Esa sería la raya siguiente. La barra no llega hasta allá.'),
        ], bien: 'Mira los pedazos.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un reloj: entre las 12 y la 1 hay cuatro cuartos de hora. Si la aguja pasó tres, no son las 12:03, son las 12:45.' }],
      },
      12: { pistas: ['Primero cuánto vale un pedazo: divide la escala entre 4.'] },
      13: q('Un eje empieza en 200 y cada raya vale 10. Una barra llega a raya y media. ¿Cuánto vale?', [
        no('15', 'Contaste desde cero, pero el eje no empieza ahí. ¿Cuál es el número de abajo?'),
        si('215'),
        no('201.5', 'Cada raya vale 10, no 1. Raya y media, ¿cuánto suma?'),
      ], 'Mira el piso.'),
      14: { pistas: ['Calcula cuántas rayas hay sobre el piso: lo que falta desde 40 entre 5.'] },
      15: q('La escala va de 100 en 100. ¿Hasta dónde sube la barra de 175?', [
        no('Un cuarto entre 100 y 200', 'Un cuarto del hueco son 25. ¿Cuánto le falta a 100 para llegar a 175?'),
        no('La mitad entre 100 y 200', 'La mitad sería 150. ¿Es eso lo que dice la tabla?'),
        si('Tres cuartos entre 100 y 200'),
      ], 'Al revés: de la tabla a la barra.'),
      16: { pistas: ['Con rayas de 20, un cuarto del hueco son 5. Compara cada punta con la tabla.'] },
      17: q('Una cuerda costaba 30 mil y ahora 21 mil. ¿Cómo se escribe el cambio?', [
        no('+9', 'El precio bajó. ¿Qué signo dice que algo bajó?'),
        si('−9'),
        no('21', 'Ese es el precio nuevo, no el cambio. ¿Cuánto se movió?'),
      ], 'El signo dice hacia dónde.'),
      19: {
        antes: [{ elige: 'Un coro pasa de 8 a 12 estudiantes. ¿Cuánto creció en porcentaje?', opciones: [
          no('4 %', 'Entraron 4 personas, pero el porcentaje compara con lo que había. ¿Qué parte de 8 son 4?'),
          no('33 %', 'Dividiste entre 12, lo de después. ¿Contra qué se mide un cambio?'),
          si('50 %'),
        ], bien: 'Siempre sobre lo de antes.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un sueldo: si te suben 100 mil y ganabas 200 mil, es mucho; si ganabas 2 millones, es poco. Importa de dónde partes.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Saca el 25 % de 40: es la cuarta parte. Súmalo a lo que había y sube la barra hasta ahí.' }] },
      21: q('Había 80 libros prestados y la cifra baja 35 %. ¿Hasta dónde llega la barra nueva?', [
        no('Hasta 28', 'Ese es lo que se fue. La barra muestra lo que queda.'),
        si('Hasta 52'),
        no('Hasta 45', 'Restar 35 trata el porcentaje como libros. ¿Cuánto es el 35 % de 80?'),
      ], 'Mira la barra que baja.'),
      22: { pistas: ['Saca el 10 % de 150 y dóblalo; luego réstalo.'] },
      23: {
        antes: [{ elige: 'Un curso pasa de 300 a 600 y luego vuelve a 300. ¿Los dos porcentajes son iguales?', opciones: [
          no('Sí, 100 % en los dos', 'La diferencia es la misma, pero el «antes» cambia. ¿300 es qué parte de 600?'),
          si('No: sube 100 % y baja 50 %'),
          no('Sí, 50 % en los dos', 'Para el primer cambio, compara 300 con los 300 de antes. ¿Qué parte es?'),
        ], bien: 'Mira cada paso.' }],
        despues: [{ vamos: 23, otra: 'Es como subir y bajar una montaña por la misma escalera: los escalones son los mismos, pero la altura desde donde mides cambia.' }],
      },
      24: { pistas: ['El 60 % se saca de 50, no de 20.'] },
      25: q('Una línea sube de 60 a 90 y luego de 90 a 130. ¿Cuál tramo creció más en porcentaje?', [
        no('El segundo, porque sube 40', 'Subir más unidades no es crecer más en porcentaje. Divide cada subida entre donde empieza.'),
        si('El primero'),
        no('Iguales, porque los dos suben', 'Suben distinto y parten de distinto lugar. Haz las dos divisiones.'),
      ], 'Mira cada tramo.'),
      26: { pistas: ['Solo los tramos que suben: divide cada subida entre su número de partida.'] },
      27: q('¿Cuántos grados mide un cuarto de vuelta?', [
        no('25°', 'El 25 es el porcentaje. La vuelta entera no mide 100 grados. ¿Cuánto mide?'),
        si('90°'),
        no('45°', 'Eso es un octavo. Reparte la vuelta completa en 4.'),
      ], 'La vuelta completa.'),
      28: { antes: [{ solo: 'cero', di: 'Primero mira qué fracción del curso es el grupo del cine. El sector es esa misma fracción de 360°.' }] },
      29: q('En una torta, el 30 % de los datos ocupa un sector de…', [
        no('30°', 'Los grados no son porcentajes. La vuelta mide 360, no 100.'),
        si('108°'),
        no('120°', 'Eso es un tercio de la vuelta. ¿30 % es un tercio?'),
      ], 'Mira cómo se reparte la vuelta.'),
      30: { pistas: ['10 de 50 es el 20 %: ¿cuántos grados son el 10 %?'] },
      31: {
        antes: [{ elige: 'Arroz 100, pasta 70 y sopa 30 personas. ¿Qué sector le toca a la sopa?', opciones: [
          no('30°', 'Ese número son personas, no grados. ¿Qué parte del total son?'),
          si('54°'),
          no('108°', 'Dividiste entre 100 en vez del total. ¿Cuántas personas hay en total?'),
        ], bien: 'Del total a la torta.' }],
        despues: [{ vamos: 31, otra: 'Piensa en repartir una torta de cumpleaños entre todos los invitados: primero cuentas cuántos son, y la tajada de cada grupo es su parte de la torta entera.' }],
      },
      32: { pistas: ['Suma los tres votos; el baile es una parte de ese total.'] },
      33: q('La tabla dice 20, 35 y 30. Una gráfica sube y luego baja, pero empieza en 30. ¿Sirve?', [
        no('Sí: tiene la forma correcta', 'La forma no basta. Compara el primer punto con la tabla.'),
        si('No: empieza en otro valor'),
        no('Sí, si termina en 30', 'Que el final coincida no arregla el comienzo. Revisa cada punto.'),
      ], 'Forma y punto de partida.'),
      35: q('De 50 a 65, ¿cuál es el cambio porcentual?', [
        no('15 %', 'Subieron 15 unidades, pero el porcentaje mira qué parte de 50 son.'),
        si('30 %'),
        no('23 %', 'Dividiste entre 65, lo de después. ¿Cuál es el punto de partida?'),
      ], 'Hay cuatro errores.'),
      37: q('Helados: 30 en abril, 45 en mayo y 36 en junio. ¿Cuál es correcta?', [
        no('Subieron 15 % de abril a mayo', 'Subieron 15 helados. ¿Qué parte de 30 son?'),
        si('Subieron 50 % de abril a mayo'),
        no('De mayo a junio bajaron 25 %', 'Dividiste entre 36. ¿Cuántos había antes de ese cambio?'),
      ], 'Así lo pregunta el examen.'),
      38: { pistas: ['Compara lo que bajó con lo que había el sábado.'] },
    },
    final: { elige: 'Para cerrar: una tienda vendió 40 balones en mayo y 30 en junio. En una torta de las ventas de los dos meses, ¿cuánto mide el sector de junio?', opciones: [
      no('30°', 'Los balones no son grados. ¿Qué parte del total son los de junio?'),
      no('90°, porque bajó 25 %', 'El 25 % es el cambio, no la parte del total. La torta reparte el total de los dos meses.'),
      si('Unos 154°'),
    ], bien: 'Escala, cambios sobre lo de antes y partes de 360°: ya lees cualquier gráfica.' },
    nota: 'En el cierre el sector de junio es 30 de 70 de la vuelta, unos 154.3°: se redondea.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-2.js
// Clase con tutor de icf-ma-datos-2 (promedio, mediana, moda, dato que falta, notas con peso y grupos de distinto tamaño).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-2'] = {
    saludo: 'Hoy vas a entender qué dice de verdad un promedio, cuándo conviene más el dato del centro y cómo se saca una nota con porcentajes. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una niña leyó 8, 6 y 10 páginas en tres noches. ¿Cuántos datos hay en esa lista?', [
        no('24', 'Eso sale al juntar las páginas. La pregunta es cuántos números anotó, no cuánto suman.'),
        si('3'),
        no('10', 'Ese es el dato más grande. Cuenta cuántos números hay, uno por noche.'),
      ], 'Contar y sumar son cosas distintas. Mira.'),
      3: q('Tres amigos tienen 5, 1 y 3 panes. Si juntan todo y lo reparten parejo, ¿cuántos le tocan a cada uno?', [
        no('9', 'Eso es lo que hay entre todos. Ahora repártelo: ¿cuántos amigos son?'),
        no('1', 'Ese es el que menos tiene. Si el que tiene 5 le pasa algo, ¿sube o baja?'),
        si('3'),
      ], 'Juntar y repartir: eso es todo el promedio.'),
      4: { antes: [{ solo: 'cero', di: 'Primero junta todos los dulces en una sola pila. Después parte esa pila en tantos montones iguales como hermanos haya.' }] },
      5: q('Ana tiene 2 láminas, Bea 11 y Ciro 5. Si quedan todos iguales, ¿quién tiene que dar láminas?', [
        no('Ana', 'Ana es la que menos tiene. ¿Puede dar algo quien está por debajo de lo justo?'),
        si('Bea'),
        no('Nadie: ya están parejos', 'Mira las tres cantidades: ¿se parecen? Una está muy por encima de las otras.'),
      ], 'Lo que sobra arriba llena lo que falta abajo.'),
      7: {
        antes: [{ elige: 'Cestas con 12, 4, 10 y 6 naranjas. Si pones la línea en 6, ¿qué pasa?', opciones: [
          no('Sobra lo mismo que falta', 'Mira cuánto queda por encima de 6 en las cestas de 12 y 10, y cuánto falta en la de 4.'),
          si('Sobra mucho más de lo que falta'),
          no('Falta más de lo que sobra', 'Solo la cesta de 4 queda por debajo de 6, y por poco. ¿Y las de arriba?'),
        ], bien: 'Entonces la línea está muy baja. Mira cómo se busca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en llenar con agua varios vasos conectados por abajo: el agua pasa de los altos a los bajos hasta quedar a la misma altura. Esa altura es el promedio.' }],
      },
      8: { pistas: ['Vuelve a sumar los cuatro datos tú mismo.', 'Si la suma escrita no es la tuya, todo lo que sigue sale corrido.'] },
      9: {
        antes: [{ elige: 'Cuatro datos deben tener promedio 12. ¿Cuánto deben sumar entre todos?', opciones: [
          no('12', 'Ese es lo que le toca a cada uno. Si a cada uno de los cuatro le tocan 12, ¿cuánto había en la pila?'),
          no('16', 'Sumar 12 y 4 no reparte nada. Piensa al revés: ¿qué número, partido en 4, da 12?'),
          si('48'),
        ], bien: 'Con ese total se encuentra el dato que falta.' }],
        despues: [{ vamos: 9, otra: 'Es como una vaca entre amigos: si cada uno de cuatro debe poner 12, la vaca es de 48. Lo que no han puesto los tres primeros lo pone el cuarto.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos pasos: primero cuánto deben sumar las cinco partidas; después réstale lo que ya hay.' }], pistas: ['Cinco partidas con promedio 18: ¿cuánto suman?', 'Suma las cuatro que ya jugó y mira cuánto le falta a ese total.'] },
      11: q('Datos que llegaron así: 14, 9, 21 y 9. Al ordenarlos, ¿qué haces con el 9 repetido?', [
        no('Lo escribo una sola vez', 'Si borras uno, la lista queda con 3 datos. ¿Cuántos había al principio?'),
        si('Lo escribo dos veces, juntos al principio'),
        no('Pongo uno al principio y otro al final', 'Ordenar es de menor a mayor. ¿El segundo 9 es más grande que el 21?'),
      ]),
      13: q('Cinco datos revueltos. Para hallar el del centro, ¿qué haces primero?', [
        no('Tomo el que está en el medio tal como vienen', 'Revueltos, el del medio es cualquiera. ¿Qué tendría que pasar para que «el centro» signifique algo?'),
        si('Los ordeno de menor a mayor'),
        no('Los sumo y divido', 'Eso da otro resumen, el promedio. Aquí se busca un dato de la lista, no una cuenta.'),
      ], 'Ese dato del centro tiene nombre.'),
      15: q('Bolsas: 38, 25, 41, 25 y 33. ¿Cuál crees que es la mediana?', [
        no('41', 'Ese está en el medio de la lista revuelta. ¿Qué paso te saltaste?'),
        no('25', 'Esa es la que más se repite. La mediana deja la misma cantidad de datos a cada lado.'),
        si('33'),
      ], 'Mira cómo se tachan las puntas.'),
      17: {
        antes: [{ elige: 'Seis datos ordenados: 4, 4, 6, 9, 12, 13. ¿Dónde queda la mediana?', opciones: [
          no('En 6', 'Con seis datos, el 6 deja dos a la izquierda y tres a la derecha. ¿Está en el centro?'),
          si('A mitad de camino entre 6 y 9'),
          no('En 4, que se repite', 'El que más se repite es otro resumen. La mediana mira el centro de la fila.'),
        ], bien: 'Con cantidad par hay dos en el centro. Mira qué se hace.' }],
        despues: [{ vamos: 17, otra: 'Si dos amigos viven en las casas 6 y 9 de una calle y quieren verse a mitad de camino, se encuentran en el punto que queda a la misma distancia de los dos.' }],
      },
      18: { pistas: ['Primero el promedio: suma los seis y reparte.', 'Para la mediana ordena: con seis datos hay dos en el centro.'] },
      19: q('El 30 % de algo, escrito como decimal, es…', [
        no('30', 'Treinta de cada cien no es treinta enteros. ¿Qué parte de uno es?'),
        no('3.0', 'Eso sería tres veces el entero completo. El 30 % es menos de la mitad.'),
        si('0.3'),
      ], 'Con ese decimal se calcula cuánto aporta una nota.'),
      21: {
        antes: [{ elige: 'Cinco sueldos de 2 millones. Uno sube a 22. ¿Qué le pasa a la mediana?', opciones: [
          no('Sube mucho, como el promedio', 'La mediana mira el dato del centro. Después de ordenar, ¿cuál queda en el medio?'),
          si('Se queda en 2'),
          no('Baja', 'Ningún sueldo bajó. ¿Cómo podría bajar el del centro?'),
        ], bien: 'El promedio, en cambio, sí se mueve. Mira cuánto.' }],
        despues: [{ vamos: 21, otra: 'Si un jugador de baloncesto entra a un salón de primaria, la estatura promedio sube bastante. Pero el niño del medio de la fila sigue siendo el mismo.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cada nota aporta su peso por la nota. Aquí el 70 % es mucho más que el 30 %, así que la definitiva queda más cerca de una de las dos.' }] },
      24: q('En 4, 4, 4, 9, 14 un 4 se copió como 44. ¿Cuál resumen NO cambia?', [
        no('El promedio', 'El promedio usa la suma de todos. Si un dato sube 40, ¿la suma queda igual?'),
        no('La mediana', 'Ordena la lista nueva y mira quién queda en el centro. ¿Sigue siendo el mismo?'),
        si('La moda'),
      ], 'Revisemos uno por uno.'),
      26: q('Un curso de 10 promedia 4.0 y otro de 30 promedia 3.0. Juntos, el promedio queda…', [
        no('En 3.5, justo en la mitad', 'Eso trata igual a 10 estudiantes que a 30. ¿Qué grupo tiene más votos?'),
        si('Más cerca de 3.0'),
        no('Más cerca de 4.0', 'El 4.0 lo sacan solo 10. ¿Cuántos sacaron alrededor de 3.0?'),
      ], 'Mira la cuenta completa.'),
      28: q('Seis viajes: 25, 40, 25, 30, 25 y 35 minutos. ¿Qué renglón va primero en la solución?', [
        no('La media', 'La media no necesita orden, pero la mediana sí. ¿Qué te ahorra trabajo si va de primero?'),
        si('La lista ordenada'),
        no('La moda', 'La moda se ve mejor con los repetidos juntos. ¿Qué tienes que hacer para juntarlos?'),
      ]),
      29: { pistas: ['Suma los ocho y divide entre 8.', 'Ocho datos: el centro está entre el cuarto y el quinto. Cuenta con el dedo.'] },
      30: q('Notas 3.0, 4.0 y 4.4 con pesos 20 %, 30 % y 50 %. Ya tienes los aportes. ¿Qué haces con ellos?', [
        no('Los sumo y divido entre 3', 'Los pesos ya repartieron. Si divides otra vez, ¿la nota quedaría entre las notas o muy abajo?'),
        si('Solo los sumo'),
        no('Los multiplico entre sí', 'Multiplicar 0.6, 1.2 y 2.2 da un número muy pequeño. ¿Tendría sentido como nota?'),
      ], 'Mira los cuatro errores más comunes.'),
      31: { pistas: ['Escribe 60 % y 40 % como decimales y multiplica cada uno por su nota.', 'Junta los dos aportes. La nota debe quedar entre 2.5 y 4.5.'] },
      32: q('Goles: 2, 0, 3, 0 y 5. Luis dice que el promedio es más de 3. Antes de mirar las opciones, ¿cuánto da el promedio?', [
        no('Más de 3, si no cuento los ceros', 'Un partido en cero también se jugó. ¿Entre cuántos partidos se reparten los goles?'),
        si('2'),
        no('0, que es la moda', 'La moda es el que más se repite. El promedio es juntar y repartir.'),
      ], 'Con tu cuenta en la mano, las opciones se caen solas.'),
    },
    final: { elige: 'Para cerrar: en un barrio casi todos ganan poco y una familia gana muchísimo. ¿Qué resumen describe mejor a la mayoría?', opciones: [
      no('El promedio', 'Recuerda el sueldo de 22: un dato enorme jala una de las dos medidas. ¿Cuál?'),
      si('La mediana'),
      no('La suma de todos', 'La suma dice cuánto hay en total, no cómo le va a una familia típica.'),
    ], bien: 'Juntar y repartir, el centro de la fila y los pesos: ya lees un resumen de datos.' },
    nota: 'Los datos son pequeños para que las cuentas salgan exactas. En la vida real se usan más datos y calculadora, pero las ideas son las mismas.',
  };
})();
;
//#archivo js/tutor-icf-ma-datos-3.js
// Clase con tutor de icf-ma-datos-3 (gráficas que engañan, porcentajes entre grupos de distinto tamaño, muestras y conclusiones).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-3'] = {
    saludo: 'Hoy vas a aprender a no dejarte engañar: por una gráfica mal dibujada, por grupos de distinto tamaño o por una encuesta cargada. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('El puesto A vendió 30 panes y el B, 36. ¿Cuántos panes más vendió B?', [
        no('66', 'Eso es lo que vendieron entre los dos. «Cuántos más» pregunta por la diferencia.'),
        si('6'),
        no('1.2', 'Ese número dice cuántas veces cabe 30 en 36, no cuántos panes de más hay.'),
      ], 'Cada pregunta de comparar tiene su signo. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Recuerda: «menos» da la diferencia, «entre» dice cuántas veces cabe uno en otro y «el doble» es multiplicar por 2.' }] },
      3: q('En una gráfica con el eje desde 0, la barra A vale 20 y la B vale 40. ¿Cómo se ve B?', [
        no('Un poquito más alta', 'Con el eje desde cero, cada barra mide justo su número. ¿Cuántas veces cabe 20 en 40?'),
        si('El doble de alta'),
        no('Cuatro veces más alta', 'Mira los números, no adivines: 40 comparado con 20.'),
      ], 'Con piso en cero, el dibujo dice la verdad.'),
      5: q('Quieres saber si una sopa está bien de sal. ¿Qué haces?', [
        no('Me la tomo toda', 'Así sí sabrías, pero no quedaría sopa. ¿Hace falta tanto?'),
        si('La revuelvo y pruebo una cucharada'),
        no('Pruebo del fondo sin revolver', 'Si la sal se fue al fondo, ¿esa cucharada sabría como el resto de la olla?'),
      ], 'Esa cucharada tiene nombre en estadística.'),
      7: q('Dos barras: la segunda se ve el doble de alta, pero el eje empieza en 50. ¿Qué puede estar pasando?', [
        no('La segunda de verdad es el doble', 'Si el eje no arranca en cero, falta un pedazo de cada barra. ¿Se compara igual?'),
        si('Puede que casi sean iguales'),
        no('La primera es en realidad la mayor', 'La más alta sigue siendo la mayor. Lo que puede engañar es cuánto mayor.'),
      ], 'Mira qué pasa al bajar el eje a cero.'),
      9: {
        antes: [{ elige: 'Dos canchas con 90 y 96 horas. Si subes el piso del eje a 88, ¿cómo se verá B frente a A?', opciones: [
          no('Casi iguales', 'Al subir el piso, de cada barra solo se ve lo que pasa de 88. ¿Cuánto sobresale cada una?'),
          no('Un poco más alta', 'Calcula: 90 menos 88 y 96 menos 88. Compara esos dos pedacitos.'),
          si('Cuatro veces más alta'),
        ], bien: 'Y los datos no cambiaron. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como medir a dos personas desde la cintura: una de 1.70 y otra de 1.76 parecen muy distintas si solo miras lo que sobresale de la mesa.' }],
      },
      10: { pistas: ['Lo que se ve de cada barra es su dato menos el piso.', 'Busca un piso donde lo que sobresale de B sea cinco veces lo que sobresale de A.'] },
      11: q('A vendió 80 y B vendió 92. ¿Qué porcentaje más vendió B que A?', [
        no('12 %', 'El 12 son camisetas, no porcentaje. ¿Sobre cuánto hay que comparar esas 12?'),
        si('15 %'),
        no('Unas 7 veces más', 'Esa es la impresión del dibujo cortado. Con los números reales, ¿B vende siete veces lo de A?'),
      ], 'Y hay que dividir entre el correcto. Mira.'),
      13: q('9 de 25 estudiantes llevan almuerzo. ¿Qué porcentaje es?', [
        no('9 %', 'Nueve sería de cada 100. Aquí son de cada 25: ¿cuántas veces cabe 25 en 100?'),
        no('25 %', 'Ese es el total del grupo. La pregunta es qué parte son los 9.'),
        si('36 %'),
      ], 'Hay dos caminos para llegar ahí.'),
      15: {
        antes: [{ elige: 'En el curso A aprobaron 30 de 50 y en el B, 40 de 80. ¿Cuál tiene mejor resultado?', opciones: [
          no('El B, porque aprobaron más', 'El B también tiene más estudiantes. ¿Qué parte de cada curso aprobó?'),
          si('El A'),
          no('Están iguales', 'Calcula qué parte es 30 de 50 y qué parte es 40 de 80. ¿Dan lo mismo?'),
        ], bien: 'Contar no basta. Mira los porcentajes.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos pizzas: una de 8 porciones y otra de 12. Comerte 6 de la grande no es lo mismo que 6 de la pequeña. Importa la parte, no solo el número.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Para cada equipo: partidos ganados entre partidos jugados, y por 100. Cada uno con su propio total.' }] },
      17: q('La meta es «70 % o más». Un equipo tiene exactamente 70 %. ¿Llega?', [
        no('No, tiene que pasarlo', '«O más» quiere decir que también vale lo justo. ¿El 70 está incluido?'),
        si('Sí, entra'),
        no('Depende de cuántos intentos haya', 'El porcentaje ya tiene en cuenta los intentos. Solo hay que compararlo con la meta.'),
      ], 'Ahora cada equipo con su cuenta.'),
      18: { pistas: ['Para 9 de 20 y 10 de 25, lleva cada uno a un total de 100.', 'El 40 justo también entra.'] },
      19: q('En A, 14 de 35 van en bici. B tiene 60 personas. Para la misma proporción, ¿cuántos van en bici en B?', [
        no('39, porque B tiene 25 más', 'Sumar lo mismo cambia la parte. ¿Qué parte de B serían 39?'),
        si('24'),
        no('14, los mismos', 'Catorce de 60 es una parte mucho más pequeña que 14 de 35. ¿Se mantiene la proporción?'),
      ], 'Mira cómo se pasa el porcentaje.'),
      20: { pistas: ['Primero saca qué porcentaje es 21 de 28.', 'Aplica ese mismo porcentaje a los 40 de B.'] },
      21: q('Quieres saber si la gente del pueblo hace deporte. ¿Dónde preguntas?', [
        no('En el gimnasio', 'Allí casi todos hacen deporte. ¿Se parece esa gente a todo el pueblo?'),
        si('A personas sorteadas en todos los barrios'),
        no('Por una línea a la que llama quien quiera', 'Llamarían sobre todo los que tienen algo que decir del tema. ¿Eso es todo el pueblo?'),
      ], 'Una muestra sirve si cualquiera podía salir.'),
      23: {
        antes: [{ elige: 'Un municipio tiene 50 % en el centro, 35 % en la ladera y 15 % en la vereda. Para una muestra de 60, ¿cuántos del centro?', opciones: [
          no('20, un tercio de cada zona', 'Repartir igual daría a la vereda tanto peso como al centro. ¿Viven igual de personas en cada zona?'),
          si('30'),
          no('50', 'El 50 es un porcentaje, no personas. ¿Cuánto es la mitad de 60?'),
        ], bien: 'La muestra copia la mezcla del municipio.' }],
        despues: [{ vamos: 23, otra: 'Como una ensalada de frutas en vaso pequeño: si la olla tiene mitad mango, el vaso también debe llevar mitad mango, no una cucharada de cada fruta.' }],
      },
      24: { pistas: ['Saca el 10 % de 80 y úsalo para armar los demás.', 'Revisa al final que las tres barras sumen 80.'] },
      25: q('De 50 hogares sorteados, 15 tienen perro. El pueblo tiene 2 000 hogares. ¿Qué se puede decir?', [
        no('Exactamente 15 hogares del pueblo tienen perro', 'Esos 15 son solo los visitados. ¿Y los 1 950 hogares que nadie visitó?'),
        si('Que unos 600 hogares tienen perro'),
        no('Nada: la muestra es muy pequeña', 'Si fue por sorteo, una muestra pequeña sí sirve para estimar. ¿Qué parte de la muestra tiene perro?'),
      ], 'Es una estimación. Mira por qué.'),
      26: { antes: [{ solo: 'cero', di: 'Dos pasos: qué porcentaje de los 200 monta en bici, y ese mismo porcentaje de los 30 000.' }] },
      27: q('En un club de lectura, 36 de 40 dicen que les gusta leer. ¿Qué se concluye del municipio?', [
        no('Que al 90 % del municipio le gusta leer', 'La cuenta está bien, pero ¿quién va a un club de lectura? ¿Se parece a todo el municipio?'),
        no('Que a muy poca gente le gusta leer', 'Los datos no dicen eso tampoco. Lo que falla es a quién se preguntó.'),
        si('Casi nada: la muestra está cargada'),
      ], 'La cuenta y la conclusión se revisan por separado.'),
      29: q('Taller A: 28 aprobados de 35. Taller B: 33 de 60. ¿Cuál tiene mejor resultado?', [
        no('El B, porque 33 es más que 28', 'El B tiene casi el doble de estudiantes. ¿Qué parte de cada uno aprobó?'),
        si('El A'),
        no('No se puede saber', 'Sí se puede: divide cada uno entre su propio total.'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      31: {
        antes: [{ elige: 'Se preguntó por una ciclovía a 120 personas en una tienda de bicicletas. ¿Por qué no sirve para el municipio?', opciones: [
          no('Porque 120 personas son muy pocas', 'Pocas bien sorteadas sí sirven. ¿Qué tienen en común las que estaban en esa tienda?'),
          si('Porque solo entró gente que ya usa bicicleta'),
          no('Porque las ciclovías son caras', 'Puede ser, pero eso no habla de la muestra. La pregunta es por qué falla la encuesta.'),
        ], bien: 'Mira cómo se descartan las otras opciones.' }],
        despues: [{ vamos: 31, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: casi todos dirán que sí, porque solo entran los que ya lo comen.' }],
      },
      32: { pistas: ['Piensa quién nunca podría salir en esa muestra.', 'Un banco no tiene obreros, vendedores ni estudiantes que trabajan.'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «nuestros clientes ahorran el doble», con un eje que empieza en 90 y una encuesta a 15 clientes contentos. ¿Qué revisas?', opciones: [
      no('Solo que la cuenta esté bien', 'La cuenta puede estar bien y el dibujo o la muestra engañar. ¿Qué más viste hoy?'),
      si('El piso del eje y a quién se preguntó'),
      no('Que la gráfica sea bonita', 'Bonita no es lo mismo que honesta. ¿Dónde empieza el eje y quiénes respondieron?'),
    ], bien: 'Piso del eje, porcentajes y muestras: ya lees datos sin dejarte engañar.' },
    nota: 'Una buena muestra da una estimación, no un número exacto. Aquí no se calcula el margen de error, que se ve en cursos más avanzados.',
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-1.js
// Clase con tutor de icf-ma-dispersion-1 (dispersión: desviación, rango, varianza y desviación estándar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-1'] = {
    saludo: 'Hoy vas a medir qué tan regados están unos datos. Dos grupos pueden tener el mismo promedio y ser muy distintos. Yo pregunto y tú pruebas con las flechas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Cuatro amigos ahorraron 2, 4, 6 y 8 mil. Si juntan todo y lo reparten igual, ¿cuánto le toca a cada uno?', [
        no('6 mil', 'Ese es uno de los datos, no el reparto. Suma todo y parte entre cuatro.'),
        si('5 mil'),
        no('20 mil', 'Eso es lo que juntan entre todos. Falta repartirlo entre los cuatro.'),
      ], 'Ahora mira qué tan lejos queda cada uno.'),
      2: { antes: [{ solo: 'cero', di: 'El rango es el dato mayor menos el menor. Para que sea 8, las flechas de los extremos tienen que quedar a 8 de distancia, sin mover el promedio.' }] },
      3: q('Los grupos 4, 5, 6 y 1, 5, 9 tienen el mismo promedio. ¿Son iguales?', [
        no('Sí: si el promedio es igual, son iguales', 'Dos cursos con promedio 3.5 pueden tener uno todos en 3.5 y otro mitad en 1 y mitad en 6. ¿Se parecen?'),
        si('No: el segundo está más regado'),
        no('No: el segundo tiene mayor promedio', 'Saca los dos promedios: 15 entre 3 en cada caso. Lo distinto no es el centro.'),
      ], 'Mira cómo se separan.'),
      4: { pistas: ['La línea va en el promedio: suma los cuatro datos y parte entre cuatro.', 'Las distancias de la izquierda y las de la derecha deben compensarse.'] },
      5: {
        antes: [{ elige: 'Datos 4, 6 y 8, con promedio 6. Si sumas sus desviaciones, −2, 0 y 2, ¿qué sale?', opciones: [
          no('4', 'Sumaste solo las distancias, sin signo. Con signo, las de abajo restan.'),
          si('Cero'),
          no('6, el promedio', 'El promedio es el centro, no la suma de las desviaciones. Suma −2, 0 y 2.'),
        ], bien: 'Por eso hace falta otro truco. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar deudas y ahorros: se cancelan. Si elevas al cuadrado, una deuda también cuenta como distancia, y ya no se borran.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Con dos flechas a la misma distancia del 6, las dos desviaciones al cuadrado valen lo mismo. Busca una distancia cuyo cuadrado sea 9.' }],
        pistas: ['Si las dos están a d del 6, la varianza es d al cuadrado.', '¿Qué número al cuadrado da 9?'] },
      7: q('Todos los tiempos de una carrera suben 4 segundos. ¿Qué le pasa a la desviación estándar?', [
        no('Sube 4', 'Si todos se corren juntos, como una fila que avanza un paso, ¿se separan entre sí?'),
        si('No cambia'),
        no('Se multiplica por 4', 'Sumar no es multiplicar. Al sumar, todos avanzan lo mismo y las distancias entre ellos se quedan.'),
      ], 'Mira qué la cambia y qué no.'),
      8: { pistas: ['Las dos máquinas tienen el mismo promedio: eso no decide.', '¿Cuál deja las botellas más parecidas entre sí?'] },
      9: {
        antes: [{ elige: 'Dos grupos van de 2 a 8, con promedio 5. En A, tres datos están en 5; en B, cuatro están a 3 de distancia. ¿Cuál está más disperso?', opciones: [
          no('Ninguno: tienen el mismo rango', 'El rango solo mira el más bajo y el más alto. ¿Qué pasa con los datos de adentro?'),
          no('El grupo A', 'En A casi todos están justo en el promedio. ¿Eso es estar regado?'),
          si('El grupo B'),
        ], bien: 'Mira por qué el rango engaña.' }],
        despues: [{ vamos: 9, otra: 'Es como medir un barrio solo por su casa más alta y la más baja: no sabes si las demás son todas iguales o muy distintas.' }],
      },
      10: { pistas: ['Los tres tienen promedio 7: compara qué tan lejos quedan los datos.', 'Dos datos muy lejos pesan mucho al elevar al cuadrado.'] },
      11: q('Juan y Pedro tienen el mismo promedio en 100 m. Juan tiene menor desviación. ¿Qué dice eso?', [
        no('Que Juan es más rápido', 'Con el mismo promedio, ninguno corre más rápido en general. ¿Qué mide la desviación?'),
        si('Que los tiempos de Juan son más parejos'),
        no('Que Juan corrió más carreras', 'La desviación no cuenta carreras: mide qué tan distintos son los tiempos entre sí.'),
      ], 'Ahora revisa cada opción.'),
      12: { pistas: ['Las dos venden lo mismo en promedio.', 'La desviación dice cuánto cambian las ventas de un día a otro.'] },
      13: { pistas: ['La desviación es la raíz de la varianza.', 'Sumar 4 a todos los corre juntos: ¿se separan?'] },
      14: q('Seis tiros caen cerca de 5 y uno muy lejos, en 20. ¿Cuál medida se mueve menos?', [
        no('El promedio', 'El promedio usa el valor de todos: un 20 lo jala hacia arriba. ¿Cuál solo mira la posición?'),
        si('La mediana'),
        no('Las dos se mueven igual', 'Una usa el tamaño de los datos y otra solo su orden. ¿Cuál le importa qué tan lejos está el raro?'),
      ], 'Mira por qué.'),
    },
    final: { elige: 'Para cerrar: dos termómetros marcan en promedio 20 °C; uno tiene desviación 0.5 y el otro 3. ¿Cuál es más confiable para un laboratorio?', opciones: [
      no('El de desviación 3: mide más temperaturas', 'Variar más no es medir más. Si la temperatura no cambia, ¿quieres que el aparato salte mucho?'),
      si('El de desviación 0.5'),
      no('Da igual: tienen el mismo promedio', 'El promedio coincide, pero uno da lecturas más parecidas entre sí. Eso es lo que importa aquí.'),
    ], bien: 'La dispersión mide qué tan lejos del promedio quedan los datos: menor desviación es más parejo.' },
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-2.js
// Clase con tutor de icf-ma-dispersion-2 (mediana, cuartiles, diagrama de caja y percentiles).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-2'] = {
    saludo: 'Hoy vas a ordenar datos y partirlos en pedazos iguales: así salen la mediana, la caja y los percentiles. Yo pregunto y tú mueves los cortes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Siete tiempos de llegada vienen en desorden. Para hallar el del medio, ¿qué haces primero?', [
        no('Tomar el cuarto de la lista tal como viene', 'En desorden, el cuarto de la lista puede ser el más grande. ¿El «medio» de qué?'),
        si('Ordenarlos de menor a mayor'),
        no('Sumarlos y dividir entre siete', 'Eso da el promedio, que es otra medida. El del medio necesita una fila.'),
      ], 'Mira cómo queda la fila.'),
      1: q('Ya tienes la mediana de unos datos ordenados. ¿Cómo partirías cada mitad otra vez?', [
        no('Con el promedio de cada mitad', 'Aquí todo se hace por posiciones, como con la mediana. ¿Qué buscabas en la fila?'),
        si('Buscando el del medio de cada mitad'),
        no('Dividiendo el mayor entre cuatro', 'Eso parte un número, no los datos. Se buscan cortes que dejen igual cantidad de datos.'),
      ], 'Esos cortes son los cuartiles.'),
      3: {
        antes: [{ elige: 'De 200 personas, 150 sacaron menos que Ana en una prueba. ¿En qué percentil está?', opciones: [
          no('En el 150', 'El percentil es un porcentaje, y no hay porcentajes mayores que 100. Compara 150 con el total.'),
          si('En el 75'),
          no('En el 25', 'Ese sería el porcentaje de los que no quedaron por debajo. El percentil cuenta los de abajo.'),
        ], bien: 'Mira qué significa.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fila para entrar al cine, ordenada de menor a mayor estatura: el percentil dice qué parte de la fila queda detrás de ti, no cuánto mides.' }],
      },
      4: { pistas: ['Cuenta cuántas cajas hay y saca el 85 % de ese número.', 'La compuerta debe dejar antes de ella esa cantidad de cajas.'] },
      5: q('En un diagrama de caja, ¿qué parte de los datos queda dentro de la caja?', [
        no('Todos los datos', 'Los bigotes salen de la caja hasta el mínimo y el máximo. ¿Hay datos ahí afuera?'),
        si('La mitad central'),
        no('Una cuarta parte', 'La caja tiene adentro la mediana y un cuarto a cada lado de ella. Cuenta los dos.'),
      ], 'Mira los cuatro tramos.'),
      6: { antes: [{ solo: 'cero', di: 'Con once datos, la mediana es el sexto. Quedan cinco a cada lado: el del medio de cada grupo de cinco es un cuartil.' }],
        pistas: ['Separa los cinco datos de la izquierda del 9: ¿cuál queda en el centro?', 'Haz lo mismo con los cinco de la derecha.'] },
      7: {
        antes: [{ elige: 'Datos en orden: 2, 3, 5, 6, 9, 11, 14. ¿Cuál es Q1, el medio de la mitad de abajo?', opciones: [
          no('5', 'Ese es el último de la mitad de abajo, pegado a la mediana. Busca el del centro de ese grupo de tres.'),
          si('3'),
          no('2', 'Ese es el mínimo, la punta del bigote. El cuartil está más adentro.'),
        ], bien: 'Mira la caja completa.' }],
        despues: [{ vamos: 7, otra: 'Es como partir una barra de chocolate en dos y luego cada mitad en dos: no importa el peso de cada pedazo, sino que haya cuatro partes con la misma cantidad.' }],
      },
      8: { pistas: ['El promedio usa el total: ¿cuánto deben sumar cinco datos para dar 9 de promedio?', 'Mira la mediana mientras arrastras: solo le importa el orden.'] },
      9: q('Dos cajas: la de B es mucho más larga que la de A. ¿Qué indica eso?', [
        no('Que B tiene más datos', 'Cada caja tiene un cuarto de sus datos en cada tramo, sean pocos o muchos. ¿Qué cambia si se estira?'),
        si('Que los datos de B están más regados'),
        no('Que B tiene mayor promedio', 'La caja muestra mediana y cuartiles, no el promedio. Y el largo no dice dónde está el centro.'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['20 y 30 son el primer y el tercer cuartil.', '¿Cuántos cuartos de los datos hay entre esos dos cortes?'] },
      11: q('Sara quedó en el percentil 90 de 400 estudiantes. ¿Qué quiere decir?', [
        no('Que sacó 90 puntos', 'El percentil no es una nota. Alguien con 40 puntos puede estar en el percentil 90 si la prueba fue difícil.'),
        no('Que acertó el 90 % de las preguntas', 'No habla de sus preguntas sino de los demás. ¿Con quién se compara?'),
        si('Que el 90 % de los estudiantes quedó por debajo'),
      ], 'Ahora cuenta cuántos son.'),
      12: { pistas: ['El percentil cuenta los de abajo.', 'Saca el 60 % de 250.'] },
      13: { pistas: ['Con la caja ves el largo, pero no el promedio ni cuántos datos hay.', 'Descarta lo que la caja no puede decir.'] },
      14: q('Mides el largo y el peso de cada pieza. ¿Cómo mirarías las dos medidas a la vez?', [
        no('Con una caja para las dos', 'Una caja resume una sola medida. Con dos medidas por pieza, ¿cómo pones una pieza?'),
        si('Un punto por pieza: largo en un eje y peso en el otro'),
        no('Sumando el largo y el peso', 'Se mezclarían centímetros con gramos. Cada medida va por su lado.'),
      ], 'Mira lo que viene.'),
    },
    final: { elige: 'Para cerrar: en un curso de 40, Leo quedó en el percentil 25 de estatura. ¿Qué es cierto?', opciones: [
      no('Mide 25 cm más que el promedio', 'El percentil no da centímetros. Cuenta personas en la fila.'),
      si('Unas 10 personas miden menos que él'),
      no('Es de los más altos del curso', 'El 25 % por debajo es poco. ¿Dónde queda él en la fila?'),
    ], bien: 'Ordenar, buscar el medio y partir en cuartos: el percentil es un lugar en la fila, no una nota.' },
  };
})();
;
//#archivo js/tutor-icf-ma-dispersion-3.js
// Clase con tutor de icf-ma-dispersion-3 (diagrama de dispersión, correlación y por qué no es causa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-3'] = {
    saludo: 'Hoy vas a mirar dos medidas a la vez: horas de estudio y puntaje, paraguas y choques. Vas a saber si van juntas, qué tan fuerte, y por qué eso no prueba una causa.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Ana estudió 2 horas y sacó 40 puntos. En un plano con horas abajo y puntaje arriba, ¿dónde va su punto?', [
        no('En (40, 2)', 'El primer número va en el eje de abajo. ¿Qué pusimos abajo: horas o puntaje?'),
        si('En (2, 40)'),
        no('En 42, sumando', 'Sumar horas con puntos mezcla cosas distintas. Cada dato va en su propio eje.'),
      ], 'Mira cómo aparece la nube.'),
      1: q('Una recta que baja de izquierda a derecha, ¿qué pendiente tiene?', [
        no('Positiva', 'Positiva es cuando al avanzar a la derecha se sube. ¿Esta sube?'),
        si('Negativa'),
        no('Cero', 'Pendiente cero es una recta plana, sin subir ni bajar. Esta sí cambia.'),
      ], 'Ahora piensa en una nube con esa forma.'),
      3: q('En una nube, los puntos bajan de izquierda a derecha. ¿Qué tipo de relación hay?', [
        no('Positiva', 'Positiva sería que al crecer una, crece la otra. Aquí, al crecer una, ¿qué hace la otra?'),
        no('Ninguna', 'Si no hubiera relación, la nube no tendría rumbo. Esta sí lo tiene.'),
        si('Negativa'),
      ], 'Mira la línea de tendencia.'),
      4: { pistas: ['r negativo: más minutos jugados, menos energía.', 'Para acercarte a −1, la nube debe pegarse a una recta que baja.'] },
      5: {
        antes: [{ elige: '¿Cuál relación es más fuerte: r = −0.9 o r = 0.5?', opciones: [
          no('r = 0.5, porque es positivo', 'El signo dice hacia dónde va la nube, no qué tan apretada está. Mira la distancia a los extremos.'),
          si('r = −0.9'),
          no('Ninguna: los signos no se pueden comparar', 'Sí se puede: la fuerza es qué tan cerca está de 1 o de −1, sin importar el lado.'),
        ], bien: 'Mira nubes de distinta fuerza.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una fila de hormigas: si van en línea perfecta, la relación es fuerte; si caminan desordenadas pero en el mismo sentido, es débil.' }],
      },
      6: { pistas: ['r = 1 pide todos los puntos sobre la recta y subiendo.', 'Sigue apretando la nube hasta que no quede ningún punto suelto.'] },
      7: {
        antes: [{ elige: 'Los días con más paraguas en la calle hay más choques. ¿Los paraguas causan choques?', opciones: [
          no('Sí: los datos lo muestran', 'Los datos muestran que van juntos. ¿Un paraguas puede chocar un carro?'),
          si('No: la lluvia aumenta las dos cosas'),
          no('Sí: los paraguas tapan la vista', 'Puede sonar posible, pero ¿qué otra cosa hay esos días que también aumenta los choques?'),
        ], bien: 'Mira cómo se descubre.' }],
        despues: [{ vamos: 7, otra: 'Es como notar que quien lleva bufanda tose más: la bufanda no da tos, el frío trae las dos.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Cuando dos cosas suben juntas, busca una **tercera** que las empuje a las dos.' }] },
      9: q('En una nube que sube aparece un punto raro: mucho estudio y poco puntaje. ¿Qué le pasa a la correlación?', [
        no('Se vuelve negativa', 'Un solo punto no voltea toda la nube. Los demás siguen subiendo.'),
        si('Se debilita, pero sigue positiva'),
        no('No cambia nada', 'Ese punto queda lejos de la tendencia. ¿La nube sigue igual de apretada?'),
      ], 'Mira la otra trampa.'),
      10: { pistas: ['Estira la recta mes a mes y mira qué tiempo predice.', 'Un tiempo de 0 segundos es imposible: ¿por qué la recta lo predice?'] },
      11: q('En 30 ciudades, con más bibliotecas hay menos delitos (r = −0.7). ¿Qué puedes asegurar?', [
        no('Que construir bibliotecas baja los delitos', 'Eso es una causa, y para afirmarla haría falta un experimento. ¿Qué dicen solo los datos?'),
        no('Que no hay relación, porque r es negativo', 'Negativo no es «nada»: dice que una baja cuando la otra sube.'),
        si('Que suelen ir en sentidos opuestos'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['r = 0.6 es positivo y moderado.', 'Descarta las que dicen «siempre», «causa» o «ninguna relación».'] },
      13: { pistas: ['Para x = 10, reemplaza en 2x + 15.', 'Para y = 25, resta 15 y parte entre 2.'] },
      14: q('Ocho puntos sin ninguna dirección. ¿Cómo queda r?', [
        no('Cerca de 1', 'Cerca de 1 sería una nube apretada que sube. Aquí no hay rumbo.'),
        si('Cerca de cero'),
        no('Cerca de −1', 'Cerca de −1 sería una nube apretada que baja. ¿Estos puntos bajan?'),
      ], 'Mira qué queda entonces.'),
    },
    final: { elige: 'Para cerrar: en un colegio, quienes duermen más horas sacan mejores notas (r = 0.4). ¿Qué conclusión es válida?', opciones: [
      no('Dormir más sube las notas de cualquiera', 'Eso es una causa para todos. Los datos solo dicen cómo suelen ir juntas.'),
      no('No hay relación: 0.4 está lejos de 1', 'Lejos de 1 no es cero. ¿Hacia dónde va la nube?'),
      si('Suelen ir juntas, con una relación positiva moderada'),
    ], bien: 'Sentido, fuerza y nunca causa sin experimento: ya lees cualquier nube de puntos.' },
  };
})();
;
//#archivo js/tutor-icf-ma-ecuaciones-1.js
// Clase con tutor de icf-ma-ecuaciones-1 (plantear ecuaciones: la balanza, de la frase a la letra, comprobar, lo que se paga
// una vez y lo que se repite). Cada explicación va precedida de una predicción con cosas de la plaza o de un paseo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-1'] = {
    saludo: 'Hoy vas a convertir problemas con palabras en una ecuación y a resolverla sin adivinar. Yo te pregunto primero y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una caja cerrada y 3 dulces sueltos pesan lo mismo que 11 dulces. ¿Cómo averiguas cuántos hay en la caja sin abrirla?', [
        no('Sumo 11 y 3', 'Si juntas los dulces de los dos lados, la caja queda con más acompañantes, no sola. ¿Qué estorba al lado de la caja?'),
        si('Quito 3 dulces de cada lado'),
        no('Quito 3 dulces solo del lado de la caja', 'Si quitas de un solo plato, la balanza se ladea. ¿Qué tienes que hacer en el otro plato?'),
      ], 'Eso es despejar. Mira.'),
      1: q('Rosa pone una caja cerrada y 2 pesas en un plato y 9 pesas en el otro. La balanza queda derecha. ¿Cuánto guarda la caja?', [
        no('11 kilos', 'Si la caja guardara eso, el plato de la caja pesaría más que el otro. ¿Quedaría derecha?'),
        no('9 kilos', 'La caja no está sola en su plato: la acompañan 2 pesas. ¿Cuánto le falta a ella para igualar?'),
        si('7 kilos'),
      ], 'Sin abrir la caja. Mira cómo.'),
      2: { antes: [{ solo: 'cero', di: 'Un truco: lo que acompaña a la caja es lo que hay que quitar, y se quita igual en el otro plato.' }] },
      3: {
        antes: [{ elige: 'Cuatro cajas y 3 pesas equilibran a dos cajas y 13 pesas. ¿Qué conviene hacer primero?', opciones: [
          no('Quitar 4 cajas de un lado', 'En el otro plato solo hay dos cajas: no puedes quitar cuatro allá. Busca lo que haya en los dos platos.'),
          si('Quitar dos cajas de cada lado'),
          no('Sumar las cajas de los dos lados', 'Sumar de un plato al otro no deja nada solo. ¿Qué tienen en común los dos platos?'),
        ], bien: 'Mira paso a paso.' }],
        despues: [{ vamos: 3, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta lo mismo, siguen empatados. La balanza funciona igual.' }],
      },
      4: { pistas: ['Fíjate qué hay repetido en los dos platos: cajas y pesas.', 'Si en un plato hay 6 cajas y en el otro 4, ¿cuántas puedes quitar de cada uno?'] },
      5: q('Ana tiene x pesos y Beto tiene cuatro más que Ana. ¿Cómo escribes lo de Beto?', [
        no('$4x$', 'Eso sería cuatro veces lo de Ana. ¿«Cuatro más» es multiplicar o agregar?'),
        si('$x + 4$'),
        no('$y$', 'Una letra nueva añade otra incógnita. ¿Puedes decir lo de Beto usando lo que ya sabes de Ana?'),
      ], 'Con una sola letra se escribe todo. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: '«El triple» son tres copias de la barra de Iris. «Menos 5» es cortarle 5 al final, no a cada copia.' }],
        pistas: ['Primero arma tres barras iguales a la de Iris, después corta.', 'Juntos suman 39: Iris más el tío. ¿Cuántas barras de Iris hay en total?'],
      },
      7: {
        antes: [{ elige: 'Dos números suman 37 y uno tiene 9 más que el otro. Ya sabes que el menor es 14. ¿Qué haces antes de responder?', opciones: [
          no('Nada, ya está la respuesta', 'Quizá preguntaban por el otro, o por los dos. ¿Y si te equivocaste en la cuenta?'),
          si('Hallo el otro y compruebo que suman 37'),
          no('Vuelvo a resolver la ecuación igual', 'Repetir la misma cuenta repite el mismo error. Mejor mira si cumple lo que dice el enunciado.'),
        ], bien: 'Mira cómo se comprueba.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar el vuelto en la tienda: no rehaces la cuenta del cajero, miras si lo que te dieron cuadra con lo que pagaste.' }],
      },
      8: { pistas: ['Si los tres fueran iguales, ¿cuánto valdría cada uno?', 'Al de abajo le falta uno y al de arriba le sobra uno: se compensan.'] },
      9: q('Un paseo cobra el bus de 120 mil para todos y 45 mil por persona. ¿Qué parte va con la letra?', [
        no('El bus', 'El bus cuesta lo mismo si van tres o treinta. ¿Cambia con el número de personas?'),
        si('Los 45 mil de cada persona'),
        no('Los dos', 'Si el bus fuera con la letra, lo pagarías una vez por cada viajero. ¿Así se cobra un bus?'),
      ], 'Ese es el dato que más confunde. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'El alquiler se paga una sola vez, juegue quien juegue. Sácalo primero y lo que queda es lo de los jugadores.' }] },
      11: q('Lina pagó 30 mil por un estuche de 6 mil y varios cuadernos de 4 mil. ¿Cuál número va pegado a la c?', [
        no('El 6', 'El estuche es uno solo. ¿Se repite su precio por cada cuaderno?'),
        no('El 30', 'Ese es lo que pagó en total. ¿El total va multiplicando o va al otro lado del igual?'),
        si('El 4'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pregúntate: ¿qué se paga por cada repuesto?', 'La revisión va suelta y el total va al otro lado del igual.'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 50 mil de inscripción y 30 mil por mes. Carlos pagó 230 mil. ¿Qué ecuación sirve?', opciones: [
      no('$50m + 30 = 230$', 'La inscripción se paga una sola vez. ¿Debería multiplicarse por los meses?'),
      si('$30m + 50 = 230$'),
      no('$30m = 230$', 'Faltó algo que Carlos también pagó. ¿Dónde quedó la inscripción?'),
    ], bien: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto: ya planteas ecuaciones.' },
    nota: 'La balanza es una comparación: sirve para sumas y restas; con números negativos la idea de «pesas» ya no alcanza.',
  };
})();
