// Clase con tutor de icf-sc-bases-2 (leer mapas: título, rosa de los vientos, convenciones, escala; Colombia, vecinos y regiones).
// Antes de cada explicación va una predicción con cosas cotidianas (el salón visto desde el techo, un plano del pueblo, un viaje).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-bases-2'] = {
    saludo: 'Hoy vas a leer un mapa como quien lee una carta: qué muestra, hacia dónde queda cada cosa y qué tan lejos. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una mosca en el techo de tu salón mira hacia abajo. ¿Cómo ve los pupitres?', [
        no('Como sillas de lado, con sus patas', 'Así los ves tú, sentado. Desde el techo, ¿alcanzas a ver las patas?'),
        si('Como cuadritos ordenados'),
        no('Desordenados, cada uno en otro sitio', 'Mirar desde arriba no mueve las cosas. ¿Cambia el orden de los pupitres?'),
      ], 'Esa mirada desde arriba es la base de un mapa.'),
      2: q('En un mapa, ¿qué ayuda te dice dónde queda el **norte**?', [
        no('El título', 'El título dice de qué trata el mapa. Busca la ayuda que tiene forma de estrella con letras.'),
        si('La rosa de los vientos'),
        no('La escala', 'La escala sirve para medir distancias. ¿Mide direcciones?'),
      ], 'Un mapa trae cuatro ayudas. Míralas.'),
      4: q('Quieres saber por qué carretera ir de un pueblo a otro. Te dan un mapa titulado «Ríos de Colombia». ¿Te sirve?', [
        no('Sí, todo mapa trae carreteras', 'Cada mapa escoge qué mostrar. ¿Qué te promete este título?'),
        si('No: ese mapa muestra ríos, no vías'),
        no('Sí, si tiene escala', 'La escala mide, pero no dibuja lo que el mapa no trae. ¿Qué dice el título?'),
      ], 'Por eso el título se lee primero.'),
      6: q('En un mapa con el norte arriba, ¿hacia qué lado queda el **oriente**?', [
        no('A la izquierda', 'Por la izquierda se oculta el Sol en estos mapas. ¿Y por dónde sale?'),
        si('A la derecha'),
        no('Abajo', 'Abajo es el opuesto del norte. El oriente queda de lado.'),
      ], 'Mira la rosa sobre Colombia.'),
      8: q('En el plano de un pueblo, la biblioteca está arriba y a la derecha de la plaza. ¿Dónde queda, mirando desde la plaza?', [
        no('Al noroccidente', 'Arriba es norte, bien. Pero revisa el lado: ¿la derecha es oriente u occidente?'),
        si('Al nororiente'),
        no('Al suroriente', 'La derecha está bien. Pero, ¿arriba es norte o sur?'),
      ], 'Probemos la rosa en el pueblo.'),
      9: { antes: [{ solo: 'cero', di: 'Separa la palabra en dos: «sur» te dice si es arriba o abajo y «occidente» si es derecha o izquierda. Junta las dos.' }], pistas: ['Primero decide: ¿arriba o abajo de la plaza?', 'Luego decide el lado: el occidente es por donde se oculta el Sol.'] },
      10: q('En un mapa ves una estrella junto a una ciudad. ¿Cómo sabes qué significa?', [
        no('Siempre significa algo bonito', 'Adivinar engaña. Cada mapa elige sus dibujitos. ¿Dónde los explica?'),
        si('Leyendo el cuadro de convenciones'),
        no('Por el título del mapa', 'El título dice el tema general, no qué es cada dibujito.'),
      ], 'Las convenciones son el idioma del mapa.'),
      12: {
        antes: [{ elige: 'Escala: 1 cm = 40 km. Entre dos ciudades mides 7 cm. ¿Qué distancia real hay?', opciones: [
          no('47 km', 'Sumar mezcla centímetros con kilómetros. ¿Cuántas veces se repite el 40?'),
          si('280 km'),
          no('Unos 6 km', 'Dividir haría las distancias más chiquitas que el mapa. ¿El país real es más pequeño que el papel?'),
        ], bien: 'Veamos la escala tramo a tramo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en baldosas: si cada baldosa del piso mide 40 cm y caminas 7 baldosas, recorriste siete veces 40. La escala es igual, pero en kilómetros.' }],
      },
      14: q('Te preguntan «¿qué tan lejos queda el puerto?». ¿Qué ayuda del mapa usas?', [
        no('Las convenciones', 'Ellas te dicen qué es cada símbolo, no cuánto mide un camino.'),
        si('La escala'),
        no('La rosa de los vientos', 'La rosa te dice hacia dónde, no a cuánto.'),
      ], 'Cuatro ayudas, en orden.'),
      16: q('¿En cuáles mares tiene costa Colombia?', [
        no('Solo en el Caribe', 'Mira el occidente del país, donde está el Chocó. ¿Llega al mar?'),
        si('En el Caribe y en el Pacífico'),
        no('En el Atlántico y en el Índico', 'El océano Índico queda al otro lado del mundo. Busca los mares que tocan a Colombia.'),
      ], 'Mira a Colombia en Suramérica.'),
      18: {
        antes: [{ elige: '¿Con cuántos países limita Colombia por tierra?', opciones: [
          no('Tres', 'Cuenta otra vez por todos los lados: también hay vecinos en el noroccidente y en el suroriente.'),
          si('Cinco'),
          no('Siete', 'Algunos países de Suramérica quedan lejos y no tocan a Colombia. Cuenta solo los que comparten borde.'),
        ], bien: 'Vamos uno por uno.' }],
        despues: [{ vamos: 18, otra: 'Piensa en tu casa: los vecinos son los que tocan tu pared, no todos los del barrio. Colombia tiene dos mares a los lados y cinco paredes con otros países.' }],
      },
      20: q('La Amazonía y el departamento del Meta. ¿Son la misma clase de división?', [
        no('Sí, las dos son departamentos', 'Una se reconoce por la selva y el clima. ¿Tiene gobernador la selva?'),
        si('No: una es región natural y otro es división para gobernar'),
        no('Sí, las dos son regiones naturales', 'El Meta tiene gobernador y capital, Villavicencio. ¿Eso lo marca la naturaleza?'),
      ], 'Hay dos maneras de partir un país.'),
      22: q('¿Cuántas regiones naturales tiene Colombia?', [
        no('Cinco', 'Te falta una que no está en el continente: está en el mar Caribe.'),
        si('Seis'),
        no('Treinta y dos', 'Ese número es de los departamentos, la otra manera de dividir.'),
      ], 'Recorramos las regiones.'),
      23: { pistas: ['Brasil queda al suroriente de Colombia: mira los departamentos de esa esquina.', 'Busca los que tocan la frontera con Brasil, desde la selva hasta el río Amazonas.'] },
      24: q('Texto: «El pueblo queda junto al río y la gente viaja en lancha». Frase: «el río sirve para transportarse». ¿Cómo lo sabemos?', [
        no('Está escrito tal cual', 'Busca esa frase exacta en el texto. ¿Aparece?'),
        si('Se deduce de unir río y lanchas'),
        no('No está: hay que inventarlo', 'Sí hay de dónde sacarlo. Junta los dos datos del texto.'),
      ], 'Escrito, deducido o inventado.'),
      26: q('El texto dice: «En el Llano **casi siempre** hace calor». Frase: «En el Llano siempre hace calor». ¿Dicen lo mismo?', [
        no('Sí, es casi igual', 'Una palabra de diferencia puede cambiarlo todo. ¿«Casi» deja excepciones?'),
        si('No: borró el «casi» y exagera'),
        no('Sí, porque en el Llano hace calor', 'Que sea cierto en la vida no basta. Compara palabra por palabra con el texto.'),
      ], 'Ojo con esas palabritas.'),
      28: q('Leticia está abajo y a la derecha de Bogotá en el mapa. Mirando desde Bogotá, ¿dónde queda?', [
        no('Al suroccidente', 'Abajo es sur, bien. ¿Pero la derecha es occidente?'),
        si('Al suroriente'),
        no('Al sur, sin más', 'También se corrió hacia un lado. Combina las dos direcciones.'),
      ], 'Todo depende de desde dónde miras.'),
      30: q('Escala 1 cm = 50 km. Mides 3 cm. Alguien responde «53 km». ¿Qué error cometió?', [
        no('Ninguno, está bien', 'Haz la prueba: ¿3 tramos de 50 km dan solo 53?'),
        si('Sumó en vez de multiplicar'),
        no('Se equivocó de norte', 'El norte no tiene que ver con medir. Revisa la operación que hizo.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('Escala 1 cm = 20 km. Dos pueblos están a 6 cm en el mapa. ¿Qué distancia real hay?', [
        no('26 km', 'Ese es el error más común: sumar. ¿Cuántas veces se repite el 20?'),
        si('120 km'),
        no('600 km', 'Usaste 100 en vez de 20. Revisa cuánto vale cada centímetro.'),
      ], 'Así lo pregunta el examen.'),
      34: { antes: [{ solo: 'cero', di: 'Con decimales es igual: 2.4 cm son dos centímetros y cuatro décimas. Multiplica por lo que vale cada centímetro.' }] },
    },
    final: { elige: 'Para cerrar: escala 1 cm = 10 km. Un pueblo está 5 cm arriba y a la izquierda de otro. ¿Dónde queda y a qué distancia?', opciones: [
      no('Al nororiente, a 15 km', 'Revisa dos cosas: el lado izquierdo y la operación con la escala.'),
      si('Al noroccidente, a 50 km'),
      no('Al suroccidente, a 50 km', 'La distancia está bien. ¿Arriba es sur?'),
    ], bien: 'Norte, lados y escala: ya lees un mapa completo.' },
    nota: 'La escala da la distancia en línea recta; por carretera suele ser más largo. El norte casi siempre va arriba, pero hay mapas que lo ponen de otra manera: por eso se mira la rosa.',
  };
})();
