// Gimnasio del Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): un reto de
// Fuerza y uno de Élite, con escenas y datos nuevos. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('particulas-1', ['icf-cn-particulas-1', 'icf-cn-particulas-2'], 2, 'El frasco sin etiqueta', 'Contar partículas y átomos', 'En el laboratorio apareció un frasco sin nombre. Averigua qué guarda y arma otro distinto.', [
    ['Lo que hay', 'Una cosa son las clases de partícula y otra las clases de átomo.', 'cuenta-clases',
      'El frasco sin etiqueta guarda esto. ¿Cuántas clases de **partícula** y cuántas de **átomo** hay?', { caja: [{ f: 'He', atomos: ['He'], n: 4 }, { f: 'H₂', atomos: ['H', 'H'], n: 4 }] },
      'Hay dos clases de partícula, He y H₂, y dos clases de átomo: helio e hidrógeno. Es una mezcla de dos elementos.', ['Mira qué grupos distintos hay y después sus letras.', 'Los átomos sueltos también son partículas.'], '2 sustancias, 2 clases de átomo'],
    ['El otro frasco', 'Una mezcla de elementos no une átomos distintos.', 'llena-frasco',
      'Arma ahora una **mezcla de dos elementos**.', { pide: 'mezcla-elementos', max: 5, tipos: [{ f: 'O₂', atomos: ['O', 'O'] }, { f: 'CO₂', atomos: ['C', 'O', 'O'] }, { f: 'N₂', atomos: ['N', 'N'] }] },
      'Sirve O₂ con N₂: dos clases de partícula, cada una con átomos iguales.', ['Escoge dos partículas que tengan un solo símbolo.', 'La que une C y O es un compuesto.'], 'O₂ + N₂']],
    'El frasco era una mezcla de helio e hidrógeno, y O₂ con N₂ forman otra mezcla de elementos.', 'Primero cuenta las sustancias; después, los átomos de cada una.');

  reto('particulas-2', ['icf-cn-particulas-2', 'icf-cn-particulas-3'], 3, 'La cocina de la abuela', 'Moléculas y calor', 'En la cocina hay gas para la estufa y agua a varias temperaturas.', [
    ['El gas', 'El metano arde en la estufa: es un compuesto.', 'arma-molecula',
      'Arma una molécula del gas de la estufa, **CH₄**.', { atomos: ['C', 'H'], meta: [1, 4], max: 5 },
      'CH₄ une un átomo de carbono con cuatro de hidrógeno.', ['El numerito va con la letra que tiene antes.', 'El carbono no lleva numerito.'], '1 C y 4 H'],
    ['La olla y la leche', 'Compara las temperaturas, no los tamaños.', 'flecha-calor',
      'Un pocillo de leche fría se mete en una olla con agua caliente. ¿Hacia dónde pasa el calor?', { a: { t: 6, et: 'la leche' }, b: { t: 70, et: 'la olla' } },
      'El agua de la olla está a 70 °C y la leche a 6 °C: el calor pasa de la olla a la leche.', ['El calor sale de lo más caliente.', 'Fíjate en los grados de cada uno.'], 'de la olla a la leche']],
    'La molécula de metano tiene 5 átomos y el calor pasa de la olla caliente a la leche fría.', 'La fórmula cuenta átomos; las temperaturas dicen hacia dónde va el calor.');
}
