// Clase con tutor de icf-ma-ecuaciones-4 (desigualdades: mayor y menor en la recta, muchas respuestas, el signo que se voltea,
// como máximo y al menos, redondear hacia arriba). Las preguntas parten del montacargas de Julián.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-4'] = {
    saludo: 'Hoy vas a trabajar con límites: «como máximo», «al menos», «menos de». Ya no hay un solo número correcto, sino muchos. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuál es menor: $-5$ o $-3$?', [
        no('$-3$, porque 3 es más pequeño que 5', 'Piensa en deudas: ¿quién tiene menos, el que debe 5 o el que debe 3?'),
        si('$-5$'),
        no('Son iguales: los dos son negativos', 'Dos temperaturas bajo cero no son iguales: ¿hace más frío a 5 o a 3 bajo cero?'),
      ], 'En la recta se ve claro. Mira.'),
      1: q('Un montacargas aguanta como máximo 300 kg y cada caja pesa 40. ¿Cuántas cajas puede subir?', [
        no('Solo 7, exactamente', 'Con 3 cajas, ¿se pasa del límite? Piensa si hay una sola respuesta o varias.'),
        si('Cualquier cantidad hasta 7'),
        no('Hasta 8, porque casi llega', 'Calcula cuánto pesan 8 cajas. ¿Pasa o no pasa de 300?'),
      ], 'Mira dónde pita.'),
      2: { pistas: ['Ubica cada pareja en la recta.', 'Con negativos, el que está más lejos del cero es el menor.'] },
      3: q('Pintas los números mayores que 2. ¿El 2 entra?', [
        no('Sí, el 2 está en el borde', 'Pregúntate: ¿2 es mayor que 2? Estar en el borde no basta.'),
        si('No, el círculo queda vacío'),
        no('Depende de si es entero', 'Eso no cambia nada: la pregunta es si 2 cumple «mayor que 2».'),
      ], 'Mira cuándo sí entra.'),
      4: { pistas: ['«Menor o igual» deja entrar al borde.', '¿Hacia qué lado están los números menores que −1?'] },
      5: {
        antes: [{ elige: 'Tres es menor que cinco. Si multiplicas los dos por $-1$, ¿cómo quedan?', opciones: [
          no('$-3 < -5$, sigue igual', 'Ubica $-3$ y $-5$ en la recta. ¿Cuál quedó más a la izquierda?'),
          si('$-3 > -5$: el signo se voltea'),
          no('Quedan iguales', 'Siguen siendo números distintos. ¿Cuál está a la derecha del otro?'),
        ], bien: 'Mira el reflejo en la recta.' }],
        despues: [{ vamos: 5, otra: 'Multiplicar por menos uno es mirar la recta en un espejo puesto en el cero: lo que estaba a la derecha queda a la izquierda.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Para dejar sola la x tienes que dividir. Fíjate bien en el signo del número que divide.' }],
        pistas: ['¿Entre qué número divides para despejar x?', 'Ese número es negativo: prueba un valor de x y mira si la desigualdad se sigue cumpliendo.'],
      },
      7: q('«Como máximo 10 personas» en un ascensor. ¿Pueden subir 10?', [
        no('No, tienen que ser menos', 'Si el aviso dice máximo 10, ¿está prohibido llegar justo a 10?'),
        si('Sí, el 10 entra'),
        no('Sí, y hasta 11 si son delgadas', 'El límite es de personas, no de peso. ¿Se puede pasar del máximo?'),
      ], 'Las palabras dicen qué signo va. Mira.'),
      8: { pistas: ['Quita primero la entrada de los 100 mil.', 'Lo que queda, ¿cuántas veces alcanza para 9?'] },
      9: {
        antes: [{ elige: 'Un vendedor gana 12 mil por venta y quiere al menos 150 mil. $150 \\div 12 = 12.5$. ¿Cuántas ventas necesita?', opciones: [
          no('12 ventas', 'Calcula cuánto gana con 12. ¿Llega a 150?'),
          si('13 ventas'),
          no('12.5 ventas', 'Media venta no existe: o vende o no vende. ¿Con cuál entero sí llega?'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 9, otra: 'Si necesitas 12.5 litros y venden botellas de un litro, con 12 te falta. Con «al menos» se sube al siguiente entero.' }],
      },
      10: {
        antes: [{ solo: 'cero', di: 'Aquí nadie se puede quedar: si sobra gente después de llenar los buses, hace falta uno más.' }],
        pistas: ['¿Cuántas personas llevan 4 buses?', 'Si quedan personas por fuera, ¿basta con 4?'],
      },
      11: q('Hay que medir al menos 120 cm y menos de 190 cm. ¿Qué bordes entran?', [
        no('Los dos', '«Menos de 190» le pregunta a quien mide 190: ¿190 es menos que 190?'),
        no('Ninguno', '«Al menos 120»: quien mide 120 justos, ¿tiene al menos 120?'),
        si('Solo el 120'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Lee «más de 12» y pregunta: ¿un niño de 12 cumple?', 'Lee «como máximo 17»: ¿alguien de 17 cumple?'] },
      13: { pistas: ['Resta primero lo que pesan las dos personas.', 'Si te da decimal, ¿la caja incompleta cabe?'] },
    },
    final: { elige: 'Para cerrar: una camioneta carga como máximo 600 kg y cada bulto pesa 70. ¿Cuántos bultos lleva como máximo?', opciones: [
      no('9 bultos', 'Calcula cuánto pesan 9 bultos. ¿Pasa del límite?'),
      si('8 bultos'),
      no('8.5 bultos', 'No se carga medio bulto. Con «como máximo», ¿hacia qué lado se redondea?'),
    ], bien: 'Mayor a la derecha, el negativo voltea y cada palabra decide el borde: ya lees desigualdades.' },
    nota: 'Se usan solo desigualdades lineales; las de grado dos y con valor absoluto se ven más adelante.',
  };
})();
