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
