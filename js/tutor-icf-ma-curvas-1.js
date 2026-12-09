// Clase con tutor de icf-ma-curvas-1 (la parábola: x², simetría, ceros como producto, máximo o mínimo, tiempo o altura y
// lectura de gráficas). Las preguntas usan chorros de agua, balones y piedras que se lanzan.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-1'] = {
    saludo: 'Hoy vas a entender la curva que hace un balón en el aire: dónde sale, dónde cae y qué tan alto llega. Yo pregunto y tú lo pruebas en la figura.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $y = x^2$, ¿cuánto vale y cuando $x = -2$?', [
        no('$-4$', 'Menos por menos, ¿qué signo da? Multiplica $-2$ por $-2$ con cuidado.'),
        si('4'),
        no('$-2$', 'Elevar al cuadrado es multiplicar el número por sí mismo, no dejarlo igual.'),
      ], 'Mira los saltos de la curva.'),
      1: q('En la recta $y = 2x$ cada paso sube 2. En $y = x^2$, de 0 a 1 sube 1 y de 1 a 2 sube 3. ¿Y de 2 a 3?', [
        no('Sube 3 otra vez', 'Si subiera siempre lo mismo, sería una recta. ¿Cuánto es 3 al cuadrado menos 2 al cuadrado?'),
        si('Sube 5'),
        no('Sube 9', 'El 9 es la altura en x = 3, no el salto. ¿Cuánto subió desde la altura anterior?'),
      ], 'Por eso se curva. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica el número por sí mismo. Con un negativo, menos por menos da más.' }] },
      3: {
        antes: [{ elige: 'Un chorro de agua sale en x = 2 y cae en x = 10. ¿Dónde está el punto más alto?', opciones: [
          no('En x = 10, donde termina', 'En x = 10 el agua ya está en el suelo. ¿Está ahí lo más alto?'),
          si('En x = 6'),
          no('En x = 5, la mitad de 10', 'El chorro no sale del 0, sale del 2. ¿Cuál es la mitad entre la salida y la caída?'),
        ], bien: 'La curva es un espejo. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos viven en las calles 2 y 10 y se encuentran a mitad de camino, se ven en la calle que está justo entre los dos: así se halla el eje.' }],
      },
      4: { pistas: ['El punto más alto queda justo entre la salida y la caída.', 'Suma 1 y 7 y parte entre dos.'] },
      5: q('Una curva vale $(x - 3)(x - 4)$. ¿Cuándo vale cero?', [
        no('Cuando x vale 12', 'Doce es lo que dan 3 por 4, pero reemplaza 12 en los paréntesis: ¿alguno da cero?'),
        no('Cuando x vale −3 o −4', 'Reemplaza −3 en $x - 3$: ¿da cero? Cuida el signo.'),
        si('Cuando x vale 3 o 4'),
      ], 'Un producto es cero si un factor es cero. Mira.'),
      6: {
        antes: [{ solo: 'cero', di: 'Iguala cada paréntesis a cero por separado. Cuidado: $x + 5$ se anula con un número negativo.' }],
        pistas: ['¿Qué número hace cero a $x - 2$?', '¿Y qué número hace cero a $x + 5$?'],
      },
      7: q('¿Cómo sabes si una parábola tiene máximo o mínimo?', [
        no('Por el número suelto del final', 'El número suelto dice dónde corta el eje y. ¿Qué término decide hacia dónde abre?'),
        si('Por el signo del término con x²'),
        no('Por cuántos ceros tiene', 'Una parábola con dos ceros puede abrir hacia arriba o hacia abajo. Busca otro detalle.'),
      ], 'Mira cómo abre.'),
      8: { pistas: ['Busca el término con x².', '¿Cuál tiene un menos delante de x²?'] },
      9: {
        antes: [{ elige: 'Un balón sigue $h = -t^2 + 8t$ y cae a los 8 s. Te piden la **altura máxima**. ¿Qué haces?', opciones: [
          no('Respondo 4', 'El 4 sale de la mitad del tiempo: está en segundos. ¿Te piden un tiempo o una altura?'),
          no('Respondo 8', 'Ese es cuándo cae. La altura máxima pasa antes. ¿En qué momento está arriba?'),
          si('Reemplazo la mitad del tiempo en la fórmula'),
        ], bien: 'Mira las tres preguntas de la misma curva.' }],
        despues: [{ vamos: 9, otra: 'Es como un viaje de ida y vuelta: el «cuándo» del punto más lejano lo da el reloj; el «qué tan lejos» lo dice el mapa. Son dos datos distintos.' }],
      },
      10: { pistas: ['Saca primero los ceros: $t$ por algo igual a cero.', 'En la mitad de los ceros, reemplaza para hallar la altura.'] },
      11: q('Una piedra se lanza hacia arriba desde un puente de 15 m. ¿Dónde empieza su gráfica de altura?', [
        no('En cero', 'Al lanzarla, ¿la piedra está en el suelo o arriba del puente?'),
        si('En 15'),
        no('En el punto más alto', 'Al principio todavía no ha subido. ¿Dónde está en el instante cero?'),
      ], 'Mira cómo se descartan las gráficas.'),
      12: { pistas: ['¿Desde qué altura despega?', '¿Sube o baja primero? ¿Dónde termina?'] },
      13: {
        antes: [{ solo: 'cero', di: 'Saca $-5t$ como factor común para hallar los ceros. El punto más alto está en la mitad de los ceros.' }],
        pistas: ['Factoriza: $-5t(t - 6)$.', 'La mitad entre 0 y 6 es el instante del punto más alto.'],
      },
      14: q('Una parábola abre hacia arriba y su vértice está a altura 1. ¿Qué alturas alcanza?', [
        no('Todas, también por debajo de 1', 'Si abre hacia arriba, el vértice es el punto más bajo. ¿Puede bajar de ahí?'),
        si('De 1 hacia arriba'),
        no('Solo la altura 1', 'Desde el vértice la curva sube por los dos lados. ¿Se queda en una sola altura?'),
      ], 'Eso es el rango.'),
    },
    final: { elige: 'Para cerrar: un clavadista sigue $h = -t^2 + 6t$. Te preguntan **cuándo** está más alto. ¿Qué respondes?', opciones: [
      no('A los 9 m', 'Esa es la altura, no el momento. Te preguntan cuándo, en segundos.'),
      si('A los 3 segundos'),
      no('A los 6 segundos', 'A los 6 vuelve a la altura cero. Lo más alto está en el medio.'),
    ], bien: 'Ceros, mitad y reemplazo, y mirar qué piden: ya lees parábolas.' },
    nota: 'Las curvas de los lanzamientos ignoran el aire; con viento o resistencia, el camino real deja de ser una parábola perfecta.',
  };
})();
