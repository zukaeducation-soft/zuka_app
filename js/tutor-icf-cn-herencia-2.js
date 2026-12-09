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
