// Clase con tutor de icf-cn-electrico-1 (circuitos, ley de Ohm, serie y paralelo, potencia). Antes de cada explicación va una
// predicción sacada de la vida diaria (mangueras, luces de Navidad, el recibo de la luz); quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-1'] = {
    saludo: 'Hoy vas a entender por qué prende un bombillo y por qué en casa «se va la luz» cuando conectas todo a la vez. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una bomba empuja agua por una tubería cerrada. Si aprietas la manguera en un punto, ¿qué pasa con el agua que pasa cada segundo?', [
        no('Pasa más', 'Piensa en un pasillo que se angosta: ¿cabe más gente o menos por segundo?'),
        si('Pasa menos'),
        no('Pasa igual', 'Si nada cambiara, pisar una manguera no haría nada. ¿Qué notas cuando la pisas?'),
      ], 'Ese estorbo tiene nombre en electricidad. Mira.'),
      3: q('Tienes una pila, un bombillo y un solo cable que va de la pila al bombillo. ¿Prende?', [
        no('Sí, la pila ya le manda energía', 'Lo que entra al bombillo tiene que poder salir y seguir. ¿Por dónde volvería a la pila?'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad. Mira si las cargas tienen por dónde dar la vuelta completa.'),
        si('No, falta el camino de regreso'),
      ], 'Sin vuelta completa no pasa nada. Mira.'),
      5: q('Un cable es cobre por dentro y plástico por fuera. ¿Para qué crees que sirve el plástico?', [
        no('Para que la corriente pase más rápido', 'Si el plástico ayudara a pasar la carga, el cable entero sería de plástico. ¿Por qué va solo por fuera?'),
        si('Para que la carga no pase a quien lo toca'),
        no('Solo para que se vea bien', 'Un cable pelado funciona igual, pero nadie quiere tocarlo. ¿Qué cambia al quitarle el forro?'),
      ], 'Hay materiales que dejan pasar la carga y otros que no.'),
      7: q('Una pila empuja carga por una resistencia. Si la cambias por una del doble, con la misma pila, ¿qué pasa con la corriente?', [
        no('Se duplica', 'Más resistencia es más estorbo. ¿Con más estorbo pasa más o pasa menos?'),
        no('Queda igual', 'La pila empuja igual, sí, pero el camino cambió. Recuerda la manguera apretada.'),
        si('Baja a la mitad'),
      ], 'Eso mismo lo dice una ley con nombre propio.'),
      8: { antes: [{ solo: 'cero', di: 'Un truco: mira cuál dato falta. Si falta la corriente o la resistencia, se **divide**; si falta el voltaje, se **multiplica**.' }] },
      9: {
        antes: [{ elige: 'Una pila de 9 voltios empuja carga por una resistencia de 3 ohmios. ¿Cuántos amperios crees que pasan?', opciones: [
          no('27 amperios', 'Multiplicar haría que más estorbo diera más corriente. ¿El estorbo ayuda o frena?'),
          no('12 amperios', 'Sumar mezcla voltios con ohmios, que miden cosas distintas. Aquí el empuje se reparte entre el estorbo.'),
          si('3 amperios'),
          no('6 amperios', 'Restar tampoco sirve. Prueba cuántas veces cabe el estorbo en el empuje.'),
        ], bien: 'Míralo en el circuito.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un tobogán de agua: el voltaje es qué tan alto está, la resistencia qué tan angosto es el tubo y la corriente cuánta agua baja cada segundo.' }],
      },
      11: { pistas: ['Fíjate en la cuenta que se escribe sola mientras mueves la resistencia.', 'Con 6 voltios, ¿entre qué número hay que repartir para que salga lo que te piden?'] },
      13: q('Dos alambres del mismo metal y el mismo grosor. Uno mide el doble de largo. ¿Cuál resiste más?', [
        no('El corto', 'Piensa en un pasillo lleno de gente: ¿chocas más veces si tiene pocos pasos o si tiene muchos?'),
        si('El largo'),
        no('Resisten igual', 'Mismo metal no basta. Los electrones chocan a lo largo de todo el camino: ¿da igual cuánto camino hay?'),
      ]),
      15: q('Dos bombillos van uno tras otro en un solo camino. La corriente del primero, comparada con la del segundo, es…', [
        no('Mayor: el primero la recibe antes', 'La carga no se queda en el bombillo: sigue. ¿A dónde más podría irse si hay un solo camino?'),
        si('Igual'),
        no('Menor: al segundo le llega lo acumulado', 'Nada se acumula en el cable. Piensa en una fila de carros en una vía de un solo carril.'),
      ], 'Ahora mira qué cambia si cada bombillo tiene su propio camino.'),
      17: q('Luces de Navidad antiguas: se daña un bombillito y se apaga toda la tira. ¿Cómo crees que estaban conectados?', [
        no('Cada uno con su propio camino', 'Con caminos propios, uno dañado no afectaría a los demás. ¿Qué tuvo que cortarse para apagarlos a todos?'),
        si('Todos en un mismo camino'),
        no('No importa: siempre se apagan todos', 'En tu casa se funde un bombillo y los demás siguen. Entonces la conexión sí importa.'),
      ]),
      19: q('Dos resistencias en serie, de 3 y 7 ohmios. Para la pila, ¿cuánto estorba el camino completo?', [
        no('3 ohmios: manda la menor', 'La carga tiene que cruzar las dos, no escoge. ¿Dos tramos estrechos seguidos estorban como uno solo?'),
        no('7 ohmios: manda la mayor', 'La mayor estorba mucho, pero después todavía falta cruzar la otra.'),
        si('10 ohmios'),
      ], 'Y con ese total sale la corriente. Mira cómo se reparte el voltaje.'),
      20: {
        antes: [{ solo: 'cero', di: 'Ve por partes: suma las resistencias, saca la corriente y al final multiplícala por la resistencia del bombillo 2.' }],
        pistas: ['Los 12 voltios se reparten según cuánto estorba cada bombillo.', 'Para llevarse tres cuartas partes del voltaje, el bombillo 2 tiene que estorbar el triple que el 1.'],
      },
      21: {
        antes: [{ elige: 'Una pila de 20 voltios alimenta dos ramas en paralelo. Cada rama va directo de un polo al otro. ¿Qué voltaje recibe cada rama?', opciones: [
          no('10 voltios: se reparte', 'Repartirse pasa cuando van una tras otra. Aquí cada rama toca los dos polos de la pila por su cuenta.'),
          si('20 voltios cada una'),
          no('40 voltios entre las dos', 'La pila no fabrica más empuje por tener más ramas. Mira a qué está conectada cada una.'),
        ], bien: 'Y cada rama se calcula sola.' }],
        despues: [{ vamos: 21, otra: 'Imagina dos cajas de supermercado abiertas a la vez: cada fila avanza por su cuenta y la tienda atiende la suma de las dos.' }],
      },
      23: q('Dos bombillos en paralelo. Desenroscas uno. ¿Qué le pasa al otro?', [
        no('Se apaga', 'Eso pasaría si compartieran camino. Aquí, ¿el camino del otro quedó abierto o sigue cerrado?'),
        no('Brilla más: recibe lo del otro', 'Cada rama recibe el voltaje de la pila, no lo que le sobra a la vecina. ¿Cambió el voltaje de la pila?'),
        si('Sigue igual'),
      ], 'Así funciona tu casa. Mira por qué.'),
      25: q('Una nevera queda prendida todo el día y una estufa se usa una hora. ¿De qué depende cuál gasta más energía?', [
        no('Solo de cuál es más potente', 'Un aparato potente que casi no se usa gasta poco. ¿Qué otro dato falta?'),
        no('Solo del tiempo encendido', 'Un cargador conectado todo el día gasta poco. ¿Qué tiene el aparato que también cuenta?'),
        si('De la potencia y del tiempo, juntos'),
      ], 'Eso es lo que cobra el recibo.'),
      27: q('Un horno de 1 000 vatios funciona 2 horas. ¿Cuánta energía gasta?', [
        no('500 vatios hora', 'Dividir diría que entre más tiempo, menos gasto. ¿Cuadra eso con el recibo de la luz?'),
        si('2 000 vatios hora'),
        no('1 002 vatios hora', 'Sumar mezcla vatios con horas. Piensa cuánto gasta en una hora y cuántas horas van.'),
      ]),
      30: q('A un bombillo con su pila le agregas otro igual en serie. ¿Cómo brillan ahora?', [
        no('Igual que antes', 'Ahora el camino tiene el doble de estorbo. ¿Pasa la misma corriente?'),
        no('Más, porque son dos', 'Dos bombillos no traen más empuje: la pila es la misma. ¿Qué le pasa a la corriente con más resistencia?'),
        si('Menos cada uno'),
      ], 'Y en paralelo la historia es otra. Mira.'),
      32: q('Enchufas plancha, horno y secador a la vez y «se va la luz» en ese cuarto. ¿Qué crees que pasó?', [
        no('Se acabó la electricidad de la casa', 'El resto de la casa sigue con luz. Algo cortó solo ese circuito: ¿para proteger qué?'),
        no('Un aparato dañó a los otros', 'Al subir el interruptor, todos funcionan otra vez. No se dañaron: ¿qué se sumó al conectarlos juntos?'),
        si('Pasó demasiada corriente y un interruptor cortó'),
      ], 'Ese corte te cuida el cable. Mira cómo.'),
      34: q('La corriente sale de la pila, pasa por el bombillo y regresa. ¿Cuánta corriente vuelve a la pila?', [
        no('Menos: el bombillo gasta una parte', 'El bombillo gasta algo, sí, pero ¿qué? El agua que mueve un molino, ¿sale en menor cantidad?'),
        no('Nada: se consume toda', 'Si no volviera nada, el camino no sería cerrado. ¿Qué necesitaba un circuito para funcionar?'),
        si('La misma'),
      ], 'Es una de las ideas que más engañan. Hay otras dos.'),
      36: q('En un problema de dos bombillos, antes de mirar las opciones, ¿qué es lo primero que conviene identificar?', [
        no('Cuál bombillo es más grande', 'El tamaño no dice por dónde pasa la carga. ¿Qué decide si lo que le pasa a uno afecta al otro?'),
        si('Si están en serie o en paralelo'),
        no('Cuántos voltios tiene la pila', 'El voltaje importa después. Antes hay que saber cuántos caminos tiene la carga.'),
      ], 'Con eso se caen casi todas las opciones falsas.'),
    },
    final: { elige: 'Para cerrar: en casa hay un televisor y una lámpara enchufados. Apagas la lámpara y el televisor sigue igual. ¿Qué te dice eso del circuito?', opciones: [
      no('Que están en serie', 'En serie, apagar uno corta el único camino. ¿Eso fue lo que le pasó al televisor?'),
      no('Que el televisor trae su propia pila', 'Los dos toman de la misma toma. Piensa cuántos caminos cerrados hay hacia ella.'),
      si('Que están en paralelo: cada uno con su camino'),
    ], bien: 'Camino cerrado, ley de Ohm, serie y paralelo: ya lees un circuito.' },
    nota: 'El agua en la tubería es una comparación: ayuda a pensar, pero los electrones no son agua. Los circuitos de las figuras son ideales: cables sin resistencia y pilas que no se gastan.',
  };
})();
