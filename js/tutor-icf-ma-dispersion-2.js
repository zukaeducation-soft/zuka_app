// Clase con tutor de icf-ma-dispersion-2 (mediana, cuartiles, diagrama de caja y percentiles).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-2'] = {
    saludo: 'Hoy vas a ordenar datos y partirlos en pedazos iguales: así salen la mediana, la caja y los percentiles. Yo pregunto y tú mueves los cortes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Siete tiempos de llegada vienen en desorden. Para hallar el del medio, ¿qué haces primero?', [
        no('Tomar el cuarto de la lista tal como viene', 'En desorden, el cuarto de la lista puede ser el más grande. ¿El «medio» de qué?'),
        si('Ordenarlos de menor a mayor'),
        no('Sumarlos y dividir entre siete', 'Eso da el promedio, que es otra medida. El del medio necesita una fila.'),
      ], 'Mira cómo queda la fila.'),
      1: q('Ya tienes la mediana de unos datos ordenados. ¿Cómo partirías cada mitad otra vez?', [
        no('Con el promedio de cada mitad', 'Aquí todo se hace por posiciones, como con la mediana. ¿Qué buscabas en la fila?'),
        si('Buscando el del medio de cada mitad'),
        no('Dividiendo el mayor entre cuatro', 'Eso parte un número, no los datos. Se buscan cortes que dejen igual cantidad de datos.'),
      ], 'Esos cortes son los cuartiles.'),
      3: {
        antes: [{ elige: 'De 200 personas, 150 sacaron menos que Ana en una prueba. ¿En qué percentil está?', opciones: [
          no('En el 150', 'El percentil es un porcentaje, y no hay porcentajes mayores que 100. Compara 150 con el total.'),
          si('En el 75'),
          no('En el 25', 'Ese sería el porcentaje de los que no quedaron por debajo. El percentil cuenta los de abajo.'),
        ], bien: 'Mira qué significa.' }],
        despues: [{ vamos: 3, otra: 'Piensa en una fila para entrar al cine, ordenada de menor a mayor estatura: el percentil dice qué parte de la fila queda detrás de ti, no cuánto mides.' }],
      },
      4: { pistas: ['Cuenta cuántas cajas hay y saca el 85 % de ese número.', 'La compuerta debe dejar antes de ella esa cantidad de cajas.'] },
      5: q('En un diagrama de caja, ¿qué parte de los datos queda dentro de la caja?', [
        no('Todos los datos', 'Los bigotes salen de la caja hasta el mínimo y el máximo. ¿Hay datos ahí afuera?'),
        si('La mitad central'),
        no('Una cuarta parte', 'La caja tiene adentro la mediana y un cuarto a cada lado de ella. Cuenta los dos.'),
      ], 'Mira los cuatro tramos.'),
      6: { antes: [{ solo: 'cero', di: 'Con once datos, la mediana es el sexto. Quedan cinco a cada lado: el del medio de cada grupo de cinco es un cuartil.' }],
        pistas: ['Separa los cinco datos de la izquierda del 9: ¿cuál queda en el centro?', 'Haz lo mismo con los cinco de la derecha.'] },
      7: {
        antes: [{ elige: 'Datos en orden: 2, 3, 5, 6, 9, 11, 14. ¿Cuál es Q1, el medio de la mitad de abajo?', opciones: [
          no('5', 'Ese es el último de la mitad de abajo, pegado a la mediana. Busca el del centro de ese grupo de tres.'),
          si('3'),
          no('2', 'Ese es el mínimo, la punta del bigote. El cuartil está más adentro.'),
        ], bien: 'Mira la caja completa.' }],
        despues: [{ vamos: 7, otra: 'Es como partir una barra de chocolate en dos y luego cada mitad en dos: no importa el peso de cada pedazo, sino que haya cuatro partes con la misma cantidad.' }],
      },
      8: { pistas: ['El promedio usa el total: ¿cuánto deben sumar cinco datos para dar 9 de promedio?', 'Mira la mediana mientras arrastras: solo le importa el orden.'] },
      9: q('Dos cajas: la de B es mucho más larga que la de A. ¿Qué indica eso?', [
        no('Que B tiene más datos', 'Cada caja tiene un cuarto de sus datos en cada tramo, sean pocos o muchos. ¿Qué cambia si se estira?'),
        si('Que los datos de B están más regados'),
        no('Que B tiene mayor promedio', 'La caja muestra mediana y cuartiles, no el promedio. Y el largo no dice dónde está el centro.'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['20 y 30 son el primer y el tercer cuartil.', '¿Cuántos cuartos de los datos hay entre esos dos cortes?'] },
      11: q('Sara quedó en el percentil 90 de 400 estudiantes. ¿Qué quiere decir?', [
        no('Que sacó 90 puntos', 'El percentil no es una nota. Alguien con 40 puntos puede estar en el percentil 90 si la prueba fue difícil.'),
        no('Que acertó el 90 % de las preguntas', 'No habla de sus preguntas sino de los demás. ¿Con quién se compara?'),
        si('Que el 90 % de los estudiantes quedó por debajo'),
      ], 'Ahora cuenta cuántos son.'),
      12: { pistas: ['El percentil cuenta los de abajo.', 'Saca el 60 % de 250.'] },
      13: { pistas: ['Con la caja ves el largo, pero no el promedio ni cuántos datos hay.', 'Descarta lo que la caja no puede decir.'] },
      14: q('Mides el largo y el peso de cada pieza. ¿Cómo mirarías las dos medidas a la vez?', [
        no('Con una caja para las dos', 'Una caja resume una sola medida. Con dos medidas por pieza, ¿cómo pones una pieza?'),
        si('Un punto por pieza: largo en un eje y peso en el otro'),
        no('Sumando el largo y el peso', 'Se mezclarían centímetros con gramos. Cada medida va por su lado.'),
      ], 'Mira lo que viene.'),
    },
    final: { elige: 'Para cerrar: en un curso de 40, Leo quedó en el percentil 25 de estatura. ¿Qué es cierto?', opciones: [
      no('Mide 25 cm más que el promedio', 'El percentil no da centímetros. Cuenta personas en la fila.'),
      si('Unas 10 personas miden menos que él'),
      no('Es de los más altos del curso', 'El 25 % por debajo es poco. ¿Dónde queda él en la fila?'),
    ], bien: 'Ordenar, buscar el medio y partir en cuartos: el percentil es un lugar en la fila, no una nota.' },
  };
})();
