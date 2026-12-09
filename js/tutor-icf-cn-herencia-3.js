// Clase con tutor de icf-cn-herencia-3 (variación, mutación, selección natural y artificial, adaptación, pruebas de la
// evolución). Errores previos reales: «el animal cambia para sobrevivir», «la mutación aparece porque hace falta», «venimos del chimpancé».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-3'] = {
    saludo: 'Hoy vas a entender cómo cambia una especie con el tiempo sin que nadie lo planee, y por qué un antibiótico mal tomado deja bacterias más difíciles. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un río hay peces grandes y pequeños. Llega una red de huecos grandes que atrapa a los grandes. Años después, ¿qué pasa?', [
        no('Los peces grandes se encogen para escapar', 'Un pez adulto no puede encogerse. ¿Quiénes quedan para tener crías?'),
        si('Hay más peces pequeños en el río'),
        no('Nada: la red no cambia la especie', 'La red no toca a los pequeños. ¿Quiénes dejan más hijos entonces?'),
      ], 'Mira el río.'),
      3: q('Un caracol pierde un pedazo de concha en un golpe. ¿Sus hijos nacen con la concha rota?', [
        no('Sí, porque lo heredan', 'Un golpe le rompió la concha, no le cambió el ADN. ¿Qué es lo que pasa a los hijos?'),
        si('No'),
        no('Solo algunos', 'Lo que se hereda va en el ADN de los óvulos y espermatozoides. ¿Un golpe llega hasta ahí?'),
      ], 'No todas las diferencias cuentan.'),
      5: q('Una mutación es un error al copiar el ADN. ¿Cuándo aparece?', [
        no('Cuando el animal la necesita', 'El ADN no sabe qué le conviene al animal. ¿Puede un error elegir a propósito?'),
        si('Al azar'),
        no('Solo cuando el ambiente cambia', 'Los errores al copiar ocurren todo el tiempo, haya cambio o no.'),
      ], 'Mira cómo se cuela un error.'),
      6: { pistas: ['Compara casilla por casilla, la de arriba con la de abajo.'] },
      7: {
        antes: [{ elige: 'Hay pocos escarabajos oscuros y muchos claros. Los pájaros ven mejor a los claros. ¿Qué cambia con las generaciones?', opciones: [
          no('Los claros se oscurecen para esconderse', 'Un escarabajo no cambia de color a voluntad. ¿Quiénes llegan vivos a tener crías?'),
          si('Hay cada vez más oscuros'),
          no('Los pájaros aprenden a cazar oscuros', 'Puede pasar después, pero mientras tanto, ¿a quiénes se comen más?'),
        ], bien: 'Mira la proporción.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un curso donde la profesora saca a quien llega tarde: nadie se volvió puntual de un día a otro, pero al final quedan más puntuales en el salón.' }],
      },
      9: q('En un pasto seco con aves, ¿qué pasa con los saltamontes pardos frente a los verdes?', [
        no('Se vuelven verdes para esconderse', 'Ningún saltamontes cambia de color en vida. ¿Cuáles ven más fácil las aves?'),
        si('Sobreviven más y dejan más crías'),
        no('Nada: todos sobreviven igual', 'En pasto seco, uno de los colores resalta. ¿Cuál se comen las aves?'),
      ], 'Son cuatro pasos.'),
      10: { antes: [{ solo: 'cero', di: 'Primero piensa en qué color de pasto se esconde mejor un saltamontes pardo.' }] },
      11: q('Una bacteria resistente al antibiótico, ¿apareció porque el antibiótico la obligó?', [
        no('Sí, se defendió cambiando su ADN', 'Las bacterias no eligen sus mutaciones. ¿Qué hace el antibiótico con las que no resisten?'),
        si('No: ya estaba y el antibiótico la escogió'),
        no('Sí, el antibiótico le pasó la resistencia', 'El antibiótico ataca, no regala genes. ¿Quién sobrevive al ataque?'),
      ], 'Primero la variación, después la selección.'),
      13: q('Una liebre blanca vive en la nieve. Si la llevas a un bosque sin nieve, ¿su color la ayuda?', [
        no('Sí, el blanco siempre ayuda', 'Sobre hojas cafés y verdes, ¿se esconde o resalta?'),
        si('No: ahí resalta y la ven'),
        no('Sí, porque se vuelve parda', 'Una liebre no cambia su color heredado por cambiar de lugar.'),
      ], 'Mira cómo depende del ambiente.'),
      14: { pistas: ['En pasto verde, ¿qué color se ve más?'] },
      15: q('¿Los humanos venimos del chimpancé?', [
        no('Sí, el chimpancé evolucionó en humano', 'Si fuera así, ¿por qué siguen existiendo chimpancés?'),
        si('No: los dos venimos de un antepasado común'),
        no('No: no tenemos nada en común', 'Compartimos muchísimo ADN y huesos. Eso apunta a un pariente compartido.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      16: { pistas: ['Desconfía de las frases con «para poder».'] },
      17: q('Un agricultor siembra solo semillas de sus tomates más grandes. Tras muchas cosechas, ¿qué pasa?', [
        no('Nada: el tamaño no se hereda', 'Si se hereda, al escoger siempre los grandes, ¿qué tamaño tendrán sus hijos?'),
        si('Casi todos sus tomates son grandes'),
        no('Los tomates pequeños se vuelven grandes', 'Ninguna mata pequeña crece de golpe. Lo que cambió fue quién se reprodujo.'),
      ], 'Ahora escoge una persona.'),
      19: q('Una bacteria se vuelve resistente en un hospital, en pocos años. ¿Sirve eso como prueba de la evolución?', [
        no('No: la evolución solo se ve en fósiles', 'Los fósiles son una prueba, pero no la única. ¿Se puede ver cambiar una población hoy?'),
        si('Sí: es evolución ocurriendo ahora'),
        no('No: las bacterias no evolucionan', 'Las bacterias tienen variación y herencia. ¿Qué les impide cambiar como población?'),
      ], 'Muchas pruebas apuntan a lo mismo.'),
      21: q('En unas capas de roca, ¿dónde están los fósiles más antiguos?', [
        no('Arriba, porque se ven primero', 'Las capas se depositan una encima de otra, como hojas en una pila. ¿Cuál cayó primero?'),
        si('Abajo'),
        no('En el medio', 'Piensa en una pila de periódicos viejos en la casa. ¿Dónde queda el más viejo?'),
      ], 'Léelas en orden.'),
      22: { pistas: ['La forma intermedia va entre el grupo del que viene y el grupo al que se parece.'] },
      23: {
        antes: [{ elige: 'Tu brazo, la aleta de una ballena y el ala de un murciélago se ven muy distintos. ¿Qué crees que tienen por dentro?', opciones: [
          no('Huesos totalmente distintos', 'Mira el orden: un hueso, luego dos, luego los dedos. ¿Se repite en los tres?'),
          si('Los mismos huesos en el mismo orden'),
          no('No tienen huesos parecidos: hacen cosas distintas', 'Sirven para cosas distintas, sí. Pero mira debajo de la piel.'),
        ], bien: 'Fíjate en los huesos, no en la forma.' }],
        despues: [{ vamos: 23, otra: 'Es como la misma casa en planos de tres arquitectos: uno hace cocina donde otro hace baño, pero las vigas van en el mismo sitio porque partieron del mismo plano.' }],
      },
      24: {
        antes: [{ elige: 'Se compara un gen en tres especies. A y B difieren en una letra; A y C, en cuatro. ¿Quién es más pariente de A?', opciones: [
          no('C, porque tiene más cambios', 'Más cambios quiere decir más tiempo separados. ¿Eso es cercanía?'),
          si('B'),
          no('Las dos igual: es el mismo gen', 'Es el mismo gen, pero no está escrito igual. Cuenta las diferencias.'),
        ], bien: 'Mira el ADN.' }],
        despues: [{ vamos: 24, otra: 'Es como una carta copiada a mano muchas veces: entre menos errores tienen dos copias, más cerca están de la misma copia original.' }],
      },
      25: { pistas: ['Compara cada fila con la primera, casilla por casilla.'] },
      26: q('La gráfica de peces pequeños sube y luego se aplana. ¿Por qué se aplana?', [
        no('Porque la red dejó de pescar', 'La red sigue igual. Si casi todos ya son pequeños, ¿cuánto más puede subir?'),
        si('Porque ya casi todos son pequeños'),
        no('Porque los peces dejaron de reproducirse', 'Siguen teniendo crías. Lo que pasa es que ya no queda mucho por cambiar.'),
      ], 'Mira dónde empieza y dónde se aplana.'),
      27: { antes: [{ solo: 'cero', di: 'Sin la red, pregúntate si ser pequeño sigue dando alguna ventaja.' }] },
      28: q('De 50 caracoles, 10 eran rayados. Tras llegar las aves quedan 8 rayados y 12 lisos. ¿Qué pasó con el porcentaje de rayados?', [
        no('Bajó, porque hay menos rayados', 'Hay menos, sí. Pero el grupo entero también se achicó. ¿Qué parte son ahora?'),
        si('Subió'),
        no('Quedó igual', 'Compara 10 de 50 con 8 de 20. ¿Son la misma fracción?'),
      ], 'Hazlo con el total de cada momento.'),
      29: { pistas: ['Primero suma para tener el total.'] },
      30: q('Hoy casi todos los colibríes de una isla tienen el pico largo. ¿Qué lo explica mejor?', [
        no('Se les estiró el pico de tanto buscar néctar', 'Lo que se estira en vida no llega al ADN de las crías.'),
        si('Los de pico largo comían mejor y dejaban más crías'),
        no('Decidieron tener el pico largo', 'Nadie decide sus genes. Busca la opción con variación y ventaja.'),
      ], 'Mira cómo caen las demás.'),
      31: { pistas: ['La resistencia ya existía en unas pocas antes del herbicida.'] },
    },
    final: { elige: 'Para cerrar: alguien toma un antibiótico solo dos días y lo deja. ¿Por qué eso es peligroso?', opciones: [
      no('Porque las bacterias aprenden a resistir', 'Las bacterias no aprenden. ¿Cuáles quedan vivas tras dos días de ataque?'),
      si('Porque sobreviven las más resistentes y se multiplican'),
      no('Porque el antibiótico se vuelve veneno', 'El antibiótico no cambia. Lo que cambia es la población de bacterias que queda.'),
    ], bien: 'Variación que ya existía, un ambiente que escoge y la herencia: así cambia una población.' },
    nota: 'Los ejemplos están simplificados: en la vida real la selección actúa sobre muchos rasgos a la vez y tarda muchas generaciones.',
  };
})();
