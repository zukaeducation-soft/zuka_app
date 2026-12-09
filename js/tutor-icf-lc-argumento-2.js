// Clase con tutor de icf-lc-argumento-2 (pesar un argumento: razones firmes y débiles, fortalecer y debilitar, otra causa,
// generalizar de pocos casos, dato, ejemplo, imagen y autoridad). Antes de cada explicación, el estudiante predice qué pesa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-argumento-2'] = {
    saludo: 'Hoy vas a pesar argumentos: qué razones sostienen de verdad y qué dato hace que una idea se tambalee. Yo pregunto y tú pruebas en la hoja.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tesis: «Esta tienda es la más barata del barrio». ¿Cuál razón te convence más?', [
        no('«Me lo dijo el dueño»', 'Piensa: ¿al dueño le conviene que creas eso? Una razón pesa menos si quien la da gana algo.'),
        si('«Comparé diez productos y aquí costaban menos»'),
        no('Las dos pesan igual', 'Una se puede comprobar y la otra no. ¿Cuál revisarías tú mismo si quisieras?'),
      ], 'Un argumento es como una mesa: unas patas sostienen más que otras.'),
      2: {
        antes: [{ elige: 'Tesis: «Leer de noche ayuda a dormir». Te cuentan que quienes leyeron también apagaron el celular. ¿Qué le pasa a la tesis?', opciones: [
          no('Se hace más firme', 'Pregúntate: si durmieron mejor, ¿fue por el libro o por algo más que hicieron?'),
          si('Se debilita: quizá fue el celular'),
          no('Nada: el celular no tiene que ver', 'Las pantallas también cambian el sueño. ¿Puede haber otra explicación?'),
        ], bien: 'Un dato nuevo cambia cuánto crees. Mira.' }],
        despues: [{ vamos: 2, otra: 'Es como cuando alguien jura que su amuleto le hizo ganar el partido, y luego ves que también entrenó toda la semana. El amuleto ya no explica tanto.' }],
      },
      3: { pistas: ['Pregúntate si algo distinto del semáforo pudo bajar los choques.', 'Si la avenida estaba cerrada, ¿habría tantos carros para chocar?'] },
      4: { antes: [{ solo: 'cero', di: 'Primero busca la tesis: lo que se pide. Después mira qué oraciones dicen por qué, y cuál solo cuenta un gusto personal.' }] },
      5: q('Tres vecinos tuyos madrugan y son alegres. ¿Qué puedes concluir?', [
        no('Que todo el que madruga es alegre', 'Viste tres casos. ¿Conoces a todos los que madrugan en el mundo?'),
        si('Que esos tres madrugan y son alegres'),
        no('Que madrugar da alegría', 'Eso pone una causa que nadie probó. ¿Y si son alegres por otra cosa y además madrugan?'),
      ], 'La conclusión no puede ser más grande que la prueba.'),
      6: { pistas: ['Busca palabras que lleguen más lejos de lo visto: «todos», «siempre».', 'Una de las tres dice justo lo que pasó en los dos colegios.'] },
      7: q('«El agua es como la paciencia: se acaba». ¿Eso prueba que hay que ahorrar agua?', [
        no('Sí, porque es una comparación muy clara', 'Que se entienda fácil no la vuelve prueba. ¿Contó algo o solo te hizo ver?'),
        si('No: hace ver la idea, pero no la prueba'),
        no('Sí, porque todos lo saben', 'Que algo suene sabido no lo prueba. ¿Hay algún conteo o caso ahí?'),
      ], 'No todo lo que convence prueba. Mira cuatro maneras.'),
      8: { antes: [{ solo: 'cero', di: 'Un número o un conteo es un **dato**; un caso de una persona es un **ejemplo**; un «es como» es una **imagen**.' }] },
      9: {
        antes: [{ elige: 'Tesis: «La música subió las notas de matemáticas». ¿Qué dato la haría MÁS firme?', opciones: [
          no('Que los de música tenían más tutorías', 'Ese dato trae otra explicación posible de las notas. ¿Eso ayuda o estorba a la música?'),
          si('Que los dos grupos tenían las mismas tutorías'),
          no('Que la profesora de música es nueva', 'Que sea nueva, ¿cambia algo de por qué subieron las notas?'),
        ], bien: 'Quitar la duda también fortalece.' }],
        despues: [{ vamos: 9, otra: 'Como en un experimento de cocina: si cambias la sal y además el horno, no sabes cuál mejoró el pan. Si solo cambiaste la sal, ya sabes a quién darle el crédito.' }],
      },
      10: { pistas: ['Busca el dato que deja al horario solo, sin otra explicación.', 'Un puente nuevo es otra causa; lo que buscas dice que nada más cambió.'] },
      11: q('«Desde que hay cámaras, bajaron los robos. Las cámaras evitan el delito». ¿Qué dato lo debilitaría?', [
        no('«Las cámaras son costosas»', 'El precio habla de cámaras, pero ¿cambia por qué bajaron los robos?'),
        si('«Ese año llegó una patrulla fija al barrio»'),
        no('«Los vecinos están contentos con las cámaras»', 'El gusto de los vecinos no explica los robos. ¿Pesa sobre la causa?'),
      ], 'Así se resuelve en el examen.'),
      12: { pistas: ['Busca otra cosa que también podría subir las notas.', 'Si los que desayunan también duermen más, ¿qué explica las notas?'] },
      13: { pistas: ['Descarta lo que no pesa y lo que va en contra.', 'Busca el dato que deja todo lo demás igual.'] },
    },
    final: { elige: 'Para cerrar: «Desde que pintaron el salón, los estudiantes se portan mejor. El color calma». ¿Qué lo debilita más?', opciones: [
      no('«El color es azul claro»', 'Saber el color no cambia la causa. ¿Pesa?'),
      no('«Todos los salones deberían pintarse»', 'Eso es otra propuesta, no un dato sobre por qué se portan mejor.'),
      si('«Ese mes también cambiaron de profesor»'),
    ], bien: 'Pesar, buscar otra causa y cuidar el alcance: ya mides la fuerza de un argumento.' },
    nota: 'Aquí «fortalecer» y «debilitar» se tratan como más o menos creíble; un dato no prueba ni tumba una tesis del todo.',
  };
})();
