// Clase con tutor de icf-ma-medida-2 (círculo: radio, diámetro, π, borde y área, sectores, anillos y figuras compuestas).
// Antes de cada explicación va una predicción con ruedas, pizzas y jardines; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-medida-2'] = {
    saludo: 'Hoy vas a medir círculos: ruedas, pizzas, plazas y anillos. Yo pregunto antes de cada idea; tú predices y la figura te muestra si acertaste.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('En la fórmula $4 \\cdot l$, el lado $l$ vale 6. ¿Cuánto da?', [
        no('46', 'La letra no se pega como un dígito: el punto quiere decir «por».'),
        si('24'),
        no('10', 'El punto no es un más. Piensa en cuatro lados de 6 cada uno.'),
      ], 'Una letra es solo un puesto para un número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un círculo de radio 4 mide 4 desde el centro hasta cada lado. De un lado al otro, ¿cuántos radios caben?' }] },
      3: q('Si desenrollas el borde de un círculo, ¿cuántas veces cabe su diámetro?', [
        no('Exactamente 2 veces', 'Dos diámetros quedarían cortos: el borde da la vuelta completa, que es bastante más largo.'),
        si('Un poco más de 3 veces'),
        no('4 veces, como en un cuadrado', 'El cuadrado que encierra al círculo sí mide 4 lados, pero el círculo va por dentro, más corto.'),
      ], 'Ese número tiene nombre propio. Mira.'),
      4: { pistas: ['Una vuelta de rueda avanza su borde completo: dos radios por π.', 'Si el borde es $10\\pi$, dos veces el radio debe dar 10.'] },
      5: q('¿Cuánto es $5\\pi + 2\\pi$?', [
        no('$7\\pi^2$', 'Al sumar manzanas no salen manzanas al cuadrado. Cuenta cuántas π tienes.'),
        si('$7\\pi$'),
        no('$10\\pi$', 'Multiplicaste 5 por 2. Aquí se juntan: cinco π y dos π más.'),
      ], 'Contar en π es como contar cualquier objeto. Mira.'),
      7: {
        antes: [{ elige: 'Un círculo pasa de radio 3 a radio 6. ¿Qué le pasa a su superficie?', opciones: [
          no('Se duplica, como el radio', 'El borde sí se duplica. Pero la superficie crece a lo largo y a lo ancho a la vez.'),
          si('Se hace cuatro veces mayor'),
          no('Queda igual: sigue siendo un círculo', 'Un círculo más grande cubre más mesa. ¿Cuánto más?'),
        ], bien: 'Mira las dos fórmulas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una pizza de doble radio: no te alcanza para dos personas más, sino para cuatro veces lo que comía una.' }],
      },
      8: { pistas: ['Media vuelta mide π por el radio.', 'Si medio arco es $3\\pi$, el radio es 3. ¿Cuánto mide el diámetro?'] },
      9: q('Una plaza redonda ocupa $121\\pi$ m². ¿Cuánto mide su radio?', [
        no('60.5', 'Partiste 121 en dos. El área lleva el radio al cuadrado: busca la raíz, no la mitad.'),
        si('11'),
        no('121', 'Ese número es el radio al cuadrado. ¿Qué número, por sí mismo, da eso?'),
      ], 'Mira cómo se deshace la fórmula.'),
      10: { antes: [{ solo: 'cero', di: 'Quita la π y pregúntate: ¿qué número multiplicado por sí mismo da 144? Prueba con 10, 11, 12…' }] },
      11: q('¿Cómo se llama la tajada de pizza que va desde el centro hasta el borde?', [
        no('Arco', 'El arco es solo la orilla curva, sin lo de adentro. La tajada incluye el relleno.'),
        si('Sector'),
        no('Anillo', 'Un anillo rodea todo el centro como una dona. La tajada es solo una porción.'),
      ], 'Cada parte tiene su nombre. Mira.'),
      13: q('Un círculo mide $36\\pi$. ¿Cuánto mide un sector de 90°?', [
        no('$90\\pi$', 'Los grados dicen qué parte de la vuelta es, no el área. ¿Qué parte de 360 es 90?'),
        si('$9\\pi$'),
        no('$18\\pi$', 'Eso sería la mitad del círculo. 90° es menos que media vuelta.'),
      ], 'Un sector es una fracción y un anillo, una resta. Mira.'),
      14: { antes: [{ solo: 'cero', di: 'Pregúntate qué parte de $36\\pi$ es $15\\pi$; esa misma parte de 360° es el ángulo que debes abrir.' }] },
      15: {
        antes: [{ elige: 'Círculo de radio 9. Quieres un arco de $3\\pi$. ¿Cuántos grados abres?', opciones: [
          no('3 grados', 'El 3 del arco es largo, no grados. Compara el arco con el borde completo.'),
          no('120 grados', 'Para eso el arco sería un tercio del borde. Calcula el borde de radio 9 y compara.'),
          si('60 grados'),
        ], bien: 'Mira el paso a paso.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pista circular: si caminaste un sexto del recorrido, también giraste un sexto de la vuelta alrededor del centro.' }],
      },
      16: { pistas: ['El borde completo es dos veces π por el radio.', 'Compara $5\\pi$ con $20\\pi$: ¿qué parte es?'] },
      17: {
        antes: [{ elige: 'Un anillo tiene radio de afuera 7 y ocupa $24\\pi$. ¿Cuánto ocupa el hueco?', opciones: [
          no('$24\\pi$, lo mismo que el anillo', 'El anillo y el hueco juntos forman el disco completo. ¿Cuánto mide ese disco?'),
          si('$25\\pi$'),
          no('$7\\pi$', 'El 7 es un radio, no un área. Calcula primero el área del disco completo.'),
        ], bien: 'Mira cómo sale su radio.' }],
        despues: [{ vamos: 17, otra: 'Es como un CD: el plástico más el agujero dan el disco entero. Si sabes el disco y el plástico, el agujero es lo que falta.' }],
      },
      18: { pistas: ['El disco completo, de radio 10, ocupa $100\\pi$.', 'Resta el anillo y busca qué número, por sí mismo, da lo que queda.'] },
      19: q('Una casa de juguete: pared de 12 por 7 y techo en triángulo de base 12 y altura 6. ¿Cuánto cubre?', [
        no('156', 'Esa es la caja completa. Sobran las dos esquinas de arriba, a los lados del techo.'),
        si('120'),
        no('84', 'Te faltó el techo. Súmale el triángulo.'),
      ], 'Sumar piezas o quitar sobras da lo mismo. Mira.'),
      20: { pistas: ['¿Cuánto hay que quitar de la placa para que queden 45?'] },
      21: q('Jardín de 12 por 6 con medio círculo en un extremo. ¿Qué lados se caminan por el borde?', [
        no('Los cuatro lados del rectángulo y la curva', 'Uno de los lados cortos quedó tapado por la curva: está adentro. ¿Alguien camina por ahí?'),
        si('Dos largos, un corto y la curva'),
        no('Solo la curva y un lado largo', 'Recorre el jardín por fuera: hay más lados rectos a la vista.'),
      ], 'Mira el recorrido.'),
      22: { pistas: ['El lado de 8 queda tapado por la curva.', 'La curva es medio círculo de diámetro 8.'] },
      23: q('Tabla de 11 por 9 con un hueco cuadrado; deben quedar 50 cuadritos. ¿Qué lado tiene el hueco?', [
        no('49', 'Ese es el área del hueco. Te preguntan el lado: ¿qué número, por sí mismo, da eso?'),
        si('7'),
        no('24.5', 'Partir en dos no da el lado de un cuadrado. Busca la raíz.'),
      ], 'Mira el paso a paso.'),
      24: { antes: [{ solo: 'cero', di: 'Primero el total: 12 por 10. Luego resta lo que debe quedar. El hueco es un cuadrado: busca su lado con la raíz.' }] },
      25: q('Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', [
        no('$900\\pi$', 'La fórmula pide el radio, y el 30 va de borde a borde. ¿Cuánto mide el radio?'),
        si('$225\\pi$'),
        no('$30\\pi$', 'Esa es la fórmula del borde. El área lleva el radio al cuadrado.'),
      ], 'Es la trampa más común. Mira.'),
      26: { pistas: ['¿Qué radio, multiplicado por sí mismo, da 9?', 'De borde a borde es el diámetro: ¿cuántos radios caben ahí?'] },
      27: q('Patio: rectángulo de 10 por 8 con medio círculo sobre el lado de 8. ¿Área del medio círculo?', [
        no('$32\\pi$', 'Usaste el 8 como radio. El lado de 8 cruza todo el medio círculo: ¿qué es entonces?'),
        no('$16\\pi$', 'Ese sería el círculo entero. Es solo medio.'),
        si('$8\\pi$'),
      ], 'Mira cómo se arma el total.'),
      28: { pistas: ['El lado de 12 es el diámetro: el radio es su mitad.'] },
      29: q('Anillo con radios 8 y 6. ¿Cuánto mide su área?', [
        no('$4\\pi$', 'Restaste los radios y luego elevaste. Hay que restar las áreas de los dos círculos.'),
        si('$28\\pi$'),
        no('$2\\pi$', 'Un anillo así es bastante grueso. Calcula el área de cada círculo antes de restar.'),
      ], 'Ese es uno de los cuatro errores. Mira los otros.'),
      30: { pistas: ['Parte 18 en dos antes de usar cualquier fórmula.'] },
      31: {
        antes: [{ elige: 'De una lámina cuadrada de 10 cm se recorta el círculo más grande posible. ¿Qué radio tiene ese círculo?', opciones: [
          no('10 cm', 'Un círculo de radio 10 mediría 20 de borde a borde: no cabe en la lámina.'),
          si('5 cm'),
          no('Depende de dónde se corte', 'El más grande toca los cuatro lados. Su ancho es justo el lado del cuadrado.'),
        ], bien: 'Mira cómo se descartan las opciones.' }],
      },
      32: { pistas: ['El prado es el cuadrado menos la fuente.', 'La fuente da el diámetro: pártelo en dos antes de elevar.'] },
      33: { pistas: ['El jardín ocupa $16\\pi$; súmale el camino.', 'El círculo grande ocupa $25\\pi$. ¿Qué radio tiene?'] },
    },
    final: { elige: 'Para cerrar: ¿qué trae más pizza, una de 40 cm de diámetro o dos de 20 cm?', opciones: [
      no('Las dos de 20: son dos pizzas', 'Calcula con radios: la grande tiene radio 20 y cada pequeña radio 10. Luego compara las áreas.'),
      no('Es lo mismo: 40 es el doble de 20', 'Duplicar el ancho no duplica la superficie. Recuerda qué pasa con el radio al cuadrado.'),
      si('La de 40 cm'),
    ], bien: 'Radio al cuadrado, contar en π y restar áreas: ya dominas el círculo.' },
    nota: 'π es un número con infinitos decimales; 3.14 es solo una aproximación. Por eso muchas respuestas se dejan escritas con π.',
  };
})();
