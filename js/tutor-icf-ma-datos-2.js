// Clase con tutor de icf-ma-datos-2 (promedio, mediana, moda, dato que falta, notas con peso y grupos de distinto tamaño).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-datos-2'] = {
    saludo: 'Hoy vas a entender qué dice de verdad un promedio, cuándo conviene más el dato del centro y cómo se saca una nota con porcentajes. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una niña leyó 8, 6 y 10 páginas en tres noches. ¿Cuántos datos hay en esa lista?', [
        no('24', 'Eso sale al juntar las páginas. La pregunta es cuántos números anotó, no cuánto suman.'),
        si('3'),
        no('10', 'Ese es el dato más grande. Cuenta cuántos números hay, uno por noche.'),
      ], 'Contar y sumar son cosas distintas. Mira.'),
      3: q('Tres amigos tienen 5, 1 y 3 panes. Si juntan todo y lo reparten parejo, ¿cuántos le tocan a cada uno?', [
        no('9', 'Eso es lo que hay entre todos. Ahora repártelo: ¿cuántos amigos son?'),
        no('1', 'Ese es el que menos tiene. Si el que tiene 5 le pasa algo, ¿sube o baja?'),
        si('3'),
      ], 'Juntar y repartir: eso es todo el promedio.'),
      4: { antes: [{ solo: 'cero', di: 'Primero junta todos los dulces en una sola pila. Después parte esa pila en tantos montones iguales como hermanos haya.' }] },
      5: q('Ana tiene 2 láminas, Bea 11 y Ciro 5. Si quedan todos iguales, ¿quién tiene que dar láminas?', [
        no('Ana', 'Ana es la que menos tiene. ¿Puede dar algo quien está por debajo de lo justo?'),
        si('Bea'),
        no('Nadie: ya están parejos', 'Mira las tres cantidades: ¿se parecen? Una está muy por encima de las otras.'),
      ], 'Lo que sobra arriba llena lo que falta abajo.'),
      7: {
        antes: [{ elige: 'Cestas con 12, 4, 10 y 6 naranjas. Si pones la línea en 6, ¿qué pasa?', opciones: [
          no('Sobra lo mismo que falta', 'Mira cuánto queda por encima de 6 en las cestas de 12 y 10, y cuánto falta en la de 4.'),
          si('Sobra mucho más de lo que falta'),
          no('Falta más de lo que sobra', 'Solo la cesta de 4 queda por debajo de 6, y por poco. ¿Y las de arriba?'),
        ], bien: 'Entonces la línea está muy baja. Mira cómo se busca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en llenar con agua varios vasos conectados por abajo: el agua pasa de los altos a los bajos hasta quedar a la misma altura. Esa altura es el promedio.' }],
      },
      8: { pistas: ['Vuelve a sumar los cuatro datos tú mismo.', 'Si la suma escrita no es la tuya, todo lo que sigue sale corrido.'] },
      9: {
        antes: [{ elige: 'Cuatro datos deben tener promedio 12. ¿Cuánto deben sumar entre todos?', opciones: [
          no('12', 'Ese es lo que le toca a cada uno. Si a cada uno de los cuatro le tocan 12, ¿cuánto había en la pila?'),
          no('16', 'Sumar 12 y 4 no reparte nada. Piensa al revés: ¿qué número, partido en 4, da 12?'),
          si('48'),
        ], bien: 'Con ese total se encuentra el dato que falta.' }],
        despues: [{ vamos: 9, otra: 'Es como una vaca entre amigos: si cada uno de cuatro debe poner 12, la vaca es de 48. Lo que no han puesto los tres primeros lo pone el cuarto.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos pasos: primero cuánto deben sumar las cinco partidas; después réstale lo que ya hay.' }], pistas: ['Cinco partidas con promedio 18: ¿cuánto suman?', 'Suma las cuatro que ya jugó y mira cuánto le falta a ese total.'] },
      11: q('Datos que llegaron así: 14, 9, 21 y 9. Al ordenarlos, ¿qué haces con el 9 repetido?', [
        no('Lo escribo una sola vez', 'Si borras uno, la lista queda con 3 datos. ¿Cuántos había al principio?'),
        si('Lo escribo dos veces, juntos al principio'),
        no('Pongo uno al principio y otro al final', 'Ordenar es de menor a mayor. ¿El segundo 9 es más grande que el 21?'),
      ]),
      13: q('Cinco datos revueltos. Para hallar el del centro, ¿qué haces primero?', [
        no('Tomo el que está en el medio tal como vienen', 'Revueltos, el del medio es cualquiera. ¿Qué tendría que pasar para que «el centro» signifique algo?'),
        si('Los ordeno de menor a mayor'),
        no('Los sumo y divido', 'Eso da otro resumen, el promedio. Aquí se busca un dato de la lista, no una cuenta.'),
      ], 'Ese dato del centro tiene nombre.'),
      15: q('Bolsas: 38, 25, 41, 25 y 33. ¿Cuál crees que es la mediana?', [
        no('41', 'Ese está en el medio de la lista revuelta. ¿Qué paso te saltaste?'),
        no('25', 'Esa es la que más se repite. La mediana deja la misma cantidad de datos a cada lado.'),
        si('33'),
      ], 'Mira cómo se tachan las puntas.'),
      17: {
        antes: [{ elige: 'Seis datos ordenados: 4, 4, 6, 9, 12, 13. ¿Dónde queda la mediana?', opciones: [
          no('En 6', 'Con seis datos, el 6 deja dos a la izquierda y tres a la derecha. ¿Está en el centro?'),
          si('A mitad de camino entre 6 y 9'),
          no('En 4, que se repite', 'El que más se repite es otro resumen. La mediana mira el centro de la fila.'),
        ], bien: 'Con cantidad par hay dos en el centro. Mira qué se hace.' }],
        despues: [{ vamos: 17, otra: 'Si dos amigos viven en las casas 6 y 9 de una calle y quieren verse a mitad de camino, se encuentran en el punto que queda a la misma distancia de los dos.' }],
      },
      18: { pistas: ['Primero el promedio: suma los seis y reparte.', 'Para la mediana ordena: con seis datos hay dos en el centro.'] },
      19: q('El 30 % de algo, escrito como decimal, es…', [
        no('30', 'Treinta de cada cien no es treinta enteros. ¿Qué parte de uno es?'),
        no('3.0', 'Eso sería tres veces el entero completo. El 30 % es menos de la mitad.'),
        si('0.3'),
      ], 'Con ese decimal se calcula cuánto aporta una nota.'),
      21: {
        antes: [{ elige: 'Cinco sueldos de 2 millones. Uno sube a 22. ¿Qué le pasa a la mediana?', opciones: [
          no('Sube mucho, como el promedio', 'La mediana mira el dato del centro. Después de ordenar, ¿cuál queda en el medio?'),
          si('Se queda en 2'),
          no('Baja', 'Ningún sueldo bajó. ¿Cómo podría bajar el del centro?'),
        ], bien: 'El promedio, en cambio, sí se mueve. Mira cuánto.' }],
        despues: [{ vamos: 21, otra: 'Si un jugador de baloncesto entra a un salón de primaria, la estatura promedio sube bastante. Pero el niño del medio de la fila sigue siendo el mismo.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cada nota aporta su peso por la nota. Aquí el 70 % es mucho más que el 30 %, así que la definitiva queda más cerca de una de las dos.' }] },
      24: q('En 4, 4, 4, 9, 14 un 4 se copió como 44. ¿Cuál resumen NO cambia?', [
        no('El promedio', 'El promedio usa la suma de todos. Si un dato sube 40, ¿la suma queda igual?'),
        no('La mediana', 'Ordena la lista nueva y mira quién queda en el centro. ¿Sigue siendo el mismo?'),
        si('La moda'),
      ], 'Revisemos uno por uno.'),
      26: q('Un curso de 10 promedia 4.0 y otro de 30 promedia 3.0. Juntos, el promedio queda…', [
        no('En 3.5, justo en la mitad', 'Eso trata igual a 10 estudiantes que a 30. ¿Qué grupo tiene más votos?'),
        si('Más cerca de 3.0'),
        no('Más cerca de 4.0', 'El 4.0 lo sacan solo 10. ¿Cuántos sacaron alrededor de 3.0?'),
      ], 'Mira la cuenta completa.'),
      28: q('Seis viajes: 25, 40, 25, 30, 25 y 35 minutos. ¿Qué renglón va primero en la solución?', [
        no('La media', 'La media no necesita orden, pero la mediana sí. ¿Qué te ahorra trabajo si va de primero?'),
        si('La lista ordenada'),
        no('La moda', 'La moda se ve mejor con los repetidos juntos. ¿Qué tienes que hacer para juntarlos?'),
      ]),
      29: { pistas: ['Suma los ocho y divide entre 8.', 'Ocho datos: el centro está entre el cuarto y el quinto. Cuenta con el dedo.'] },
      30: q('Notas 3.0, 4.0 y 4.4 con pesos 20 %, 30 % y 50 %. Ya tienes los aportes. ¿Qué haces con ellos?', [
        no('Los sumo y divido entre 3', 'Los pesos ya repartieron. Si divides otra vez, ¿la nota quedaría entre las notas o muy abajo?'),
        si('Solo los sumo'),
        no('Los multiplico entre sí', 'Multiplicar 0.6, 1.2 y 2.2 da un número muy pequeño. ¿Tendría sentido como nota?'),
      ], 'Mira los cuatro errores más comunes.'),
      31: { pistas: ['Escribe 60 % y 40 % como decimales y multiplica cada uno por su nota.', 'Junta los dos aportes. La nota debe quedar entre 2.5 y 4.5.'] },
      32: q('Goles: 2, 0, 3, 0 y 5. Luis dice que el promedio es más de 3. Antes de mirar las opciones, ¿cuánto da el promedio?', [
        no('Más de 3, si no cuento los ceros', 'Un partido en cero también se jugó. ¿Entre cuántos partidos se reparten los goles?'),
        si('2'),
        no('0, que es la moda', 'La moda es el que más se repite. El promedio es juntar y repartir.'),
      ], 'Con tu cuenta en la mano, las opciones se caen solas.'),
    },
    final: { elige: 'Para cerrar: en un barrio casi todos ganan poco y una familia gana muchísimo. ¿Qué resumen describe mejor a la mayoría?', opciones: [
      no('El promedio', 'Recuerda el sueldo de 22: un dato enorme jala una de las dos medidas. ¿Cuál?'),
      si('La mediana'),
      no('La suma de todos', 'La suma dice cuánto hay en total, no cómo le va a una familia típica.'),
    ], bien: 'Juntar y repartir, el centro de la fila y los pesos: ya lees un resumen de datos.' },
    nota: 'Los datos son pequeños para que las cuentas salgan exactas. En la vida real se usan más datos y calculadora, pero las ideas son las mismas.',
  };
})();
