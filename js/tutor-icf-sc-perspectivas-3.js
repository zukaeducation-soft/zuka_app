// Clase con tutor de icf-sc-perspectivas-3 (soluciones: a quién deja por fuera, viabilidad, cumplimiento, lo innegociable).
// Antes de cada explicación va una predicción con casos cotidianos (el televisor, el trancón, una vereda lejana, una cancha).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-perspectivas-3'] = {
    saludo: 'Hoy vas a evaluar salidas a un conflicto: a quién ayudan, si se pueden hacer y si alguien las va a cumplir. Yo pregunto primero y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Dos hermanos pelean cada noche por el control del televisor. ¿Qué salida crees que se cumple más?', [
        no('Que la mamá esconda el control', 'Así se acaba la pelea esa noche, pero nadie quedó de acuerdo. ¿Cuánto crees que dura?'),
        si('Turnos que acuerdan los dos y dejan escritos'),
        no('Que el mayor decida siempre', 'El menor no ganó nada. ¿Va a respetar eso o buscará cómo saltárselo?'),
      ], 'Mira qué tiene una salida que dura.'),
      2: q('Para bajar el trancón proponen un peaje en el centro. ¿A quién puede dejar por fuera?', [
        no('A nadie: menos carros es bueno para todos', 'Toda salida le cuesta algo a alguien. ¿A quién le duele más pagar cada vez que entra?'),
        si('A quien gana poco y necesita entrar en carro'),
        no('A quienes van en bus', 'Al que va en bus el peaje casi no le cobra. ¿Quién paga cada vez que pasa?'),
      ], 'Y cada salida tiene su propio costo. Mira.'),
      4: q('En unas veredas lejanas no hay atención médica. ¿Qué salida se puede hacer de verdad?', [
        no('Un hospital en cada vereda', 'Ayudaría mucho, sí. ¿Pero alcanza el dinero para construir y sostener todos esos hospitales?'),
        si('Una lancha ambulancia'),
        no('Un decreto que prohíba enfermarse', 'Escribirlo es fácil. ¿Alguien puede cumplir una orden así?'),
      ], 'Buena no es lo mismo que posible.'),
      6: {
        antes: [{ elige: 'En una cuadra quieren acabar con la basura en la acera. ¿Qué regla crees que se cumple más?', opciones: [
          no('La que llega impuesta desde arriba', 'Cuando una regla cae de arriba, mucha gente busca cómo esquivarla. ¿Tú la cuidarías?'),
          si('La que acordaron los vecinos y todos pueden ver si se cumple'),
          no('Cualquiera, si la multa es alta', 'Una multa que nadie cobra no asusta a nadie. ¿Qué hace que la gente cuide una regla?'),
        ], bien: 'Mira las tres reglas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en las reglas del grupo de chat del curso: las que propusieron todos se respetan; las que puso uno solo se rompen el primer día.' }],
      },
      8: {
        antes: [{ elige: 'Una vía pasaría por un sitio sagrado de un resguardo indígena. La empresa ofrece pagar bien. ¿Se arregla así?', opciones: [
          no('Sí: con buena plata todo se negocia', 'Para ellos ese sitio no tiene precio. ¿Venderías la tumba de tus abuelos?'),
          si('No: hay cosas que para ese grupo no se venden'),
          no('Sí, si el gobierno decide sin preguntarles', 'Decidir sin ellos choca con un derecho que tienen los pueblos étnicos en Colombia. ¿Recuerdas cuál?'),
        ], bien: 'Mira qué choca con qué.' }],
        despues: [{ vamos: 8, otra: 'Es como invitar a una familia vegetariana a un asado y ofrecerles plata para que coman carne: no arregla nada. Hay que buscar juntos un plato que todos puedan comer.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Algo innegociable es lo que un grupo no cambia ni por plata ni por comodidad. Busca la salida que no le deja ningún espacio a eso.' }] },
      10: q('Unos vecinos quieren dormir y unos jugadores usan de noche una cancha iluminada. ¿Qué propuesta aceptarían los dos?', [
        no('Cerrar la cancha para siempre', 'Los vecinos dormirían, sí. ¿Y qué ganan los jugadores con eso?'),
        no('Dejar jugar a cualquier hora', 'Los jugadores quedan felices. ¿Y quién duerme?'),
        si('Un horario acordado por los dos, con límite y revisión'),
      ], 'Mira por qué caen las demás.'),
      11: { pistas: ['Descarta primero las salidas que dejan a un grupo sin nada.', 'Entre las que quedan, ¿cuál tiene a alguien que lleve la cuenta de lo acordado?'] },
    },
    final: { elige: 'Para cerrar: en el colegio, los de once y los pequeños quieren la cancha en el descanso. ¿Qué salida tiene más chance de durar?', opciones: [
      no('Que el rector se la dé a los de once', 'Los pequeños quedan por fuera y no acordaron nada. ¿La van a respetar?'),
      si('Turnos que acuerdan los dos grupos, a la vista y con revisión'),
      no('Quitar la cancha para que nadie pelee', 'Se acaba la pelea, pero todos pierden. ¿Eso atiende a alguien?'),
    ], bien: 'A quién atiende, si se puede y si la acordaron: así se mide una salida.' },
    nota: 'La consulta previa es un derecho de los pueblos indígenas y afrocolombianos ante proyectos que los afectan; aquí se resume mucho cómo funciona.',
  };
})();
