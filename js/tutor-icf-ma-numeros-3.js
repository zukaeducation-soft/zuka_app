// Clase con tutor de icf-ma-numeros-3 (sucesiones aritméticas y geométricas, término frente a suma, y límite).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-3'] = {
    saludo: 'Hoy vas a leer listas que siguen una regla: unas suman lo mismo, otras multiplican, y algunas se acercan a un número sin pasarlo. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Con palillos, un cuadrado usa 4. Pegas otro al lado y usas 7. ¿Por qué no 8?', [
        no('Porque el segundo cuadrado es más pequeño', 'Los dos cuadrados son iguales. Mira dónde se tocan.'),
        si('Porque el lado del medio se comparte'),
        no('Porque se cayó un palillo', 'No falta nada: los dos cuadrados están completos. ¿Qué palillo sirve a los dos a la vez?'),
      ], 'Mira cómo sigue la lista.'),
      1: { pistas: ['Reemplaza en 1 + 3n: ¿qué n hace que dé 31?', 'Quítale 1 a 31 y parte entre 3.'] },
      2: {
        antes: [{ elige: 'Una lista empieza en 4 y suma 6 cada vez. ¿Cuántos saltos hay del primer término al décimo?', opciones: [
          no('10 saltos', 'Del primero al segundo hay un salto, no dos. ¿Cuántos hay del primero al tercero?'),
          si('9 saltos'),
          no('6 saltos', 'El 6 es lo que se suma en cada salto, no cuántos saltos hay.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 2, otra: 'Es como los postes de una cerca: con diez postes hay solo nueve tramos entre ellos.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'Del escalón 1 al escalón 6 hay **cinco** saltos. Lo que sube la escalera en total se reparte entre esos saltos.' }],
        pistas: ['De 9 a 29 la escalera sube 20.', 'Reparte esa subida entre los saltos que hay del 1 al 6.'] },
      4: q('En la lista 3, 6, 12, 24…, ¿qué se hace para pasar de un término al siguiente?', [
        no('Sumar 3', 'De 3 a 6 sí se suman 3, pero de 6 a 12 se suman 6. ¿Siempre se suma lo mismo?'),
        si('Multiplicar por 2'),
        no('Sumar 6', 'Revisa el primer paso: de 3 a 6 no se suman 6.'),
      ], 'Mira cómo se reconoce.'),
      5: { pistas: ['De la ronda 1 a la 4 hay tres multiplicaciones.', 'Prueba un multiplicador: 5 por él tres veces, ¿llega a 40?'] },
      6: {
        antes: [{ elige: 'Caminas hacia una puerta a 1 m: cada paso recorres la mitad de lo que falta. ¿Llegas a la puerta?', opciones: [
          no('Sí, en dos pasos', 'El primer paso te deja a mitad de camino. El segundo recorre la mitad de lo que falta, no todo.'),
          si('Te acercas cada vez más, pero nunca la tocas'),
          no('No: te alejas', 'Cada paso avanza algo hacia la puerta. ¿Puedes alejarte si siempre caminas hacia ella?'),
        ], bien: 'Mira cómo se acerca.' }],
        despues: [{ vamos: 6, otra: 'Piensa en compartir una torta: cada día te comes la mitad de lo que queda. Siempre sobra un pedacito, cada vez más pequeño.' }],
      },
      7: { pistas: ['Con n muy grande, 1/n se vuelve diminuto.', 'Si a 7 le quitas casi nada, ¿qué queda?'] },
      8: q('En 3, 5, 7…, ¿qué es más grande: el término 10 o la suma de los diez primeros?', [
        no('El término 10', 'La suma junta el término 10 y todos los anteriores. ¿Puede ser menor que una sola de sus partes?'),
        si('La suma de los diez primeros'),
        no('Son lo mismo', 'El término es un solo lugar de la lista; la suma junta muchos.'),
      ], 'Mira cómo se calculan.'),
      9: { antes: [{ solo: 'cero', di: 'Para sumar varios términos, empareja el primero con el último: todas las parejas suman lo mismo.' }],
        pistas: ['Suma término por término: 2, 8, 18… hasta llegar a 72.', 'Cuenta cuántos términos sumaste para llegar justo a 72.'] },
      10: q('Una tira de 2 m se dobla por la mitad una y otra vez. ¿Cuánto mide tras el primer doblez?', [
        no('0.5 m', 'Eso sería después de dos dobleces. Un doblez parte el largo a la mitad una sola vez.'),
        si('1 m'),
        no('0 m', 'Doblar no la desaparece. ¿Cuánto es la mitad de 2?'),
      ], 'Ahora mira las opciones.'),
      11: { pistas: ['Escribe 80, 40, 20, 10… y mira qué hace la lista.', 'La mitad de algo nunca es cero.'] },
      12: { pistas: ['Suma 20 + 10 + 5 + … y mira hacia dónde va.', 'Cada día falta justo lo último que se tomó para llegar al doble de la primera dosis.'] },
      13: q('Si dibujas los escalones de una sucesión aritmética y unes sus puntas, ¿qué forma sale?', [
        no('Una curva que sube cada vez más rápido', 'Eso pasa cuando se multiplica. Aquí cada escalón sube lo mismo.'),
        si('Una línea recta'),
        no('Una forma en zigzag', 'El zigzag sube y baja. Esta lista solo sube, y siempre igual.'),
      ], 'Mira cómo se conecta con la pendiente.'),
    },
    final: { elige: 'Para cerrar: ahorras 10 000 pesos la primera semana y cada semana 2 000 pesos más que la anterior. ¿Qué es lo que ahorras en la semana 5?', opciones: [
      no('20 000 pesos', 'Del lugar 1 al lugar 5 no hay cinco saltos. Cuenta los saltos con cuidado.'),
      si('18 000 pesos'),
      no('70 000 pesos', 'Eso es lo que juntas en las cinco semanas. Te piden solo lo de la semana 5.'),
    ], bien: 'Saltos uno menos que el lugar, término no es suma y algunas listas se acercan sin llegar: ya lees sucesiones.' },
  };
})();
