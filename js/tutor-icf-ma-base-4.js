// Clase con tutor de icf-ma-base-4 (signos, letras, orden por capas, expresiones, máquinas al revés y ecuaciones).
// Antes de cada explicación va una predicción con parqueaderos, láminas y balanzas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-4'] = {
    saludo: 'Hoy vas a ver que una letra es solo un número escondido y que una ecuación es una balanza. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('¿Qué significa el numerito de arriba en $5^2$?', [
        no('5 por 2', 'Si fuera 5 · 2 se escribiría con el punto. El numerito dice cuántas veces aparece el 5.'),
        si('5 por 5'),
        no('5 más 2', 'Sumar se escribe con +. El numerito de arriba pide repetir algo: ¿qué se repite?'),
      ], 'Mira cada signo.'),
      2: q('Un parqueadero cobra $C = 3 + 2h$ mil. Si te quedas 4 horas, ¿cuánto pagas?', [
        no('20 mil', 'Sumar 3 + 2 primero y luego multiplicar cambia la cuenta. ¿Qué operación va primero?'),
        si('11 mil'),
        no('9 mil', 'La h no se suma, se multiplica por 2. ¿Qué quiere decir 2h?'),
      ], 'Reemplazar es poner el número. Mira.'),
      4: {
        antes: [{ elige: '¿Cuánto da $4 + 2 \\cdot (7 - 3)^2$?', opciones: [
          no('96', 'Sumar 4 + 2 primero se salta el orden. ¿Qué capa va al final?'),
          si('36'),
          no('20', 'Elevar al cuadrado no es duplicar. ¿Cuánto es 4 por 4?'),
        ], bien: 'Por capas. Mira.' }],
        despues: [{ vamos: 4, otra: 'Piensa en vestirte: medias antes de zapatos. La cuenta también tiene un orden: paréntesis, potencias, por y entre, y al final más y menos.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Antes de tocar, busca: ¿hay paréntesis? ¿potencias? Si no, la multiplicación va antes que la resta.' }] },
      7: q('Con $3 + 5 \\cdot 4 - 2$ quieres que dé 30. ¿Dónde pones el paréntesis?', [
        no('Encerrando $4 - 2$', 'Haz la cuenta completa con ese paréntesis: ¿cuánto da al final?'),
        si('Encerrando $3 + 5$'),
        no('No hace falta: ya da 30', 'Sin paréntesis va primero 5 · 4. Termina la cuenta y mira si llega a 30.'),
      ], 'Se prueba cada lugar.'),
      8: { pistas: ['Sin paréntesis la cuenta da menos. ¿Qué suma conviene hacer antes de multiplicar?'] },
      9: {
        antes: [{ elige: 'Rosa tiene $x + 7$. Tomás tiene el doble de Rosa. ¿Cómo se escribe?', opciones: [
          no('$2x + 7$', 'Ahí solo se dobló la x. ¿Tomás tiene el doble de todo lo de Rosa o solo de una parte?'),
          si('$2(x + 7)$'),
          no('$x + 14$', 'Ahí se dobló solo el 7. Prueba con x = 1: Rosa tiene 8, ¿cuánto es el doble?'),
        ], bien: 'El paréntesis importa. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como duplicar un pedido de pan con gaseosa: llegan dos panes y dos gaseosas, no dos panes y una gaseosa.' }],
      },
      10: { pistas: ['Para Iris, todo lo de Hugo va entre paréntesis.'] },
      11: q('El parqueadero ($C = 3 + 2h$) cobró 17 mil. ¿Qué deshaces primero para hallar las horas?', [
        no('Dividir entre 2', 'Lo último que hizo la máquina fue sumar 3. Al revés, ¿qué se deshace primero?'),
        si('Quitar los 3 mil'),
        no('Restar 2', 'El 2 multiplica a la h, no se suma. ¿Cuál es lo contrario de multiplicar?'),
      ], 'Al revés, lo último primero.'),
      12: { antes: [{ solo: 'cero', di: 'Prueba con varias horas: 5, 7, 9… y mira cuál da 21 mil. Luego busca el camino al revés.' }] },
      13: q('Una máquina multiplica por 4 y suma 6. Salió 38. ¿Qué entró?', [
        no('11', 'Dividir 38 entre 4 deshace primero lo que se hizo primero. ¿Qué se hizo de último?'),
        si('8'),
        no('9.5', 'No salió un número entero: señal de que el orden falló. Deshaz la suma antes.'),
      ], 'Cada operación tiene su contraria.'),
      14: { pistas: ['Primero deshaz el + 1, después el × 6.'] },
      15: {
        antes: [{ elige: 'Una balanza está derecha: $5x + 2$ pesa lo mismo que $2x + 17$. Quitas 2x solo del plato izquierdo. ¿Qué pasa?', opciones: [
          no('Sigue derecha', 'El plato izquierdo quedó más liviano y el derecho no cambió. ¿Pueden seguir pesando igual?'),
          si('Se inclina'),
          no('Sigue derecha si x vale 0', 'Eso sería un caso especial. Piensa en un número cualquiera para la x.'),
        ], bien: 'Lo mismo a los dos lados. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en dos amigos con la misma plata: si cada uno gasta 2 mil, siguen igual. Si solo uno gasta, ya no.' }],
      },
      16: { antes: [{ solo: 'cero', di: 'Primero quita una x de cada plato. Luego quita 3 de cada plato. Lo que quede se reparte.' }] },
      17: q('La balanza $2x + 7 = 13$ está nivelada. Duplicas todo lo de cada plato. ¿Cómo queda?', [
        no('Se inclina: un lado creció más', 'Duplicar lo pesado da más que duplicar lo liviano, pero aquí los dos pesan igual. ¿Siguen iguales?'),
        si('Sigue nivelada'),
        no('Se nivela solo si duplicas también la x', 'Duplicar todo el plato incluye la x. Lo importante es si hiciste lo mismo en los dos lados.'),
      ], 'La pregunta clave.'),
      19: q('En $7x - 4 = 3x + 20$, ¿qué haces primero para juntar las x?', [
        no('Sumar 3x a los dos lados', 'Sumar 3x deja 6x a la derecha. ¿Así se van las x de ese lado?'),
        si('Quitar 3x de los dos lados'),
        no('Quitar 3x solo a la derecha', 'Si cambias un solo lado, la balanza se inclina.'),
      ], 'Renglón por renglón.'),
      20: { pistas: ['Primero junta las x de un lado; luego deshaz el −2.'] },
      21: q('«El doble de un número, más 6, da 30». ¿Cuál ecuación lo dice?', [
        no('$2(x + 6) = 30$', 'Eso sería «el doble de la suma». ¿Qué se dobla aquí: el número solo o el número con el 6?'),
        si('$2x + 6 = 30$'),
        no('$x + 6 = 30 \\cdot 2$', 'El doble es del número, no del resultado. ¿A quién le toca el 2?'),
      ], 'Primero traducir.'),
      22: { pistas: ['Primero el triple del número, luego se quitan 4.'] },
      23: {
        antes: [{ elige: 'Un plan cobra 15 000 fijos y 500 por cada giga. Pagaste 22 000. ¿Cuántas gigas?', opciones: [
          no('44', 'Repartir 22 000 entre 500 olvida que los 15 000 no son gigas. ¿Qué parte pagó las gigas?'),
          no('7 000', 'Esa es la plata que pagó las gigas, no cuántas son. ¿Cuánto vale cada una?'),
          si('14'),
        ], bien: 'Lo fijo se quita primero.' }],
        despues: [{ vamos: 23, otra: 'Es como un taxi: el banderazo se paga una vez, y lo demás es cada cuadra. Para saber las cuadras, primero quitas el banderazo.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Quita primero lo fijo del total. Lo que queda son solo piezas: mira cuántas de 6 000 caben.' }] },
      25: q('¿Cuánto da $12 - 2 \\cdot 4$?', [
        no('40', 'Restar 12 − 2 primero se salta el orden. ¿Qué capa va antes?'),
        si('4'),
        no('8', 'El 2 · 4 sí va primero, pero luego hay que terminar con la resta.'),
      ], 'Es el primer error. Hay más.'),
      27: q('Domicilio de 4 000 y 2 500 por libra de arroz. El pedido costó 19 000. ¿Cuántas libras?', [
        no('7.6', 'Repartir 19 000 sin quitar el domicilio cuenta el domicilio como arroz.'),
        si('6'),
        no('15 000', 'Esa es la plata del arroz, no las libras. Falta repartir.'),
      ], 'Así lo pregunta el examen.'),
      28: { pistas: ['La inscripción se paga una sola vez.'] },
    },
    final: { elige: 'Para cerrar: un bus cobra 2 500 fijos y 300 por cada kilómetro. Un viaje costó 5 800. ¿Cuántos kilómetros fueron?', opciones: [
      no('19.3', 'Repartir todo entre 300 cuenta lo fijo como kilómetros. ¿Qué se quita primero?'),
      si('11'),
      no('3 300', 'Esa es la plata de los kilómetros. Falta saber cuántos son.'),
    ], bien: 'Escribir con letras, deshacer al revés y cuidar la balanza: ya resuelves ecuaciones.' },
  };
})();
