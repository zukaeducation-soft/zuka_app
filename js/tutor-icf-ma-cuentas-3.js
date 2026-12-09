// Clase con tutor de icf-ma-cuentas-3 (múltiplos, divisores, primos, mcm y mcd). Antes de cada explicación va una
// predicción con tapas, conejos, campanas y varillas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-cuentas-3'] = {
    saludo: 'Hoy vas a descubrir qué números se reparten sin que sobre nada y cuándo dos cosas que se repiten vuelven a coincidir. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Tienes 10 tapas. ¿En filas de cuántas quedan todas las filas completas?', [
        no('De a 3', 'Prueba: 3, 6, 9… ¿qué pasa con la tapa que queda?'),
        si('De a 5'),
        no('De a 4', 'Dos filas de 4 son 8. ¿Alcanzan las 2 que quedan para otra fila?'),
      ], 'Mira qué pasa con cada ancho.'),
      2: q('Repartes 22 entre 5 grupos. ¿Es una división exacta?', [
        no('Sí, a cada uno le tocan 4', 'A cada grupo le tocan 4, sí. Pero 5 por 4 son 20: ¿qué pasó con los otros dos?'),
        si('No, sobran 2'),
        no('Sí, porque 22 es par', 'Ser par sirve para repartir entre 2, no entre 5. Mira la tabla del 5.'),
      ]),
      3: { antes: [{ solo: 'cero', di: 'Prueba anchos de fila mayores que 5, uno a uno: 6, 7, 8… y mira con cuál no sobra ningún tornillo.' }] },
      4: q('Saltas de 5 en 5 desde el 0. ¿Hasta dónde llegan esos saltos?', [
        no('Hasta el 50, donde acaba la tabla', 'La tabla del colegio para en 10 veces, pero tú puedes seguir saltando. ¿Hay un último salto?'),
        si('No se acaban nunca'),
        no('Hasta el 25, cinco veces cinco', 'Nada te obliga a parar en cinco saltos. ¿Qué pasa si das uno más?'),
      ], 'Esos lugares tienen nombre.'),
      6: {
        antes: [{ elige: 'Con 12 puntos, ¿cuál de estos anchos de fila **no** sirve para acomodarlos sin sobrante?', opciones: [
          no('4', 'Cuenta: 4, 8, 12. ¿Sobró alguno?'),
          no('6', 'Dos filas de 6, ¿cuántos puntos usan?'),
          si('5'),
        ], bien: 'Míralo con los puntos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una bandeja de 12 huevos: se puede empacar en cajitas de 2, 3, 4 o 6 sin que quede ninguno suelto, pero no de a 5.' }],
      },
      8: q('Buscas los divisores de 28 probando en orden: 1, 2, 3… ¿Cuándo puedes parar?', [
        no('Hasta llegar al 28', 'Funciona, pero hay atajo: cada ancho que sirve trae su pareja. ¿Cuándo empiezan a repetirse?'),
        si('Cuando las parejas empiezan a repetirse al revés'),
        no('En el 10, porque nadie pasa de ahí', 'El 14 también divide a 28. ¿Qué número lo trajo como pareja?'),
      ], 'Mira las parejas.'),
      9: { pistas: ['Cada pareja multiplica 32. Si un lado es 2, ¿cuánto falta para el otro?'] },
      10: q('Un conejo salta de 4 en 4 y otro de 10 en 10, desde el 0. ¿Dónde caen juntos por primera vez?', [
        no('En el 40, que es 4 · 10', 'Ahí coinciden, sí. Pero antes de eso, ¿hay algún número en las dos listas?'),
        no('En el 14, que es 4 + 10', 'Sumar no es saltar. ¿Algún conejo cae en el 14?'),
        si('En el 20'),
      ], 'Mira las dos listas.'),
      11: { antes: [{ solo: 'cero', di: 'Escribe la tabla del 6 y la del 9 una al lado de la otra. El primer número que aparece en las dos es la respuesta.' }] },
      12: {
        antes: [{ elige: '¿Cómo sabes, sin dividir, si 372 se divide exacto entre 3?', opciones: [
          no('Mirando si termina en 3', 'El 13 termina en 3 y no está en la tabla del 3. La última cifra no decide aquí.'),
          si('Sumando sus cifras'),
          no('Mirando si es impar', 'El 372 es par y aun así puede ir en la tabla del 3. Ser impar no tiene que ver.'),
        ], bien: 'Hay una regla para cada uno.' }],
        despues: [{ vamos: 12, otra: 'Es como revisar una placa de carro: para el 2, el 5 y el 10 basta mirar el último número; para el 3 y el 9 hay que sumar todos.' }],
      },
      13: { pistas: ['Para el 2 y el 5 mira la última cifra; para el 3 suma todas.'] },
      14: q('Con 7 puntos, ¿cuántos rectángulos distintos puedes armar?', [
        no('Muchos, como con el 12', 'Prueba filas de 2, de 3, de 4… ¿alguna queda completa?'),
        si('Solo una fila larga, de 7'),
        no('Ninguno', 'Una sola fila de 7 también cuenta como rectángulo delgado.'),
      ], 'Esos números son especiales.'),
      15: { antes: [{ solo: 'cero', di: 'Para cada número, prueba si está en la tabla del 2, del 3 o del 5. Si está en alguna, se parte.' }] },
      16: q('Para hallar los primos hasta 30 se tachan múltiplos. ¿Se tacha también el 2?', [
        no('Sí, es múltiplo de 2', 'El 2 tiene solo dos divisores: el 1 y él mismo. ¿Qué tipo de número es?'),
        si('No: se tachan sus múltiplos, no él'),
        no('Sí, porque es par', 'Ser par significa estar en la tabla del 2. ¿Qué otros divisores tiene el 2?'),
      ], 'Mira la criba.'),
      17: { pistas: ['Los pares y los terminados en 5 ya caen. Revisa los otros con la tabla del 3 y del 7.'] },
      18: {
        antes: [{ elige: 'Partes el 90 en primos: 90 = 2 · 45. ¿Ya terminaste?', opciones: [
          no('Sí, ya tiene dos factores', 'Dos factores no bastan: todos deben ser primos. ¿Lo es el 45?'),
          si('No, el 45 todavía se parte'),
          no('No, falta partir el 2', 'El 2 solo se divide entre 1 y 2. ¿Se puede partir más?'),
        ], bien: 'Mira el árbol.' }],
        despues: [{ vamos: 18, otra: 'Es como desarmar un juguete de bloques: sigues hasta que cada pieza ya no se puede separar. Esas piezas son los primos.' }],
      },
      20: q('Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12, 18… ¿Cuál es el primero que comparten?', [
        no('24', 'Lo comparten, pero hay uno antes. Mira bien las dos listas.'),
        si('12'),
        no('2', 'Ese divide a los dos, pero no está en sus tablas. ¿Es múltiplo o divisor?'),
      ], 'Y los divisores también se comparten.'),
      22: q('Varillas de 18 y 24 cm se cortan en trozos iguales, sin sobrante y lo más largos posible. ¿De cuánto es cada trozo?', [
        no('8 cm', 'En la de 24 sirve. Prueba en la de 18: ¿cuánto sobra?'),
        si('6 cm'),
        no('72 cm', 'Un trozo no puede ser más largo que la varilla. ¿Buscas algo que cabe o algo que contiene?'),
      ], 'Mira cada largo.'),
      23: { antes: [{ solo: 'cero', di: 'El trozo tiene que caber exacto en 20 y en 30. Escribe los divisores de cada uno y busca el mayor que se repite.' }] },
      24: q('De 28 = 4 · 7, ¿cuál frase es cierta?', [
        no('4 es múltiplo de 28', 'Los múltiplos de 28 son 28, 56, 84… ¿Aparece el 4 ahí?'),
        si('28 es múltiplo de 4'),
        no('28 es divisor de 7', 'Un divisor parte al número sin sobrar. ¿Puedes repartir 7 en grupos de 28?'),
      ], 'Son las dos caras de una cuenta.'),
      26: {
        antes: [{ elige: 'Una campana suena cada 4 minutos y otra cada 14. Sonaron juntas. ¿Cuándo vuelven a sonar juntas?', opciones: [
          no('A los 56 minutos', 'A los 56 coinciden, pero antes ya lo hicieron. Revisa las dos listas.'),
          si('A los 28 minutos'),
          no('A los 2 minutos', 'El 2 divide a los dos, pero ninguna campana suena a los 2 minutos.'),
        ], bien: 'Mira las listas.' }],
        despues: [{ vamos: 26, otra: 'Piensa en dos amigos que trotan en una pista: uno da la vuelta en 4 minutos y otro en 14. Se vuelven a cruzar en la salida cuando los dos completan vueltas justas.' }],
      },
      27: { pistas: ['Escribe la lista de 15 en 15 y revisa cuál está también en la tabla del 9.'] },
      28: q('¿Es primo el 9?', [
        no('Sí, porque es impar', 'Ser impar solo dice que no está en la tabla del 2. Prueba otras tablas.'),
        no('Sí, porque no se parte por 2', 'Ese es solo el primer divisor a probar. Sigue con el siguiente primo.'),
        si('No: se parte en 3 filas de 3'),
      ], 'Hay más trampas.'),
      30: q('Un bus pasa cada 8 minutos y otro cada 12. Pasan juntos a las 6:00. ¿Cuándo coinciden otra vez?', [
        no('A las 6:20', 'Sumar 8 y 12 no busca coincidencias. ¿Algún bus pasa a los 20 minutos?'),
        no('A las 6:04', 'El 4 divide a los dos, pero a los 4 minutos no ha pasado ningún bus.'),
        si('A las 6:24'),
      ], 'Así lo pregunta el examen.'),
      31: { pistas: ['El número de estuches debe partir exacto a los dos totales. Busca el mayor.'] },
    },
    final: { elige: 'Para cerrar: tienes 30 galletas y 45 chocolatinas para armar bolsas iguales sin que sobre nada. ¿Cuántas bolsas, como máximo?', opciones: [
      no('90', 'Eso es un múltiplo: las bolsas no pueden ser más que las galletas. ¿Coincidir o repartir?'),
      si('15'),
      no('5', 'Con 5 bolsas sí se reparte, pero se pueden hacer más. Busca el mayor que parte a los dos.'),
    ], bien: 'Coincidir pide múltiplos; repartir sin sobras, divisores.' },
  };
})();
