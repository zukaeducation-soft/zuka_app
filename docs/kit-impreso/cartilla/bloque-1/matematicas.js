// Cartilla del estudiante y guía del docente · Matemáticas · Bloque 1 (formato en ../FORMATO.md)
module.exports = [{
  id: 'icf-ma-proporcion',
  estudiante: {
    gancho: 'Un 20 % de descuento y después otro 10 % no suman 30 %. La diferencia sale de tu bolsillo.',
    ilustracion: `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
      <rect class="kt" x="0" y="0" width="360" height="230" rx="10"/>
      <rect class="sf" x="0" y="196" width="360" height="34"/>
      <line class="ln" x1="0" y1="196" x2="360" y2="196"/>
      <!-- vitrina -->
      <rect class="pp" x="18" y="52" width="196" height="144" rx="4"/>
      <rect class="sf" x="28" y="64" width="176" height="96" rx="2"/>
      <line class="lf" x1="28" y1="130" x2="204" y2="130"/>
      <rect class="ik" x="18" y="160" width="196" height="8"/>
      <!-- toldo -->
      <path class="k o" d="M10 22 H222 L232 54 H0 Z"/>
      <path class="pp" d="M40 22 H70 L66 54 H32 Z"/><path class="pp" d="M100 22 H130 L130 54 H98 Z"/><path class="pp" d="M160 22 H190 L196 54 H162 Z"/>
      <path class="ln" d="M0 54 q14 14 29 0 q14 14 29 0 q14 14 29 0 q14 14 29 0 q14 14 29 0 q14 14 29 0 q14 14 29 0 q14 14 29 0"/>
      <!-- tenis -->
      <path class="k o" d="M44 126 q2 -22 22 -24 l12 8 q14 10 34 12 q8 2 8 8 v2 H44 Z"/>
      <path class="pp" d="M44 124 H120 v6 H44 Z"/>
      <line class="ln" x1="70" y1="106" x2="78" y2="116"/><line class="ln" x1="78" y1="110" x2="86" y2="119"/>
      <path class="am o" d="M134 126 q2 -18 18 -20 l10 7 q11 8 27 10 q7 2 7 7 v2 h-62 Z"/>
      <path class="pp" d="M134 124 H196 v6 H134 Z"/>
      <!-- etiqueta grande -->
      <line class="ln" x1="72" y1="64" x2="82" y2="74"/>
      <rect class="ik" x="60" y="72" width="62" height="26" rx="5" transform="rotate(-6 91 85)"/>
      <text class="tw" x="91" y="90" text-anchor="middle" transform="rotate(-6 91 85)">− 20 %</text>
      <!-- cartel de efectivo -->
      <rect class="am o" x="132" y="70" width="64" height="24" rx="4"/>
      <text class="tb" x="164" y="80" text-anchor="middle">+ 10 %</text><text class="ts" x="164" y="90" text-anchor="middle">en efectivo</text>
      <text class="tb" x="116" y="184" text-anchor="middle">TENIS · $ 200 000</text>
      <!-- recibo -->
      <path class="pp" d="M248 30 H340 V190 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-4 3 Z"/>
      <text class="tb" x="294" y="50" text-anchor="middle">RECIBO</text>
      <line class="lf" x1="258" y1="58" x2="330" y2="58"/>
      <text class="ts" x="258" y="76">Tenis</text><text class="ts" x="330" y="76" text-anchor="end">200 000</text>
      <text class="ts" x="258" y="94">Dcto. 20 %</text><text class="ts" x="330" y="94" text-anchor="end">− ?</text>
      <text class="ts" x="258" y="112">Dcto. 10 %</text><text class="ts" x="330" y="112" text-anchor="end">− ?</text>
      <line class="ln" x1="258" y1="124" x2="330" y2="124"/>
      <text class="tb" x="258" y="142">TOTAL</text>
      <rect class="k" x="296" y="130" width="34" height="16" rx="3"/><text class="tw" x="313" y="142" text-anchor="middle">?</text>
      <rect class="sf" x="258" y="156" width="72" height="5"/><rect class="sf" x="258" y="165" width="48" height="5"/>
      <!-- monedas -->
      <ellipse class="am o" cx="238" cy="208" rx="16" ry="6"/><ellipse class="am o" cx="238" cy="202" rx="16" ry="6"/><ellipse class="am o" cx="238" cy="196" rx="16" ry="6"/>
      <ellipse class="am o" cx="276" cy="210" rx="14" ry="5"/><ellipse class="am o" cx="276" cy="205" rx="14" ry="5"/>
    </svg>`,
    recuerda: [
      'Una razón compara dos cantidades. Una proporción dice que dos razones son iguales.',
      'Un porcentaje siempre es «de algo». Antes de calcular, pregunta: ¿cuál es el 100 %?',
      'Bajar 20 % es multiplicar por 0,80. Subir 20 % es multiplicar por 1,20.',
    ],
    reto: {
      q: 'Una camiseta cuesta $ 60 000 y tiene 25 % de descuento. Sin calculadora, ¿cuánto pagas? Escribe cómo lo pensaste.',
      fig: null,
      renglones: 3,
    },
    actividad: {
      titulo: 'El recibo de Samuel',
      organizacion: 'En parejas',
      tiempo: '20 min',
      intro: 'Samuel compra unos tenis de $ 200 000. La tienda anuncia 20 % de descuento y, hoy, 10 % adicional por pagar en efectivo. Samuel hizo su cuenta antes de llegar a la caja, pero la caja le cobró otro valor. Samuel reclama. Estas son las dos cuentas.',
      fig: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
        <rect class="pp" x="4" y="6" width="168" height="138" rx="6"/>
        <rect class="k" x="4" y="6" width="168" height="24" rx="6"/><text class="tw" x="88" y="23" text-anchor="middle">La cuenta de Samuel</text>
        <text class="tx" x="14" y="50">1. 20 % + 10 % = 30 %</text>
        <text class="tx" x="14" y="72">2. 30 % de 200 000 = 60 000</text>
        <text class="tx" x="14" y="94">3. 200 000 − 60 000</text>
        <line class="lf" x1="14" y1="104" x2="162" y2="104"/>
        <text class="tb" x="14" y="126">Pago: $ 140 000</text>
        <rect class="pp" x="188" y="6" width="168" height="138" rx="6"/>
        <rect class="ik" x="188" y="6" width="168" height="24" rx="6"/><text class="tw" x="272" y="23" text-anchor="middle">La cuenta de la caja</text>
        <text class="tx" x="198" y="50">1. 20 % de 200 000 = 40 000</text>
        <text class="tx" x="198" y="72">2. Queda en 160 000</text>
        <text class="tx" x="198" y="94">3. 10 % de 160 000 = 16 000</text>
        <line class="lf" x1="198" y1="104" x2="346" y2="104"/>
        <text class="tb" x="198" y="126">Pago: $ 144 000</text>
      </svg>`,
      pasos: [
        { t: '¿Quién tiene la razón? Encierren el paso exacto donde está el error y escriban, con sus palabras, qué se hizo mal.', renglones: 3 },
        { t: '¿Cuál es el descuento total, en un solo porcentaje? Compruébenlo con una multiplicación.', renglones: 2 },
        { t: 'Si la tienda aplicara primero el 10 % y después el 20 %, ¿cambiaría el precio final? Primero predigan; después calculen.', renglones: 3 },
        { t: 'Encuentren dos descuentos seguidos que juntos equivalgan exactamente a 40 %. Pista: no son 20 % y 20 %.', renglones: 2 },
      ],
    },
    examen: [
      {
        q: 'El pasaje de bus entre dos municipios costaba $ 8 000. En enero subió 25 % y en julio, por baja demanda, bajó 20 %. Respecto al precio original, el pasaje quedó',
        fig: null,
        o: ['5 % más caro.', 'igual.', '5 % más barato.', '45 % más caro.'],
      },
      {
        q: 'En un mapa a escala 1 : 50 000, dos veredas están separadas 6 cm. Una caminante avanza a 4 km por hora. ¿Cuánto tarda en ir de una vereda a la otra?',
        fig: null,
        o: ['4,5 minutos', '1 hora y 20 minutos', '45 minutos', '3 horas'],
      },
    ],
    boleto: 'Un celular de $ 900 000 sube 10 % y al mes siguiente baja 10 %. ¿Vuelve a costar $ 900 000? Escribe sí o no y el precio final.',
  },
  docente: {
    proposito: 'Calcular porcentajes sobre la base correcta y encadenar aumentos y descuentos como multiplicaciones, no como sumas.',
    plataforma: [
      'Cuatro lecciones: razones y escalas, porcentajes y cambios, regla de tres directa e inversa, y tasas (velocidad, precio y moneda).',
      'El estudiante ya manipuló barras de 100 casillas y vio que subir 20 % es multiplicar por 1,20.',
      'La zona de examen de cada lección ya le mostró preguntas A–D con su explicación.',
    ],
    tablero: [
      'Aciertos del grupo en «Porcentajes y cambios»: es la lección que decide cuál de las tres clases dictar.',
      'El error más repetido del mundo. Si es «sumar porcentajes seguidos», la actividad ataca justo eso.',
    ],
    clases: {
      base: 'Proyecta la explicación de «Porcentajes y cambios» y recórrela con el grupo. En la actividad, hagan juntos el paso 1 en el tablero con una barra de 100 casillas; las parejas hacen solo los pasos 2 y 3.',
      normal: 'Las parejas hacen los cuatro pasos. A los 12 minutos, dos parejas con respuestas distintas al paso 1 las defienden frente al grupo. Cierra tú con 0,80 × 0,90 = 0,72.',
      reto: 'Salta el paso 1. Añade: «¿Qué aumento devuelve el precio a $ 200 000 después de bajar 20 %?» (25 %). Pide que generalicen por qué subir y bajar el mismo porcentaje nunca deja el precio igual.',
    },
    respuestas: {
      reto: '$ 45 000. El 25 % es la cuarta parte: 60 000 ÷ 4 = 15 000 de descuento. También vale 60 000 × 0,75.',
      actividad: [
        'La caja. El error de Samuel está en su paso 1: suma porcentajes que tienen bases distintas. El 10 % se calcula sobre $ 160 000, no sobre $ 200 000.',
        '28 %. 0,80 × 0,90 = 0,72: se paga el 72 %, se descuenta el 28 %. Comprobación: 200 000 × 0,72 = 144 000.',
        'No cambia. 200 000 × 0,90 = 180 000 y 180 000 × 0,80 = 144 000. Multiplicar es conmutativo.',
        '20 % y 25 % (0,80 × 0,75 = 0,60), en cualquier orden. También valen otras parejas, como 10 % y 33,3 %.',
      ],
      examen: [
        { r: 1, porque: '8 000 × 1,25 = 10 000 y 10 000 × 0,80 = 8 000. El 20 % se calcula sobre 10 000, por eso quita exactamente lo que se había sumado.', trampas: 'A resta 25 − 20. C invierte el sentido. D suma los dos porcentajes.' },
        { r: 2, porque: '6 cm × 50 000 = 300 000 cm = 3 km. A 4 km por hora: 3 ÷ 4 = 0,75 h = 45 minutos.', trampas: 'A convierte mal (300 m). B divide al revés, 4 ÷ 3. D toma los 3 km como 3 horas.' },
      ],
      boleto: 'No. 900 000 × 1,10 = 990 000 y 990 000 × 0,90 = 891 000. Queda $ 9 000 por debajo.',
    },
    errores: [
      ['Si suman porcentajes seguidos (20 % + 10 % = 30 %)', 'pide que marquen sobre qué cantidad se calcula cada porcentaje. Dos bases distintas no se suman.'],
      ['Si calculan el porcentaje y olvidan restarlo o sumarlo', 'pide que escriban al lado de cada número si es «el descuento» o «lo que pago».'],
      ['Si en escalas pasan mal de centímetros a kilómetros', 'haz la conversión en dos saltos visibles: centímetros a metros (÷ 100) y metros a kilómetros (÷ 1 000).'],
    ],
    refuerzo: 'A quien falló el boleto, asígnale de nuevo «Porcentajes y cambios» y el reto de Fuerza del gimnasio. A quien terminó antes, el reto de Élite del mundo.',
  },
}];
