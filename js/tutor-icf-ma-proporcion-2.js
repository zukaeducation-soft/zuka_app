// Clase con tutor de icf-ma-proporcion-2 (porcentajes con piezas del 10 % y del 1 %, hallar el total, factores y cambios seguidos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-2'] = {
    saludo: 'Hoy vas a sacar porcentajes de cabeza, hallar un total a partir de una parte y entender por qué subir y bajar lo mismo no te deja donde empezaste. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Un cuadrado tiene 100 cuadritos y pintas 7. ¿Cómo se escribe esa parte como decimal?', [
        no('0.7', 'Siete décimas serían 70 cuadritos de 100. ¿Pintaste tantos?'),
        si('0.07'),
        no('7.0', 'Eso serían siete cuadrados enteros. Pintaste solo una parte pequeña de uno.'),
      ], 'Por ciento quiere decir de cada cien.'),
      1: { antes: [{ solo: 'cero', di: 'Pon el porcentaje sobre 100. Para el decimal, corre el punto dos lugares a la izquierda; para la fracción, simplifica.' }] },
      2: q('Sacar el 10 % de algo es lo mismo que…', [
        no('Restarle 10', 'Restar 10 da igual para 20 que para 1 000. ¿El 10 % de 1 000 es solo 10?'),
        si('Dividirlo entre 10'),
        no('Multiplicarlo por 10', 'Así saldría un número diez veces más grande. ¿Una parte puede ser mayor que el total?'),
      ], 'Con ese 10 % se arma todo lo demás.'),
      4: q('El 10 % de 60 es 6. ¿Cuánto es el 35 % de 60?', [
        no('35', 'El 35 es el porcentaje, no la cantidad. ¿Cuántas piezas de 6 necesitas?'),
        si('21'),
        no('18', 'Ese es el 30 %. Te falta un pedacito más.'),
      ], 'Mira cómo se junta.'),
      5: { antes: [{ solo: 'cero', di: 'Parte el 90 en diez pedazos iguales. El 70 % son siete de esos pedazos.' }] },
      6: q('Hay 40 plantas y el 65 % dio flor. ¿Hasta dónde llega la barra?', [
        no('Hasta 65', 'Solo hay 40 plantas en total. ¿Puede una parte ser más que el todo?'),
        no('Hasta 24', 'Ese es el 60 %. Falta un pedacito de 5 %.'),
        si('Hasta 26'),
      ], 'Revisa siempre: 65 % pasa de la mitad.'),
      7: { pistas: ['El 10 % de 120 se saca corriendo el punto.', 'El 5 % es la mitad del 10 %.'] },
      8: {
        antes: [{ elige: 'Quieres el 24 % de 700. Una pieza del 10 % vale 70 y una del 1 % vale 7. ¿Qué piezas tomas?', opciones: [
          no('24 piezas del 10 %', 'Eso sería el 240 %. ¿Cuántos dieces tiene el 24?'),
          si('Dos del 10 % y cuatro del 1 %'),
          no('Una del 50 %', 'El 50 % es más de la mitad de lo que pides. Te pasarías.'),
        ], bien: 'Mira cómo se suman.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con billetes y monedas: billetes de 10 % para lo grueso y monedas de 1 % para completar. 24 son dos billetes y cuatro monedas.' }],
      },
      10: q('En un club de 60 personas, 21 nadan. ¿Qué porcentaje es?', [
        no('21 %', 'Eso sería si el club tuviera 100 personas. Tiene 60: ¿cuánto vale cada 10 %?'),
        si('35 %'),
        no('Alrededor del 40 %', 'El 40 % de 60 serían 24 personas. ¿Nadan 24?'),
      ], 'Al revés: de la parte al porcentaje.'),
      11: { pistas: ['Cada 10 % de 120 son 12 pasajeros.', 'Cuenta cuántos trozos de 12 caben en 66, y si sobra medio trozo.'] },
      12: q('¿Cuántas veces cabe 0.5 en 3?', [
        no('1.5', 'Eso es la mitad de 3. Pero la pregunta es cuántos medios caben, no cuánto es la mitad.'),
        si('6'),
        no('2.5', 'Restar no cuenta cuántas veces cabe. Piensa: ¿cuántos medios tiene un entero?'),
      ], 'Hay un truco para quitar el punto.'),
      13: { pistas: ['Si hay una cifra tras el punto, multiplica los dos por 10.', 'Si hay dos cifras, multiplica los dos por 100.'] },
      14: {
        antes: [{ elige: '14 personas son el 20 % de un grupo. ¿Cuántas son en total?', opciones: [
          no('2.8', 'Eso es sacarle el 20 % a 14: vas al revés. ¿El total es más grande o más pequeño que la parte?'),
          no('34', 'Sumar 20 mezcla un porcentaje con personas. ¿Cuántas veces cabe el 20 % en el 100 %?'),
          si('70'),
        ], bien: 'Del pedazo se sale al todo.' }],
        despues: [{ vamos: 14, otra: 'Si un trozo de pizza que es la quinta parte trae 14 aceitunas, la pizza entera trae cinco trozos así. Del trozo se llega a la pizza.' }],
      },
      15: { antes: [{ solo: 'cero', di: 'Si 9 son el 30 %, primero averigua cuánto es el 10 %: el 30 % son tres de esos.' }] },
      16: q('42 sillas son el 35 % de un teatro. ¿Cuántas sillas hay?', [
        no('Unas 15', 'Eso es sacarle el 35 % a 42. Pero 42 es la parte: el total debe ser mayor.'),
        si('120'),
        no('77', 'Sumar 35 mezcla porcentaje con sillas. Parte el 35 % en trozos de 5 %.'),
      ], 'Mira cómo se hace con trozos de 5 %.'),
      17: { pistas: ['El 45 % son nueve trozos de 5 %.', 'Si nueve trozos son 18, ¿cuánto vale uno? El total son veinte trozos.'] },
      18: q('Un precio sube 30 %. ¿Por qué número se multiplica para tener el nuevo?', [
        no('0.30', 'Multiplicar por 0.30 da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('1.30'),
        no('0.70', 'Ese factor deja el 70 %: el precio baja. ¿Este precio sube o baja?'),
      ], 'Un solo factor hace todo el cambio.'),
      19: { pistas: ['Si baja 20 %, ¿qué porcentaje del precio sigues pagando?', 'Escribe ese porcentaje como decimal: ese es el factor.'] },
      20: {
        antes: [{ elige: 'Una chaqueta de 60 mil sube 15 %. ¿Cuánto cuesta ahora?', opciones: [
          no('9 mil', 'Ese es el aumento, el pedazo que se suma. ¿Y el precio de antes?'),
          no('75 mil', 'Sumaste 15 mil, como si el porcentaje fueran pesos. ¿Cuánto es el 15 % de 60?'),
          si('69 mil'),
        ], bien: 'Mira los dos caminos.' }],
        despues: [{ vamos: 20, otra: 'Piensa en una cuerda de 60 cm que estiras un 15 %: le aparecen 9 cm más. Mides la cuerda entera, no solo lo que creció.' }],
      },
      21: { pistas: ['El 25 % es la cuarta parte: divide entre 4.', 'Súmale ese pedazo al precio de antes.'] },
      22: {
        antes: [{ elige: 'Algo vale 100. Sube 20 % y después baja 20 %. ¿Cuánto vale al final?', opciones: [
          no('100: queda igual', 'El segundo 20 % no se saca de 100, sino del precio que ya subió. ¿Es lo mismo el 20 % de 100 que el de 120?'),
          si('96'),
          no('104', 'Al bajar se quita más de lo que se sumó, porque el 20 % ahora es de un número mayor.'),
        ], bien: 'Cada cambio es un factor.' }],
        despues: [{ vamos: 22, otra: 'Es como subir una escalera mecánica de 20 escalones y bajar por otra que corre un 20 % sobre donde llegaste: los tramos no miden lo mismo y no vuelves al mismo piso.' }],
      },
      23: { antes: [{ solo: 'cero', di: 'Si baja 25 %, sigues pagando el 75 %. Multiplica 80 por ese decimal.' }] },
      24: q('De 200 personas, el 50 % usa transporte público y, de esas, el 30 % va en metro. ¿Qué parte del total va en metro?', [
        no('80 %', 'Sumar mezcla dos totales distintos: el 30 % es solo de los que usan transporte.'),
        no('30 %', 'El 30 % es de la mitad, no de todos. ¿Es lo mismo?'),
        si('15 %'),
      ], 'Los porcentajes de porcentajes se multiplican.'),
      25: { pistas: ['Primero el 25 % de 400.', 'Después el 40 % de ese grupo, no de los 400.'] },
      26: q('Un ventilador de 600 mil tiene 10 % de descuento y luego 5 % de envío. ¿Sobre qué precio se calcula el envío?', [
        no('Sobre 600 mil', 'El envío se suma después del descuento. ¿Qué precio había en ese momento?'),
        si('Sobre el precio ya rebajado'),
        no('Da igual', 'El 5 % de 600 no es lo mismo que el 5 % de 540. Hay que saber cuál es.'),
      ], 'Cada paso usa el anterior.'),
      27: { pistas: ['Si sube 15 %, pagas el 115 %.', 'Ese porcentaje como decimal es el factor.'] },
      28: q('Un precio de 100 sube 50 % y luego baja 50 %. ¿Dónde queda?', [
        no('En 100', 'El segundo 50 % se saca de 150. ¿Cuánto es la mitad de 150?'),
        no('En 150', 'Después de subir, también bajó. No te quedes en el primer paso.'),
        si('En 75'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      29: { pistas: ['Primero cuenta cuántos juegan fútbol.', 'El 30 % se saca de los que juegan, no del colegio entero.'] },
      30: {
        antes: [{ elige: 'Rebajan 30 % y luego 20 % sobre lo rebajado. ¿Cuánto rebajaron en total?', opciones: [
          no('50 %', 'Sumar trata los dos porcentajes como si fueran del mismo precio. ¿El 20 % es de 100 o de 70?'),
          si('44 %'),
          no('10 %', 'Restar los porcentajes no sale de ninguna cuenta. Prueba con un precio de 100.'),
        ], bien: 'Mira cómo caen las opciones.' }],
        despues: [{ vamos: 30, otra: 'Truco del examen: si te dan porcentajes seguidos, inventa un precio de 100 y aplica uno tras otro. El número final te dice todo.' }],
      },
      31: { pistas: ['Empieza con un salario de 100.', 'Aplica el 10 % al salario que ya subió, no al de 100.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube todo 25 % y anuncia «25 % de descuento». ¿Qué pagas comparado con el precio original?', opciones: [
      no('Lo mismo', 'El descuento se saca del precio subido, que es más grande. ¿Se quita lo mismo que se sumó?'),
      si('Menos que el original'),
      no('Más que el original', 'Prueba con 100: sube a 125 y luego quita la cuarta parte de 125. ¿Queda por encima de 100?'),
    ], bien: 'Piezas del 10 %, el total desde la parte y factores en cadena: ya no te engaña ningún descuento.' },
    nota: 'Los precios de la lección son redondos para que las cuentas salgan de cabeza. Con precios reales, la idea es la misma con calculadora.',
  };
})();
