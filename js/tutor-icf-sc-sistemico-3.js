// Clase con tutor de icf-sc-sistemico-3 (intervenir, efectos no buscados, a quién le pesa, medir y corregir).
// Antes de cada explicación va una predicción con medidas cotidianas (ratas, citas médicas, multas, un jardín infantil).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-sistemico-3'] = {
    saludo: 'Hoy vas a pensar como quien diseña una medida: qué busca, cómo se acomodará la gente, a quién le pesa y cómo saber si sirvió. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Para bajar el trancón ponen pico y placa. ¿Qué crees que hace la gente?', [
        no('Obedece y ya: menos carros', 'La gente no se queda quieta ante una regla. ¿Qué harías tú si no pudieras sacar el carro ciertos días?'),
        si('Busca cómo acomodarse: otro horario, otro carro, otro camino'),
        no('Nada: las reglas no cambian lo que la gente hace', 'Si no cambiaran nada, nadie haría leyes. ¿Cambia algo en tu casa cuando hay pico y placa?'),
      ], 'Mira qué es intervenir.'),
      2: {
        antes: [{ elige: 'Una ciudad paga por cada rata muerta que le lleven. Al principio bajan las ratas. ¿Qué puede pasar después?', opciones: [
          no('Se acaban las ratas para siempre', 'Piensa en quien vive de cobrar ese pago. ¿Le conviene que se acaben?'),
          si('Alguien empieza a criarlas para cobrar'),
          no('Nadie vuelve a cazar ratas', 'Mientras paguen, hay quien quiere cobrar. ¿Cómo conseguiría más ratas?'),
        ], bien: 'Mira cómo se acomoda alguien.' }],
        despues: [{ vamos: 2, otra: 'Es como apretar una bomba de agua: lo que hundes por un lado se infla por otro. La gente se acomoda a la regla, y no siempre como esperabas.' }],
      },
      3: { antes: [{ solo: 'cero', di: 'El efecto no buscado es lo que nadie quería cuando se hizo la medida. Pregúntate: ¿para qué regalaron las bolsas?' }] },
      4: q('Una cita médica cuesta 50 mil pesos para todos. ¿La regla pesa igual para todos?', [
        no('Sí: el precio es el mismo', 'El número es el mismo. ¿Pero qué parte de su plata es para cada quien?'),
        si('No: a quien gana poco le cuesta mucho más'),
        no('Sí: en promedio todos pueden pagar', 'El promedio junta al que gana mucho con el que gana poco. ¿Qué esconde?'),
      ], 'Mira a Ana y a Luis.'),
      6: q('Meta: menos accidentes de tránsito. ¿Qué conviene medir?', [
        no('El número de multas', 'Más multas no quiere decir menos choques. ¿Qué mide de verdad la meta?'),
        si('Cuántos heridos hay cada mes'),
        no('Cuántos agentes salen a la calle', 'Eso mide lo que se hizo, no lo que se logró. ¿Qué se quería bajar?'),
      ], 'Y además hay que decidir cuándo corregir.'),
      8: {
        antes: [{ elige: 'Un jardín infantil empieza a multar a los padres que recogen tarde a los niños. ¿Qué crees que pasa?', opciones: [
          no('Todos llegan a tiempo', 'Piensa cómo cambia llegar tarde cuando se puede pagar por ello. ¿Sigue dando la misma pena?'),
          no('Nada cambia', 'La multa sí cambia algo en la cabeza de los padres. ¿Qué piensan ahora al llegar tarde?'),
          si('Llegan tarde más padres que antes'),
        ], bien: 'Mira por qué salió al revés.' }],
        despues: [{ vamos: 8, otra: 'Es como cobrar por pedir prestado un lápiz: antes daba pena pedirlo; ahora lo pagas y lo pides cada día. El cobro cambió el sentido de pedir.' }],
      },
      9: { pistas: ['Una de las opciones es justo lo que se buscaba: no es esa.', 'Piensa en alguien que antes entraba al parque y ahora no tiene con qué pagar.'] },
      10: q('Ponen un impuesto alto, solo a las gaseosas de botella grande, para que se tome menos. ¿Qué es lo más probable?', [
        no('Que nadie vuelva a tomar gaseosa', '«Nadie» casi nunca es verdad. ¿Qué otra gaseosa sigue barata?'),
        si('Que la gente se pase a la botella pequeña'),
        no('Que desaparezcan las botellas grandes', 'Un impuesto encarece, pero no borra un producto. ¿Por dónde se escapa la gente?'),
      ], 'Mira por qué caen las demás.'),
    },
    final: { elige: 'Para cerrar: para que los estudiantes lean más, un colegio da un punto por cada libro reportado como leído. ¿Qué es lo más probable?', opciones: [
      no('Que todos lean mucho más y mejor', 'Piensa en cómo se acomoda alguien que quiere el punto sin leer. ¿Quién revisa?'),
      si('Que algunos reporten libros que no leyeron'),
      no('Que nadie reporte ningún libro', 'Hay un premio de por medio. ¿Por qué nadie lo querría?'),
    ], bien: 'Meta, acomodo, a quién le pesa y cómo medir: así se piensa una medida.' },
    nota: 'El caso del jardín infantil se parece a un experimento real que se ha estudiado; los demás son inventados.',
  };
})();
