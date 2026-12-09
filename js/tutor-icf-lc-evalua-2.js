// Clase con tutor de icf-lc-evalua-2 (validez de un enunciado: respaldo que alcanza, trampas con nombre, quién habla y
// muestras que no representan). Antes de cada explicación, una predicción sobre si el respaldo alcanza.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-2'] = {
    saludo: 'Hoy vas a medir si lo que sostiene una frase alcanza para lo que afirma. Yo pregunto primero y tú lo pruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Alguien afirma: «Esta panadería hace el mejor pan del barrio». ¿Qué respaldo alcanza mejor para decir eso?', [
        no('«Me gusta»', 'Es un gusto válido, pero «el mejor del barrio» compara con otras. ¿Con «me gusta» se comparó con alguna?'),
        si('Vecinos que probaron el pan de todas las panaderías del barrio'),
        no('«Siempre está llena»', 'Puede estar llena por estar cerca o ser barata. ¿Eso compara el sabor?'),
      ], 'Mira cuál se acerca de verdad.'),
      2: {
        antes: [{ elige: '12 personas tomaron té y 9 durmieron mejor. ¿Qué se puede decir con eso?', opciones: [
          no('El té hace dormir a todo el mundo', 'Fueron doce personas. ¿Alcanzan doce para hablar de todo el mundo?'),
          si('En ese grupo, la mayoría durmió mejor'),
          no('Nada: el experimento no sirve', 'Algo sí se vio. La pregunta es cuánto se puede decir, no si se puede decir algo.'),
        ], bien: 'Mira qué más le falta a ese dato.' }],
        despues: [{ vamos: 2, otra: 'Probar una cucharada de sopa te dice cómo está esa olla. No te dice cómo cocinan en todos los restaurantes de la ciudad.' }],
      },
      3: { pistas: ['Fíjate en cuántas son y quiénes son las que probaron el champú.', 'Busca la frase que habla solo de esas ocho, sin agrandar.'] },
      4: q('«Siempre se ha hecho así, entonces está bien». ¿Por qué esa razón es una trampa?', [
        no('Porque ataca a una persona', 'Aquí nadie habla de una persona. Mira a qué tiempo apunta la frase.'),
        si('Porque la costumbre no prueba que algo sea bueno'),
        no('Porque solo deja dos opciones', 'La frase no ofrece opciones. Fíjate en la palabra «siempre».'),
      ], 'Hay varias trampas así. Mira sus nombres.'),
      5: { antes: [{ solo: 'cero', di: 'Tres preguntas para cada frase: ¿mira al pasado?, ¿deja solo dos salidas?, ¿habla de la persona y no de la idea?' }] },
      6: q('Un vendedor dice: «Nuestro colchón cura la espalda». ¿Por qué conviene revisarlo con más cuidado?', [
        no('Porque los vendedores siempre mienten', 'Tener interés no es lo mismo que mentir. ¿Qué gana él si le crees?'),
        si('Porque gana si le crees'),
        no('Porque los colchones no importan', 'El colchón sí puede importar. La duda está en quién lo dice.'),
      ], 'Mira qué confiesa la letra gris.'),
      8: {
        antes: [{ elige: 'Preguntaron a 200 personas a la salida de un gimnasio y el 90 % dijo hacer ejercicio. Titular: «Casi todo el país hace ejercicio». ¿Qué falla?', opciones: [
          no('Que 200 personas son muy pocas', 'El tamaño importa, pero aunque fueran 2 000 en el mismo sitio el problema seguiría. ¿Dónde preguntaron?'),
          si('Que a la salida de un gimnasio casi todos hacen ejercicio'),
          no('Que la gente mintió', 'Nada dice que mintieran. Piensa en quiénes salen de un gimnasio.'),
        ], bien: 'Mira por qué esa muestra no representa.' }],
        despues: [{ vamos: 8, otra: 'Es como preguntar en una heladería si a la gente le gusta el helado: claro que sí. No es mentira, es que ahí solo hay amantes del helado.' }],
      },
      9: { pistas: ['¿Quién va a un concierto de rock?', 'Compara a ese público con toda la ciudad: ¿se parecen?'] },
      10: q('Un estudiante usó una aplicación de inglés un mes y subió su nota. Concluye que mejora el inglés de cualquiera. ¿Por qué no es válido?', [
        no('Porque las aplicaciones son caras', 'El precio no toca el respaldo. ¿Cuántos casos sostienen la conclusión?'),
        no('Porque el estudiante mintió', 'Nada en el texto dice que mintiera. Mira el tamaño de la prueba.'),
        si('Porque un solo caso no alcanza para hablar de cualquiera'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Cuenta los casos y mira de dónde son.', 'Compara a quiénes se observó con a quiénes se aplica «toda familia».'] },
    },
    final: { elige: 'Para cerrar: una marca de cereal dice: «Probamos con 15 empleados y todos sacaron mejores notas. El cereal hace inteligente a cualquiera». ¿Qué falla?', opciones: [
      no('Que el cereal tiene azúcar', 'Puede ser cierto, pero no toca el respaldo. Mira cuántos, quiénes y con qué se comparó.'),
      si('Pocos casos, elegidos por quien vende y sin comparar con nadie'),
      no('Nada: si todos mejoraron, funciona', 'Pregunta: ¿qué pasó con quienes no comieron cereal? ¿Y a quién le conviene el resultado?'),
    ], bien: 'Cuántos, quiénes, con qué se comparó y quién habla: ya mides el respaldo.' },
    nota: 'Las trampas de razonamiento tienen nombres técnicos (falacias) que aquí se cambiaron por palabras sencillas.',
  };
})();
