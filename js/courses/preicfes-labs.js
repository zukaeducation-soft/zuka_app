// Preicfes · laboratorios virtuales (spec 2026-11-30-laboratorios-virtuales-design). Un laboratorio no es una lección (las
// lecciones tienen fijos sus siete ejercicios): es una tarjeta al final del camino de su mundo, con misiones que se juegan
// como ejercicios. js/courses/preicfes.js lo cuelga del mundo (unit.labs) y le pone el candado de su primer nivel (llave).
const PI_LABS = (() => {
  const mision = (q, params, explain, hint) => ICF.x('lab-pendulo', q, params, explain, hint);
  const tierra = { L: 1, m: 100, g: 'tierra' };

  return [{
    world: 'icf-cn-indaga', id: 'icf-lab-pendulo', lab: true, title: 'El péndulo', resumen: 'Cuatro misiones: ensaya, anota y concluye.',
    ex: [
      mision('¿La **masa** cambia lo que tarda un péndulo en ir y volver? Ensaya **3 pesas distintas** cambiando **solo la pesa** y completa la conclusión.',
        { meta: 'm', usa: ['L', 'm'], ini: tierra, frase: 'Si la pesa tiene más masa, el período', ops: ['aumenta', 'se queda igual', 'disminuye'], va: 1 },
        'Con la misma cuerda, pesas distintas tardan lo mismo: la masa no cambia el período. Si al repetir un ensayo ves una centésima de diferencia, es el cronómetro.',
        'Deja la cuerda como está, cambia únicamente la pesa y suelta el péndulo cada vez. Luego compara la última columna.'),
      mision('¿Qué le hace el **largo** de la cuerda al período? Ensaya **3 largos distintos** cambiando **solo la cuerda**; el mayor debe ser al menos **4 veces** el menor.',
        { meta: 'L', usa: ['L', 'm'], ini: tierra, frase: 'Si la cuerda se alarga, el período', ops: ['se queda igual', 'crece en la misma proporción', 'crece, pero más despacio que la cuerda', 'disminuye'], va: 2 },
        'El período crece con la cuerda, pero más despacio: con una cuerda cuatro veces más larga tarda solo el doble, porque va con la raíz cuadrada del largo.',
        'Usa siempre la misma pesa. Después compara cuántas veces creció la cuerda con cuántas veces creció el tiempo.'),
      mision('¿Importa el **lugar**? Haz ensayos en la **Tierra, Marte y la Luna** donde **solo cambie el lugar**, y completa la conclusión.',
        { meta: 'g', usa: ['L', 'm', 'g'], ini: tierra, frase: 'Donde la gravedad es menor, el período', ops: ['es mayor', 'es igual', 'es menor'], va: 0 },
        'Con menos gravedad la pesa regresa con menos fuerza y tarda más: en la Luna el mismo péndulo va y vuelve unas dos veces y media más despacio.',
        'Escoge una cuerda y una pesa y no las toques: cambia solo el lugar. El número de cada lugar dice qué tan fuerte es su gravedad.'),
      mision('En la **Tierra**, arma un péndulo que tarde **entre 2.42 y 2.58 s** en ir y volver. Cuenta tu **último ensayo**.',
        { meta: 'reloj', usa: ['L', 'm'], ini: { L: 0.6, m: 100, g: 'tierra' }, g: 'tierra', lo: 2.42, hi: 2.58 },
        'En la Tierra solo la cuerda mueve el período: con 1.5 m o 1.6 m el péndulo tarda unos dos segundos y medio, cualquiera que sea la pesa.',
        'Ya viste qué cosa cambia el período y cuál no. Mira si a tu ensayo le faltó o le sobró tiempo y corrige solo eso.'),
    ],
  }];
})();
