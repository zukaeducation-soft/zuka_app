// Clase con tutor de icf-ma-potencias-3 (plano cartesiano: ubicar, trasladar, reflejar, distancias y áreas).
// Antes de cada explicación va una predicción con mapas de barrio, espejos y terrenos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-3'] = {
    saludo: 'Hoy vas a ubicar cualquier lugar con dos números, como en un mapa de barrio. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('En una recta, ¿dónde queda el −4?', [
        no('Cuatro pasos a la derecha del cero', 'A la derecha van los que no llevan signo menos. ¿Qué le dice el menos al número?'),
        si('Cuatro pasos a la izquierda del cero'),
        no('Antes del −3, pegado al cero', 'El −3 está a tres pasos del cero. ¿El −4 está más cerca o más lejos?'),
      ], 'El signo dice el lado.'),
      3: q('Te dicen «ve a (3, 2)». ¿Qué haces primero desde el cruce de los ejes?', [
        no('Subir 3', 'El primer número del par va de lado, no de alto. ¿Cuál eje va de lado?'),
        si('Caminar 3 a la derecha'),
        no('Caminar 5, la suma', 'Los dos números no se suman: cada uno dice un camino distinto.'),
      ], 'El orden importa. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Sal del cruce de los ejes. El primer número es cuánto caminas de lado; el segundo, cuánto subes.' }] },
      6: q('Un parque está en (−5, 4). ¿En qué parte del mapa queda?', [
        no('Abajo a la izquierda', 'El 4 es positivo. ¿Positivo en la y es arriba o abajo?'),
        si('Arriba a la izquierda'),
        no('Arriba a la derecha', 'La x es −5. ¿Hacia qué lado van los negativos en el eje x?'),
      ], 'Desde el origen.'),
      7: { pistas: ['Cuenta primero las cuadras de lado desde el origen; después las de alto.'] },
      8: q('Una ficha en (−2, 4) va 5 a la derecha y baja 3. ¿Qué cambia al ir a la derecha?', [
        no('La y', 'Ir a la derecha no te sube ni te baja. ¿Qué eje va de lado?'),
        si('Solo la x'),
        no('Las dos', 'Moverse de lado no cambia la altura. Piensa en caminar por una calle plana.'),
      ], 'Mira cada movimiento.'),
      10: {
        antes: [{ elige: 'Un triángulo con punta A en (1, 3) se desliza 4 a la izquierda y 5 hacia abajo. ¿Desde dónde cuentas los pasos?', opciones: [
          no('Desde el origen', 'Si contaras desde el origen, la figura saltaría a otro lugar sin importar dónde estaba. ¿Quién es el que se mueve?'),
          si('Desde A'),
          no('Desde el eje x', 'El eje es solo una referencia. El triángulo se mueve desde donde está.'),
        ], bien: 'Mira la punta A.' }],
        despues: [{ vamos: 10, otra: 'Es como correr una mesa en la sala: cada pata se mueve lo mismo desde donde estaba. No la llevas primero a la puerta.' }],
      },
      11: { pistas: ['Empieza en A: a su x le sumas los pasos a la derecha; a su y, los de arriba.'] },
      12: q('Reflejas (3, 2) en el eje y, como en un espejo parado. ¿Qué cambia?', [
        no('La y', 'Un espejo parado no te sube ni te baja. ¿Qué cambia en tu reflejo?'),
        si('El signo de la x'),
        no('Los dos signos', 'Eso sería dar media vuelta alrededor del origen. Aquí hay un solo espejo.'),
      ], 'Los signos dicen el cuadrante.'),
      14: {
        antes: [{ elige: 'La punta A está en (5, −3), debajo del eje x. Su reflejo en el eje x queda en…', opciones: [
          no('(−5, −3)', 'Ese es el reflejo en el eje parado. ¿Este espejo está acostado o parado?'),
          si('(5, 3)'),
          no('(−5, 3)', 'Cambiar los dos signos es reflejar en los dos ejes. Aquí hay uno solo.'),
        ], bien: 'Mira el espejo acostado.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un lago quieto: un árbol en la orilla se refleja hacia abajo, justo debajo de sí mismo. No se corre de lado.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Cuenta cuántos cuadros hay entre A y la línea resaltada. El reflejo queda igual de lejos, al otro lado y justo al frente.' }] },
      16: q('En un rectángulo con esquinas seguidas A, B y C, ¿qué x tiene la esquina que falta, D?', [
        no('La de B', 'D está enfrente de B, no en su misma línea. ¿Cuál vecina comparte línea parada con D?'),
        si('La de C'),
        no('La suma de las x de A y C', 'Las esquinas no se suman: se copian lados. Mira qué esquina queda en la misma línea parada que D.'),
      ], 'Los lados opuestos se caminan igual.'),
      18: q('A en (4, −3), B en (4, 2) y C en (−1, 2). ¿Dónde queda D?', [
        no('(−1, 2)', 'Ese es C. D está al bajar desde C lo mismo que de B a A.'),
        si('(−1, −3)'),
        no('(4, −1)', 'Ahí se mezclaron las coordenadas. D tiene la x de una vecina y la y de la otra.'),
      ], 'Se copia un lado.'),
      19: { pistas: ['Repite desde C el camino que va de B a A.'] },
      20: q('Dos puntos a la misma altura tienen x = −3 y x = 4. ¿Qué tan lejos están?', [
        no('1', 'Restar 4 − 3 olvida que uno está del otro lado del cero. ¿Cuántos pasos hay hasta el cero?'),
        si('7'),
        no('−7', 'Una distancia nunca es negativa. ¿Se puede caminar menos que cero?'),
      ], 'Dos tramos.'),
      22: {
        antes: [{ elige: 'Dos paradas en (−2, −4) y (−2, 2). ¿Cuántas cuadras hay entre ellas?', opciones: [
          no('2', 'Restar 4 − 2 sin signos olvida un tramo. ¿Dónde está el cero entre ellas?'),
          si('6'),
          no('0', 'Tienen la misma x, pero no la misma y. ¿Están en el mismo sitio?'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 22, otra: 'Es como un ascensor que va del sótano 4 al piso 2: subes 4 hasta la calle y 2 más. Son 6 pisos.' }],
      },
      23: { pistas: ['Cuenta de un punto al cero y del cero al otro.'] },
      24: q('Vas de (−2, −1) a (2, 3) por las calles. ¿Cuántas cuadras caminas?', [
        no('4', 'Ese es solo un tramo. ¿Caminas solo de lado o también de alto?'),
        si('8'),
        no('2', 'Restar sin signos se come los tramos del otro lado del cero. Cuenta cada uno.'),
      ], 'Y a mitad de camino, otra cuenta.'),
      25: { antes: [{ solo: 'cero', di: 'El punto medio promedia: suma las dos x y parte entre 2; luego haz lo mismo con las y.' }] },
      26: q('Un terreno va de x = −4 a x = 2 y de y = −1 a y = 4. ¿Cuánto mide el largo?', [
        no('2', 'Restar 4 − 2 olvida el signo. ¿Cuántos pasos hay de −4 a 2?'),
        si('6'),
        no('−2', 'Sumar −4 y 2 no mide nada. Una medida de lado no puede ser negativa.'),
      ], 'Y luego largo por ancho.'),
      27: { pistas: ['El largo cruza el cero: suma los dos tramos.'] },
      28: q('Te dan el punto (2, 5). ¿Cuál número va de lado?', [
        no('El 5', 'El orden del par es fijo: primero lo de lado. ¿Cuál está primero?'),
        si('El 2'),
        no('El que sea mayor', 'El tamaño no decide. Decide el lugar dentro del paréntesis.'),
      ], 'Hay cuatro errores.'),
      30: q('A = (−2, 3) se traslada 4 a la derecha y 5 hacia abajo. ¿Dónde queda?', [
        no('(2, 8)', 'Hacia abajo la y no crece. ¿Se suma o se resta?'),
        no('(−6, −2)', 'A la derecha no se resta. Revisa qué hace cada movimiento.'),
        si('(2, −2)'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['Tienen la misma y: resta las x con su signo.'] },
    },
    final: { elige: 'Para cerrar: un dron está en (−3, 2). Va 7 a la derecha y luego baja 6. ¿Qué tan lejos quedó, en línea recta parada, del eje x?', opciones: [
      no('8 cuadras', 'Sumar 2 y 6 no tiene en cuenta que bajó. ¿Dónde quedó su y?'),
      si('4 cuadras: está en (4, −4)'),
      no('A 0: quedó sobre el eje', 'Bajar 6 desde 2 pasa el cero. ¿Hasta dónde llega?'),
    ], bien: 'Par ordenado, signos y tramos: ya te mueves por el plano.' },
  };
})();
