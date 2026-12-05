// Gimnasio de Ciencias del Preicfes, mundo herencia, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('here-1', ['icf-cn-herencia-1', 'icf-cn-herencia-2'], 2, 'El maíz de la vereda', 'Del polen a la cosecha',
    'En una vereda de Nariño siembran maíz. El tallo **alto** (E) domina al **enano** (e). Primero se forma el polen y luego se calcula la cosecha que se espera de cada cruce.', [
    ['El polen', 'Solo la meiosis hace gametos, y de cada célula saca cuatro.', 'herencia-fabrica-gametos',
      'Una célula de la flor masculina del maíz tiene **20** cromosomas. Programa sus divisiones para que al final queden exactamente **16 granos de polen** (gametos). Tienes tres ensayos.',
      { n: 20, meta: 16 },
      'La meiosis saca 4 gametos de cada célula, así que deben entrar $16 \\div 4 = 4$ células. Dos mitosis seguidas dan $2 \\cdot 2 = 4$ células de 20 cromosomas; cada una hace meiosis: 16 granos de polen de 10 cromosomas.',
      ['Calcula primero cuántas células deben entrar a la meiosis si cada una da cuatro gametos.', 'La mitosis duplica las células sin cambiar sus cromosomas: cuenta cuántas veces debes duplicar una célula para llegar a 4.'],
      '$16 \\div 4 = 4 = 2^2$: dos mitosis y meiosis; gametos de 10'],
    ['La cosecha', 'Cada grano de polen lleva un solo alelo del gen del tallo.', 'herencia-cosecha-esperada',
      'Ese polen fecunda las flores de otras matas. Marca en el costal la parte de las semillas que se espera que salga como se pide, y suéltala para verlas germinar.',
      { D: 'E', r: 'e', tiros: [
        { q: 'Dos matas **Ee** se cruzan (**Ee × Ee**) y se siembran **120** semillas. ¿Cuántas matas se esperan **enanas**?', a: 1, b: 1, pide: 'rec', n: 120, nom: 'enanas' },
        { q: 'Se cruzan **Ee × ee** y se siembran **100** semillas. ¿Cuántas matas se esperan **altas**?', a: 1, b: 2, pide: 'dom', n: 100, nom: 'altas' },
        { q: 'Se cruzan **EE × ee** y se siembran **60** semillas. ¿Cuántas matas se esperan **altas**?', a: 0, b: 2, pide: 'dom', n: 60, nom: 'altas' }] },
      'De Ee × Ee, una casilla de cuatro es ee: $120 \\cdot \\tfrac{1}{4} = 30$ enanas. De Ee × ee, dos de cuatro llevan E: $100 \\cdot \\tfrac{2}{4} = 50$ altas. De EE × ee, las cuatro casillas son Ee: las 60 salen altas.',
      ['Arma el cuadro de cuatro casillas de cada cruce y cuenta en cuántas sale lo que se pide; toma esa parte del costal.', 'Una mata enana necesita dos alelos e; una alta, al menos una E.'],
      '30 enanas; 50 altas; 60 altas']],
    'Dos mitosis y meiosis dan 16 granos de polen de 10 cromosomas; de los cruces se esperan 30 enanas, 50 altas y 60 altas.',
    'Cada gameto lleva la mitad de los cromosomas y un solo alelo de cada gen: el cuadro reparte esos alelos.');

  reto('here-2', ['icf-cn-herencia-3'], 3, 'La infección que volvió', 'Las que quedan se multiplican',
    'A un paciente le recetan un antibiótico. En su infección hay **56** bacterias sensibles y **6** que ya eran resistentes. Sigue qué pasa si deja el remedio a tiempo o antes de tiempo.', [
    ['El tratamiento', 'Que se quite la fiebre no dice que murieron todas.', 'herencia-antibiotico-dias',
      'El antibiótico mata **20** sensibles al día, pero solo **1** resistente al día. La fiebre se quita al tercer día. Escoge el **primer día** en que se puede dejar el antibiótico sin que quede ninguna bacteria viva.',
      { sens: 56, ms: 20, res: 6, mr: 1, fiebre: 3 },
      'Las sensibles caen en $\\lceil 56 \\div 20 \\rceil = 3$ días, justo cuando se quita la fiebre; las resistentes, de a una, tardan $6 \\div 1 = 6$ días. Si se para el día 3, quedan vivas 3 resistentes.',
      ['Haz la cuenta por separado para las sensibles y para las resistentes, y fíjate en el grupo que tarda más en acabarse.', 'Las 6 resistentes mueren de a una por día: cuenta cuántos días necesitan.'],
      'Sensibles: 3 días; resistentes: $6 \\div 1 = 6$ días'],
    ['Si paró antes', 'Cada bacteria se parte en dos: las que quedan se duplican.', 'herencia-reloj-bacterias',
      'El paciente se sintió bien y dejó el remedio el día 3: quedaron solo bacterias resistentes. Lleva el reloj hasta el momento en que habrá las que se piden y suéltalo.',
      { tiros: [
        { q: 'Quedaron **3** resistentes y se parten cada **20** minutos. ¿A los cuántos minutos habrá **48**?', n0: 3, cada: 20, hasta: 48 },
        { q: 'En otro paciente quedaron **6** resistentes que se parten cada **30** minutos. ¿A los cuántos minutos habrá **96**?', n0: 6, cada: 30, hasta: 96 },
        { q: 'En un cultivo de laboratorio quedaron **2** resistentes que se parten cada **25** minutos. ¿A los cuántos minutos habrá **64**?', n0: 2, cada: 25, hasta: 64 }] },
      'De 3 a 48: 3, 6, 12, 24, 48 son 4 divisiones, $4 \\cdot 20 = 80$ minutos. De 6 a 96 también son 4 divisiones: 120 minutos. De 2 a 64 son 5: 125 minutos. Las resistentes se recuperan en pocas horas.',
      ['Duplica paso a paso desde las bacterias que quedaron hasta llegar a las que se piden y cuenta las duplicaciones.', 'Cada duplicación tarda lo que dice el enunciado: multiplica el número de duplicaciones por ese tiempo.'],
      '$3 \\cdot 2^4 = 48$: 80 min; 120 min; 125 min'],
    ['La nueva infección', 'El porcentaje se saca con el total de ese momento.', 'herencia-censo-despues',
      'Las bacterias resistentes se contagian y vuelven a mezclarse con otras. Lleva la barra hasta el **porcentaje** de bacterias **resistentes** en cada muestra, y suéltala.',
      { tiros: [
        { q: 'En la nueva infección se contaron **18** resistentes y **12** sensibles. ¿Qué porcentaje es **resistente**?', a: 18, b: 12, na: 'resistentes', nb: 'sensibles' },
        { q: 'Tras otro tratamiento cortado a medias quedaron **27** resistentes y **3** sensibles. ¿Qué porcentaje es **resistente**?', a: 27, b: 3, na: 'resistentes', nb: 'sensibles' },
        { q: 'En una persona que nunca tomó ese antibiótico, de **40** bacterias **2** eran resistentes. ¿Qué porcentaje es **resistente**?', a: 2, b: 38, na: 'resistentes', nb: 'sensibles' }] },
      'Se divide entre el total de cada muestra: $18 \\div 30 = 60\\%$; $27 \\div 30 = 90\\%$; $2 \\div 40 = 5\\%$. Sin antibiótico las resistentes son raras; cada tratamiento incompleto las vuelve mayoría.',
      ['Suma los dos grupos para saber el total de la muestra; el porcentaje es la parte resistente de ese total.', 'Compara la muestra de quien nunca tomó el antibiótico con las otras: ¿qué grupo se volvió común?'],
      '60 %; 90 %; 5 %']],
    'Hay que seguir hasta el día 6; si se para el día 3, las 3 resistentes llegan a 48 en 80 minutos y la infección pasa a ser casi toda resistente.',
    'El antibiótico no crea la resistencia: mata a las sensibles y deja a las resistentes, que ya estaban.');
}
