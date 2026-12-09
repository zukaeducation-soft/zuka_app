// Clase con tutor de icf-cn-medir-3 (tablas y gráficas: escala, ejes, leer y poner puntos, forma de la línea y rapidez del cambio).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al leer gráficas con afán.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-3'] = {
    saludo: 'Hoy vas a leer gráficas como quien lee una historia: qué va en cada eje, cuánto vale cada raya y qué cuenta la forma de la línea.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Ana mide su mata de fríjol cada día. ¿Qué es lo más útil que puede anotar en cada fila de la tabla?', [
        no('Solo la altura', 'Si solo anota 6 cm, ¿cómo sabe después de qué día era?'),
        si('El día y la altura juntos'),
        no('Si la mata se ve bien o mal', '«Se ve bien» no se puede comparar con otro día. Busca datos con número.'),
      ], 'Mira cómo una fila une dos datos.'),
      3: q('En una gráfica, un punto queda en la cuarta marca después del 0. Si cada paso vale 20, ¿cuánto vale el punto?', [
        no('4', 'Ese es el número de pasos, no lo que valen. ¿Cuánto vale cada uno?'),
        no('24', 'Sumaste 4 y 20. Pero son cuatro pasos de 20 cada uno.'),
        si('80'),
      ], 'A lo que vale cada paso se le llama escala.'),
      4: { antes: [{ solo: 'cero', di: 'Cuenta los pasos desde el 0 y multiplícalos por lo que vale cada paso. Ese es el número de la marca.' }] },
      5: q('Mides la temperatura de un vaso cada hora. ¿Qué va en el eje de abajo?', [
        no('La temperatura', 'La temperatura la lees en el termómetro: es lo que sale al medir. ¿Qué decides tú?'),
        si('La hora'),
        no('El nombre del vaso', 'El nombre no es un número con unidad. En un eje solo van cantidades.'),
      ], 'Cada eje tiene su papel.'),
      7: q('Vas a graficar la estatura de un niño según su edad. ¿Dónde va el nombre del niño?', [
        no('En el eje de abajo', 'Abajo va lo que se escoge para medir, con número y unidad. ¿El nombre tiene unidad?'),
        no('En el eje de la izquierda', 'A la izquierda va lo medido, en centímetros. El nombre no se mide.'),
        si('En ningún eje: si acaso, en el título'),
      ], 'Armemos la gráfica completa.'),
      8: { pistas: ['Pregunta a cada cosa: ¿la escojo, la mido o no es una cantidad?'] },
      9: q('Una línea cuenta el viaje de un bus: tiempo abajo y distancia a la izquierda. ¿Cómo sabes dónde estaba a los 2 minutos?', [
        no('Miro el 2 del eje de la izquierda', 'El eje de la izquierda es la distancia, no el tiempo. ¿Por cuál eje entran los minutos?'),
        si('Subo desde el 2 de abajo hasta la línea y miro a la izquierda'),
        no('Busco el punto más alto', 'El punto más alto es el final del viaje. Te preguntan por un minuto en particular.'),
      ], 'Se entra por un eje y se sale por el otro.'),
      10: q('En una gráfica de barras cada línea vale 20. Una barra queda a mitad de camino entre 20 y 40. ¿Cuánto vale?', [
        no('20, la línea de abajo', 'La barra pasó esa línea. ¿Se te queda el pedazo de más?'),
        si('30'),
        no('21, un poquito más', 'Mitad de camino no es un poquito. ¿Cuánto es la mitad de un paso de 20?'),
      ], 'Primero, cuánto vale cada línea.'),
      12: q('Dato: a los 3 segundos, una cometa va a 15 m de altura. ¿Cómo se escribe ese punto?', [
        no('(15, 3)', 'El orden importa: el primero es el del eje de abajo. ¿Qué va abajo, el tiempo o la altura?'),
        si('(3, 15)'),
        no('(3 + 15)', 'No se suman: son dos datos distintos que van juntos, cada uno en su eje.'),
      ], 'Dos movimientos, siempre en el mismo orden.'),
      13: { antes: [{ solo: 'cero', di: 'Primero caminas por el eje de abajo hasta el 7. Solo después subes. Mira cuánto vale cada línea antes de contar.' }] },
      14: {
        antes: [{ elige: 'Las líneas van de 40 en 40. Una barra sube tres cuartos del camino entre 80 y 120. ¿Cuánto vale?', opciones: [
          no('83', 'Tres cuartos de un paso no son 3 unidades. ¿Cuánto mide el paso entero?'),
          no('120', 'No llega a esa línea: le falta un cuarto. Cuenta solo lo que sube.'),
          si('110'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 14, otra: 'Es como el tanque de gasolina del carro: si la aguja va en tres cuartos, no tienes 3 litros. Tienes tres cuartos de lo que cabe.' }],
      },
      15: { pistas: ['Primero mira cuánto hay de una línea a la siguiente.', 'Un cuarto de ese paso es dividirlo entre 4; súmalo a la línea de abajo.'] },
      16: q('Las líneas van de 10 en 10 y el grupo rojo juntó 35 botellas. ¿Hasta dónde llega su barra?', [
        no('Hasta la línea del 30', 'Así perderías 5 botellas. ¿Dónde queda el 35 entre dos líneas?'),
        si('A mitad entre 30 y 40'),
        no('Hasta la línea del 40', 'Eso dibujaría botellas que no recogieron. Queda antes de esa línea.'),
      ], 'De la tabla a las barras.'),
      18: q('La línea de distancia de un bus queda horizontal entre el minuto 4 y el 6. ¿Qué hace el bus?', [
        no('Va muy rápido', 'Si fuera rápido, la distancia crecería mucho. ¿La línea sube?'),
        si('Está quieto'),
        no('Se devuelve', 'Al devolverse la distancia bajaría. ¿La línea baja?'),
      ], 'La forma de la línea cuenta la historia.'),
      20: {
        antes: [{ elige: 'La temperatura de una nevera queda en una línea horizontal a la altura del 4. ¿Qué pasa en ese tramo?', opciones: [
          no('La temperatura es cero', 'Horizontal no es estar en el piso de la gráfica. ¿A qué altura está la línea?'),
          si('La temperatura se mantiene en 4 grados'),
          no('La nevera está apagada', 'Si estuviera apagada, algo cambiaría con el tiempo. La línea dice otra cosa.'),
        ], bien: 'Contemos la historia tramo por tramo.' }],
        despues: [{ vamos: 20, otra: 'Piensa en el ascensor de un edificio: sube, se detiene en un piso y baja. Detenido en el piso 4 no quiere decir que esté en el sótano.' }],
      },
      21: { pistas: ['El eje izquierdo son litros. ¿Qué les pasa a los litros cuando la línea sube?'] },
      22: q('Un tanque tenía 10 L a las 7 y 22 L a las 11. ¿Cuánto cambió?', [
        no('32 litros', 'Sumaste los dos niveles. El tanque no tuvo nunca 32 litros. ¿Qué se agregó?'),
        si('12 litros'),
        no('4 litros', 'Ese 4 es de las horas, de 7 a 11. Aquí se pregunta por los litros.'),
      ], 'Son dos restas, siempre final menos comienzo.'),
      24: q('Una caneca tiene 4 L en el minuto 2 y 10 L en el minuto 5. ¿Cuántos litros entran cada minuto?', [
        no('6 litros', 'Eso es lo que entró en total. ¿En cuántos minutos?'),
        si('2 litros'),
        no('5 litros', 'Dividiste 10 entre 2. Pero tienes que repartir lo que subió entre los minutos que pasaron.'),
      ], 'Lo que sube, dividido entre lo que avanza.'),
      26: q('Un estanque sube de 1.4 m a 3.4 m entre las 2 y las 7 de la tarde. ¿Cuánto sube cada hora?', [
        no('2 metros', 'Esos 2 metros son todo lo que subió en la tarde. ¿Fue en una hora?'),
        si('0.4 metros'),
        no('0.5 metros', 'Contaste 4 horas. Cuenta otra vez de las 2 a las 7.'),
      ], 'Hagamos la cuenta con decimales.'),
      27: { pistas: ['Resta los niveles y cuenta las horas de 3 a 6.', 'Para repartir 1.5 entre 3, piensa en 15 décimas.'] },
      28: q('Dos llaves llenan tanques. La roja llega a 16 L en 8 minutos y la verde a 8 L en los mismos 8 minutos. ¿Cuál es más rápida?', [
        no('Iguales: tardan lo mismo', 'Tardan lo mismo, pero no llenan lo mismo. ¿Cuál echa más en ese tiempo?'),
        si('La roja'),
        no('La verde', 'Con el mismo tiempo, la verde llenó menos. ¿Eso es ser más rápida?'),
      ], 'En la gráfica se ve en lo empinado.'),
      30: q('Un compañero entra por el 3 de abajo y lee la respuesta en ese mismo eje. ¿Qué falló?', [
        no('Nada, el 3 es la respuesta', 'El 3 era el dato que ya tenías. ¿Qué te preguntaban?'),
        si('Tenía que subir hasta la línea y leer a la izquierda'),
        no('Debió entrar por la izquierda', 'Entrar por abajo estaba bien. El problema es por dónde salió.'),
      ], 'Mira los errores más comunes.'),
      32: q('Una gráfica de distancia y tiempo tiene un tramo horizontal. ¿Qué hace quien camina en ese tramo?', [
        no('Camina más rápido', 'Si caminara, la distancia cambiaría y la línea se inclinaría.'),
        si('Está quieto'),
        no('Se devuelve a casa', 'Volver haría que la distancia baje. ¿La línea baja?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una gráfica, una planta mide 6 cm el día 2 y 15 cm el día 5. ¿Cuánto crece por día?', opciones: [
      no('9 cm por día', 'Esos 9 cm son lo que creció en total. ¿En cuántos días?'),
      si('3 cm por día'),
      no('5 cm por día', 'Dividiste 15 entre 3. Reparte lo que creció, no la altura final.'),
    ], bien: 'Ejes, escala, forma y rapidez: ya lees una gráfica de verdad.' },
    nota: 'Las líneas de las figuras son rectas por tramos para que la historia se lea fácil; las gráficas reales suelen tener curvas y datos que bailan.',
  };
})();
