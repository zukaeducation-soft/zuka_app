// Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): el promedio, los repartos
// proporcionales, el interés simple y los problemas de varios pasos. Ocho ejercicios dibujados por lección; el último, en
// movimiento. Contextos de aquí (la vaca para el asado, la cosecha de café, la cooperativa, las notas del colegio, el bus).
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  // ============================================================================== 1 · el promedio
  const l1 = leccion('ari-problemas-1', 'El promedio', guion(
    ['Nivelar torres', 'El promedio es el nivel parejo que queda si lo que les sobra a unos se les pasa a otros: $(6 + 2 + 5 + 3) \\div 4 = 4$.'],
    ['La suma escondida', 'Promedio por cantidad da la suma de todos: si tres promedian 5, entre los tres hay $3 \\cdot 5 = 15$.'],
    ['El dato que falta', 'Para promediar 4 en cuatro quices hay que sumar 16; si ya hay 12, el último debe ser $16 - 12 = 4$.'],
    ['Alguien entra o sale', 'Se comparan las sumas de antes y de después: la diferencia es lo que trajo o se llevó esa persona.'],
    ['Notas que pesan más', 'En el promedio ponderado cada nota se multiplica por su peso en decimal y se suman los aportes.']), [
    x('pb-nivela', 'Cinco recolectores llenaron **7, 3, 6, 2 y 7** costales de café. Sube o baja la línea hasta el nivel en que **todas las torres quedan iguales** si se pasan costales de unas a otras.', { h: [7, 3, 6, 2, 7], cosa: 'costales' },
      'Si las torres altas les pasan costales a las bajas, todas quedan en 5: $7 + 3 + 6 + 2 + 7 = 25$ y $25 \\div 5 = 5$. Ese nivel parejo es el promedio.',
      'Lo que les sobra a las torres altas tiene que alcanzar justo para llenar lo que les falta a las bajas.'),
    x('pb-suma-total', '**6** amigos hicieron una vaca para el asado y cada uno puso, **en promedio**, **15 000** pesos. Mueve la perilla hasta la plata que hay en la vaca.', { n: 6, prom: 15, max: 150, paso: 5, quien: 'amigos' },
      'Promedio por cantidad da la suma: $6 \\cdot 15\\,000 = 90\\,000$ pesos. Si se repartiera por igual, a cada uno le volverían 15 000.',
      'El promedio es lo que tendría cada uno si todo se repartiera igual. ¿Cuánto hay entonces entre todos?'),
    x('pb-cual-promedio', 'Cada tarjeta muestra cuántas docenas de arepas vendió un puesto en varios días. Toca **todas** las que tienen un promedio de **6** docenas por día.', { m: 6, grupos: [[4, 8, 6], [5, 5, 9], [10, 2, 6, 6], [7, 7, 7, 1], [9, 3, 6], [6, 6, 5]] },
      '$4 + 8 + 6 = 18$, $10 + 2 + 6 + 6 = 24$ y $9 + 3 + 6 = 18$ dan 6 al repartir. Las otras dan $\\tfrac{19}{3}$, $5.5$ y $\\tfrac{17}{3}$.',
      'Mira cuánto sobra por encima de la línea punteada y cuánto falta por debajo: en las buenas, las dos cosas son iguales.'),
    x('pb-falta-dato', 'Valentina sacó **3.2**, **4.0** y **3.5** en tres parciales de química. Sube la última barra hasta la nota que necesita en el **cuarto** para que su promedio sea **3.6**.', { notas: [32, 40, 35], meta: 36, et: ['1.º', '2.º', '3.º', '4.º'] },
      'Para promediar 3.6 en cuatro notas, la suma debe ser $4 \\cdot 3.6 = 14.4$. Ya tiene $3.2 + 4.0 + 3.5 = 10.7$; le faltan $14.4 - 10.7 = 3.7$.',
      'Piensa primero cuánto deben sumar las cuatro notas para que el promedio sea el que ella quiere.'),
    x('pb-entra-sale', 'En una buseta van **4** pasajeros con edad promedio de **30** años. Sube una niña y el promedio de los **5** baja a **26** años. Mueve la perilla hasta la edad de la niña.', { n: 4, a: 30, b: 26, modo: 'entra', quien: 'la niña', u: 'años', max: 60 },
      'Antes sumaban $4 \\cdot 30 = 120$ años; ahora suman $5 \\cdot 26 = 130$. La niña trajo la diferencia: $130 - 120 = 10$ años.',
      'Convierte cada promedio en una suma total de edades, antes y después. La diferencia es la de quien subió.'),
    x('pb-ponderado', 'En el colegio los talleres valen **30 %**, el quiz **20 %** y el examen final **50 %**. Andrés sacó **4.5**, **3.0** y **3.8**. Arrastra lo que aporta cada nota y la nota del período.', {
      items: [['talleres', 30, '4.5'], ['quiz', 20, '3.0'], ['examen final', 50, '3.8']], metas: ['1.35', '0.6', '1.9', '3.85'], fichas: ['1.35', '0.6', '1.9', '3.85', '3.77', '13.5', '0.3'],
      mira: ['Multiplica la nota de los talleres por su peso en decimal: 30 % es 0.30.', 'El quiz pesa 20 %: multiplica su nota por 0.20.', 'El examen final pesa la mitad: multiplica su nota por 0.50.', 'Suma los tres aportes: esa es la nota del período.'],
      trampas: { '3:3.77': 'Ese es el promedio simple de las tres notas: aquí el examen final pesa más que el quiz.', '0:13.5': 'Multiplicaste por 3 en vez de por 0.30: el porcentaje se pasa a decimal.', '1:0.3': 'Revisa el decimal: 3.0 por 0.20 da 0.6.' }, ok: 'La nota que más pesa mueve más el resultado: 3.85.' },
      'Cada nota se multiplica por su peso en decimal: $4.5 \\cdot 0.30 = 1.35$, $3.0 \\cdot 0.20 = 0.6$ y $3.8 \\cdot 0.50 = 1.9$. Juntas: $1.35 + 0.6 + 1.9 = 3.85$.',
      'El porcentaje dice cuánto pesa cada nota: pásalo a decimal y multiplica antes de sumar.'),
    x('pb-trampa-promedios', 'En **once A** hay **10** estudiantes con promedio **4.0** y en **once B**, **30** con promedio **3.0**. Corre el apoyo de la balanza hasta el **promedio de los 40** juntos.', { g: [[10, 400, 'once A'], [30, 300, 'once B']] },
      'Se juntan todas las notas: $10 \\cdot 4.0 + 30 \\cdot 3.0 = 40 + 90 = 130$, y se reparten entre 40: $130 \\div 40 = 3.25$. No es 3.5: el grupo grande pesa más.',
      'El grupo con más estudiantes jala el promedio hacia su lado: no te quedes en la mitad entre 3.0 y 4.0.'),
    x('pb-tiro-promedio', 'Los vasos se van a conectar por abajo y el jugo quedará al mismo nivel. Estira hasta ese **nivel** y toca **Probar**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Tres vasos con $4$, $10$ y $7$', h: [4, 10, 7] },
      { q: 'Cuatro vasos con $2$, $9$, $5$ y $8$', h: [2, 9, 5, 8] },
      { q: 'Cinco vasos con $12$, $3$, $6$, $11$ y $8$', h: [12, 3, 6, 11, 8] }] },
      '$4 + 10 + 7 = 21$ y $21 \\div 3 = 7$; $2 + 9 + 5 + 8 = 24$ y $24 \\div 4 = 6$; $12 + 3 + 6 + 11 + 8 = 40$ y $40 \\div 5 = 8$.',
      'Suma el jugo de todos los vasos y repártelo en partes iguales entre ellos.'),
  ]);

  // ============================================================================== 2 · repartos proporcionales
  const l2 = leccion('ari-problemas-2', 'Repartos proporcionales', guion(
    ['En proporción', 'Repartir en proporción es dar más a quien puso más: quien puso el doble recibe el doble.'],
    ['Por partes', 'En 3 : 5 hay $3 + 5 = 8$ partes iguales; el total se divide entre 8 y cada uno toma sus partes.'],
    ['Por aportes o por horas', 'Cada peso puesto o cada hora trabajada es una parte del mismo tamaño.'],
    ['Al revés', 'En el reparto inverso, a más faltas o más distancia, menos se recibe: partes por faltas da lo mismo para todos.'],
    ['Comprobar', 'Un reparto bien hecho suma el total y cada parte vale lo mismo.']), [
    x('pb-bolsa-partes', 'Tres socios reparten **200 000** pesos de ganancia en la razón **2 : 3 : 5**. Mueve la perilla hasta **cuánto vale una parte**.', { total: 200, partes: [2, 3, 5], nombres: ['Luz', 'Omar', 'Rita'], max: 50, paso: 5 },
      'Son $2 + 3 + 5 = 10$ partes iguales: $200\\,000 \\div 10 = 20\\,000$. Luz recibe 40 000, Omar 60 000 y Rita 100 000, que suman 200 000.',
      'Cuenta primero cuántas partes iguales hay en total, sin importar cuántas personas sean.'),
    x('pb-vaca-vuelto', 'Para el asado, Juan puso **10 000**, Lina **15 000** y Mateo **25 000**. Sobraron **20 000**. Corre las cercas para devolver el vuelto **en proporción** a lo que puso cada uno.', { aportes: [10, 15, 25], nombres: ['Juan', 'Lina', 'Mateo'], sobra: 20 },
      'Pusieron $10 + 15 + 25 = 50$ mil y sobraron 20 mil: cada mil puesto devuelve $20 \\div 50 = 0.4$ mil. Juan recibe 4 000, Lina 6 000 y Mateo 10 000.',
      'Quien puso más debe recibir más. Mira qué parte del total puso cada uno y dale esa parte del vuelto.'),
    x('pb-horas-cosecha', 'En la finca, Rosa recogió café **6** horas, Iván **8** y Nubia **10**. El patrón paga **480 000** por todo, según las horas. Arrastra cuánto vale una hora y el pago de cada uno.', {
      horas: [6, 8, 10], nombres: ['Rosa', 'Iván', 'Nubia'], total: '480 000', metas: ['20 000', '120 000', '160 000', '200 000'], fichas: ['20 000', '120 000', '160 000', '200 000', '24 000', '80 000', '100 000'],
      mira: ['Reparte el pago entre todas las horas trabajadas: 6 + 8 + 10.', 'Rosa trabajó 6 horas: multiplica por lo que vale una hora.', 'Iván trabajó 8 horas: multiplica por lo que vale una hora.', 'Nubia trabajó 10 horas: multiplica por lo que vale una hora.'],
      trampas: { '0:24 000': '24 son las horas, no la plata de una hora.', '1:160 000': 'Ese sería un reparto por igual: Rosa trabajó menos horas.', '3:160 000': 'Ese sería un reparto por igual: Nubia trabajó más horas.' }, ok: 'Cada hora vale lo mismo: quien trabajó más, cobra más.' },
      'Son $6 + 8 + 10 = 24$ horas: $480\\,000 \\div 24 = 20\\,000$ por hora. Rosa $6 \\cdot 20\\,000 = 120\\,000$, Iván $160\\,000$ y Nubia $200\\,000$.',
      'Primero averigua cuánto se paga por una sola hora; después cada uno cobra sus horas.'),
    x('pb-faltas-partes', 'Un bono de **260 000** se reparte entre tres empleados **inversamente** a sus faltas: Sara faltó **2** días, Tomás **3** y Elena **4**. Arma la pila de partes de cada uno: **partes por faltas** debe dar lo mismo para los tres.', { faltas: [2, 3, 4], nombres: ['Sara', 'Tomás', 'Elena'], total: 260, max: 8 },
      'Partes $6$, $4$ y $3$: $6 \\cdot 2 = 4 \\cdot 3 = 3 \\cdot 4 = 12$. Son 13 partes de $260\\,000 \\div 13 = 20\\,000$: Sara 120 000, Tomás 80 000 y Elena 60 000.',
      'Busca un número que se pueda dividir entre 2, entre 3 y entre 4: cada pila es ese número dividido entre las faltas.'),
    x('pb-fincas-camino', 'Un camión lleva **90** bultos de abono a dos fincas, **inversamente** a la distancia: La Esperanza queda a **2 km** y El Roble a **4 km**. Mueve la perilla hasta los bultos de **La Esperanza**.', { total: 90, km: [2, 4], nombres: ['La Esperanza', 'El Roble'], paso: 5 },
      'Inverso: bultos por kilómetros da lo mismo. Con 60 y 30: $60 \\cdot 2 = 120$ y $30 \\cdot 4 = 120$. La finca que está a la mitad de la distancia recibe el doble.',
      'La finca que está más cerca recibe más. ¿Cuántas veces más cerca está una que la otra?'),
    x('pb-reparto-revisa', 'Revisa estos repartos. Toca **todos** los que están bien: suman el total y respetan la razón (el primer número va con la primera parte).', { casos: [
      { tot: 300, r: [1, 2], v: [100, 200] }, { tot: 300, r: [1, 2], v: [150, 150] }, { tot: 240, r: [3, 5], v: [90, 150] },
      { tot: 240, r: [3, 5], v: [90, 160] }, { tot: 500, r: [2, 3], v: [200, 300] }, { tot: 500, r: [2, 3], v: [300, 200] }] },
      '$100$ y $200$ (partes de 100), $90$ y $150$ (partes de 30) y $200$ y $300$ (partes de 100) están bien. Los otros reparten por igual, suman 250 o van al revés.',
      'Divide el total entre la suma de la razón: así sabes cuánto vale una parte y qué le toca a cada uno.'),
    x('pb-total-desde-parte', 'Ana y su primo repartieron lo que ganaron vendiendo mangos en la razón **3 : 4**. A Ana le tocaron **45 000**. Mueve la perilla hasta el **total** que se repartió.', { r: [3, 4], quien: 'Ana', parte: 45, max: 150, paso: 5 },
      'Las 3 partes de Ana son 45 000: una parte vale $45\\,000 \\div 3 = 15\\,000$. El total son $3 + 4 = 7$ partes: $7 \\cdot 15\\,000 = 105\\,000$.',
      'Si sabes cuánto valen las partes de Ana, puedes saber cuánto vale una sola parte y luego todas.'),
    x('pb-tiro-tajada', 'Estira hasta la **tajada** que le toca a la persona marcada en la barra. Puedes fallar **una** vez.', { tiros: [
      { q: '$120$ mil en $1 : 2 : 3$; Juan tiene la parte de 3', tot: 120, r: [1, 2, 3], i: 2, nombre: 'Juan' },
      { q: '$90$ mil en $4 : 5$; Eva tiene la parte de 4', tot: 90, r: [4, 5], i: 0, nombre: 'Eva' },
      { q: '$150$ mil en $2 : 3$; Leo tiene la parte de 3', tot: 150, r: [2, 3], i: 1, nombre: 'Leo' }] },
      '$120 \\div 6 = 20$ y $3 \\cdot 20 = 60$; $90 \\div 9 = 10$ y $4 \\cdot 10 = 40$; $150 \\div 5 = 30$ y $3 \\cdot 30 = 90$ mil.',
      'Divide la bolsa entre el total de partes y multiplica por las partes de esa persona.'),
  ]);

  // ============================================================================== 3 · interés simple
  const l3 = leccion('ari-problemas-3', 'Interés simple', guion(
    ['Prestar cuesta', 'El capital es lo prestado, la tasa el porcentaje que se cobra por periodo y el tiempo, cuántos periodos.'],
    ['La escalera', 'Con interés simple, cada mes se cobra lo mismo: el porcentaje siempre se saca del capital.'],
    ['La fórmula', '$I = C \\cdot r \\cdot t$ con la tasa en decimal; el monto es $C + I$.'],
    ['Meses y años', 'Tasa y tiempo van en la misma unidad: una tasa anual entre 12 da la mensual.'],
    ['Simple y compuesto', 'En el compuesto se cobra interés sobre el interés y los escalones crecen; en el simple son iguales.']), [
    x('pb-escalera-interes', 'La cooperativa le presta **500 000** a don Jairo al **2 %** mensual de interés simple. Sube el primer escalón hasta el interés de **un mes**: los demás meses suben igual.', { C: 500, r: 2, meses: 6 },
      'El 2 % es 2 de cada 100: $500\\,000 \\cdot 0.02 = 10\\,000$ cada mes. Con interés simple el escalón no cambia: en 6 meses son $60\\,000$.',
      'Calcula el 2 % de la deuda: parte 500 000 en 100 partes iguales y toma 2 de ellas.'),
    x('pb-cdt-anos', 'Marta abre un CDT de **2 000 000** al **6 %** anual de interés simple, por **3** años. Mueve la perilla hasta el **interés total** que gana.', { C: 2000, r: 6, t: 3, max: 600, paso: 20 },
      'Cada año gana $2\\,000\\,000 \\cdot 0.06 = 120\\,000$. En 3 años iguales: $3 \\cdot 120\\,000 = 360\\,000$. Es $I = C \\cdot r \\cdot t$.',
      'Halla primero lo que gana en un año; con interés simple, cada año gana lo mismo.'),
    x('pb-formula-interes', 'Un préstamo de **800 000** al **3 %** mensual por **5** meses. Arrastra la tasa en decimal, el interés de un mes, el de los 5 meses y el **monto** que se paga al final.', {
      C: 800, r: 3, t: 5, metas: ['0.03', '24 000', '120 000', '920 000'], fichas: ['0.03', '24 000', '120 000', '920 000', '0.3', '240 000', '824 000'],
      mira: ['Tres por ciento es 3 de cada 100: escríbelo con dos cifras decimales.', 'Multiplica lo prestado por la tasa en decimal.', 'Cada mes se paga lo mismo: multiplica por los 5 meses.', 'El monto es lo prestado más todos los intereses.'],
      trampas: { '0:0.3': '0.3 sería el 30 %: el 3 % es 3 de cada 100.', '1:240 000': 'Con 0.3 sale ese número: el 3 % es 0.03.', '3:824 000': 'Ese es el monto después de un solo mes.' }, ok: 'Al final se pagan 920 000: lo prestado más 120 000 de intereses.' },
      '$3\\,\\% = 0.03$; un mes: $800\\,000 \\cdot 0.03 = 24\\,000$; cinco meses: $5 \\cdot 24\\,000 = 120\\,000$; monto: $800\\,000 + 120\\,000 = 920\\,000$.',
      'Primero el porcentaje en decimal, después un mes y luego todos los meses; el monto suma lo prestado y los intereses.'),
    x('pb-ano-en-meses', 'Un préstamo de **400 000** al **18 %** anual de interés simple se paga en **8 meses**. Mueve la perilla hasta el interés de esos **8 meses**.', { C: 400, r: 18, meses: 8, max: 150, paso: 3 },
      'El 18 % es de un año: al mes es $18 \\div 12 = 1.5\\,\\%$, o sea $400\\,000 \\cdot 0.015 = 6\\,000$. En 8 meses: $8 \\cdot 6\\,000 = 48\\,000$.',
      'La tasa es de un año entero. Reparte el interés de un año en 12 meses y toma solo los del préstamo.'),
    x('pb-cuantos-meses', 'Laura le presta a su hermano **600 000** al **1.5 %** mensual de interés simple. Arrastra por la regla hasta **cuántos meses** pasan para que gane **54 000**.', { C: 600, r: 1.5, meta: 54, max: 24 },
      'Cada mes gana $600\\,000 \\cdot 0.015 = 9\\,000$. Para juntar $54\\,000$: $54\\,000 \\div 9\\,000 = 6$ meses.',
      'Halla lo que gana en un mes y mira cuántas veces cabe en lo que quiere ganar.'),
    x('pb-cual-tasa', 'Pedro pidió **500 000** prestados y en **4** meses pagó **60 000** de interés simple. Gira la aguja hasta la **tasa mensual**.', { C: 500, I: 60, t: 4 },
      'En un mes pagó $60\\,000 \\div 4 = 15\\,000$. Y $15\\,000 \\div 500\\,000 = 0.03$: la tasa es del 3 % mensual.',
      'Averigua cuánto interés se paga en un solo mes y compáralo con lo prestado.'),
    x('pb-simple-compuesto', 'Cada tarjeta muestra una cuenta mes a mes. Toca **todas** las que crecen con **interés simple**.', { casos: [[100, 110, 120, 130], [100, 110, 121, 133.1], [200, 206, 212, 218], [400, 440, 484, 532.4], [500, 515, 530, 545], [300, 330, 360, 400]] },
      'Con interés simple el salto es siempre el mismo: $+10$, $+6$ y $+15$. En las otras el salto crece ($10, 11, 12.1$ y $40, 44, 48.4$: interés sobre el interés) o cambia sin orden.',
      'Resta cada número del siguiente: si el salto se repite siempre, el interés es simple.'),
    x('pb-tiro-alcancia', 'Estira hasta el **interés total**, en miles, que gana cada alcancía. Puedes fallar **una** vez.', { tiros: [
      { q: '$200\\,000$ al $3\\,\\%$ mensual por $4$ meses', C: 200, r: 3, t: 4 },
      { q: '$500\\,000$ al $1\\,\\%$ mensual por $7$ meses', C: 500, r: 1, t: 7 },
      { q: '$400\\,000$ al $2.5\\,\\%$ mensual por $3$ meses', C: 400, r: 2.5, t: 3 }] },
      '$200\\,000 \\cdot 0.03 \\cdot 4 = 24\\,000$; $500\\,000 \\cdot 0.01 \\cdot 7 = 35\\,000$; $400\\,000 \\cdot 0.025 \\cdot 3 = 30\\,000$.',
      'Interés de un mes por el número de meses: capital por tasa en decimal por tiempo.'),
  ]);

  // ============================================================================== 4 · problemas de varios pasos
  const l4 = leccion('ari-problemas-4', 'Problemas de varios pasos', guion(
    ['Una historia con números', 'Cada frase del problema es un paso; la pregunta dice qué se busca.'],
    ['Separar los datos', 'Se anota qué se sabe, qué se pregunta y qué datos sobran.'],
    ['Dibujar con barras', 'Si uno tiene el triple, son 3 bloques iguales; si tiene 6 más, la barra lleva un pedazo extra.'],
    ['Plantear y hacia atrás', 'Primero el plan, después las cuentas. Si se conoce el final, se deshace cada paso desde el último.'],
    ['Estimar y comprobar', 'Una cuenta redondeada avisa si el resultado es razonable; al final, la respuesta debe cumplir la historia.']), [
    x('pb-bus-datos', 'El bus intermunicipal sale de la terminal con **38** pasajeros. En Rionegro se bajan **12** y se suben **9**. El pasaje cuesta **18 000**. Pon cada dato en su lugar y cuántos **llegan** a La Ceja.', {
      paradas: ['Terminal', 'Rionegro', 'La Ceja'], sobra: '18 000', metas: ['38', '12', '9', '35'], fichas: ['38', '12', '9', '35', '18 000', '59', '41'],
      mira: ['¿Con cuántos pasajeros arranca el bus?', '¿Cuántos se bajan en la parada del medio?', '¿Cuántos se suben ahí?', 'Los que llegan: a los del comienzo quítales los que bajaron y súmales los que subieron.'],
      trampas: { '3:59': 'Sumaste también los que bajaron: esos se restan.', '3:41': 'Restaste los que subieron: esos se suman.', '0:18 000': 'Ese es el precio del pasaje: no cuenta personas.' }, ok: '38 − 12 + 9 = 35 pasajeros; el pasaje no hacía falta.' },
      'Se separan los datos: salen 38, bajan 12, suben 9. Llegan $38 - 12 + 9 = 35$. El precio del pasaje es un dato que sobra para esta pregunta.',
      'Antes de calcular, pregúntate qué cuenta personas y qué cuenta plata: no todos los datos sirven.'),
    x('pb-barras-veces', 'Camila tiene el **triple** de láminas del álbum que Andrés. Entre los dos tienen **84**. Estira la barra de Andrés hasta cuántas tiene: la de Camila crece tres veces.', { veces: 3, total: 84, a: 'Andrés', b: 'Camila', max: 40 },
      'Andrés es 1 bloque y Camila 3: son 4 bloques iguales. $84 \\div 4 = 21$: Andrés tiene 21 y Camila $3 \\cdot 21 = 63$.',
      'Dibuja: Andrés es un bloque y Camila tres bloques iguales. ¿Cuántos bloques hay en total?'),
    x('pb-barras-mas', 'Luisa y Pedro ahorraron **95 000** entre los dos. Luisa tiene **15 000** más que Pedro. Estira la barra de Pedro hasta lo que tiene, en miles.', { total: 95, mas: 15, a: 'Pedro', b: 'Luisa', max: 95, paso: 5 },
      'Si a Luisa se le quitan los 15 000 de más, quedan dos barras iguales: $95 - 15 = 80$ y $80 \\div 2 = 40$. Pedro tiene 40 000 y Luisa 55 000.',
      'Quita primero lo que Luisa tiene de más: lo que queda se reparte en dos barras iguales.'),
    x('pb-plan-tienda', 'Una tienda compra **4** cajas de **24** gaseosas a **30 000** la caja y vende cada gaseosa a **1 800**. Antes de calcular, sigue el plan: arrastra el resultado de cada paso.', {
      cajas: 4, por: 24, costo: 30000, precio: 1800, et: ['gaseosas compradas', 'plata de la venta', 'costo de las cajas', 'ganancia'],
      metas: ['96', '172 800', '120 000', '52 800'], fichas: ['96', '172 800', '120 000', '52 800', '43 200', '292 800', '28'],
      mira: ['¿Cuántas gaseosas hay en 4 cajas de 24?', 'Cada gaseosa se vende a 1 800: multiplica por todas.', 'Cada caja costó 30 000: multiplica por las cajas.', 'La ganancia es lo que entra menos lo que costó.'],
      trampas: { '0:28': '4 + 24 junta cajas y gaseosas: son 4 grupos de 24.', '1:43 200': 'Esa es la venta de una sola caja.', '3:292 800': 'Sumaste venta y costo: la ganancia es la diferencia.' }, ok: 'La tienda gana 52 800: 172 800 de venta menos 120 000 de costo.' },
      'Gaseosas: $4 \\cdot 24 = 96$. Venta: $96 \\cdot 1\\,800 = 172\\,800$. Costo: $4 \\cdot 30\\,000 = 120\\,000$. Ganancia: $172\\,800 - 120\\,000 = 52\\,800$.',
      'La ganancia es lo que entra por las ventas menos lo que se pagó: calcula cada una por separado.'),
    x('pb-hacia-atras', 'Sofía gastó la **mitad** de su plata en un libro, después pagó **8 000** de bus y le quedaron **12 000**. Trabaja **hacia atrás**: arrastra cada paso deshecho y cuánto tenía.', {
      pasos: ['mitad: libro', '− 8 000: bus'], fin: '12 000', metas: ['+ 8 000', '20 000', '× 2', '40 000'], fichas: ['+ 8 000', '20 000', '× 2', '40 000', '− 8 000', '÷ 2', '4 000'],
      mira: ['El último paso fue pagar 8 000 de bus: para deshacerlo, devuélvelos.', 'Escribe cuánto tenía antes de pagar el bus.', 'Antes había gastado la mitad: ¿qué deshace partir en dos?', 'Escribe cuánto tenía al comienzo.'],
      trampas: { '0:− 8 000': 'Hacia atrás cada paso se deshace: lo que se restó, se suma.', '2:÷ 2': 'Gastó la mitad: para deshacerlo se multiplica por 2.', '1:4 000': 'Restaste los 8 000 otra vez: hay que devolverlos.' }, ok: '40 000 ÷ 2 = 20 000 y 20 000 − 8 000 = 12 000.' },
      'Desde el final: $12\\,000 + 8\\,000 = 20\\,000$ antes del bus, y $20\\,000 \\cdot 2 = 40\\,000$ antes del libro. Comprobación: la mitad de 40 000 es 20 000; menos 8 000, quedan 12 000.',
      'Empieza por lo último que pasó y haz lo contrario: lo que se restó se suma y lo que se partió se multiplica.'),
    x('pb-estima-mercado', 'En el mercado, el arroz cuesta **19 800**, el aceite **31 200** y la carne **48 900**. **Estima** el total redondeando cada precio a la decena de mil más cercana y lleva el punto a esa estimación.', { precios: [19800, 31200, 48900], nombres: ['arroz', 'aceite', 'carne'], max: 150, paso: 10 },
      'Redondeados: $20\\,000 + 30\\,000 + 50\\,000 = 100\\,000$. La cuenta exacta da $99\\,900$: la estimación sirve para saber que alcanza un billete de 100 000.',
      '19 800 está más cerca de 20 000 que de 10 000. Redondea cada precio antes de sumar.'),
    x('pb-revisa-respuesta', 'Un compañero resolvió estos problemas. **Comprueba** cada respuesta poniéndola en el problema y toca **todas** las que están bien.', { casos: [
      { t: 'Tres almuerzos y un jugo de 4 000: 37 000', r: 'almuerzo de 11 000', bien: true, c: '3 · 11 000 + 4 000 = 37 000' },
      { t: 'Un número y su triple suman 96', r: 'el número es 32', bien: false, c: '32 + 3 · 32 = 128, no 96' },
      { t: 'Iban 40 en el bus, suben 7 y bajan 12', r: 'quedan 45', bien: false, c: '40 + 7 − 12 = 35' },
      { t: 'Promedio de 6, 8 y 13', r: 'da 9', bien: true, c: '6 + 8 + 13 = 27 y 27 ÷ 3 = 9' },
      { t: 'Descuento del 10 % sobre 80 000', r: 'pagas 70 000', bien: false, c: 'el 10 % es 8 000: se pagan 72 000' }] },
      'Bien: $3 \\cdot 11\\,000 + 4\\,000 = 37\\,000$ y $27 \\div 3 = 9$. Mal: $32 + 96 = 128$ (era 24), $40 + 7 - 12 = 35$ y $80\\,000 - 8\\,000 = 72\\,000$.',
      'No vuelvas a resolver todo: pon la respuesta en el enunciado y mira si cada parte cuadra.'),
    x('pb-tiro-pasos', 'Resuelve cada problema por pasos y estira hasta la **respuesta**, en miles. Puedes fallar **una** vez.', { tiros: [
      { q: '3 cuadernos de $4$ mil y un lápiz de $2$ mil; pagó con $20$ mil. ¿Vueltas?', tipo: 'vueltas', pago: 20, items: [[3, 4], [1, 2]] },
      { q: 'Entre dos tienen $50$ mil y uno tiene $10$ mil más. ¿Cuánto tiene el menor?', tipo: 'mas', total: 50, mas: 10 },
      { q: 'Gastó la mitad y luego $5$ mil; le quedaron $12$ mil. ¿Cuánto tenía?', tipo: 'atras', fin: 12, resta: 5 }] },
      'Vueltas: $20 - (12 + 2) = 6$ mil. El menor: $(50 - 10) \\div 2 = 20$ mil. Hacia atrás: $(12 + 5) \\cdot 2 = 34$ mil.',
      'Dibuja cada historia con barras o trabájala desde el final antes de estirar.'),
  ]);

  return mundo('ari-problemas', [l1, l2, l3, l4], [
    ['ari-problemas-1', 'El dato que falta: promedio deseado por cantidad, menos lo que ya se tiene.', x('pb-falta-dato', 'Mateo lleva **4.1**, **2.8**, **3.5** y **4.4** en cuatro talleres. Sube la última barra hasta la nota que necesita en el **quinto** para que su promedio sea **3.8**.', { notas: [41, 28, 35, 44], meta: 38, et: ['1.º', '2.º', '3.º', '4.º', '5.º'] },
      '$5 \\cdot 3.8 = 19.0$; ya tiene $4.1 + 2.8 + 3.5 + 4.4 = 14.8$; le faltan $19.0 - 14.8 = 4.2$.',
      'Calcula cuánto deben sumar las cinco notas y resta lo que ya tiene.')],
    ['ari-problemas-1', 'Cuando alguien entra o sale, se comparan las sumas de antes y de después.', x('pb-entra-sale', 'En la buseta van **5** pasajeros con edad promedio de **22** años. Se baja uno y los **4** que quedan promedian **20** años. ¿Qué edad tiene quien se bajó?', { n: 5, a: 22, b: 20, modo: 'sale', quien: 'quien se bajó', u: 'años', max: 60 },
      'Antes sumaban $5 \\cdot 22 = 110$ años; ahora $4 \\cdot 20 = 80$. Quien se bajó se llevó $110 - 80 = 30$ años.',
      'Convierte los dos promedios en sumas de edades: la diferencia se fue con quien bajó.')],
    ['ari-problemas-2', 'Por partes: se suman las partes y el total se divide entre esa suma.', x('pb-bolsa-partes', 'Tres primos reparten **360 000** que ganaron vendiendo empanadas, en la razón **1 : 3 : 5**. Mueve la perilla hasta cuánto vale **una parte**.', { total: 360, partes: [1, 3, 5], nombres: ['Inés', 'Raúl', 'Paola'], max: 80, paso: 5 },
      '$1 + 3 + 5 = 9$ partes: $360\\,000 \\div 9 = 40\\,000$. Inés recibe 40 000, Raúl 120 000 y Paola 200 000.',
      'Cuenta todas las partes de la razón antes de dividir.')],
    ['ari-problemas-2', 'En el reparto inverso, cantidad por distancia da lo mismo en todos.', x('pb-fincas-camino', 'Una cooperativa reparte **120** bultos de semilla entre dos veredas, **inversamente** a la distancia: La Ceiba queda a **3 km** y Buenavista a **5 km**. ¿Cuántos bultos van a La Ceiba?', { total: 120, km: [3, 5], nombres: ['La Ceiba', 'Buenavista'], paso: 5 },
      '$75 \\cdot 3 = 225$ y $45 \\cdot 5 = 225$: bultos por kilómetros da lo mismo. La vereda más cercana recibe 75.',
      'La más cercana recibe más; cruza las distancias para saber las partes.')],
    ['ari-problemas-3', 'Hallar el tiempo: el interés pedido entre el interés de un mes.', x('pb-cuantos-meses', 'Jorge presta **800 000** al **2 %** mensual de interés simple. Arrastra por la regla hasta los meses que tarda en ganar **80 000**.', { C: 800, r: 2, meta: 80, max: 24 },
      'Cada mes: $800\\,000 \\cdot 0.02 = 16\\,000$. Y $80\\,000 \\div 16\\,000 = 5$ meses.',
      'Halla el interés de un mes y mira cuántos caben en 80 000.')],
    ['ari-problemas-3', 'Hallar la tasa: interés de un mes entre lo prestado.', x('pb-cual-tasa', 'Un préstamo de **1 200 000** cobró **72 000** de interés simple en **3** meses. Gira la aguja hasta la tasa **mensual**.', { C: 1200, I: 72, t: 3 },
      'En un mes: $72\\,000 \\div 3 = 24\\,000$, y $24\\,000 \\div 1\\,200\\,000 = 0.02$: el 2 % mensual.',
      'Primero el interés de un solo mes; después compáralo con lo prestado.')],
    ['ari-problemas-4', 'Con barras: uno es un bloque y el otro varios bloques iguales.', x('pb-barras-veces', 'Marta corrió **4** veces las vueltas a la cancha que corrió Diego. Entre los dos corrieron **75** vueltas. Estira la barra de Diego hasta las vueltas que corrió.', { veces: 4, total: 75, a: 'Diego', b: 'Marta', max: 30 },
      'Diego es 1 bloque y Marta 4: son 5 bloques. $75 \\div 5 = 15$: Diego 15 vueltas y Marta 60.',
      'Cuenta cuántos bloques iguales hay entre los dos.')],
    ['ari-problemas-4', 'Hacia atrás: se deshace cada paso desde el último.', x('pb-hacia-atras', 'En un juego, Nicolás **triplicó** sus puntos, después perdió **15** y quedó con **45**. Trabaja hacia atrás: arrastra cada paso deshecho y con cuántos puntos empezó.', {
      pasos: ['× 3: triplicó', '− 15: perdió'], fin: '45', metas: ['+ 15', '60', '÷ 3', '20'], fichas: ['+ 15', '60', '÷ 3', '20', '− 15', '× 3', '30'],
      mira: ['Lo último fue perder 15: para deshacerlo, súmalos.', 'Escribe los puntos que tenía antes de perder.', 'Antes había triplicado: ¿qué deshace multiplicar por 3?', 'Escribe con cuántos puntos empezó.'],
      trampas: { '0:− 15': 'Hacia atrás, lo que se perdió se devuelve: se suma.', '2:× 3': 'Triplicar se deshace dividiendo entre 3.', '1:30': 'Restaste los 15 otra vez: hay que devolverlos.' }, ok: '20 · 3 = 60 y 60 − 15 = 45.' },
      'Desde el final: $45 + 15 = 60$ y $60 \\div 3 = 20$. Comprobación: $20 \\cdot 3 = 60$ y $60 - 15 = 45$.',
      'Empieza por lo último y haz lo contrario de cada paso.')],
  ]);
})());

// Calentamiento del gimnasio: dos ejercicios amables por lección (spec 2026-12-28-gimnasio-aritmetica).
ARI.calienta('ari-problemas-1', [
  ARI.x('pb-nivela', 'Hay tres pilas de **3, 5 y 4** libros. Mueve la línea hasta la altura en que las tres quedarían **iguales**.', { h: [3, 5, 4], cosa: 'libros' },
    'Son $3 + 5 + 4 = 12$ libros y $12 \\div 3 = 4$ en cada pila.', 'Imagina que la pila alta le pasa un libro a la más baja.'),
  ARI.x('pb-suma-total', 'Cinco amigos hicieron una vaca y pusieron en promedio **10 mil** pesos cada uno. ¿Cuánto reunieron entre todos?', { n: 5, prom: 10, max: 80, paso: 5, quien: 'amigos' },
    'Es como si cada uno hubiera puesto lo mismo: $5 \\cdot 10 = 50$ mil pesos.', 'Haz de cuenta que todos pusieron justo el promedio.'),
]);
ARI.calienta('ari-problemas-2', [
  ARI.x('pb-bolsa-partes', 'Reparte **60 mil** pesos en la razón **1 : 2 : 3**. ¿Cuánto vale **una parte**?', { total: 60, partes: [1, 2, 3], nombres: ['Eva', 'Tomás', 'Inés'], max: 30, paso: 5 },
    '$1 + 2 + 3 = 6$ partes y $60 \\div 6 = 10$ mil cada una.', 'Cuenta cuántas partes hay entre las tres personas.'),
  ARI.x('pb-total-desde-parte', 'Un premio se repartió en la razón **2 : 3**. A Leo, que tenía **dos** partes, le tocaron **20 mil** pesos. ¿De cuánto era el premio?', { r: [2, 3], quien: 'Leo', parte: 20, max: 80, paso: 5 },
    'Cada parte vale $20 \\div 2 = 10$ mil y son $2 + 3 = 5$ partes: $5 \\cdot 10 = 50$ mil.', 'Parte en dos lo de Leo para saber cuánto vale una sola parte.'),
]);
ARI.calienta('ari-problemas-3', [
  ARI.x('pb-escalera-interes', 'Un préstamo de **200 mil** pesos cobra el **5 % mensual**. Pon la altura del escalón de **un mes**.', { C: 200, r: 5, meses: 3 },
    'El 5 % de 200 mil es $200 \\cdot 0.05 = 10$ mil pesos, lo mismo cada mes.', 'Son 5 por cada 100, y aquí hay dos veces cien.'),
  ARI.x('pb-cuantos-meses', 'Un ahorro de **1 000 000** gana el **1 %** cada mes. ¿En cuántos meses habrá ganado **50 mil** pesos?', { C: 1000, r: 1, meta: 50, max: 12 },
    'Cada mes gana $1\\,000 \\cdot 0.01 = 10$ mil y $50 \\div 10 = 5$ meses.', 'Halla primero cuánto gana en un solo mes.'),
]);
ARI.calienta('ari-problemas-4', [
  ARI.x('pb-barras-veces', 'Leo y Sara tienen **30** láminas entre los dos. Sara tiene el **doble** que Leo. ¿Cuántas tiene Leo?', { veces: 2, total: 30, a: 'Leo', b: 'Sara', max: 40 },
    'Son $1 + 2 = 3$ bloques iguales y $30 \\div 3 = 10$ láminas para Leo.', 'Dibuja un bloque para Leo y dos iguales para Sara.'),
  ARI.x('pb-hacia-atras', 'Pensé un número, lo **dupliqué** y le **sumé 5**. Me dio **25**. Arma el camino de vuelta.', { pasos: ['× 2', '+ 5'], fin: '25', metas: ['− 5', '20', '÷ 2', '10'], fichas: ['− 5', '20', '÷ 2', '10', '+ 5', '× 2', '30'],
    mira: ['Lo último que hice fue sumar 5: eso se deshace primero.', 'A 25 quítale lo que se le sumó.', 'Duplicar se deshace partiendo en dos.', 'Parte en dos lo que quedó.'], trampas: { '0:+ 5': 'Hacia atrás, lo que se sumó se quita.', '2:× 2': 'Duplicar otra vez no lo deshace: hay que partir en dos.', '1:30': 'Volviste a sumar 5: había que quitarlo.' }, ok: '10 · 2 = 20 y 20 + 5 = 25.' },
    'Desde el final: $25 - 5 = 20$ y $20 \\div 2 = 10$. Comprobación: $10 \\cdot 2 + 5 = 25$.', 'Empieza por lo último que pasó y haz lo contrario.'),
]);
