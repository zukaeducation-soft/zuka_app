// Gimnasio del Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): un reto de Fuerza y
// uno de Élite, con escenas y datos nuevos. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('og-1', ['icf-cn-organelos-1', 'icf-cn-organelos-2'], 2, 'La gota de estanque', 'Reconocer, medir y contar', 'En una gota de agua verde de un estanque aparecen algas y bacterias. Descubre cómo son y cómo viven.', [
    ['El alga', 'Primero reconoce las partes por su forma y su lugar.', 'og-arma-celula',
      'Esta célula de un **alga** se parece a una vegetal. Nombra cada parte.', { tipo: 'vegetal', puntos: ['pared', 'vacuola', 'cloroplasto', 'nucleo'], metas: ['pared', 'vacuola', 'cloroplasto', 'núcleo'], fichas: ['pared', 'vacuola', 'cloroplasto', 'núcleo', 'flagelo', 'virus'],
        mira: ['La primera línea toca la capa firme de más afuera.', 'La segunda toca la bolsa grande de agua.', 'La tercera toca un cuerpo verde con rayas.', 'La cuarta toca la esfera que guarda el ADN.'], ok: 'Pared, vacuola, cloroplasto y núcleo.' },
      'La capa externa es la pared, la bolsa es la vacuola, el cuerpo verde es un cloroplasto y la esfera, el núcleo.', ['Fíjate en el color y el tamaño de lo que toca cada línea.', 'La capa más externa de una célula vegetal es firme.'], 'pared, vacuola, cloroplasto, núcleo'],
    ['La medida', 'Divide el ancho grande entre el pequeño.', 'og-caben',
      'El alga mide **60 µm** y una bacteria **4 µm**. ¿Cuántas bacterias caben en fila a lo ancho del alga?', { grande: 60, chico: 4, uno: 'alga', otro: 'bacterias', max: 20 },
      '$60 \\div 4 = 15$ bacterias en fila.', ['Pregunta cuántas veces cabe 4 en 60.', 'Prueba multiplicar el número de bacterias por su ancho.'], '60 ÷ 4 = 15'],
    ['La energía', 'Primero lo gastado en un minuto.', 'og-corredor',
      'Quien recogió la muestra gastó **18 porciones** de oxígeno en **6 minutos**. ¿Qué hacía?', { tabla: [['reposo', 1], ['caminar', 3], ['trotar', 6], ['correr', 9], ['a fondo', 12]], min: 6, total: 18 },
      '$18 \\div 6 = 3$ por minuto: caminaba.', ['Reparte las porciones entre los minutos.', 'Busca ese valor en la tabla.'], '3 por minuto']],
    'El alga tiene pared, vacuola, cloroplasto y núcleo; caben 15 bacterias a lo ancho y la persona caminaba.', 'Reconocer partes, comparar tamaños dividiendo y leer un gasto por minuto.');

  reto('og-2', ['icf-cn-organelos-3', 'icf-cn-organelos-4'], 3, 'El acuario del salón', 'Experimentos con una variable', 'El curso cuida un acuario con plantas y prueba enzimas en tubos. Resuelve los tres montajes.', [
    ['Las burbujas', 'Más burbujas, más luz.', 'og-lampara',
      'Tres ramas iguales de planta de agua dieron **8**, **16** y **24** burbujas por minuto. Pon cada lámpara.', { cuentas: [8, 16, 24] },
      'La de 24 estaba cerca, la de 16 a distancia media y la de 8 lejos.', ['Ordena las tres cuentas de mayor a menor.', 'La lámpara cercana da más luz.'], '8 lejos, 16 media, 24 cerca'],
    ['Los tubos', 'Distingue frenar de dañar.', 'og-temperatura',
      'Otros tres tubos con amilasa. Marca **cuánto trabaja ahora** la enzima de cada uno.', { tubos: [{ et: 'A', l1: 'hirvió', l2: 'hoy a 37 °C', va: 0 }, { et: 'B', l1: 'siempre', l2: 'a 37 °C', va: 2 }, { et: 'C', l1: 'está ahora', l2: 'a 2 °C', va: 1 }] },
      'A hirvió y no trabaja; B está en su temperatura óptima; C, en frío, trabaja poco.', ['El hervor deforma la proteína.', 'El frío solo hace lentas las moléculas.'], 'A nada, B normal, C poco'],
    ['Las tijeras', 'Cuenta los trozos antes de cortar.', 'og-corta',
      'Corta las cadenas del laboratorio. Puedes fallar **una** vez.', { tiros: [{ q: 'Deja una cadena de **10** en trozos de **2**', n: 10, k: 2 }, { q: 'Deja en piezas **sueltas** una cadena de **9**', n: 9, k: 1 }] },
      'Diez en trozos de 2 son 5 trozos: 4 cortes. Nueve sueltas: 8 cortes.', ['Divide para saber cuántos trozos quedan.', 'Los cortes son uno menos que los trozos.'], '4 y 8 cortes']],
    'La luz decidió las burbujas, el hervor dañó la enzima y los cortes son los trozos menos uno.', 'Cambiar una sola variable y leer lo que cambia.');
}
