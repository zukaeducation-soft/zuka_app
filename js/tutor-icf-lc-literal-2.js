// Clase con tutor de icf-lc-literal-2 (palabras en contexto, referentes, conectores y signos, sinónimos que no encajan,
// oficio de cada oración y opciones falsas que cambian un dato, un dueño o la fuerza).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-2'] = {
    saludo: 'Hoy vas a mirar el texto de cerca: qué quiere decir una palabra **en su oración**, a quién apunta un «ella» y qué hace un «pero». Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«El panadero madruga. Él abre a las cinco, pero cierra temprano.» ¿Qué hace la palabra «él»?', [
        no('Nombra a una persona nueva', 'Si fuera alguien nuevo, ¿quién sería? Fíjate si ya se habló de alguien antes.'),
        si('Apunta a alguien ya nombrado'),
        no('Une dos ideas', 'Las palabras que unen van entre dos ideas, como «pero». ¿«Él» está entre dos ideas o señala a alguien?'),
      ], 'Cada palabra tiene su trabajo. Mira los tres.'),
      2: q('«Tomó el bus» y «tomó una decisión». ¿La palabra «tomó» significa lo mismo en las dos?', [
        no('Sí: una palabra tiene un solo sentido', 'Piensa en «banco»: el de sentarse y el del dinero. ¿Una palabra siempre dice lo mismo?'),
        si('No: lo deciden las palabras vecinas'),
        no('No se puede saber sin diccionario', 'No hace falta diccionario. ¿Qué palabras tiene al lado cada «tomó»?'),
      ], 'Eso que deciden las vecinas tiene nombre. Mira.'),
      4: q('«El rumor corre por el barrio.» ¿Qué significa «corre» aquí?', [
        no('Va rápido con las piernas', 'Un rumor no tiene piernas. Pon esa idea en la oración: ¿tiene sentido?'),
        si('Se extiende'),
        no('Paga los gastos', 'Ese sentido existe, como en «corre con los gastos». ¿Un rumor paga algo?'),
      ], 'Una palabra vale lo que vale en su oración. Mira tres casos.'),
      6: q('Piden otra forma de decir «Colombia **encabeza** la tabla». ¿Cuál dirías?', [
        no('Colombia dibuja la tabla', 'Cambia «encabeza» por «dibuja» y lee: ¿cuenta lo mismo del partido?'),
        si('Colombia va de primera en la tabla'),
        no('Colombia tapa la tabla', 'Tapar algo es cubrirlo. ¿Eso es lo que hace un equipo en una tabla de posiciones?'),
      ], 'La buena puede ser una frase entera. Mira la prueba.'),
      8: q('«La jardinera habló con el dueño del rosal. Ella sabía que este no aguanta el sol.» ¿A quién apunta «ella»?', [
        no('Al dueño', '«Ella» es femenino. ¿«El dueño» es femenino?'),
        si('A la jardinera'),
        no('Al rosal', 'Mira el género: ¿«el rosal» va con «ella»? Y además, ¿un rosal sabe cosas?'),
      ], 'Hay tres pruebas para seguir un hilo hacia atrás. Mira.'),
      10: {
        antes: [{ elige: 'Candidatos: los pescadores, las redes y el bote. «**Estas** estaban rotas.» ¿Qué descartas primero?', opciones: [
          no('Lo que está más lejos en el texto', 'La distancia no decide. ¿Qué te dice «estas» sobre el género y el número?'),
          si('Lo que no es femenino y plural'),
          no('Lo que no se puede romper', 'El sentido sirve, pero va después. Hay una prueba más rápida que mira la forma de la palabra.'),
        ], bien: 'Primero la forma, luego el sentido. Mira.' }],
        despues: [{ vamos: 10, otra: 'Es como buscar a alguien en una fiesta: primero descartas por lo que salta a la vista (mujer, grupo) y, si quedan dos, preguntas quién hizo lo que se cuenta.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Pon cada candidato en lugar de «Este» y lee la oración completa. El que no tiene sentido se cae solo.' }] },
      12: q('«Entrenó todo el año; **sin embargo**, no lo eligieron.» ¿Qué hace «sin embargo»?', [
        no('Trae una consecuencia', 'Una consecuencia es lo que se espera que pase. ¿Era de esperar que no lo eligieran tras entrenar tanto?'),
        si('Opone: pasó lo contrario de lo esperado'),
        no('Suma otra idea del mismo lado', 'Sumar sería «además». ¿Las dos ideas van en la misma dirección o chocan?'),
      ], 'Los conectores y los signos dicen cómo se unen las ideas. Mira.'),
      14: q('«Entrené mucho ___ llegué de último.» ¿Qué conector va?', [
        no('así que', '«Así que» trae lo que resulta. ¿Llegar de último resulta de entrenar mucho?'),
        si('pero'),
        no('además', '«Además» suma ideas del mismo lado. ¿Entrenar y llegar de último van del mismo lado?'),
      ], 'Primero di qué hace la segunda idea. Mira.'),
      15: { pistas: ['Para cada renglón, dilo en voz baja: ¿la segunda idea choca, resulta o se suma?', 'El trancón vino primero y hace que llegues tarde. ¿Qué conector trae lo que resulta?'] },
      16: q('«La junta (elegida en marzo) pidió el parque.» Si quitas el paréntesis, ¿qué pasa?', [
        no('La oración queda incompleta', 'Léela sin lo de adentro: «La junta pidió el parque». ¿Le falta algo para entenderse?'),
        si('La oración sigue completa'),
        no('Cambia quién pidió el parque', 'Sin el paréntesis la junta sigue siendo la que pide. ¿Qué agregaba entonces lo de adentro?'),
      ], 'El paréntesis aclara. Mira qué hacen los demás signos.'),
      18: q('«Fue una derrota **dura**.» ¿Qué palabra la reemplaza sin cambiar el sentido?', [
        no('Rígida', 'Rígida sirve para una piedra o una tabla. ¿Una derrota es sólida?'),
        no('Lenta', 'Cabe en la oración, pero dice otra cosa: que tardó. ¿Eso quería decir «dura»?'),
        si('Dolorosa'),
      ], 'Un sinónimo de diccionario puede romper la oración. Mira.'),
      20: {
        antes: [{ elige: '«Doña Rosa, de Pasto, vende arepas desde 1990.» ¿Qué oficio tiene esa oración dentro de un texto?', opciones: [
          no('Da un consejo', 'Un consejo dice qué hacer, con «es mejor» o «debes». ¿Esta oración te recomienda algo?'),
          si('Presenta un caso concreto'),
          no('Dice para qué sirve algo', 'La utilidad suele venir con «sirve para». ¿Habla de para qué sirve una cosa?'),
        ], bien: 'Nombre, lugar y fecha delatan el caso. Mira los otros oficios.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un partido: unas jugadas muestran a un jugador (caso), otras explican la táctica (utilidad), el marcador cambia (resultado) y el técnico grita qué hacer (consejo).' }],
      },
      22: q('Apuesta: «Con el semáforo las filas serán más largas». ¿Qué oración la desmiente?', [
        no('«Los choferes se quejan del semáforo»', 'Una queja no mide nada. ¿Esa oración dice si la fila creció o bajó?'),
        si('La que dice que la fila es más corta ahora'),
        no('«Los peatones cruzan más tranquilos»', 'Los peatones son otro asunto. La apuesta habla de algo preciso: ¿de qué?'),
      ], 'Desmiente la que habla de lo mismo y dice lo contrario. Mira.'),
      24: q('Texto: «La junta compró libros que se prestan a veces». Opción: «la rectora compró libros». ¿Qué cambió la opción?', [
        no('Un número', '¿Hay algún número en esa opción que no coincida? Mira mejor quién hace la acción.'),
        si('Quién lo hizo'),
        no('La fuerza: agrandó lo dicho', 'Agrandar es cambiar «a veces» por «siempre». Aquí la acción es la misma: ¿qué otra cosa cambió?'),
      ], 'Hay tres trampas típicas. Míralas caer.'),
      25: { pistas: ['Pon cada opción junto a las dos oraciones y busca qué palabra no coincide.', 'Una dice «todas» cuando el texto habla de una; otra cambia el número de canchas; otra cambia a quien prometió.'] },
      26: q('«Le pusimos velas al pastel y lo partimos.» Alguien dice que «lo» son las velas. ¿Por qué falla?', [
        no('Porque las velas no se parten', 'El sentido ayuda, pero hay una razón antes: mira la forma de «lo» y de «velas».'),
        si('«Lo» es masculino singular y «velas» no'),
        no('Porque «lo» siempre apunta a lo primero que se nombró', 'No hay una regla de primero o último. Lo que manda es si concuerdan. ¿Concuerdan?'),
      ], 'Elegir lo más cercano es uno de tres errores. Mira los otros.'),
      28: q('Pregunta: ¿qué palabra puede reemplazar a «frenó» en «la lluvia frenó la obra»?', [
        no('Calmó', 'Calmar sirve para una persona brava. ¿Una obra se pone brava?'),
        no('Aceleró', 'Ponla en la oración: dice justo lo contrario. ¿Era eso?'),
        si('Detuvo'),
      ], 'El método del examen es el mismo. Mira.'),
    },
    final: { elige: 'Para cerrar: «Los vecinos pintaron las bancas del parque; sin embargo, al otro día las rayaron». ¿Qué es lo correcto?', opciones: [
      no('«Las» apunta al parque', '«Las» es femenino y plural. ¿«El parque» lo es?'),
      no('«Sin embargo» trae una consecuencia de pintarlas', 'Rayarlas no resulta de pintarlas: pasó lo que nadie quería. ¿Eso es resultado o choque?'),
      si('«Las» son las bancas y «sin embargo» opone'),
    ], bien: 'Palabra en su oración, hilo por género, número y sentido, y el conector que dice cómo se unen: ya lees de cerca.' },
    nota: 'Los ejemplos son oraciones sueltas para ver la idea. En un texto largo el referente puede estar varias oraciones atrás; la prueba es la misma.',
  };
})();
