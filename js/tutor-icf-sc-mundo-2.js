// Clase con tutor de icf-sc-mundo-2 (guerras mundiales, crisis de 1929 y Guerra Fría).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-2'] = {
    saludo: 'Hoy vas a entender por qué el siglo XX tuvo dos guerras mundiales y una guerra «fría». Yo te pregunto antes de cada idea y tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En el colegio, dos se pelean y de pronto entran los amigos de cada uno. ¿Qué tiene que ver eso con 1914?', [
        no('Nada: los países no tienen amigos', 'Los países firmaban pactos de defensa. ¿Qué hace un amigo con pacto cuando atacan al otro?'),
        si('Los países tenían pactos y entraron a defender a sus aliados'),
        no('Que todos los países querían pelear desde el principio', 'Muchos entraron por un compromiso, no por ganas. ¿Qué los obligaba?'),
      ], 'Tres palabras para entender el siglo. Míralas en el mapa.'),
      2: q('Un disparo en Sarajevo, en 1914, terminó en guerra mundial. ¿Bastó con ese disparo?', [
        no('Sí, sin ese disparo no habría pasado nada', 'Un fósforo solo prende si hay algo para quemar. ¿Qué se venía acumulando?'),
        si('No: había tensiones de años y el disparo las encendió'),
        no('No: el disparo no tuvo nada que ver', 'Sí tuvo que ver: fue lo que lo disparó todo. Pero ¿solo eso?'),
      ], 'Chispa y pólvora: mira la diferencia.'),
      4: {
        antes: [{ elige: '¿Cuál de estas es una **causa de fondo** de la Primera Guerra Mundial y no la chispa?', opciones: [
          no('El atentado en Sarajevo', 'Ese hecho tiene día y lugar exactos. Una causa de fondo se acumula durante años.'),
          si('La competencia entre potencias por las colonias'),
          no('La firma de la paz en 1919', 'Eso pasó al final de la guerra. ¿Puede causar algo que ya ocurrió?'),
        ], bien: 'Mira cómo se juntó la pólvora.' }],
        despues: [{ vamos: 4, otra: 'Piensa en una olla a presión: la presión sube por horas (causas de fondo) y la tapa salta en un segundo (chispa). La tapa no explica por qué había presión.' }],
      },
      6: q('Alemania perdió la Primera Guerra y tuvo que pagar mucho. ¿Qué crees que sembró eso?', [
        no('Paz duradera, porque aprendieron la lección', 'Unos veinte años después hubo otra guerra. Una paz que humilla, ¿calma o enciende rencores?'),
        si('Rencor y crisis, que ayudaron a otra guerra'),
        no('Nada, porque Alemania se olvidó pronto', 'La humillación no se olvida fácil. Mira qué prometió alguien a los alemanes después.'),
      ], 'De una guerra a otra hay una cadena. Mira.'),
      8: { pistas: ['La guerra termina con un tratado: eso va primero.', 'Después del tratado viene la crisis, y con ella crecen los extremismos.'] },
      9: {
        antes: [{ elige: 'En 1929 mucha gente había comprado acciones con plata prestada. ¿Qué crees que pasa si todos quieren vender a la vez?', opciones: [
          no('Los precios suben porque hay mucho movimiento', 'Si todos venden y nadie compra, ¿el precio sube o baja?'),
          si('Los precios se hunden'),
          no('No pasa nada: cada uno recupera su plata', 'Si el precio cae, lo que vendes vale menos de lo que pagaste. Y la deuda sigue.'),
        ], bien: 'Mira cómo esa caída se regó por el mundo.' }],
        despues: [{ vamos: 9, otra: 'Es como una fila de fichas de dominó: cae la bolsa, caen los bancos, cierran fábricas, nadie compra café y la ficha llega hasta Colombia.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Colombia vendía sobre todo café al exterior. Si en el mundo la gente tiene menos plata, ¿compra igual o compra menos?' }] },
      11: q('Después de 1945, Estados Unidos y la Unión Soviética eran rivales, pero nunca se atacaron directamente. ¿Por qué crees?', [
        no('Porque se volvieron amigos', 'Eran rivales en todo: armas, espacio, deportes. ¿Eso es amistad?'),
        si('Porque las dos tenían bombas atómicas'),
        no('Porque estaban muy lejos una de otra', 'La distancia no los frenó en Corea ni en Cuba. Piensa en qué arma tenían.'),
      ], 'Fría entre ellas; caliente en otros países.'),
      13: q('En la Unión Soviética, ¿quién crees que era dueño de las fábricas?', [
        no('Empresarios particulares', 'Eso es lo que pasaba en el otro bloque. Aquí, ¿quién planeaba qué producir?'),
        si('El Estado'),
        no('Cada obrero, de su propia máquina', 'Sonaba así en el discurso, pero la planeación la hacía alguien desde arriba.'),
      ], 'Compara los dos modelos punto por punto.'),
      15: q('Si las dos potencias nunca se dispararon, ¿dónde crees que murió la gente en la Guerra Fría?', [
        no('En casi ningún lado: fue una guerra sin muertos', 'Corea y Vietnam fueron guerras de verdad. ¿Quiénes pusieron los muertos?'),
        si('En otros países, donde los bloques se enfrentaban'),
        no('En Estados Unidos y Rusia', 'Esos territorios no fueron campo de batalla. Busca países ajenos.'),
      ], 'Mira el mapa de los puntos calientes.'),
      16: { antes: [{ solo: 'cero', di: 'Cuba es la isla más grande del Caribe, justo al sur de la Florida.' }] },
      17: q('La Guerra Fría terminó sin una gran batalla. ¿Cómo crees que terminó?', [
        no('Estados Unidos invadió la Unión Soviética', 'No hubo invasión. Mira lo que pasaba dentro de la Unión Soviética.'),
        si('Uno de los bloques se deshizo por dentro'),
        no('Las dos potencias firmaron que eran iguales', 'No fue un empate. Uno de los dos dejó de existir.'),
      ], 'Mira los años: 1989, 1990, 1991.'),
      19: q('Después del horror de la Segunda Guerra, ¿qué crees que creó el mundo?', [
        no('Un ejército mundial que acabó con las guerras', 'Después de 1945 hubo Corea, Vietnam y muchas más. Nada las acabó del todo.'),
        si('La ONU y derechos para toda persona'),
        no('Nada nuevo: todo siguió igual', 'Por primera vez se juzgó a líderes por crímenes contra la humanidad. Algo sí cambió.'),
      ], 'Mira las reglas nuevas, y una trampa.'),
      21: q('En 1962 la Unión Soviética puso misiles en Cuba. ¿Por qué fue tan grave?', [
        no('Porque Cuba iba a invadir Estados Unidos', 'Cuba era pequeña frente a Estados Unidos. El peligro era de quién eran los misiles.'),
        no('Porque empezaba la Segunda Guerra Mundial', 'Esa guerra había terminado en 1945. Ubica el hecho en su época.'),
        si('Porque las dos potencias casi chocan de frente'),
      ], 'Mira cómo se descartan las otras.'),
      22: { pistas: ['Pregúntate quién hizo el cartel y qué quería lograr.', 'Una fuente con interés dice mucho de su autor; no prueba lo que acusa.'] },
    },
    final: { elige: 'Para cerrar: un país vive una crisis con mucho desempleo y aparece un líder que culpa a un grupo de todo. ¿Qué te enseña esta lección?', opciones: [
      no('Que eso nunca puede terminar mal', 'Recuerda Alemania en 1933: la crisis y los culpables inventados terminaron en dictadura y guerra.'),
      no('Que la crisis es la única causa de una guerra', 'Una crisis ayuda, pero las guerras tienen varias causas. Cuidado con «la única».'),
      si('Que la crisis puede abonar el terreno para extremismos'),
    ], bien: 'Chispa y pólvora, crisis y dictaduras, dos bloques: ya lees el siglo XX.' },
    nota: 'Las dos guerras y la Guerra Fría se resumen en pocas causas; los historiadores discuten muchas más.',
  };
})();
