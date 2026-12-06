// Preicfes · Sociales y Ciudadanas · mundo 1 «Constitución y Estado» (spec 2026-11-20-curso-preicfes): lo que más pregunta la
// prueba de ciudadanía: el Estado social de derecho, las ramas del poder y los órganos de control, y los mecanismos para proteger
// los derechos. Rehecho con escenas que se manipulan (spec 2026-12-06-sociales-mapas): cada lección son 7 juegos distintos de los
// kits SOC y SCM, de fácil a difícil; la evaluación conserva una pregunta A–D por lección sobre otro caso y suma dos juegos con
// otros datos. Casos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, preg } = ICF;

  // ------------------------------------------------------------------------- 1 · Estado social de derecho y ramas del poder
  const l1 = leccion('icf-sc-constitucion-1', 'Estado social de derecho y ramas del poder', [
    sc(6, 'La prueba de Sociales pregunta casi siempre por **casos**: una comunidad, una autoridad y una decisión. Para resolverlos hay que saber quién hace qué en el Estado.', { title: 'Casos, no fechas' }),
    sc(7, 'Colombia es un **Estado social de derecho**: las autoridades obedecen las leyes, y además el Estado debe garantizar condiciones de vida dignas.', { title: 'De derecho y social' }),
    sc(7, 'El poder se divide en **tres ramas**: la legislativa hace las normas, la ejecutiva gobierna y ejecuta, y la judicial resuelve conflictos. Es como un equipo en el que nadie es a la vez jugador, árbitro y dueño del reglamento.', { title: 'Tres ramas' }),
    sc(7, 'Ejemplo en un municipio: el concejo (una corporación administrativa, no parte del Congreso) aprueba la norma que prohíbe parquear en el andén, la alcaldía pone las señales y multa, y un juez decide si una multa fue injusta.', { title: 'Concejo, alcaldía y juez' }),
    sc(6, 'Los **órganos de control** vigilan: la Contraloría cuida el dinero público, la Procuraduría a los funcionarios y la Defensoría los derechos humanos.', { title: 'Quién vigila' }),
  ], [
    x('sc-puerta', 'Cada caso muestra una idea de la Constitución. Lleva cada uno a su puerta.', {
      puertas: [{ t: 'Estado de derecho', sub: 'la autoridad obedece la ley' }, { t: 'Estado social', sub: 'garantiza una vida digna' }, { t: 'Separación de poderes', sub: 'nadie concentra todo el poder' }],
      casos: [
        { nombre: 'La alcaldesa', t: 'Quiere cerrar un parque, pero no puede porque ninguna norma se lo permite.', p: 0, persona: { pelo: 'largo', ropa: 'a', gafas: true } },
        { nombre: 'Doña Fanny', t: 'Recibe un subsidio para que su nieto no deje el colegio por falta de transporte.', p: 1, persona: { pelo: 'canas', ropa: 't', cara: 'feliz' } },
        { nombre: 'El presidente', t: 'Una ley que él impulsó se cae porque la Corte Constitucional dice que viola la Constitución.', p: 2, persona: { pelo: 'corto', ropa: 'a' } },
        { nombre: 'Un policía', t: 'No puede entrar a una casa sin orden de un juez, salvo casos como sorprender un delito.', p: 0, persona: { pelo: 'corto', ropa: 'p', piel: 1 } },
        { nombre: 'Andrés', t: 'Vive en una vereda donde el Estado lleva agua potable y una escuela gratuita.', p: 1, persona: { pelo: 'corto', ropa: 'c', piel: 2 } }] },
      'Cuando la autoridad solo puede hacer lo que la norma permite, es Estado de derecho; cuando el Estado garantiza transporte, agua o escuela, es Estado social; cuando una rama frena a otra, es separación de poderes.',
      'Para cada caso pregúntate: ¿alguien obedece una regla, el Estado da algo para vivir dignamente o un poder frena a otro?'),
    x('sc-fuente', 'El primer artículo de la Constitución. ¿Qué prueba y qué no?', { modo: 'prueba',
      fuente: { tipo: 'constitucion', titulo: 'Constitución Política de Colombia, artículo 1', ficha: { autor: 'Asamblea Nacional Constituyente', fecha: '1991', lugar: 'Bogotá' },
        texto: ['Colombia es un Estado social de derecho,', 'organizado en forma de República unitaria, descentralizada, con autonomía de sus entidades territoriales,', 'democrática, participativa y pluralista,', 'fundada en el respeto de la dignidad humana, en el trabajo y la solidaridad de las personas que la integran y en la prevalencia del interés general.'] },
      afirmaciones: [{ t: 'Colombia es una república unitaria.', prueba: true }, { t: 'El Estado se funda en el respeto de la dignidad humana.', prueba: true },
        { t: 'La Constitución de 1886 era más centralista.', prueba: false }, { t: 'Cada departamento elige a su propio presidente.', prueba: false }] },
      'El artículo dice «República unitaria» y «fundada en el respeto de la dignidad humana». No habla de la Constitución de 1886 (aunque sea cierto que era centralista) ni de presidentes por departamento.',
      'Una afirmación puede ser cierta en la historia y aun así no estar en esta fuente: busca la frase exacta que la respalda.'),
    x('sc-ubica', 'Cada autoridad de la rama ejecutiva gobierna un lugar. Suelta cada ficha donde despacha. Una ficha no es de Colombia.', { base: 'colombia',
      fichas: [{ t: 'Presidente de la República', a: 'CO-DC' }, { t: 'Gobernadora del Atlántico', a: 'CO-ATL' }, { t: 'Alcalde de Leticia', a: 'Leticia' }, { t: 'Gobernador del Meta', a: 'CO-MET' }],
      extra: [{ t: 'Alcalde de Quito' }], capas: { capitales: true } },
      'El presidente despacha en Bogotá, el Distrito Capital; la gobernadora, en el Atlántico; el alcalde, en Leticia (Amazonas), y el gobernador, en el Meta. Quito es la capital de Ecuador.',
      'La rama ejecutiva tiene un jefe por cada nivel: busca el país entero, el departamento o la ciudad que nombra la ficha.'),
    x('sc-camino', 'Ordena el camino del puente de la vereda, desde la petición hasta el control. Sobra una estación.', {
      titulo: 'De la petición al puente', pasos: ['La junta de acción comunal pide el puente a la alcaldía', 'El alcalde incluye la obra en el proyecto de presupuesto', 'El concejo municipal aprueba el gasto', 'La alcaldía contrata la obra', 'La Contraloría revisa cómo se gastó el dinero'],
      extra: ['Un juez aprueba el presupuesto del municipio'], fija: [0] },
      'La comunidad pide, la alcaldía propone, el concejo aprueba, la alcaldía contrata y la Contraloría vigila el dinero. Los jueces resuelven conflictos: no aprueban presupuestos.',
      'Antes de contratar hay que tener permiso para gastar; y solo se puede revisar un gasto que ya se hizo.'),
    x('sc-causa', 'Arma la cadena: cada eslabón provoca el siguiente. Sobran dos fichas que no son causa de lo que sigue.', { modo: 'cadena', fija: [0],
      cadena: ['El concejo no aprueba el presupuesto del puente', 'La alcaldía no puede firmar el contrato', 'La obra no empieza ese año', 'Los niños siguen sin poder cruzar la quebrada cuando llueve'],
      trampas: ['La Contraloría revisa los pagos de otra obra', 'En invierno la quebrada crece y arrastra troncos'] },
      'Sin la aprobación del concejo no hay contrato, sin contrato no hay obra y sin obra los niños siguen aislados. La revisión de otra obra no influye, y la crecida de la quebrada es el problema de siempre, no la consecuencia del presupuesto.',
      'Pregúntate qué necesita cada paso para ocurrir. Lo que ya pasaba antes no puede ser consecuencia de lo de arriba.'),
    x('sc-actores', 'En la discusión del puente hablan cuatro personas. ¿Quién dijo cada frase?', { modo: 'intereses', lugar: 'oficina',
      actores: [{ nombre: 'Presidente de la junta', rol: 'vocero de la vereda', persona: { ropa: 't', pelo: 'corto', piel: 1 } }, { nombre: 'Alcalde', rol: 'rama ejecutiva', persona: { ropa: 'a', pelo: 'canas' } },
        { nombre: 'Concejala', rol: 'corporación del municipio', persona: { ropa: 'l', pelo: 'largo' } }, { nombre: 'Contralora', rol: 'órgano de control', persona: { ropa: 'a', pelo: 'largo', gafas: true, piel: 2 } }],
      frases: [{ t: 'Los niños pierden clases cada vez que llueve: necesitamos el puente.', de: 0 }, { t: 'Puse la obra en el presupuesto, pero no puedo gastar sin permiso.', de: 1 },
        { t: 'Antes de votar el gasto quiero ver cuánto cuesta y de dónde sale.', de: 2 }, { t: 'Cuando la obra se pague, revisaré que cada peso se haya gastado bien.', de: 3 }] },
      'La junta pide en nombre de la vereda; el alcalde propone y ejecuta, pero necesita permiso; la concejala vota el gasto; y la contralora vigila después cómo se gastó.',
      'Fíjate en el verbo de cada frase: pedir, ejecutar, aprobar o vigilar.'),
    x('sc-poder', 'Lleva cada entidad a la rama o el órgano al que pertenece.', { modo: 'ramas', fichas: [
      { t: 'Senado de la República', sala: 0 }, { t: 'Cámara de Representantes', sala: 0 }, { t: 'Gobernación de Antioquia', sala: 1 }, { t: 'Ministerio de Educación', sala: 1 },
      { t: 'Corte Suprema de Justicia', sala: 2 }, { t: 'Juzgado de un municipio', sala: 2 }, { t: 'Contraloría General', sala: 3 }, { t: 'Procuraduría General', sala: 3 },
      { t: 'Registraduría Nacional del Estado Civil', sala: 4 }] },
      'Senado y Cámara forman el Congreso (legislativa); gobernaciones y ministerios ejecutan (ejecutiva); cortes y juzgados juzgan (judicial); Contraloría y Procuraduría vigilan (control); y la Registraduría organiza las elecciones.',
      'Mira qué hace cada entidad: ¿hace leyes, gobierna, juzga, vigila a los demás u organiza las votaciones?'),
  ]);

  // ------------------------------------------------------------------------------ 2 · derechos y mecanismos de protección
  const l2 = leccion('icf-sc-constitucion-2', 'Derechos y mecanismos de protección', [
    sc(6, 'La Constitución no es solo una lista de derechos: trae **herramientas** para reclamarlos. La prueba pregunta cuál sirve en cada situación.', { title: 'Derechos con herramientas' }),
    sc(7, 'El **derecho de petición** es pedir a una autoridad que responda; la **tutela**, pedirle a un juez que proteja ya un derecho fundamental vulnerado.', { title: 'Pedir y exigir' }),
    sc(7, 'Ejemplo: si un hospital niega una cirugía urgente a un niño, sirve la tutela, porque está en juego su salud y su vida. Si se quiere saber por qué subió un impuesto, basta un derecho de petición.', { title: 'Dos casos, dos herramientas' }),
    sc(7, 'Para lo que es de todos, como un río o un parque, está la **acción popular**; para que una autoridad cumpla una ley, la **acción de cumplimiento**; y para una detención ilegal, el **habeas corpus**.', { title: 'Lo colectivo y la libertad' }),
    sc(6, 'Pregunta clave en cada caso: ¿el derecho es de una persona o de todos?, ¿es fundamental?, ¿se quiere información, protección o que se cumpla una norma?', { title: 'Tres preguntas' }),
  ], [
    x('sc-camino', 'Ordena el camino de una tutela, de principio a fin. Sobra una estación.', {
      titulo: 'Una tutela paso a paso', pasos: ['Una autoridad vulnera o amenaza un derecho fundamental', 'La persona presenta la tutela ante un juez, sin abogado', 'El juez decide en un máximo de diez días', 'Quien no esté de acuerdo puede impugnar el fallo', 'La Corte Constitucional puede escoger el caso para revisarlo'],
      extra: ['El alcalde da permiso para presentar la tutela'] },
      'Primero el derecho vulnerado; luego la tutela, que no exige abogado; el juez falla en diez días; el fallo se puede impugnar, y la Corte Constitucional puede revisarlo. Nadie necesita permiso del alcalde para acudir a un juez.',
      'Piensa en el orden natural: el problema, la demanda, la decisión, el desacuerdo y la última palabra.'),
    x('sc-linea', 'Las leyes que reglamentaron cada mecanismo. Ordénalas de la más antigua a la más reciente.', { modo: 'ordena', desde: 1990, hasta: 2020, hechos: [
      { t: 'Ley 472: acciones populares', a: 1998, icono: 'grupo' }, { t: 'Decreto 2591: acción de tutela', a: 1991, icono: 'balanza' },
      { t: 'Ley 1755: derecho de petición', a: 2015, icono: 'carta' }, { t: 'Ley 393: acción de cumplimiento', a: 1997, icono: 'libro' }, { t: 'Ley 1095: habeas corpus', a: 2006, icono: 'cadena' }] },
      'El decreto de la tutela salió en 1991, el mismo año de la Constitución; la acción de cumplimiento, en 1997; las acciones populares, en 1998; el habeas corpus, en 2006, y el derecho de petición se reglamentó de nuevo en 2015.',
      'Cada ficha trae su año en la tarjeta: compara los números y pon el menor a la izquierda.'),
    x('sc-fuente', 'Una noticia sobre un fallo. ¿Qué prueba y qué no?', { modo: 'prueba',
      fuente: { tipo: 'periodico', titulo: 'Jueza ordena construir una rampa en un colegio', ficha: { medio: 'Diario del Sur', fecha: '14 de mayo de 2026', lugar: 'Ipiales' },
        texto: ['Una jueza de Ipiales falló a favor de Valentina, una estudiante de 15 años que usa silla de ruedas.', 'El colegio le había negado el cupo porque sus salones quedan en un segundo piso.', 'La jueza ordenó recibirla de inmediato y construir una rampa en tres meses.', '«Negar el cupo por una rampa es discriminar», escribió en el fallo.'] },
      afirmaciones: [{ t: 'La jueza consideró que negar el cupo era discriminación.', prueba: true }, { t: 'El colegio tiene tres meses para construir la rampa.', prueba: true },
        { t: 'El colegio apelará el fallo.', prueba: false }, { t: 'En Ipiales ningún colegio tiene rampas.', prueba: false }] },
      'La noticia trae la frase de la jueza y el plazo de tres meses. No dice que el colegio vaya a apelar ni habla de los demás colegios de la ciudad.',
      'Para cada afirmación, señala con el dedo la línea de la noticia que la dice. Si no hay línea, no está probada.'),
    x('sc-red', 'Una fábrica vierte residuos al río de un pueblo. Pon cada efecto en su dimensión y une con flechas: el agua sucia causa dos efectos, y cada uno de esos dos lleva a la demanda.', {
      problema: 'Una fábrica vierte residuos al río', dimensiones: ['Ambiental', 'Salud', 'Económica', 'Jurídica'],
      efectos: [{ t: 'El agua del río se pone turbia y huele mal', d: 0 }, { t: 'Los niños del pueblo se enferman del estómago', d: 1 }, { t: 'Los pescadores ya no venden su pesca', d: 2 }, { t: 'Los vecinos presentan una acción popular', d: 3 }],
      aristas: [[0, 1], [0, 2], [1, 3], [2, 3]] },
      'El agua contaminada (ambiental) enferma a los niños (salud) y arruina a los pescadores (económica); esos dos daños llevan a los vecinos a una acción popular (jurídica), porque el ambiente sano es un derecho de todos.',
      'Empieza por el daño al río: ¿a quiénes afecta directamente? Luego piensa qué hacen los afectados.'),
    x('sc-causa', 'Arma el mapa del fallo: dos causas arriba y dos consecuencias abajo. Sobra un hecho que pasó ese mismo mes.', { modo: 'ramas',
      hecho: 'Una jueza ordena al colegio recibir a Valentina',
      causas: ['La familia presentó una acción de tutela', 'La educación de una niña es un derecho fundamental'],
      consecuencias: ['Valentina empieza a estudiar en el colegio', 'El colegio debe construir la rampa en tres meses'],
      trampas: ['Ese mes se eligió la nueva personera estudiantil'] },
      'El juez actuó porque alguien presentó la tutela y porque estaba en juego un derecho fundamental; el fallo hizo que Valentina estudiara y obligó a construir la rampa. La elección de la personera coincidió en el tiempo, pero no tuvo que ver.',
      'Una causa explica por qué hubo fallo; una consecuencia ocurre gracias al fallo. Lo que solo coincide en el tiempo no es ninguna de las dos.'),
    x('sc-actores', 'En un hospital, una paciente necesita un tratamiento. ¿Quién dijo cada frase?', { modo: 'intereses', lugar: 'oficina',
      actores: [{ nombre: 'Doña Gloria', rol: 'paciente', persona: { ropa: 't', pelo: 'canas', cara: 'triste' } }, { nombre: 'Doctor Ruiz', rol: 'médico tratante', persona: { ropa: 'l', pelo: 'corto', gafas: true } },
        { nombre: 'Gerente', rol: 'administra el hospital', persona: { ropa: 'a', pelo: 'largo', piel: 1 } }, { nombre: 'Juez', rol: 'decide la tutela', persona: { ropa: 'a', pelo: 'corto', piel: 2 } }],
      frases: [{ t: 'Sin ese tratamiento mi vida corre peligro; ya pedí ayuda y nadie responde.', de: 0 }, { t: 'Según mi examen, ella necesita el tratamiento ya, no en seis meses.', de: 1 },
        { t: 'El presupuesto de este año no alcanza para todos los pedidos.', de: 2 }, { t: 'La falta de presupuesto no justifica poner en riesgo un derecho fundamental.', de: 3 }] },
      'La paciente reclama por su vida; el médico da el criterio de salud; el gerente habla de dinero; y el juez decide que un derecho fundamental pesa más que la falta de presupuesto.',
      'Cada persona habla desde su lugar: quien sufre, quien sabe de medicina, quien maneja el dinero y quien decide en derecho.'),
    x('sc-puerta', 'Cada problema pide una herramienta distinta. Lleva cada caso a su puerta.', {
      puertas: [{ t: 'Derecho de petición', sub: 'pedir y recibir respuesta' }, { t: 'Acción de tutela', sub: 'derecho fundamental de alguien' }, { t: 'Acción popular', sub: 'derecho de todos' },
        { t: 'Acción de cumplimiento', sub: 'que se cumpla una ley' }, { t: 'Habeas corpus', sub: 'detención ilegal' }],
      casos: [
        { nombre: 'Mateo', t: 'Quiere saber por qué la alcaldía cerró la biblioteca de su barrio.', p: 0, persona: { pelo: 'corto', ropa: 'c' } },
        { nombre: 'Luisa', t: 'La EPS le niega a su hijo una cirugía urgente.', p: 1, persona: { pelo: 'largo', ropa: 't', cara: 'triste' } },
        { nombre: 'La junta', t: 'Una constructora tapa con escombros el humedal del barrio.', p: 2, persona: { pelo: 'canas', ropa: 'p' } },
        { nombre: 'Camilo', t: 'Una ley ordena publicar los contratos y la gobernación no lo hace.', p: 3, persona: { pelo: 'corto', ropa: 'a', piel: 1 } },
        { nombre: 'Rosa', t: 'Su hermano lleva tres días detenido sin orden de ningún juez.', p: 4, persona: { pelo: 'largo', ropa: 'l', piel: 2 } },
        { nombre: 'Julián', t: 'Lo expulsan del colegio por llevar el pelo largo.', p: 1, persona: { pelo: 'largo', ropa: 'c', piel: 1 } }] },
      'Pedir una explicación es derecho de petición; la salud o la educación de alguien, tutela; el humedal es de todos, acción popular; una ley ignorada, cumplimiento; y la libertad, habeas corpus.',
      'Di en una palabra qué se reclama: una respuesta, un derecho propio, algo de todos, una ley que no se cumple o la libertad.'),
  ]);

  // ---------------------------------------------------------------------------------------------------- evaluación
  const PARQUE = {
    id: 'icf-parque', title: 'El parque que la alcaldía quería vender',
    paras: [
      'En un municipio de la sabana, la alcaldía presentó al concejo un proyecto para vender el lote del parque El Recreo a una constructora. Con ese dinero, explicó el alcalde, se terminaría el hospital, cuya obra está detenida hace dos años por falta de recursos. El concejo debía decidir en tres semanas.',
      'Los vecinos del parque reaccionaron de inmediato. Para ellos, El Recreo es el único espacio verde del barrio, el lugar donde juegan los niños y se reúnen los adultos mayores. «Nos están pidiendo escoger entre la salud y el aire», dijo la presidenta de la junta de acción comunal en una sesión abierta del concejo. Al día siguiente, más de dos mil vecinos firmaron una carta para pedir que el lote siguiera siendo un parque y que el hospital se financiara de otra manera.',
      'Los comerciantes de la zona, en cambio, apoyaron la venta: el nuevo conjunto de vivienda traería clientes y empleo. Y los médicos del municipio recordaron que, mientras el hospital siga cerrado, los pacientes graves deben viajar dos horas hasta la capital del departamento, y que algunos no alcanzan a llegar a tiempo.',
      'Un grupo de vecinos presentó una acción popular ante un juez. Argumentaron que el espacio público es un derecho colectivo y que la norma exige que un parque no pierda su destino sin ser reemplazado por otro de dimensiones y características iguales o mejores. El juez ordenó suspender la venta mientras estudiaba el caso. La alcaldía respondió que respetaría la decisión, pero insistió en que el hospital no podía esperar mucho más.',
      'Mientras tanto, varios concejales propusieron otra salida: buscar recursos del departamento para el hospital y declarar el parque como zona protegida. La discusión sigue abierta, pero el caso dejó una lección: en una democracia, los conflictos entre intereses legítimos se resuelven con reglas, y cada parte tiene herramientas para hacerse oír.',
    ],
  };
  const Q = preg(PARQUE, 'sociales');
  return mundo('icf-sc-constitucion', 'Constitución y Estado', 'sociales', [l1, l2], [
    ['icf-sc-constitucion-1', 'El concejo hace las normas del municipio y aprueba lo que propone el alcalde.',
      Q('En el caso, la decisión de vender o no el parque le corresponde, en primer lugar, al concejo municipal porque:', ['Es la autoridad judicial del municipio', 'Es el órgano que aprueba las normas y decisiones que presenta la alcaldía', 'Es el órgano de control que vigila al alcalde', 'Representa a los comerciantes de la zona'], 1,
        'El concejo es la corporación administrativa del municipio, elegida por voto popular: aprueba o rechaza las normas y los proyectos del alcalde. No es un juez ni un órgano de control, y tampoco representa a un gremio.',
        'Recuerda qué hace cada parte del Estado: hacer normas, ejecutar, juzgar o vigilar.')],
    ['icf-sc-constitucion-1', 'Cada entidad pertenece a una rama o a un órgano según lo que hace: legislar, ejecutar, juzgar, vigilar u organizar elecciones.',
      x('sc-poder', 'Lleva cada entidad a la rama o el órgano al que pertenece.', { modo: 'ramas', fichas: [
        { t: 'Congreso de la República', sala: 0 }, { t: 'Presidencia de la República', sala: 1 }, { t: 'Alcaldía de Medellín', sala: 1 }, { t: 'Corte Constitucional', sala: 2 },
        { t: 'Consejo de Estado', sala: 2 }, { t: 'Defensoría del Pueblo', sala: 3 }, { t: 'Consejo Nacional Electoral', sala: 4 }] },
        'El Congreso legisla; la Presidencia y las alcaldías ejecutan; la Corte Constitucional y el Consejo de Estado juzgan; la Defensoría es parte del control (Ministerio Público), y el Consejo Nacional Electoral organiza y vigila las elecciones.',
        'Pregúntate qué hace cada entidad, no qué tan importante suena su nombre.')],
    ['icf-sc-constitucion-1', 'En un caso, cada actor defiende un interés distinto y cada autoridad cumple su función.',
      x('sc-actores', 'En la discusión del parque El Recreo hablan cuatro actores. ¿Quién dijo cada frase?', { modo: 'intereses', lugar: 'parque',
        actores: [{ nombre: 'Presidenta de la junta', rol: 'vecina del parque', persona: { ropa: 't', pelo: 'largo' } }, { nombre: 'Comerciante', rol: 'tiene una tienda cerca', persona: { ropa: 'c', pelo: 'corto', piel: 1 } },
          { nombre: 'Médica', rol: 'trabaja en el municipio', persona: { ropa: 'l', pelo: 'largo', gafas: true, piel: 2 } }, { nombre: 'Juez', rol: 'estudia la acción popular', persona: { ropa: 'a', pelo: 'canas' } }],
        frases: [{ t: 'El Recreo es el único lugar verde donde juegan nuestros niños.', de: 0 }, { t: 'Con las casas nuevas llegarían clientes y empleo para la zona.', de: 1 },
          { t: 'Los pacientes graves viajan dos horas y algunos no llegan a tiempo.', de: 2 }, { t: 'Mientras estudio el caso, la venta queda suspendida.', de: 3 }] },
        'La vecina defiende el espacio verde, el comerciante el empleo, la médica la salud de los pacientes y el juez, como rama judicial, suspende la venta mientras decide.',
        'Fíjate en lo que cada uno gana o pierde con la venta, y en quién tiene poder para frenarla.')],
    ['icf-sc-constitucion-2', 'La acción popular protege derechos colectivos, como el espacio público.',
      Q('Los vecinos usaron una acción popular, y no una tutela, porque:', ['La tutela solo la puede presentar un abogado', 'La acción popular es más rápida que cualquier otro mecanismo', 'El espacio público es un derecho colectivo, que pertenece a toda la comunidad', 'El concejo no puede ser demandado con una tutela'], 2,
        'El parque es de todos: el espacio público es un derecho colectivo, y para eso está la acción popular. La tutela no exige abogado y protege derechos fundamentales.',
        'Pregúntate de quién es el derecho en juego: de una persona o de la comunidad entera.')],
    ['icf-sc-constitucion-2', 'Cada mecanismo responde a una pregunta: ¿de quién es el derecho y qué se reclama?',
      x('sc-puerta', 'Otros casos del mismo municipio. Lleva cada uno a la herramienta que le sirve.', {
        puertas: [{ t: 'Derecho de petición', sub: 'pedir y recibir respuesta' }, { t: 'Acción de tutela', sub: 'derecho fundamental de alguien' }, { t: 'Acción popular', sub: 'derecho de todos' }],
        casos: [{ nombre: 'La junta', t: 'Quiere conocer el avalúo del lote y los estudios de la venta.', p: 0, persona: { pelo: 'largo', ropa: 't' } },
          { nombre: 'Don Hernando', t: 'El hospital provisional le niega la diálisis que necesita para vivir.', p: 1, persona: { pelo: 'canas', ropa: 'p', cara: 'triste' } },
          { nombre: 'Los vecinos', t: 'Una obra tala sin permiso los árboles del separador de la avenida.', p: 2, persona: { pelo: 'corto', ropa: 'c', piel: 1 } }] },
        'Conocer documentos de la alcaldía es un derecho de petición; la diálisis toca la vida de una persona, tutela; los árboles del espacio público son de todos, acción popular.',
        'Pregunta en cada caso si se busca información, si está en juego algo vital de una persona o si el daño es para la comunidad entera.')],
    ['icf-sc-constitucion-2', 'El derecho de petición tiene un camino y un plazo: quince días hábiles por regla general y diez si se piden documentos o información.',
      x('sc-camino', 'Ordena el camino de un derecho de petición. Sobra una estación.', {
        titulo: 'Pedir información a la alcaldía', pasos: ['La junta escribe una solicitud respetuosa', 'La radica en la alcaldía y guarda el número de radicado', 'Como pide documentos e información, la alcaldía tiene diez días hábiles', 'La alcaldía responde de fondo lo que se preguntó'],
        extra: ['La junta contrata un abogado para firmar la solicitud'] },
        'Se escribe la solicitud, se radica, corre el plazo (diez días hábiles para documentos e información; quince es la regla general) y la autoridad responde de fondo. El derecho de petición no necesita abogado.',
        'Piensa qué tiene que existir antes de que empiece a correr un plazo.')],
  ]);
})());
