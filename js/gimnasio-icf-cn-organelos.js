// Gimnasio de Ciencias del Preicfes, mundo organelos, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('og-1', ['icf-cn-organelos-1', 'icf-cn-organelos-2'], 2, 'El músculo de la ciclista', 'Reconocer, comparar y hacer la cuenta',
    'Valentina sube en bicicleta al Alto de Letras. Mira por dentro una célula del músculo de su pierna y sigue la energía que gasta.', [
    ['La célula', 'Primero reconoce las partes por su forma y su lugar.', 'organelos-rotulos-cruzados',
      'En la lámina de una célula del músculo de Valentina quedaron **cruzadas** las líneas de tres rótulos. Lleva la punta de cada línea a la parte que su rótulo nombra.',
      { rot: ['núcleo', 'ribosoma', 'mitocondria'], ini: [2, 1, 0] },
      'El núcleo es la esfera grande que guarda el ADN; el ribosoma, un puntito suelto que arma proteínas; y la mitocondria, la cápsula con pliegues por dentro.',
      ['Mira la forma de lo que toca cada punta: un borde, una esfera grande, una cápsula con pliegues, un puntito o el relleno.', 'Los ribosomas son tan pequeños que en la lámina se ven como puntos sueltos en el relleno.'],
      'núcleo: esfera grande; ribosoma: puntito; mitocondria: cápsula con pliegues'],
    ['Las mitocondrias', 'La mitocondria que reconociste es la que entrega la energía útil: reparte según el trabajo.', 'organelos-cuantas-mitos',
      'Cuatro células del cuerpo de Valentina. Dale a cada una **ninguna**, **pocas** o **muchísimas** mitocondrias, según el trabajo que hace.',
      { cel: [['hígado', 2], ['glóbulo rojo', 0], ['músculo pierna', 2], ['piel', 1]], ini: [1, 2, 1, 0] },
      'El músculo que pedalea y el hígado, que trabaja sin parar fabricando y transformando sustancias, tienen muchísimas. La piel gasta menos y el glóbulo rojo maduro perdió sus organelos.',
      ['Ordena las células por el trabajo que hacen sin descanso y recuerda cuál, al madurar, se queda sin núcleo ni organelos.', 'El hígado es como una fábrica química que no se apaga nunca.'],
      'hígado y músculo: muchísimas; piel: pocas; glóbulo rojo: ninguna'],
    ['La cuenta', 'Esas mitocondrias hacen la respiración: ve hacia atrás desde el CO₂.', 'organelos-regla-seis',
      'En la subida, un grupo de mitocondrias del músculo de Valentina soltó **42** moléculas de CO₂ por respiración completa. Arma lo que tuvo que entrar y el agua que salió con ese CO₂.',
      { co2: 42, gmax: 10, max: 54 },
      'Por cada glucosa entran 6 de oxígeno y salen 6 de CO₂ y 6 de agua. Con 42 de CO₂ se gastaron $42 \\div 6 = 7$ glucosas, con 42 de oxígeno, y salieron 42 de agua.',
      ['Reparte el CO₂ en grupos iguales para saber cuántas glucosas se gastaron.', 'Oxígeno, CO₂ y agua van siempre parejos: 6 de cada uno por glucosa.'],
      '42 ÷ 6 = 7 glucosas; 42 de oxígeno y 42 de agua']],
    'La mitocondria es la cápsula con pliegues; el músculo y el hígado tienen muchísimas; con 42 de CO₂ se gastaron 7 glucosas y 42 de oxígeno.',
    'Reconocer la parte, relacionarla con el trabajo de la célula y hacer la cuenta de la respiración.');

  reto('og-2', ['icf-cn-organelos-3', 'icf-cn-organelos-4'], 3, 'De la mata de papa al almuerzo', 'Seguir la materia de la hoja a la célula',
    'En la huerta del colegio crece una mata de papa. Sigue su almidón desde que se fabrica en la hoja hasta que una enzima lo corta en tu intestino.', [
    ['Lo que entra', 'La materia del almidón viene de afuera: decide por dónde entra cada cosa.', 'organelos-puertas',
      'La mata de papa de la huerta. Sube a la **hoja** lo que entra por ella, baja a la **raíz** lo que entra por ahí y deja en medio lo que **no entra** de afuera.',
      { cos: [['CO₂', 1], ['sales', -1], ['almidón', 0], ['agua', -1], ['luz', 1]] },
      'El CO₂ del aire y la luz llegan a la hoja; el agua y las sales suben por la raíz. El almidón no entra: la planta lo arma con la glucosa que fabrica en sus cloroplastos y lo guarda en la papa.',
      ['Pregúntate de cada cosa si está en el aire, si está en el suelo o si es algo que la planta fabrica.', 'El almidón de la papa es glucosa guardada: ¿de dónde sale esa glucosa?'],
      'hoja: CO₂ y luz; raíz: agua y sales; el almidón no entra'],
    ['Las piezas', 'Con la papa ya cosechada, mira con qué piezas está armada cada molécula del almuerzo.', 'organelos-piezas-cadena',
      'El almuerzo: papa cocida con huevo, y en tu saliva la **amilasa**, la enzima que empieza a cortar el almidón. Elige la **pieza** con la que está armada cada molécula grande: la cadena se dibuja con ella.',
      { mol: [['almidón de la papa', 1], ['proteína del huevo', 2], ['amilasa de la saliva', 2]] },
      'El almidón de la papa es una cadena de glucosas, las mismas que fabricó la hoja. La proteína del huevo es una cadena de aminoácidos, y la amilasa también: casi todas las enzimas son proteínas.',
      ['Piensa en qué queda cada molécula cuando la digestión termina de cortarla.', 'Una enzima no es un azúcar ni una grasa: recuerda de qué clase de molécula están hechas casi todas.'],
      'almidón: glucosas; proteína del huevo y amilasa: aminoácidos'],
    ['Los cortes', 'Ahora una enzima suelta esas piezas: cuenta las uniones, no las piezas.', 'organelos-enzima-cortes',
      'Estira el tiempo justo para que la enzima deje **todas** las piezas sueltas, y suelta. Puedes fallar **una** vez.',
      { tiros: [
        { q: 'Un trozo de almidón de la papa de **25** glucosas y una amilasa que hace **4** cortes por segundo.', n: 25, v: 4 },
        { q: 'Una cadena de la proteína del huevo de **17** aminoácidos y una enzima que hace **2** cortes por segundo.', n: 17, v: 2 },
        { q: 'Otro trozo de almidón de **28** glucosas y una amilasa más rápida, de **9** cortes por segundo.', n: 28, v: 9 }] },
      'Para soltar todas las piezas hace falta un corte menos que piezas: 24, 16 y 27 cortes. Repartidos entre los cortes por segundo: $24 \\div 4 = 6$, $16 \\div 2 = 8$ y $27 \\div 9 = 3$ segundos.',
      ['Entre 25 piezas en fila hay 24 uniones, no 25.', 'Reparte las uniones entre los cortes que la enzima hace cada segundo.'],
      '6 s, 8 s y 3 s']],
    'Por la hoja entran CO₂ y luz y por la raíz agua y sales; el almidón es una cadena de glucosas y la amilasa, una proteína; para soltar una cadena se hace un corte menos que piezas.',
    'Seguir la materia: de los ingredientes de la fotosíntesis al almidón, y del almidón a sus piezas sueltas.');
}
