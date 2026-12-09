// Clase con tutor de icf-ma-proporcion-4 (tasas, velocidad, tiempo con minutos, encuentros, persecuciones, llaves juntas y monedas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-4'] = {
    saludo: 'Hoy vas a entender las tasas: kilómetros por hora, pesos por kilo, litros por minuto. Con ellas sabrás cuándo se encuentran dos buses o cuánto tardan dos llaves juntas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Una moto avanza 50 km en una hora y sigue igual. ¿Cuánto lleva en 3 horas?', [
        no('53 km', 'Sumar 3 no cuenta las horas: cada hora agrega sus propios 50 km.'),
        si('150 km'),
        no('Unos 17 km', 'Dividir haría que más tiempo diera menos camino. ¿Tiene sentido?'),
      ], 'Esa rapidez tiene nombre y unidad.'),
      2: q('Una llave echa 60 litros en 5 minutos. ¿Cuántos litros echa por minuto?', [
        no('300', 'Multiplicar daría más litros que los que echó en total. ¿Un minuto echa más que cinco?'),
        si('12'),
        no('55', 'Restar mezcla litros con minutos. Reparte los litros entre los minutos.'),
      ], 'Eso es una tasa.'),
      4: q('¿Cuántas horas son 45 minutos?', [
        no('0.45', 'Una hora no tiene 100 minutos sino 60. ¿Qué parte de 60 son 45?'),
        si('0.75'),
        no('0.5', 'Media hora son 30 minutos. 45 es más que eso.'),
      ], 'Minutos a horas: siempre entre 60.'),
      5: { antes: [{ solo: 'cero', di: 'Piensa en el reloj: 0.25 es un cuarto de vuelta del minutero, 0.5 media vuelta y 0.75 tres cuartos.' }] },
      6: q('500 gramos de café cuestan 10 000 y 250 gramos cuestan 6 000. ¿Cuál sale más barato por gramo?', [
        no('El de 250, porque cuesta menos', 'Cuesta menos plata, pero también trae menos café. Compara lo que vale un gramo de cada uno.'),
        si('El de 500'),
        no('Salen igual', 'Si salieran igual, el paquete grande costaría el doble del pequeño. ¿Es así?'),
      ], 'Se compara lo que vale una unidad.'),
      7: { pistas: ['Halla cuántos pesos vale un dólar.', 'Divide 100 000 entre ese valor.'] },
      8: q('¿Cuánto es 140 ÷ 80?', [
        no('1.6', 'Sobran 60 después de una vez. ¿Qué parte de 80 son esos 60?'),
        si('1.75'),
        no('60', 'El 60 es lo que sobra, no el resultado de la división.'),
      ], 'Lo que sobra se escribe como parte con punto.'),
      9: { pistas: ['Cuenta cuántas veces cabe completo.', 'Lo que sobra, ¿es la mitad, un cuarto o tres cuartos del divisor?'] },
      10: {
        antes: [{ elige: 'Un carro a 60 km/h viaja media hora. ¿Cuántos kilómetros avanza?', opciones: [
          no('18 km', 'Eso es usar 0.30 como media hora. Media hora es la mitad de una hora: ¿cómo se escribe?'),
          si('30 km'),
          no('120 km', 'Eso sería en dos horas. ¿Media hora es más o menos que una hora?'),
        ], bien: 'Distancia es velocidad por tiempo.' }],
        despues: [{ vamos: 10, otra: 'Si caminas por un pasillo de baldosas y pisas 60 cada hora, en media hora pisas la mitad. El tiempo siempre en horas, como pide km/h.' }],
      },
      11: { pistas: ['Tiempo es distancia entre velocidad.', 'El 60 cabe dos veces en 150 y sobra la mitad de 60.'] },
      12: q('Una persona camina 14 km a 4 km/h. ¿Qué operación da el tiempo?', [
        no('14 · 4', 'Eso daría 56, que serían kilómetros, no horas. ¿Se multiplica o se divide?'),
        si('14 ÷ 4'),
        no('4 ÷ 14', 'Dividir al revés da menos de una hora para 14 km a pie. ¿Tiene sentido?'),
      ], 'Con dos datos sale el tercero.'),
      13: { antes: [{ solo: 'cero', di: 'Si falta la distancia, multiplica. Si falta el tiempo o la velocidad, divide la distancia entre el otro.' }] },
      14: {
        antes: [{ elige: 'Vas 180 km a 90 km/h y otros 180 km a 45 km/h. ¿Cuál es tu velocidad media?', opciones: [
          no('67.5 km/h', 'Ese es el punto medio entre 90 y 45. Pero en el tramo lento pasaste mucho más tiempo.'),
          si('60 km/h'),
          no('135 km/h', 'Sumar velocidades da más que el tramo más rápido. ¿Puedes ir en promedio más rápido que tu máximo?'),
        ], bien: 'Toda la distancia entre todo el tiempo.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un día con 2 horas de clase alegre y 4 de clase aburrida: el día se siente más aburrido que alegre, porque pesa lo que dura más.' }],
      },
      15: { pistas: ['Calcula cuántas horas dura cada tramo.', 'Divide la distancia total entre el tiempo total.'] },
      16: q('Dos carros salen uno hacia el otro a 50 y 30 km/h. ¿Cuánto se acercan cada hora?', [
        no('20 km', 'Restar sirve cuando uno persigue al otro. Aquí los dos se mueven para juntarse.'),
        si('80 km'),
        no('50 km', 'Ese es solo el primero. El otro también avanza hacia él.'),
      ], 'De frente o detrás cambia la cuenta.'),
      17: { pistas: ['Uno persigue al otro: ¿cuántos km descuenta cada hora?', 'Divide la ventaja entre esa diferencia.'] },
      18: q('Dos buses salen de las puntas de una vía de 270 km, a 50 y 40 km/h. ¿Cuándo se encuentran?', [
        no('A las 27 horas', 'Restaste las velocidades. Van de frente: cada hora se acercan lo que avanzan los dos.'),
        si('A las 3 horas'),
        no('A las 5.4 horas', 'Solo usaste la velocidad de uno. El otro también está acortando la vía.'),
      ], 'Mira cómo se acortan.'),
      19: { antes: [{ solo: 'cero', di: 'Van de frente: suma las dos velocidades. Eso es lo que se acercan cada hora.' }] },
      20: {
        antes: [{ elige: 'Un camión con 50 km de ventaja va a 50 km/h y un carro lo sigue a 70. ¿En cuánto lo alcanza?', opciones: [
          no('En 1 hora: 70 es más que 50', 'Ir más rápido no basta: primero hay que comerse la ventaja. ¿Cuánto descuenta cada hora?'),
          no('En unos 0.4 horas', 'Sumaste las velocidades, pero van en la misma dirección. ¿Se acercan tanto?'),
          si('En 2.5 horas'),
        ], bien: 'Detrás, las velocidades se restan.' }],
        despues: [{ vamos: 20, otra: 'En una escalera eléctrica que sube, si caminas hacia arriba vas más rápido que alguien quieto: lo que te acercas cada segundo es la diferencia de los dos ritmos.' }],
      },
      21: { pistas: ['Resta las velocidades.', 'Divide la ventaja entre esa resta.'] },
      22: q('En una gráfica distancia-tiempo, ¿qué significa que dos rectas se crucen?', [
        no('Que van a la misma velocidad', 'Con la misma velocidad las rectas serían paralelas. ¿Las paralelas se cruzan?'),
        si('Que están en el mismo kilómetro a la misma hora'),
        no('Que uno se detuvo', 'Detenerse se ve como una recta acostada. Cruzarse es otra cosa.'),
      ], 'Mira cómo se dibuja la persecución.'),
      23: { pistas: ['Halla dónde va el camión a las 2 horas.', 'El carro sale del cero: divide esa distancia entre 2.'] },
      24: q('Un camión a 50 km/h sale 3 horas antes que un carro. ¿Qué ventaja tiene cuando arranca el carro?', [
        no('3 km', 'Tres son horas, no kilómetros. ¿Cuánto avanza el camión en esas horas?'),
        si('150 km'),
        no('53 km', 'Sumar horas y velocidad mezcla unidades. Cada hora el camión avanza 50.'),
      ], 'Salir antes es tener ventaja.'),
      25: { pistas: ['La ventaja ya te la dan: 30 km.', 'Divide esa ventaja entre la diferencia de velocidades.'] },
      26: {
        antes: [{ elige: 'Una llave llena un tanque en 10 horas y otra en 15. Abiertas las dos, ¿cuánto tardan?', opciones: [
          no('25 horas', '¿Con dos llaves abiertas el tanque se llena más despacio? Piensa: ¿ayudan o estorban?'),
          no('12.5 horas', 'Ese es el punto medio. Pero juntas deben ser más rápidas que la más rápida sola.'),
          si('6 horas'),
        ], bien: 'Se suman las partes del tanque, no las horas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos pintando una pared: uno solo tarda 10 horas y el otro 15. Juntos, cada hora la pared avanza lo de los dos, así que terminan antes que cualquiera.' }],
      },
      27: { antes: [{ solo: 'cero', di: 'Parte el tanque en 6 cuadritos. En una hora la primera llena 2 y la segunda 1.' }] },
      28: q('Un tren va a 90 km/h. Para saber cuántos metros avanza por minuto, ¿qué cambias?', [
        no('Solo los kilómetros a metros', 'Así tendrías metros por hora. Te piden por minuto: falta la unidad de abajo.'),
        no('Solo las horas a minutos', 'Así tendrías kilómetros por minuto. Te piden metros: falta la de arriba.'),
        si('Las dos unidades'),
      ], 'Una tasa tiene dos unidades.'),
      29: { pistas: ['30 minutos, ¿qué parte de una hora son?', 'Con el tiempo en horas, divide los 6 km.'] },
      30: q('Un euro vale 4 500 pesos. ¿Cuántos pesos son 300 euros?', [
        no('15 pesos', 'Dividiste: así vas de pesos a euros. Aquí tienes euros y quieres pesos.'),
        si('1 350 000'),
        no('4 800', 'Sumar no convierte monedas. Cada euro vale sus 4 500 pesos.'),
      ], 'Todo a la misma moneda y luego se compara.'),
      31: { pistas: ['De pesos a dólares se divide.', 'Divide 57 000 entre 3 800.'] },
      32: q('Un trote dura 1 hora y 45 minutos. ¿Cuántas horas son?', [
        no('1.45', 'Pegar los minutos tras el punto trata la hora como si tuviera 100 minutos.'),
        si('1.75'),
        no('105', 'Esos son los minutos. La velocidad pide horas.'),
      ], 'Antes de dividir, todo en horas.'),
      33: { pistas: ['15 minutos son un cuarto de hora.', 'Divide 9 km entre las horas con punto.'] },
      34: q('Ida a 40 km/h y vuelta a 120 km/h por el mismo camino. ¿Cuál es el error típico para la velocidad media?', [
        no('Dividir distancia total entre tiempo total', 'Ese es justo el camino correcto. El error es otro atajo más tentador.'),
        si('Promediar 40 y 120'),
        no('Pasar los minutos a horas', 'Eso hay que hacerlo cuando hay minutos. El error que buscas es con las velocidades.'),
      ], 'Ese es uno de cuatro errores.'),
      35: { pistas: ['Calcula el tiempo de cada tramo.', 'Divide los 180 km entre el tiempo total.'] },
      36: q('Un bus sale a las 6:00 y va a 60 km/h. ¿Qué dato falta para saber cuánto tarda?', [
        no('La hora de salida de otro bus', 'Otro bus no cambia este viaje. ¿Qué entra en la cuenta del tiempo?'),
        si('La distancia de A a B'),
        no('Ninguno: basta la velocidad', 'Con solo la velocidad, ¿qué divides entre 60?'),
      ], 'Escribe la cuenta y mira qué número te falta.'),
      37: { pistas: ['Piensa en la cuenta que convierte pesos en dólares.', '¿Qué número va en esa cuenta además de los 500 000?'] },
    },
    final: { elige: 'Para cerrar: dos amigas salen al tiempo de dos pueblos a 12 km uno del otro, caminando una hacia la otra a 4 y 2 km/h. ¿Cuándo se encuentran?', opciones: [
      no('A las 6 horas', 'Restaste las velocidades, pero van de frente. ¿Cuánto se acercan cada hora?'),
      no('A las 3 horas', 'Usaste solo la de 4 km/h. La otra también camina.'),
      si('A las 2 horas'),
    ], bien: 'Tasas, tiempo en horas y velocidades que se suman o se restan: ya resuelves viajes y llaves.' },
    nota: 'Se supone velocidad constante en cada tramo. En la vida real se frena y se acelera: la velocidad media resume todo eso.',
  };
})();
