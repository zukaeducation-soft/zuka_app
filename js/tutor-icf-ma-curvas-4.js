// Clase con tutor de icf-ma-curvas-4 (funciones: una salida por entrada, dominio, rango y cortes con los ejes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-4'] = {
    saludo: 'Hoy vas a ver una función como una máquina: entra un número y sale otro. Vas a saber qué puede entrar, qué puede salir y dónde corta los ejes.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una máquina tiene la regla «sumar tres». Si le entra un 2, ¿qué sale?', [
        no('Sale 6', 'Eso sería multiplicar por tres. La regla dice sumar: ¿qué es 2 más 3?'),
        si('Sale 5'),
        no('Sale 3', 'El 3 es lo que la regla añade, no el resultado. Falta juntarlo con lo que entró.'),
      ], 'Mira cómo esa pareja se vuelve un punto.'),
      2: { antes: [{ solo: 'cero', di: '«El triple más dos» quiere decir: multiplica la entrada por 3 y luego súmale 2. Hazlo con cada entrada por separado.' }] },
      3: q('A una máquina le entra el 3 y a veces sale 7, a veces sale 9. ¿Es una función?', [
        no('Sí, mientras salga algo', 'Si le pides a una calculadora 3 × 2, ¿aceptarías que a veces diga 6 y a veces 8?'),
        si('No: una entrada no puede dar dos salidas'),
        no('Sí, si las dos salidas son impares', 'Que sean impares no importa. Lo que importa es cuántas salidas tiene la misma entrada.'),
      ], 'Mira la regla con calma.'),
      5: {
        antes: [{ elige: '¿Cuál de estas entradas **no** puede entrar en y = 1 ÷ x?', opciones: [
          no('Un número negativo', 'Prueba con −2: ¿puedes partir 1 entre −2? Da un número, aunque sea negativo.'),
          no('Un decimal como 0.5', 'Partir 1 entre 0.5 da un número normal. Busca una división que no se pueda hacer.'),
          si('El cero'),
        ], bien: 'Mira qué más pone límites.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una taquilla de cine: el dominio son los pedidos que acepta (no media boleta ni menos dos) y el rango, lo que puede cobrar.' }],
      },
      6: { pistas: ['¿Qué valor de x hace que lo de abajo, x − 3, valga cero?', 'Prueba entradas cerca de ella: ¿cuál deja la división sin poderse hacer?'] },
      7: q('La recta y = 2x − 10 corta el eje y. ¿Cuánto vale x en ese punto?', [
        no('Vale lo mismo que y', 'Sobre el eje vertical no te has movido nada a los lados. ¿Qué número dice «nada a los lados»?'),
        si('x vale 0'),
        no('Vale 10', 'El 10 está en la fórmula, pero no dice dónde estás. ¿Cuánto te corres a la derecha para estar sobre el eje y?'),
      ], 'Mira las dos cuentas, una por eje.'),
      8: { antes: [{ solo: 'cero', di: 'Dos cuentas: para el eje y pon x = 0; para el eje x pon y = 0 y despeja.' }],
        pistas: ['Con x = 0, ¿cuánto da 2 · 0 − 6?', 'Para el otro corte: 2x − 6 = 0. ¿Qué número por 2 da 6?'] },
      9: {
        antes: [{ elige: 'Un tanque de 500 L pierde 25 L por minuto. ¿Cuánto tarda en vaciarse?', opciones: [
          no('475 minutos', 'Restar te dice cuánto queda tras un minuto, no cuántos minutos caben. ¿Cuántas veces cabe 25 en 500?'),
          si('20 minutos'),
          no('Nunca se vacía', 'Si sale agua cada minuto y no entra, en algún momento se acaba. ¿Cuándo?'),
        ], bien: 'Mira qué dominio y qué rango deja eso.' }],
        despues: [{ vamos: 9, otra: 'Como la batería del celular: el dominio es cuánto tiempo dura prendido y el rango, los porcentajes que va mostrando.' }],
      },
      10: { pistas: ['¿Cuántas horas de 6 % caben en el 90 %?', 'Cuando la batería llega a 0 % ya no hay más horas: ahí acaba el dominio.'] },
      11: q('Para f(x) = (x − 1)(x − 5), ¿dónde corta el eje y?', [
        no('En 1 y en 5', 'Esos salen poniendo y = 0: son los cortes con el eje x. Para el eje y, ¿qué letra vale cero?'),
        no('En −4, el punto más bajo', 'El punto más bajo está en x = 3, no sobre el eje y. Pon la entrada que te deja sobre ese eje.'),
        si('En 5, al poner x = 0'),
      ], 'Ahora revisa las opciones con eso.'),
      12: { pistas: ['Calcula g(0) y g(10): son los bordes de lo que sale.', 'Busca también qué x da g igual a cero: 2x − 8 = 0.'] },
      13: { pistas: ['El menor cobro es con 0 km y el mayor con 30 km.', 'El rango va en miles de pesos, no en kilómetros.'] },
      14: q('Una gráfica de barras muestra visitas a una biblioteca de lunes a viernes. ¿Qué es el dominio?', [
        no('Las alturas de las barras', 'Las alturas son lo que salió en cada día. ¿Qué es lo que «entra» en esta gráfica?'),
        si('Los días de lunes a viernes'),
        no('El número total de visitas', 'Eso es una suma de salidas. El dominio es lo que se midió, abajo en el eje.'),
      ], 'Mira cómo se lee.'),
    },
    final: { elige: 'Para cerrar: un ascensor sube 3 m por segundo desde el piso de 0 m, durante 10 s. ¿Cuál es el rango de su altura?', opciones: [
      no('De 0 a 10', 'Eso son los segundos: el dominio. El rango va en metros, lo que sale.'),
      si('De 0 a 30 metros'),
      no('Solo 30 metros', 'Antes de llegar arriba pasa por todas las alturas del camino. ¿Desde dónde arranca?'),
    ], bien: 'Una salida por entrada, dominio lo que entra y rango lo que sale: ya lees cualquier función.' },
    nota: 'Las funciones de los problemas son modelos: valen solo dentro del dominio que tiene sentido en el contexto.',
  };
})();
