// Clase con tutor de icf-ma-numeros-2 (conjuntos y diagramas de Venn: zonas, operaciones y contar sin repetir).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-2'] = {
    saludo: 'Hoy vas a contar grupos que se cruzan: los que juegan, los que cantan, los que hacen las dos cosas. El truco es no contar a nadie dos veces.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('¿Cuál de estas colecciones es un conjunto bien definido?', [
        no('Las canciones más bonitas del año', 'Pregúntale a dos amigos y te darán listas distintas. ¿Se sabe con seguridad quién está?'),
        si('Los días de la semana que empiezan por m'),
        no('Los estudiantes altos del curso', '¿Desde cuántos centímetros se es alto? Si nadie lo dijo, cada quien pone el corte donde quiere.'),
      ], 'Mira cómo se dibuja.'),
      2: {
        antes: [{ elige: 'De 20 personas, 10 están en A, 7 en B y 4 en los dos. ¿Cuántas están solo en A?', opciones: [
          no('10', 'Esos 10 incluyen a los 4 que también están en B. «Solo A» deja por fuera a los del centro.'),
          si('6'),
          no('14', 'Sumaste en vez de quitar. Los del centro ya están dentro de los 10.'),
        ], bien: 'Mira cómo se llena todo el diagrama.' }],
        despues: [{ vamos: 2, otra: 'Es como acomodar invitados en dos mesas que comparten una banca: primero sientas a los de la banca y después reparten el resto.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Si sumas los dos clubes, los que están en los dos quedan contados dos veces. La diferencia entre esa suma y los que están en alguno es justo el centro.' }],
        pistas: ['Suma 14 y 11: ¿cuánto se pasa de 19?', 'Ese exceso son las personas contadas dos veces.'] },
      4: q('A = {1, 2, 3} y B = {3, 4}. ¿Qué es la intersección?', [
        no('{1, 2, 3, 4}', 'Eso junta todo lo que hay en alguno de los dos. La intersección pide algo más exigente.'),
        si('{3}'),
        no('{1, 2}', 'Esos están en A pero no en B. La intersección pide estar en los dos a la vez.'),
      ], 'Mira las cuatro operaciones.'),
      5: { pistas: ['La a y la o están en P, pero no en Q.', 'Busca la operación «en uno, pero no en el otro».'] },
      6: {
        antes: [{ elige: '12 cantan, 9 bailan y 5 hacen las dos cosas. ¿Cuántas personas hay en total en los dos grupos?', opciones: [
          no('21', 'Así contaste dos veces a los que hacen las dos cosas. ¿Esas 5 personas son dobles?'),
          si('16'),
          no('26', 'Sumaste también los 5, pero ya estaban dentro de los 12 y de los 9.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dos listas de invitados a una fiesta: quien aparece en las dos no va a comer dos veces. Se cuenta una vez.' }],
      },
      7: { pistas: ['Suma 28 y 22: ¿cuánto se pasa de 41?', 'Lo que se monta entre las dos franjas es lo que se contó dos veces.'] },
      8: q('De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. ¿Cuántos no juegan ninguno?', [
        no('7', 'Restaste 18 y 15 de 40, pero los 7 del centro quedaron restados dos veces.'),
        si('14'),
        no('0', 'Hay deporte para muchos, pero no para todos. Cuenta cuántos quedan adentro de los círculos.'),
      ], 'Mira cómo se llena del centro hacia afuera.'),
      9: { antes: [{ solo: 'cero', di: '«Todos los de teatro cantan» quiere decir que no puede haber nadie de teatro fuera del círculo de canto.' }],
        pistas: ['Ningún pedazo del círculo de teatro puede quedar fuera del de canto.', 'Y el de canto debe tener espacio para quien canta sin hacer teatro.'] },
      10: q('Todos los de teatro cantan, y algunos que cantan no hacen teatro. ¿Cómo van los círculos?', [
        no('Separados', 'Separados diría que nadie de teatro canta. Y todos cantan.'),
        no('Canto dentro de teatro', 'Así todos los que cantan harían teatro. ¿Qué pasa con quien solo canta?'),
        si('Teatro dentro de canto'),
      ], 'Ahora revisa los diagramas.'),
      11: { pistas: ['¿Puede un reptil tener plumas?', 'Si no hay nadie que esté en los dos, ¿se tocan los círculos?'] },
      12: { antes: [{ solo: 'cero', di: 'Quita primero a los que no tienen nada: lo que queda es la unión. Luego usa la cuenta de la unión para hallar el centro.' }],
        pistas: ['100 menos 15 da los que tienen algo.', 'Suma 70 y 50: lo que se pasa de los que tienen algo es el centro.'] },
      13: q('Con el diagrama lleno, ¿cómo hallas la probabilidad de que alguien esté solo en un club?', [
        no('Restando esa zona del total', 'Restar te da los que no están ahí. La probabilidad compara la zona con el todo.'),
        si('Dividiendo esa zona entre el total'),
        no('Sumando todas las zonas', 'Sumar todo da el total, que sirve, pero falta compararlo con la zona.'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en un salón de 30, 20 usan bicicleta, 12 usan bus y 5 usan los dos. ¿Cuántos no usan ninguno?', opciones: [
      no('Ninguno: 20 + 12 ya pasa de 30', 'Si pasa de 30 es porque hay gente contada dos veces. Quítala primero.'),
      no('Usan alguno 32 y sobran −2', 'Un número negativo de personas no existe. ¿A quién contaste dos veces?'),
      si('3 estudiantes'),
    ], bien: 'Centro primero, «solo» resta el cruce y la unión no repite: ya cuentas grupos que se cruzan.' },
  };
})();
