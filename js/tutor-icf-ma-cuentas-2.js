// Clase con tutor de icf-ma-cuentas-2 (sumar llevando, restar prestando, multiplicar por partes, dividir con residuo).
// Antes de cada explicación va una predicción con tornillos, billetes y baldosas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-2'] = {
    saludo: 'Hoy vas a entender por qué funcionan las cuatro cuentas, no solo cómo se hacen. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 11, 12] },
    pasos: {
      0: q('Tienes 8 fichas y llegan 5. Un truco para sumar sin contar con los dedos es…', [
        no('Contar las 13 desde el uno', 'Eso funciona, pero es lento. ¿Hay un número redondo cerca de 8 que ayude?'),
        si('Completar 10 primero y luego sumar lo que queda'),
        no('Restar 8 menos 5', 'Restar es quitar, y aquí llegan fichas nuevas. ¿Hay más o menos que antes?'),
      ], 'Míralo.'),
      2: q('Vas a sumar 305 y 42. ¿Cómo se escriben uno debajo del otro?', [
        no('Pegados por la izquierda', 'Así el 4 de 42 caería bajo las centenas de 305. ¿El 4 de 42 son centenas?'),
        si('Alineados por la derecha'),
        no('Da igual cómo, la suma es la misma', 'Si se corren, se suman cosas de distinto tamaño: billetes de cien con billetes de diez.'),
      ], 'Unidades con unidades. Mira.'),
      4: {
        antes: [{ elige: 'En 357 + 285, las unidades dan 7 + 5 = 12. ¿Qué se hace con ese 12?', opciones: [
          no('Se escribe 12 completo abajo', 'Una columna guarda una sola cifra. Si escribes dos, ¿dónde queda la decena?'),
          si('Se escribe 2 y se lleva 1 a las decenas'),
          no('Se escribe 1 y se lleva 2', 'Lo que se lleva es lo que formó un grupo de diez. ¿Cuántos grupos de diez hay en 12?'),
        ], bien: 'Mira toda la suma.' }],
        despues: [{ vamos: 4, otra: 'Es como pagar con monedas: si juntas doce de mil, cambias diez por un billete de diez mil y te quedan dos monedas sueltas.' }],
      },
      6: { pistas: ['Revisa cada columna: si sus cifras suman 10 o más, se lleva algo a la de la izquierda.', 'No olvides que lo que llega de la derecha también entra en la suma de la columna.'] },
      7: {
        antes: [{ elige: 'En 524 − 268, las unidades piden 4 − 8. ¿Qué se hace?', opciones: [
          no('Se resta al revés: 8 − 4', 'Darle la vuelta cambia la cuenta. ¿Quién tenía 4 y a quién le quitan 8?'),
          no('Se pone 0, porque no alcanza', 'Si pones 0, las 8 unidades nunca se quitaron. ¿De dónde podrías sacar más unidades?'),
          si('Se pide una decena prestada: quedan 14 unidades'),
        ], bien: 'Mira cómo se presta.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una tienda sin monedas: para darte 8 de vuelto, el tendero cambia un billete de diez por diez monedas.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Una resta se puede pensar al revés: ¿cuánto le falta a 17 para llegar a 52? Prueba números y suma.' }] },
      9: q('41 son 4 barras de diez y 1 cubito. Rompes una barra en diez cubitos. ¿Cuánto hay ahora?', [
        no('Menos: rompiste una barra', 'La barra no se botó, se volvió cubitos. ¿Se perdió alguno?'),
        no('51: aparecieron diez cubitos más', 'Los diez cubitos salieron de la barra. ¿La barra sigue estando?'),
        si('Siguen siendo 41'),
      ], 'Prestar no cambia la cantidad. Mira.'),
      10: { pistas: ['Solo hace falta romper lo justo para poder quitar 9 cubitos.'] },
      11: q('Hay 3 filas de 6 puntos. Si giras el dibujo quedan 6 filas de 3. ¿Cuántos puntos hay ahora?', [
        no('Más, porque hay más filas', 'Girar el papel no agrega puntos. ¿Alguien dibujó alguno nuevo?'),
        si('Los mismos'),
        no('Menos, porque cada fila es más corta', 'Las filas son más cortas, pero hay más. Cuenta: ¿se borró algún punto al girar?'),
      ], 'Así se ve multiplicar.'),
      12: { antes: [{ solo: 'cero', di: 'Multiplicar es contar grupos iguales: arma una fila de 6 y sigue poniendo filas iguales hasta llegar a 24.' }] },
      13: q('No te sabes 9 · 6 de memoria. ¿Cuál truco te da el resultado?', [
        no('9 · 6 es 9 + 6', 'Sumar una vez no es repetir. ¿Cuántas veces se suma el 6?'),
        si('Sacar 10 · 6 y quitarle un 6'),
        no('Sacar 10 · 6 y quitarle un 9', 'Diez seises menos uno son nueve seises. ¿Qué se repite en la cuenta?'),
      ], 'Las tablas se arman. Mira.'),
      15: {
        antes: [{ elige: 'Hay 6 filas de 24 cuadritos. Para contar sin tabla del 24, ¿qué conviene?', opciones: [
          no('6 · 2 y 6 · 4, y pegar los resultados', 'El 2 de 24 son dos decenas, no dos unidades. ¿Cuánto vale ese 2?'),
          si('Partir el 24 en 20 y 4, multiplicar cada parte y sumar'),
          no('Sumar 6 + 24', 'Sumar una vez no cuenta las 6 filas. ¿Cuántas veces aparece el 24?'),
        ], bien: 'Mira el rectángulo partido.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar 6 almuerzos de 24 mil: pagas 6 veces 20 mil y aparte 6 veces 4 mil. Al final juntas las dos cuentas.' }],
      },
      17: q('9 estantes con 35 cajas cada uno. Partes 35 en 30 y 5. ¿Cuánto da 9 · 30?', [
        no('27', 'Eso es 9 · 3. El 30 son tres decenas: ¿qué le pasa al resultado?'),
        si('270'),
        no('39', 'Sumar 9 y 30 no repite el 30 nueve veces.'),
      ]),
      18: { pistas: ['Busca un corte donde un pedazo tenga un número redondo de columnas.'] },
      19: q('Repartes 23 dulces en 4 bolsas iguales, lo más que se pueda. ¿Qué sobra?', [
        no('Nada: 23 se divide justo entre 4', 'Prueba la tabla del 4: ¿alguna da justo 23?'),
        si('Sobran 3'),
        no('Sobran 7', 'Con 7 dulces todavía alcanza otra ronda para las 4 bolsas.'),
      ], 'Lo que sobra tiene nombre.'),
      20: { antes: [{ solo: 'cero', di: 'Reparte por rondas: un color a cada niño cuesta 3. ¿Cuántas rondas completas caben en 26?' }] },
      21: q('Tres amigos reparten 7 billetes de 10 mil y 5 de mil. Cada uno toma 2 de diez y sobra 1. ¿Qué se hace con él?', [
        no('Se lo queda el primero', 'El reparto debe ser igual para todos. ¿Cómo se podría partir ese billete?'),
        si('Se cambia por 10 billetes de mil'),
        no('Se bota del reparto', 'Esos 10 mil también son de los tres. ¿Por qué billetes se pueden cambiar?'),
      ], 'Mira cómo termina.'),
      23: q('Empacas 33 jugos de a 4. ¿Cuántos paquetes llenos salen?', [
        no('9', 'Nueve paquetes de 4 necesitan 36 jugos. ¿Tienes tantos?'),
        si('8'),
        no('7', 'Siete paquetes usan 28 y sobran 5. ¿Alcanza para otro?'),
      ], 'Sin pasarse. Míralo.'),
      25: q('Un piso de 5 filas tiene 40 baldosas. ¿Cuántas columnas tiene?', [
        no('35', 'Restar 5 no reparte las baldosas en filas. ¿Cuántas van en cada fila?'),
        no('200', 'Multiplicar daría un piso enorme. Aquí ya sabes el total y buscas un pedazo.'),
        si('8'),
      ], 'Dividir es buscar el factor que falta.'),
      27: q('Compras 3 bolsas de 12 mil y un balón de 25 mil, y pagas con 100 mil. ¿Qué haces primero?', [
        no('100 − 25', 'El balón no es lo único que pagas. ¿Qué otra cosa cuesta?'),
        si('3 · 12, lo que se repite'),
        no('12 + 25', 'Así pagarías una sola bolsa. ¿Cuántas compraste?'),
      ], 'Una cuenta a la vez. Mira.'),
      28: { pistas: ['Primero el costo de los cuadernos, luego el total, luego la devuelta.'] },
      29: {
        antes: [{ elige: '14 gorras de 23 mil. Partes 23 en 20 y 3. ¿Cuánto cuestan las 14?', opciones: [
          no('280', 'Esas son solo las 14 veces 20 mil. ¿Y los 3 mil de cada gorra?'),
          si('322'),
          no('37', 'Sumar 14 y 23 no repite el precio para cada gorra.'),
        ], bien: 'Y después, la devuelta.' }],
        despues: [{ vamos: 29, otra: 'Piensa en una fila de 14 personas pagando: primero todos dan un billete de 20 mil y después todos dan 3 mil más.' }],
      },
      30: { antes: [{ solo: 'cero', di: 'Doce son diez y dos: multiplica 35 por cada parte, suma, y luego resta ese costo de los 500.' }] },
      31: q('Alguien hizo 52 − 38 y le dio 26. ¿Qué haces para saber si está bien?', [
        no('Volver a restar igual', 'Si repites el mismo método, repites el mismo error. ¿Qué operación deshace una resta?'),
        si('Sumar 26 + 38 y ver si da 52'),
        no('Restar 52 − 26', 'Puede servir, pero es otra resta con el mismo riesgo. ¿Cuál operación es la contraria?'),
      ], 'Comprobar destapa los errores.'),
      32: { pistas: ['Comprueba cada opción con la operación contraria: la que vuelva al número de partida es la buena.'] },
      33: q('7 salones de 32 niños y hoy faltaron 15. ¿Cuántos asistieron?', [
        no('224', 'Esos son todos los niños. ¿Ya quitaste los que no fueron?'),
        si('209'),
        no('239', 'Los que faltaron no se suman. ¿Vinieron o no?'),
      ], 'Así lo pregunta el examen.'),
      34: { pistas: ['Primero cuenta todos los puestos de los 6 viajes.'] },
    },
    final: { elige: 'Para cerrar: 5 cajas de 48 lápices se reparten entre 6 salones. ¿Cuántos lápices recibe cada salón?', opciones: [
      no('59', 'Sumar 5, 48 y 6 no cuenta grupos ni reparte. ¿Cuántos lápices hay en total?'),
      si('40'),
      no('240', 'Ese es el total de lápices. Falta repartirlos entre los salones.'),
    ], bien: 'Multiplicar junta grupos, dividir reparte y comprobar te cuida.' },
  };
})();
