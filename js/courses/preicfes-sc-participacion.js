// Preicfes · Sociales y Ciudadanas · mundo 2 «Participación y Control» (spec 2026-11-25-preicfes-estructura; juegos sc- de la spec
// 2026-12-06-sociales-mapas). Casos escritos para Zuka; datos reales de Colombia donde se nombran fechas y lugares.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg, guion } = ICF;

  // ── Lección 1: voto y mecanismos ─────────────────────────────────────────────────────────────────────────────────────────
  const MECANISMOS = [{ t: 'Plebiscito', sub: 'una decisión del presidente' }, { t: 'Referendo', sub: 'aprobar o derogar una norma' },
    { t: 'Consulta popular', sub: 'una pregunta sobre un asunto' }, { t: 'Cabildo abierto', sub: 'deliberar con el concejo' },
    { t: 'Revocatoria del mandato', sub: 'retirar a un alcalde o gobernador' }];
  const l1 = leccion('icf-sc-participacion-1', 'Voto y mecanismos de participación', guion(
    ['Representar y participar', 'Elegir a alguien es democracia representativa; decidir directamente es participativa. Colombia reconoce las dos.'],
    ['Cada mecanismo, su uso', 'Plebiscito: una decisión del presidente. Referendo: una norma. Consulta: un asunto de interés público. Cabildo: deliberar.'],
    ['Quitar del cargo', 'La revocatoria es solo para gobernadores y alcaldes, después de un año.'],
    ['Firmas', 'La iniciativa popular deja que los ciudadanos presenten una norma.']), [
    x('sc-puerta', 'Cada persona quiere algo distinto. Lleva cada caso a la puerta del mecanismo que le sirve.', { puertas: MECANISMOS, casos: [
      { nombre: 'Camila', t: 'En su municipio quieren preguntar a los votantes si se permite una mina de oro en la montaña.', p: 2, persona: { pelo: 'largo', ropa: 't', piel: 1 } },
      { nombre: 'Don Arturo', t: 'Los vecinos quieren discutir con el concejo el cierre del parque, sin votar nada.', p: 3, persona: { pelo: 'canas', ropa: 'l', gafas: true } },
      { nombre: 'Yesenia', t: 'El gobernador lleva dos años en el cargo y no ha cumplido nada de su programa.', p: 4, persona: { pelo: 'largo', ropa: 'a', cara: 'serio', piel: 2 } },
      { nombre: 'Mateo', t: 'Un grupo de ciudadanos quiere que todos voten para tumbar una ley de impuestos a las motos.', p: 1, persona: { pelo: 'corto', ropa: 'p' } },
      { nombre: 'Valentina', t: 'El presidente pide a los votantes que respalden un acuerdo que él firmó.', p: 0, persona: { pelo: 'largo', ropa: 'c', cara: 'feliz' } }] },
      'Una pregunta sobre un asunto es consulta; deliberar sin votar, cabildo; retirar a un gobernador, revocatoria; una ley, referendo; una decisión del presidente, plebiscito.',
      'Pregunta qué se pone en juego en cada caso: una decisión del presidente, una norma, un asunto, una conversación o un cargo.'),
    x('sc-linea', 'Arrastra cada hecho de la historia del voto en Colombia a su año en la línea.', { modo: 'ubica', desde: 1950, hasta: 2020, hechos: [
      { t: 'Las mujeres votan por primera vez en una jornada nacional', a: 1957, icono: 'urna' },
      { t: 'Primera elección popular de alcaldes', a: 1988, icono: 'casa' },
      { t: 'Estudiantes promueven la «séptima papeleta»', a: 1990, icono: 'carta' },
      { t: 'Plebiscito sobre el acuerdo de paz: gana el No', a: 2016, icono: 'paloma' }] },
      'Las mujeres votaron en el plebiscito de 1957; los alcaldes se eligen desde 1988; la séptima papeleta fue en 1990 y el plebiscito de paz, en 2016.',
      'Antes de 1988 los alcaldes los nombraba el gobernador; la papeleta estudiantil llegó justo antes de la Constitución de 1991.'),
    x('sc-ubica', 'En estos municipios hubo consultas populares sobre minería o petróleo y en todas ganó el No. Arrastra cada uno a su departamento. Una ficha no es de Colombia.', {
      base: 'colombia', fichas: [{ t: 'Tauramena (Casanare)', a: 'CO-CAS' }, { t: 'Cumaral (Meta)', a: 'CO-MET' }, { t: 'Cajamarca (Tolima)', a: 'CO-TOL' },
        { t: 'Jesús María (Santander)', a: 'CO-SAN' }, { t: 'Arbeláez (Cundinamarca)', a: 'CO-CUN' }],
      extra: [{ t: 'Cochabamba (Bolivia)' }], capas: { rios: true } },
      'Dos quedan en los Llanos, al oriente de la cordillera, y tres en la región Andina. La consulta popular sirve también en lo municipal.',
      'Ubica primero la cordillera Oriental: dos fichas van al pie de ella, en los Llanos, y tres sobre las montañas.'),
    x('sc-camino', 'Ordena el camino para revocar a un alcalde. Sobran dos pasos que no existen.', { titulo: 'Cómo se revoca a un alcalde',
      pasos: ['Pasa al menos un año desde que el alcalde se posesionó', 'Un grupo de ciudadanos inscribe la solicitud en la Registraduría', 'Recogen las firmas que exige la ley',
        'La Registraduría revisa que las firmas sean válidas', 'Se vota la revocatoria en las urnas'],
      extra: ['El Congreso aprueba la revocatoria', 'El presidente destituye al alcalde'], fija: [0] },
      'Sin un año de mandato no se puede pedir; luego vienen la inscripción, las firmas, su revisión y la votación. Ni el Congreso ni el presidente deciden.',
      'Piensa quién decide al final: si la revocatoria es participación directa, ¿quién debería tener la última palabra?'),
    x('sc-grafica', 'Lee el resultado del plebiscito de 2016 y pon cada afirmación en su caja.', { tipo: 'barras', titulo: 'Plebiscito del 2 de octubre de 2016 (% de los votos válidos)', unidad: '%',
      etiquetas: ['Sí', 'No'], series: [{ nombre: 'Votos válidos', valores: [49.8, 50.2] }], fuente: 'Registraduría Nacional del Estado Civil',
      afirmaciones: [{ t: 'La diferencia entre las dos opciones fue menor de un punto.', v: 'apoya' }, { t: 'El Sí obtuvo más de la mitad de los votos válidos.', v: 'contradice' },
        { t: 'Más de la mitad de todos los habilitados para votar eligió el No.', v: 'nodice' }, { t: 'Quienes votaron No estaban en contra de la paz.', v: 'nodice' }] },
      'El No ganó por 0,4 puntos. La gráfica habla de votos válidos, no del censo, y no dice por qué votó cada quien.',
      'Fíjate en qué mide la gráfica: porcentaje de los votos válidos. Lo que habla del censo o de las razones no sale ahí.'),
    x('sc-urna', 'Una consulta popular municipal es válida si vota al menos un tercio del censo. Ajusta la participación mínima.', { modo: 'participa', censo: 30000, umbral: 1 / 3,
      base: 'participacion', paso: 1, pide: 'minima', que: 'La consulta vale si vota al menos un tercio del censo (10 000 personas). ¿Cuál es la participación mínima, en por ciento?' },
      'Un tercio del censo es 33,3 %; con porcentajes enteros, el primero que alcanza es el 34 %: 10 200 votantes.',
      'Divide el censo en tres: esa es la cantidad mínima de votantes. Busca el primer porcentaje entero que la alcanza.'),
    x('sc-actores', 'El concejo propone un cabildo abierto sobre el nuevo relleno sanitario. Lee lo que busca cada actor y marca si acepta la propuesta.', { modo: 'acepta', lugar: 'oficina',
      propuesta: 'Antes de firmar el contrato del relleno, el concejo hará un cabildo abierto y la alcaldía responderá por escrito cada propuesta de los vecinos.',
      actores: [{ nombre: 'Vecinos del acueducto', rol: 'piden que los escuchen antes de decidir', persona: { pelo: 'largo', ropa: 't', piel: 1 } },
        { nombre: 'Empresa constructora', rol: 'acepta reuniones solo si la obra no se atrasa', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
        { nombre: 'Concejal opositor', rol: 'rechaza cualquier plan que mantenga el relleno', persona: { pelo: 'canas', ropa: 'a', cara: 'serio' } },
        { nombre: 'Personería municipal', rol: 'defiende que la comunidad participe', persona: { pelo: 'largo', ropa: 'c', piel: 2 } }],
      acepta: ['si', 'condicion', 'no', 'si'] },
      'Vecinos y personería quieren participar; la constructora pone la condición del cronograma; el concejal rechaza todo plan que conserve el relleno.',
      'Lee el rol de cada uno como su regla: quien pone un «solo si» acepta con condiciones; quien rechaza «cualquier plan» no cede.'),
  ]);

  // ── Lección 2: organismos de control ────────────────────────────────────────────────────────────────────────────────────
  const l2 = leccion('icf-sc-participacion-2', 'Organismos de control', guion(
    ['Contraloría', 'Sigue el dinero público: ¿se perdió?, ¿quién debe devolverlo? Es el control fiscal.'],
    ['Procuraduría', 'Vigila la conducta de los funcionarios y puede sancionarlos. Es el control disciplinario.'],
    ['Fiscalía', 'Investiga delitos y acusa ante los jueces. Es de la rama judicial, no un organismo de control.'],
    ['Veedurías', 'Los ciudadanos también pueden vigilar: piden información y comparan lo pagado con lo hecho.']), [
    x('sc-poder', 'Arrastra cada entidad a su lugar: rama del poder u órgano autónomo.', { modo: 'ramas', fichas: [
      { t: 'Procuraduría General', sala: 3 }, { t: 'Contraloría General', sala: 3 }, { t: 'Defensoría del Pueblo', sala: 3 }, { t: 'Fiscalía General', sala: 2 },
      { t: 'Corte Suprema de Justicia', sala: 2 }, { t: 'Registraduría Nacional', sala: 4 }, { t: 'Consejo Nacional Electoral', sala: 4 }, { t: 'Senado', sala: 0 }, { t: 'Ministerio de Hacienda', sala: 1 }] },
      'Procuraduría, Contraloría y Defensoría son de control; la Fiscalía y la Corte Suprema, de la rama judicial; Registraduría y CNE, de la organización electoral.',
      'La trampa más común: la entidad que investiga delitos acusa ante los jueces, así que pertenece a la misma rama que ellos.'),
    x('sc-puerta', 'Lleva cada caso a la entidad que debe responder la pregunta que plantea.', { puertas: [{ t: 'Contraloría', sub: 'el dinero público' }, { t: 'Procuraduría', sub: 'la conducta del funcionario' },
      { t: 'Fiscalía', sub: 'los delitos' }, { t: 'Defensoría del Pueblo', sub: 'los derechos humanos' }], casos: [
      { nombre: 'Un hospital público', t: 'Pagó tres veces el mismo equipo y nadie sabe dónde está el dinero.', p: 0, persona: { pelo: 'corto', ropa: 'l', gafas: true } },
      { nombre: 'Un inspector de tránsito', t: 'No va a trabajar hace un mes, pero cobra el sueldo completo.', p: 1, persona: { pelo: 'corto', ropa: 'a', cara: 'serio' } },
      { nombre: 'Un contratista', t: 'Pagó un soborno a un concejal y hay que llevarlo a juicio penal.', p: 2, persona: { pelo: 'canas', ropa: 'p' } },
      { nombre: 'Una comunidad desplazada', t: 'Pide que alguien vele por sus derechos en el albergue donde vive.', p: 3, persona: { pelo: 'largo', ropa: 't', piel: 2 } },
      { nombre: 'Una alcaldesa', t: 'Nombró a su sobrino en un cargo sin que cumpliera los requisitos.', p: 1, persona: { pelo: 'largo', ropa: 'c' } }] },
      'Dinero perdido, Contraloría; deberes incumplidos de un servidor, Procuraduría; delito que va a juicio, Fiscalía; derechos humanos, Defensoría.',
      'En cada caso pregunta si se habla de plata pública, de la conducta de un servidor, de un delito o de un derecho.'),
    x('sc-actores', 'Un comedor escolar no entrega lo que dice el contrato. ¿Quién dice cada frase?', { modo: 'intereses', lugar: 'aula', actores: [
      { nombre: 'Veeduría ciudadana', rol: 'vecinos que vigilan el contrato', persona: { pelo: 'largo', ropa: 't', piel: 1 } },
      { nombre: 'Contraloría', rol: 'cuida el dinero público', persona: { pelo: 'corto', ropa: 'p', gafas: true } },
      { nombre: 'Procuraduría', rol: 'vigila a los funcionarios', persona: { pelo: 'largo', ropa: 'a', cara: 'serio' } },
      { nombre: 'Fiscalía', rol: 'persigue los delitos', persona: { pelo: 'corto', ropa: 'c', piel: 2 } }],
      frases: [{ t: 'Pedimos copia del contrato y anotamos lo que se sirve cada lunes.', de: 0 }, { t: 'Hay que saber cuánto dinero se perdió y quién lo devuelve.', de: 1 },
        { t: 'La funcionaria firmó sin revisar los platos: eso puede costarle una sanción.', de: 2 }, { t: 'Si hubo un acuerdo para robar, el caso irá ante un juez penal.', de: 3 }] },
      'Los vecinos vigilan y anotan; la Contraloría sigue el dinero; la Procuraduría juzga la conducta; la Fiscalía lleva los delitos a juicio.',
      'Busca en cada frase la palabra clave: anotar, dinero, sanción o juez.'),
    x('sc-camino', 'Ordena cómo trabaja una veeduría ciudadana. Sobra un paso que una veeduría no puede dar.', { titulo: 'Vigilar un contrato del barrio',
      pasos: ['Los vecinos conforman la veeduría y la inscriben en la personería', 'Envían un derecho de petición para pedir el contrato', 'Comparan lo pagado con lo que se entregó',
        'Llevan las diferencias a los organismos de control', 'Siguen vigilando y publican lo que encuentran'],
      extra: ['La veeduría sanciona al contratista'] },
      'La veeduría se inscribe, pide información, compara, denuncia y sigue vigilando. Sancionar le corresponde al Estado, no a los ciudadanos.',
      'Una veeduría puede mirar, pedir y denunciar; piensa cuál de los pasos implica castigar.'),
    x('sc-fuente', 'Lee la noticia y decide qué afirmaciones prueba.', { modo: 'prueba', fuente: { tipo: 'periodico', titulo: 'Abren investigación por semáforos que no funcionan',
      ficha: { medio: 'El Vigía de la Sabana', fecha: '12 de marzo de 2026', lugar: 'Sabana Centro' },
      texto: ['La Procuraduría abrió una investigación disciplinaria contra el secretario de movilidad por la compra de 40 semáforos.', 'Según el expediente, los equipos se pagaron en enero y aún no están instalados.',
        'El secretario dijo que llegaron dañados y que pidió el cambio al proveedor.', 'La investigación podría tardar varios meses.'] },
      afirmaciones: [{ t: 'Al secretario se le investiga por su conducta como servidor público.', prueba: true }, { t: 'Los semáforos se pagaron antes de quedar instalados.', prueba: true },
        { t: 'El secretario es culpable de corrupción.', prueba: false }, { t: 'La Fiscalía ya lo acusó ante un juez.', prueba: false }] },
      'La noticia dice que hay una investigación disciplinaria y que el pago fue antes de la instalación; no dice que sea culpable ni nombra a la Fiscalía.',
      'Investigar no es condenar. Busca si alguna línea habla de culpa o de otra entidad distinta de la que abrió el proceso.'),
    x('sc-causa', 'Arma la cadena de lo que pasó con el comedor escolar. El primer eslabón ya está; sobran dos hechos que no son causa de nada.', { modo: 'cadena', fija: [0], cadena: [
      'El contrato del comedor promete carne, verdura y fruta', 'Durante meses solo llegan arroz y una galleta', 'Las familias fotografían los platos y piden el contrato',
      'La Contraloría encuentra que se pagó más de lo servido', 'El contratista debe devolver parte del dinero'],
      trampas: ['Ese año el colegio estrena uniformes', 'La rectora cumple diez años en el cargo'] },
      'El incumplimiento lleva a las fotos y a la petición; con esas pruebas la Contraloría halla el daño y exige la devolución. Lo demás solo coincide en el tiempo.',
      'Pregunta en cada paso: ¿esto pasó porque pasó lo anterior? Lo que solo ocurrió el mismo año no es una causa.'),
    x('sc-red', 'Ubica cada efecto en su dimensión y traza 3 flechas que formen la cadena, desde el contrato hasta las familias.', { problema: 'Un contrato amañado en un municipio',
      dimensiones: ['Económica', 'Social', 'Política'], efectos: [
        { t: 'El contrato se entrega al primo del alcalde', d: 2 }, { t: 'La obra cuesta el doble de lo presupuestado', d: 0 },
        { t: 'No alcanza el dinero para el puesto de salud', d: 0 }, { t: 'Las familias viajan horas para ver a un médico', d: 1 }],
      aristas: [[0, 1], [1, 2], [2, 3]] },
      'El favoritismo es un problema político que encarece la obra; el sobrecosto deja sin plata la salud y eso lo sufren las familias.',
      'Empieza por quién decide el contrato (poder), sigue por la plata y termina en la vida de la gente.'),
  ]);

  // ── Lección 3: reformar la Constitución ─────────────────────────────────────────────────────────────────────────────────
  const CAMINOS = [{ t: 'Acto legislativo', sub: 'lo tramita el Congreso' }, { t: 'Referendo constitucional', sub: 'el pueblo vota un texto' }, { t: 'Asamblea constituyente', sub: 'el pueblo elige quién la escribe' }];
  const l3 = leccion('icf-sc-participacion-3', 'Reformar la Constitución', guion(
    ['La regla mayor', 'La Constitución está por encima de las leyes; cambiarla exige un trámite más difícil.'],
    ['Tres caminos', 'Acto legislativo (Congreso, ocho debates en dos períodos), referendo y asamblea constituyente.'],
    ['El vigilante', 'La Corte Constitucional revisa el trámite y que no se reemplace la Constitución disfrazando el cambio de reforma.'],
    ['¿Por qué lento?', 'La dificultad protege a las minorías y da tiempo de discutir.']), [
    x('sc-puerta', 'Lleva cada situación al camino de reforma que describe.', { puertas: CAMINOS, casos: [
      { nombre: 'En el Congreso', t: 'Ocho debates en dos períodos seguidos aprueban un cambio en la Constitución.', p: 0, persona: { pelo: 'corto', ropa: 'p', gafas: true } },
      { nombre: 'En las urnas', t: 'Los ciudadanos votan sí o no a un texto que el Congreso convocó por ley.', p: 1, persona: { pelo: 'largo', ropa: 't' } },
      { nombre: 'Dos votaciones', t: 'Primero se vota si se convoca y con qué temas; después se eligen sus miembros.', p: 2, persona: { pelo: 'canas', ropa: 'l' } },
      { nombre: 'Con firmas', t: 'Ciudadanos presentan un texto con firmas y, tras la ley que lo convoca, todos votan.', p: 1, persona: { pelo: 'largo', ropa: 'c', piel: 2 } },
      { nombre: 'En 1991', t: 'Setenta delegados elegidos por voto popular escribieron una Constitución nueva.', p: 2, persona: { pelo: 'corto', ropa: 'a', piel: 1 } }] },
      'Los ocho debates son del Congreso; votar un texto es referendo; convocar y elegir delegados, asamblea constituyente.',
      'Pregunta quién escribe o aprueba el cambio: los congresistas, todos los votantes con un sí o un no, o delegados elegidos para eso.'),
    x('sc-linea', 'Ubica en la línea cada momento de la historia constitucional de Colombia.', { modo: 'ubica', desde: 1880, hasta: 2020, hechos: [
      { t: 'Se expide la Constitución centralista de Núñez y Caro', a: 1886, icono: 'libro' },
      { t: 'Gran reforma tras la pérdida de Panamá', a: 1910, icono: 'pluma' },
      { t: 'Plebiscito que crea el Frente Nacional', a: 1957, icono: 'urna' },
      { t: 'Se proclama la Constitución actual', a: 1991, icono: 'escudo' },
      { t: 'Un acto legislativo permite la reelección presidencial', a: 2004, icono: 'capitolio' }] },
      'La Constitución de 1886 rigió 105 años con reformas como la de 1910 y el plebiscito de 1957; la de 1991 ya se ha reformado, por ejemplo en 2004.',
      'La de 1886 duró más de un siglo; la reforma de la reelección vino más de una década después de la Constitución nueva.'),
    x('sc-poder', 'Arrastra cada tarea a quien le corresponde cuando se reforma la Constitución.', { modo: 'ramas', salas: [{ t: 'Congreso', sub: 'acto legislativo', icono: 'capitolio' },
      { t: 'Pueblo en las urnas', sub: 'referendo o constituyente', icono: 'urna' }, { t: 'Corte Constitucional', sub: 'vigila', icono: 'balanza' }], fichas: [
      { t: 'Hacer los ocho debates', sala: 0 }, { t: 'Aprobar en la segunda vuelta con la mayoría de sus miembros', sala: 0 }, { t: 'Decir sí o no a un texto', sala: 1 },
      { t: 'Elegir a los miembros de una asamblea', sala: 1 }, { t: 'Revisar que se cumplió el trámite', sala: 2 }, { t: 'Impedir que una reforma sustituya la Constitución', sala: 2 }] },
      'Debatir y aprobar es del Congreso; votar y elegir delegados, del pueblo; revisar el trámite y frenar una sustitución, de la Corte.',
      'Separa tres papeles: quien debate, quien vota en las urnas y quien vigila que todo se haga bien.'),
    x('sc-camino', 'Ordena el trámite de un acto legislativo. Sobran dos pasos que no existen.', { titulo: 'Reformar la Constitución en el Congreso',
      pasos: ['Lo presentan el gobierno, diez congresistas o ciudadanos con firmas', 'Se aprueba en cuatro debates en el primer período', 'El gobierno publica el proyecto aprobado',
        'Se aprueba en cuatro debates más, con la mayoría de los miembros', 'Si alguien lo demanda, la Corte revisa el trámite'],
      extra: ['El presidente lo puede objetar como a una ley', 'Un juez de la república lo firma'] },
      'Se presenta, pasa cuatro debates, se publica y pasa otros cuatro con mayoría absoluta; la Corte revisa vicios de trámite si lo demandan. El presidente no lo objeta.',
      'Cuenta los debates: son ocho en total, partidos en dos períodos, y entre uno y otro el texto se da a conocer.'),
    x('sc-causa', 'Arma la cadena que llevó a la Constitución de 1991. El primer eslabón ya está; sobra un hecho que solo coincidió en el tiempo.', { modo: 'cadena', fija: [0], cadena: [
      'La violencia crece y en 1989 asesinan al candidato presidencial Luis Carlos Galán','Estudiantes proponen votar una «séptima papeleta» por una constituyente',
      'En las elecciones de marzo de 1990 millones depositan esa papeleta', 'En diciembre de 1990 se eligen los miembros de la asamblea', 'El 4 de julio de 1991 se proclama la nueva Constitución'],
      trampas: ['Colombia juega el Mundial de fútbol de Italia'] },
      'La crisis movió a los estudiantes, la papeleta mostró el apoyo, se eligió la asamblea y esta escribió la Constitución. El Mundial fue el mismo año, pero no causó nada.',
      'Que algo pase el mismo año no lo vuelve causa: pregunta si sin ese hecho el siguiente habría ocurrido.'),
    x('sc-urna', 'En un Senado imaginario de 108 curules, un acto legislativo necesita en la segunda vuelta la mayoría de los miembros. Marca una coalición mínima que lo apruebe.', { modo: 'curules',
      titulo: 'Senado imaginario · segunda vuelta', mayoria: 'absoluta', minima: true, bancadas: [
        { nombre: 'Partido del Cambio', curules: 30 }, { nombre: 'Unión Regional', curules: 25 }, { nombre: 'Frente Cívico', curules: 20 },
        { nombre: 'Movimiento Verde', curules: 18 }, { nombre: 'Alianza Social', curules: 15 }] },
      'La mayoría de los miembros de 108 es 55. Una coalición mínima llega a 55 o más y deja de alcanzar si se quita cualquier bancada.',
      'Calcula la mitad de los miembros y suma uno; luego revisa que ninguna bancada de tu grupo sobre.'),
    x('sc-fuente', 'Este afiche es una recreación de 1990. Completa su ficha de contexto; sobran dos fichas.', { modo: 'contexto', fuente: { tipo: 'afiche', titulo: 'Vote por la séptima papeleta',
      ficha: { autor: 'Movimiento estudiantil (recreación)', fecha: 'Marzo de 1990', lugar: 'Bogotá' }, icono: 'urna',
      texto: ['Este domingo, además de las seis papeletas oficiales, deposite una más.', 'Pida una asamblea constituyente que reforme la Constitución.', 'Todavía podemos salvar a Colombia.'] },
      casillas: ['Quién la hizo', 'Cuándo', 'Para qué'], answer: ['Un movimiento de estudiantes', 'En las elecciones de 1990', 'Pedir una asamblea que cambie la Constitución'],
      extra: ['El gobierno nacional', 'Celebrar la nueva Constitución'] },
      'La ficha dice que lo hicieron estudiantes, en marzo de 1990, y el texto pide votar por una constituyente; la Constitución nueva todavía no existía.',
      'Lee la ficha para el autor y la fecha, y el texto para el propósito: ¿pide algo que aún no existe o celebra algo que ya pasó?'),
  ]);

  // ── Evaluación ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const BARRIO = {
    id: 'icf-ciclorruta', title: 'La avenida de los dos carriles',
    paras: [
      'La alcaldía de Puerto Nuevo decidió quitar un carril de la avenida principal para construir una ciclorruta. El alcalde lo había prometido en su programa de gobierno y contaba con el presupuesto aprobado por el concejo. Aun así, el anuncio dividió a la ciudad.',
      'Los transportadores convocaron una marcha y anunciaron que recogerían firmas para revocarle el mandato. El alcalde llevaba cinco meses en el cargo. Un grupo de ciclistas, en cambio, pidió un cabildo abierto para que la comunidad conociera los planos y opinara sobre las paradas de bus.',
      'Mientras tanto, una concejala denunció que el contrato se había firmado con la empresa de un primo del secretario de obras. La denuncia llegó a la Procuraduría y a la Contraloría. El secretario respondió que el precio era el más bajo y que la ley se había cumplido.',
      'En el cabildo hablaron setenta y dos personas. Los comerciantes temían perder clientes; los médicos mostraron cifras de accidentes de ciclistas; las personas con discapacidad recordaron que los andenes también estaban dañados. Nadie votó, pero la alcaldía se comprometió a responder cada propuesta por escrito.',
      'La marcha fue pacífica y numerosa. Un columnista escribió que protestar era irrespetar la decisión de las urnas. Una lectora le contestó al día siguiente que el voto elige gobernantes, no los vuelve dueños de la ciudad, y que la Constitución protege la protesta pacífica.',
      'Al terminar la marcha, los organizadores barrieron la plaza y entregaron un pliego con seis peticiones. La alcaldía aceptó tres y explicó por qué no podía cumplir las otras: dos dependían del gobierno departamental y una iba en contra de una norma sobre andenes. Esa respuesta, escrita y pública, se discutió durante varios días en la emisora. La obra comenzó con tres cambios: dos paradas más, andenes reparados y una veeduría con representantes de los transportadores y de los ciclistas. La investigación sobre el contrato sigue abierta.',
    ],
  };
  const Q = preg(BARRIO, 'sociales');
  return mundo('icf-sc-participacion', 'Participación y Control', 'sociales', [l1, l2, l3], [
    ['icf-sc-participacion-1', 'La revocatoria exige que haya pasado al menos un año de mandato.', Q('La iniciativa de los transportadores de revocar al alcalde no puede prosperar en ese momento porque:', ['Los alcaldes no pueden ser revocados', 'Solo el concejo puede revocar', 'El alcalde aún no cumple un año en el cargo', 'La marcha fue pacífica'], 2, 'La revocatoria sí procede contra alcaldes, pero después de un año; lleva cinco meses.', 'Busca cuánto tiempo lleva en el cargo y recuerda la condición de tiempo.')],
    ['icf-sc-participacion-1', 'Cada mecanismo responde a una necesidad: norma, asunto, conversación, cargo o proyecto.', x('sc-puerta', 'Lleva cada caso de Puerto Nuevo al mecanismo que corresponde.', {
      puertas: [{ t: 'Cabildo abierto', sub: 'deliberar' }, { t: 'Iniciativa popular', sub: 'presentar un proyecto' }, { t: 'Consulta popular', sub: 'preguntar sobre un asunto' }, { t: 'Revocatoria del mandato', sub: 'retirar del cargo' }],
      casos: [
        { nombre: 'Los ciclistas', t: 'Quieren conocer los planos y opinar sobre las paradas, sin votar.', p: 0, persona: { pelo: 'corto', ropa: 'c' } },
        { nombre: 'Un grupo de madres', t: 'Redactan con firmas un acuerdo municipal sobre zonas escolares seguras.', p: 1, persona: { pelo: 'largo', ropa: 't', piel: 1 } },
        { nombre: 'El concejo', t: 'Quiere que los votantes digan sí o no a cerrar el centro a los carros los domingos.', p: 2, persona: { pelo: 'canas', ropa: 'a' } },
        { nombre: 'Los transportadores', t: 'Dentro de un año quieren retirar al alcalde por incumplir su programa.', p: 3, persona: { pelo: 'corto', ropa: 'p', cara: 'serio' } }] },
      'Deliberar es cabildo; un proyecto ciudadano, iniciativa; una pregunta sobre un asunto, consulta; retirar al alcalde, revocatoria.',
      'Pregunta en cada caso si se conversa, se propone una norma, se pregunta algo a todos o se juzga a un gobernante.')],
    ['icf-sc-participacion-1', 'El cabildo abierto empieza con firmas y termina con respuestas por escrito; no se vota.', x('sc-camino', 'Ordena cómo se pide y se hace un cabildo abierto. Sobra un paso que no existe.', { titulo: 'Cómo se hace un cabildo abierto',
      pasos: ['Los vecinos recogen las firmas que exige la ley', 'Entregan la solicitud en la secretaría del concejo', 'El concejo cita la sesión y fija el tema',
        'Los participantes se inscriben para hablar', 'La autoridad responde por escrito las propuestas'],
      extra: ['Los asistentes votan si la obra se hace'] },
      'Las firmas abren la puerta, el concejo cita, la gente habla y la autoridad responde. En un cabildo no se vota la decisión.',
      'Recuerda para qué sirve un cabildo: deliberar. Uno de los pasos convierte la reunión en una votación.')],
    ['icf-sc-participacion-2', 'Contraloría: dinero público. Procuraduría: conducta del funcionario.', Q('Frente a la denuncia sobre el contrato, a la Contraloría le corresponde establecer:', ['Si se causó un daño al dinero público', 'Si el secretario es buen conductor', 'Si el concejo debe cambiar', 'Si la ciclorruta es bonita'], 0, 'La Contraloría vigila los recursos públicos; la conducta del secretario la revisa la Procuraduría.', 'Recuerda qué pregunta hace cada organismo.')],
    ['icf-sc-participacion-2', 'Cada entidad hace una pregunta distinta: dinero, conducta, delito o derechos.', x('sc-puerta', 'Lleva cada noticia a la entidad que debe actuar.', {
      puertas: [{ t: 'Contraloría', sub: 'el dinero público' }, { t: 'Procuraduría', sub: 'la conducta del funcionario' }, { t: 'Fiscalía', sub: 'los delitos' }, { t: 'Personería', sub: 'los derechos en el municipio' }],
      casos: [
        { nombre: 'Gobernación', t: 'Compró 500 tabletas escolares y solo llegaron 300.', p: 0, persona: { pelo: 'corto', ropa: 'p' } },
        { nombre: 'Un rector', t: 'Cobra matrícula en un colegio público, lo que la ley le prohíbe.', p: 1, persona: { pelo: 'canas', ropa: 'a', gafas: true } },
        { nombre: 'Una banda', t: 'Falsificó documentos para cobrar subsidios que no le correspondían.', p: 2, persona: { pelo: 'corto', ropa: 'l', cara: 'serio' } },
        { nombre: 'Un vendedor ambulante', t: 'Pide ayuda en su municipio porque le quitaron su mercancía sin orden.', p: 3, persona: { pelo: 'largo', ropa: 't', piel: 2 } }] },
      'Tabletas que no llegaron, Contraloría; un servidor que incumple la ley en su cargo, Procuraduría; falsificar documentos, Fiscalía; defender derechos en lo local, Personería.',
      'Separa la plata pública, el deber del servidor, el delito y la defensa de una persona.')],
    ['icf-sc-participacion-2', 'Un hallazgo fiscal tiene causas y consecuencias distintas de lo que solo coincide en el tiempo.', x('sc-causa', 'Ordena causas y consecuencias del hallazgo. Sobra un hecho que solo coincidió.', { modo: 'ramas',
      hecho: 'La Contraloría halla un daño en la compra de tabletas escolares',
      causas: ['Se pagaron 500 tabletas y llegaron 300', 'Nadie verificó la entrega antes de pagar'],
      consecuencias: ['Se abre un proceso para recuperar el dinero', 'La Procuraduría investiga a quien firmó el recibo'],
      trampas: ['Ese mismo mes empezó el año escolar'] },
      'El pago sin entrega y la falta de control explican el daño; de él salen el proceso fiscal y la investigación disciplinaria.',
      'Pregunta qué tuvo que pasar antes para que hubiera daño y qué se desata después.')],
    ['icf-sc-participacion-3', 'La Constitución está por encima de las demás decisiones y protege derechos de todos.', Q('La lectora responde al columnista apoyándose en que:', ['La mayoría siempre tiene la razón', 'Protestar anula las elecciones', 'La Constitución protege la protesta pacífica aun contra decisiones de quien ganó', 'El columnista no votó'], 2, 'El voto elige, pero no quita derechos: la protesta pacífica tiene protección constitucional.', 'Relee lo que dice la lectora después de «que la Constitución».')],
    ['icf-sc-participacion-3', 'Colombia tuvo varias constituciones; la de 1991 se ha reformado con actos legislativos.', x('sc-linea', 'Ordena de antes a después estos momentos constitucionales.', { modo: 'ordena', desde: 1850, hasta: 2020, hechos: [
      { t: 'Constitución federal de Rionegro', a: 1863, icono: 'libro' }, { t: 'Constitución de 1886', a: 1886, icono: 'escudo' },
      { t: 'Plebiscito del Frente Nacional', a: 1957, icono: 'urna' }, { t: 'Constitución de 1991', a: 1991, icono: 'pluma' }, { t: 'Se elimina la reelección presidencial', a: 2015, icono: 'capitolio' }] },
      'Rionegro (1863) fue federal; la de 1886 la reemplazó; el plebiscito de 1957 la reformó; la de 1991 la sustituyó y en 2015 se quitó la reelección.',
      'Empieza por la constitución federal del siglo XIX y termina por una reforma hecha a la Constitución actual.')],
    ['icf-sc-participacion-3', 'El referendo constitucional pasa por el Congreso y la Corte antes de llegar a las urnas.', x('sc-camino', 'Ordena el trámite de un referendo constitucional. Sobra un paso.', { titulo: 'Referendo constitucional',
      pasos: ['El gobierno o ciudadanos con firmas presentan el texto', 'El Congreso aprueba la ley que convoca a votar', 'La Corte Constitucional revisa esa ley',
        'Los ciudadanos votan sí o no a cada pregunta', 'Si se alcanzan los votos exigidos, la reforma entra en vigor'],
      extra: ['El presidente decide solo si la reforma vale'] },
      'Texto, ley de convocatoria, revisión de la Corte y votación; solo con los votos exigidos la reforma rige. El presidente no decide solo.',
      'En un referendo la última palabra la tienen los votantes; busca el paso que se la quita.')],
  ]);
})());
