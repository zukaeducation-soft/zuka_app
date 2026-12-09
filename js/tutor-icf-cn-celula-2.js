// Clase con tutor de icf-cn-celula-2 (niveles de organización, sistemas, homeostasis, insulina, CO₂ y riñón). Las preguntas
// parten de ideas previas reales: «homeostasis es que nada cambie», «la insulina sube el azúcar», «el CO₂ es aire que sobró».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-2'] = {
    saludo: 'Hoy vas a entender cómo tu cuerpo se mantiene a 37 grados aunque afuera haga frío o calor, y cómo baja el azúcar después del almuerzo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Muchas células de músculo juntas, todas parecidas. ¿Qué crees que forman?', [
        no('Un órgano', 'Un órgano junta varias clases de tejido, como el corazón. ¿Aquí hay varias clases o una sola?'),
        si('Un tejido'),
        no('Un sistema', 'Un sistema es un equipo de órganos. Estamos todavía en un nivel más pequeño.'),
      ], 'Mira cómo se arman los niveles.'),
      2: { pistas: ['Pregunta de cada cosa: ¿es una capa de células, una pieza o un equipo de piezas?'] },
      3: q('¿A qué sistema crees que pertenecen los riñones?', [
        no('Al digestivo, porque tienen que ver con la orina', 'El digestivo rompe la comida. Los riñones trabajan con la sangre. ¿Qué le hacen?'),
        si('Al excretor: filtran la sangre'),
        no('Al circulatorio, porque reciben sangre', 'Casi todo órgano recibe sangre. Piensa en su tarea propia.'),
      ]),
      4: { pistas: ['Piensa qué hace cada órgano: romper comida, filtrar sangre o tomar aire.'] },
      5: q('Comes una arepa. ¿Cómo crees que llega a tus células el azúcar que trae?', [
        no('La arepa entera pasa a la sangre', 'Una arepa no cabe por un vaso sanguíneo. ¿Qué tiene que pasarle antes?'),
        si('Se corta en glucosas que la sangre reparte'),
        no('Se queda en el estómago y desde ahí da energía', 'El estómago no alimenta directamente a tus pies. ¿Quién lleva las cosas a todo el cuerpo?'),
      ]),
      6: { pistas: ['Recuerda de dónde viene la glucosa y quién la lleva por el cuerpo.'] },
      7: q('Después de almorzar, tu azúcar en la sangre sube. ¿Crees que eso es un problema?', [
        no('Sí: el cuerpo debe mantenerlo siempre igual', 'Ni respirando lo mantienes todo quieto. ¿Qué importa más: que no suba o que vuelva?'),
        si('No, si después vuelve a su valor'),
        no('No: el azúcar puede quedarse alto sin pasar nada', 'Demasiada glucosa por mucho tiempo daña vasos y nervios. Algo tiene que regresarla.'),
      ], 'Esa es la clave de esta lección.'),
      8: { pistas: ['Busca la persona cuya temperatura de una hora después no es la del comienzo.'] },
      9: {
        antes: [{ elige: 'Abres la nevera y entra calor. ¿Qué crees que hace el termostato?', opciones: [
          no('Calienta más, para seguir el cambio', 'Si siguiera el cambio, la nevera se calentaría sin parar. ¿Para qué tendría motor?'),
          si('Enciende el motor hasta volver a la meta'),
          no('Nada, espera a que se enfríe sola', 'Con la puerta abierta muchas veces, ¿se enfriaría sola? Algo tiene que responder.'),
        ], bien: 'Tu cuerpo funciona igual.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un conductor en una carretera: si el carro se va a la derecha, gira a la izquierda; cuando vuelve al centro, deja el timón quieto.' }],
      },
      10: { pistas: ['La respuesta que corrige va en contra del cambio. Subió: ¿qué lo baja?'] },
      11: q('Hace frío y empiezas a tiritar. ¿Qué crees que es el tiritar?', [
        no('El cambio que causa el frío', 'El cambio fue la temperatura que bajó. Tiritar vino después. ¿Qué papel cumple?'),
        si('La respuesta del cuerpo'),
        no('La señal de que algo está dañado', 'Tiritar es útil: los músculos que tiemblan producen calor. ¿Para qué lo haría?'),
      ]),
      12: { pistas: ['Ordénalo: algo detecta, algo actúa y algo corrige.'] },
      13: {
        antes: [{ elige: 'Una hormona viaja por la sangre a todo el cuerpo. ¿Qué células crees que le responden?', opciones: [
          no('Todas, porque les llega a todas', 'Una carta pasa por todo el barrio, pero ¿quién la abre?'),
          si('Solo las que tienen su receptor'),
          no('Solo las de la glándula que la hizo', 'La glándula la suelta para que viaje lejos. ¿Para qué la mandaría por la sangre?'),
        ], bien: 'Mira el recorrido.' }],
        despues: [{ vamos: 13, otra: 'Es como una emisora de radio: todos los hogares reciben la señal, pero solo la escucha quien tiene el radio encendido en esa estación.' }],
      },
      14: { pistas: ['Empieza en el órgano que la suelta y termina en la cerradura de la célula.'] },
      15: {
        antes: [{ elige: 'Comes y la glucosa sube. El páncreas suelta insulina. ¿Qué crees que hace la insulina?', opciones: [
          no('Sube todavía más la glucosa', 'Se oye junto a la diabetes, pero piensa en el termostato: ¿la respuesta sigue el cambio o va en contra?'),
          si('Hace que las células tomen la glucosa'),
          no('Destruye la glucosa en la sangre', 'La glucosa es combustible: botarla sería un desperdicio. ¿A dónde le conviene llevarla?'),
        ], bien: 'Mira el ciclo completo.' }],
        despues: [{ vamos: 15, otra: 'Piensa en un portero: cuando llega mucha gente a la calle, abre las puertas del edificio. Cuando la calle se vacía, las cierra.' }],
      },
      16: { pistas: ['Avanza con calma: mira cuándo la curva vuelve cerca de su valor de ayunas.'] },
      17: { antes: [{ solo: 'cero', di: 'Antes de mover: si la llave que abre las células no está, ¿qué le pasa a la glucosa que queda en la sangre?' }] },
      18: q('Los pulmones toman oxígeno del aire. ¿Cómo crees que llega a un músculo de tu pierna?', [
        no('Baja solo por dentro del cuerpo', 'El aire no se cuela entre los músculos. ¿Qué viaja por todo el cuerpo?'),
        si('Lo lleva la sangre'),
        no('Por el sistema digestivo', 'El digestivo maneja comida, no aire. ¿Qué sistema reparte?'),
      ]),
      19: { pistas: ['Uno toma el oxígeno del aire; ¿quién lo lleva al resto?'] },
      20: {
        antes: [{ elige: 'Empiezas a trotar y respiras más rápido. ¿Por qué crees que pasa?', opciones: [
          no('Porque el CO₂ es aire que no alcanzaste a usar', 'El CO₂ no es aire sobrante: lo fabrican tus células. ¿Qué hacen más cuando corres?'),
          si('Porque tus células producen más CO₂ y hay que sacarlo'),
          no('Porque los pulmones se cansan', 'Un pulmón cansado respiraría más lento, no más rápido. Busca qué cambió en las células.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 20, otra: 'Es como una cocina: entre más ollas se prenden, más humo sale y más rápido hay que encender el extractor.' }],
      },
      21: { pistas: ['Cada respiración saca una cantidad fija. ¿Cuántas hacen falta para sacar 4 porciones?'] },
      22: q('Pasas un día de calor sin beber. ¿Cómo crees que sale tu orina?', [
        no('Abundante, para limpiar más', 'Si tu sangre perdió agua, ¿conviene botar mucha más?'),
        si('Poca y oscura'),
        no('Igual que siempre', 'El riñón no es un tubo fijo: responde. Recuerda el termostato.'),
      ]),
      23: { pistas: ['Al sudar, la sangre perdió agua. ¿Conviene soltar más o guardar?'] },
      24: q('El corazón pasa de 80 a 100 latidos por minuto. ¿En qué porcentaje crees que subió?', [
        no('20 %', 'Subió 20, pero ¿20 de cuántos? El porcentaje compara con el valor de antes.'),
        si('25 %'),
        no('80 %', 'Eso era el valor de antes, no lo que cambió. Primero resta.'),
      ]),
      25: {
        antes: [{ solo: 'cero', di: 'Resta para saber cuánto subió y divide entre el valor de antes, 80, no entre el de después.' }],
        pistas: ['Subió 104 − 80.', 'Ahora divide eso entre 80 y pásalo a porcentaje.'],
      },
      26: q('Una amiga dice: «homeostasis es que nada cambie dentro del cuerpo». ¿Qué le responderías?', [
        no('Tiene razón: todo se mantiene fijo', 'Recuerda la glucosa después del almuerzo: subió. ¿Eso rompió la homeostasis?'),
        si('Los valores cambian, pero el cuerpo los devuelve'),
        no('Tiene razón, salvo cuando hay fiebre', 'No es solo la fiebre: cada comida y cada carrera mueven algo. Piensa en lo que importa.'),
      ], 'Es la primera confusión. Mira las otras dos.'),
      27: { pistas: ['Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.'] },
      28: q('Una persona pasa de un cuarto frío a uno caliente. ¿Cómo crees que se ve en su temperatura que mantiene el equilibrio?', [
        no('Sube y baja igual que la del cuarto', 'Eso sería seguir al ambiente, como un termómetro de pared. ¿Para qué regularía?'),
        si('Cambia muy poco, cerca de su valor'),
        no('Se queda en un valor nuevo más alto', 'Si sube y no vuelve, ¿se corrigió el cambio?'),
      ]),
      29: { pistas: ['¿Cuál de los dos animales se mantiene estable aunque cambie el sol?'] },
      30: { antes: [{ solo: 'cero', di: 'En la montaña cada vuelta de sangre trae menos oxígeno. Piensa qué se gana si da más vueltas.' }] },
      31: { pistas: ['Las células producen 3 porciones por cada 12 respiraciones que sacan 1.'] },
    },
    final: { elige: 'Para cerrar: un niño corre mucho al sol. Suda, respira rápido y orina poco. ¿Qué tienen en común esas tres cosas?', opciones: [
      no('Son señales de que está enfermo', 'Son respuestas normales y útiles. ¿Hacia dónde llevan su cuerpo?'),
      si('Son respuestas que devuelven su interior a la meta'),
      no('Las hace el sistema digestivo', 'Las hacen la piel, los pulmones y el riñón. Lo común no es el órgano: es para qué sirven.'),
    ], bien: 'Niveles, sistemas en equipo y un cuerpo que corrige cada cambio: eso es homeostasis.' },
    nota: 'Los números de glucosa, latidos y respiraciones son ejemplos redondos. La regulación real usa varias hormonas y nervios a la vez.',
  };
})();
