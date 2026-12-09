// Clase con tutor de icf-ma-ecuaciones-1 (plantear ecuaciones: la balanza, de la frase a la letra, comprobar, lo que se paga
// una vez y lo que se repite). Cada explicación va precedida de una predicción con cosas de la plaza o de un paseo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-1'] = {
    saludo: 'Hoy vas a convertir problemas con palabras en una ecuación y a resolverla sin adivinar. Yo te pregunto primero y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una caja cerrada y 3 dulces sueltos pesan lo mismo que 11 dulces. ¿Cómo averiguas cuántos hay en la caja sin abrirla?', [
        no('Sumo 11 y 3', 'Si juntas los dulces de los dos lados, la caja queda con más acompañantes, no sola. ¿Qué estorba al lado de la caja?'),
        si('Quito 3 dulces de cada lado'),
        no('Quito 3 dulces solo del lado de la caja', 'Si quitas de un solo plato, la balanza se ladea. ¿Qué tienes que hacer en el otro plato?'),
      ], 'Eso es despejar. Mira.'),
      1: q('Rosa pone una caja cerrada y 2 pesas en un plato y 9 pesas en el otro. La balanza queda derecha. ¿Cuánto guarda la caja?', [
        no('11 kilos', 'Si la caja guardara eso, el plato de la caja pesaría más que el otro. ¿Quedaría derecha?'),
        no('9 kilos', 'La caja no está sola en su plato: la acompañan 2 pesas. ¿Cuánto le falta a ella para igualar?'),
        si('7 kilos'),
      ], 'Sin abrir la caja. Mira cómo.'),
      2: { antes: [{ solo: 'cero', di: 'Un truco: lo que acompaña a la caja es lo que hay que quitar, y se quita igual en el otro plato.' }] },
      3: {
        antes: [{ elige: 'Cuatro cajas y 3 pesas equilibran a dos cajas y 13 pesas. ¿Qué conviene hacer primero?', opciones: [
          no('Quitar 4 cajas de un lado', 'En el otro plato solo hay dos cajas: no puedes quitar cuatro allá. Busca lo que haya en los dos platos.'),
          si('Quitar dos cajas de cada lado'),
          no('Sumar las cajas de los dos lados', 'Sumar de un plato al otro no deja nada solo. ¿Qué tienen en común los dos platos?'),
        ], bien: 'Mira paso a paso.' }],
        despues: [{ vamos: 3, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta lo mismo, siguen empatados. La balanza funciona igual.' }],
      },
      4: { pistas: ['Fíjate qué hay repetido en los dos platos: cajas y pesas.', 'Si en un plato hay 6 cajas y en el otro 4, ¿cuántas puedes quitar de cada uno?'] },
      5: q('Ana tiene x pesos y Beto tiene cuatro más que Ana. ¿Cómo escribes lo de Beto?', [
        no('$4x$', 'Eso sería cuatro veces lo de Ana. ¿«Cuatro más» es multiplicar o agregar?'),
        si('$x + 4$'),
        no('$y$', 'Una letra nueva añade otra incógnita. ¿Puedes decir lo de Beto usando lo que ya sabes de Ana?'),
      ], 'Con una sola letra se escribe todo. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: '«El triple» son tres copias de la barra de Iris. «Menos 5» es cortarle 5 al final, no a cada copia.' }],
        pistas: ['Primero arma tres barras iguales a la de Iris, después corta.', 'Juntos suman 39: Iris más el tío. ¿Cuántas barras de Iris hay en total?'],
      },
      7: {
        antes: [{ elige: 'Dos números suman 37 y uno tiene 9 más que el otro. Ya sabes que el menor es 14. ¿Qué haces antes de responder?', opciones: [
          no('Nada, ya está la respuesta', 'Quizá preguntaban por el otro, o por los dos. ¿Y si te equivocaste en la cuenta?'),
          si('Hallo el otro y compruebo que suman 37'),
          no('Vuelvo a resolver la ecuación igual', 'Repetir la misma cuenta repite el mismo error. Mejor mira si cumple lo que dice el enunciado.'),
        ], bien: 'Mira cómo se comprueba.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar el vuelto en la tienda: no rehaces la cuenta del cajero, miras si lo que te dieron cuadra con lo que pagaste.' }],
      },
      8: { pistas: ['Si los tres fueran iguales, ¿cuánto valdría cada uno?', 'Al de abajo le falta uno y al de arriba le sobra uno: se compensan.'] },
      9: q('Un paseo cobra el bus de 120 mil para todos y 45 mil por persona. ¿Qué parte va con la letra?', [
        no('El bus', 'El bus cuesta lo mismo si van tres o treinta. ¿Cambia con el número de personas?'),
        si('Los 45 mil de cada persona'),
        no('Los dos', 'Si el bus fuera con la letra, lo pagarías una vez por cada viajero. ¿Así se cobra un bus?'),
      ], 'Ese es el dato que más confunde. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'El alquiler se paga una sola vez, juegue quien juegue. Sácalo primero y lo que queda es lo de los jugadores.' }] },
      11: q('Lina pagó 30 mil por un estuche de 6 mil y varios cuadernos de 4 mil. ¿Cuál número va pegado a la c?', [
        no('El 6', 'El estuche es uno solo. ¿Se repite su precio por cada cuaderno?'),
        no('El 30', 'Ese es lo que pagó en total. ¿El total va multiplicando o va al otro lado del igual?'),
        si('El 4'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pregúntate: ¿qué se paga por cada repuesto?', 'La revisión va suelta y el total va al otro lado del igual.'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 50 mil de inscripción y 30 mil por mes. Carlos pagó 230 mil. ¿Qué ecuación sirve?', opciones: [
      no('$50m + 30 = 230$', 'La inscripción se paga una sola vez. ¿Debería multiplicarse por los meses?'),
      si('$30m + 50 = 230$'),
      no('$30m = 230$', 'Faltó algo que Carlos también pagó. ¿Dónde quedó la inscripción?'),
    ], bien: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto: ya planteas ecuaciones.' },
    nota: 'La balanza es una comparación: sirve para sumas y restas; con números negativos la idea de «pesas» ya no alcanza.',
  };
})();
