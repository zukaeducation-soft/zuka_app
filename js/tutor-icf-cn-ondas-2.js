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
