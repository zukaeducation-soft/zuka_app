// Clase con tutor de icf-cn-gases-1 (presión, Boyle, kelvin, Charles y Gay-Lussac). Las predicciones salen del balón, la jeringa,
// el buzo y la lata de aerosol; los errores son las ideas previas típicas: «la botella vacía no tiene nada», «al calentar las
// partículas se inflan», «de 10 °C a 20 °C es el doble» y «al apretar aparece más gas».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-1'] = {
    saludo: 'Hoy vas a entender por qué un balón se pone duro al inflarlo, por qué una lata de aerosol no va al fuego y qué le pasa al aire de un buzo.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una botella de plástico «vacía» y bien tapada. ¿Qué hay adentro?', [
        no('Nada: está vacía', 'Intenta aplastarla tapada: algo la empuja desde adentro. ¿Qué es?'),
        si('Aire: partículas que no se ven'),
        no('Solo un poco de humedad', 'Aunque estuviera seca, la botella tapada no se aplasta fácil. ¿Qué la llena?'),
      ], 'El aire ocupa espacio aunque no lo veas.'),
      1: { antes: [{ solo: 'cero', di: 'En lo inverso, multiplicar da siempre lo mismo: 4 bombas por 6 horas son 24. ¿Cuántas bombas por 3 horas dan 24?' }] },
      3: q('Le metes más aire a un balón con el inflador. ¿Por qué se pone más duro?', [
        no('Porque cada partícula se agranda', 'Las partículas no crecen al entrar. Piensa más bien en cuántas hay ahora.'),
        si('Porque hay más partículas chocando contra la pared'),
        no('Porque el aire de adentro se calienta mucho', 'Se calienta un poquito, pero el balón sigue duro cuando se enfría. ¿Qué cambió de verdad?'),
      ]),
      5: q('Un balón rígido marca 1 atm. Le metes el triple de partículas. ¿Qué presión marca?', [
        no('1 atm: el balón es el mismo', 'Más partículas en la misma caja chocan más seguido. ¿Eso no cambia el empuje?'),
        no('4 atm: se suman', 'No se suma un número fijo: los choques crecen en la misma medida que las partículas.'),
        si('3 atm'),
      ], 'Ese empuje tiene unidad propia: la atmósfera.'),
      6: { pistas: ['Para el triple de choques necesitas el triple de partículas.'] },
      7: {
        antes: [{ elige: 'Una llave llena un tanque en 12 minutos. ¿Cuánto tardan dos llaves iguales?', opciones: [
          no('24 minutos', 'Con más llaves entra más agua por minuto. ¿Eso alarga o acorta la espera?'),
          si('6 minutos'),
          no('10 minutos', 'No se resta un número fijo. Si se duplica el chorro, ¿qué le pasa al tiempo?'),
        ], bien: 'Esa es una relación inversa. Mírala junto a una proporcional.' }],
        despues: [{ vamos: 7, otra: 'Proporcional es como comprar empanadas: más empanadas, más plata. Inversa es como repartir una pizza: más amigos, menos para cada uno.' }],
      },
      9: q('Un gas ocupa 12 litros. Sin cambiar la temperatura, lo aprietas a 6 litros. ¿Qué pasa con la presión?', [
        no('Baja a la mitad', 'Las mismas partículas en menos espacio: ¿chocan más o menos seguido con las paredes?'),
        si('Se duplica'),
        no('No cambia', 'Tapa una jeringa y empuja el émbolo: ¿sientes que se resiste más o igual?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Boyle: presión por volumen da siempre lo mismo. Saca ese producto y luego divídelo entre la presión nueva.' }] },
      11: { pistas: ['La presión debe multiplicarse por 4. ¿Qué le pasa al volumen?'] },
      12: q('Un gas está a 2 atm y ocupa 9 litros. Lo aprietas hasta 6 atm. ¿Qué volumen ocupa?', [
        no('27 litros', 'Si apretaste, el volumen no puede crecer. Revisa si multiplicaste donde era dividir.'),
        si('3 litros'),
        no('5 litros', 'No se resta: presión por volumen debe dar lo mismo que antes. ¿Cuánto daba?'),
      ]),
      13: { pistas: ['El producto del comienzo es 15 por 2.'] },
      14: {
        antes: [{ elige: 'Un buzo baja a 20 metros con un globo de aire. Cada 10 metros de agua suman 1 atm. ¿Qué le pasa al globo?', opciones: [
          no('Se infla: el agua lo calienta', 'Bajo el agua hace más frío, no más calor. ¿Qué cambia al bajar?'),
          no('Queda igual: el aire es el mismo', 'El aire es el mismo, sí, pero ahora lo aprieta más agua encima.'),
          si('Se encoge a la tercera parte'),
        ], bien: 'Es Boyle, bajo el agua.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una pila de colchones: el de abajo queda más aplastado porque carga a todos los de arriba. El globo hondo carga más agua.' }],
      },
      15: { pistas: ['Para quedar en la cuarta parte, la presión debe ser 4 veces la de arriba.', 'La superficie ya aporta 1 atm; ¿cuántos metros de agua faltan para 3 más?'] },
      16: q('Pasas de 10 °C a 20 °C. ¿Se duplicó la temperatura del gas?', [
        no('Sí: 20 es el doble de 10', 'El 0 °C no es la ausencia de calor: el hielo derretido aún tiene movimiento. ¿Desde dónde habría que contar?'),
        si('No: hay que contar desde el cero absoluto'),
        no('Sí, si el gas es aire', 'El tipo de gas no cambia la escala. El problema está en dónde empieza el cero.'),
      ], 'Por eso existe otra escala.'),
      17: { pistas: ['Para pasar a Celsius se quitan 273.'] },
      18: q('Un globo a presión fija pasa de 200 K a 400 K. ¿Qué le pasa a su volumen?', [
        no('Queda igual: la presión es fija', 'Fija la presión, pero las partículas van más rápido y empujan más. ¿Qué hace la goma?'),
        si('Se duplica'),
        no('Se cuadruplica', 'Aquí no hay cuadrados: el volumen sigue a los kelvin tal cual.'),
      ]),
      19: { pistas: ['Suma 273 y mira por cuánto se multiplican los kelvin.'] },
      20: {
        antes: [
          { solo: 'cero', di: 'Primero todo a kelvin, sumando 273. Después busca por cuánto se multiplicaron los kelvin y multiplica el volumen por lo mismo.' },
          { elige: 'Un émbolo libre encierra 5 litros de gas a −23 °C. ¿Qué es lo primero que haces antes de calcular?', opciones: [
            no('Sumar los grados al volumen', 'Grados y litros miden cosas distintas: no se suman entre sí. ¿En qué escala deben ir los grados?'),
            si('Pasar la temperatura a kelvin'),
            no('Nada: con −23 °C se trabaja directo', 'Con Celsius negativo saldría un volumen negativo. ¿Existe un gas que ocupe menos que nada?'),
          ], bien: 'Mira la cuenta en tres pasos.' },
        ],
        despues: [{ vamos: 20, otra: 'Es como una crispeta en la olla: con más calor el grano empuja más y ocupa más. A presión fija, el gas se estira hasta que el empuje de adentro iguala al de afuera.' }],
      },
      21: { pistas: ['De 8 L a 6 L el volumen queda en tres cuartos.', 'Los kelvin deben quedar también en tres cuartos de 400.'] },
      22: q('Una lata de aerosol cerrada se calienta. No puede crecer. ¿Qué pasa adentro?', [
        no('Nada, porque no se expande', 'Las partículas van más rápido aunque no tengan espacio. ¿Qué hacen contra la pared?'),
        si('Sube la presión'),
        no('Baja la presión', 'Calentar hace que choquen más fuerte, no más suave.'),
      ], 'Por eso dicen «no arrojar al fuego».'),
      24: { pistas: ['La presión sigue a los kelvin: para el doble, ¿cuántos kelvin necesitas?'] },
      25: q('Un tanque de acero marca 3 atm a 250 K y se calienta a 300 K. ¿Qué presión marca?', [
        no('53 atm', 'Subir 50 kelvin no suma 50 atmósferas. ¿Por cuánto se multiplicaron los kelvin?'),
        no('3 atm: es rígido', 'Rígido quiere decir que no cambia el volumen. La presión sí puede subir.'),
        si('3.6 atm'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Rígido: la presión sigue a los kelvin. Para que la presión quede en la cuarta parte, ¿cómo deben quedar los kelvin?' }] },
      27: q('A temperatura fija mides la presión para varios volúmenes. ¿Qué forma tiene la gráfica?', [
        no('Una recta que baja', 'Si fuera recta, al doble de volumen se restaría un número fijo. Pero la presión se va a la mitad.'),
        si('Una curva que baja cada vez más despacio'),
        no('Una recta que sube', 'Más volumen, menos choques. ¿La presión sube o baja?'),
      ]),
      29: q('Calientas un gas y ocupa más espacio. ¿Por qué?', [
        no('Cada partícula se infla', 'Las partículas no son globos: su tamaño no cambia. Fíjate en cómo se mueven.'),
        si('Las partículas van más rápido y se separan'),
        no('Aparecen partículas nuevas', 'El recipiente está cerrado: nadie metió nada. ¿De dónde saldrían?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: q('Una lata cerrada está a 27 °C y 3 atm. Se calienta a 54 °C. ¿Se duplica su presión?', [
        no('Sí: 54 es el doble de 27', 'Ese doble está en Celsius. Pasa los dos a kelvin y compáralos otra vez.'),
        si('No: sube apenas un poco'),
        no('No: la presión no cambia en una lata', 'La lata no crece, pero la presión sí sigue a los kelvin.'),
      ]),
      32: { pistas: ['De 300 mL a 75 mL, ¿cuántas veces más pequeño?'] },
    },
    final: { elige: 'Para cerrar: dejas una llanta inflada al sol del mediodía. ¿Qué le pasa a su presión?', opciones: [
      no('Baja, porque el aire se expande', 'La llanta casi no puede crecer. Si el aire no cabe en más espacio, ¿qué hacen sus choques?'),
      si('Sube un poco, porque suben los kelvin'),
      no('Se duplica si pasa de 20 °C a 40 °C', 'Ese doble está en Celsius. En kelvin, de 293 a 313 sube muy poco.'),
    ], bien: 'Choques, kelvin y qué queda fijo: con eso lees cualquier gas.' },
    nota: 'Se usa el gas ideal: partículas sin tamaño que no se atraen. Los gases reales se parecen mucho a eso a presiones bajas. El cero absoluto es −273.15 °C; aquí va redondeado.',
  };
})();
