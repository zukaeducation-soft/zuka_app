// Clase con tutor de icf-ma-potencias-2 (potencias de diez, estimar, exponentes negativos y notación científica).
// Antes de cada explicación va una predicción con videos virales, virus y tornillos; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-2'] = {
    saludo: 'Hoy vas a escribir números gigantes y diminutos sin perderte entre ceros. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Multiplicas 7 por 10 y luego otra vez por 10. ¿Qué número sale?', [
        no('27', 'Multiplicar por 10 no suma 10. Diez bolsas de 7 monedas, ¿cuántas son?'),
        si('700'),
        no('70', 'Ese es el primer paso. Falta multiplicar otra vez por 10.'),
      ], 'Cada 10 deja su huella.'),
      3: q('¿Cuántos ceros tiene $10^6$?', [
        no('5', 'Cuenta los dieces que se multiplican: 10 · 10 ya da 100, con dos ceros. ¿Y con seis dieces?'),
        si('6'),
        no('60', 'El exponente no se multiplica por 10. Cuenta cuántas veces aparece el factor.'),
      ], 'El exponente cuenta ceros.'),
      5: {
        antes: [{ elige: 'Un video empieza con 3 vistas y cada día se multiplican por 10. ¿Cuántos días tarda en llegar a 30 000?', opciones: [
          no('5', 'Cuenta solo los días que pasan desde el comienzo. El 3 del principio ya estaba el día 0.'),
          si('4'),
          no('10 000', 'Eso sería un día por cada vista. Cada día agrega un cero: ¿cuántos ceros tiene 30 000?'),
        ], bien: 'Mira la cadena.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un chisme: tú se lo cuentas a 10, cada uno a 10 más… Cada ronda agrega un cero al número de personas que lo saben.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Cuenta los ceros de 8 000 000. Como cada semana agrega uno, ese es el número de semanas.' }] },
      7: q('¿Cuánto es $10^2 \\cdot 10^3$?', [
        no('$10^6$', 'Multiplicar los exponentes no cuenta los dieces. ¿Cuántos ceros tiene 100 por 1 000?'),
        si('$10^5$'),
        no('$100^5$', 'La base sigue siendo 10: solo cambia cuántos dieces hay.'),
      ], 'Los ceros se juntan.'),
      9: {
        antes: [{ elige: 'Para estimar 3 180 × 27, redondeas cada número a una cifra. ¿Qué cuenta haces?', opciones: [
          no('3 000 · 20', 'El 27 tiene un 7 en la segunda cifra. ¿Está más cerca de 20 o de 30?'),
          si('3 000 · 30'),
          no('3 200 · 27', 'Eso es casi la cuenta exacta, igual de difícil. Estimar es dejar una cifra y ceros.'),
        ], bien: 'Mira cómo se estima.' }],
        despues: [{ vamos: 9, otra: 'Es como calcular un mercado a ojo: si las 27 cosas cuestan unos 3 mil, piensas «unas 30 de 3 mil» y sabes que llevas unos 90 mil.' }],
      },
      10: { pistas: ['Redondea 6 800 a una cifra y 11 a una cifra; luego junta los ceros.'] },
      11: q('Divides 6 entre 10. ¿Qué sale?', [
        no('0', 'Repartir 6 en 10 partes no deja nada en cero: cada parte recibe algo. ¿Cuánto?'),
        si('0.6'),
        no('60', 'Eso es multiplicar. Repartir entre 10 achica el número.'),
      ], 'El punto corre.'),
      12: { antes: [{ solo: 'cero', di: 'Entre 10 el punto se corre un lugar a la izquierda; por 100, dos lugares a la derecha.' }] },
      13: q('¿Qué número es $10^{-3}$?', [
        no('−1 000', 'El menos del exponente no vuelve negativo el número. ¿Qué pasa si divides 1 entre 10 tres veces?'),
        si('0.001'),
        no('0.0001', 'Cuenta los lugares que corre el punto: uno por cada división entre 10.'),
      ], 'Hacia lo pequeño.'),
      15: q('¿Cuánto es $62.8 \\cdot 0.01$?', [
        no('6 280', 'Multiplicar por una centésima achica. ¿Puede dar algo mayor que 62.8?'),
        si('0.628'),
        no('6.28', 'Ese es por 0.1. ¿Cuántas cifras hay tras el punto en 0.01?'),
      ], 'Mira el punto.'),
      16: { pistas: ['Cuenta las cifras tras el punto de 0.0001: tantos lugares corre el punto a la izquierda.'] },
      17: q('¿Cómo se escribe 52 000 en notación científica?', [
        no('$52 \\cdot 10^3$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10. ¿52 lo es?'),
        si('$5.2 \\cdot 10^4$'),
        no('$5.2 \\cdot 10^3$', 'Eso es 5 200. Cuenta los lugares que corrió el punto.'),
      ], 'Mira cómo corre el punto.'),
      19: {
        antes: [{ elige: '¿Qué exponente lleva 0.000047 en notación científica?', opciones: [
          no('5, positivo', 'El número es menor que 1. ¿Un exponente positivo lo haría grande o pequeño?'),
          no('−4', 'Cuenta los saltos hasta que el punto quede después del 4, no antes.'),
          si('−5'),
        ], bien: 'Se cuentan los saltos.' }],
        despues: [{ vamos: 19, otra: 'Es como bajar escalones hacia un sótano: cuentas cuántos bajaste para llegar al primer número que no es cero, y anotas con menos porque bajaste.' }],
      },
      20: { pistas: ['Escribe todas las cifras: el 9 seguido de las demás. Cuenta las que quedan detrás del 9.'] },
      21: q('Una persona mide unos $10^0$ m y un edificio $10^2$ m. ¿Cuántas veces más alto es el edificio?', [
        no('2 veces', 'El 2 cuenta saltos de × 10, no veces. ¿Cuánto es diez por diez?'),
        si('100 veces'),
        no('20 veces', 'Cada salto multiplica por 10, no suma. Dos saltos, ¿cuánto dan?'),
      ], 'Cada salto es por 10.'),
      22: { antes: [{ solo: 'cero', di: 'Pon la pulga en −3 y el perro en 0. Cuenta los saltos entre ellos: cada uno es por 10.' }] },
      23: q('Un plato mide $10^{-1}$ m y un virus $10^{-7}$ m. ¿Cuántos saltos de × 10 hay entre ellos?', [
        no('8', 'Sumar 7 y 1 olvida que los dos son negativos. Cuenta de −7 a −1 en la recta.'),
        si('6'),
        no('−6', 'Los saltos se cuentan como distancia: el plato es más grande, así que el resultado es positivo.'),
      ], 'Mira los saltos.'),
      24: { pistas: ['Ubica los dos tamaños como potencias de diez y cuenta las marcas entre ellos.'] },
      25: q('$(4 \\cdot 10^3) \\cdot (3 \\cdot 10^5)$ da $12 \\cdot 10^8$. ¿Cómo queda en notación científica?', [
        no('Así está bien', 'Adelante debe ir un número entre 1 y 10. ¿Lo es 12?'),
        si('$1.2 \\cdot 10^9$'),
        no('$1.2 \\cdot 10^7$', 'Al achicar el 12 diez veces, el exponente debe compensar: ¿sube o baja?'),
      ], 'Números aparte, potencias aparte.'),
      27: {
        antes: [{ elige: '$8.4 \\cdot 10^7$ tornillos en cajas de $2 \\cdot 10^4$. ¿Qué pasa con las potencias de diez?', opciones: [
          no('Se suman: $10^{11}$', 'Al repartir el número queda más pequeño. ¿Sumar exponentes agranda o achica?'),
          si('Se restan: $10^3$'),
          no('Se dividen: $10^{1.75}$', 'Los exponentes cuentan dieces. Si quitas cuatro dieces de siete, ¿cuántos quedan?'),
        ], bien: 'Mira el reparto.' }],
        despues: [{ vamos: 27, otra: 'Piensa en monedas apiladas en torres de diez: dividir es quitar torres. Si tenías siete niveles y quitas cuatro, quedan tres.' }],
      },
      28: { pistas: ['Arriba hay ocho dieces y abajo dos: cancela los que se repiten.'] },
      29: q('¿Cuánto es $10^4 \\cdot 10^5$?', [
        no('$10^{20}$', 'Multiplicar exponentes no junta dieces. Cuenta: cuatro dieces y cinco dieces.'),
        si('$10^9$'),
        no('$100^9$', 'La base no cambia al juntar dieces: sigue siendo 10.'),
      ], 'Hay más errores.'),
      31: q('Unos 55 000 000 km. ¿Cómo queda en notación científica?', [
        no('$5.5 \\cdot 10^6$', 'Seis son los ceros, pero el punto también salta sobre el segundo 5. Cuenta otra vez.'),
        si('$5.5 \\cdot 10^7$'),
        no('$55 \\cdot 10^6$', 'Vale lo mismo, pero adelante debe ir un número entre 1 y 10.'),
      ], 'Así lo pregunta el examen.'),
      32: { pistas: ['El número es menor que 1: el exponente lleva menos.'] },
    },
    final: { elige: 'Para cerrar: un glóbulo rojo mide unos $8 \\cdot 10^{-6}$ m. ¿Cuántos caben en fila en 8 cm, es decir $8 \\cdot 10^{-2}$ m?', opciones: [
      no('$10^{-4}$', 'Ese número es menor que 1: menos de un glóbulo. ¿Restaste en el orden correcto?'),
      si('$10^4$, unos diez mil'),
      no('$10^8$', 'Al dividir se restan los exponentes, no se suman. ¿Cuántos saltos hay de −6 a −2?'),
    ], bien: 'Contar ceros, correr el punto y restar exponentes: ya comparas lo gigante con lo diminuto.' },
  };
})();
