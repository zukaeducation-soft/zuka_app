// Clase con tutor de icf-ma-base-1 (enteros: recta, sumar y restar con signo, dos signos juntos, multiplicar).
// Antes de cada explicación va una predicción con termómetros, deudas y ascensores; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-base-1'] = {
    saludo: 'Hoy vas a entender los números con signo: deber, tener, bajo cero y sobre cero. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('No tienes plata y además le debes 2 mil a un amigo. ¿Cómo describirías lo que tienes?', [
        no('Cero: no tengo nada', 'Con cero estarías a mano con todos. Pero todavía debes: ¿estás en la nada o por debajo?'),
        si('Menos que nada'),
        no('2 mil, porque es la cantidad', 'Tener 2 mil y deber 2 mil son situaciones opuestas. ¿Qué las diferencia?'),
      ], 'Para eso la fila sigue a la izquierda.'),
      2: { antes: [{ solo: 'cero', di: 'La calle es el piso 0. Arriba van los pisos 1, 2, 3; abajo, los sótanos, que llevan signo menos.' }] },
      3: q('¿Qué temperatura es más fría: −6 °C o −2 °C?', [
        no('−2 °C, porque 2 es menor que 6', 'Bajo cero, entre más grande el número, más lejos del cero. ¿Deber 6 es mejor o peor que deber 2?'),
        si('−6 °C'),
        no('Son igual de frías: las dos son negativas', 'Las dos están bajo cero, pero no a la misma distancia. ¿Cuál está más abajo en el termómetro?'),
      ], 'Mira dónde quedan en la recta.'),
      6: {
        antes: [{ elige: '¿Qué número es −(−7)?', opciones: [
          no('−7', 'El menos de afuera no se ignora: pide el opuesto. ¿El opuesto queda del mismo lado del cero?'),
          si('7'),
          no('−14', 'No se están juntando dos sietes. El menos de afuera es una instrucción: «al otro lado».'),
        ], bien: 'Mira el espejo en el cero.' }],
        despues: [{ vamos: 6, otra: 'Piensa en «no es cierto que no vino»: dos negaciones dicen que sí vino. El menos de afuera voltea al de adentro.' }],
      },
      8: q('Un termómetro marca 2 grados y la temperatura baja 7. ¿Qué marca ahora?', [
        no('5 grados', 'Ese es el tamaño del cambio sin el lado. Al bajar 7 desde 2, ¿pasas por el cero?'),
        no('−9 grados', 'Eso sería bajar 7 desde −2. Pero partes de 2 sobre cero.'),
        si('−5 grados'),
      ], 'Sumar es moverse. Mira.'),
      10: { pistas: ['Primero cuenta los pasos que hay entre 1 y −5.', 'Caminaste hacia la izquierda: el número que sumaste lleva ese signo.'] },
      11: q('El termómetro marca 1 grado, baja 6 y luego sube 3. ¿Desde dónde se cuenta la subida?', [
        no('Desde 1, el punto de partida', 'Cuando sube, el termómetro ya no está en 1. ¿Dónde lo dejó la bajada?'),
        si('Desde donde quedó tras bajar'),
        no('Desde 0, siempre', 'El cero no es siempre el punto de partida. ¿Qué marcaba el termómetro justo antes de subir?'),
      ], 'Un cambio a la vez.'),
      12: { antes: [{ solo: 'cero', di: 'Haz un cambio a la vez y anota dónde queda. El segundo cambio sale de ahí, no del principio.' }] },
      13: {
        antes: [{ elige: 'Tienes 4 mil y te perdonan una deuda de 3 mil, es decir 4 − (−3). ¿Cómo quedas?', opciones: [
          no('Con 1 mil', 'Eso sería pagar 3 mil. Si te perdonan una deuda, ¿quedas mejor o peor?'),
          si('Con 7 mil'),
          no('Con −7 mil', 'Quitarte una deuda no te hunde. ¿Hacia qué lado se mueve tu saldo?'),
        ], bien: 'Restar es caminar al revés. Mira.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un globo con sacos de arena: los sacos son negativos. Quitarle un saco no lo hunde: lo hace subir.' }],
      },
      15: { pistas: ['Sumar −4 te movería a la izquierda. Restarlo es lo contrario.'] },
      16: q('¿Cómo queda − (−3) con un solo signo?', [
        no('− 3', 'Te quitan una deuda: ¿eso te baja o te sube?'),
        si('+ 3'),
        no('Queda igual, con dos signos', 'Dos signos seguidos siempre se pueden resumir en uno. Mira si son iguales o distintos.'),
      ], 'Hay cuatro casos.'),
      18: {
        antes: [{ elige: 'Quieres ir de un saldo de 6 a uno de −2. ¿Cuánto tienes que moverte en total?', opciones: [
          no('Bajar 4', 'De 6 a 2 son 4, pero la meta está bajo el cero. ¿Cuántos pasos faltan después del cero?'),
          no('Subir 8', 'La meta es un número menor. ¿Hacia dónde queda en la recta?'),
          si('Bajar 8'),
        ], bien: 'Con eso se eligen tarjetas.' }],
        despues: [{ vamos: 18, otra: 'Es como un ascensor: del piso 6 al sótano 2 bajas 6 hasta la calle y 2 más. Las tarjetas son los botones que te llevan.' }],
      },
      19: { pistas: ['Primero escribe cada tarjeta como un solo movimiento: cuánto sube o baja.'] },
      20: q('Cuatro grupos de 5 monedas. ¿Cómo se escribe corto 5 + 5 + 5 + 5?', [
        no('5 + 4', 'Sumar 4 una vez no repite el 5. ¿Cuántas veces aparece el 5?'),
        si('5 · 4'),
        no('5 · 5 · 5 · 5', 'Eso multiplica cinco por sí mismo. Aquí el 5 se suma, no se multiplica.'),
      ], 'Eso es multiplicar.'),
      21: { antes: [{ solo: 'cero', di: 'Cada semana es un salto de −3. Cuenta cuántos saltos necesitas para llegar a −12.' }] },
      22: q('Si le debes 2 mil a cada uno de 3 amigos, ¿cuánto debes en total?', [
        no('5 mil', 'Sumar 2 y 3 mezcla la deuda con la cantidad de amigos. ¿Cuántas veces se repite la deuda?'),
        no('6 mil a favor', 'Una deuda repetida sigue siendo deuda. ¿Tienes plata o la debes?'),
        si('6 mil de deuda: −6'),
      ], 'Y si las veces son negativas, pasa algo curioso.'),
      24: q('Multiplicas cuatro números y dos de ellos son negativos. ¿Qué signo tiene el producto?', [
        no('Negativo: hay negativos', 'Cada menos le da media vuelta al resultado. Dos medias vueltas, ¿adónde te dejan?'),
        si('Positivo'),
        no('Depende de cuáles sean los negativos', 'Prueba con distintos: lo único que importa es cuántos signos menos hay.'),
      ], 'Se cuentan los menos.'),
      26: q('Con las veces negativas quieres caer en −15. ¿Qué signo debe tener cada salto?', [
        no('Negativo, para llegar a un negativo', 'Las veces negativas ya voltean la cadena. Si el salto también es negativo, ¿cuántas vueltas da?'),
        si('Positivo'),
        no('Da igual el signo', 'Con salto −5 y veces −3, la cadena da dos vueltas. ¿Dónde caería?'),
      ], 'Mira la cadena volteada.'),
      28: q('Con 2, 3 y 6 quieres producto positivo y suma negativa. ¿Cuántos signos menos pones?', [
        no('Uno', 'Con un solo menos, el producto queda negativo. ¿Eso es lo que pides?'),
        si('Dos'),
        no('Tres', 'Con tres menos el producto da negativo. Cuenta las vueltas.'),
      ], 'Y además importa dónde van.'),
      29: { pistas: ['Para que la suma quede negativa, las deudas deben pesar más que lo positivo.'] },
      30: {
        antes: [{ elige: 'De madrugada hacía −5 grados y al mediodía 2. ¿Cuánto subió la temperatura?', opciones: [
          no('3 grados', 'Restar 5 menos 2 olvida el tramo bajo el cero. ¿Cuántos pasos hay hasta el cero y cuántos después?'),
          si('7 grados'),
          no('−3 grados', 'Si la temperatura subió, el cambio no puede ser negativo.'),
        ], bien: 'Mira los dos tramos.' }],
        despues: [{ vamos: 30, otra: 'Es como subir de un sótano: del piso −5 al piso 2 subes 5 hasta la calle y otros 2 encima. Los dos tramos cuentan.' }],
      },
      32: q('Tienes 20 mil y pagas un recibo de 32 mil. ¿Cómo queda tu cuenta?', [
        no('En 12 mil a favor', 'Pagaste más de lo que tenías. ¿Te queda plata o quedas debiendo?'),
        si('En −12 mil: en rojo'),
        no('En cero: el banco no deja pagar más', 'En la figura el banco sí lo permite. ¿Qué le pasa al saldo si sale más de lo que hay?'),
      ], 'Un movimiento a la vez.'),
      33: { antes: [{ solo: 'cero', di: 'Pagar es restar y recibir es sumar. Pon la primera barra tras el pago y la segunda tras lo que llega.' }] },
      34: q('Estás en −9 y subes 4. ¿Dónde quedas?', [
        no('En −13', 'Subir acerca al cero desde abajo. ¿−13 está más arriba o más abajo que −9?'),
        si('En −5'),
        no('En 5', 'Cuatro pasos desde −9 no alcanzan a cruzar el cero. Cuenta hasta dónde llegas.'),
      ], 'Ese es el primer error. Hay más.'),
      36: q('Un minero está a 50 m bajo tierra. Sube 20 y luego baja dos veces 15. ¿Dónde queda?', [
        no('A −80 m', 'Olvidaste la subida. ¿Qué hizo el minero antes de bajar?'),
        no('A −45 m', 'Bajó dos veces, no una. ¿Cuánto bajó en total?'),
        si('A −60 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Escribe cada movimiento con su signo y haz uno a la vez.'] },
    },
    final: { elige: 'Para cerrar: un congelador está a −4 °C. Lo desconectan y sube 10 grados; luego lo prenden y baja 8. ¿Qué marca?', opciones: [
      no('−22 °C', 'La subida no se resta. ¿Qué hace la temperatura al desconectarlo?'),
      si('−2 °C'),
      no('2 °C', 'Después de subir quedó en 6. ¿Al bajar 8 cruzas el cero?'),
    ], bien: 'Recta, signos y un cambio a la vez: ya lees cualquier cuenta con signo.' },
  };
})();
