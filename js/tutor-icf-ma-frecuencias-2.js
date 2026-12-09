// Clase con tutor de icf-ma-frecuencias-2 (intervalos, histogramas, ancho de los tramos y gráficas de líneas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-2'] = {
    saludo: 'Hoy vas a ordenar medidas que casi nunca se repiten: agruparlas en tramos, dibujar un histograma y leer cómo cambia algo con el tiempo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Pesas seis aguacates y ninguna medida se repite. ¿Sirve contar cuántas veces sale cada peso?', [
        no('Sí, igual que con los colores', 'Con colores varias personas dicen lo mismo. Aquí cada peso sale una sola vez: ¿qué dirías al contar?'),
        si('No mucho: todos saldrían una vez'),
        no('Sí, si los pesas dos veces', 'Pesar otra vez no cambia el problema: las medidas siguen siendo distintas entre sí.'),
      ], 'Entonces hay que agruparlas. Mira.'),
      1: q('Nueve corredores llegan en tiempos distintos. ¿Qué conviene para resumirlos?', [
        no('Una barra por cada tiempo', 'Serían nueve barras de altura 1. ¿Eso muestra dónde se juntan los tiempos?'),
        si('Contar cuántos caen en cada tramo de tiempo'),
        no('Quedarse solo con el más rápido', 'El más rápido es un dato. La pregunta es cómo ver a los nueve juntos.'),
      ], 'Esa gráfica tiene nombre.'),
      3: q('El tramo de aguacates va de 200 a menos de 250 gramos. ¿En qué tramo va uno de exactamente 250?', [
        no('En ese mismo, porque toca el borde', '«Menos de 250» deja afuera el propio 250. ¿Puede un dato estar en dos tramos?'),
        si('En el siguiente'),
        no('En ninguno', 'Todo dato debe caer en algún tramo. Si no entra aquí, ¿dónde empieza el próximo?'),
      ], 'Cada signo del borde dice eso. Mira.'),
      5: q('En el tramo $[60, 70)$, ¿cuál de estos números NO entra?', [
        no('60', 'El 60 está junto al corchete. ¿El corchete incluye su borde o lo deja?'),
        no('65', 'El 65 queda entre los dos bordes, bien adentro.'),
        si('70'),
      ], 'Revisemos uno por uno.'),
      6: { pistas: ['El número que toca el corchete entra.', 'El número que toca el paréntesis se va al tramo siguiente.'] },
      7: q('En un histograma con tramos iguales, ¿qué dice la altura de una barra?', [
        no('El valor de los datos de ese tramo', 'Los valores están abajo, en los bordes. Arriba se lee otra cosa.'),
        si('Cuántos datos cayeron en ese tramo'),
        no('El ancho del tramo', 'El ancho se ve acostado, abajo. La altura mide hacia arriba.'),
      ], 'Por eso las barras van pegadas.'),
      9: q('Edades de 10 personas en tramos de 10 años. Al terminar, ¿cuánto deben sumar las barras?', [
        no('El último borde, 50', 'Ese es donde termina el último tramo, no cuántas personas hay.'),
        si('10'),
        no('Depende del ancho', 'Cambiar el ancho cambia las barras, pero ¿cambia cuántas personas hay?'),
      ], 'Un tramo a la vez. Mira.'),
      10: { antes: [{ solo: 'cero', di: 'Toma un dato y pregúntate entre qué múltiplos de 5 está. Si es justo un múltiplo de 5, va en el tramo que empieza ahí.' }], pistas: ['El 10 y el 15 son bordes: van en el tramo que empiezan.', 'Revisa que las barras sumen los 8 datos.'] },
      11: {
        antes: [{ elige: 'Edades de 12 personas. Si cambias los tramos de 5 años por tramos de 10, ¿qué pasa?', opciones: [
          no('Hay más personas', 'Las personas son las mismas 12. ¿Qué cambia es cuántas personas, o cómo se juntan?'),
          si('Hay menos barras y más llenas'),
          no('Todo queda igual', 'Si los tramos crecen, cada uno abarca más edades. ¿Caben los mismos datos en cada barra?'),
        ], bien: 'Mira cómo cambia la forma.' }],
        despues: [{ vamos: 11, otra: 'Es como guardar medias en cajones: con muchos cajones pequeños cada uno tiene pocas; con pocos cajones grandes cada uno tiene más. Las medias son las mismas.' }],
      },
      13: q('Con los mismos 10 datos, ¿qué ancho de tramo puede juntar más datos en un solo tramo?', [
        no('El ancho 5', 'Un tramo angosto abarca pocos números. ¿Cabe más gente en un pasillo estrecho o en uno amplio?'),
        si('El ancho 15'),
        no('Da igual el ancho', 'Si fuera igual, el histograma no cambiaría al cambiar el ancho. ¿Viste que cambió?'),
      ], 'Se comprueba contando.'),
      14: { pistas: ['Prueba un ancho y cuenta los puntos del tramo más lleno.', 'Si sale más de 4, prueba un ancho menor; si sale menos, uno mayor.'] },
      15: q('En una gráfica de líneas, el día va abajo y los clientes a la izquierda. ¿Qué dice un punto?', [
        no('Solo el día', 'Si solo dijera el día, todos estarían a la misma altura. ¿Qué indica la altura?'),
        si('Qué día fue y cuántos clientes hubo'),
        no('Solo los clientes', 'Si solo dijera clientes, ¿cómo sabrías cuándo fue?'),
      ], 'Se ubica con los dos ejes.'),
      16: { antes: [{ solo: 'cero', di: 'Primero camina por abajo hasta el día; después sube hasta la altura de la cantidad. Ahí va el punto.' }] },
      17: q('Temperatura de un salón cada dos horas. Si la línea va hacia arriba, ¿qué pasa?', [
        no('Pasa más tiempo', 'El tiempo siempre corre hacia la derecha, suba o baje la línea. ¿Qué mide la altura?'),
        si('La temperatura sube'),
        no('La temperatura baja', 'Más alto en la gráfica es más grados. ¿Subir es ganar o perder grados?'),
      ], 'Y entre dos puntos no se midió nada.'),
      18: { pistas: ['Compara cada número con el siguiente.', 'Si los dos son iguales, no sube ni baja.'] },
      19: q('Panes sobrantes: 40, 20, 30 y 10 en cuatro días. ¿En qué orden se unen los puntos?', [
        no('Del menor al mayor', 'Eso ordena por cantidad y pierde el tiempo. ¿Qué eje manda el orden?'),
        si('En el orden de los días'),
        no('Da igual el orden', 'Si unes en otro orden, la línea contaría otra historia. ¿Qué pasó primero?'),
      ], 'Un dato, un punto. Mira.'),
      21: {
        antes: [{ elige: '¿Qué significa que una línea «suba sin parar» en un tramo?', opciones: [
          no('Que el último punto queda más alto que el primero', 'Puede subir, bajar y volver a subir y aun así terminar más alto. ¿Eso es «sin parar»?'),
          si('Que cada punto queda más alto que el anterior'),
          no('Que la línea es muy empinada', 'Empinada habla de cuánto sube, no de si se detiene. Busca puntos seguidos.'),
        ], bien: 'Busquemos ese tramo en la línea.' }],
        despues: [{ vamos: 21, otra: 'Es como una racha de victorias: cuenta mientras ganes partido tras partido. Con la primera derrota, la racha se acaba.' }],
      },
      22: { pistas: ['Recorre la línea de izquierda a derecha y cuenta pasos seguidos hacia arriba.', 'Una racha se corta con el primer paso que no sube.'] },
      23: q('Un tramo va de 26 a 26. ¿Qué hace?', [
        no('Sube', 'Para subir, el final debe quedar más alto que el comienzo. ¿Es así?'),
        no('Baja', 'Para bajar, el final debe quedar más abajo. Compara los dos números.'),
        si('Se queda igual'),
      ], 'Cada tramo se compara así.'),
      25: {
        antes: [{ elige: 'Un histograma tiene 4 datos en $[0, 10)$ y 6 en $[10, 20)$. ¿Cuántos datos valen exactamente 15?', opciones: [
          no('6', 'Seis datos están entre 10 y 20, pero ¿la barra dice cuánto vale cada uno?'),
          no('3, la mitad de la barra', 'Repartir parejo es una suposición. La barra no dice cómo se reparten por dentro.'),
          si('No se puede saber'),
        ], bien: 'Mira qué sí se puede responder.' }],
        despues: [{ vamos: 25, otra: 'Es como saber que en un bus van 6 personas entre 10 y 20 años: sabes cuántas son, pero no cuántas tienen 15 sin preguntarles.' }],
      },
      26: { pistas: ['Los del segundo tramo empiezan en 5: ¿pueden ser menores que 3?', 'En el mejor caso, todos los del primer tramo quedan a la izquierda.'] },
      27: q('Barras de 5, 8 y 2 en tramos de 20 minutos. ¿Cuántos datos hay en total?', [
        no('60', 'Ese es el borde donde termina el último tramo. Los datos se cuentan arriba, en las alturas.'),
        si('15'),
        no('8', 'Esa es solo la barra más alta. ¿Y las otras dos?'),
      ], 'Cada barra es un renglón de la tabla.'),
      28: { pistas: ['El primer escalón es la primera barra.', 'Cada escalón siguiente suma su barra a lo anterior.'] },
      29: q('De 40 personas hay 14 en el primer tramo y 16 en el segundo. ¿Cuántas en el tercero?', [
        no('30', 'Eso es lo que llevan los dos primeros juntos. ¿Cuánto falta para llegar a 40?'),
        si('10'),
        no('No se puede saber', 'Sí se puede: el total ya te lo dieron. Lo que falta sale restando.'),
      ], 'Cada renglón usa el anterior.'),
      30: { pistas: ['Lo que queda es el total menos las dos barras conocidas.', '«4 o más» junta los tramos que empiezan en 4 o después.'] },
      31: q('Un histograma tiene barras de 3, 5 y 2, y el último tramo termina en 30. ¿Cuántos datos hay?', [
        no('30', 'Ese es un borde de abajo, no una cantidad de datos. ¿Dónde se leen los datos?'),
        si('10'),
        no('3', 'Esa es la cantidad de barras. Cada barra trae varios datos.'),
      ], 'Ese es uno de los errores. Mira los demás.'),
      33: {
        antes: [{ elige: 'Edades: 9 en $[10, 20)$, 15 en $[20, 30)$ y 6 en $[30, 40)$. ¿Cuántas personas tienen 20 o más?', opciones: [
          no('15', 'Solo tomaste un tramo. Quien tiene 35 años, ¿tiene 20 o más?'),
          no('24', 'Sumaste los dos primeros tramos. ¿Quien tiene 12 años tiene 20 o más?'),
          si('21'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Antes de sumar, pinta con el dedo los tramos que cumplen la frase. Lo que queda sin pintar no entra.' }],
      },
      34: { pistas: ['«Menos de 50» toma los tramos que terminan en 50 o antes.', 'Suma solo esas barras.'] },
    },
    final: { elige: 'Para cerrar: un histograma de estaturas tiene 5 personas en $[150, 160)$, 12 en $[160, 170)$ y 3 en $[170, 180)$. ¿Cuántas miden menos de 170?', opciones: [
      no('12', 'Ese es solo un tramo. Quien mide 155, ¿mide menos de 170?'),
      no('20', 'Ese es el total. Los del último tramo miden 170 o más.'),
      si('17'),
    ], bien: 'Tramos con sus bordes, barras que cuentan y líneas que cambian: ya lees gráficas de medidas.' },
    nota: 'Los histogramas de la lección usan tramos del mismo ancho. Con tramos de ancho distinto lo que cuenta es el área de la barra, no solo su altura.',
  };
})();
