// Clase con tutor de icf-ma-lineal-3 (comparar dos planes lineales: tabla, cruce, quién gana a cada lado y decidir).
// Antes de cada explicación va una predicción con planes de celular y talleres; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-3'] = {
    saludo: 'Hoy vas a decidir entre dos planes como el de un celular. Spoiler: el mejor depende de cuánto uses. Yo pregunto y tú predices antes de ver.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Plan A: 10 fijos y 2 por uso. Plan B: sin fijo y 4 por uso. ¿Con cuántos usos cuestan lo mismo?', opciones: [
          no('Nunca: A siempre es más caro', 'A arranca más caro, pero sube más despacio. Prueba con varios usos y compara.'),
          si('Con 5 usos'),
          no('Con 10 usos', 'Haz la cuenta con 10: A cobra 30 y B cobra 40. Ya se pasaron. El empate llega antes.'),
        ], bien: 'Mira la tabla.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Prueba valores de x: con cada uno, calcula las dos y. Donde den lo mismo, ahí se cruzan las rectas.' }] },
      2: { pistas: ['Calcula los dos planes con 1, 2, 3 usos… hasta que coincidan.'] },
      3: {
        antes: [{ elige: 'Libre: 2 500 por GB sin fijo. Fijo: 10 000 al mes y 500 por GB. ¿Cuál conviene con 1 GB?', opciones: [
          no('El Fijo, porque cada GB es más barato', 'Con 1 GB ese ahorro es poquito y el Fijo ya cobró 10 000 de entrada.'),
          si('El Libre'),
          no('Cuestan lo mismo', 'Haz la cuenta con 1 GB: uno cobra 2 500 y el otro 10 500. ¿Son iguales?'),
        ], bien: 'Mira cómo lo alcanza el otro.' }],
        despues: [{ vamos: 3, otra: 'Es como dos corredores: uno sale con ventaja pero corre lento, el otro sale atrás pero más rápido. El cruce es donde el segundo lo alcanza.' }],
      },
      4: { pistas: ['B empieza 12 más caro y A se le acerca 3 por día.'] },
      5: q('A empieza en 2 y sube 2 por unidad. B cobra 10 fijos y no sube. ¿Quién gana con 7 unidades?', [
        no('A, porque empieza más barato', 'Empezar barato solo ayuda antes del cruce. Calcula A con 7 unidades.'),
        si('B'),
        no('Empatan', 'Empatan en otro punto. Con 7, A ya cobra 16.'),
      ], 'A cada lado del cruce gana uno distinto. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Busca primero el empate: B empieza 30 más caro y A se le acerca 5 por clase. La primera clase en que gana B es la siguiente al empate.' }] },
      7: q('A: 4 fijos y 3 por viaje. B: 16 fijos y 1 por viaje. ¿Cuál conviene con 12 viajes?', [
        no('A, porque tiene menos fijo', 'Con muchos viajes pesa más lo que se paga por cada uno. Haz las dos cuentas.'),
        si('B'),
        no('Da igual', 'Calcula: A da 40 y B da 28. No son iguales.'),
      ], 'Se decide con lo que vas a usar. Mira.'),
      8: { pistas: ['Calcula los dos cobros con 6 GB; el fijo se suma una sola vez.'] },
      9: {
        antes: [{ elige: 'A cobra 3 000 por copia. B, 7 000 fijos y 1 000 por copia. El empate da 3.5 copias. ¿Desde cuántas copias conviene B?', opciones: [
          no('Desde 3', 'Con 3 copias todavía no llegaste al cruce. Calcula los dos cobros con 3.'),
          si('Desde 4'),
          no('Nunca: no existe media copia', 'El empate exacto no existe, pero los planes sí se cruzan. Prueba el entero de después.'),
        ], bien: 'Mira cómo se prueban los vecinos.' }],
        despues: [{ vamos: 9, otra: 'Es como un ascensor que se detiene entre dos pisos: no puedes bajarte en el piso 3.5, así que miras qué hay en el 3 y en el 4.' }],
      },
      10: { pistas: ['La diferencia de fijos es 7 000; por hora se acercan 1 500.'] },
      11: q('Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto. Ana habla 30 minutos. ¿Cuál le conviene?', [
        no('A, porque cada minuto es más barato', 'Ese ahorro necesita muchos minutos para pagar el fijo. Haz la cuenta con 30.'),
        si('B'),
        no('Da igual: empatan en 30', 'Con 30 minutos, A cobra 35 000 y B cobra 30 000. Revisa dónde empatan de verdad.'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Calcula X y Y con 5 horas antes de leer las razones.'] },
      13: { pistas: ['Con 8 GB el Fijo cobra 14 000.', 'Si el nuevo no tiene fijo, ¿cuánto por GB da 14 000 en 8 GB?'] },
      14: { pistas: ['Duplica hora a hora: 1, 2, 4, 8… y compáralo con 40, 50, 60…'] },
    },
    final: { elige: 'Para cerrar: un gimnasio cobra 60 000 de inscripción y 40 000 al mes; otro, 55 000 al mes sin inscripción. Vas a ir 6 meses. ¿Cuál eliges?', opciones: [
      no('El de 55 000, porque no cobra inscripción', 'No cobrar inscripción ayuda poco tiempo. Haz las dos cuentas con 6 meses.'),
      si('El de inscripción'),
      no('Cualquiera: cuestan igual', 'Calcula: uno da 300 000 y el otro 330 000. El empate es en 4 meses.'),
    ], bien: 'Tabla o cruce, un lado y el otro, y tu cantidad decide: ya comparas planes.' },
    nota: 'Los planes reales suelen tener letra pequeña: tramos, promociones y cobros extra. Aquí cada plan es una recta exacta.',
  };
})();
