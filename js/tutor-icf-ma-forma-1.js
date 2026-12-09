// Clase con tutor de icf-ma-forma-1 (ángulos: vecinos sobre una recta, suma en el triángulo, desigualdad triangular y
// paralelas). Antes de cada explicación va una predicción en el taller de Iván; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-1'] = {
    saludo: 'Hoy entras al taller de Iván: tablas que giran, triángulos que cierran y otros que no. Yo pregunto antes de cada idea y tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('¿Cuántos grados mide la esquina de un cuaderno?', [
        no('180°', 'Con 180° los dos bordes quedarían en línea recta, como media vuelta. La esquina dobla.'),
        si('90°'),
        no('45°', 'Ese ángulo partiría la esquina por la mitad, como una diagonal. Mira la esquina completa.'),
      ], 'Mira cómo se miden las aberturas.'),
      2: { antes: [{ solo: 'cero', di: 'Abre primero un ángulo recto, 90°, y luego sigue abriendo la mitad de otro recto.' }] },
      3: {
        antes: [{ elige: 'Un rayo sale de una recta y abre 60° de un lado. ¿Cuánto mide el ángulo del otro lado?', opciones: [
          no('60°, lo mismo', 'Eso pasaría solo si el rayo estuviera en la mitad. ¿Está derecho hacia arriba?'),
          si('120°'),
          no('300°', 'Eso sería restar de la vuelta completa. Aquí solo hay media vuelta: la recta.'),
        ], bien: 'Mira cómo se mueven juntos.' }],
        despues: [{ vamos: 3, otra: 'Piensa en abrir una puerta pegada a la pared: lo que se abre de un lado es justo lo que se cierra del otro, y entre los dos siempre forman la pared recta.' }],
      },
      4: { pistas: ['Los dos vecinos completan la media vuelta, 180°.'] },
      5: q('Un triángulo tiene ángulos de 60° y 50°. ¿Cuánto mide el tercero?', [
        no('110°', 'Esa es la suma de los dos que conoces. El tercero es lo que falta para completar.'),
        si('70°'),
        no('250°', 'Restaste de la vuelta entera. Los tres ángulos de un triángulo juntos forman solo media vuelta.'),
      ], 'Mira cómo se acomodan.'),
      6: { pistas: ['Resta los dos ángulos conocidos de 180°.', 'El exterior de la punta es lo que le falta a ella para 180°.'] },
      7: {
        antes: [{ elige: 'Iván tiene varillas de 5 y 4. ¿Cierra un triángulo si la tercera mide 10?', opciones: [
          no('Sí, cualquier tercera sirve', 'Imagina las dos cortas pegadas en cada punta de la larga: ¿alcanzan a tocarse arriba?'),
          si('No, las otras dos no alcanzan'),
          no('Sí, si se inclinan bastante', 'Inclinarlas las aleja todavía más. Aunque las estires en línea recta, ¿llegan a 10?'),
        ], bien: 'Mira con varias medidas.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos personas que quieren darse la mano a través de un río: si sus brazos juntos no cubren el ancho, no se alcanzan.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Suma las dos varillas que ya tiene: la tercera debe ser menor que esa suma. Busca el entero más grande que cumpla.' }] },
      9: q('Una recta corta dos paralelas y forma ocho ángulos. Uno mide 65°. ¿Cuántas medidas distintas hay entre los ocho?', [
        no('Ocho, una por ángulo', 'Los dos cruces son copias, y en cada cruce los de enfrente son iguales. Se repiten mucho.'),
        no('Una sola: todos miden 65°', 'Los vecinos sobre la misma recta deben sumar 180°. ¿Pueden medir los dos 65°?'),
        si('Solo dos'),
      ], 'Mira cómo se copian.'),
      10: { pistas: ['Si uno mide 70°, su vecino sobre la recta completa 180°.'] },
      11: q('Pablo tiene palitos de 4, 6 y 11 cm. ¿Arma un triángulo?', [
        no('Sí: tiene tres palitos', 'Tres palitos no bastan: deben poder cerrar. Junta los dos cortos y compáralos con el largo.'),
        si('No'),
        no('Sí, porque 11 − 6 = 5', 'Esa resta da 5, y el palito corto mide 4: queda por debajo. ¿Eso ayuda o estorba?'),
      ], 'Mira cómo se descartan los porqués.'),
      12: { pistas: ['Halla el tercer ángulo antes de decidir si es obtuso.'] },
      13: { antes: [{ solo: 'cero', di: 'Isósceles quiere decir dos lados iguales. Prueba las dos opciones: que se repita el 4 o que se repita el 9, y mira cuál cierra.' }] },
    },
    final: { elige: 'Para cerrar: en un triángulo, un ángulo mide 100°. ¿Puede otro de sus ángulos medir también 100°?', opciones: [
      no('Sí, si el triángulo es isósceles', 'Isósceles permite dos ángulos iguales, pero los tres siempre suman lo mismo. ¿Cabe un tercero?'),
      si('No: ya sumarían 200°'),
      no('Sí, si los lados son muy largos', 'El tamaño de los lados no cambia la suma de los ángulos. Revisa cuánto suman siempre.'),
    ], bien: 'Media vuelta, los tres que suman 180° y los lados que deben alcanzarse: ya mandas en el taller.' },
    nota: 'Los dibujos son de una geometría plana ideal: rectas perfectas y varillas sin grosor.',
  };
})();
