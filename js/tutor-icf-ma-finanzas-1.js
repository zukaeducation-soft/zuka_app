// Clase con tutor de icf-ma-finanzas-1 (porcentajes de una cantidad, capital, tasa y período, interés simple y compuesto,
// cuándo se duplica la plata y errores comunes). Las preguntas siguen los ahorros de Mateo y de su abuela.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-1'] = {
    saludo: 'Hoy vas a entender por qué una deuda crece y por qué ahorrar temprano rinde más. Yo te pregunto antes y la figura te muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Mateo tiene 80 000 pesos. ¿Cuánto es el 10 %?', [
        no('800', 'Ese sería el 1 %: corriste el punto dos lugares. El 10 % es una de diez partes.'),
        si('8 000'),
        no('70 000', 'Eso es lo que queda si le quitas el 10 %. Te preguntan el pedazo, no lo que sobra.'),
      ], 'Con ese pedazo se arman los demás. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Arma el 12 % como 10 % más dos veces el 1 %. Saca primero el 10 % de 350 000.' }] },
      3: q('Se prestan 750 000 al 4 % mensual durante 3 meses. ¿Cuántas veces se cobra el 4 %?', [
        no('Una vez', 'La tasa dice «mensual»: se cobra cada mes. ¿Cuántos meses dura el préstamo?'),
        si('Tres veces'),
        no('Doce veces', 'Doce son los meses de un año, pero el préstamo no dura un año. ¿Cuánto dura?'),
      ], 'Mira cómo se arma el interés.'),
      4: { pistas: ['El 1 % de 900 000 se saca corriendo el punto dos lugares.', 'Ese interés se repite cada mes. Al final, suma el capital.'] },
      5: q('Prestas 200 mil al 10 % por un año. ¿Cuánto te devuelven al final?', [
        no('20 mil', 'Eso es solo lo que se paga por usar tu plata. ¿Y los 200 mil que prestaste?'),
        si('220 mil'),
        no('210 mil', 'Mira cuánto es el 10 % de 200 mil. ¿Es 10 mil?'),
      ], 'Capital más interés. Mira.'),
      7: q('200 mil al 3 % mensual simple. El primer mes se ganan 6 mil. ¿Cuánto se gana el tercer mes?', [
        no('Más de 6 mil, porque ya hay más plata', 'Eso pasa en otra clase de interés. En el simple, ¿de qué cantidad se saca siempre el 3 %?'),
        si('6 mil, igual que el primero'),
        no('18 mil', 'Ese es lo ganado en los tres meses juntos. La pregunta es solo por el tercer mes.'),
      ], 'Simple suma lo mismo. Mira.'),
      8: { pistas: ['Un bloque es el 6 % de 150.', 'Cinco bloques encima del capital.'] },
      9: {
        antes: [{ elige: '360 000 pesos al 3 % mensual simple, 8 meses. ¿Qué calculas primero?', opciones: [
          no('360 000 por 8', 'Multiplicar el capital por los meses no tiene sentido: no te cobran la deuda ocho veces.'),
          si('El interés de un mes'),
          no('El 3 % de 8', 'El porcentaje se saca de la plata, no de los meses. ¿De qué cantidad sale el 3 %?'),
        ], bien: 'Mira cada cuenta.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un arriendo: cada mes pagas lo mismo, así que el total es el pago de un mes por los meses. El interés simple funciona igual.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Primero el interés de un mes. Después pregúntate cuántas veces cabe ese pedazo en el total cobrado.' }] },
      11: {
        antes: [{ elige: 'Dos ahorros de 200 mil al 50 % anual: uno simple y otro compuesto. Al año 1 tienen 300 mil. ¿Y al año 2?', opciones: [
          no('Los dos tienen 400 mil', 'El compuesto saca el 50 % de lo que hay ahora. ¿Cuánto hay al empezar el año 2?'),
          si('El compuesto tiene más'),
          no('El simple tiene más', 'El simple suma siempre 100 mil. ¿El compuesto suma más o menos que eso en el año 2?'),
        ], bien: 'El interés también gana interés. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una bola de nieve que rueda: cada vuelta recoge nieve según lo grande que ya está. La del simple recoge siempre lo mismo.' }],
      },
      12: { pistas: ['Año 1: el 10 % de 1 000 encima.', 'Año 2: el 10 % de lo que había al cerrar el año 1.'] },
      13: { antes: [{ solo: 'cero', di: 'Avanza de a un año y mira la barra del compuesto: cada año sube un poco más que el anterior.' }] },
      14: q('600 000 al 5 % compuesto. Al año 1 hay 630 000. ¿De qué cantidad se saca el 5 % del año 2?', [
        no('De 600 000, lo que se ahorró', 'Eso sería interés simple. En el compuesto, ¿qué hay en la cuenta al empezar el año 2?'),
        si('De 630 000'),
        no('De 30 000, lo que se ganó', 'El interés sale de todo lo que hay, no solo de lo ganado. ¿Cuánto hay en total?'),
      ], 'Mira año por año.'),
      15: { pistas: ['El 25 % es la cuarta parte.', 'Para el año 2, saca la cuarta parte de lo que dio el año 1.'] },
      16: q('Una tasa es del 2 % mensual y el préstamo dura un año. ¿Cuántas veces se cobra el 2 %?', [
        no('Una vez', 'La tasa es por mes, no por año. ¿Cuántos meses tiene un año?'),
        si('Doce veces'),
        no('Dos veces', 'El 2 es la tasa, no el tiempo. Cuenta los períodos que caben en el plazo.'),
      ], 'Tasa y tiempo deben hablar del mismo período.'),
      17: { pistas: ['Cuenta los trimestres de un año.', 'Cada trimestre suma el 5 %.'] },
      18: {
        antes: [{ elige: 'Un crédito cobra 1.5 % mensual simple durante 2 años. ¿Por cuántos períodos multiplicas?', opciones: [
          no('Por 2', 'Los 2 están en años y la tasa en meses: no hablan el mismo idioma. Pásalos a meses.'),
          si('Por 24'),
          no('Por 12', 'Doce meses es un año. ¿Cuánto dura el crédito?'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 18, otra: 'Si te pagan por hora y trabajaste dos días, primero cuentas las horas, no los días. Con la tasa pasa igual.' }],
      },
      19: {
        antes: [{ solo: 'cero', di: 'Pasa todo a meses: dos años y medio son 30 meses. Luego mira cuántos trimestres de 3 meses caben.' }],
        pistas: ['Un trimestre son 3 meses.', '¿Cuántas veces cabe 3 en 30?'],
      },
      20: q('Al 10 % anual, ¿cuál duplica la plata primero: simple o compuesto?', [
        no('El simple', 'El simple suma siempre el 10 % del inicio. ¿Y la otra cuenta, que gana sobre lo ganado, suma más o menos?'),
        si('El compuesto'),
        no('Los dos al mismo tiempo', 'Si al año 2 ya tienen distinto, ¿cómo llegarían juntos al doble?'),
      ], 'Mira cuántos años tarda cada uno.'),
      21: { pistas: ['La raya del doble está en dos veces lo de hoy.', 'Busca el primer año en que cada punto queda encima de la raya.'] },
      22: { pistas: ['Sube la tasa al 20 %.', 'Avanza año por año hasta que el compuesto pase la raya.'] },
      23: q('2 000 000 al 20 % compuesto. Al año 1 hay 2 400 000. ¿Cuánto se gana en el año 2?', [
        no('400 000, como el año 1', 'Eso es tratar el compuesto como simple. ¿De qué cantidad se saca el 20 % del año 2?'),
        si('480 000'),
        no('800 000', 'Eso sería el doble del año 1. El 20 % de 2 400 000, ¿da tanto?'),
      ], 'Mira los dos errores.'),
      24: { pistas: ['¿Cuánto había al cerrar el año 1?', 'El 10 % de ese saldo es lo que se suma en el año 2.'] },
      25: q('100 mil al 10 % compuesto. ¿Qué debe decir la tabla en el año 0?', [
        no('110 mil', 'En el año 0 todavía no ha pasado ningún año. ¿Ya se ganó algún interés?'),
        si('100 mil'),
        no('10 mil', 'Ese sería el interés de un año. En el año 0, ¿qué hay en la cuenta?'),
      ], 'Mira cómo se descartan las tablas.'),
      26: { pistas: ['En el mes 0 está la deuda original.', 'Cada mes se multiplica por 1.2.'] },
      27: {
        antes: [{ solo: 'cero', di: 'La abuela tiene menos tasa, pero cada año gana sobre lo ganado. Avanza despacio y compara año por año.' }],
        pistas: ['El simple de Mateo suma 12 mil cada año.', 'El compuesto de la abuela multiplica por 1.1: busca cuándo lo alcanza.'],
      },
    },
    final: { elige: 'Para cerrar: una tarjeta cobra 3 % mensual compuesto y no pagas nada en 3 meses. ¿Qué pasa con la deuda?', opciones: [
      no('Sube exactamente el 9 %', 'Sumar 3 + 3 + 3 trata el compuesto como simple. ¿De qué saldo se cobra el segundo mes?'),
      si('Sube un poco más del 9 %'),
      no('Sube el 3 %, porque es la tasa', 'El 3 % es de un mes. Pasan tres meses: ¿se cobra una sola vez?'),
    ], bien: 'Simple suma, compuesto multiplica, y tasa y tiempo en el mismo período: ya entiendes el interés.' },
    nota: 'Se usan tasas fijas y sin cobros extra; los créditos reales suman seguros y comisiones, y los bancos anuncian tasas efectivas anuales.',
  };
})();
