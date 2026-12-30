// Aritmética · «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): el mundo que vino de Álgebra,
// rehecho al estándar de los mundos propios. Conserva ids, títulos, videos y el id de su evaluación; cambian los ejercicios
// (ocho con escena por lección, el último en movimiento), las escenas de respaldo y las preguntas de la evaluación.
(() => {
  const { leccion, x, guion } = ARI;

  const l1 = leccion('alg-12', 'Razones: comparar dividiendo', guion(
    ['Comparar dividiendo', 'Una razón compara dos cantidades por cociente: 6 limones y 9 naranjas están en razón $6 : 9 = 2 : 3$, dos limones por cada tres naranjas.'],
    ['Parte con parte y parte con el todo', 'Si en un grupo hay 2 niñas por cada 3 niños, las niñas son 2 de cada 5: la razón con el todo suma las partes.'],
    ['La razón unitaria', 'El precio por unidad compara ofertas: 3 jugos por 4 500 pesos son 1 500 pesos cada uno.'],
    ['Escalas', 'En un mapa 1 cm : 20 km quiere decir que cada centímetro del papel son 20 km de verdad.'],
    ['La misma razón', 'Multiplicar o dividir las dos partes por el mismo número no cambia la razón: la mezcla sabe igual.']), [
    x('rz-receta-jugo', 'La receta de limonada de la tienda es **2 vasos de jugo por cada 5 de agua**. En la jarra grande ya hay **6 vasos de jugo**. Echa el agua para que sepa igual que la receta.', { a: 2, b: 5, ja: 6, max: 20 },
      '6 vasos de jugo son 3 veces los 2 de la receta ($6 \\div 2 = 3$); el agua también va 3 veces: $3 \\cdot 5 = 15$ vasos. La razón $6 : 15$ es la misma que $2 : 5$.',
      'Pregúntate cuántas veces cabe la receta en el jugo que ya hay. Lo que le pasa al jugo le pasa al agua.'),
    x('rz-parte-todo', 'En una canasta hay **6 mangos verdes** y **9 maduros**. Arrastra a cada renglón la razón **simplificada**.', {
      a: 6, b: 9, na: 'verdes', nb: 'maduros', et: ['verdes : maduros', 'verdes : total', 'maduros : total'], metas: ['2 : 3', '2 : 5', '3 : 5'], fichas: ['2 : 3', '2 : 5', '3 : 5', '3 : 2', '5 : 3'],
      mira: ['Verdes contra maduros: 6 : 9, y los dos se dejan dividir entre 3.', 'El total son todos los mangos de la canasta; compara los verdes con ese total.', 'Maduros contra todos los mangos de la canasta, simplificado.'],
      trampas: { '0:3 : 2': 'Va primero lo que se nombra primero: los verdes.', '1:2 : 3': 'Eso compara verdes con maduros; aquí la segunda cantidad es el total.' }, ok: 'Parte con parte, y cada parte con el todo.' },
      'Verdes : maduros $= 6 : 9 = 2 : 3$. El total es $6 + 9 = 15$: verdes : total $= 6 : 15 = 2 : 5$ y maduros : total $= 9 : 15 = 3 : 5$.',
      'Primero cuenta el total de mangos. Después divide los dos números de cada razón entre el mismo número.'),
    x('rz-precio-unidad', 'Un paquete de **6 jabones** cuesta **8 400 pesos**. Mueve la perilla hasta el precio de **un** jabón.', { n: 6, P: 8400, paso: 100, max: 3000, cosa: 'jabón' },
      'El precio por unidad es el precio dividido entre las unidades: $8\\,400 \\div 6 = 1\\,400$ pesos cada jabón.',
      'Reparte el precio del paquete en partes iguales, una por jabón.'),
    x('rz-compara-ofertas', 'Tres ofertas de la misma gaseosa. Pon el **precio por unidad** de cada una y cuál **rinde más**.', {
      of: [['A', 4, 10000], ['B', 6, 13800], ['C', 10, 24000]], metas: ['2 500', '2 300', '2 400', 'B'], fichas: ['2 500', '2 300', '2 400', 'B', 'A', '2 000'],
      mira: ['Divide el precio de la oferta A entre sus 4 gaseosas.', 'Divide el precio de la oferta B entre sus 6 gaseosas.', 'Divide el precio de la oferta C entre sus 10 gaseosas.', 'Rinde más la que tiene el precio por unidad más bajo.'],
      trampas: { '3:A': 'La A tiene el precio total más bajo, pero trae menos gaseosas: compara el precio de una.' }, ok: 'Comparar por unidad pone las ofertas en igualdad.' },
      'A: $10\\,000 \\div 4 = 2\\,500$; B: $13\\,800 \\div 6 = 2\\,300$; C: $24\\,000 \\div 10 = 2\\,400$. La B tiene la gaseosa más barata.',
      'No compares los precios totales: cada oferta trae otra cantidad. Halla cuánto vale una gaseosa en cada una.'),
    x('rz-escala-mapa', 'En este mapa la escala es **1 cm : 15 km**. Del pueblo a la finca hay **105 km**. Arrastra la finca hasta donde va en el mapa.', { k: 15, real: 105, max: 12, a: 'pueblo', b: 'finca' },
      'Cada centímetro del mapa son 15 km: $105 \\div 15 = 7$ cm.',
      'Piensa cuántos pedazos de 15 km caben en el camino real: cada pedazo es un centímetro del mapa.'),
    x('rz-plano-casa', 'En el plano de una casa, escala **1 : 50**, la pared de la cocina mide **7 cm**. Estira la cinta hasta el largo **real** en metros.', { cm: 7, esc: 50, max: 6 },
      'Escala 1 : 50 dice que todo es 50 veces más grande en la realidad: $7 \\cdot 50 = 350$ cm, que son 3.5 m.',
      'Multiplica la medida del plano por el número de la escala y pasa los centímetros a metros.'),
    x('rz-razon-equiv', 'Para pintar una habitación se mezcla **blanco y azul en razón 3 : 2**. Prepara un balde de **20 litros** con el mismo tono.', { a: 3, b: 2, T: 20 },
      'La razón tiene $3 + 2 = 5$ partes; en 20 litros cada parte es de $20 \\div 5 = 4$ L: blanco $3 \\cdot 4 = 12$ L y azul $2 \\cdot 4 = 8$ L.',
      'Cuenta cuántas partes tiene la razón y reparte los 20 litros entre ellas.'),
    x('rz-tiro-jarra', 'Mezclas de cocina y taller. Estira hasta la cantidad que **falta** para respetar la razón. Puedes fallar **una** vez.', { tiros: [
      { q: 'Café y leche **1 : 3**. Hay **4** medidas de café. ¿Cuánta leche?', a: 1, b: 3, dado: 'a', n: 4, na: 'café', nb: 'leche', c: '1 : 3 = 4 : 12' },
      { q: 'Arroz y agua **1 : 2**. Hay **6** tazas de agua. ¿Cuánto arroz?', a: 1, b: 2, dado: 'b', n: 6, na: 'arroz', nb: 'agua', c: '1 : 2 = 3 : 6' },
      { q: 'Pintura y disolvente **5 : 2**. Hay **15** de pintura. ¿Cuánto disolvente?', a: 5, b: 2, dado: 'a', n: 15, na: 'pintura', nb: 'disolvente', c: '5 : 2 = 15 : 6' }] },
      '$4 = 4 \\cdot 1$, así que la leche es $4 \\cdot 3 = 12$; $6 = 3 \\cdot 2$, arroz $3 \\cdot 1 = 3$; $15 = 3 \\cdot 5$, disolvente $3 \\cdot 2 = 6$.',
      'En cada tiro, mira por cuánto se multiplicó la parte que ya está y multiplica la otra por lo mismo.'),
  ]);

  const l2 = leccion('alg-12e', 'Proporciones y magnitudes proporcionales', guion(
    ['Igualdad de razones', 'Una proporción dice que dos razones valen lo mismo: $\\tfrac{3}{4} = \\tfrac{9}{12}$.'],
    ['Productos cruzados', 'En toda proporción el producto de extremos es igual al de medios: $3 \\cdot 12 = 4 \\cdot 9 = 36$.'],
    ['Cuarto proporcional', 'Si $\\tfrac{2}{7} = \\tfrac{6}{x}$, entonces $2x = 42$ y $x = 21$.'],
    ['Directa', 'Si una magnitud se duplica y la otra también, son directamente proporcionales: el cociente no cambia.'],
    ['Inversa', 'Si una se duplica y la otra se reduce a la mitad, son inversamente proporcionales: el producto no cambia.']), [
    x('rz-balanza-prop', 'Completa la proporción $\\tfrac{4}{10} = \\tfrac{6}{x}$. La balanza compara los dos productos cruzados.', { a: 4, b: 10, c: 6, max: 30 },
      'Productos cruzados: $4 \\cdot x = 10 \\cdot 6 = 60$, así que $x = 60 \\div 4 = 15$. Comprobación: $\\tfrac{4}{10} = 0.4$ y $\\tfrac{6}{15} = 0.4$.',
      'Multiplica en cruz los dos números que conoces y reparte el resultado entre el que acompaña a la x.'),
    x('rz-cruzados', 'Resuelve $\\tfrac{3}{5} = \\tfrac{12}{x}$ en dos pasos: el producto cruzado y la x.', {
      a: 3, b: 5, c: 12, metas: ['60', '20'], fichas: ['60', '20', '36', '15', '4'],
      mira: ['En cruz quedan el 3 con la x y el 5 con el 12: multiplica estos dos.', 'Divide el producto entre el 3 que acompaña a la x.'],
      trampas: { '0:36': 'El 3 y el 12 no van en cruz: el 3 acompaña a la x; en cruz van el 5 y el 12.', '1:4': '4 sale de 12 ÷ 3; falta multiplicar por 5.' }, ok: 'Extremos por extremos igual a medios por medios.' },
      '$3 \\cdot x = 5 \\cdot 12 = 60$ y $x = 60 \\div 3 = 20$. Se comprueba: $\\tfrac{12}{20} = \\tfrac{3}{5}$.',
      'Dibuja una equis sobre la proporción: los números unidos por cada línea se multiplican.'),
    x('rz-tabla-directa', 'En la tienda, **2 kilos de queso** cuestan **14 000 pesos**. Completa la tabla.', {
      fila: ['kilos', 'pesos'], top: [1, 2, 3, 5], fijo: [1, 14000], huecos: [0, 2, 3], pie: 'cada kilo vale 7 000: siempre por el mismo número',
      metas: ['7 000', '21 000', '35 000'], fichas: ['7 000', '21 000', '35 000', '15 000', '28 000'],
      mira: ['Un kilo es la mitad de dos kilos.', 'Tres kilos son tres veces lo que vale uno.', 'Cinco kilos son cinco veces lo que vale uno.'],
      trampas: { '1:15 000': 'De 2 a 3 kilos no se suma 1 000: se suma lo que vale un kilo.', '2:28 000': '28 000 pesos serían 4 kilos.' }, ok: 'Directa: pesos ÷ kilos da siempre 7 000.' },
      'Un kilo vale $14\\,000 \\div 2 = 7\\,000$; tres, $3 \\cdot 7\\,000 = 21\\,000$; cinco, $5 \\cdot 7\\,000 = 35\\,000$. El cociente no cambia: es directa.',
      'Halla primero el precio de un kilo y después multiplica.'),
    x('rz-tabla-inversa', 'Para arreglar una cancha, **4 obreros** tardan **10 días**. Todos trabajan igual. Completa la tabla.', {
      fila: ['obreros', 'días'], top: [2, 4, 5, 8], fijo: [1, 10], huecos: [0, 2, 3], pie: 'obreros · días = 40 siempre',
      metas: ['20', '8', '5'], fichas: ['20', '8', '5', '12', '2'],
      mira: ['Con la mitad de obreros, la obra tarda el doble.', 'Obreros por días siempre da el mismo trabajo total.', 'Con el doble de obreros, la obra tarda la mitad.'],
      trampas: { '0:5': 'Con menos obreros la obra tarda más, no menos.', '1:12': 'Más obreros terminan antes: 12 días es más que 10.' }, ok: 'Inversa: el producto se queda quieto.' },
      'El trabajo es $4 \\cdot 10 = 40$ días-obrero: con 2 obreros, $40 \\div 2 = 20$ días; con 5, $40 \\div 5 = 8$; con 8, $40 \\div 8 = 5$.',
      'Multiplica obreros por días en la columna que conoces: ese producto se repite en todas.'),
    x('rz-llaves-tanque', 'Con **3 llaves** abiertas el tanque se llena en **12 minutos**. Abre las llaves necesarias para llenarlo en **4 minutos**.', { n0: 3, t0: 12, t: 4, max: 12 },
      'Llaves y minutos son inversos: $3 \\cdot 12 = 36$ minutos-llave. Para 4 minutos: $36 \\div 4 = 9$ llaves.',
      'Si quieres terminar más rápido, ¿necesitas más o menos llaves? Multiplica llaves por minutos.'),
    x('rz-sombras', 'A la misma hora, un palo de **4 m** da una sombra de **6 m** y un edificio da una sombra de **30 m**. Sube el edificio hasta su altura.', { h1: 4, s1: 6, s2: 30, max: 30 },
      'Alto y sombra están en la misma razón: $\\tfrac{4}{6} = \\tfrac{x}{30}$, entonces $6x = 120$ y $x = 20$ m.',
      'La sombra del edificio es varias veces la del palo: su altura es esas mismas veces la del palo.'),
    x('rz-recta-origen', 'Una llave llena un balde: en **1, 2 y 5 minutos** lleva **4, 8 y 20 litros**. Pon el punto de los **4 minutos** para que la relación siga siendo directa.', { pts: [[1, 4], [2, 8], [5, 20]], x: 4, max: 24, ex: 'minutos', ey: 'litros', una: 'minuto' },
      'Cada minuto caen 4 litros: en 4 minutos, $4 \\cdot 4 = 16$ litros. Los puntos de una proporción directa quedan en una recta que pasa por el 0.',
      'Mira cuántos litros caen en un minuto. Todos los puntos deben quedar alineados con el origen.'),
    x('rz-tiro-balanza', 'Equilibra cada balanza: estira hasta el número que falta en la proporción. Puedes fallar **una** vez.', { tiros: [
      { q: 'Equilibra: $\\tfrac{2}{5} = \\tfrac{8}{x}$', a: 2, b: 5, c: 8, d: null },
      { q: 'Equilibra: $\\tfrac{6}{9} = \\tfrac{x}{12}$', a: 6, b: 9, c: null, d: 12 },
      { q: 'Equilibra: $\\tfrac{x}{14} = \\tfrac{3}{6}$', a: null, b: 14, c: 3, d: 6 }] },
      '$2x = 40$, $x = 20$; $9x = 72$, $x = 8$; $6x = 42$, $x = 7$. En cada una los productos cruzados quedan iguales.',
      'Multiplica en cruz los dos números conocidos que quedan unidos por una línea y divide entre el otro.'),
  ]);

  const l3 = leccion('alg-12f', 'Regla de tres simple y compuesta', guion(
    ['Pasar por la unidad', '4 helados cuestan 10 mil: uno cuesta 2.5 mil, y 6 cuestan 15 mil.'],
    ['Primero decidir', 'Antes de calcular se pregunta: si una crece, ¿la otra crece (directa) o disminuye (inversa)?'],
    ['Inversa', '3 grifos llenan un tanque en 8 h; 6 grifos lo llenan en 4 h: el producto se conserva.'],
    ['Compuesta', 'Con tres o más magnitudes se compara cada una con la incógnita por separado y se multiplican los factores.'],
    ['Comprobar', 'El resultado debe tener sentido: más máquinas terminan antes, más kilos cuestan más.']), [
    x('rz-unidad-camino', 'En la papelería, **5 cuadernos** cuestan **15 mil pesos**. ¿Cuánto cuestan **8 cuadernos**?', { n0: 5, P0: 15, n: 8, max: 40, cosa: 'cuaderno' },
      'Por la unidad: un cuaderno vale $15 \\div 5 = 3$ mil, y 8 cuadernos, $8 \\cdot 3 = 24$ mil.',
      'Halla primero cuánto vale un solo cuaderno.'),
    x('rz-pintores', '**4 pintores** terminan una fachada en **9 días**. Si son **6 pintores**, trabajando igual, ¿en cuántos días la terminan?', { n0: 4, d0: 9, n: 6, max: 20 },
      'Más pintores, menos días: es inversa. El trabajo es $4 \\cdot 9 = 36$ jornadas y $36 \\div 6 = 6$ días.',
      'Decide primero: con más pintores, ¿tardan más o menos? Luego cuenta las jornadas de trabajo.'),
    x('rz-gasolina', 'Un carro recorre **180 km** con **12 litros**. El tanque tiene **20 litros**. Arrastra el carro hasta donde llega.', { L0: 12, km0: 180, L: 20, max: 400, paso: 20 },
      'Con un litro anda $180 \\div 12 = 15$ km; con 20 litros, $20 \\cdot 15 = 300$ km. Es directa.',
      'Más gasolina, más kilómetros: halla cuántos kilómetros anda con un litro.'),
    x('rz-viaje-bus', 'Un bus hace un viaje en **5 horas** a **48 km/h**. ¿Cuántas horas tarda a **80 km/h**?', { v0: 48, h0: 5, v: 80, max: 8, A: 'terminal', B: 'pueblo' },
      'La distancia es $48 \\cdot 5 = 240$ km. A 80 km/h: $240 \\div 80 = 3$ horas. Más velocidad, menos tiempo: inversa.',
      'Halla primero cuántos kilómetros mide el viaje.'),
    x('rz-costureras', '**4 costureras** hacen **40 camisas** en **5 días**. ¿Cuántas camisas hacen **6 costureras** en **8 días**?', { n0: 4, d0: 5, c0: 40, n: 6, d: 8, max: 160, paso: 4 },
      'Cada costurera hace en un día $40 \\div (4 \\cdot 5) = 2$ camisas. Con $6 \\cdot 8 = 48$ jornadas: $48 \\cdot 2 = 96$ camisas.',
      'Las dos magnitudes son directas con las camisas. Halla cuántas camisas salen de una costurera en un día.'),
    x('rz-compuesta-factores', '**5 grifos** llenan **2 tanques** en **6 horas**. ¿Cuántas horas tardan **9 grifos** en llenar **3 tanques**? Pon un factor por magnitud y el resultado.', {
      base: 6, filas: [['tanques', 2, 3], ['grifos', 5, 9], ['horas', 6, 'x']], pie: 'más tanques: más horas; más grifos: menos horas',
      metas: ['3/2', '5/9', '5'], fichas: ['3/2', '5/9', '5', '2/3', '9/5', '10'],
      mira: ['Más tanques piden más horas: el factor de los tanques es mayor que 1.', 'Más grifos llenan más rápido: el factor de los grifos es menor que 1.', 'Multiplica 6 por los dos factores.'],
      trampas: { '0:2/3': 'Más tanques piden más horas: ese factor debe agrandar.', '1:9/5': 'Más grifos llenan más rápido: ese factor debe achicar.' }, ok: 'Cada magnitud se compara sola con las horas.' },
      'Tanques, directa: $\\tfrac{3}{2}$. Grifos, inversa: $\\tfrac{5}{9}$. Horas: $6 \\cdot \\tfrac{3}{2} \\cdot \\tfrac{5}{9} = \\tfrac{90}{18} = 5$.',
      'Compara cada magnitud con las horas por separado: ¿si crece, las horas crecen o bajan?'),
    x('rz-raciones', 'Una expedición lleva comida para **12 personas** durante **15 días**. Si van **20 personas**, ¿para cuántos días alcanza?', { p0: 12, d0: 15, n: 20, max: 24 },
      'Hay $12 \\cdot 15 = 180$ raciones. Entre 20 personas: $180 \\div 20 = 9$ días. Más personas, menos días: inversa.',
      'Cuenta cuántas raciones hay en total y repártelas entre las personas que van.'),
    x('rz-tiro-tres', 'Decide si es **directa** o **inversa** y estira hasta la respuesta. Puedes fallar **una** vez.', { tiros: [
      { q: '**3 kg** de papa cuestan **6 mil**. ¿Cuántos mil cuestan **7 kg**?', tipo: 'd', a: 3, b: 6, c: 7, ea: 'kg', eb: 'mil', cu: '6 \\div 3 \\cdot 7 = 14' },
      { q: '**5 máquinas** empacan un pedido en **8 h**. ¿Cuántas horas tardan **4 máquinas**?', tipo: 'i', a: 5, b: 8, c: 4, ea: 'máquinas', eb: 'h', cu: '5 \\cdot 8 \\div 4 = 10' },
      { q: '**27 mil** pagan **9 m** de tela. ¿Cuántos metros se compran con **12 mil**?', tipo: 'd', a: 27, b: 9, c: 12, ea: 'mil', eb: 'm', cu: '9 \\div 27 \\cdot 12 = 4' }] },
      'Papa: un kilo vale 2 mil, 7 kilos 14 mil. Máquinas: $5 \\cdot 8 = 40$ y $40 \\div 4 = 10$ h. Tela: un metro vale 3 mil, con 12 mil son 4 m.',
      'Pregúntate en cada tiro si al crecer una cantidad la otra crece o baja; después pasa por la unidad.'),
  ]);

  const l4 = leccion('alg-13', 'Porcentajes: qué son y cómo se calculan', guion(
    ['De cada cien', 'El 30 % quiere decir 30 de cada 100: $\\tfrac{30}{100} = 0.3$.'],
    ['Porcentaje de una cantidad', 'El 30 % de 250 es $0.3 \\cdot 250 = 75$.'],
    ['Qué porcentaje es', '18 de 24 es $\\tfrac{18}{24} = 0.75$, el 75 %.'],
    ['El total', 'Si 12 es el 40 %, el 10 % es 3 y el total, 30.'],
    ['De cabeza', 'El 10 % divide entre 10, el 50 % entre 2 y el 25 % entre 4.']), [
    x('rz-pinta-cien', 'En un curso de **25 estudiantes**, **7** juegan ajedrez. Pinta en la cuadrícula de 100 el **porcentaje** que juega.', { parte: 7, total: 25, cosa: 'estudiante' },
      'Cada estudiante vale $100 \\div 25 = 4$ casillas: $7 \\cdot 4 = 28$ casillas, el 28 %.',
      'El curso completo debe llenar las 100 casillas: ¿cuántas le tocan a cada estudiante?'),
    x('rz-ahorro-porc', 'Valentina ahorra para unos tenis de **80 mil** y ya tiene el **35 %**. Arrastra el corte hasta lo que ya tiene.', { total: 80, pc: 35, paso: 2, que: 'tenis' },
      'El 10 % de 80 es 8; el 30 %, 24; el 5 %, 4. Entonces el 35 % es $24 + 4 = 28$ mil. También: $0.35 \\cdot 80 = 28$.',
      'Parte la barra en décimos: cada uno es el 10 %. Arma el 35 % con tres décimos y medio.'),
    x('rz-bus-sillas', 'Un bus tiene **40 sillas** y van **30 ocupadas**. Arrastra el porcentaje de sillas **ocupadas**.', { total: 40, ocup: 30 },
      '$\\tfrac{30}{40} = \\tfrac{3}{4} = \\tfrac{75}{100}$: el 75 % de las sillas va ocupado.',
      'Escribe la fracción ocupadas sobre total y pásala a algo sobre 100.'),
    x('rz-hallar-total', 'Juan dio un abono de **9 mil** por un celular usado, y ese abono es el **15 %** del precio. Estira la barra hasta el precio completo.', { parte: 9, pc: 15, max: 120, paso: 5, que: 'abono' },
      'Si el 15 % es 9 mil, el 5 % es 3 mil y el 100 % es $20 \\cdot 3 = 60$ mil. O bien: $9 \\div 0.15 = 60$.',
      'Busca cuánto vale un pedazo pequeño del porcentaje (el 5 % o el 1 %) y llega hasta el 100 %.'),
    x('rz-cabeza', 'Calcula **de cabeza** y arrastra cada resultado.', {
      filas: [[10, 340], [25, 200], [50, 86]], metas: ['34', '50', '43'], fichas: ['34', '50', '43', '3.4', '25', '172'],
      mira: ['El 10 % es dividir entre 10.', 'El 25 % es la cuarta parte: dividir entre 4.', 'El 50 % es la mitad.'],
      trampas: { '0:3.4': 'Dividir entre 10 corre el punto un solo lugar: 340 ÷ 10 = 34.', '1:25': 'El 25 % no es quitar 25: es la cuarta parte.', '2:172': 'Eso es el doble; el 50 % es la mitad.' }, ok: '10 %, 25 % y 50 % son divisiones fáciles.' },
      '$340 \\div 10 = 34$; $200 \\div 4 = 50$; $86 \\div 2 = 43$.',
      'Recuerda qué división es cada porcentaje: el 10 %, el 25 % y el 50 % son partes conocidas del todo.'),
    x('rz-porc-fraccion', 'Cada cuadrícula de 100 tiene pintado un porcentaje. Arrastra la **fracción simplificada** que pinta lo mismo.', {
      pcs: [25, 20, 75], metas: ['1/4', '1/5', '3/4'], fichas: ['1/4', '1/5', '3/4', '1/25', '2/5', '1/20'],
      mira: ['25 de 100: simplifica dividiendo arriba y abajo entre 25.', '20 de 100: simplifica dividiendo entre 20.', '75 de 100: simplifica dividiendo entre 25.'],
      trampas: { '0:1/25': '25 % no es 1/25: es 25 de 100, que simplificado es 1/4.', '1:1/20': '1/20 es el 5 %: 20 de 100 se simplifica a 1/5.' }, ok: 'Un porcentaje es una fracción sobre 100.' },
      '$\\tfrac{25}{100} = \\tfrac14$, $\\tfrac{20}{100} = \\tfrac15$ y $\\tfrac{75}{100} = \\tfrac34$.',
      'Escribe cada porcentaje como fracción sobre 100 y simplifica.'),
    x('rz-tanque-porc', 'Un tanque de **60 litros** debe quedar lleno al **45 %**. Sube el agua hasta ahí.', { cap: 60, pc: 45, paso: 3 },
      'El 10 % de 60 es 6; el 40 %, 24; el 5 %, 3. El 45 % es $24 + 3 = 27$ litros. También $0.45 \\cdot 60 = 27$.',
      'Las marcas del lado están en porcentaje; tú mueves litros. Halla primero cuántos litros son el 10 %.'),
    x('rz-tiro-cien', 'Pasa cada resultado a **porcentaje** pintando la cuadrícula. Puedes fallar **una** vez.', { tiros: [
      { q: 'Acertó **43** de **50** preguntas.', parte: 43, total: 50, c: '\\tfrac{43}{50} = \\tfrac{86}{100} = 86\\,\\%' },
      { q: 'En un coro de **20**, **13** son mujeres.', parte: 13, total: 20, c: '\\tfrac{13}{20} = \\tfrac{65}{100} = 65\\,\\%' },
      { q: 'De **300** boletas se vendieron **255**.', parte: 255, total: 300, c: '\\tfrac{255}{300} = \\tfrac{85}{100} = 85\\,\\%' }] },
      '$43 \\cdot 2 = 86$; $13 \\cdot 5 = 65$; $255 \\div 3 = 85$: cada fracción se pasa a algo sobre 100.',
      'Busca por cuánto multiplicar o dividir el total para llegar a 100, y haz lo mismo arriba.'),
  ]);

  const l5 = leccion('alg-13c', 'Aumentos y descuentos', guion(
    ['Un solo factor', 'Subir el 19 % es multiplicar por 1.19; bajar el 15 % es multiplicar por 0.85.'],
    ['El IVA', 'Un artículo de 20 000 pesos con IVA del 19 % cuesta $20\\,000 \\cdot 1.19 = 23\\,800$.'],
    ['Propina', 'Una propina del 10 % sobre 30 000 son 3 000: total 33 000.'],
    ['Volver al precio de antes', 'Para quitar un aumento se divide entre el factor: $23\\,800 \\div 1.19 = 20\\,000$. Restar el 19 % no devuelve el precio.'],
    ['Cuánto cambió', 'El porcentaje de cambio se mide sobre el precio de antes: de 40 a 50 subió 10, que es el 25 % de 40.']), [
    x('rz-etiqueta-desc', 'Una camiseta de **60 mil** tiene **15 %** de descuento. Arrastra el precio que se paga.', { P: 60, d: 15, max: 80, cosa: 'camiseta' },
      'Se paga el $100 - 15 = 85\\,\\%$: $60 \\cdot 0.85 = 51$ mil. El descuento fue de 9 mil.',
      'El 10 % de 60 es fácil; el 5 % es la mitad de eso. Réstale al precio el 15 %.'),
    x('rz-factor', 'Arrastra el **factor** por el que se multiplica el precio en cada cambio.', {
      cambios: [19, -15, 8], metas: ['× 1.19', '× 0.85', '× 1.08'], fichas: ['× 1.19', '× 0.85', '× 1.08', '× 0.19', '× 1.15', '× 0.92'],
      mira: ['Después de subir queda el 100 % más el 19 %.', 'Después de bajar queda el 100 % menos el 15 %.', 'Después de subir queda el 100 % más el 8 %.'],
      trampas: { '0:× 0.19': 'Eso es solo el aumento: falta el 100 % que ya había.', '1:× 1.15': 'Bajar es multiplicar por menos de 1.', '2:× 0.92': 'Subir es multiplicar por más de 1.' }, ok: 'Factor = 1 más o menos el cambio en decimal.' },
      'Sube 19 %: queda el 119 %, $\\times 1.19$. Baja 15 %: queda el 85 %, $\\times 0.85$. Sube 8 %: $\\times 1.08$.',
      'Piensa qué porcentaje del precio queda después del cambio y escríbelo en decimal.'),
    x('rz-iva', 'Un audífono cuesta **40 mil** sin IVA. Con IVA del **19 %**, ¿cuál es el total de la factura?', { base: 40, iva: 19, min: 40, max: 56 },
      'El IVA es $0.19 \\cdot 40 = 7.6$ mil y el total $40 + 7.6 = 47.6$ mil. En un paso: $40 \\cdot 1.19 = 47.6$.',
      'El 10 % de 40 son 4 mil; el 9 % son 3.6 mil. Súmale el 19 % al precio.'),
    x('rz-propina', 'Cuatro amigos almuerzan y la cuenta es de **56 000**. Agregan **10 %** de propina y pagan por partes iguales.', {
      cuenta: 56000, pc: 10, n: 4, metas: ['5 600', '61 600', '15 400'], fichas: ['5 600', '61 600', '15 400', '56 000', '14 000', '66 000'],
      mira: ['El 10 % es dividir la cuenta entre 10.', 'Al total se le suma la propina a la cuenta.', 'Reparte el total entre los cuatro.'],
      trampas: { '1:66 000': 'Sumaste 10 000 de propina: el 10 % de 56 000 es 5 600.', '2:14 000': 'Esa es la parte de la cuenta sin propina: reparte el total.' }, ok: 'Propina, total y cada parte.' },
      'Propina: $56\\,000 \\div 10 = 5\\,600$. Total: $61\\,600$ (o $56\\,000 \\cdot 1.1$). Cada uno: $61\\,600 \\div 4 = 15\\,400$.',
      'Primero el 10 %, después el total y al final reparte.'),
    x('rz-precio-original', 'Pagaste **68 mil** por unos zapatos con **15 %** de descuento. Estira la barra hasta el precio **de antes**.', { pagado: 68, d: 15, min: 40, max: 120, paso: 2 },
      'Lo pagado es el 85 % del precio de antes: $68 \\div 0.85 = 80$ mil. Comprobación: $80 \\cdot 0.85 = 68$.',
      'Los 68 mil no son el 100 %: son lo que quedó después de quitar el 15 %. Se divide entre el factor.'),
    x('rz-quita-iva', 'Una licuadora cuesta **59 500** con IVA del 19 %. Quítale el IVA en un paso.', {
      con: 59500, metas: ['1.19', '50 000'], fichas: ['1.19', '0.19', '0.81', '50 000', '48 195'],
      mira: ['El precio con IVA es el 119 % del precio sin IVA: se divide entre ese factor.', 'Haz la división y comprueba multiplicando por 1.19.'],
      trampas: { '0:0.19': 'Dividir entre 0.19 da mucho más que el precio: se divide entre 1.19.', '0:0.81': 'Con 0.81 no se deshace el IVA: el precio con IVA es el 119 % del de antes.', '1:48 195': 'Eso es quitar el 19 % del precio con IVA, pero el IVA se calculó sobre el precio sin IVA.' }, ok: 'Para volver, se divide entre el factor.' },
      '$59\\,500 \\div 1.19 = 50\\,000$. Comprobación: $50\\,000 \\cdot 1.19 = 59\\,500$. Restar el 19 % daría 48 195, que no es.',
      'Pregúntate qué número, multiplicado por 1.19, da el precio con IVA.'),
    x('rz-cuanto-subio', 'El pasaje subió de **25 mil** a **30 mil**. ¿Qué porcentaje subió?', { a: 25, b: 30, max: 50 },
      'Subió $30 - 25 = 5$ mil, y se compara con el precio de antes: $\\tfrac{5}{25} = 0.2$, el 20 %.',
      'Calcula cuánto subió y compáralo con el precio que había antes del cambio.'),
    x('rz-tiro-factor', 'Estira hasta el precio **después** del cambio. Puedes fallar **una** vez.', { tiros: [
      { q: 'Unos tenis de **50 mil** suben **12 %**.', P: 50, pc: 12, c: '50 \\cdot 1.12 = 56' },
      { q: 'Un morral de **80 mil** con **35 %** de descuento.', P: 80, pc: -35, c: '80 \\cdot 0.65 = 52' },
      { q: 'Un almuerzo de **20 mil** más **10 %** de servicio.', P: 20, pc: 10, c: '20 \\cdot 1.1 = 22' }] },
      '$50 \\cdot 1.12 = 56$; $80 \\cdot 0.65 = 52$; $20 \\cdot 1.1 = 22$. Cada cambio es un solo factor.',
      'Escribe el factor de cada cambio (1 más o menos el porcentaje en decimal) y multiplica.'),
  ]);

  const l6 = leccion('alg-13d', 'Cambios sucesivos', guion(
    ['Los factores se multiplican', 'Subir 10 % y luego 20 % es multiplicar por $1.1 \\cdot 1.2 = 1.32$: un aumento del 32 %, no del 30 %.'],
    ['Subir y bajar no se cancelan', 'Subir 50 % y bajar 50 %: $1.5 \\cdot 0.5 = 0.75$; se pierde el 25 %.'],
    ['Repetir el mismo cambio', 'Crecer 5 % cada año durante 3 años es multiplicar por $1.05^3$.'],
    ['Volver', 'Después de bajar 25 %, hay que subir un 33.3 % para volver: el aumento se calcula sobre lo que quedó.'],
    ['El orden no importa', '$0.9 \\cdot 1.2 = 1.2 \\cdot 0.9$: da igual cuál cambio va primero.']), [
    x('rz-dos-escalones', 'Un televisor de **200 mil** sube **10 %** y al mes baja **10 %**. Mueve el precio final.', { P: 200, a: 10, b: -10, min: 150, max: 250 },
      'Primero $200 \\cdot 1.1 = 220$; después $220 \\cdot 0.9 = 198$ mil. El segundo 10 % es de 220: no vuelve a 200.',
      'Haz los dos cambios en orden: el segundo se calcula sobre el precio que dejó el primero.'),
    x('rz-factor-total', 'Un precio sube **20 %** y después baja **25 %**. Arrastra el **factor único** y el **cambio total**.', {
      f1: 1.2, f2: 0.75, metas: ['× 0.9', 'baja 10 %'], fichas: ['× 0.9', '× 1.95', 'baja 10 %', 'sube 5 %', 'queda igual'],
      mira: ['Multiplica los dos factores.', 'Un factor menor que 1 es una baja: compara con 1.'],
      trampas: { '0:× 1.95': 'Los factores no se suman: se multiplican.', '1:queda igual': 'Subir 20 % y bajar 25 % no se cancelan: 1.2 · 0.75 no es 1.', '1:sube 5 %': 'Restar 25 − 20 no sirve: multiplica los factores.' }, ok: 'Un factor resume toda la cadena.' },
      '$1.2 \\cdot 0.75 = 0.9$: queda el 90 %, una baja del 10 %. Con 100: sube a 120 y baja a 90.',
      'Sigue el número 100 por la cadena: lo que salga al final te dice el factor.'),
    x('rz-repite', 'Un video tiene **8 000 vistas** y cada día aumentan un **50 %**. Mueve cuántas tendrá al cabo de **3 días**.', { P0: 8000, pc: 50, n: 3, min: 8000, max: 30000, paso: 1000, que: 'vistas' },
      'Cada día se multiplica por 1.5: $8\\,000 \\to 12\\,000 \\to 18\\,000 \\to 27\\,000$. Es $8\\,000 \\cdot 1.5^3 = 27\\,000$.',
      'El 50 % de cada día se calcula sobre las vistas de ese día, no sobre las primeras.'),
    x('rz-dos-descuentos', 'Una tienda hace **20 %** de descuento y en caja otro **25 %** sobre ese precio. ¿A qué descuento **único** equivale?', { a: 20, b: 25, max: 60 },
      '$0.8 \\cdot 0.75 = 0.6$: se paga el 60 %, un descuento único del 40 %, no del 45 %.',
      'Empieza con 100 y quítale los dos descuentos, uno después del otro.'),
    x('rz-vuelve', 'Unas acciones bajan **20 %**. ¿Qué porcentaje deben **subir** para volver al valor de antes?', { d: 20, max: 50, paso: 5 },
      'De 100 quedan 80. Para volver a 100 deben ganar 20, que es el $\\tfrac{20}{80} = 25\\,\\%$ de 80.',
      'El aumento se calcula sobre lo que quedó después de bajar, no sobre el valor de antes.'),
    x('rz-depreciacion', 'Una moto de **10 millones** pierde el **20 %** de su valor cada año. Mueve lo que vale al cabo de **2 años**.', { P: 10, pc: 20, n: 2, min: 4, max: 10, paso: 0.2 },
      'Cada año se multiplica por 0.8: $10 \\to 8 \\to 6.4$ millones. Es $10 \\cdot 0.8^2 = 6.4$.',
      'El segundo año se pierde el 20 % del valor que quedó, no del precio nuevo.'),
    x('rz-cadena', 'Un celular de **50 000** sube **30 %** y después baja **20 %**. Completa la cadena.', {
      P: 50000, a: 30, b: -20, metas: ['65 000', '52 000', 'sube 4 %'], fichas: ['65 000', '52 000', 'sube 4 %', '40 000', 'sube 10 %', '54 000'],
      mira: ['Multiplica 50 000 por 1.3.', 'Multiplica el resultado anterior por 0.8.', 'Compara el final con los 50 000 del principio.'],
      trampas: { '1:40 000': 'El 20 % se quita de 65 000, no de los 50 000 del principio.', '2:sube 10 %': '30 − 20 = 10 no sirve: compara 52 000 con 50 000.' }, ok: 'El cambio total sale de comparar el final con el principio.' },
      '$50\\,000 \\cdot 1.3 = 65\\,000$; $65\\,000 \\cdot 0.8 = 52\\,000$. $\\tfrac{52\\,000}{50\\,000} = 1.04$: subió 4 %.',
      'Haz un cambio a la vez y al final compara con el precio inicial.'),
    x('rz-tiro-sucesivos', 'Dos cambios seguidos: estira hasta el valor **final**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una camiseta de **40 mil**: −50 % y luego otro −50 %.', P: 40, cs: [-50, -50], c: '40 \\cdot 0.5 \\cdot 0.5 = 10' },
      { q: 'Un ahorro de **50 mil**: +20 % y luego otro +20 %.', P: 50, cs: [20, 20], c: '50 \\cdot 1.2 \\cdot 1.2 = 72' },
      { q: 'Una entrada de **80 mil**: +25 % y luego −20 %.', P: 80, cs: [25, -20], c: '80 \\cdot 1.25 \\cdot 0.8 = 80' }] },
      '$40 \\cdot 0.25 = 10$ (dos mitades no son cero); $50 \\cdot 1.44 = 72$; $80 \\cdot 1 = 80$, porque $1.25 \\cdot 0.8 = 1$.',
      'Multiplica los dos factores antes de aplicarlos: así ves de una vez qué queda.'),
  ]);

  ARI.rehace('razones', [l1, l2, l3, l4, l5, l6], [
    ['alg-12', 'La razón se conserva multiplicando las dos partes por lo mismo.', x('rz-receta-jugo', 'Un jugo de mora se hace con **3 vasos de pulpa por cada 4 de agua**. Hay **9 vasos de pulpa**. Echa el agua.', { a: 3, b: 4, ja: 9, max: 20 },
      '$9 \\div 3 = 3$ veces la receta: $3 \\cdot 4 = 12$ vasos de agua.', 'Mira cuántas veces cabe la receta en la pulpa que hay.')],
    ['alg-12', 'En un mapa, cada centímetro vale lo que dice la escala.', x('rz-escala-mapa', 'Escala **1 cm : 25 km**. De la ciudad a la playa hay **200 km**. Pon la playa en el mapa.', { k: 25, real: 200, max: 12, a: 'ciudad', b: 'playa' },
      '$200 \\div 25 = 8$ cm.', 'Cuenta cuántos tramos de 25 km caben en 200 km.')],
    ['alg-12e', 'En una proporción los productos cruzados son iguales.', x('rz-balanza-prop', 'Completa $\\tfrac{3}{7} = \\tfrac{12}{x}$.', { a: 3, b: 7, c: 12, max: 40 },
      '$3x = 7 \\cdot 12 = 84$ y $x = 28$.', 'Multiplica en cruz y divide entre el número que acompaña a la x.')],
    ['alg-12e', 'Inversa: el producto de las dos magnitudes se queda quieto.', x('rz-llaves-tanque', 'Con **2 llaves** un tanque se llena en **15 minutos**. ¿Cuántas llaves para llenarlo en **6 minutos**?', { n0: 2, t0: 15, t: 6, max: 12 },
      '$2 \\cdot 15 = 30$ y $30 \\div 6 = 5$ llaves.', 'Más rápido pide más llaves: multiplica llaves por minutos.')],
    ['alg-12f', 'Directa: pasa por la unidad y multiplica.', x('rz-gasolina', 'Un camión recorre **96 km** con **8 litros**. Tiene **30 litros**. ¿Hasta dónde llega?', { L0: 8, km0: 96, L: 30, max: 400, paso: 20 },
      '$96 \\div 8 = 12$ km por litro y $30 \\cdot 12 = 360$ km.', 'Halla cuántos kilómetros anda con un litro.')],
    ['alg-12f', 'Inversa: menos trabajadores, más días.', x('rz-pintores', '**6 pintores** hacen un trabajo en **10 días**. ¿En cuántos días lo hacen **4 pintores**?', { n0: 6, d0: 10, n: 4, max: 20 },
      '$6 \\cdot 10 = 60$ jornadas y $60 \\div 4 = 15$ días.', 'Con menos pintores, ¿tardan más o menos? Cuenta las jornadas.')],
    ['alg-13', 'Si conoces un porcentaje, halla el 1 % o el 10 % y llega al 100 %.', x('rz-hallar-total', 'Una cuota inicial de **14 mil** es el **20 %** del precio. Estira hasta el precio completo.', { parte: 14, pc: 20, max: 120, paso: 5, que: 'cuota' },
      'El 20 % es 14, el 10 % es 7 y el 100 % es 70 mil.', 'Halla primero el 10 %.')],
    ['alg-13', 'Para pasar a porcentaje, lleva el total a 100.', x('rz-pinta-cien', 'En un club de **40 socios**, **12** son nuevos. Pinta el porcentaje de socios nuevos.', { parte: 12, total: 40, cosa: 'socio' },
      'Cada socio vale $100 \\div 40 = 2.5$ casillas: $12 \\cdot 2.5 = 30$ %.', 'El club completo llena las 100 casillas.')],
    ['alg-13c', 'Para volver al precio de antes se divide entre el factor.', x('rz-precio-original', 'Pagaste **72 mil** con un **20 %** de descuento. ¿Cuánto costaba?', { pagado: 72, d: 20, min: 40, max: 120, paso: 2 },
      '$72 \\div 0.8 = 90$ mil.', 'Los 72 mil son el 80 % del precio de antes.')],
    ['alg-13c', 'Con descuento se paga el resto del 100 %.', x('rz-etiqueta-desc', 'Una gorra de **45 mil** tiene **20 %** de descuento. ¿Cuánto se paga?', { P: 45, d: 20, max: 80, cosa: 'gorra' },
      '$45 \\cdot 0.8 = 36$ mil.', 'Se paga el 80 % del precio.')],
    ['alg-13d', 'Repetir un cambio es multiplicar por el factor varias veces.', x('rz-repite', 'Un ahorro de **2 000** pesos crece **10 %** cada mes. ¿Cuánto hay al cabo de **2 meses**?', { P0: 2000, pc: 10, n: 2, min: 2000, max: 2600, paso: 20, que: 'pesos' },
      '$2\\,000 \\cdot 1.1 = 2\\,200$ y $2\\,200 \\cdot 1.1 = 2\\,420$.', 'El segundo 10 % se calcula sobre lo que hay después del primer mes.')],
    ['alg-13d', 'Para volver, el aumento se calcula sobre lo que quedó.', x('rz-vuelve', 'Un precio baja **50 %**. ¿Cuánto debe subir para volver al de antes?', { d: 50, max: 120, paso: 10 },
      'De 100 queda 50; para volver hay que ganar 50, que es el 100 % de 50.', 'Compara lo que falta con lo que quedó.')],
  ]);
})();

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios amables por lección.
ARI.calienta('alg-12', [
  ARI.x('rz-receta-jugo', 'Un refresco lleva **1 vaso de jugo por cada 3 de agua**. En la jarra hay **4 vasos de jugo**. Echa el agua.', { a: 1, b: 3, ja: 4, max: 20 },
    'Hay 4 veces la receta: $4 \\cdot 3 = 12$ vasos de agua. Así $1 : 3$ y $4 : 12$ saben igual.', 'Cada vaso de jugo pide su propio grupo de vasos de agua.'),
  ARI.x('rz-precio-unidad', 'Una bolsa de **5 panes** cuesta **4 000 pesos**. Mueve la perilla hasta el precio de **un** pan.', { n: 5, P: 4000, paso: 100, max: 2000, cosa: 'pan' },
    '$4\\,000 \\div 5 = 800$ pesos cada pan, porque $5 \\cdot 800 = 4\\,000$.', 'Reparte el precio de la bolsa en partes iguales, una para cada pan.')]);
ARI.calienta('alg-12e', [
  ARI.x('rz-balanza-prop', 'Completa la proporción $\\tfrac{1}{4} = \\tfrac{5}{x}$ y mira si la balanza queda quieta.', { a: 1, b: 4, c: 5, max: 30 },
    'Arriba se multiplicó por 5, y abajo también: $4 \\cdot 5 = 20$. Los productos en cruz dan lo mismo: $1 \\cdot 20 = 4 \\cdot 5$.', 'Mira por cuánto se multiplicó el número de arriba y haz lo mismo abajo.'),
  ARI.x('rz-llaves-tanque', 'Con **2 llaves** un tanque se llena en **10 minutos**. ¿Cuántas llaves hay que abrir para llenarlo en **5 minutos**?', { n0: 2, t0: 10, t: 5, max: 8 },
    'La mitad del tiempo pide el doble de llaves: $2 \\cdot 10 = 20$ y $20 \\div 5 = 4$ llaves.', 'Hay que tardar la mitad. Piensa qué debe pasar entonces con las llaves.')]);
ARI.calienta('alg-12f', [
  ARI.x('rz-unidad-camino', '**3 helados** cuestan **6 mil pesos**. ¿Cuánto cuestan **5 helados**?', { n0: 3, P0: 6, n: 5, max: 20, cosa: 'helado' },
    'Un helado cuesta $6 \\div 3 = 2$ mil, y cinco cuestan $5 \\cdot 2 = 10$ mil.', 'Halla primero lo que cuesta un solo helado.'),
  ARI.x('rz-pintores', '**2 pintores** pintan una casa en **6 días**. Trabajando igual, ¿en cuántos días la pintan **3 pintores**?', { n0: 2, d0: 6, n: 3, max: 12 },
    'La casa pide $2 \\cdot 6 = 12$ jornadas. Entre 3 pintores son $12 \\div 3 = 4$ días.', 'Con más pintores se tarda menos. Cuenta todo el trabajo y repártelo.')]);
ARI.calienta('alg-13', [
  ARI.x('rz-pinta-cien', 'De **10 dulces**, **3** son de menta. Pinta en la cuadrícula de 100 el **porcentaje** de dulces de menta.', { parte: 3, total: 10, cosa: 'dulce' },
    'Cada dulce vale $100 \\div 10 = 10$ casillas: $3 \\cdot 10 = 30$, el $30\\,\\%$.', 'Reparte las 100 casillas entre los 10 dulces y pinta las de los de menta.'),
  ARI.x('rz-bus-sillas', 'Una buseta tiene **20 sillas** y van **10 ocupadas**. Arrastra el porcentaje de sillas **ocupadas**.', { total: 20, ocup: 10 },
    '10 es la mitad de 20, y la mitad de 100 es 50: va ocupado el $50\\,\\%$.', 'Mira qué parte de las sillas está ocupada y toma esa misma parte de 100.')]);
ARI.calienta('alg-13c', [
  ARI.x('rz-etiqueta-desc', 'Un libro de **20 mil** tiene **10 %** de descuento. Arrastra el precio que se paga.', { P: 20, d: 10, max: 30, cosa: 'libro' },
    'El $10\\,\\%$ de 20 mil son 2 mil. Se pagan $20 - 2 = 18$ mil.', 'El 10 % es la décima parte del precio: hállala y quítala.'),
  ARI.x('rz-cuanto-subio', 'Una entrada pasó de **10 mil** a **15 mil**. ¿Qué porcentaje subió?', { a: 10, b: 15, max: 100 },
    'Subió 5 mil, que es la mitad de los 10 mil de antes: el $50\\,\\%$.', 'Compara lo que subió con lo que costaba antes: ¿qué parte es?')]);
ARI.calienta('alg-13d', [
  ARI.x('rz-repite', 'Hoy tienes **1 000 puntos** en un juego y cada día aumentan un **10 %**. ¿Cuántos tendrás dentro de **2 días**?', { P0: 1000, pc: 10, n: 2, min: 1000, max: 1400, paso: 10, que: 'puntos' },
    'El primer día: $1\\,000 + 100 = 1\\,100$. El segundo se suma el $10\\,\\%$ de 1 100, que es 110: quedan $1\\,210$.', 'El segundo aumento se saca de los puntos que hay después del primer día.'),
  ARI.x('rz-dos-descuentos', 'Una tienda rebaja **la mitad**, el 50 %, y en caja quita **la mitad de lo que queda**. ¿A qué descuento **único** equivale?', { a: 50, b: 50, max: 100 },
    'De 100 quedan 50, y de 50 quedan 25. Se quitaron 75 de 100: un descuento del $75\\,\\%$.', 'Sigue un precio de 100: córtalo por la mitad dos veces y mira cuánto se quitó en total.')]);
