// Preicfes · Ciencias Naturales · mundo 9 «Reacciones y Cantidades» (spec 2026-11-25-preicfes-estructura). Textos y datos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, S, sol, err, opc, guion } = ICF;

  const FRASCO = {
    id: 'icf-frasco-cerrado', title: 'El frasco que no cambió de peso',
    ficha: { autor: 'Club de ciencias', fuente: 'Cuaderno de laboratorio', fecha: 'Marzo de 2026' },
    paras: [
      'En un cambio físico, la sustancia sigue siendo la misma: el hielo derretido es agua. En un cambio químico, o reacción, unas sustancias se convierten en otras con propiedades distintas. Las que se gastan se llaman reactivos; las que aparecen, productos.',
      'Hay señales que hacen sospechar una reacción: sale un gas, cambia el color, aparece un sólido en un líquido, se libera o se absorbe calor. Son pistas, no pruebas. El agua que hierve también suelta burbujas, y no es una reacción: el vapor sigue siendo agua.',
      'El club quemó un trozo de madera en una balanza. La masa bajó de 50 a 4 gramos y alguien dijo que el resto se había destruido. Después echaron vinagre y bicarbonato en un frasco con tapa. Salió gas y, sin embargo, la balanza marcó lo mismo antes y después. Cuando abrieron la tapa, la masa bajó.',
      'La explicación es que en una reacción los átomos no se crean ni se destruyen: se sueltan de unos y se unen a otros. Por eso la masa total se conserva. La madera parecía perder masa porque los gases se iban; y con un clavo ocurre lo contrario: al oxidarse pesa más, porque se le unen átomos de oxígeno del aire.',
      'Una ecuación química cuenta esa historia. A la izquierda de la flecha van los reactivos; a la derecha, los productos. Debe haber los mismos átomos de cada clase en los dos lados. Para lograrlo se cambian los coeficientes, que dicen cuántas moléculas hay; nunca los subíndices, porque eso cambiaría la sustancia: el agua es H₂O y el agua oxigenada, H₂O₂.',
      'Las reacciones pueden clasificarse. En una síntesis, varias sustancias forman una sola. En una descomposición, una sola da varias. En una combustión, una sustancia se une con oxígeno y libera energía en forma de calor y luz. Si la reacción libera calor es exotérmica; si lo absorbe, endotérmica. Encender una estufa es lo primero; la compresa que se enfría al golpearla, lo segundo. Las plantas también absorben energía, la del Sol, para formar azúcar.',
    ],
  };
  const l1 = leccion('icf-cn-reacciones-1', 'Reacciones y conservación', guion(
    ['Físico o químico', 'En una reacción aparecen sustancias nuevas.'],
    ['La masa se conserva', 'Los átomos no se crean ni se destruyen: se reacomodan.'],
    ['Balancear', 'Se cambian los coeficientes, nunca los subíndices.'],
    ['Clases', 'Síntesis, descomposición y combustión; exotérmica o endotérmica.']), [
    x('reacciones-misma-o-nueva', 'En la cocina pasan cuatro cosas. Lleva la ficha de cada una a **la misma** sustancia o a una sustancia **nueva**, según lo que queda al final.', { casos: [
      { t: 'Agua que hierve', s: 'salen burbujas', fin: 'el vapor sigue siendo agua', n: 0, burb: 1 },
      { t: 'Leche que se agria', s: 'cambian el sabor y el olor', fin: 'apareció un ácido que no estaba', n: 1 },
      { t: 'Sal en la sopa', s: 'deja de verse', fin: 'la sal sigue ahí, disuelta', n: 0 },
      { t: 'Fósforo que arde', s: 'da luz y calor', fin: 'humo y ceniza: sustancias nuevas', n: 1 }] },
      'Hervir y disolver no cambian la sustancia: son cambios físicos. Al agriarse la leche y al arder el fósforo aparecen sustancias que antes no estaban: son reacciones.', 'Las burbujas, el color o el calor son solo pistas. Pregunta en cada caso si al final hay algo que antes no existía.'),
    x('reacciones-cuenta-atomos', 'Sobre la mesa debe haber exactamente **4 átomos de carbono** y **18 átomos de hidrógeno**. Pon moléculas de etano, $C_2H_6$, y de agua, $H_2O$, hasta lograrlo.', { mols: [{ f: 'C₂H₆', at: [['C', 2], ['H', 6]] }, { f: 'H₂O', at: [['H', 2], ['O', 1]] }], meta: { C: 4, H: 18 }, max: 6, sol: { a: 2, b: 3 } },
      'El carbono solo está en el etano: $2 \\cdot 2 = 4$. Esas dos moléculas ya traen $2 \\cdot 6 = 12$ hidrógenos; los 6 que faltan los ponen tres aguas: $3 \\cdot 2 = 6$.', 'Empieza por el átomo que está en una sola sustancia; después mira cuántos hidrógenos te faltan todavía.'),
    x('reacciones-balanza-atomos', 'El amoníaco de los abonos se fabrica con nitrógeno e hidrógeno: $N_2 + H_2 \\to NH_3$. Mueve cuántas moléculas hay de cada una, con los números **más pequeños**, y suelta la balanza.', { izq: [['N₂', [['N', 2]]], ['H₂', [['H', 2]]]], der: [['NH₃', [['N', 1], ['H', 3]]]], sol: [1, 3, 2], max: 6, masa: { N: 14, H: 1 } },
      'Dos nitrógenos piden 2 de $NH_3$; eso son 6 hidrógenos, o sea 3 de $H_2$: $N_2 + 3H_2 \\to 2NH_3$.', 'Cuadra primero el nitrógeno; luego cuenta cuántos hidrógenos quedaron a la derecha y consíguelos a la izquierda.'),
    x('reacciones-humo-pesa', 'Un leño de **40 g** arde en la chimenea. Para arder tomó **52 g** de oxígeno del aire y dejó apenas **2 g** de ceniza. Sube la barra hasta la masa de los **gases** que se fueron por la chimenea.', { a: ['madera', 40], b: ['oxígeno', 52], c: ['ceniza', 2], max: 120, paso: 2 },
      'Entran $40 + 52 = 92$ g. Si quedan 2 g de ceniza, los gases se llevaron $92 - 2 = 90$ g: más de lo que pesaba el leño, porque cargan el oxígeno que se unió.', 'La masa no se destruye: todo lo que entró tiene que estar repartido entre lo que salió. No olvides lo que no se ve.'),
    x('reacciones-quemador-propano', 'El gas de pipeta es propano, $C_3H_8$. Al arder con oxígeno da dióxido de carbono y agua. Para **una** molécula de propano, pon cuántas de $O_2$ entran y cuántas de $CO_2$ y de $H_2O$ salen, y enciende.', { f: 'C₃H₈', C: 3, H: 8, max: [7, 5, 5] },
      'Tres carbonos: 3 de $CO_2$. Ocho hidrógenos: 4 de $H_2O$. Oxígenos a la derecha: $6 + 4 = 10$, que son 5 de $O_2$: $C_3H_8 + 5O_2 \\to 3CO_2 + 4H_2O$.', 'Deja el oxígeno para el final: primero decide los productos con el carbono y el hidrógeno del propano.'),
    x('reacciones-esquema-clase', 'El agua oxigenada del botiquín se parte sola, poco a poco, en agua y oxígeno, y el frasco se entibia. Arma el esquema: cuántas sustancias **entran**, cuántas **salen** y qué pasa con el **calor**.', { r: 1, p: 2, q: 1 },
      'Entra una sola sustancia y salen dos: es una descomposición. Y si el frasco se entibia es porque la reacción libera calor: es exotérmica.', 'Cuenta sustancias distintas antes y después, y piensa de dónde viene el calor que entibia el frasco.'),
    x('reacciones-balanza-despues', 'Lleva la aguja a lo que marcará la balanza **después** y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una pastilla efervescente cae en un vaso **destapado**. Todo junto pesaba **206 g** y en la reacción se forman **3 g** de gas. ¿Qué marcará la balanza al final?', nom: 'vaso destapado', antes: 206, cambia: -3, min: 196, max: 216 },
      { q: 'Otra pastilla igual cae en un frasco **con tapa**. Todo junto pesa **241 g** y se forman **3 g** de gas. ¿Qué marcará la balanza al final?', nom: 'frasco con tapa', antes: 241, cambia: 0, min: 231, max: 251, tapa: 1 },
      { q: 'Un clavo de hierro de **28 g** se oxida a la intemperie: se le unen **9 g** de oxígeno del aire. ¿Qué marcará la balanza con el clavo oxidado?', nom: 'clavo a la intemperie', antes: 28, cambia: 9, min: 20, max: 40, clavo: 1 }] },
      'Destapado, el gas se va: $206 - 3 = 203$ g. Con tapa nada sale: 241 g. Y el clavo gana el oxígeno que se le une: $28 + 9 = 37$ g.', 'En cada caso pregunta si algún átomo salió de lo que está sobre la balanza o si llegó alguno nuevo.'),
    sol('Balancea $CH_4 + O_2 \\to CO_2 + H_2O$ y cuenta los oxígenos.', ['El metano trae 4 hidrógenos: salen [[2]] moléculas de agua', 'A la derecha hay $2 + 2 =$ [[4]] oxígenos', 'Hacen falta [[2 moléculas]] de $O_2$'], ['3', '1', '4 moléculas'], '$CH_4 + 2O_2 \\to CO_2 + 2H_2O$.', 'Cuadra primero carbono e hidrógeno y deja el oxígeno para el final.'),
    err('Alguien balancea la reacción del hidrógeno con el oxígeno.', ['Se escribe $H_2 + O_2 \\to H_2O$', 'Falta un oxígeno a la derecha', 'Se cambia la fórmula: $H_2 + O_2 \\to H_2O_2$'], 2, ['Se cambian los coeficientes: $2H_2 + O_2 \\to 2H_2O$', 'Se quita un oxígeno: $H_2 + O \\to H_2O$', 'Se agrega un oxígeno suelto a la derecha'], '$H_2O_2$ es otra sustancia: el agua oxigenada. Los subíndices no se tocan.', '¿Sigue siendo agua lo que quedó a la derecha?'),
    opc('Una vela encendida dentro de un frasco sellado se apaga a los pocos segundos. Si se pesa el frasco completo antes y después, la masa:', ['Es la misma, porque nada entra ni sale', 'Disminuye, porque la vela se gastó', 'Aumenta, porque se forma humo', 'Disminuye, porque el oxígeno desaparece'], 0, 'Los átomos siguen dentro del frasco: la masa se conserva.', 'Piensa si algún átomo salió del frasco.'),
  ]);

  const RECETA = {
    id: 'icf-receta-moles', title: 'La receta de los átomos',
    ficha: { autor: 'Profesora de química', fuente: 'Hoja de clase', fecha: 'Abril de 2026' },
    paras: [
      'Para hacer un sándwich se necesitan dos panes y una tajada de queso. Con diez panes y cuatro tajadas salen cuatro sándwiches: se acaba el queso y sobran dos panes. El queso es lo que limita. En química pasa lo mismo, pero no se cuentan panes sino moléculas.',
      'Las moléculas son demasiado pequeñas para contarlas una por una. Por eso se cuentan por paquetes llamados moles. Un mol tiene 6.02 · 10²³ partículas, así como una docena tiene doce. Un mol de cualquier sustancia tiene el mismo número de partículas, pero no pesa lo mismo: una docena de huevos no pesa lo que una docena de sandías.',
      'La masa molar dice cuántos gramos pesa un mol. Se obtiene sumando las masas de los átomos: si el hidrógeno pesa 1 y el oxígeno 16, un mol de agua, H₂O, pesa 18 gramos. Con 36 gramos de agua se tienen dos moles.',
      'La ecuación balanceada es la receta. En N₂ + 3H₂ → 2NH₃, un mol de nitrógeno necesita tres moles de hidrógeno y produce dos de amoníaco. Los coeficientes dan proporciones entre moles, no entre gramos: un mol de nitrógeno pesa 28 gramos y tres de hidrógeno, apenas 6. Suman 34, que es justo lo que pesan los dos moles de amoníaco.',
      'El reactivo que se acaba primero se llama reactivo límite y decide cuánto producto sale. El otro queda en exceso. Si hay dos moles de nitrógeno y tres de hidrógeno, el hidrógeno alcanza solo para gastar un mol de nitrógeno: salen dos moles de amoníaco y sobra un mol de nitrógeno. El límite no es siempre el que pesa menos, ni el que tiene menos moles: depende de la receta.',
      'En la vida real casi nunca sale todo lo calculado. Parte se pierde, parte no reacciona. El rendimiento compara lo que se obtuvo con lo que se esperaba: si se calculaban 20 gramos y salieron 15, fue del 75 %. Las fábricas gastan mucho dinero para subirlo unos pocos puntos.',
    ],
  };
  const l2 = leccion('icf-cn-reacciones-2', 'Estequiometría', guion(
    ['El mol', 'Un paquete de partículas, como la docena.'],
    ['La receta', 'Los coeficientes dan proporciones entre moles.'],
    ['El que limita', 'El reactivo que se acaba primero decide cuánto sale.'],
    ['Rendimiento', 'Lo que se obtuvo comparado con lo que se esperaba.']), [
    x('reacciones-masa-molar', 'El alcohol del botiquín es etanol, $C_2H_6O$. Con **C = 12**, **H = 1** y **O = 16**, pon en el otro plato las pesas que equilibran **un mol** de etanol.', { f: 'C₂H₆O', nom: 'etanol', at: [['C', 2], ['H', 6], ['O', 1]], m: { C: 12, H: 1, O: 16 }, min: 20, max: 80 },
      'Dos carbonos, seis hidrógenos y un oxígeno: $2 \\cdot 12 + 6 \\cdot 1 + 16 = 46$ g. Eso pesa un mol de etanol.', 'Cada átomo de la fórmula aporta su masa: el subíndice dice cuántas veces hay que contarla.'),
    x('reacciones-gramos-moles', 'En el frasco hay **252 g** de bicarbonato de sodio, $NaHCO_3$ (**Na = 23, H = 1, C = 12, O = 16**). Arma cuánto pesa **un mol** y cuántos moles hay en el frasco, y lanza la cuchara.', { f: 'NaHCO₃', nom: 'bicarbonato', at: [['Na', 1], ['H', 1], ['C', 1], ['O', 3]], m: { Na: 23, H: 1, C: 12, O: 16 }, g: 252, mmin: 60, mmax: 100, nmax: 8 },
      'Un mol pesa $23 + 1 + 12 + 3 \\cdot 16 = 84$ g. En 252 g caben $252 \\div 84 = 3$ paquetes: hay 3 moles.', 'Son dos pasos: primero cuánto pesa un paquete de un mol (ojo con los tres oxígenos) y luego cuántos paquetes caben.'),
    x('reacciones-receta-oxido', 'El hierro se oxida según $4Fe + 3O_2 \\to 2Fe_2O_3$. Una reja tiene **12 moles** de hierro que se oxidan por completo. Sube las barras: los moles de $O_2$ que se gastan y los de $Fe_2O_3$ que se forman.', { eq: '4Fe + 3O₂ → 2Fe₂O₃', co: [4, 3, 2], hay: 12, nom: ['Fe', 'O₂', 'Fe₂O₃'], max: 14 },
      'En 12 de hierro la receta cabe $12 \\div 4 = 3$ veces: se gastan $3 \\cdot 3 = 9$ moles de $O_2$ y se forman $3 \\cdot 2 = 6$ de $Fe_2O_3$.', 'Los coeficientes son una receta: averigua cuántas veces se repite con el hierro que hay.'),
    x('reacciones-limite-tanques', 'En una fábrica se usa $2SO_2 + O_2 \\to 2SO_3$. Al reactor entran **10 moles** de $SO_2$ y **7 moles** de $O_2$. Predice cuánto $SO_3$ sale y cuánto sobra de cada reactivo, y enciende el reactor.', { eq: '2SO₂ + O₂ → 2SO₃', co: [2, 1, 2], hay: [10, 7], nom: ['SO₂', 'O₂', 'SO₃'], pmax: 14 },
      'El $SO_2$ alcanza para $10 \\div 2 = 5$ recetas y el $O_2$ para 7: limita el $SO_2$, aunque haya más moles de él. Salen $5 \\cdot 2 = 10$ de $SO_3$ y sobran $7 - 5 = 2$ de $O_2$.', 'No mires cuál tiene menos moles: mira cuántas recetas completas permite cada reactivo por separado.'),
    x('reacciones-electrolisis-gramos', 'Con corriente eléctrica el agua se parte: $2H_2O \\to 2H_2 + O_2$. Se descomponen **72 g** de agua (**H = 1, O = 16**). Arma la cadena: los moles de agua y los gramos de cada gas que salen.', { eq: '2H₂O → 2H₂ + O₂', g: 72, mm: 18, m: { H: 1, O: 16 }, nmax: 8, gmax: 80, paso: 4 },
      'Un mol de agua pesa 18 g: $72 \\div 18 = 4$ moles. La receta da 4 moles de $H_2$ ($4 \\cdot 2 = 8$ g) y 2 de $O_2$ ($2 \\cdot 32 = 64$ g). Y $8 + 64 = 72$: la masa se conserva.', 'La receta habla en moles, no en gramos: pasa el agua a moles, usa los coeficientes y solo al final vuelve a gramos.'),
    x('reacciones-rendimiento-medidor', 'Se queman **3 moles** de magnesio: $2Mg + O_2 \\to 2MgO$. Si todo saliera perfecto se formarían 3 moles de $MgO$ (**Mg = 24, O = 16**), pero en el crisol solo quedaron **102 g**. Gira la aguja hasta el rendimiento.', { eq: '2Mg + O₂ → 2MgO', masas: 'Mg = 24 · O = 16', mol: 3, mm: 40, sale: 102 },
      'Un mol de $MgO$ pesa $24 + 16 = 40$ g: se esperaban $3 \\cdot 40 = 120$ g. Salieron 102: $102 \\div 120 = 0.85$, un rendimiento del 85 %.', 'Antes de comparar hay que saber cuántos gramos prometía la receta: pasa esos moles de producto a gramos.'),
    x('reacciones-llena-receta', 'Lleva el contador a las moléculas de **producto** que saldrán y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Para $N_2 + 3H_2 \\to 2NH_3$ hay **5** moléculas de $N_2$ y **9** de $H_2$. ¿Cuántas de $NH_3$ salen?', eq: 'N₂ + 3H₂ → 2NH₃', co: [1, 3, 2], hay: [5, 9], nom: ['N₂', 'H₂', 'NH₃'], at: [[['N', 2]], [['H', 2]], [['N', 1], ['H', 3]]] },
      { q: 'Para $2H_2 + O_2 \\to 2H_2O$ hay **10** moléculas de $H_2$ y **4** de $O_2$. ¿Cuántas de $H_2O$ salen?', eq: '2H₂ + O₂ → 2H₂O', co: [2, 1, 2], hay: [10, 4], nom: ['H₂', 'O₂', 'H₂O'], at: [[['H', 2]], [['O', 2]], [['O', 1], ['H', 2]]] },
      { q: 'Para $CH_4 + 2O_2 \\to CO_2 + 2H_2O$ hay **4** moléculas de $CH_4$ y **6** de $O_2$. ¿Cuántas de $CO_2$ salen?', eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', co: [1, 2, 1], hay: [4, 6], nom: ['CH₄', 'O₂', 'CO₂'], at: [[['C', 1], ['H', 4]], [['O', 2]], [['C', 1], ['O', 2]]] }] },
      'El hidrógeno da solo 3 recetas: 6 de $NH_3$. El oxígeno da 4 recetas: 8 de agua. Y 6 de $O_2$ alcanzan para 3 recetas: 3 de $CO_2$.', 'Divide lo que hay de cada reactivo entre lo que pide la receta: manda el que alcance para menos.'),
    sol('En $2H_2 + O_2 \\to 2H_2O$ se tienen 8 moles de $H_2$ y 3 de $O_2$. ¿Cuántos moles de agua salen?', ['El hidrógeno alcanza para $8 \\div 2 =$ [[4]] recetas', 'El oxígeno alcanza para [[3]] recetas: es el límite', 'Salen $3 \\cdot 2 =$ [[6]] moles de agua'], ['8', '2', '11'], 'El oxígeno limita: 3 recetas de 2 moles de agua.', 'Cuenta cuántas recetas permite cada reactivo.'),
    err('Se tienen 10 moles de A y 6 de B para la receta $2A + B \\to C$. Alguien busca el límite.', ['Para 6 de B harían falta 12 de A', 'Solo hay 10 de A', 'B tiene menos moles: B es el límite'], 2, ['No alcanza A para todo B: A es el límite', 'Como hay más A, sobra A', 'Los dos se acaban a la vez'], 'A alcanza para 5 recetas y B, para 6: limita A, aunque tenga más moles.', '¿Cuántas recetas permite cada uno?'),
    opc('Si en $C + O_2 \\to CO_2$ se queman 36 g de carbono (C = 12, O = 16), la masa de $CO_2$ que se produce es:', ['36 g', '44 g', '96 g', '132 g'], 3, '36 g son 3 moles: 3 moles de $CO_2$ pesan $3 \\cdot 44 = 132$ g.', 'Pasa los gramos de carbono a moles.'),
  ]);

  const PH = {
    id: 'icf-repollo', title: 'El repollo que cambia de color',
    ficha: { autor: 'Club de ciencias', fuente: 'Feria escolar', fecha: 'Mayo de 2026' },
    paras: [
      'El jugo del repollo morado cambia de color según lo que se le eche. Con limón se vuelve rojo; con agua pura queda morado; con jabón, verde. Una sustancia que hace eso se llama indicador.',
      'Los ácidos, como el limón o el vinagre, liberan iones de hidrógeno, H⁺, cuando están en agua. Las bases, como el jabón o la leche de magnesia, liberan iones OH⁻ o atrapan los H⁺. Los ácidos suaves saben agrios y las bases se sienten jabonosas, pero probar o tocar una sustancia desconocida es peligroso: los ácidos y las bases fuertes queman.',
      'El pH mide qué tan ácida es una disolución. Va, por lo general, de 0 a 14: menos de 7 es ácida, 7 es neutra y más de 7 es básica. La escala no avanza de uno en uno, sino por diez: una disolución de pH 3 tiene diez veces más H⁺ que una de pH 4 y cien veces más que una de pH 5.',
      'El club midió varias cosas. El jugo de limón marcó 2; el café, 5; la leche, 6.5; la sangre ronda 7.4; el agua con jabón, 10; el blanqueador, 12. Al agregarle agua al jugo de limón, el pH subió hacia 7, pero por más agua que echaron nunca pasó de 7.',
      'Cuando un ácido y una base se mezclan en la proporción justa, se neutralizan: los H⁺ y los OH⁻ forman agua, y queda una sal. Por eso un antiácido, que es una base suave, alivia la acidez del estómago, y por eso se echa cal a los suelos muy ácidos. Si se echa base de más, la mezcla queda básica.',
      'El pH importa en todas partes. La sangre tiene sustancias que impiden que cambie mucho, porque con pocas décimas de más o de menos el cuerpo falla. La lluvia normal tiene pH cercano a 5.6, porque disuelve dióxido de carbono; la lluvia ácida, por gases de fábricas y carros, puede bajar de 4.5 y daña hojas, lagos y estatuas de mármol.',
    ],
  };
  const l3 = leccion('icf-cn-reacciones-3', 'Ácidos, bases y pH', guion(
    ['Ácidos y bases', 'Los ácidos liberan H⁺; las bases, OH⁻ o atrapan H⁺.'],
    ['La escala', 'Menos de 7 ácida, 7 neutra, más de 7 básica; cada paso es por 10.'],
    ['Neutralizar', 'Ácido y base en la proporción justa dan agua y sal.'],
    ['Diluir', 'Con agua, el pH se acerca a 7 sin pasarlo.']), [
    x('reacciones-repollo-tubos', 'A cuatro muestras desconocidas se les echó un indicador y tomaron el color que ves. Sube la ficha de cada tubo hasta **ácida**, **neutra** o **básica**.', { tubos: [{ ind: 'repollo', col: 'rojo', z: 0 }, { ind: 'repollo', col: 'verde', z: 2 }, { ind: 'repollo', col: 'morado', z: 1 }, { ind: 'tornasol', col: 'azul', z: 2 }] },
      'Con el repollo morado, rojo es ácido, morado es neutro y verde es básico. El tornasol solo tiene dos colores: rojo con ácido y azul con base.', 'Cada indicador tiene su propio código de colores: no leas el tornasol con los colores del repollo.'),
    x('reacciones-dieces-escala', 'La muestra A tiene pH **4**. La muestra B tiene **100 veces menos** H⁺ que A, y la muestra C tiene **1 000 veces más** H⁺ que A. Arrastra B y C a su lugar en la escala.', { a: 4, kb: 2, kc: -3 },
      'Cien son dos dieces y menos H⁺ es menos ácido: B sube a pH 6. Mil son tres dieces y más H⁺ es más ácido: C baja a pH 1.', 'Decide primero hacia qué lado se corre cada una y después cuenta cuántos dieces hay en cada número.'),
    x('reacciones-diluye-limon', 'El jugo de limón tiene pH **2**. Cada vez que el agua multiplica el volumen por **10**, quedan diez veces menos H⁺ en cada sorbo. Marca el pH al llevarlo a **100 veces** su volumen y el pH (redondeado) con **muchísima** agua más, y echa el agua.', { nom: 'jugo de limón', ph: 2, veces: 100 },
      'Cien veces son dos dieces: el pH sube dos pasos, hasta 4. Con muchísima agua sigue subiendo, pero se frena en 7: el agua es neutra y no puede volver básico a un ácido.', 'Diluir no es neutralizar: piensa qué pH tiene el agua sola y si el jugo puede pasar de ahí.'),
    x('reacciones-antiacido-justo', 'En el vaso hay ácido del estómago con **24 H⁺** de más. Cada cucharada de leche de magnesia trae **3** unidades de $Mg(OH)_2$, y cada unidad suelta los $OH^-$ que dice su fórmula. Pon las cucharadas que lo dejan justo **neutro** y lánzalas.', { h: 24, un: 3, oh: 2, max: 10, f: 'Mg(OH)₂' },
      'Cada $Mg(OH)_2$ suelta 2 $OH^-$: una cucharada trae $3 \\cdot 2 = 6$. Para emparejar 24 H⁺ hacen falta $24 \\div 6 = 4$ cucharadas; con más, sobraría base.', 'Un H⁺ se empareja con un solo OH⁻. Averigua cuántos OH⁻ lleva una cucharada antes de repartir.'),
    x('reacciones-acuario-ajusta', 'El agua de un acuario quedó en pH **9** y los peces la necesitan en **7**. Cada medida de un ácido o de una base mueve el pH **0.5**; el agua pura solo lo acerca a 7. Lleva la pinza a lo que vas a echar, pon cuántas medidas y lanza.', { ph: 9, meta: 7, paso: 0.5, max: 6, ops: ['agua', 'vinagre', 'bicarbonato'] },
      'Con pH 9 el agua está básica: se baja con un ácido suave, el vinagre. De 9 a 7 hay 2 puntos: $2 \\div 0.5 = 4$ medidas. El bicarbonato es una base y lo subiría; el agua no alcanza a llegar.', 'Mira de qué lado del 7 está el acuario: se corrige con lo contrario, y en la cantidad justa para no pasarse.'),
    x('reacciones-curva-neutraliza', 'En el vaso hay vinagre, de pH cercano a **2**. Se le va echando una base: hacen falta **24** mL para emparejar todos sus H⁺, y se echan **40** mL en total. Arma la curva: dónde da el **salto** y dónde **termina**.', { ph0: 2, justo: 24, total: 40 },
      'El pH casi no cambia hasta los 24 mL; ahí se acaban los H⁺ libres y salta. Los 16 mL de base que se echan después sobran: la mezcla termina básica.', 'Piensa qué pasa justo cuando se emparejan todos los H⁺ y qué pasa con la base que llega después.'),
    x('reacciones-sobra-ion', 'Lleva la ficha a cómo quedará la mezcla y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'En el vaso hay **9 H⁺** y caen **6 OH⁻**. ¿Cómo queda la mezcla?', h: 9, oh: 6 },
      { q: 'En el vaso hay **7 H⁺** y caen **7 OH⁻**. ¿Cómo queda la mezcla?', h: 7, oh: 7 },
      { q: 'En el vaso hay **5 H⁺** y caen **8 OH⁻**. ¿Cómo queda la mezcla?', h: 5, oh: 8 }] },
      'Cada OH⁻ se empareja con un H⁺ y forman agua. Si sobran H⁺ queda ácida; si no sobra ninguno, neutra; si sobran OH⁻, básica.', 'Empareja uno con uno y mira cuál de los dos iones se queda sin pareja al final.'),
    sol('Una muestra de pH 9 se lleva a pH 7. ¿Cómo cambia la cantidad de H⁺?', ['La muestra de pH 9 es [[básica]]', 'De 9 a 7 hay [[2]] pasos', 'La cantidad de H⁺ se multiplica por [[100]]'], ['ácida', '20', '16'], 'Cada paso hacia lo ácido multiplica por 10: $10 \\cdot 10 = 100$.', 'Recuerda: a menor pH, más H⁺.'),
    err('Alguien quiere subir el pH de un suelo de pH 4.', ['Un suelo de pH 4 es ácido', 'Para neutralizarlo hace falta una base', 'Se le echa vinagre, que tiene pH 3'], 2, ['Se le echa cal, que es una base', 'Se le echa jugo de limón, que tiene pH 2', 'Se le echa más tierra de pH 4'], 'El vinagre es un ácido y bajaría el pH: la cal lo sube.', '¿De qué lado de 7 está lo que se le echa?'),
    opc('La muestra P tiene pH 2 y la muestra Q, pH 4. Es correcto afirmar que:', ['Q es el doble de ácida que P', 'P es cien veces más ácida que Q', 'P es el doble de ácida que Q', 'Las dos son básicas'], 1, 'Dos pasos de pH: $10 \\cdot 10 = 100$ veces.', 'Cada paso de la escala es por diez.'),
  ]);

  const ARREPA = {
    id: 'icf-levadura', title: 'Por qué crece el pan',
    paras: [
      'Las levaduras son hongos diminutos que se alimentan del azúcar de la masa. Sin oxígeno, transforman cada molécula de azúcar en dos de alcohol y dos de dióxido de carbono. La ecuación es C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.',
      'El gas queda atrapado en la masa y la infla. Si la masa se deja en un recipiente abierto, pierde un poco de masa, porque parte del gas se escapa; en uno cerrado, la balanza no cambia.',
      'En el horno, el alcohol se evapora, las burbujas se agrandan con el calor y las levaduras mueren. La corteza se dora por otras reacciones entre azúcares y proteínas.',
      'Hay otra forma de inflar: el polvo de hornear. Trae bicarbonato, que es una base, y un ácido seco. Al mojarse reaccionan y sueltan dióxido de carbono. Con exceso de bicarbonato la torta queda con sabor a jabón.',
      'Una panadera pesó: con 180 gramos de azúcar, que es un mol, esperaba 88 gramos de dióxido de carbono, que son dos moles. Obtuvo 66, porque no toda el azúcar alcanzó a fermentar.',
    ],
  };
  const pl = (g, q, p, e, h) => play(g, q, { doc: ARREPA, ...p }, e, { hint: h });
  return mundo('icf-cn-reacciones', 'Reacciones y Cantidades', 'ciencias', [l1, l2, l3], [
    ['icf-cn-reacciones-1', 'En la fermentación aparecen sustancias nuevas.', pl('donde-buscar', '¿A qué párrafo vuelves para responder?', { cards: [['¿Qué produce la levadura?', [1]], ['¿Por qué cambia la masa en un recipiente abierto?', [2]], ['¿Cuánto gas se obtuvo?', [5]]] }, 'Los productos están en el 1, el recipiente en el 2 y lo obtenido en el 5.', 'Busca la palabra clave de cada pregunta.')],
    ['icf-cn-reacciones-1', 'Los átomos se conservan.', pl('lupa-evidencia', '¿Lo dice, se deduce o no lo dice?', { cards: [['Cada azúcar da dos moléculas de dióxido de carbono.', 0], ['En un recipiente cerrado el gas sigue adentro.', 1], ['En un recipiente abierto, una parte de los átomos de la mezcla pasa al aire.', 1], ['La levadura es de color café.', 2]] }, 'Las dos moléculas están escritas; lo del gas se deduce; el color no aparece.', 'Une el párrafo 2 con la conservación de la masa.')],
    ['icf-cn-reacciones-1', 'Evaporarse es un cambio físico.', opc('Según el texto, en el horno ocurren cambios físicos y químicos. Un cambio físico es:', ['El dorado de la corteza', 'La fermentación', 'La evaporación del alcohol', 'La reacción del bicarbonato'], 2, 'El alcohol evaporado sigue siendo alcohol.', 'Busca dónde no aparece una sustancia nueva.')],
    ['icf-cn-reacciones-2', 'Los coeficientes son la receta.', pl('caso-nuevo', 'La idea del texto, en otros casos', { principle: 'Se obtuvo menos producto del que permitía la receta.', cards: [['Se esperaban 40 g y salieron 30', true], ['Parte del reactivo no reaccionó', true], ['Salió justo lo calculado', false], ['Se pesó el frasco vacío', false]] }, '30 de 40 y lo que no reaccionó muestran un rendimiento menor; los otros no.', 'Busca casos en que salga menos de lo esperado.')],
    ['icf-cn-reacciones-2', 'La masa de los productos viene de los reactivos.', pl('intruso-excepto', 'La opción que no aparece en el texto', { ask: 'Del dióxido de carbono se dice todo esto, EXCEPTO:', cards: [['Infla la masa', [2]], ['También lo suelta el polvo de hornear', [4]], ['Se esperaban 88 gramos', [5]], ['Huele a limón', null]] }, 'Las tres primeras están en el 2, el 4 y el 5; la última no.', 'Busca cada una en su párrafo.')],
    ['icf-cn-reacciones-2', 'Rendimiento: obtenido sobre esperado.', opc('El rendimiento de la fermentación que midió la panadera fue del:', ['75 %', '22 %', '66 %', '133 %'], 0, 'Se divide lo obtenido: $66 \\div 88 = 0.75$.', 'Divide lo que obtuvo entre lo que esperaba.')],
    ['icf-cn-reacciones-3', 'Ácido y base reaccionan.', pl('resume-parrafo', 'Cada párrafo en una frase', { paras: [4, 3], options: ['Un ácido y una base sueltan el gas que infla.', 'El calor termina el trabajo.', 'El bicarbonato es un ácido.', 'El horno enfría la masa.'], key: [0, 1] }, 'El 4 habla del polvo de hornear; el 3, del horno; las otras dicen lo contrario.', 'El resumen no puede contradecir el párrafo.')],
    ['icf-cn-reacciones-3', 'Con base de más, la mezcla queda básica.', pl('mapa-del-texto', 'Ponle a cada párrafo lo que hace', { labels: ['presenta la reacción', 'explica qué pasa con la masa', 'cuenta lo que hace el horno', 'muestra otra forma de inflar', 'da una medición', 'compara panaderías'], key: [0, 1, 2, 3, 4] }, 'Reacción, masa, horno, otra forma y medición; no hay panaderías.', 'Mira qué agrega cada párrafo.')],
    ['icf-cn-reacciones-3', 'El sabor a jabón delata una base.', opc('La torta con exceso de bicarbonato sabe a jabón porque:', ['Quedó ácida', 'Se evaporó el alcohol', 'Murió la levadura', 'Quedó básica'], 3, 'El bicarbonato sobrante es una base.', 'Recuerda qué clase de sustancia es el bicarbonato.')],
  ]);
})());
