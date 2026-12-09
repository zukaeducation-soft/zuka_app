// Clase con tutor de icf-ma-datos-3 (gráficas que engañan, porcentajes entre grupos de distinto tamaño, muestras y conclusiones).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-3'] = {
    saludo: 'Hoy vas a aprender a no dejarte engañar: por una gráfica mal dibujada, por grupos de distinto tamaño o por una encuesta cargada. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('El puesto A vendió 30 panes y el B, 36. ¿Cuántos panes más vendió B?', [
        no('66', 'Eso es lo que vendieron entre los dos. «Cuántos más» pregunta por la diferencia.'),
        si('6'),
        no('1.2', 'Ese número dice cuántas veces cabe 30 en 36, no cuántos panes de más hay.'),
      ], 'Cada pregunta de comparar tiene su signo. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Recuerda: «menos» da la diferencia, «entre» dice cuántas veces cabe uno en otro y «el doble» es multiplicar por 2.' }] },
      3: q('En una gráfica con el eje desde 0, la barra A vale 20 y la B vale 40. ¿Cómo se ve B?', [
        no('Un poquito más alta', 'Con el eje desde cero, cada barra mide justo su número. ¿Cuántas veces cabe 20 en 40?'),
        si('El doble de alta'),
        no('Cuatro veces más alta', 'Mira los números, no adivines: 40 comparado con 20.'),
      ], 'Con piso en cero, el dibujo dice la verdad.'),
      5: q('Quieres saber si una sopa está bien de sal. ¿Qué haces?', [
        no('Me la tomo toda', 'Así sí sabrías, pero no quedaría sopa. ¿Hace falta tanto?'),
        si('La revuelvo y pruebo una cucharada'),
        no('Pruebo del fondo sin revolver', 'Si la sal se fue al fondo, ¿esa cucharada sabría como el resto de la olla?'),
      ], 'Esa cucharada tiene nombre en estadística.'),
      7: q('Dos barras: la segunda se ve el doble de alta, pero el eje empieza en 50. ¿Qué puede estar pasando?', [
        no('La segunda de verdad es el doble', 'Si el eje no arranca en cero, falta un pedazo de cada barra. ¿Se compara igual?'),
        si('Puede que casi sean iguales'),
        no('La primera es en realidad la mayor', 'La más alta sigue siendo la mayor. Lo que puede engañar es cuánto mayor.'),
      ], 'Mira qué pasa al bajar el eje a cero.'),
      9: {
        antes: [{ elige: 'Dos canchas con 90 y 96 horas. Si subes el piso del eje a 88, ¿cómo se verá B frente a A?', opciones: [
          no('Casi iguales', 'Al subir el piso, de cada barra solo se ve lo que pasa de 88. ¿Cuánto sobresale cada una?'),
          no('Un poco más alta', 'Calcula: 90 menos 88 y 96 menos 88. Compara esos dos pedacitos.'),
          si('Cuatro veces más alta'),
        ], bien: 'Y los datos no cambiaron. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como medir a dos personas desde la cintura: una de 1.70 y otra de 1.76 parecen muy distintas si solo miras lo que sobresale de la mesa.' }],
      },
      10: { pistas: ['Lo que se ve de cada barra es su dato menos el piso.', 'Busca un piso donde lo que sobresale de B sea cinco veces lo que sobresale de A.'] },
      11: q('A vendió 80 y B vendió 92. ¿Qué porcentaje más vendió B que A?', [
        no('12 %', 'El 12 son camisetas, no porcentaje. ¿Sobre cuánto hay que comparar esas 12?'),
        si('15 %'),
        no('Unas 7 veces más', 'Esa es la impresión del dibujo cortado. Con los números reales, ¿B vende siete veces lo de A?'),
      ], 'Y hay que dividir entre el correcto. Mira.'),
      13: q('9 de 25 estudiantes llevan almuerzo. ¿Qué porcentaje es?', [
        no('9 %', 'Nueve sería de cada 100. Aquí son de cada 25: ¿cuántas veces cabe 25 en 100?'),
        no('25 %', 'Ese es el total del grupo. La pregunta es qué parte son los 9.'),
        si('36 %'),
      ], 'Hay dos caminos para llegar ahí.'),
      15: {
        antes: [{ elige: 'En el curso A aprobaron 30 de 50 y en el B, 40 de 80. ¿Cuál tiene mejor resultado?', opciones: [
          no('El B, porque aprobaron más', 'El B también tiene más estudiantes. ¿Qué parte de cada curso aprobó?'),
          si('El A'),
          no('Están iguales', 'Calcula qué parte es 30 de 50 y qué parte es 40 de 80. ¿Dan lo mismo?'),
        ], bien: 'Contar no basta. Mira los porcentajes.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos pizzas: una de 8 porciones y otra de 12. Comerte 6 de la grande no es lo mismo que 6 de la pequeña. Importa la parte, no solo el número.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Para cada equipo: partidos ganados entre partidos jugados, y por 100. Cada uno con su propio total.' }] },
      17: q('La meta es «70 % o más». Un equipo tiene exactamente 70 %. ¿Llega?', [
        no('No, tiene que pasarlo', '«O más» quiere decir que también vale lo justo. ¿El 70 está incluido?'),
        si('Sí, entra'),
        no('Depende de cuántos intentos haya', 'El porcentaje ya tiene en cuenta los intentos. Solo hay que compararlo con la meta.'),
      ], 'Ahora cada equipo con su cuenta.'),
      18: { pistas: ['Para 9 de 20 y 10 de 25, lleva cada uno a un total de 100.', 'El 40 justo también entra.'] },
      19: q('En A, 14 de 35 van en bici. B tiene 60 personas. Para la misma proporción, ¿cuántos van en bici en B?', [
        no('39, porque B tiene 25 más', 'Sumar lo mismo cambia la parte. ¿Qué parte de B serían 39?'),
        si('24'),
        no('14, los mismos', 'Catorce de 60 es una parte mucho más pequeña que 14 de 35. ¿Se mantiene la proporción?'),
      ], 'Mira cómo se pasa el porcentaje.'),
      20: { pistas: ['Primero saca qué porcentaje es 21 de 28.', 'Aplica ese mismo porcentaje a los 40 de B.'] },
      21: q('Quieres saber si la gente del pueblo hace deporte. ¿Dónde preguntas?', [
        no('En el gimnasio', 'Allí casi todos hacen deporte. ¿Se parece esa gente a todo el pueblo?'),
        si('A personas sorteadas en todos los barrios'),
        no('Por una línea a la que llama quien quiera', 'Llamarían sobre todo los que tienen algo que decir del tema. ¿Eso es todo el pueblo?'),
      ], 'Una muestra sirve si cualquiera podía salir.'),
      23: {
        antes: [{ elige: 'Un municipio tiene 50 % en el centro, 35 % en la ladera y 15 % en la vereda. Para una muestra de 60, ¿cuántos del centro?', opciones: [
          no('20, un tercio de cada zona', 'Repartir igual daría a la vereda tanto peso como al centro. ¿Viven igual de personas en cada zona?'),
          si('30'),
          no('50', 'El 50 es un porcentaje, no personas. ¿Cuánto es la mitad de 60?'),
        ], bien: 'La muestra copia la mezcla del municipio.' }],
        despues: [{ vamos: 23, otra: 'Como una ensalada de frutas en vaso pequeño: si la olla tiene mitad mango, el vaso también debe llevar mitad mango, no una cucharada de cada fruta.' }],
      },
      24: { pistas: ['Saca el 10 % de 80 y úsalo para armar los demás.', 'Revisa al final que las tres barras sumen 80.'] },
      25: q('De 50 hogares sorteados, 15 tienen perro. El pueblo tiene 2 000 hogares. ¿Qué se puede decir?', [
        no('Exactamente 15 hogares del pueblo tienen perro', 'Esos 15 son solo los visitados. ¿Y los 1 950 hogares que nadie visitó?'),
        si('Que unos 600 hogares tienen perro'),
        no('Nada: la muestra es muy pequeña', 'Si fue por sorteo, una muestra pequeña sí sirve para estimar. ¿Qué parte de la muestra tiene perro?'),
      ], 'Es una estimación. Mira por qué.'),
      26: { antes: [{ solo: 'cero', di: 'Dos pasos: qué porcentaje de los 200 monta en bici, y ese mismo porcentaje de los 30 000.' }] },
      27: q('En un club de lectura, 36 de 40 dicen que les gusta leer. ¿Qué se concluye del municipio?', [
        no('Que al 90 % del municipio le gusta leer', 'La cuenta está bien, pero ¿quién va a un club de lectura? ¿Se parece a todo el municipio?'),
        no('Que a muy poca gente le gusta leer', 'Los datos no dicen eso tampoco. Lo que falla es a quién se preguntó.'),
        si('Casi nada: la muestra está cargada'),
      ], 'La cuenta y la conclusión se revisan por separado.'),
      29: q('Taller A: 28 aprobados de 35. Taller B: 33 de 60. ¿Cuál tiene mejor resultado?', [
        no('El B, porque 33 es más que 28', 'El B tiene casi el doble de estudiantes. ¿Qué parte de cada uno aprobó?'),
        si('El A'),
        no('No se puede saber', 'Sí se puede: divide cada uno entre su propio total.'),
      ], 'Ese es uno de los cuatro errores. Mira los demás.'),
      31: {
        antes: [{ elige: 'Se preguntó por una ciclovía a 120 personas en una tienda de bicicletas. ¿Por qué no sirve para el municipio?', opciones: [
          no('Porque 120 personas son muy pocas', 'Pocas bien sorteadas sí sirven. ¿Qué tienen en común las que estaban en esa tienda?'),
          si('Porque solo entró gente que ya usa bicicleta'),
          no('Porque las ciclovías son caras', 'Puede ser, pero eso no habla de la muestra. La pregunta es por qué falla la encuesta.'),
        ], bien: 'Mira cómo se descartan las otras opciones.' }],
        despues: [{ vamos: 31, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: casi todos dirán que sí, porque solo entran los que ya lo comen.' }],
      },
      32: { pistas: ['Piensa quién nunca podría salir en esa muestra.', 'Un banco no tiene obreros, vendedores ni estudiantes que trabajan.'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «nuestros clientes ahorran el doble», con un eje que empieza en 90 y una encuesta a 15 clientes contentos. ¿Qué revisas?', opciones: [
      no('Solo que la cuenta esté bien', 'La cuenta puede estar bien y el dibujo o la muestra engañar. ¿Qué más viste hoy?'),
      si('El piso del eje y a quién se preguntó'),
      no('Que la gráfica sea bonita', 'Bonita no es lo mismo que honesta. ¿Dónde empieza el eje y quiénes respondieron?'),
    ], bien: 'Piso del eje, porcentajes y muestras: ya lees datos sin dejarte engañar.' },
    nota: 'Una buena muestra da una estimación, no un número exacto. Aquí no se calcula el margen de error, que se ve en cursos más avanzados.',
  };
})();
