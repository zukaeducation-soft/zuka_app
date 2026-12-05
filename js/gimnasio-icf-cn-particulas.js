// Gimnasio de Ciencias del Preicfes, mundo particulas, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const AGUA = [['H', 2], ['O', 1]];
  reto('particulas-1', ['icf-cn-particulas-1', 'icf-cn-particulas-2'], 2, 'El frasco de agua del kit', 'Armar, etiquetar y revisar',
    'En el kit de modelos del colegio hay bolitas de hidrógeno y de oxígeno. Arma moléculas de agua, ponle la etiqueta a la caja y revisa que el frasco donde las guardas sea agua pura.', [
      ['Armar las moléculas', 'Manda el átomo que se acaba primero.', 'particulas-maquina-moleculas',
        'La máquina arma moléculas de agua con las bolitas de la bandeja. Pídele **todas las que alcanzan**, ni una más.',
        { tiros: [{ q: 'En la bandeja hay **9** átomos de H y **6** de O. ¿Cuántas moléculas de agua, **H₂O**, se arman?', f: AGUA, hay: [['H', 9], ['O', 6]], max: 6 }] },
        'Cada H₂O gasta 2 de H y 1 de O. El H alcanza para 9 ÷ 2 = 4 (sobra 1) y el O para 6: salen 4 moléculas.',
        ['Mira para cuántas moléculas alcanza cada clase de átomo por separado: la que se acaba primero decide.', 'Con 9 de hidrógeno y 2 por molécula no alcanza para la quinta.'], '9 ÷ 2 → 4; 6 ÷ 1 → 6; salen 4'],
      ['La etiqueta', 'El número grande cuenta piezas; los numeritos, átomos de una pieza.', 'particulas-escribe-caja',
        'Las moléculas que armó la máquina quedaron en una caja. Arma la etiqueta que dice **justo lo que hay**: cuántas moléculas y cuántos átomos de **H** y de **O** une cada una.',
        { n: 4, f: AGUA, max: 6 },
        'Hay 4 grupos separados: el número grande es 4. Cada grupo une 2 de H y 1 de O: H₂O. La etiqueta es 4 H₂O, con 4 × 3 = 12 átomos en total.',
        ['Cuenta los grupos separados de la caja antes de mirar dentro de uno.', 'Escribir H₈O₄ diría que hay una sola molécula enorme.'], '4 H₂O'],
      ['El frasco intruso', 'En un compuesto puro todas las partículas son iguales.', 'particulas-repara-frasco',
        'Vas a guardar el agua en un frasco que dice **agua, H₂O**, pero se colaron partículas de agua oxigenada y de hidrógeno. Corrige cada intrusa para que el frasco sea **agua pura**.',
        { nombre: 'agua', max: 4, mols: [{ f: AGUA, d: [2, 2] }, { f: AGUA, d: [2, 1] }, { f: AGUA, d: [2, 0] }] },
        'Agua pura: todas las partículas unen 2 de H con 1 de O. La primera era H₂O₂ (agua oxigenada, otra sustancia) y la tercera H₂ (un elemento): con ellas el frasco era una mezcla.',
        ['Compara cada partícula con la fórmula de la etiqueta: mismas clases de átomo y en la misma proporción.', 'La del medio ya está bien: no la toques.'], 'todas H₂O: 2 de H y 1 de O']],
    'Salen 4 moléculas de H₂O, la caja se etiqueta 4 H₂O y el frasco solo es agua pura cuando todas sus partículas son H₂O.',
    'Primero cuenta lo que alcanza, después escribe lo que hay y al final revisa que sea una sola sustancia.');

  reto('particulas-2', ['icf-cn-particulas-2', 'icf-cn-particulas-3'], 3, 'La fogata del campamento', 'Sustancias y calor en una fogata',
    'En el campamento prenden una fogata con carbón. Mira qué pasa con los átomos al arder y cómo se reparte después el calor entre las piedras y el río.', [
      ['Antes y después de arder', 'Los átomos son los mismos; cambia si van unidos o revueltos.', 'particulas-dos-cajas',
        'Antes de arder hay carbón (**C**) y oxígeno (**O₂**) revueltos; después, dióxido de carbono (**CO₂**). Con **4** átomos de **C** y **8** de **O** para cada caja, arma en A el **compuesto** CO₂ y en B la **mezcla de dos elementos** C y O₂. Cada caja gasta todos sus átomos.',
        { hay: [['C', 4], ['O', 8]], A: [['C', 1], ['O', 2]], B: [[['C', 1]], [['O', 2]]], max: 6 },
        'En A, 4 moléculas de CO₂ gastan 4 de C y 4 × 2 = 8 de O: una sola sustancia. En B, 4 átomos de C y 4 moléculas de O₂ gastan lo mismo, pero sin unirse: una mezcla.',
        ['El carbono manda: cada CO₂ y cada C gastan un solo carbono.', 'Las moléculas de O₂ tienen que gastar los 8 oxígenos de a dos.'], 'A: 4 CO₂; B: 4 C y 4 O₂'],
      ['Las dos piedras', 'El que entrega calor baja; el que lo recibe sube.', 'particulas-predice-contacto',
        'Junto a la fogata hay dos piedras **iguales**: la que estuvo entre las brasas, a **84 °C**, y otra a la sombra, a **24 °C**. Las pones en contacto. Antes de lanzar, pon la **flecha del calor** y di si cada piedra **sube, baja o sigue igual**.',
        { a: { t: 84, et: 'la piedra caliente' }, b: { t: 24, et: 'la piedra fría' } },
        'El calor sale de la piedra caliente hacia la fría: la flecha va a la derecha. La caliente baja, la fría sube y, por ser iguales, terminan en (84 + 24) ÷ 2 = 54 °C.',
        ['Lo que viaja es calor y sale del cuerpo con más temperatura.', 'Ninguna de las dos se queda igual mientras sus temperaturas sean distintas.'], 'de la caliente a la fría; terminan en 54 °C'],
      ['Al río', 'Algo enorme casi no cambia con el calor de algo pequeño.', 'particulas-curvas-rio',
        'Una de las piedras, ya a **54 °C**, cae al río, que está a **18 °C**. Arrastra el final de cada curva hasta la temperatura en que termina **después de un buen rato**.',
        { a: { t: 54, et: 'la piedra' }, b: { t: 18, et: 'el río' }, max: 100, paso: 2 },
        'La piedra entrega calor hasta empatar con el agua. El río tiene tantísimas partículas que ese calor casi no lo cambia: las dos curvas terminan cerca de 18 °C. El punto medio, 36 °C, solo saldría con cantidades iguales.',
        ['Las dos curvas tienen que encontrarse: el calor pasa hasta que las temperaturas empatan.', 'Piensa cuánto puede calentar una piedra a todo un río.'], 'las dos terminan cerca de 18 °C']],
    'Al arder, los mismos átomos pasan de una mezcla (C y O₂) a un compuesto (CO₂); las piedras iguales empatan en 54 °C y la piedra en el río termina a 18 °C.',
    'Cuenta los átomos para ver si van unidos; para el calor, compara temperaturas y fíjate en el tamaño de cada cuerpo.');
}
