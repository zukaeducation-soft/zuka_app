// Clase con tutor de icf-cn-cts-3 (evidencia, placebo y grupo control, buen experimento, muestras, correlación y causa, azar y
// conflicto de interés). Las predicciones salen de anuncios, cadenas de WhatsApp y la playa; los errores son las ideas previas
// típicas: «a mí me sirvió, luego sirve», «si van juntos, uno causa al otro» y «9 de cada 10 es prueba suficiente».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-3'] = {
    saludo: 'Hoy vas a aprender a no tragarte cualquier dato: qué es una prueba de verdad, para qué sirve un placebo y por qué ir juntos no es lo mismo que causar.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tu vecina dice: «ese jarabe a mí me curó la tos». ¿Eso prueba que el jarabe sirve?', [
        no('Sí: ella lo vivió', 'Ella puede decir la verdad, pero la tos también se quita sola. ¿Cómo sabrías qué la curó?'),
        si('No: es un caso suelto, sin comparar'),
        no('Sí, si lo dicen muchas personas', 'Mil casos sin compararse con nadie siguen sin decir qué habría pasado sin el jarabe.'),
      ], 'Una evidencia es otra cosa. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Saca el riesgo de A por cada cien; la mitad de eso es el de B. Luego busca cuántos casos dan ese riesgo en 200 personas.' }] },
      3: q('¿Cuál de estas frases se puede poner a prueba midiendo?', [
        no('«El reguetón es la mejor música»', 'Eso es un gusto: no hay aparato que mida «lo mejor». Busca una que se pueda contar.'),
        si('«Dormir poco baja las notas»'),
        no('«Es injusto cobrar por el agua»', 'Eso es un juicio de valor. Se puede discutir, pero no se mide con una regla.'),
      ], 'Y no toda prueba pesa igual.'),
      4: { pistas: ['¿Hay números que alguien midió y comparó?'] },
      5: q('Un anuncio muestra a cinco personas felices que bajaron de peso con un té. ¿Qué falla?', [
        no('Nada: se ven los resultados', 'Solo se muestran los casos que salieron bien. ¿Y los que no bajaron?'),
        si('Se escogieron solo los casos buenos y no se comparó'),
        no('Que son pocas personas, nada más', 'Aun con cincuenta, si nadie las compara con quien no tomó el té, faltaría algo.'),
      ]),
      6: { pistas: ['La más sólida compara dos grupos.'] },
      7: {
        antes: [{ elige: 'Con un remedio mejoran 70 de 100; con placebo, 45 de 100. ¿Cuánto aporta de verdad el remedio?', opciones: [
          no('70 puntos', 'Muchos de esos 70 habrían mejorado igual. ¿Cuántos mejoraron sin medicina?'),
          si('25 puntos'),
          no('115 puntos', 'Sumar los dos grupos no tiene sentido: son personas distintas comparadas.'),
        ], bien: 'Mira qué muestra el grupo control.' }],
        despues: [{ vamos: 7, otra: 'Es como pesar una fruta en una canasta: primero pesas la canasta vacía y la restas. El placebo es la canasta.' }],
      },
      8: { pistas: ['¿Qué número, restado de 64, deja 12?'] },
      9: q('En un experimento, ¿por qué se reparten las personas al azar?', [
        no('Para que sea más rápido', 'Repartir al azar no ahorra tiempo. Piensa en qué pasaría si escogieras tú a quién le das el remedio.'),
        si('Para que los grupos queden parecidos'),
        no('Para que nadie sepa nada', 'Que nadie sepa es otra regla, el doble ciego. El azar resuelve otro problema.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Tres reglas: repartir al azar, comparar con un control y que ni el paciente ni quien mide sepa quién recibió qué.' }] },
      11: {
        antes: [{ elige: 'Quieres saber cuánta gente del pueblo hace ejercicio. Preguntas a la salida del gimnasio. ¿Qué pasa?', opciones: [
          no('Sale bien: es gente del pueblo', 'Son del pueblo, sí, pero solo un tipo de gente. ¿A quién dejaste por fuera?'),
          si('Sale mucho más alto de lo real'),
          no('Sale más bajo de lo real', 'A la salida del gimnasio, ¿qué tipo de persona te encuentras casi siempre?'),
        ], bien: 'Eso se llama muestra sesgada.' }],
        despues: [{ vamos: 11, otra: 'Es como probar si la sopa quedó salada: revuelves y pruebas una cucharada. Si solo pruebas de arriba, donde cayó la sal, te engañas.' }],
      },
      12: { pistas: ['Primero arregla cómo se escogen: al azar.', 'Con pocas personas manda la suerte: sube cuántos.'] },
      13: q('¿Cuál pregunta puede responder la ciencia sola, midiendo?', [
        no('¿Vale la pena gastar en una vacuna?', 'Medir dice cuánto sirve, pero «vale la pena» también pesa lo que la gente valora.'),
        si('¿Cuántos se enferman con y sin vacuna?'),
        no('¿Es justo obligar a vacunarse?', 'Eso mezcla datos con valores: la sociedad decide, con los datos en la mano.'),
      ]),
      15: q('En una playa, los días que se venden más helados hay más quemaduras de sol. ¿Qué concluyes?', [
        no('Los helados causan quemaduras', 'Un helado no le hace nada a la piel. ¿Qué podría traer las dos cosas a la vez?'),
        si('Hay algo detrás de las dos: el sol'),
        no('Las quemaduras hacen que la gente compre helados', 'La flecha al revés tampoco está probada. Busca una tercera cosa.'),
      ]),
      16: { pistas: ['Puede haber algo detrás de los libros y de las notas, como el estudio de los papás.'] },
      17: q('Entre niños de primaria, los de pie más grande leen mejor. ¿Por qué?', [
        no('El pie grande ayuda a leer', 'Pensemos en un niño de 6 años y otro de 10. ¿En qué más se diferencian?'),
        si('Los mayores tienen pie más grande y más práctica'),
        no('Es un error de medición', 'El dato es real. Lo que falla es la conclusión, no la medida.'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Prohibir los helados no cambia el sol. Busca en los mandos lo que de verdad causa las quemaduras.' }] },
      19: {
        antes: [{ elige: 'Con un remedio mejoran 11 de 20; con placebo, 10 de 20. ¿El remedio sirve?', opciones: [
          no('Sí: 5 puntos más', 'Esos 5 puntos son una sola persona. ¿Eso no puede pasar por pura suerte?'),
          si('No se sabe: puede ser azar'),
          no('No: el placebo es igual de bueno', 'Tampoco se puede decir eso con tan pocos. Falta un dato.'),
        ], bien: 'El tamaño del grupo ayuda a decidir.' }],
        despues: [{ vamos: 19, otra: 'Lanza 10 monedas y puede salir 6 caras sin trampa. Lanza 2 000 y que salgan 1 100 caras ya huele a moneda cargada.' }],
      },
      20: { pistas: ['Saca el riesgo de A por cada cien.', 'Ese mismo riesgo, en 200 personas, ¿cuántos casos da?'] },
      21: q('Un estudio dice que una bebida mejora la memoria, y lo pagó la marca. ¿Qué haces?', [
        no('Descartarlo: seguro es falso', 'Que lo pagara la marca no lo vuelve falso. Obliga a mirarlo con más cuidado.'),
        no('Creerlo: es un estudio', 'Un estudio solo, pagado por quien gana, no cierra el tema. ¿Qué más pedirías?'),
        si('Mirarlo con cuidado y buscar si otros lo repitieron'),
      ]),
      22: { pistas: ['¿Quién mide gana algo si sale de cierta manera?'] },
      23: q('Una cadena dice: «a mi tío le funcionó, así que funciona». ¿Cuál es la trampa?', [
        no('Que el tío miente', 'Puede decir la verdad. El problema está en sacar una regla de un solo caso.'),
        si('Tomar un caso suelto como prueba'),
        no('Ninguna: un caso real es prueba', 'Un caso no dice qué les pasó a los demás ni qué habría pasado sin eso.'),
      ], 'Esa y otras dos trampas.'),
      25: q('«9 de cada 10 dentistas recomiendan la crema X». ¿Qué haría falta para confiar?', [
        no('Nada: los dentistas saben', 'Que sean expertos no dice cuántos eran ni cómo se escogieron. ¿Fueron 10 en total?'),
        si('Saber cuántos se encuestaron y quién pagó'),
        no('Saber si la crema es la más cara', 'El precio no dice si funciona ni si la encuesta fue limpia.'),
      ]),
      26: { pistas: ['Busca la que se responde con un conteo y una comparación.'] },
    },
    final: { elige: 'Para cerrar: un video dice que un batido «quema grasa» y muestra a 3 personas que bajaron de peso. ¿Qué pides antes de creer?', opciones: [
      no('Más videos de gente feliz', 'Más testimonios sin comparar siguen subiendo poco en la escalera. ¿Contra quién se comparan?'),
      si('Un experimento con grupo control, al azar y con muchos casos'),
      no('Que lo recomiende alguien famoso', 'La fama no es evidencia. Lo que pesa es una comparación bien hecha.'),
    ], bien: 'Comparar, escoger al azar, contar suficientes y preguntar quién paga: así se lee la evidencia.' },
    nota: 'El ejemplo del pie y la lectura es un caso clásico de causa común. En estudios reales, para decidir si algo es azar se usan pruebas estadísticas que aquí no se calculan.',
  };
})();
