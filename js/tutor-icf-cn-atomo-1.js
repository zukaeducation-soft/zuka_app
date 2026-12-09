// Clase con tutor de icf-cn-atomo-1 (partículas del átomo, modelos, capas, niveles y luz, isótopos e iones, octeto,
// tabla periódica). Los errores son ideas previas reales: «el átomo es una bolita maciza», «el ion es otro elemento».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-1'] = {
    saludo: 'Hoy vas a mirar dentro del átomo: qué lo hace ser carbono o hierro, por qué casi todo es vacío y de dónde sale el color de los fuegos artificiales. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El núcleo del átomo es positivo y alrededor giran unas partículas. ¿Qué carga tienen esas de afuera?', [
        no('Positiva, como el núcleo', 'Las cargas iguales se rechazan. Si fueran positivas, ¿se quedarían cerca del núcleo?'),
        si('Negativa'),
        no('Ninguna: son neutras', 'Algo tiene que mantenerlas amarradas al núcleo. Piensa en un imán: ¿qué se atrae?'),
      ], 'Mira de qué está hecho todo.'),
      3: q('Si un átomo fuera del tamaño de un estadio de fútbol, ¿qué tan grande sería su núcleo?', [
        no('Como medio estadio', 'Casi todo el átomo es vacío. ¿Cabría eso con un núcleo tan gordo?'),
        no('Como la cancha completa', 'Si el núcleo llenara la cancha, no habría espacio para que los electrones anden lejos.'),
        si('Como una canica en el centro'),
      ], 'Mira cuánto hay que partir el milímetro.'),
      4: { pistas: ['Ubica las dos líneas entre las que cae el 100.'] },
      5: q('Un átomo tiene 6 protones. Si le agregas un protón más, ¿qué pasa?', [
        no('Sigue siendo el mismo, solo más pesado', 'Más pesado sí, pero los protones dicen algo más importante. ¿Qué identifican?'),
        si('Se vuelve otro elemento'),
        no('Queda con carga, como un ion', 'Los iones cambian sus electrones, no su núcleo. Aquí cambió algo dentro del núcleo.'),
      ], 'Mira qué decide cada partícula.'),
      6: { pistas: ['La masa cuenta protones y neutrones juntos.', 'Neutro quiere decir tantas cargas negativas como positivas.'] },
      7: { antes: [{ solo: 'cero', di: 'Tres preguntas en orden: ¿cuántos protones tiene el carbono? ¿Cuántos neutrones faltan para llegar a 14? ¿Cuántos electrones lo dejan neutro?' }] },
      8: {
        antes: [{ elige: 'Disparas balas diminutas contra una lámina de oro muy delgada. ¿Qué crees que pasa con casi todas?', opciones: [
          no('Rebotan, porque el oro es macizo', 'Si los átomos fueran bolitas macizas pegadas, rebotarían. Pero el experimento mostró otra cosa.'),
          si('Pasan derecho'),
          no('Se quedan pegadas en el oro', 'Van muy rápido. ¿Qué tendría que haber adentro para atraparlas a todas?'),
        ], bien: 'Mira cómo cambió la idea del átomo.' }],
        despues: [{ vamos: 8, otra: 'Es como armar un rompecabezas sin ver la caja: cada pieza nueva obliga a corregir el dibujo, sin que el anterior fuera tonto.' }],
      },
      9: { pistas: ['Busca en los dibujos un punto pequeño en el centro.'] },
      10: q('El litio tiene 3 electrones. La primera capa se llena con 2. ¿Dónde va el tercero?', [
        no('En la primera capa, apretado', 'Si cupiera, la capa no se llenaría con 2. ¿Qué pasa cuando un bus se llena?'),
        si('En una segunda capa'),
        no('En el núcleo', 'En el núcleo viven protones y neutrones. Los electrones andan afuera.'),
      ], 'Mira cómo se acomodan.'),
      11: { antes: [{ solo: 'cero', di: 'Las capas de adentro se llenan primero: 2 en la primera y 8 en la segunda. Lo que sobre va en la tercera.' }] },
      12: {
        antes: [{ elige: 'Un electrón recibe calor y salta a un nivel más alto. ¿Qué pasa cuando vuelve a bajar?', opciones: [
          no('Absorbe más energía', 'Para subir necesitó energía. Al bajar ya no la necesita: ¿qué hace con ella?'),
          si('Suelta la energía como luz'),
          no('Nada: solo cambia de lugar', 'Si no soltara nada, la energía que recibió desaparecería. ¿Puede?'),
        ], bien: 'Mira de dónde sale la luz.' }],
        despues: [{ vamos: 12, otra: 'Piensa en una pelota que subes por una escalera: al soltarla rebota escalón por escalón y en cada golpe suelta lo que le diste. Cada escalón suena distinto.' }],
      },
      13: { pistas: ['Para soltar luz el electrón tiene que bajar.', 'El salto más grande va del nivel más alto al más bajo.'] },
      14: q('Un átomo de litio pierde un electrón. ¿Sigue siendo litio?', [
        no('No: ahora es otro elemento', 'El elemento lo deciden los protones. ¿Perdió alguno?'),
        si('Sí, pero con carga'),
        no('Sí, y sigue neutro', 'Perdió una carga negativa. ¿Las cargas quedaron iguales?'),
      ], 'Dos maneras de cambiar sin dejar de ser litio.'),
      16: { pistas: ['Para que siga siendo oxígeno, los protones no se tocan.', 'Carga negativa quiere decir que sobran electrones.'] },
      17: q('El sodio tiene un solo electrón en su última capa. ¿Qué le resulta más fácil para quedar como un gas noble?', [
        no('Ganar siete electrones', 'Le faltan muchísimos. ¿Hay un camino más corto?'),
        si('Perder ese electrón'),
        no('Quedarse como está', 'Con un solo electrón afuera, no está completo como un gas noble.'),
      ], 'Mira la regla del octeto.'),
      18: { antes: [{ solo: 'cero', di: 'Cuenta sus electrones externos: si son pocos, los suelta; si le faltan pocos para ocho, los gana; si ya tiene ocho, se queda.' }] },
      21: q('Litio, sodio y potasio están en la misma columna, de arriba abajo. ¿Qué tienen en común?', [
        no('La misma masa', 'Al bajar, cada uno tiene más partículas. ¿Pueden pesar igual?'),
        si('Los mismos electrones externos'),
        no('El mismo número de capas', 'Al bajar en la columna se agrega una capa. Lo que se repite es otra cosa.'),
      ], 'La tabla los ordena así.'),
      23: q('El sodio está a la izquierda de la tabla y el cloro a la derecha. ¿Qué tiende a hacer cada uno?', [
        no('Los dos ganan electrones', 'El sodio tiene muy pocos afuera. ¿Le conviene conseguir siete más?'),
        si('El sodio pierde y el cloro gana'),
        no('El sodio gana y el cloro pierde', 'Al cloro le falta uno para ocho. ¿Le conviene soltar siete?'),
      ], 'Mira las tres zonas de la tabla.'),
      24: { pistas: ['Si gana 2 para llegar a 8, ¿cuántos tenía antes?'] },
      25: q('Una casilla dice: K, número atómico 19, masa 39. ¿Cuántos neutrones tiene?', [
        no('19', 'Ese número son los protones. La masa los suma con otra partícula.'),
        no('39', 'Esa es la masa: protones y neutrones juntos. Hay que quitar una parte.'),
        si('20'),
      ], 'Cada número dice algo distinto.'),
      26: { pistas: ['Primero la masa menos los protones.', 'Carga 2+ quiere decir que se fueron dos electrones.'] },
      27: {
        antes: [{ elige: 'La casilla del cloro dice masa 35.5. ¿Hay átomos de cloro con esa masa?', opciones: [
          no('Sí, todos pesan 35.5', 'Protones y neutrones se cuentan enteros. ¿Se puede tener medio neutrón?'),
          si('No: es un promedio de varios'),
          no('Sí, la mitad de ellos', 'Ningún átomo tiene medio neutrón. Ese decimal sale de mezclar átomos distintos.'),
        ], bien: 'Mira de dónde sale el decimal.' }],
        despues: [{ vamos: 27, otra: 'Como la nota de un curso: nadie sacó 3.7 en un examen, pero el promedio de todos da 3.7.' }],
      },
      28: { pistas: ['10.8 queda mucho más cerca de 11.', 'Prueba con cuántos de cada 10 pesan 11 y haz el promedio.'] },
      29: q('Un átomo gana un electrón. ¿Qué carga queda?', [
        no('Positiva: ganó algo', 'Ganar suena a sumar, pero lo que ganó es negativo. ¿Qué carga tiene un electrón?'),
        si('Negativa'),
        no('Ninguna: sigue neutro', 'Antes tenía cargas iguales. Ahora hay una partícula más afuera: ¿siguen parejas?'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      30: { pistas: ['La carga es protones menos electrones.', 'Los neutrones salen de restar los protones a la masa.'] },
      31: q('W tiene 10 protones y 10 neutrones, X tiene 10 y 12, Y tiene 11 y 11. ¿Cuáles son del mismo elemento?', [
        no('W y Y, porque tienen iguales protones y neutrones', 'Que cada uno tenga sus números parejos no dice nada. ¿Qué número decide el elemento?'),
        no('X y Y, porque pesan 22', 'Misma masa no es mismo elemento. Compara el dato que identifica.'),
        si('W y X'),
      ], 'Mira cómo se caen las trampas.'),
      32: { pistas: ['Compara protones y electrones.', 'Pregúntate qué partícula cambió de verdad y cuál no.'] },
    },
    final: { elige: 'Para cerrar: un átomo tiene 12 protones, 12 neutrones y 10 electrones. ¿Qué es?', opciones: [
      no('Un átomo neutro de otro elemento', 'Compara protones y electrones: ¿son iguales?'),
      no('Un isótopo, porque cambió algo', 'Un isótopo cambia neutrones. Aquí lo que no cuadra son otras partículas.'),
      si('Un ion positivo del mismo elemento de 12 protones'),
    ], bien: 'Protones para el elemento, neutrones para la masa y electrones para la carga: ya lees un átomo.' },
    nota: 'El dibujo de capas es el modelo de Bohr: ayuda mucho, pero los electrones no giran en órbitas como planetas. La regla del octeto tiene excepciones.',
  };
})();
