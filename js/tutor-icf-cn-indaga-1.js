// Clase con tutor de icf-cn-indaga-1 (observar, preguntar y probar; variables, control, hipótesis, informe y diseño).
// Antes de cada explicación va una predicción de la vida diaria; los errores son ideas previas reales sobre experimentar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-1'] = {
    saludo: 'Hoy vas a aprender a hacerle preguntas a la naturaleza y a montar una prueba justa para que te responda. Yo pregunto primero y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Un balón blando casi no rebota y uno bien inflado sube mucho. ¿Qué es lo primero que haría alguien curioso con eso?', [
        no('Decir que todos los balones rebotan igual', 'Acabas de ver dos rebotes distintos. ¿Cuadra decir que son iguales?'),
        si('Preguntarse si el aire cambia cuánto rebota y probarlo'),
        no('Comprar el balón más caro', 'Eso resuelve el partido, no la duda. ¿Qué quieres averiguar sobre el rebote?'),
      ], 'Así nace un experimento. Mira.'),
      3: q('Quieres saber si el abono hace crecer más a una planta. ¿Qué responde mejor la duda?', [
        no('Preguntarle al vendedor del abono', 'El vendedor tiene una opinión, y además le conviene. ¿Quién no puede mentirte aquí?'),
        no('Abonar una planta y ver si te parece bonita', '«Bonita» cambia según quién mire. ¿Cómo comparas sin depender del gusto?'),
        si('Dos plantas, solo una con abono, y medir cuánto crece cada una'),
      ], 'La naturaleza responde con medidas. Mira.'),
      5: q('Tres plántulas miden 4, 5 y 9 cm. Si quieres un solo número que las resuma a todas, ¿cuál sería?', [
        no('9 cm, la más alta', 'La más alta es solo una de tres. ¿Qué pasa con las otras dos en ese resumen?'),
        no('18 cm, la suma', 'Ninguna plántula mide 18. La suma junta todo, pero falta repartirla. ¿Entre cuántas?'),
        si('6 cm'),
      ], 'Ese resumen se llama promedio. Mira cómo sale.'),
      6: { antes: [{ solo: 'cero', di: 'El promedio se arma en dos pasos: primero **sumas** todas las medidas y después **repartes** la suma entre cuántas son.' }] },
      7: q('Dos vasos con el mismo hielo. A uno le echas sal y además lo pones al sol. Se derrite más rápido. ¿Qué puedes concluir?', [
        no('Que la sal derrite el hielo', 'También estaba al sol. ¿Cómo sabes que no fue el sol el que hizo el trabajo?'),
        no('Que el sol derrite el hielo', 'También tenía sal. Mira cuántas cosas distintas tenía ese vaso.'),
        si('No se sabe cuál de las dos fue'),
      ], 'Por eso se cambia solo una cosa. Mira.'),
      9: q('Riegas plantas con distinta cantidad de agua y mides cuánto crecen. ¿Cuál es la variable que tú cambias a propósito?', [
        no('Lo que crecen', 'El crecimiento lo lees después con la regla. ¿Qué decidiste tú antes de empezar?'),
        si('El agua'),
        no('La tierra de la maceta', 'La tierra la dejas igual para no confundirte. ¿Qué fue distinto en cada matera?'),
      ], 'Hay tres papeles en todo experimento. Míralos.'),
      10: { pistas: ['Pregunta a cada cosa: ¿la escogí yo antes, la leo después o la dejé igual?', 'Lo que se lee con el reloj es lo que depende; lo que eliges entre tres opciones es lo que cambias.'] },
      11: {
        antes: [{ elige: 'Un carro baja por rampas de 10, 20 y 30 cm y se mide lo lejos que rueda. ¿Qué papel tiene la distancia que rueda?', opciones: [
          no('Es lo que se cambia a propósito', 'La distancia no la escoges tú: sale sola al soltar el carro. ¿Qué escogiste antes?'),
          si('Es lo que se mide'),
          no('Es lo que se deja igual', 'Si quedara igual, no habría nada que comparar. Lo que se deja igual es el carrito y el piso.'),
        ], bien: 'Míralo armado paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en cocinar arroz: tú escoges cuánta agua echas, después miras cómo quedó, y usas siempre la misma olla para no confundirte.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Truco para repartir los papeles: lo que **escoges antes** de lanzar se cambia; lo que **lees después** se mide; lo que no debe estorbar se deja igual.' }] },
      13: q('¿Cuál de estas frases es una hipótesis, algo que los datos podrían desmentir?', [
        no('«Las plantas de sombra son las más bonitas»', 'Eso es un gusto: ninguna regla mide lo bonito. ¿Cómo la tumbarías con datos?'),
        si('«Con más luz, la planta crecerá más»'),
        no('«¿La luz influye en las plantas?»', 'Esa todavía pregunta, no responde. Una hipótesis se arriesga a decir qué pasará.'),
      ], 'La buena se arriesga. Mira las tres.'),
      15: q('En un informe sobre clavos que se oxidan, «el clavo con sal tuvo óxido en 3 días» es…', [
        no('La hipótesis', 'La hipótesis se escribe antes de probar, en futuro. Esta frase ya trae lo que pasó.'),
        si('Un resultado'),
        no('La pregunta', 'Una pregunta todavía no afirma nada y lleva signos. Esta da una medida.'),
      ], 'Cada parte del informe tiene su momento. Míralas.'),
      16: { pistas: ['Busca primero los signos de pregunta y el verbo en futuro: esas dos salen rápido.', 'Entre las que quedan, la que trae un número es lo medido; la otra resume lo que se vio.'] },
      17: q('Un informe dice: «la cocina era la misma para todos los aguacates». Alguien afirma que estaban en cocinas distintas. ¿Qué haces?', [
        no('Le crees: puede que sí', 'Hay una oración escrita que habla justo de eso. ¿Qué dice?'),
        si('Lo desmientes con esa oración del informe'),
        no('Dices que no se puede saber', 'Sí se puede: el informe trata ese tema. Busca la palabra clave «cocina».'),
      ], 'Desmentir es señalar lo escrito. Mira cómo.'),
      19: {
        antes: [{ elige: 'Solo hay una planta con abono y creció 10 cm. ¿Ya sabes si el abono sirvió?', opciones: [
          no('Sí, 10 cm es mucho', '¿Mucho comparado con qué? Sin otra planta al lado, no sabes cuánto habría crecido igual.'),
          no('Sí, si el abono es bueno', 'Que la marca sea buena es una opinión. Los datos tienen que mostrarlo.'),
          si('No, falta una planta sin abono para comparar'),
        ], bien: 'Esa planta de comparación tiene nombre. Mira.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un estudiante mejoró con tutorías: necesitas ver a uno parecido que no las tomó. Si no, no sabes si habría mejorado igual.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'El control se parece en **todo** al grupo que recibe lo que se prueba. La única diferencia es que a él no se lo dan.' }] },
      21: q('Una tabla dice: rampa de 10, 20 y 30 cm, el carro rodó 40, 80 y 120 cm. ¿Se puede afirmar que un carro más pesado llega más lejos?', [
        no('Sí, se deduce de la tabla', 'Deducir es unir datos que están ahí. ¿En la tabla aparece el peso por algún lado?'),
        no('Sí, lo dice la tabla', 'Revisa las columnas: altura y distancia. Ninguna habla de peso.'),
        si('No, el peso nunca se cambió'),
      ], 'Hay tres escalones: lo dice, se deduce o no se sabe. Mira.'),
      22: { pistas: ['Para cada frase, pregunta: ¿está escrita tal cual, sale de comparar 5 con 1, o habla de algo que nadie probó?'] },
      23: q('Conclusión: «con más aire, el balón rebota más». Dato: el balón se compró un lunes. ¿Qué hace ese dato?', [
        no('La apoya', 'Imagina que es cierto: ¿te hace creer más que el aire cambia el rebote?'),
        no('La debilita', 'Imagina que es cierto: ¿te hace dudar del aire? El día de compra no toca ese tema.'),
        si('No pesa: no habla ni del aire ni del rebote'),
      ], 'Cada dato se pesa como en una balanza. Mira.'),
      24: { pistas: ['Supón que el dato es verdad. ¿Te hace creer más, menos o igual en la conclusión?'] },
      25: {
        antes: [{ elige: 'Pruebas si el piso cambia lo que rueda un carrito. Cada piso se prueba una vez. ¿Qué arriesgas?', opciones: [
          no('Nada: una prueba basta', 'Un empujón sin querer puede dañar esa única prueba. ¿Cómo lo notarías?'),
          si('Que una prueba rara te engañe sin que lo notes'),
          no('Que se gaste el carrito', 'El carrito aguanta. El problema es creerle a un solo resultado que pudo salir raro.'),
        ], bien: 'Por eso el plan incluye repetir. Mira.' }],
        despues: [{ vamos: 25, otra: 'Si tiras una moneda una vez y sale cara, no concluyes que siempre sale cara. Repetir es lo que separa la regla de la casualidad.' }],
      },
      26: { pistas: ['Lo que escoges distinto es el tamaño; ¿qué lees con el cronómetro?', 'Lo que no debe estorbar es desde dónde los sueltas.'] },
      27: q('Para probar la bolsa de papel en aguacates, metes los de bolsa en el horno apagado y los otros en la nevera. ¿Qué falla?', [
        no('Nada: uno tiene bolsa y otro no', 'Revisa también dónde quedó cada grupo. ¿Solo la bolsa es distinta?'),
        si('Cambian dos cosas: la bolsa y el lugar'),
        no('Que deberían ser todos con bolsa', 'Si todos tuvieran bolsa, no habría con qué comparar. Ese es otro error.'),
      ], 'Hay tres errores que dañan una prueba. Míralos.'),
      29: q('Pregunta: ¿la tapa evita que el agua se evapore? ¿Qué diseño la responde?', [
        no('Un vaso con tapa al sol y otro sin tapa a la sombra', 'Ahí cambian la tapa y el sol a la vez. ¿Cuál de las dos explicaría la diferencia?'),
        no('Un solo vaso con tapa', 'Sin un vaso sin tapa al lado, ¿cómo sabes cuánto se habría evaporado sin ella?'),
        si('Dos vasos iguales en el mismo sitio, uno con tapa y otro sin'),
      ], 'Así se descartan las trampas. Mira.'),
      30: { antes: [{ solo: 'cero', di: 'Para cada diseño, cuenta qué es distinto entre los grupos. Si hay más de una cosa, o no hay grupo para comparar, descártalo.' }] },
    },
    final: { elige: 'Para cerrar: quieres saber si la música hace que tu perro coma más. ¿Qué plan responde de verdad?', opciones: [
      no('Ponerle música un día y ver si comió mucho', 'Un solo día y sin comparar. ¿Mucho comparado con qué?'),
      si('Varios días con y sin música, misma comida y misma hora, y medir cuánto come'),
      no('Ponerle música y cambiarle la comida por una más rica', 'Si come más, ¿fue la música o la comida rica? Cambiaste dos cosas.'),
    ], bien: 'Una sola cosa cambia, hay con qué comparar, se repite y se mide. Eso es investigar.' },
    nota: 'Los experimentos de la lección son sencillos y caseros. En la ciencia real también se cuidan el tamaño de la muestra y el azar, que aquí solo se asoman con «repetir y promediar».',
  };
})();
