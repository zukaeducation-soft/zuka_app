// Clase con tutor de icf-ma-base-3 (decimales, correr el punto, porcentajes por piezas, factores y volver atrás).
// Antes de cada explicación va una predicción con chocolate, cuadrículas y precios; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-3'] = {
    saludo: 'Hoy vas a entender el punto decimal y los porcentajes, los de las etiquetas y los recibos. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Partes una barra de chocolate en 10 trozos iguales y tomas 7. ¿Cómo se escribe con punto?', [
        no('7.10', 'Ese número tiene 7 enteros: siete barras completas. ¿Tomaste barras enteras o trozos?'),
        si('0.7'),
        no('0.07', 'Eso serían 7 trozos de cien. ¿En cuántos trozos partiste la barra?'),
      ], 'Mira el punto.'),
      2: q('¿Qué es más: 0.5 o 0.25?', [
        no('0.25, porque tiene más cifras', 'Más cifras no es más cantidad. Pinta cada uno en una cuadrícula de 100: ¿cuántas casillas son?'),
        si('0.5'),
        no('Valen igual', 'Uno es la mitad y el otro un cuarto. ¿Media arepa es lo mismo que un cuarto?'),
      ], 'Mira la cuadrícula.'),
      4: q('¿Dónde queda 0.02 en una recta de 0 a 1?', [
        no('En el mismo lugar que 0.2', 'El cero después del punto empuja el 2 a las centésimas. ¿Dos centésimas o veinte?'),
        si('Casi pegado al 0'),
        no('Cerca del 1', 'Para estar cerca de 1 necesitaría muchas centésimas. ¿Cuántas tiene?'),
      ], 'Mira las rayitas.'),
      5: { antes: [{ solo: 'cero', di: 'Pasa 0.65 a centésimas y mira cuántas veces cabe 5 en ese número: esas son las rayitas desde el 0.' }] },
      6: {
        antes: [{ elige: '¿Cuánto es 2.45 · 100?', opciones: [
          no('2.4500', 'Agregar ceros al final de un decimal no lo cambia. ¿Cien veces algo es lo mismo que ese algo?'),
          si('245'),
          no('0.0245', 'Ese número es más pequeño, y multiplicar por 100 agranda. ¿Hacia dónde va el punto?'),
        ], bien: 'Mira cómo corre el punto.' }],
        despues: [{ vamos: 6, otra: 'Piensa en el cambio de unidades: 2.45 metros son 245 centímetros. Las cifras son las mismas; solo cambia dónde va el punto.' }],
      },
      8: q('¿Cuánto es 7 · 0.01?', [
        no('700', 'Por 0.01 el número se achica: es una centésima de 7. ¿Puede dar algo más grande?'),
        no('0.7', 'Eso es correr un solo lugar. ¿Cuántos ceros tiene 0.01 antes del 1?'),
        si('0.07'),
      ], 'Dos preguntas: lado y lugares.'),
      9: { pistas: ['Si el número crece, el punto va a la derecha; si se achica, a la izquierda.'] },
      10: q('¿Cómo se escribe el 8 % como decimal?', [
        no('0.8', 'Eso son 80 de cada 100. ¿Cuántas casillas de la cuadrícula son el 8 %?'),
        si('0.08'),
        no('8.0', 'Eso son ocho enteros, ochocientos por ciento. ¿El 8 % es más o menos que el total?'),
      ], 'Mira la cuadrícula.'),
      12: {
        antes: [{ elige: 'En un salón de 80 sillas, ¿cuántas son el 5 %?', opciones: [
          no('5', 'El 5 % no son 5 sillas: es 5 de cada 100. ¿Cuántas sillas hay?'),
          si('4'),
          no('16', 'Eso es dividir 80 entre 5, que sería el 20 %. ¿Cuánto es el 10 % primero?'),
        ], bien: 'Tres piezas sirven para casi todo.' }],
        despues: [{ vamos: 12, otra: 'Es como pagar con monedas: el 10 % es tu moneda grande, el 5 % media moneda y el 1 % la moneda chiquita. Juntas armas cualquier precio.' }],
      },
      13: { antes: [{ solo: 'cero', di: 'El 25 % se arma con dos veces el 10 % y una vez el 5 %. Saca primero el 10 % de 40.' }] },
      14: q('Para el 36 % de 400 juntas 25 %, 10 % y 1 %. ¿Cuánto es el 25 %?', [
        no('25', 'El 25 % no son 25 unidades: es una cuarta parte. ¿Cuánto es la cuarta parte de 400?'),
        si('100'),
        no('40', 'Ese es el 10 %. El 25 % es una porción más grande.'),
      ], 'Mira cómo se arma.'),
      15: { pistas: ['Saca el 10 % de 600 y de ahí la mitad y la décima.'] },
      16: q('Un arriendo de 600 mil sube 15 %. ¿Por cuánto se multiplica para el precio nuevo en un solo paso?', [
        no('Por 0.15', 'Eso da solo el aumento, no el precio nuevo. ¿Dónde quedó el precio de antes?'),
        si('Por 1.15'),
        no('Por 15', 'Eso haría el precio quince veces más caro. Un aumento del 15 % es pequeño.'),
      ], 'Ese número tiene nombre: el factor.'),
      17: { antes: [{ solo: 'cero', di: 'Multiplicar por 0.65 es quedarse con 65 de cada 100. Lo que falta para 100 es lo que bajó.' }] },
      18: {
        antes: [{ elige: 'Un precio de 100 sube 30 % y luego baja 20 %. ¿Cuánto queda?', opciones: [
          no('110', 'Restar los porcentajes supone que los dos se sacan de 100. ¿De qué precio se saca la bajada?'),
          si('104'),
          no('100', 'Para volver a 100, la bajada tendría que ser igual a lo que subió. ¿El 20 % de 130 es 30?'),
        ], bien: 'Mira los factores.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una escalera eléctrica: subes 30 escalones y luego bajas el 20 % de donde estás, no de donde empezaste.' }],
      },
      19: { pistas: ['El segundo cambio se saca de lo que quedó tras subir, no de 100.'] },
      20: {
        antes: [{ elige: 'Con 20 % de descuento, un abrigo quedó en 160 mil. ¿Cuánto costaba antes?', opciones: [
          no('192 mil', 'Sumarle el 20 % a 160 lo calcula sobre el precio rebajado. ¿El descuento se sacó de 160?'),
          si('200 mil'),
          no('180 mil', 'Sumar 20 mil es tratar el porcentaje como pesos. ¿De qué precio era el 20 %?'),
        ], bien: 'Para volver se divide.' }],
        despues: [{ vamos: 20, otra: 'Es como deshacer una receta: si duplicaste una receta, para volver no restas, divides entre 2. El factor se deshace dividiendo.' }],
      },
      21: { pistas: ['5 000 es el 125 % del precio de antes. ¿Qué operación deshace multiplicar por 1.25?'] },
      22: q('Una bicicleta de 900 000 sube 8 %. ¿De cuánto es el aumento?', [
        no('8 pesos', 'Un porcentaje no son pesos sueltos: es una parte del precio.'),
        no('720 000', 'Eso sería el 80 %. ¿Cómo se escribe el 8 % como decimal?'),
        si('72 000'),
      ], 'Hay dos caminos.'),
      24: q('Un precio de 100 sube 10 % y después baja 10 %. ¿Cómo queda?', [
        no('Igual, 100', 'La bajada se saca de 110, no de 100. ¿Cuánto es el 10 % de 110?'),
        si('En 99'),
        no('En 101', 'Si la bajada se saca de un número mayor, quita más de lo que subió. ¿El resultado sube o baja?'),
      ], 'Es uno de los errores. Hay más.'),
      26: q('Un televisor de 1 200 000 baja 25 %. ¿Por cuánto multiplicas?', [
        no('Por 0.25', 'Eso da lo que te descuentan, no lo que pagas.'),
        no('Por 1.25', 'Eso sube el precio. ¿El televisor subió o bajó?'),
        si('Por 0.75'),
      ], 'Así lo pregunta el examen.'),
      27: { pistas: ['Subir 6 % es quedarse con el precio más una parte pequeña.'] },
    },
    final: { elige: 'Para cerrar: un celular cuesta 800 000 y tiene 15 % de descuento. ¿Cuánto pagas?', opciones: [
      no('920 000', 'Eso le sumó el 15 %. ¿Un descuento hace pagar más?'),
      si('680 000'),
      no('785 000', 'Restar 15 mil es tratar el porcentaje como pesos. ¿Cuánto es el 10 % de 800 000?'),
    ], bien: 'Punto que corre, piezas de 10 %, 5 % y 1 %, y factores: ya lees cualquier etiqueta.' },
  };
})();
