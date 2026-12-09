// Clase con tutor de icf-cn-reacciones-2 (el mol, masa molar, la receta en moles, reactivo límite y rendimiento). Las
// predicciones salen de la cocina, el mercado y una fábrica; los errores son las ideas previas de siempre: «un mol pesa igual en
// todo», «los coeficientes son gramos» y «limita el que hay menos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-2'] = {
    saludo: 'Hoy vas a contar átomos como se cuentan huevos: por paquetes. Con eso sabrás cuánto sale de una reacción y qué ingrediente se acaba primero.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una docena de huevos y una docena de sandías. ¿Qué tienen igual?', [
        no('El peso', 'Imagina cargar las dos bolsas. ¿Te cansarías lo mismo?'),
        si('El número de cosas'),
        no('Nada: son cosas distintas', 'La palabra «docena» ya dice algo que comparten. ¿Qué dice?'),
      ], 'Los químicos hacen lo mismo con los átomos, con un paquete gigante.'),
      1: { antes: [{ solo: 'cero', di: 'Un promedio con pesos: si de cada 4 átomos, 3 valen 35 y 1 vale 37, suma los cuatro y divide entre 4.' }] },
      3: {
        antes: [{ elige: 'El amoníaco es NH₃: un nitrógeno de 14 y tres hidrógenos de 1. ¿Cuánto pesa un mol de amoníaco?', opciones: [
          no('15 gramos', 'Contaste un solo hidrógeno. ¿Qué te dice el 3 pequeño de la fórmula?'),
          si('17 gramos'),
          no('42 gramos', 'El 3 multiplica solo al hidrógeno, que va pegado a él. ¿El nitrógeno también se repite?'),
        ], bien: 'Míralo sumando átomo por átomo.' }],
        despues: [{ vamos: 3, otra: 'Es como pagar un mercado: cada producto tiene su precio y el número pequeño dice cuántas unidades llevas de ese producto.' }],
      },
      4: { pistas: ['¿Cuántos átomos de oxígeno trae una molécula de O₂?', 'Cada átomo aporta 16 gramos al mol; súmalos todos.'] },
      5: q('Tienes 90 gramos de agua y un mol de agua pesa 18 gramos. ¿Cuántos moles tienes?', [
        no('1 620 moles', 'Multiplicar daría más paquetes que gramos. ¿Caben 1 620 paquetes de 18 g en 90 g?'),
        si('5 moles'),
        no('72 moles', 'Restar no reparte. Piensa cuántas bolsas de 18 g llenas con 90 g.'),
      ], 'Y para volver a gramos se hace lo contrario.'),
      6: { pistas: ['Un mol de CO₂ son 44 g. ¿Cuántos de esos paquetes juntan 132 g?'] },
      7: q('El CO₂ tiene un carbono de 12 y dos oxígenos de 16. ¿Cuántos moles hay en 88 gramos?', [
        no('Uno: 88 es un solo paquete', 'Primero arma el paquete: suma el carbono y ambos oxígenos. ¿Cuánto pesa?'),
        no('Siete: 88 entre 12', 'Dividiste solo entre el carbono. El paquete es la molécula entera, con sus oxígenos.'),
        si('Dos'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Primero el paquete: suma un carbono y cuatro hidrógenos. Después mira cuántos de esos paquetes caben en 48 g.' }] },
      9: q('Una receta balanceada se hace una vez. Si la haces tres veces, ¿qué pasa con lo que sale?', [
        no('Sale lo mismo: la receta no cambia', 'Si haces tres tortas en vez de una, ¿sacas la misma torta?'),
        si('También se triplica'),
        no('Se triplica solo lo que entra', 'Lo que entra se convierte en lo que sale. Si entra el triple, ¿de dónde saldría solo lo de una vez?'),
      ], 'Y ojo con las unidades de esa receta.'),
      10: { pistas: ['Compara los 8 moles de hierro con el 4 que pide la receta.'] },
      11: q('El amoníaco, NH₃, se separa en N₂ y H₂. Antes hay tres hidrógenos y después dos. ¿A cuánto conviene llevar los dos lados?', [
        no('A 5: tres más dos', 'Los coeficientes multiplican, no suman. ¿Qué número es múltiplo de 3 y de 2 a la vez?'),
        si('A 6'),
        no('A 3: se cambia el H₂ por H₃', 'Un subíndice no se toca: cambiaría la sustancia. Solo se mueven los números de adelante.'),
      ], 'Mira cómo queda la receta lista.'),
      12: { pistas: ['Cuenta primero los oxígenos: 3 en un lado y 2 en el otro.', 'Cuando los oxígenos cuadren, revisa cuántos aluminios quedaron a la izquierda.'] },
      13: q('Hay 8 de A y 5 de B. Cada receta gasta 2 de A y 1 de B. ¿Cuál se acaba primero?', [
        no('B, porque hay menos', 'Hay menos de B, sí, pero la receta pide menos de B. Cuenta cuántas recetas alcanza cada uno.'),
        si('A'),
        no('Se acaban juntos', 'Haz las recetas una por una y mira qué queda en cada montón.'),
      ]),
      14: { antes: [{ solo: 'cero', di: 'El truco: divide lo que hay entre lo que pide la receta. El que dé menos recetas es el que se acaba primero.' }] },
      15: {
        antes: [{ elige: 'Una fábrica tiene 10 ruedas y 7 marcos. Cada bicicleta lleva 2 ruedas y 1 marco. ¿Qué se acaba primero?', opciones: [
          no('Los marcos: hay menos', 'Hay menos marcos, pero cada bici usa uno solo. Con 10 piezas redondas, ¿cuántas bicis armas?'),
          si('Las ruedas'),
          no('Ninguno: alcanza para 7 bicis', 'Siete bicis gastarían 14 ruedas. ¿Tienes 14?'),
        ], bien: 'Mira cómo se arman una por una.' }],
        despues: [{ vamos: 15, otra: 'Es como hacer sánduches: con 10 tajadas de pan y 7 de queso salen 5. El pan manda aunque haya más tajadas de pan que de queso.' }],
      },
      16: { pistas: ['Cada O₂ necesita dos CO para una receta completa.'] },
      17: q('Hay 8 g de H₂ (2 g por mol) y la receta es 2H₂ + O₂ → 2H₂O. ¿Cuántos moles de agua salen?', [
        no('8: los mismos gramos', 'Los gramos no se pasan directo a la receta. Primero, ¿cuántos paquetes de 2 g hay en 8 g?'),
        si('4'),
        no('2: lo que dice el coeficiente', 'El 2 es la receta de una vez, no la cantidad que tienes. ¿Cuántos moles de H₂ tienes de verdad?'),
      ], 'Y después esos moles vuelven a gramos.'),
      19: {
        antes: [{ elige: 'Arden 48 g de magnesio (24 g por mol). Dos de magnesio dan dos de óxido, que pesa 40 g por mol. ¿Cuántos gramos de óxido salen?', opciones: [
          no('48 gramos', 'El óxido lleva además el oxígeno del aire. ¿Puede pesar lo mismo que el magnesio solo?'),
          no('40 gramos', 'Eso pesa un solo mol de óxido. ¿Cuántos moles de magnesio tenías?'),
          si('80 gramos'),
        ], bien: 'Tres pasos, despacio.' }],
        despues: [{ vamos: 19, otra: 'Es como cambiar dinero en un viaje: pesos a dólares, compras en dólares y vuelves a pesos. Nunca compras directo en pesos.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Gramos entre masa molar da moles. La receta aquí es uno a uno. Al final multiplica por la masa del CO₂, y lo que falta es la cal.' }] },
      21: q('La receta prometía 50 g y en el laboratorio salieron 40 g. ¿Qué rendimiento tuvo?', [
        no('125 %', 'Dividiste al revés. ¿Puede salir más de lo que la receta permite?'),
        si('80 %'),
        no('10 %', 'Esos 10 g son lo que faltó, no lo que se obtuvo. ¿Qué parte de 50 son 40?'),
      ]),
      22: { pistas: ['El 90 % es casi todo: un poco menos de lo prometido.'] },
      23: q('Un mol de hierro y un mol de carbono. ¿Qué se cree mal muchas veces?', [
        si('Que pesan lo mismo'),
        no('Que tienen igual número de átomos', 'Eso es justo lo que define al mol: la docena de los químicos. ¿Eso es un error?'),
        no('Que el de hierro pesa más', 'El hierro pesa 56 y el carbono 12 por mol. ¿Eso es creencia o dato?'),
      ], 'Mira esa y otras dos.'),
      24: { pistas: ['Con 6 de aluminio, ¿cuántas veces se hace la receta?'] },
      25: q('Al separar agua, 2H₂O → 2H₂ + O₂, un estudiante dice que 3 moles de agua dan 3 de O₂. ¿Qué paso falló?', [
        no('Pasar los gramos a moles', 'Esa cuenta se puede revisar aparte. ¿Cuántos O₂ salen por cada dos aguas según la receta?'),
        si('Leer la receta'),
        no('Ninguno: uno a uno', 'Mira el coeficiente del O₂. ¿Es el mismo que el del agua?'),
      ]),
    },
    final: { elige: 'Para cerrar: tienes los gramos de un reactivo y te piden los gramos de producto. ¿Qué camino sigues?', opciones: [
      no('Regla de tres directa entre gramos', 'Los coeficientes no hablan de gramos. ¿En qué unidad está escrita la receta?'),
      si('Gramos a moles, receta en moles y de vuelta a gramos'),
      no('Sumar las masas molares de todo', 'Eso da cuánto pesa cada paquete, pero no cuántos paquetes tienes.'),
    ], bien: 'Paquetes, receta y el que limita: ya puedes predecir cuánto sale.' },
    nota: 'Las masas atómicas van redondeadas (H = 1, O = 16, Cl = 35.5). La receta supone que la reacción va completa; en la vida real casi nunca, por eso existe el rendimiento.',
  };
})();
