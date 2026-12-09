// Clase con tutor de icf-cn-herencia-1 (genes y alelos, dominante y recesivo, cuadro de Punnett, dominancia incompleta,
// codominancia, herencia ligada al X, cruce de prueba). Errores previos reales: «dominante es lo más común», «en 4 hijos sale 1 exacto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-1'] = {
    saludo: 'Hoy vas a entender por qué te pareces a tu familia, cómo dos papás de ojos oscuros pueden tener un hijo de ojos claros y por qué el daltonismo es más común en hombres. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tienes 46 cromosomas. ¿De dónde salieron?', [
        no('Todos de tu madre, que te llevó adentro', 'Si fuera así, no te parecerías en nada a tu padre. ¿Te pareces?'),
        si('La mitad de tu madre y la mitad de tu padre'),
        no('Se formaron solos en tu cuerpo', 'Tus instrucciones tenían que venir de algún lado antes de que existieras.'),
      ], 'Vamos de lo grande a lo pequeño.'),
      3: q('La receta del color de los ojos viene en dos copias. ¿Tienen que ser iguales las dos?', [
        no('Sí, siempre son idénticas', 'Una vino de tu papá y otra de tu mamá. ¿Ellos tienen las mismas recetas?'),
        si('No, pueden ser versiones distintas'),
        no('No: una es del ojo izquierdo y otra del derecho', 'Las dos copias trabajan para los dos ojos. Lo que cambia es de quién vino cada una.'),
      ], 'Mira cómo llegan.'),
      5: q('En el tomate, una receta fabrica pigmento rojo y la otra está dañada. Una mata tiene una de cada una. ¿De qué color salen sus tomates?', [
        no('Amarillos, porque una está dañada', 'La receta dañada no fabrica nada, pero la otra sí funciona. ¿Alcanza con una?'),
        si('Rojos'),
        no('Naranjas, mezcla de los dos', 'No hay pigmento amarillo que mezclar: la dañada simplemente no hace nada.'),
      ], 'Mira cuál se nota.'),
      6: { pistas: ['Mientras quede una receta buena, se fabrica pigmento.'] },
      7: q('Una mata Cc y una CC dan tomates del mismo color. ¿Tienen las mismas letras?', [
        no('Sí, porque se ven iguales', 'Verse igual no es tener las mismas letras. Compáralas una por una.'),
        si('No, aunque se vean igual'),
        no('No, y por eso se ven distintas', 'Mira los tomates: ¿se ven distintos de verdad?'),
      ], 'Las letras y lo que se ve tienen nombres distintos.'),
      9: q('Una persona tiene dos alelos iguales, cc. ¿Es homocigota o heterocigota?', [
        no('Heterocigota, porque son recesivos', 'Esas palabras no hablan de dominante o recesivo. Hablan de si las dos copias coinciden.'),
        si('Homocigota'),
        no('Ninguna: eso solo aplica a los dominantes', 'Aplica a cualquier par. Fíjate solo si las dos letras son iguales o distintas.'),
      ], 'Dos palabras largas para una idea corta.'),
      10: { antes: [{ solo: 'cero', di: 'Homo quiere decir igual y hetero quiere decir diferente. Mira solo si las dos letras coinciden.' }] },
      11: {
        antes: [{ elige: 'Se cruzan dos maíces Pp. El morado (P) domina. ¿Qué parte de los hijos sale amarilla?', opciones: [
          no('Ninguno: los papás son morados', 'Cada papá esconde una p. ¿Qué pasa si los dos la entregan al mismo hijo?'),
          no('La mitad', 'La mitad sale con otro cruce. Aquí arma las cuatro combinaciones y cuenta las que no tienen P.'),
          si('Uno de cada cuatro'),
        ], bien: 'Ármalo en orden.' }],
        despues: [{ vamos: 11, otra: 'Es como lanzar dos monedas: cara-cara, cara-sello, sello-cara y sello-sello. Solo una de las cuatro trae dos sellos.' }],
      },
      12: q('Ahora se cruza un maíz Pp con uno pp. ¿Qué parte de los hijos sale amarilla?', [
        no('Uno de cada cuatro', 'Eso era con dos Pp. Ahora uno de los papás solo puede dar p.'),
        si('La mitad'),
        no('Todos', 'El papá Pp también puede dar P. ¿Ningún hijo la recibe?'),
      ], 'Llénalo igual que antes.'),
      13: { antes: [{ solo: 'cero', di: 'Para que todos salgan iguales, cada papá tiene que poder dar un solo tipo de alelo.' }] },
      14: q('Padre Bb y madre Bb. ¿Cuántas casillas tiene el cuadro?', [
        no('Dos, una por cada papá', 'Cada papá tiene dos opciones. Hay que juntar cada opción de uno con cada opción del otro.'),
        si('Cuatro'),
        no('Ocho, sumando todas las letras', 'Las casillas no son letras sueltas: son parejas, una letra de cada papá.'),
      ], 'Mira cómo se llena.'),
      15: { pistas: ['Uno da R o r; el otro, solo r.'] },
      16: { pistas: ['Para que aparezca lo recesivo, los dos tienen que poder dar la letra pequeña.', 'Y para que sea solo 1 de 4, los dos tienen que poder dar también la grande.'] },
      17: {
        antes: [{ elige: 'Dos papás Aa tienen cuatro hijos. ¿Cuántos salen con el rasgo recesivo?', opciones: [
          no('Exactamente uno', 'Uno de cuatro es lo que se espera en promedio. Con una moneda, ¿cuatro lanzamientos dan siempre dos caras?'),
          si('No se sabe: puede ser cualquier número'),
          no('Ninguno, porque los papás no lo muestran', 'Los dos esconden una a. Cada hijo puede recibirla de los dos.'),
        ], bien: 'Mira qué pasa con muchos nacimientos.' }],
        despues: [{ vamos: 17, otra: 'Si lanzas un dado seis veces, quizá no sale ningún seis. Si lo lanzas seiscientas, salen cerca de cien. La probabilidad se nota en lo grande.' }],
      },
      18: { pistas: ['La cuarta parte son recesivos y el resto dominantes.'] },
      19: q('Una flor roja RR se cruza con una blanca BB y ningún color domina. ¿Cómo salen las hijas?', [
        no('Rojas, porque el rojo es más fuerte', 'Aquí ningún alelo tapa al otro. ¿Qué pasa si los dos se notan a medias?'),
        no('La mitad rojas y la mitad blancas', 'Cada mamá da un solo tipo de alelo: todas las hijas tienen la misma pareja.'),
        si('Todas rosadas'),
      ], 'No siempre uno tapa al otro.'),
      20: { pistas: ['Para que salgan los tres colores, cada mamá tiene que poder dar los dos alelos.'] },
      21: q('Una persona hereda el alelo A de un papá y el B del otro. ¿Qué grupo de sangre tiene?', [
        no('A, porque A va primero', 'El orden del abecedario no decide nada. ¿Cuál de los dos tapa al otro?'),
        no('Una mezcla intermedia', 'Aquí no se mezclan: cada alelo pone su propia marca completa.'),
        si('AB'),
      ], 'Los dos se muestran completos.'),
      22: { pistas: ['A y B siempre se notan.', 'O solo se nota cuando está solo con otra O.'] },
      23: q('¿Quién decide si un bebé es niño o niña?', [
        no('La madre', 'Todos los óvulos llevan el mismo cromosoma sexual. ¿Puede ella cambiar algo?'),
        si('El espermatozoide del padre'),
        no('Los dos por igual', 'Uno de los dos siempre aporta lo mismo. Busca cuál reparte dos tipos.'),
      ], 'Mira los cromosomas sexuales.'),
      24: { pistas: ['La madre no tiene Y para dar.'] },
      25: {
        antes: [{ elige: 'El gen para distinguir colores está en el cromosoma X. ¿Por qué el daltonismo es más común en hombres?', opciones: [
          no('Porque los hombres se fijan menos en los colores', 'No es de costumbre: es de cromosomas. ¿Cuántos X tiene un hombre?'),
          si('Porque tienen un solo X, sin otra copia que tape'),
          no('Porque el cromosoma Y lo causa', 'El Y es pequeño y no lleva ese gen. El problema está en lo que le falta.'),
        ], bien: 'Mira a la portadora.' }],
        despues: [{ vamos: 25, otra: 'Es como llevar una llanta pinchada: si el carro trae repuesto, sigue andando; si no lo trae, se queda varado. Las mujeres traen repuesto.' }],
      },
      26: q('Madre portadora y padre que ve bien. ¿Pueden tener una hija daltónica?', [
        no('Sí, la mitad de las hijas', 'Cada hija recibe el X del padre. ¿Ese X trae el alelo bueno o el dañado?'),
        si('No'),
        no('Sí, todas', 'La madre esconde el alelo en uno solo de sus X. Y el padre ve bien.'),
      ], 'Mira hijas e hijos por separado.'),
      27: { antes: [{ solo: 'cero', di: 'Una hija recibe un X de cada uno. Para ser daltónica, los dos X que recibe tienen que traer d.' }] },
      28: {
        antes: [{ elige: 'Un conejo negro puede ser NN o Nn. ¿Cómo averiguas cuál es?', opciones: [
          no('Mirándolo bien de cerca', 'Por fuera los dos se ven iguales. Lo escondido solo se ve en sus crías.'),
          no('Cruzándolo con otro negro', 'Si el otro negro también es NN, nunca saldría una cría blanca. No aclara nada.'),
          si('Cruzándolo con uno blanco, nn'),
        ], bien: 'Mira el truco.' }],
        despues: [{ vamos: 28, otra: 'Es como probar si una caja trae una sorpresa escondida: si la abres junto a una caja vacía, cualquier cosa que aparezca vino de la primera.' }],
      },
      29: { pistas: ['Cada enana es tt: recibió una t de cada planta.'] },
      31: q('Tener seis dedos es un rasgo dominante. ¿Entonces es lo más común?', [
        no('Sí, lo dominante es lo que más gente tiene', 'Piensa cuánta gente conoces con seis dedos. ¿Dominante habla de cuántos lo tienen?'),
        si('No: dominante no quiere decir frecuente'),
        no('Sí, pero solo en algunos países', 'No depende del país. Dominante dice otra cosa: qué pasa con una sola copia.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      32: { pistas: ['Piensa qué significa «dominante».', 'Y qué puede entregar un papá Aa.'] },
      33: q('Dos moscas de alas largas tienen 300 hijas de alas largas y 100 de alas cortas. ¿Qué son los padres?', [
        no('AA y aa', 'Con esos padres, todas las hijas serían Aa y largas. ¿De dónde salen las cortas?'),
        si('Aa y Aa'),
        no('Los dos AA', 'Si ninguno tiene a, ninguna hija puede ser corta.'),
      ], 'Saca tu cuenta antes de leer opciones.'),
      34: { pistas: ['Con pocas crías, el azar pesa mucho.', 'Desconfía de las opciones que dicen «con total seguridad».'] },
      35: { antes: [{ solo: 'cero', di: 'La cría blanca es nn: cada letra n tuvo que venir de un papá distinto.' }] },
    },
    final: { elige: 'Para cerrar: dos papás de ojos oscuros (dominante) tienen un hijo de ojos claros (recesivo). ¿Cómo es posible?', opciones: [
      no('No es posible: tiene que ser adoptado', 'Recuerda las moscas de alas largas que tuvieron hijas cortas. ¿Qué escondían los padres?'),
      si('Los dos esconden un alelo de ojos claros'),
      no('El hijo cambió su gen al crecer', 'Los alelos se heredan al nacer, no cambian con los años.'),
    ], bien: 'Dos alelos, uno de cada papá, y un cuadro para contar: ya lees la herencia.' },
    nota: 'El color de los ojos real depende de varios genes; aquí se usa como si fuera uno solo para entender la idea. Las proporciones son lo esperado en promedio.',
  };
})();
