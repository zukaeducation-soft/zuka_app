// Gimnasio del Preicfes, últimos mundos (spec 2026-11-25-preicfes-estructura): Fuerza y Élite por mundo. Va después de gimnasio-icf-11.js.
{
  const { F } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  reto('disp-1', ['icf-ma-dispersion-1', 'icf-ma-dispersion-2'], 2, 'Los tiros al aro', 'Equilibrio y caja', 'Los tiros que encestó un equipo en cada partido.', [
    ['El equilibrio', 'Reparte por igual.', 'desvios-cero', 'Mueve el apoyo hasta que las **desviaciones** sumen **0**.', { d: [2, 2, 5, 9, 12], hi: 12 }, '$30 \\div 5 = 6$.', ['Las desviaciones se equilibran en el promedio.', 'Suma los datos y repártelos entre cinco.'], '30 ÷ 5 = 6'],
    ['La caja', 'El medio y el medio de cada mitad.', 'arma-caja', 'Los datos son 2, 4, 5, 7, 7, 8 y 11. Pon los tres **cortes** de su caja.', { d: [2, 4, 5, 7, 7, 8, 11], hi: 12 }, 'Mediana 7; 2, 4, 5 dan 4 y 7, 8, 11 dan 8.', ['Busca primero el dato del medio.', 'Después, el medio de los tres de cada lado.'], '4, 7 y 8']],
    'El promedio es 6 y la caja va de 4 a 8, con mediana 7.', 'Reparte para el promedio; busca el medio para la caja.');
  reto('disp-2', ['icf-ma-dispersion-3'], 3, 'El café y las horas', 'Tendencia y causa', 'Una nube de puntos y una afirmación apresurada.', [
    ['Predecir', 'Alarga la línea.', 'predice-nube', 'La nube muestra tazas de café y clientes. Mueve la **predicción** para **7**.', { pts: [[1, 14], [2, 17], [2, 19], [3, 21], [4, 25], [4, 27], [5, 29], [6, 35]], m: 4, b: 10, x: 7, tol: 2, hx: 9, hy: 60 }, 'La tendencia sube 4 por cada una: cerca de 38.', ['Imagina la línea que pasa por la mitad de la nube.', 'Alárgala hasta la línea punteada.'], 'cerca de 38'],
    ['La causa', 'Ir juntas no es causar.', 'causa-o-no', 'En una ciudad, quienes toman **más café** **duermen menos**. Toca **todo** lo que se puede decir **solo con eso**.', { casos: [{ t: 'hay una correlación negativa', si: true }, { t: 'el café quita el sueño a todos', no: 'Eso afirma una causa, y para todos.' }, { t: 'podría ser que quien duerme poco tome más café', si: true }, { t: 'sin café todos dormirían ocho horas', no: 'Nada en el dato permite asegurarlo.' }], falta: 'Falta otra que no afirma una causa.', ok: 'Se observa, no se asegura la causa.' }, 'Van al contrario, pero no se sabe cuál causa cuál.', ['Separa lo que se observa de lo que se supone.', 'La causa podría ir en el otro sentido.'], 'correlación, no causa']],
    'Para 7 se predicen unos 38; la correlación es negativa y no prueba causa.', 'Alarga la tendencia y no saltes a la causa.');

  reto('nume-1', ['icf-ma-numeros-1', 'icf-ma-numeros-2'], 2, 'La célula y el coro', 'Coma y cruce', 'Un número diminuto y dos grupos que se cruzan.', [
    ['La célula', 'Cuenta los lugares.', 'coma-cientifica', 'Mueve el exponente para que sea el **mismo número**.', { m: '7.5', et: '0.0000075', e: -6, lo: -9, hi: 9 }, 'La coma corre 6 lugares: $7.5 \\cdot 10^{-6}$.', ['Cuenta cuántos lugares corre la coma.', 'El número es menor que 1: mira el signo.'], '10⁻⁶'],
    ['El coro', 'Quita los de afuera.', 'cruce-grupos', 'De **36** jóvenes, **21** cantan, **17** tocan y **4** nada. Mueve cuántos hacen **las dos**.', { a: 21, b: 17, total: 36, fuera: 4, A: 'cantan', B: 'tocan' }, 'Hacen algo 32; $21 + 17 - 32 = 6$.', ['Quita del total a los que no hacen nada.', 'Lo que sobra al sumar los dos grupos es el cruce.'], '38 − 32 = 6']],
    'El exponente es −6 y seis hacen las dos cosas.', 'Cuenta lugares y quita lo repetido.');
  reto('nume-2', ['icf-ma-numeros-3'], 3, 'La escalera y la hormiga', 'Saltos y mitades', 'Una escalera que crece igual y una hormiga que se acerca a su meta.', [
    ['La escalera', 'Un salto menos que el lugar.', 'que-termino', 'La sucesión **7, 12, 17…** sigue igual. Mueve el lugar del **72**.', { a: 7, d: 5, meta: 72, max: 20 }, 'Del 7 al 72 hay 65: 13 saltos. Lugar 14.', ['Halla cuántos saltos hay del primero al último.', 'El lugar es uno más que los saltos.'], '65 ÷ 5 + 1 = 14'],
    ['La hormiga', 'Duplica el denominador.', 'mitades-faltan', 'En cada paso recorre la **mitad** de lo que falta. Mueve cuántos pasos hacen que falte **1/256**.', { tope: 256, max: 12 }, '$2^8 = 256$: 8 pasos.', ['Mira cuánto falta tras uno, dos y tres pasos.', 'Busca qué potencia de 2 es 256.'], '2⁸ = 256']],
    'El 72 está en el lugar 14 y a la hormiga le toman 8 pasos.', 'Saltos para la aritmética, potencias para las mitades.');

}
