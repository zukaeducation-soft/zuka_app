// Clase con tutor de icf-ma-datos-1 (tablas, gráficas de barras y de línea, cambio porcentual y torta).
// Antes de cada explicación va una predicción con huevos, lluvias, visitas y cafeterías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-1'] = {
    saludo: 'Hoy vas a leer tablas y gráficas sin dejarte engañar: escala, cambios y tortas. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Hay 12 mangos y se reparten entre 4 personas por igual. ¿Qué signo describe eso?', [
        no('El −, porque se quitan', 'Quitar sería que algunos se van y el resto queda. Aquí todos se entregan en partes iguales.'),
        si('El ÷, porque se reparten'),
        no('El ·, porque son 4 personas', 'El punto repite grupos para juntar más. Aquí se parte un total, no se agranda.'),
      ], 'Mira cada signo.'),
      3: q('En una gráfica de barras, ¿cómo sabes cuánto vale una barra?', [
        no('Por lo ancha que es', 'Todas las barras suelen tener el mismo ancho. ¿Qué cambia de una a otra?'),
        si('Siguiendo su punta hasta el eje'),
        no('Contando las rayas sin mirar los números', 'Si las rayas van de 10 en 10, contar rayas no da el valor. ¿Dónde se ven los números?'),
      ], 'Mira las partes.'),
      4: { antes: [{ solo: 'cero', di: 'Busca en el eje el número de cada dato y lleva la punta de su barra hasta esa altura.' }] },
      5: q('¿Dónde está la piña vendida el martes en una tabla de días y frutas?', [
        no('Al final de la columna de la piña', 'Al final suele ir el total. Busca el día también.'),
        si('Donde se cruzan la fila del martes y la columna de la piña'),
        no('En la primera casilla de la fila del martes', 'Esa casilla es de otra fruta. ¿Qué columna es la de la piña?'),
      ], 'Como un casillero.'),
      7: q('Pintas 10 de 20 casillas. ¿Qué porcentaje es?', [
        no('10 %', 'El porcentaje no es cuántas pintaste: es cuántas de cada 100. ¿Qué parte del total pintaste?'),
        si('50 %'),
        no('20 %', 'Ese es el total, no lo pintado. ¿Pintaste todo, la mitad o poco?'),
      ], 'De cada cien.'),
      8: { antes: [{ solo: 'cero', di: '6 de 20 es lo mismo que cuántas de 100: piensa por cuánto multiplicas 20 para llegar a 100.' }] },
      9: q('Las rayas van de 50 en 50 y una barra llega a la mitad entre 50 y 100. ¿Cuánto vale?', [
        no('55', 'Eso sería si cada raya valiera 10. ¿Cuánto hay entre 50 y 100?'),
        si('75'),
        no('1.5', 'Una raya y media no es el valor: falta multiplicar por lo que vale cada raya.'),
      ], 'Primero, la escala.'),
      11: {
        antes: [{ elige: 'Rayas de 200 en 200. Una barra pasa la raya del 400 y sube tres de cuatro pedazos del hueco. ¿Cuánto vale?', opciones: [
          no('403', 'Cada pedazo no vale 1: hay que repartir el hueco entre 4. ¿Cuánto vale un pedazo?'),
          si('550'),
          no('600', 'Esa sería la raya siguiente. La barra no llega hasta allá.'),
        ], bien: 'Mira los pedazos.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un reloj: entre las 12 y la 1 hay cuatro cuartos de hora. Si la aguja pasó tres, no son las 12:03, son las 12:45.' }],
      },
      12: { pistas: ['Primero cuánto vale un pedazo: divide la escala entre 4.'] },
      13: q('Un eje empieza en 200 y cada raya vale 10. Una barra llega a raya y media. ¿Cuánto vale?', [
        no('15', 'Contaste desde cero, pero el eje no empieza ahí. ¿Cuál es el número de abajo?'),
        si('215'),
        no('201.5', 'Cada raya vale 10, no 1. Raya y media, ¿cuánto suma?'),
      ], 'Mira el piso.'),
      14: { pistas: ['Calcula cuántas rayas hay sobre el piso: lo que falta desde 40 entre 5.'] },
      15: q('La escala va de 100 en 100. ¿Hasta dónde sube la barra de 175?', [
        no('Un cuarto entre 100 y 200', 'Un cuarto del hueco son 25. ¿Cuánto le falta a 100 para llegar a 175?'),
        no('La mitad entre 100 y 200', 'La mitad sería 150. ¿Es eso lo que dice la tabla?'),
        si('Tres cuartos entre 100 y 200'),
      ], 'Al revés: de la tabla a la barra.'),
      16: { pistas: ['Con rayas de 20, un cuarto del hueco son 5. Compara cada punta con la tabla.'] },
      17: q('Una cuerda costaba 30 mil y ahora 21 mil. ¿Cómo se escribe el cambio?', [
        no('+9', 'El precio bajó. ¿Qué signo dice que algo bajó?'),
        si('−9'),
        no('21', 'Ese es el precio nuevo, no el cambio. ¿Cuánto se movió?'),
      ], 'El signo dice hacia dónde.'),
      19: {
        antes: [{ elige: 'Un coro pasa de 8 a 12 estudiantes. ¿Cuánto creció en porcentaje?', opciones: [
          no('4 %', 'Entraron 4 personas, pero el porcentaje compara con lo que había. ¿Qué parte de 8 son 4?'),
          no('33 %', 'Dividiste entre 12, lo de después. ¿Contra qué se mide un cambio?'),
          si('50 %'),
        ], bien: 'Siempre sobre lo de antes.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un sueldo: si te suben 100 mil y ganabas 200 mil, es mucho; si ganabas 2 millones, es poco. Importa de dónde partes.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Saca el 25 % de 40: es la cuarta parte. Súmalo a lo que había y sube la barra hasta ahí.' }] },
      21: q('Había 80 libros prestados y la cifra baja 35 %. ¿Hasta dónde llega la barra nueva?', [
        no('Hasta 28', 'Ese es lo que se fue. La barra muestra lo que queda.'),
        si('Hasta 52'),
        no('Hasta 45', 'Restar 35 trata el porcentaje como libros. ¿Cuánto es el 35 % de 80?'),
      ], 'Mira la barra que baja.'),
      22: { pistas: ['Saca el 10 % de 150 y dóblalo; luego réstalo.'] },
      23: {
        antes: [{ elige: 'Un curso pasa de 300 a 600 y luego vuelve a 300. ¿Los dos porcentajes son iguales?', opciones: [
          no('Sí, 100 % en los dos', 'La diferencia es la misma, pero el «antes» cambia. ¿300 es qué parte de 600?'),
          si('No: sube 100 % y baja 50 %'),
          no('Sí, 50 % en los dos', 'Para el primer cambio, compara 300 con los 300 de antes. ¿Qué parte es?'),
        ], bien: 'Mira cada paso.' }],
        despues: [{ vamos: 23, otra: 'Es como subir y bajar una montaña por la misma escalera: los escalones son los mismos, pero la altura desde donde mides cambia.' }],
      },
      24: { pistas: ['El 60 % se saca de 50, no de 20.'] },
      25: q('Una línea sube de 60 a 90 y luego de 90 a 130. ¿Cuál tramo creció más en porcentaje?', [
        no('El segundo, porque sube 40', 'Subir más unidades no es crecer más en porcentaje. Divide cada subida entre donde empieza.'),
        si('El primero'),
        no('Iguales, porque los dos suben', 'Suben distinto y parten de distinto lugar. Haz las dos divisiones.'),
      ], 'Mira cada tramo.'),
      26: { pistas: ['Solo los tramos que suben: divide cada subida entre su número de partida.'] },
      27: q('¿Cuántos grados mide un cuarto de vuelta?', [
        no('25°', 'El 25 es el porcentaje. La vuelta entera no mide 100 grados. ¿Cuánto mide?'),
        si('90°'),
        no('45°', 'Eso es un octavo. Reparte la vuelta completa en 4.'),
      ], 'La vuelta completa.'),
      28: { antes: [{ solo: 'cero', di: 'Primero mira qué fracción del curso es el grupo del cine. El sector es esa misma fracción de 360°.' }] },
      29: q('En una torta, el 30 % de los datos ocupa un sector de…', [
        no('30°', 'Los grados no son porcentajes. La vuelta mide 360, no 100.'),
        si('108°'),
        no('120°', 'Eso es un tercio de la vuelta. ¿30 % es un tercio?'),
      ], 'Mira cómo se reparte la vuelta.'),
      30: { pistas: ['10 de 50 es el 20 %: ¿cuántos grados son el 10 %?'] },
      31: {
        antes: [{ elige: 'Arroz 100, pasta 70 y sopa 30 personas. ¿Qué sector le toca a la sopa?', opciones: [
          no('30°', 'Ese número son personas, no grados. ¿Qué parte del total son?'),
          si('54°'),
          no('108°', 'Dividiste entre 100 en vez del total. ¿Cuántas personas hay en total?'),
        ], bien: 'Del total a la torta.' }],
        despues: [{ vamos: 31, otra: 'Piensa en repartir una torta de cumpleaños entre todos los invitados: primero cuentas cuántos son, y la tajada de cada grupo es su parte de la torta entera.' }],
      },
      32: { pistas: ['Suma los tres votos; el baile es una parte de ese total.'] },
      33: q('La tabla dice 20, 35 y 30. Una gráfica sube y luego baja, pero empieza en 30. ¿Sirve?', [
        no('Sí: tiene la forma correcta', 'La forma no basta. Compara el primer punto con la tabla.'),
        si('No: empieza en otro valor'),
        no('Sí, si termina en 30', 'Que el final coincida no arregla el comienzo. Revisa cada punto.'),
      ], 'Forma y punto de partida.'),
      35: q('De 50 a 65, ¿cuál es el cambio porcentual?', [
        no('15 %', 'Subieron 15 unidades, pero el porcentaje mira qué parte de 50 son.'),
        si('30 %'),
        no('23 %', 'Dividiste entre 65, lo de después. ¿Cuál es el punto de partida?'),
      ], 'Hay cuatro errores.'),
      37: q('Helados: 30 en abril, 45 en mayo y 36 en junio. ¿Cuál es correcta?', [
        no('Subieron 15 % de abril a mayo', 'Subieron 15 helados. ¿Qué parte de 30 son?'),
        si('Subieron 50 % de abril a mayo'),
        no('De mayo a junio bajaron 25 %', 'Dividiste entre 36. ¿Cuántos había antes de ese cambio?'),
      ], 'Así lo pregunta el examen.'),
      38: { pistas: ['Compara lo que bajó con lo que había el sábado.'] },
    },
    final: { elige: 'Para cerrar: una tienda vendió 40 balones en mayo y 30 en junio. En una torta de las ventas de los dos meses, ¿cuánto mide el sector de junio?', opciones: [
      no('30°', 'Los balones no son grados. ¿Qué parte del total son los de junio?'),
      no('90°, porque bajó 25 %', 'El 25 % es el cambio, no la parte del total. La torta reparte el total de los dos meses.'),
      si('Unos 154°'),
    ], bien: 'Escala, cambios sobre lo de antes y partes de 360°: ya lees cualquier gráfica.' },
    nota: 'En el cierre el sector de junio es 30 de 70 de la vuelta, unos 154.3°: se redondea.',
  };
})();
