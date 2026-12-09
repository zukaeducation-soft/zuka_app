// Clase con tutor de icf-ma-espacio-3 (coordenadas: distancia y punto medio, polares y 3D).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-3'] = {
    saludo: 'Hoy vas a medir distancias entre puntos, ubicar cosas girando y caminando, y salir del papel al espacio. Restas, promedios y Pitágoras hacen casi todo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Vas de (1, 1) a (3, 5) en escalera. ¿Cuánto caminas hacia la derecha?', opciones: [
          no('3, el número de llegada', 'Ya estabas en 1, no en 0. ¿Cuánto te falta desde donde arrancas?'),
          si('2, la resta de las x'),
          no('4, la resta de las y', 'Esa resta es la subida. A los lados mandan las primeras coordenadas.'),
        ], bien: 'Mira la escalera y la recta.' }],
        despues: [{ vamos: 0, otra: 'Es como cruzar un parque: por los andenes das la vuelta en escalera; por el pasto vas derecho, y ese atajo es la hipotenusa.' }],
      },
      2: { pistas: ['De lado se camina la resta de las x: de 1 a 6.', 'La esquina de la escalera queda a la altura del punto de salida y debajo del de llegada.'] },
      3: q('Entre (1, 2) y (7, 10), ¿cómo hallas el punto del medio?', [
        no('Restando las coordenadas', 'Restar te da cuánto se camina, no dónde queda la mitad. ¿Qué número queda justo entre 1 y 7?'),
        si('Promediando las x y las y'),
        no('Sumando las coordenadas', 'Sumar 1 y 7 da 8, que queda más allá de los dos puntos. Falta algo para quedar en medio.'),
      ], 'Mira las dos cuentas.'),
      4: { pistas: ['La x del medio está entre 2 y 5, a la misma distancia de los dos.', 'Haz lo mismo con las alturas 1 y 5.'] },
      5: q('En polares empiezas mirando a la derecha. Giras un cuarto de vuelta contra el reloj. ¿Hacia dónde miras?', [
        no('Hacia abajo', 'Contra el reloj es al revés de las manecillas. Desde las tres, ¿las manecillas bajan o suben?'),
        si('Hacia arriba'),
        no('Hacia la izquierda', 'Para mirar a la izquierda hay que girar media vuelta. Un cuarto es la mitad de eso.'),
      ], 'Mira los giros.'),
      6: { pistas: ['El punto (0, 7) no está ni a la derecha ni a la izquierda.', 'Desde la derecha, ¿cuánto giras para mirar hacia allá?'] },
      7: q('Un bombillo está 4 m a la derecha, 2 m al fondo y a cierta altura. ¿Qué te falta para ubicarlo?', [
        no('Nada: con dos números basta', 'Con dos números lo ubicas en el piso. Pero el bombillo cuelga del techo.'),
        si('Su altura, un tercer número'),
        no('El ángulo con la pared', 'No hace falta girar. Ya dijiste derecha y fondo: ¿qué dirección falta?'),
      ], 'Mira cómo se mide la distancia en 3D.'),
      8: { antes: [{ solo: 'cero', di: 'Primero mueve la sombra del dron por el piso con los dos primeros números. Después súbelo con el tercero.' }] },
      9: {
        antes: [{ elige: 'Una cometa tiene la cuerda de 10 m a 30° del piso. ¿Qué tan alta está?', opciones: [
          no('A 10 m', 'Eso sería con la cuerda totalmente vertical. A 30° va bastante inclinada.'),
          si('A 5 m'),
          no('A 30 m', 'Los grados no son metros. Y la cometa no puede estar más alta que el largo de su cuerda.'),
        ], bien: 'Mira de dónde sale con el seno.' }],
        despues: [{ vamos: 9, otra: 'Piensa en una escalera recostada a la pared: el seno dice qué tanto de su largo se vuelve altura y el coseno, qué tanto se vuelve piso.' }],
      },
      10: { antes: [{ solo: 'cero', di: '150° es pasar arriba y seguir un poco hacia la izquierda. La altura que alcanzas sale del seno del giro.' }],
        pistas: ['150° queda entre mirar arriba y mirar a la izquierda.', 'El seno de 150° es el mismo de 30°: ¿qué parte de 6 pasos es eso?'] },
      11: q('Una caja está en (3, 4, 12) desde la esquina de una bodega. ¿Cómo hallas su distancia a la esquina?', [
        no('Sumando 3 + 4 + 12', 'Eso es ir por las aristas, dando vueltas. La distancia es en línea recta.'),
        no('Con 3 y 4: la raíz de 25', 'Eso mide solo por el piso. ¿Dónde quedó la altura?'),
        si('Sumando los tres cuadrados y sacando la raíz'),
      ], 'Ahora revisa las opciones.'),
      12: { pistas: ['Eleva al cuadrado 6, 2 y 3.', 'Suma los tres cuadrados: ¿de qué número es cuadrado esa suma?'] },
      13: { pistas: ['270° son tres cuartos de vuelta desde la derecha.', 'Derecha, arriba, izquierda… ¿y después?'] },
      14: q('Un punto da vueltas en el radar. ¿Qué hace su altura mientras gira?', [
        no('Crece sin parar', 'Si el punto vuelve al mismo lugar cada vuelta, ¿puede su altura crecer siempre?'),
        si('Sube y baja, y se repite cada vuelta'),
        no('Se queda igual', 'Arriba del círculo y abajo del círculo no están a la misma altura.'),
      ], 'Mira la onda que dibuja.'),
    },
    final: { elige: 'Para cerrar: un dron sale de (0, 0, 0) y llega a (2, 3, 6). ¿Cuánto mide el viaje en línea recta?', opciones: [
      no('11, sumando los números', 'Sumar es ir por las aristas. El dron vuela derecho.'),
      no('La raíz de 13, con los dos primeros', 'Ese es el recorrido por el piso. Al dron también lo subiste.'),
      si('7'),
    ], bien: 'Restas para los lados, promedios para el medio y Pitágoras con todos los cuadrados: ya mides en el plano y en el espacio.' },
    nota: 'El coseno de 30° es aproximado (0.87); en los problemas se usa así.',
  };
})();
