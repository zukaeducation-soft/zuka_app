// Clase con tutor de icf-ma-espacio-1 (movimientos en el plano: trasladar, reflejar, rotar y homotecia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-1'] = {
    saludo: 'Hoy vas a mover figuras en el plano: correrlas, verlas en un espejo, girarlas y ampliarlas. Todo se reduce a cambiar dos números. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En el punto (2, 3), ¿qué dice el primer número?', [
        no('Cuánto subir', 'Piensa en el orden de lectura: primero se camina por el piso y después se sube. ¿Cuál va primero?'),
        si('Cuánto ir a la derecha'),
        no('Da igual el orden', 'Prueba: (2, 3) y (3, 2), ¿caen en el mismo sitio? Si no, el orden sí importa.'),
      ], 'Mira cómo se ubica.'),
      2: { antes: [{ solo: 'cero', di: 'Un negativo en el primer número es ir a la **izquierda**. Empieza siempre por el primero y luego sube o baja.' }] },
      3: q('Corres un triángulo 4 a la izquierda y 3 hacia abajo. ¿Qué les pasa a sus lados?', [
        no('Se encogen un poco', 'Mover una foto sobre la mesa no la achica. ¿Qué cambia: el tamaño o el lugar?'),
        si('Quedan iguales: solo cambia el lugar'),
        no('Se tuercen hacia donde se mueve', 'Cada punto se mueve exactamente lo mismo. Si todos se mueven igual, ¿cómo se torcería?'),
      ], 'Mira trasladar y luego reflejar.'),
      4: { pistas: ['El espejo es el eje x: la imagen queda justo arriba o abajo del punto, nunca de lado.', 'A está 1 por debajo del eje. ¿Dónde queda lo que está 1 por encima?'] },
      5: {
        antes: [{ elige: 'Giras el punto (3, 1) media vuelta alrededor del origen. ¿A dónde llega?', opciones: [
          no('A (−3, 1)', 'Eso es un espejo en el eje vertical: solo pasó al otro lado. Media vuelta lo deja también abajo.'),
          no('A (1, 3)', 'Cambiar el orden de los números no es girar media vuelta. Imagina el punto del otro lado del centro.'),
          si('A (−3, −1)'),
        ], bien: 'Mira los giros uno por uno.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una manecilla de reloj clavada en el centro: se mueve, pero su largo nunca cambia.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'El punto (0, 5) está arriba. Contra el reloj, un cuarto de vuelta lo lleva hacia la **izquierda**, a la misma distancia del centro.' }],
        pistas: ['El punto viaja por el círculo: no se acerca ni se aleja del centro.', 'Desde arriba, girando contra el reloj, ¿hacia qué lado bajas primero?'] },
      7: {
        antes: [{ elige: 'Amplías un cuadrado con factor 2 desde un punto. ¿Qué le pasa a su área?', opciones: [
          no('Se duplica', 'Cada lado se duplica, sí. Pero el área usa dos lados. ¿Qué pasa al duplicar los dos?'),
          si('Se multiplica por 4'),
          no('Queda igual', 'Las distancias al centro crecieron. Si los lados crecen, ¿el área puede quedar igual?'),
        ], bien: 'Mira con varios factores.' }],
        despues: [{ vamos: 7, otra: 'Es como una baldosa: si la haces el doble de ancha y el doble de larga, caben cuatro baldosas viejas en la nueva.' }],
      },
      8: { pistas: ['La esquina de la copia debe quedar al doble de distancia del centro.', 'Cuenta cuántos cuadrados como el original caben en la copia: no son dos.'] },
      9: q('El punto (2, 1): primero se refleja en el eje y y luego se corre 3 a la derecha. ¿Dónde termina?', [
        no('En (−5, 1)', 'Ese resultado sale al correr primero y reflejar después. Sigue el orden del enunciado.'),
        si('En (1, 1)'),
        no('En (5, 1)', 'Ahí solo hiciste el corrimiento. ¿Qué pasó con el reflejo?'),
      ], 'Mira qué pasa si se cambia el orden.'),
      10: { pistas: ['Media vuelta cambia los dos signos.', 'Bajar 4 solo le resta a la segunda coordenada.'] },
      11: q('Un triángulo pasa de (1, 1), (4, 1), (1, 3) a (−1, 1), (−4, 1), (−1, 3). ¿Qué cambió en cada vértice?', [
        no('Todos se corrieron 2 a la izquierda', 'Revisa (4, 1): si se corriera 2, ¿llegaría a −4?'),
        no('Cambiaron los dos signos', 'Mira la segunda coordenada: ¿alguna pasó a negativa?'),
        si('Solo el signo de la x'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Compara los lados: ¿cuántas veces cabe 2 en 6?', 'Si el tamaño cambió, no es solo trasladar ni girar.'] },
      13: { pistas: ['Primero gira: (4, 0) está a la derecha y un cuarto de vuelta lo sube.', 'Después corre 2 a la derecha: solo cambia la x.'] },
      14: q('Corres la parábola 2 a la derecha. ¿Qué le pasa a su forma?', [
        no('Se abre más', 'Correr no estira. Cada punto se mueve lo mismo, como el triángulo de antes.'),
        si('Queda igual: solo cambia de lugar'),
        no('Se inclina hacia la derecha', 'Si todos los puntos avanzan 2, ¿alguno queda más torcido que otro?'),
      ], 'Mira cómo se mueve la curva.'),
    },
    final: { elige: 'Para cerrar: una figura queda del mismo tamaño, al otro lado del eje y, a la misma altura. ¿Qué movimiento fue?', opciones: [
      no('Una homotecia', 'La homotecia cambia el tamaño, y aquí el tamaño quedó igual.'),
      no('Una rotación de media vuelta', 'Media vuelta también cambiaría la altura de signo. Aquí la altura se quedó.'),
      si('Un reflejo en el eje y'),
    ], bien: 'Cada movimiento cambia los números de los puntos a su manera: ya sabes leerlos.' },
  };
})();
