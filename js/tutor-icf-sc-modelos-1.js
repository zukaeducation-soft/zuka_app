// Clase con tutor de icf-sc-modelos-1 (poder, legal y legítimo, Estado, gobierno y nación, clase, etnia, género y cultura).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-modelos-1'] = {
    saludo: 'Hoy vas a entender de dónde sale el poder y por qué no es lo mismo mandar que ser aceptado. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En tu barrio, la gente respeta lo que decide la junta de acción comunal, sin miedo y sin que les paguen. ¿Por qué crees que obedecen?', [
        no('Por miedo a un castigo', 'Dijimos que no hay miedo. ¿Qué otra razón tendrían para hacer caso?'),
        no('Porque la junta les paga', 'Tampoco hay pago. Piensa en lo que la gente piensa de la junta.'),
        si('Porque reconocen que la junta tiene derecho a decidir'),
      ], 'El poder puede salir de varios lugares. Mira.'),
      2: q('Hay elecciones y cambia el presidente. ¿Qué crees que cambió: el Estado o el gobierno?', [
        no('El Estado', 'Al día siguiente siguen los jueces, las leyes y los ministerios. ¿Desapareció el Estado?'),
        si('El gobierno'),
        no('La nación', 'La nación es el grupo que comparte historia y lengua. ¿Cambia eso con unas elecciones?'),
      ], 'Tres palabras que se confunden. Mira.'),
      3: { pistas: ['Pregúntate qué cambia cada cuatro años y qué sigue igual.', 'La nación es lo que se siente: historia, lengua, costumbres.'] },
      4: {
        antes: [{ elige: 'Un alcalde ganó limpio las elecciones, pero casi nadie acepta lo que hace. ¿Cómo describes su poder?', opciones: [
          no('Ilegal', 'Ganó siguiendo las reglas. ¿Rompió alguna norma?'),
          si('Legal, pero poco legítimo'),
          no('Legítimo, pero ilegal', 'Es al revés: cumplió la norma, lo que le falta es que lo acepten.'),
        ], bien: 'Legal y legítimo no son lo mismo. Mira.' }],
        despues: [{ vamos: 4, otra: 'Un árbitro puede pitar según el reglamento (legal) y aun así el estadio entero no le cree (poco legítimo). Las dos cosas se miden por separado.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Legal: se hizo según la norma. Legítimo: la gente lo acepta como justo. Busca el caso que cumple lo primero y le falta lo segundo.' }] },
      6: q('Alguien dice: «En ese pueblo comen raro; nuestra comida sí es la normal». ¿Qué está haciendo?', [
        no('Respetando la otra cultura', 'Llamar raro a lo ajeno no es respetarlo. ¿Con qué medida está juzgando?'),
        si('Juzgando lo ajeno con la medida propia'),
        no('Describiendo un dato científico', 'Que una comida sea «normal» no se mide en un laboratorio. Es una opinión desde su costumbre.'),
      ], 'Clase, etnia, género y cultura: mira las capas.'),
      8: {
        antes: [{ elige: 'Hace mucho, una ley permitía la esclavitud. ¿Era legítima solo porque era legal?', opciones: [
          no('Sí: si es ley, es justa', 'Muchas leyes se han cambiado porque eran injustas. ¿Ley y justicia son lo mismo?'),
          si('No: legal y legítimo pueden separarse'),
          no('No, porque nunca fue legal', 'Sí fue legal: una ley la permitía hasta 1851. El punto está en otra parte.'),
        ], bien: 'Mira las cuatro combinaciones.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una tabla de dos por dos: arriba, ¿cumple la norma?; al lado, ¿la gente lo acepta? Cada caso cae en una de las cuatro casillas.' }],
      },
      9: { pistas: ['Revisa la fecha que da el enunciado antes de elegir.', 'Busca la opción que separa lo que decía la ley de lo que es justo.'] },
      10: q('Un grupo armado manda en un pueblo y la gente obedece por miedo. ¿Qué concepto lo describe?', [
        no('Legitimidad', 'Obedecer por miedo no es aceptar. ¿La gente reconoce su derecho a mandar?'),
        no('Estado de derecho', 'En un Estado de derecho el que manda también está bajo la ley. ¿Este grupo lo está?'),
        si('Poder por la fuerza'),
      ], 'Mira cómo se descartan las palabras que se confunden.'),
      11: { pistas: ['Separa a las personas que se fueron de lo que siguió funcionando.', 'El gobierno son quienes mandan ahora; el Estado es la organización que queda.'] },
      12: { pistas: ['Compara la posición de los abuelos con la de la nieta.', 'Busca el concepto que habla de pasar de un lugar social a otro.'] },
    },
    final: { elige: 'Para cerrar: un líder indígena es reconocido por su comunidad aunque no tiene cargo oficial. ¿Qué concepto de hoy describe su poder?', opciones: [
      no('Poder por la fuerza', 'No obligan a nadie con armas ni castigos. ¿De dónde sale que le hagan caso?'),
      no('Poder por el dinero', 'No paga para que le obedezcan. Busca otra fuente.'),
      si('Legitimidad, aunque no tenga cargo legal'),
    ], bien: 'Poder, legal y legítimo, Estado y gobierno, y las capas de cada persona.' },
    nota: 'Los conceptos se separan para entenderlos; en la vida real el poder suele mezclar fuerza, dinero y reconocimiento.',
  };
})();
