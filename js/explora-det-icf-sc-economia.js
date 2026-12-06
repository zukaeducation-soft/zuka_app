// Lecciones muy detalladas del mundo «icf-sc-economia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos de mapas, gráficas y escenas (spec 2026-12-06-sociales-mapas), `practica` pone los siete ejercicios entre los
// capítulos de la explicación. Cada capítulo nuevo es una explicación sobre una hoja (frases que se encienden) y un «tu turno».
{
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: paras.map(p => [p]) }, momentos, idea);
  const toca = (texto, ops, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, ops.length), meta: [meta], paras: ops.map(o => [o]), pista }, idea);
  const L = (i, nota) => ({ luz: [i], nota: { [i]: nota } });

  // ------------------------------------------------------------------------------------------------ lección 1: el mercado
  xpDetalla('icf-sc-economia-1', {
    luego: {
      'Oferta y demanda': [['Paso a paso: correr una curva',
        mira('Paso a paso: cuando algo cambia, primero pregunta **quién cambió**: los que compran o los que venden.', [
          'Una helada daña los cultivos de papa en Boyacá.', 'Sale un estudio que dice que la papa es muy sana.', 'Baja el precio de la papa porque hay cosecha grande.', 'Moverse sobre la curva no es correr la curva.'], [
          ['La helada no cambia las ganas de comprar: cambia cuánta papa hay para vender. Se mueve la oferta.', L(0, 'oferta')],
          ['Con menos papa a cada precio, la oferta se corre a la izquierda: el precio sube y se vende menos.', L(0, 'a la izquierda')],
          ['El estudio no cambia la cosecha: hace que más gente quiera papa. Se corre la demanda a la derecha.', L(1, 'demanda')],
          ['Con más compradores a cada precio, el precio sube y además se vende más cantidad.', L(1, 'precio y cantidad suben')],
          ['Ojo: que el precio cambie no corre ninguna curva. Es el resultado, no la causa.', L(2, 'resultado')],
          ['Trampa común: decir «bajó el precio, entonces bajó la demanda». Primero busca qué cambió en el mundo.', L(3, 'trampa')],
        ], 'Primero quién cambió: si cambian los que venden se corre la oferta; si cambian los que compran, la demanda.'),
        toca('Una plaga ataca los cultivos de cacao en todo el país. Subraya qué **curva** se mueve y hacia dónde.', [
          'La demanda, a la derecha.', 'La demanda, a la izquierda.', 'La oferta, a la izquierda.', 'Ninguna: solo cambia el precio.'], 2,
          'La plaga no cambia las ganas de comer chocolate. ¿Qué cambia entonces?', 'Menos cacao para vender: la oferta se corre a la izquierda.')]],
      'Quién manda': [['Paso a paso: el cartel que se descubre',
        mira('Paso a paso: en un **cartel**, pocas empresas se ponen de acuerdo a escondidas para cobrar más. Mira cómo se nota.', [
          'Tres empresas venden casi todo el papel higiénico del país.', 'Durante años suben el precio el mismo día y en la misma cantidad.', 'Una entidad del Estado investiga y las multa.', 'El que paga el pacto es el comprador.'], [
          ['Cuando pocas empresas dominan un producto, es fácil que se pongan de acuerdo.', L(0, 'pocas')],
          ['Si compitieran, una bajaría el precio para quitarle clientes a las otras.', L(0, 'competir')],
          ['Subir igual y a la vez es una señal de pacto: nadie trata de ganar clientes con mejor precio.', L(1, 'señal')],
          ['En Colombia, la Superintendencia de Industria y Comercio investiga estos pactos y pone multas.', L(2, 'es ilegal')],
          ['El daño lo pagan los hogares: pagan más por lo mismo, sin poder elegir otra marca más barata.', L(3, 'quién pierde')],
          ['Diferencia clave: el monopolio es uno solo; el cartel son varios que actúan como si fueran uno.', {}],
        ], 'Cartel: varias empresas pactan precios a escondidas. Es ilegal y lo paga el comprador.'),
        toca('Cinco empresas de cemento suben el precio el mismo día y en el mismo valor. Subraya la lectura **más prudente**.', [
          'Es una prueba de que hay competencia fuerte.', 'Es una señal de posible pacto que conviene investigar.', 'Es un monopolio, porque hay una sola empresa.', 'Muestra que la demanda de cemento desapareció.'], 1,
          'Si compitieran, ¿subirían todas igual y a la vez? ¿Cuántas empresas hay?', 'Subir todas igual y a la vez es señal de un posible cartel.')]],
      'Impuestos': [['Leer una gráfica de impuestos',
        mira('Una gráfica dice **cuánto**, no siempre **por qué**. Mira esta: cuánto de su ingreso paga en IVA cada grupo de hogares.', [
          'Los hogares que menos ganan pagan en IVA cerca del 10 % de su ingreso.', 'Los que más ganan pagan cerca del 5 % de su ingreso.', 'Los que más ganan pagan más pesos en total.', 'La gráfica no dice si el impuesto es justo.'], [
          ['Primero lee el título y las unidades: aquí son porcentajes del ingreso, no pesos.', L(0, 'porcentaje')],
          ['Los hogares de menos ingreso entregan una parte más grande de lo que ganan.', L(0, 'parte mayor')],
          ['Los de más ingreso entregan una parte más pequeña, aunque compren más cosas.', L(1, 'parte menor')],
          ['Puede que paguen más pesos en total. Eso no contradice la gráfica: son medidas distintas.', L(2, 'pesos ≠ %')],
          ['Si la parte pesa más a quien gana menos, el impuesto se llama regresivo.', {}],
          ['Lo que la gráfica no dice es si eso es justo: esa es una opinión, no un dato.', L(3, 'opinión')],
        ], 'Lee unidades primero. Un impuesto que se lleva más parte de quien gana menos es regresivo.'),
        toca('Una gráfica muestra que los hogares de menos ingreso gastan el 40 % de su plata en comida. Subraya lo que la gráfica **sí dice**.', [
          'La comida es muy cara por culpa de los supermercados.', 'Esos hogares deberían ganar más.', 'En esos hogares, la comida se lleva una parte grande del ingreso.', 'Todos los hogares gastan igual en comida.'], 2,
          'Separa lo que dice el dato de las causas y de las opiniones.', 'La gráfica dice cuánto pesa la comida, no por qué ni qué debería pasar.')],
        ['Cómo nace un impuesto',
          mira('Un impuesto no lo decide una sola persona. En Colombia sigue un **camino** con varias paradas.', [
            'El gobierno presenta el proyecto.', 'La Cámara y el Senado lo debaten y lo votan.', 'El presidente lo firma: eso se llama sancionar.', 'La Corte Constitucional puede revisarlo si alguien lo demanda.'], [
            ['El gobierno, por medio del Ministerio de Hacienda, escribe el proyecto y lo lleva al Congreso.', L(0, 'propone')],
            ['Los proyectos sobre impuestos empiezan por la Cámara de Representantes. Luego pasan al Senado.', L(1, 'Cámara primero')],
            ['Una ley necesita cuatro debates: dos en cada cámara. En cualquiera se puede hundir.', L(1, 'cuatro debates')],
            ['Si se aprueba, el presidente la firma y se publica. Desde ahí empieza a regir.', L(2, 'sanción')],
            ['Cualquier ciudadano puede demandarla. La Corte decide si respeta la Constitución.', L(3, 'control')],
            ['Por eso el gobierno no puede cobrar un impuesto nuevo sin que lo apruebe el Congreso.', {}],
          ], 'Gobierno propone, el Congreso debate y vota, el presidente sanciona y la Corte puede revisar.'),
          toca('Un ministro anuncia en televisión que desde mañana habrá un impuesto nuevo a los celulares. Subraya lo **correcto**.', [
            'Rige desde mañana, porque lo dijo el ministro.', 'Antes tiene que aprobarlo el Congreso con una ley.', 'Lo aprueban los alcaldes de las capitales.', 'Basta con que lo acepte la Corte.'], 1,
            '¿Quién vota las leyes en Colombia? ¿Puede un ministro saltarse ese paso?', 'Sin ley del Congreso no hay impuesto nacional nuevo.')]],
      'Más difícil: dos cambios a la vez': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas de economía.', [
          'Confundir el precio con la cantidad.', 'Creer que un precio alto «sube la oferta» de un día para otro.', 'Tomar una gráfica como prueba de una causa.', 'Pensar que un impuesto lo paga quien lo cobra.'], [
          ['Precio es cuánto se paga; cantidad es cuánto se compra y se vende. Pueden ir en sentidos opuestos.', L(0, 'dos cosas')],
          ['Con menos oferta, el precio sube y la cantidad baja. Responder «todo sube» es un error.', L(0, 'opuestos')],
          ['Un precio alto no corre la curva de oferta: hace que te muevas sobre ella.', L(1, 'sobre la curva')],
          ['Que dos líneas suban juntas no prueba que una cause la otra. Pide otra evidencia.', L(2, 'juntas ≠ causa')],
          ['La tienda cobra el IVA, pero quien lo paga es el comprador, dentro del precio.', L(3, 'paga el comprador')],
          ['Antes de marcar, pregúntate: ¿qué cambió, qué curva se movió y quién paga al final?', {}],
        ], 'Precio y cantidad son distintos, juntas no es causa y el IVA lo paga quien compra.'),
        toca('Sube el precio del arroz y se compra menos arroz. Un estudiante dice: «subió la demanda». Subraya por qué **se equivoca**.', [
          'Porque con más demanda se compraría más, no menos.', 'Porque el arroz no tiene demanda.', 'Porque el precio nunca cambia.', 'No se equivoca: tiene toda la razón.'], 0,
          'Si de verdad más gente quisiera arroz, ¿qué pasaría con la cantidad que se compra?', 'Precio arriba y cantidad abajo: eso es menos oferta, no más demanda.')]],
    },
    practica: {
      'Desde cero: mercado, oferta y demanda': ['sc-mercado'],
      'Oferta y demanda': ['sc-causa'],
      'Paso a paso: el cartel que se descubre': ['sc-puerta'],
      'Leer una gráfica de impuestos': ['sc-grafica'],
      'Impuestos': ['sc-fuente'],
      'Cómo nace un impuesto': ['sc-camino'],
      'Más difícil: dos cambios a la vez': ['sc-actores'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 2: inflación y empleo
  xpDetalla('icf-sc-economia-2', {
    luego: {
      'Inflación': [['Paso a paso: cuánto subió',
        mira('Paso a paso: la inflación se dice en **porcentaje**. Así se calcula cuánto subió un precio.', [
          'Un almuerzo costaba $ 10 000 y ahora cuesta $ 12 000.', 'Lo que subió: $ 2 000.', 'Se divide entre el precio de antes: 2 000 ÷ 10 000 = 0,2.', 'Por cien: subió un 20 %.'], [
          ['Primero, cuánto subió en pesos: de 10 000 a 12 000 son 2 000 pesos más.', L(1, '2 000')],
          ['Luego se compara con el precio de antes, no con el de ahora. Esa es la clave.', L(2, 'entre el de antes')],
          ['2 000 entre 10 000 da 0,2. Multiplicado por cien, es un 20 %.', L(3, '20 %')],
          ['Si se dividiera entre 12 000, saldría casi 17 %: ese es el error más común.', L(2, 'trampa')],
          ['La inflación del país hace esta cuenta con una canasta de cientos de productos, no con uno solo.', {}],
          ['Inflación del 5 % quiere decir que, en promedio, lo que costaba 100 ahora cuesta 105.', {}],
        ], 'Cuánto subió entre el precio de antes, por cien. La inflación usa una canasta, no un producto.'),
        toca('Un pasaje de bus pasó de $ 2 000 a $ 2 500. Subraya **cuánto subió**.', [
          'Un 5 %.', 'Un 20 %.', 'Un 25 %.', 'Un 50 %.'], 2,
          'Calcula lo que subió en pesos y compáralo con el precio de antes.', '500 de 2 000 es la cuarta parte: 25 %.')],
        ['El Banco de la República y la tasa de interés',
          mira('Cuando los precios suben mucho, el **Banco de la República** usa una herramienta: la tasa de interés. Sigue la cadena.', [
            'El Banco sube la tasa de interés.', 'Los préstamos y las tarjetas se vuelven más caros.', 'Las familias y las empresas compran y piden prestado menos.', 'Con menos compras, los precios suben más despacio.'], [
            ['El Banco de la República es independiente del gobierno y su tarea es cuidar el valor del peso.', {}],
            ['Su meta es una inflación cercana al 3 % al año. Si se pasa mucho, actúa.', {}],
            ['Sube la tasa de interés: lo que cobran los bancos por prestar plata se encarece.', L(0, 'sube la tasa')],
            ['Con créditos caros, la gente aplaza la moto, la casa o el viaje.', L(1, 'crédito caro')],
            ['Con menos compras, la demanda se enfría y los precios suben más despacio.', L(3, 'se calma')],
            ['Costo: también se frenan el empleo y los negocios. Por eso es una decisión difícil.', L(2, 'costo')],
          ], 'Tasa alta: crédito caro, menos compras, precios más quietos, pero también menos empleo.'),
          toca('El Banco de la República sube la tasa de interés. Subraya qué se **espera** que pase después.', [
            'Que la gente pida más préstamos.', 'Que las compras bajen y los precios suban más despacio.', 'Que los precios suban más rápido.', 'Que los bancos regalen plata.'], 1,
            'Si prestar plata sale más caro, ¿la gente compra más o menos a crédito?', 'Crédito caro enfría las compras y calma los precios.')]],
      'Quién es desempleado': [['Informal no es desempleado',
        mira('Mucha gente trabaja sin contrato. Eso se llama **informalidad**, y en Colombia es más de la mitad de los ocupados.', [
          'Un vendedor de jugos en la calle trabaja todos los días.', 'No tiene contrato, ni salud por su empresa, ni ahorro para pensión.', 'Si se enferma, ese día no gana nada.', 'Cuenta como ocupado, no como desempleado.'], [
          ['Informal es quien trabaja sin contrato ni seguridad social. Trabaja, pero sin protección.', L(0, 'trabaja')],
          ['No aporta a pensión: cuando sea viejo puede quedar sin ingreso.', L(1, 'sin pensión')],
          ['Sin incapacidad pagada, un día enfermo es un día sin comida.', L(2, 'riesgo')],
          ['Para la encuesta de empleo, quien trabaja aunque sea una hora a la semana está ocupado.', L(3, 'ocupado')],
          ['El Estado también pierde: recibe menos aportes para pagar pensiones y salud.', {}],
          ['Por eso la informalidad es un problema económico, social y también político.', {}],
        ], 'Informal: trabaja sin contrato ni protección. Está ocupado, pero en riesgo.'),
        toca('Doña Rosa vende arepas en su casa todos los días, sin contrato. Subraya cómo la **cuenta** la encuesta de empleo.', [
          'Desempleada, porque no tiene contrato.', 'Ocupada, aunque es informal.', 'Fuera de la fuerza laboral, porque trabaja en su casa.', 'No la cuenta de ninguna forma.'], 1,
          'Pregunta primero si trabaja, sin importar si tiene contrato.', 'Trabaja: está ocupada, en la informalidad.')]],
      'Pobreza y reparto': [['Pobreza que no es solo plata',
        mira('Un hogar puede tener algo de ingreso y aun así ser pobre. Por eso Colombia mide también la **pobreza multidimensional**.', [
          'Educación de los adultos del hogar.', 'Niños que estudian y no trabajan.', 'Trabajo formal y salud.', 'Vivienda, agua y servicios.'], [
          ['La pobreza monetaria mira solo si el ingreso alcanza para una canasta básica.', {}],
          ['La multidimensional mira cinco cosas de la vida del hogar, no solo la plata.', {}],
          ['¿Los adultos estudiaron? ¿Los niños van a la escuela en vez de trabajar?', L(1, 'educación')],
          ['¿Hay empleo formal? ¿Tienen salud cuando la necesitan?', L(2, 'trabajo y salud')],
          ['¿La casa tiene piso firme, agua potable y alcantarillado?', L(3, 'vivienda')],
          ['En el campo esta pobreza es varias veces mayor que en las ciudades. Un mapa lo muestra.', {}],
        ], 'Pobreza multidimensional: educación, niñez, trabajo, salud y vivienda, no solo ingreso.'),
        toca('Un hogar rural tiene ingreso suficiente para comer, pero no tiene agua potable y los niños no van a la escuela. Subraya lo **correcto**.', [
          'No es pobre de ninguna forma, porque come bien.', 'Puede ser pobre en la medida multidimensional.', 'Es pobre solo porque vive en el campo.', 'La pobreza solo se mide con plata.'], 1,
          '¿Qué miran las cinco dimensiones además del ingreso?', 'Sin agua y sin escuela, el hogar tiene privaciones aunque coma.')]],
      'Más difícil: el promedio que esconde': [['Ganadores y perdedores de la inflación',
        mira('La inflación no le quita a todos por igual: a algunos los **perjudica** y a otros hasta los **beneficia**.', [
          'Una pensionada recibe cada mes el mismo valor.', 'Un joven guarda billetes en una alcancía.', 'Una familia debe un crédito con cuota fija.', 'Un comerciante sube sus precios cada semana.'], [
          ['A quien recibe un ingreso fijo, cada mes le alcanza para menos. Pierde.', L(0, 'pierde')],
          ['La plata guardada en efectivo pierde valor: compra menos que cuando se guardó.', L(1, 'pierde')],
          ['Quien debe una cuota fija gana un poco: la deuda pesa menos frente a los precios que suben.', L(2, 'gana')],
          ['Quien puede subir sus precios rápido se protege mejor que quien no puede.', L(3, 'se protege')],
          ['Por eso los más pobres, con menos ahorro y menos forma de defenderse, suelen perder más.', {}],
          ['Trampa común: creer que la inflación es mala o buena para todos por igual.', {}],
        ], 'Pierden quienes tienen ingresos fijos o efectivo; ganan algo quienes deben con cuota fija.'),
        toca('Con una inflación alta, ¿quién **pierde** más poder de compra?', [
          'Quien tiene una deuda con cuota fija.', 'Quien vive de un ingreso fijo que no se ajusta.', 'Quien sube sus precios cada semana.', 'Nadie pierde nada.'], 1,
          'Piensa en quién recibe lo mismo mientras todo lo demás sube.', 'Un ingreso que no cambia compra cada vez menos.')]],
    },
    practica: {
      'Inflación': ['sc-grafica'],
      'El Banco de la República y la tasa de interés': ['sc-causa'],
      'Quién es desempleado': ['sc-puerta', 'sc-fuente'],
      'Informal no es desempleado': ['sc-red'],
      'Pobreza que no es solo plata': ['sc-tematico'],
      'Ganadores y perdedores de la inflación': ['sc-actores'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 3: comercio entre países
  xpDetalla('icf-sc-economia-3', {
    luego: {
      'Una red': [['Paso a paso: un celular de muchos países',
        mira('Paso a paso: un celular no se hace en un solo país. Cada parte viene de un lugar distinto: eso es una **cadena global**.', [
          'El diseño y la marca: una empresa en un país rico.', 'Los chips: fábricas muy avanzadas en Asia.', 'Los minerales: minas en África y América del Sur.', 'El armado: fábricas con muchos trabajadores.'], [
          ['La marca diseña el teléfono y se queda con buena parte de la ganancia.', L(0, 'diseño')],
          ['Los chips se fabrican en pocos lugares del mundo, con máquinas carísimas.', L(1, 'chips')],
          ['Las baterías necesitan minerales como el cobalto y el litio, que salen de minas lejanas.', L(2, 'minerales')],
          ['El armado se hace donde hay muchos trabajadores y salarios más bajos.', L(3, 'armado')],
          ['Al final, el celular viaja en barco o avión hasta la tienda donde lo compras.', {}],
          ['Si una parada de la cadena falla, el teléfono se retrasa en todo el mundo.', {}],
          ['Por eso se dice que el celular está hecho en el mundo, aunque la caja nombre un solo país.', {}],
        ], 'Cadena global: diseño, chips, minerales y armado en países distintos. Si una parada falla, todo se retrasa.'),
        toca('Una fábrica de chips en Asia se inunda y para tres meses. Subraya lo que **más probablemente** pase.', [
          'Solo faltarán celulares en ese país.', 'Se retrasan celulares y carros en muchos países.', 'Bajan los precios de los celulares en el mundo.', 'Nada, porque cada país hace sus chips.'], 1,
          'Recuerda cuántos lugares del mundo fabrican chips y a quiénes se los venden.', 'Una parada de la cadena frena a muchos países.')],
        ['Rutas de antes y de ahora',
          mira('Comerciar entre lugares lejanos no es nuevo. Hace más de dos mil años ya existía la **Ruta de la Seda**.', [
            'Caravanas unían China con el mar Mediterráneo.', 'Llevaban seda, especias, papel y porcelana.', 'También viajaban ideas, religiones y enfermedades.', 'Hoy la mayoría de las mercancías viaja en barcos de contenedores.'], [
            ['La Ruta de la Seda no era un solo camino: era una red de caminos por desiertos y montañas.', L(0, 'red de caminos')],
            ['La seda de China era tan valiosa en Roma que se pagaba con oro.', L(1, 'seda')],
            ['Por esas rutas llegaron a Europa el papel y la pólvora, y también la peste.', L(2, 'ideas y males')],
            ['Hoy un barco carga miles de contenedores y cruza el océano en pocas semanas.', L(3, 'contenedores')],
            ['El canal de Panamá acorta el viaje entre el Atlántico y el Pacífico en miles de kilómetros.', {}],
            ['Colombia mueve casi todo su comercio por puertos como Buenaventura, Cartagena y Barranquilla.', {}],
          ], 'La Ruta de la Seda llevaba productos, ideas y enfermedades. Hoy se comercia en contenedores.'),
          toca('Subraya algo que viajó por la Ruta de la Seda y **no era una mercancía**.', [
            'La seda.', 'Las especias.', 'Las ideas y las religiones.', 'La porcelana.'], 2,
            'Busca lo que no se compra ni se vende, pero igual se lleva de un lugar a otro.', 'Por las rutas también viajaban ideas y creencias.')]],
      'Abrir la puerta': [['Qué es un tratado de libre comercio',
        mira('Un **tratado de libre comercio** es un acuerdo entre países para quitar o bajar los aranceles: los impuestos a lo que se importa.', [
          'Colombia y otro país firman el tratado.', 'Los dos bajan los aranceles a lo que compran del otro.', 'Exportadores y consumidores suelen ganar.', 'Productores que compiten con lo importado pueden perder.'], [
          ['Un arancel encarece lo que viene de afuera. Protege a quien produce lo mismo adentro.', {}],
          ['El tratado obliga a los dos lados: Colombia baja aranceles, pero el otro país también.', L(1, 'los dos')],
          ['Los exportadores ganan: pueden vender más barato en el otro país.', L(2, 'ganan')],
          ['Los consumidores pueden comprar productos importados a menor precio.', L(2, 'ganan')],
          ['Quien produce algo que ahora llega más barato de afuera puede perder ventas.', L(3, 'pierden')],
          ['Por eso un tratado tiene ganadores y perdedores: la respuesta depende de quién eres.', {}],
          ['Colombia tiene tratados con Estados Unidos, la Unión Europea y varios países vecinos.', {}],
        ], 'Un TLC baja aranceles a los dos lados: ganan exportadores y consumidores; pueden perder los que compiten con lo importado.'),
        toca('Con un tratado, llega leche en polvo extranjera más barata. Subraya quién puede **perder**.', [
          'Las familias que compran leche.', 'Los ganaderos que producen leche en Colombia.', 'Los que exportan flores.', 'Nadie, todos ganan.'], 1,
          'Piensa en quién vendía ese mismo producto antes y ahora tiene un competidor más barato.', 'Quien compite con lo importado puede perder.')]],
      'También viajan': [['Lo que vende cada región',
        mira('Cada región de Colombia aporta algo distinto a lo que el país **exporta**. Mira el mapa en palabras.', [
          'Petróleo: sobre todo en los Llanos, en el Meta y en Casanare.', 'Carbón: en La Guajira y el Cesar.', 'Café: en las montañas andinas, como el Eje Cafetero y el Huila.', 'Flores: en la sabana de Bogotá y en Antioquia.'], [
          ['El petróleo y el carbón son lo que más plata trae de afuera, pero se acaban.', L(0, 'petróleo')],
          ['El carbón sale de minas a cielo abierto en el Caribe y se embarca en sus puertos.', L(1, 'carbón')],
          ['El café se cultiva en ladera, en las tres cordilleras, en miles de fincas pequeñas.', L(2, 'café')],
          ['Colombia es de los mayores vendedores de flores del mundo, en especial en San Valentín.', L(3, 'flores')],
          ['El banano sale de Urabá y del Magdalena, cerca de los puertos del Caribe.', {}],
          ['Depender del petróleo es riesgoso: si su precio cae, el país recibe mucha menos plata.', {}],
          ['Un mapa de exportaciones por departamento muestra en qué regiones pesa más cada producto.', {}],
        ], 'Petróleo en los Llanos, carbón en el Caribe, café en los Andes y flores en la sabana.'),
        toca('El precio mundial del petróleo cae a la mitad. Subraya el departamento que **más** lo sentiría.', [
          'Meta.', 'Quindío.', 'Nariño.', 'San Andrés.'], 0,
          'Busca el departamento de los Llanos donde más petróleo se saca.', 'El Meta es uno de los grandes productores de petróleo.')]],
      'Más difícil: la cadena se rompe lejos': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas de comercio.', [
          'Confundir exportar con importar.', 'Creer que un tratado solo trae ganancias o solo pérdidas.', 'Pensar que el arancel lo paga el país que vende.', 'Buscar una sola causa para un problema global.'], [
          ['Exportar es vender afuera; importar es comprar afuera. Leer al revés cambia toda la respuesta.', L(0, 'al revés')],
          ['Un tratado tiene ganadores y perdedores. Las opciones que dicen «todos» suelen ser trampa.', L(1, 'todos')],
          ['El arancel se cobra al entrar el producto: lo termina pagando sobre todo el comprador de aquí.', L(2, 'quién paga')],
          ['Una guerra, una sequía y una pandemia pueden encadenarse: casi nunca hay una sola causa.', L(3, 'varias causas')],
          ['Y que dos cifras crezcan juntas no prueba que una cause la otra: pide más evidencia.', {}],
          ['Antes de marcar, pregúntate: ¿quién vende, quién compra y quién gana o pierde?', {}],
        ], 'Exportar es vender, importar es comprar; un tratado reparte ganancias y pérdidas.'),
        toca('Colombia compra más celulares de afuera que antes. Subraya cómo se **llama** eso.', [
          'Exportar más.', 'Importar más.', 'Subir los aranceles.', 'Producir más celulares.'], 1,
          'Si el producto entra al país, ¿Colombia lo vende o lo compra?', 'Comprar afuera es importar.')]],
    },
    practica: {
      'Paso a paso: un celular de muchos países': ['sc-ubica'],
      'Rutas de antes y de ahora': ['sc-ruta'],
      'Qué es un tratado de libre comercio': ['sc-actores', 'sc-causa'],
      'Lo que vende cada región': ['sc-pinta', 'sc-grafica'],
      'Más difícil: la cadena se rompe lejos': ['sc-red'],
    },
  });
}
