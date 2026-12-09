// Clase con tutor de icf-cn-ecosistemas-2 (la materia circula: ciclos del agua, el carbono y el nitrógeno, eutrofización y
// prueba justa). Las preguntas parten de ideas previas reales: «la planta come tierra», «lo podrido desaparece».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-2'] = {
    saludo: 'Hoy vas a seguir a los átomos: de dónde salen, a dónde van y por qué nunca se acaban. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Te comes una arepa. ¿Qué pasa con los átomos de la arepa?', [
        no('Se gastan y desaparecen', 'Si los átomos se gastaran, ¿de qué estaría hecho tu cuerpo, que creció comiendo?'),
        si('Siguen existiendo: cambian de lugar'),
        no('Se convierten en energía pura', 'La energía sale del azúcar, pero los átomos que la formaban, ¿a dónde van al respirar?'),
      ], 'Mira de qué estamos hechos.'),
      3: q('Un charco se seca al sol de la tarde. ¿Qué pasó con esa agua?', [
        no('Se acabó: dejó de existir', 'Piensa en la ropa que se seca en la cuerda: el agua no se destruye, ¿a dónde se fue?'),
        no('Se la tragó el suelo', 'Pasa también en un piso de cemento, que no traga nada. ¿Hacia dónde se fue?'),
        si('Subió al aire como vapor'),
      ], 'Sigue la vuelta completa del agua.'),
      5: q('¿Un árbol suelta agua al aire?', [
        no('No, solo la toma por la raíz', 'Si solo tomara, ¿a dónde iría toda el agua que sube por el tronco cada día?'),
        si('Sí, por las hojas, como vapor'),
        no('Solo cuando llueve encima', 'Bajo una carpa de plástico sobre una rama, aun sin lluvia, se forman gotas. ¿De dónde salen?'),
      ], 'Y eso tiene que ver con la lluvia. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Recuerda: cada árbol soltaba mucha agua como vapor por sus hojas. Piensa qué pasa con ese aporte si quedan solo matas cortas.' }] },
      7: q('El CO₂ del aire, ¿cómo entra a los seres vivos?', [
        no('Por la respiración de los animales', 'Al respirar, los animales sueltan ese gas, no lo guardan. ¿Quién lo usa para fabricar algo?'),
        si('Por la fotosíntesis de las plantas'),
        no('Por la lluvia que lo baja al suelo', 'La lluvia lleva agua, no fabrica nada con ese gas. ¿Qué proceso lo vuelve azúcar?'),
      ], 'Mira cómo va y vuelve.'),
      9: q('¿Las plantas respiran?', [
        no('No: las plantas hacen fotosíntesis en vez de respirar', 'Las células de la raíz están a oscuras y aun así viven. ¿De dónde sacan energía?'),
        no('Solo de noche', 'De día también gastan energía para vivir. ¿Por qué se detendría eso con la luz?'),
        si('Sí, siempre, como todo ser vivo'),
      ], 'Ponlos frente a frente.'),
      11: q('Un átomo de carbono está en el aire. ¿Cuál es la única forma de que entre a un ser vivo?', [
        no('Que un animal lo respire', 'El animal inhala oxígeno y suelta ese gas: no lo guarda en su cuerpo. ¿Quién sí lo atrapa?'),
        si('Que una planta lo use en la fotosíntesis'),
        no('Que caiga al suelo con la lluvia', 'Del suelo vuelve al aire, pero esa no es la puerta para entrar a lo vivo. ¿Quién fabrica con él?'),
      ], 'Síguelo en su viaje.'),
      12: { pistas: ['Mira qué flechas salen del aire.', 'Solo un ser lo atrapa directo desde ahí, con luz.'] },
      14: {
        antes: [{ elige: 'Se quema un bosque viejo. ¿Qué pasa con el carbono que guardaba en su madera?', opciones: [
          no('Se destruye con el fuego', 'El fuego cambia las cosas de forma, pero los átomos no desaparecen. ¿Qué sale del fuego?'),
          si('Vuelve al aire en muy poco tiempo'),
          no('Se queda en la ceniza', 'La ceniza pesa muchísimo menos que el bosque. ¿Dónde está el resto?'),
        ], bien: 'Mira dónde se guarda y qué tan rápido sale.' }],
        despues: [{ vamos: 14, otra: 'Es como una alcancía: el bosque ahorró moneda a moneda durante años, y quemarlo es romperla y gastar todo en una tarde.' }],
      },
      16: q('El aire tiene muchísimo nitrógeno. ¿Puede una mata tomarlo directo de ahí?', [
        no('Sí, por las hojas, como el CO₂', 'Con el CO₂ sí funciona. Pero entonces ninguna mata necesitaría abono con nitrógeno, ¿no?'),
        si('No, necesita ayuda de bacterias'),
        no('Sí, por la raíz, del aire del suelo', 'Rodeada de nitrógeno y aun así le falta. Algo tiene que convertirlo antes.'),
      ], 'Mira quién hace el trabajo.'),
      18: q('En las raíces del fríjol hay bolitas. ¿Qué crees que son?', [
        no('Una enfermedad de la raíz', 'Si fuera una plaga, la mata sufriría. Pero las que tienen bolitas crecen mejor. ¿Por qué?'),
        no('Reservas de agua de la planta', 'El agua no se guarda así en la raíz. Lo que hay adentro está vivo y trabaja.'),
        si('Casas de bacterias que le ayudan'),
      ], 'Mira lo que pasa adentro.'),
      20: {
        antes: [{ elige: 'Al río le llega mucho abono de los cultivos. ¿Qué crees que les pasa a los peces?', opciones: [
          no('Crecen más, porque hay más alimento', 'El abono alimenta a las algas, no a los peces. ¿Qué pasa cuando las algas se disparan y mueren?'),
          si('Mueren porque les falta oxígeno'),
          no('Mueren envenenados por el abono', 'El abono en esa cantidad no los envenena. Sigue la cadena: algas, descomposición y… ¿qué se gasta?'),
        ], bien: 'Mira la cadena completa.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un cuarto cerrado lleno de gente: no es que la gente sea tóxica, es que todos gastan el mismo aire y al final falta.' }],
      },
      21: { pistas: ['Las algas no mataron a los peces de una vez: hubo pasos en medio.', 'Pregúntate qué gastan las bacterias cuando descomponen.'] },
      22: q('Una planta acuática a oscuras en un tubo con indicador. ¿Qué hace con el CO₂?', [
        no('Lo toma, porque es planta', 'Para tomarlo necesita fotosíntesis. ¿Hay luz en ese tubo?'),
        si('Lo suelta, porque solo respira'),
        no('Nada: a oscuras se detiene', 'Una planta a oscuras sigue viva. ¿Qué hace todo ser vivo, de día y de noche?'),
      ], 'Compara los tres tubos.'),
      23: { antes: [{ solo: 'cero', di: 'Recuerda el código: amarillo es mucho CO₂ y azul es poco. Primero decide si el caracol suelta o toma ese gas.' }] },
      24: q('Quieres saber si el compost hace crecer más una mata. ¿Qué tiene que cambiar entre las materas?', [
        no('Todo, para ver muchas diferencias', 'Si cambias abono, agua y luz a la vez, ¿cómo sabes cuál de ellos fue la causa?'),
        si('Solo el abono'),
        no('El abono y el agua, porque van juntos', 'Si la del compost recibe más agua, quizás creció por el agua. ¿Cómo lo separarías?'),
      ], 'Así se arma una prueba justa.'),
      25: { pistas: ['Mira cuánta agua recibieron las otras dos materas.'] },
      26: {
        antes: [{ elige: 'Una mata midió 80 cm y otra 100. ¿Cuánto más alta es la de 100, en porcentaje?', opciones: [
          no('20 %', 'Veinte es la diferencia en centímetros, no el porcentaje. ¿Veinte de cuántos?'),
          no('20 de 100, o sea un quinto', 'Dividiste entre la más alta. La comparación se hace contra la de referencia, la de 80.'),
          si('25 %'),
        ], bien: 'Hazlo despacio.' }],
        despues: [{ vamos: 26, otra: 'Es como una nota que sube de 80 a 100 puntos: la pregunta es qué parte de los 80 de antes ganaste.' }],
      },
      27: { pistas: ['50 % más es sumar la mitad.', 'Saca la mitad de la altura de A y agrégasela.'] },
      28: q('Un árbol pesa toneladas. ¿De dónde sacó casi toda esa masa?', [
        no('De la tierra donde está sembrado', 'Si fuera así, al pie de cada árbol grande habría un hueco enorme. ¿Lo hay?'),
        no('Del abono que le echaron', 'Los árboles del monte nadie los abona, y crecen igual. Algo más les da la materia.'),
        si('Del aire y del agua'),
      ], 'Hace siglos alguien lo midió. Mira.'),
      29: q('Una pila de compost pesa 25 kg y semanas después 16. ¿Qué pasó con los 9 kg?', [
        no('Se destruyeron al pudrirse', 'Recuerda: los átomos no desaparecen. ¿Qué hacen hongos y bacterias al comer?'),
        si('Salieron al aire como gas y vapor'),
        no('Se hundieron en el suelo', 'Aunque la pila esté sobre cemento, igual pierde peso. ¿Hacia dónde más puede ir?'),
      ], 'Sigue los kilos que faltan.'),
      30: { pistas: ['Lo que quedó más lo que salió debe dar lo del comienzo.'] },
      31: q('Para saber si la luz hace que una planta acuática tome CO₂, ¿qué par de tubos sirve?', [
        no('Planta a la luz y caracol a oscuras', 'Ahí cambian dos cosas a la vez: la luz y el ser vivo. ¿Cuál fue la causa?'),
        no('Un solo tubo con planta a la luz', 'Sin otro tubo, ¿con qué comparas el color?'),
        si('Misma planta, uno a la luz y otro a oscuras'),
      ], 'Mira cómo caen las demás.'),
      32: { antes: [{ solo: 'cero', di: 'Fíjate qué tienen de especial las raíces de la arveja. Ya lo viste con el fríjol.' }] },
    },
    final: { elige: 'Para cerrar: un tronco caído en la selva desaparece en unos años. ¿Qué pasó con su carbono?', opciones: [
      no('Se destruyó con el tiempo', 'Ya viste que la materia no se destruye. ¿Quién se alimentó del tronco?'),
      si('Los descomponedores lo devolvieron al aire y al suelo'),
      no('Se volvió energía y se fue como calor', 'La energía sí se va como calor, pero los átomos de carbono no. ¿Dónde quedan?'),
    ], bien: 'Agua, carbono y nitrógeno dan la vuelta: la materia circula y no se pierde.' },
    nota: 'El experimento del sauce es real y se simplificó. El indicador de los tubos es como el azul de bromotimol; los colores varían según el indicador.',
  };
})();
