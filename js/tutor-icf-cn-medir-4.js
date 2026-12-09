// Clase con tutor de icf-cn-medir-4 (relaciones entre cantidades: directa, inversa y al cuadrado).
// Antes de cada explicación va una predicción cotidiana; los errores son creer que todo lo que crece es directo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-4'] = {
    saludo: 'Hoy vas a descubrir cómo cambian dos cantidades juntas: unas crecen a la par, otras se reparten y otras se disparan. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Una boleta de cine cuesta 8 mil pesos. ¿Qué pasa con lo que pagas si compras más boletas?', [
        no('Sigue igual: el precio es fijo', 'El precio de una boleta es fijo, sí. ¿Pero pagas lo mismo por una que por cuatro?'),
        si('Cambia: más boletas, más dinero'),
        no('Baja, porque hay descuento', 'Nadie habló de descuentos. Con el mismo precio por boleta, ¿qué pasa al llevar más?'),
      ], 'A esa manera de ir juntas se le llama relación.'),
      3: q('Algo pasó de 7 a 28. ¿Cuántas veces creció?', [
        no('21 veces', 'Restar dice cuánto se agregó, no cuántas veces cabe el 7 en el 28.'),
        si('4 veces'),
        no('35 veces', 'Sumar no cuenta veces. Prueba: ¿cuántos sietes necesitas para llegar a 28?'),
      ], 'Las palabras doble, mitad y triple dicen por cuánto.'),
      4: { antes: [{ solo: 'cero', di: 'Doble es multiplicar por 2, mitad es dividir entre 2. Para saber cuántas veces creció algo, divide el número nuevo entre el de antes.' }] },
      5: q('Una bicicleta va a 20 km por hora. En dos horas, ¿qué pasa con la distancia?', [
        no('Sigue en 20 km', 'Si siguiera en 20, la bicicleta habría estado quieta la segunda hora.'),
        si('Crece a 40 km'),
        no('Baja a 10 km', 'Andar más tiempo no te devuelve. ¿Qué le pasa a la distancia?'),
      ], 'Cambia una y mira la otra.'),
      7: q('Un pan cuesta 500 pesos. Si compras el doble de panes, ¿qué pasa con el precio?', [
        no('Sube un poquito', 'Cada pan nuevo cuesta lo mismo que el primero. ¿Cuánto más pagas?'),
        si('También se duplica'),
        no('Se queda igual', 'Te llevas más panes. ¿Te los regalan?'),
      ], 'Eso es una relación directa.'),
      9: {
        antes: [{ elige: '4 lapiceros cuestan 10 mil. ¿Qué te conviene calcular primero para llenar la tabla?', opciones: [
          no('10 mil por 4', 'Multiplicar daría 40 mil por 4 lapiceros: más caro que lo que dice el dato.'),
          si('Cuánto vale un solo lapicero'),
          no('10 mil menos 4', 'Restar pesos menos lapiceros mezcla dos cosas distintas. ¿Qué vale uno?'),
        ], bien: 'Con eso se llena toda la tabla.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta para 4 personas: si sabes cuánto lleva cada plato, la preparas para 6 o para 10 sin adivinar.' }],
      },
      10: { pistas: ['Precio de uno: 30 mil entre 5 cuadernos.', 'Para el precio multiplicas; para saber cuántos compras con cierta plata, divides.'] },
      11: q('5 kilos de yuca cuestan 15 mil. ¿Cuánto cuestan 9 kilos?', [
        no('19 mil: sumo 4 mil por 4 kilos más', 'Sumaste mil por kilo. ¿Cuánto vale de verdad un kilo?'),
        si('27 mil'),
        no('45 mil', 'Multiplicaste 15 por 3 como si 9 kilos fueran tres veces 5. ¿Lo son?'),
      ], 'Dos pasos: uno y luego todos.'),
      12: { antes: [{ solo: 'cero', di: 'Primero divide los 14 mil entre los 4 kilos para saber cuánto vale uno. Después multiplica ese valor por 6.' }] },
      13: q('Un camión mueve un montón de arena en 24 horas. Con dos camiones iguales, ¿cuánto tardan?', [
        no('48 horas', 'Más camiones trabajando juntos, ¿demoran más o menos?'),
        si('12 horas'),
        no('24 horas', 'El segundo camión también carga arena. ¿No ayuda en nada?'),
      ], 'Eso es una relación inversa.'),
      15: q('Un taxi de 24 mil se paga entre varios. ¿Qué pasa con lo que paga cada uno si viajan más personas?', [
        no('Paga más', 'El taxi cuesta lo mismo. Si lo reparten más personas, ¿le toca más a cada una?'),
        si('Paga menos'),
        no('Paga igual', 'Si cada uno pagara igual que solo, el taxista cobraría más de 24 mil.'),
      ], 'Busca un total fijo que se reparte.'),
      16: { pistas: ['Duplica la primera cosa e imagina si la segunda sube o baja.', 'Busca un total que no cambia: una alberca, un libro, un trabajo.'] },
      17: {
        antes: [{ elige: '6 máquinas iguales hacen un trabajo en 10 horas. Con 4 máquinas, ¿cuántas horas tardan?', opciones: [
          no('6.7 horas', 'Menos máquinas para el mismo trabajo, ¿terminan antes?'),
          si('15 horas'),
          no('8 horas', 'Restaste 2 horas por las 2 máquinas que faltan. Piensa en el trabajo total.'),
        ], bien: 'Mira el trabajo como un rectángulo de casillas.' }],
        despues: [{ vamos: 17, otra: 'Piensa en pintar una pared con amigos: la pared no cambia. Si llegan menos amigos, cada uno pinta más y tardan más.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Lo fijo es el trabajo: bombas por horas. Calcúlalo primero y luego repártelo entre las bombas nuevas.' }] },
      19: q('¿Cuánto es 5 al cuadrado?', [
        no('10', 'Eso sería 5 por 2, el doble. El 2 pequeño dice otra cosa.'),
        si('25'),
        no('52', 'No se pega el 2 al lado del 5. Dibuja 5 filas de 5 puntos.'),
      ], 'Mira de dónde sale el nombre.'),
      20: { pistas: ['8 por 8 es lo primero.', 'En la segunda, primero 3 por 3, y después por 2.'] },
      21: q('Un patio cuadrado de lado 1 usa una baldosa. Si el lado se duplica, ¿cuántas baldosas usa?', [
        no('2 baldosas', 'Crece a lo largo y también a lo ancho. Dibuja un cuadrado de 2 por 2.'),
        si('4 baldosas'),
        no('3 baldosas', 'Cuenta las filas y las columnas de un patio de lado 2.'),
      ], 'Algunas cosas crecen con el cuadrado.'),
      23: q('Una canica avanza 2 m en el primer segundo de una rampa, y la distancia crece con el cuadrado del tiempo. ¿Cuánto lleva a los 2 segundos?', [
        no('4 metros', 'Así sería si fuera directa: el doble. Pero aquí el tiempo va al cuadrado.'),
        si('8 metros'),
        no('6 metros', 'No se suma de a poco. Haz 2 al cuadrado y multiplícalo por los metros del primer segundo.'),
      ], 'Mira cómo va acelerando.'),
      24: { pistas: ['Primero el tiempo por sí mismo.', 'Luego multiplícalo por los 3 m del primer segundo.'] },
      25: q('Duplicas una cantidad y la otra pasa de 8 a 32. ¿Qué relación es?', [
        no('Directa', 'En la directa la otra se duplica. ¿32 es el doble de 8?'),
        no('Inversa', 'En la inversa la otra baja a la mitad. Aquí subió.'),
        si('Al cuadrado'),
      ], 'Duplica y mira el factor.'),
      26: { antes: [{ solo: 'cero', di: 'Prueba única: duplica la primera cantidad. Si la otra se multiplica por 2, es directa; si queda a la mitad, inversa; si por 4, al cuadrado.' }] },
      27: {
        antes: [{ elige: 'A 30 km/h una moto frena en 6 m. La distancia crece con el cuadrado de la rapidez. ¿Cuánto frena a 90 km/h?', opciones: [
          no('18 m', 'Ese sería el resultado si fuera directa. ¿Qué tipo de relación te dijeron?'),
          si('54 m'),
          no('66 m', 'Sumaste 60 a 6. Primero mira cuántas veces creció la rapidez.'),
        ], bien: 'Tres pasos. Míralos.' }],
        despues: [{ vamos: 27, otra: 'Por eso en la carretera un poco más de velocidad pide mucho más espacio para frenar: no crece a la par, se dispara.' }],
      },
      28: { pistas: ['Divide 100 entre 20 para saber cuántas veces creció.', 'Eleva ese número al cuadrado y multiplícalo por 3.'] },
      29: q('10 obreros tardan 9 días. Con 5 obreros, ¿cuánto tardan?', [
        no('4.5 días', 'Con la mitad de gente, ¿terminan más rápido? Piensa en el trabajo total.'),
        si('18 días'),
        no('9 días', 'Faltan cinco obreros. ¿No se nota en el tiempo?'),
      ], 'Tres errores que cambian la respuesta.'),
      31: q('La distancia de frenado crece con el cuadrado de la rapidez. Si la rapidez se duplica, la distancia…', [
        no('Se duplica', 'Eso pasaría si fuera directa. Aquí la rapidez va al cuadrado.'),
        si('Se multiplica por 4'),
        no('Queda a la mitad', 'Ir más rápido no ayuda a frenar en menos espacio.'),
      ], 'Así lo pregunta el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Si presión por volumen da siempre lo mismo, cuando una sube la otra tiene que bajar en la misma proporción.' }] },
    },
    final: { elige: 'Para cerrar: el lado de una pantalla cuadrada se triplica. ¿Qué pasa con el área?', opciones: [
      no('Se triplica', 'El lado crece a lo largo y a lo ancho a la vez. ¿Es directa?'),
      no('Queda en un tercio', 'Agrandar el lado no achica el área. Eso sería una relación inversa.'),
      si('Se multiplica por 9'),
    ], bien: 'Duplica o triplica y mira el factor: así se reconoce cada relación.' },
    nota: 'Los ejemplos son ideales: máquinas idénticas, precios sin descuento y frenado que depende solo de la rapidez. En la vida real influyen más cosas.',
  };
})();
