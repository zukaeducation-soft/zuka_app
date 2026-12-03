// Cartilla del estudiante y guía del docente · Inglés · Bloque 1 (formato en ../FORMATO.md)
module.exports = [{
  id: 'icf-en-avisos',
  estudiante: {
    gancho: 'Un aviso tiene pocas palabras, pero una sola te dice dónde estás y qué puedes hacer ahí.',
    ilustracion: `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
      <rect class="kt" x="0" y="0" width="360" height="230" rx="10"/>
      <rect class="sf" x="0" y="190" width="360" height="40"/>
      <line class="ln" x1="0" y1="190" x2="360" y2="190"/>
      <!-- luces -->
      <circle class="am o" cx="40" cy="18" r="6"/>
      <circle class="am o" cx="84" cy="18" r="6"/>
      <!-- taquilla -->
      <rect class="pp" x="16" y="62" width="84" height="128"/>
      <rect class="k o" x="12" y="40" width="92" height="22" rx="4"/>
      <text class="tw" x="58" y="56" text-anchor="middle">TICKETS</text>
      <rect class="sf o" x="26" y="74" width="64" height="50" rx="4"/>
      <circle class="ik" cx="58" cy="96" r="9"/>
      <path class="ik" d="M42 124 q0 -18 16 -18 q16 0 16 18 Z"/>
      <rect class="ik" x="42" y="124" width="32" height="4" rx="2"/>
      <rect class="pp" x="24" y="138" width="68" height="32" rx="3"/>
      <text class="ts" x="58" y="151" text-anchor="middle">NEXT FILM</text>
      <text class="tb" x="58" y="164" text-anchor="middle">4:30 pm</text>
      <!-- cartelera -->
      <rect class="pp" x="116" y="10" width="62" height="78" rx="3"/>
      <rect class="sf" x="122" y="16" width="50" height="40"/>
      <path class="k" d="M122 56 l14 -20 l10 12 l8 -8 l18 16 Z"/>
      <circle class="am" cx="160" cy="26" r="5"/>
      <text class="ts" x="147" y="69" text-anchor="middle">NOW</text>
      <text class="ts" x="147" y="81" text-anchor="middle">SHOWING</text>
      <!-- fila -->
      <line class="ln" x1="138" y1="130" x2="138" y2="190"/><ellipse class="ik" cx="138" cy="190" rx="10" ry="3"/>
      <line class="ln" x1="178" y1="136" x2="178" y2="190"/><ellipse class="ik" cx="178" cy="190" rx="10" ry="3"/>
      <path class="lk" d="M138 144 q20 18 40 0"/>
      <rect class="pp" x="108" y="100" width="60" height="32" rx="3"/>
      <text class="tb" x="138" y="114" text-anchor="middle">QUEUE</text>
      <text class="tb" x="138" y="127" text-anchor="middle">HERE</text>
      <!-- confitería -->
      <line class="lf" x1="200" y1="0" x2="200" y2="46"/><line class="lf" x1="250" y1="0" x2="250" y2="46"/>
      <rect class="ik" x="190" y="46" width="70" height="22" rx="4"/>
      <text class="tw" x="225" y="62" text-anchor="middle">SNACKS</text>
      <rect class="k o" x="186" y="140" width="78" height="50" rx="3"/>
      <rect class="pp" x="182" y="134" width="86" height="8" rx="2"/>
      <circle class="pp" cx="208" cy="100" r="5"/><circle class="pp" cx="215" cy="104" r="5"/>
      <path class="am o" d="M198 134 L194 106 H222 L218 134 Z"/>
      <path class="pp" d="M204 134 L202 106 H208 L208 134 Z"/><path class="pp" d="M213 134 L214 106 H219 L216 134 Z"/>
      <path class="kd o" d="M236 134 L233 112 H251 L248 134 Z"/>
      <line class="ln" x1="244" y1="112" x2="248" y2="98"/>
      <rect class="pp" x="190" y="150" width="70" height="32" rx="3"/>
      <text class="tb" x="225" y="164" text-anchor="middle">PAY HERE</text>
      <text class="ts" x="225" y="176" text-anchor="middle">card or cash</text>
      <!-- sala -->
      <rect class="k o" x="296" y="10" width="54" height="22" rx="4"/>
      <text class="tw" x="314" y="26" text-anchor="middle">EXIT</text>
      <path class="pp" d="M332 18 h6 v-4 l8 7 l-8 7 v-4 h-6 Z"/>
      <rect class="pp" x="282" y="44" width="64" height="18" rx="3"/>
      <text class="tb" x="314" y="57" text-anchor="middle">SCREEN 2</text>
      <rect class="kd o" x="282" y="66" width="64" height="124" rx="2"/>
      <line class="ln" x1="314" y1="66" x2="314" y2="100"/><line class="ln" x1="314" y1="142" x2="314" y2="190"/>
      <rect class="pp" x="288" y="102" width="52" height="38" rx="3"/>
      <text class="tb" x="314" y="118" text-anchor="middle">QUIET,</text>
      <text class="tb" x="314" y="132" text-anchor="middle">PLEASE</text>
      <circle class="am o" cx="322" cy="156" r="3"/>
      <rect class="pp" x="274" y="190" width="80" height="8"/>
      <rect class="am o" x="266" y="204" width="90" height="17" rx="3"/>
      <text class="tx" x="311" y="216" text-anchor="middle">MIND THE STEP</text>
    </svg>`,
    recuerda: [
      'Un aviso se reconoce por su palabra clave: nombra algo que solo hay en ese lugar.',
      '«No» y «Do not» prohíben, «Please» pide con cortesía y «only» pone un límite.',
      'De la descripción a la palabra: lee la frase completa; una palabra suelta puede engañar.',
    ],
    reto: {
      q: 'Llegas a una papelería y en la puerta hay un papel que dice: «Back in 10 minutes». ¿Puedes comprar en este momento? Escribe sí o no y la palabra del aviso que te lo dice.',
      fig: null,
      renglones: 3,
    },
    actividad: {
      titulo: 'Where is this sign?',
      organizacion: 'En parejas',
      tiempo: '20 min',
      intro: 'Estos seis avisos se cayeron de su pared y hay que devolverlos a su sitio. Los lugares posibles son ocho: **a zoo · a swimming pool · a bus · an art museum · a clothes shop · a hotel · a library · a bank**. Sobran dos. Hablen en inglés todo lo que puedan: «I think number 1 is in… because it says…».',
      fig: `<svg viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg">
        <!-- 1 -->
        <rect class="pp" x="4" y="4" width="112" height="90" rx="6"/>
        <circle class="ik" cx="18" cy="18" r="9"/><text class="tw" x="18" y="22" text-anchor="middle">1</text>
        <circle class="am o" cx="60" cy="28" r="6"/><line class="ln" x1="60" y1="22" x2="63" y2="17"/>
        <circle class="lk" cx="60" cy="27" r="14"/><line class="lk" x1="50" y1="17" x2="70" y2="37"/>
        <text class="tb" x="60" y="62" text-anchor="middle">DO NOT FEED</text>
        <text class="tb" x="60" y="78" text-anchor="middle">THE ANIMALS</text>
        <!-- 2 -->
        <rect class="pp" x="124" y="4" width="112" height="90" rx="6"/>
        <circle class="ik" cx="138" cy="18" r="9"/><text class="tw" x="138" y="22" text-anchor="middle">2</text>
        <path class="lk" d="M156 24 q6 -8 12 0 q6 8 12 0 q6 -8 12 0 q6 8 12 0"/>
        <path class="lk" d="M156 36 q6 -8 12 0 q6 8 12 0 q6 -8 12 0 q6 8 12 0"/>
        <text class="tb" x="180" y="62" text-anchor="middle">NO DIVING</text>
        <text class="tx" x="180" y="78" text-anchor="middle">Shallow water</text>
        <!-- 3 -->
        <rect class="pp" x="244" y="4" width="112" height="90" rx="6"/>
        <circle class="ik" cx="258" cy="18" r="9"/><text class="tw" x="258" y="22" text-anchor="middle">3</text>
        <rect class="k o" x="290" y="10" width="8" height="22" rx="3"/><rect class="k o" x="290" y="26" width="24" height="8" rx="3"/>
        <line class="ln" x1="294" y1="34" x2="294" y2="40"/><line class="ln" x1="310" y1="34" x2="310" y2="40"/>
        <text class="tb" x="300" y="56" text-anchor="middle">PLEASE GIVE</text>
        <text class="tb" x="300" y="70" text-anchor="middle">THIS SEAT TO</text>
        <text class="tb" x="300" y="84" text-anchor="middle">OLDER PEOPLE</text>
        <!-- 4 -->
        <rect class="pp" x="4" y="102" width="112" height="90" rx="6"/>
        <circle class="ik" cx="18" cy="116" r="9"/><text class="tw" x="18" y="120" text-anchor="middle">4</text>
        <rect class="am o" x="42" y="110" width="36" height="30" rx="2"/><rect class="kt" x="47" y="115" width="26" height="20"/>
        <path class="k" d="M47 135 l9 -11 l6 6 l5 -4 l6 9 Z"/>
        <text class="tb" x="60" y="160" text-anchor="middle">DO NOT TOUCH</text>
        <text class="tb" x="60" y="176" text-anchor="middle">THE PAINTINGS</text>
        <!-- 5 -->
        <rect class="pp" x="124" y="102" width="112" height="90" rx="6"/>
        <circle class="ik" cx="138" cy="116" r="9"/><text class="tw" x="138" y="120" text-anchor="middle">5</text>
        <path class="ln" d="M180 120 q0 -8 5 -8 q5 0 4 5 q-1 4 -9 6 l-20 12 h40 l-20 -12"/>
        <text class="tb" x="180" y="160" text-anchor="middle">FITTING ROOMS</text>
        <text class="ts" x="180" y="176" text-anchor="middle">3 items per person</text>
        <!-- 6 -->
        <rect class="pp" x="244" y="102" width="112" height="90" rx="6"/>
        <circle class="ik" cx="258" cy="116" r="9"/><text class="tw" x="258" y="120" text-anchor="middle">6</text>
        <circle class="lk" cx="288" cy="122" r="7"/><path class="lk" d="M295 122 h22 v7 M309 122 v6"/>
        <text class="tb" x="300" y="148" text-anchor="middle">CHECK-OUT</text>
        <text class="tx" x="300" y="162" text-anchor="middle">before 12 noon</text>
        <text class="ts" x="300" y="175" text-anchor="middle">Leave your key</text>
        <text class="ts" x="300" y="186" text-anchor="middle">at reception</text>
      </svg>`,
      pasos: [
        { t: 'Escriban al lado de cada número el lugar del aviso, en inglés. Después digan cuáles dos lugares sobraron.', renglones: 2 },
        { t: 'Encierren en cada aviso la palabra clave que delata el lugar. Copien aquí las seis palabras y lo que significan.', renglones: 3 },
        { t: '¿Qué hace cada aviso: prohíbe, pide un favor o informa? Escriban el número y la palabra que se lo dijo.', renglones: 2 },
        { t: 'Creen un aviso en inglés para su colegio, de máximo ocho palabras. Dibújenlo aquí y descríbanlo en voz alta a otra pareja: «You see this sign in… It means…».', renglones: 4 },
      ],
    },
    examen: [
      {
        q: 'Where can you see this notice?',
        fig: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg">
          <rect class="pp" x="84" y="6" width="192" height="60" rx="6"/>
          <rect class="k" x="84" y="6" width="192" height="8" rx="4"/>
          <text class="tb" x="180" y="36" text-anchor="middle">FRESH FISH TODAY</text>
          <text class="tx" x="180" y="54" text-anchor="middle">Ask at the counter.</text>
        </svg>`,
        o: ['In a supermarket', 'At a river', 'In a kitchen at home', 'In a pet shop'],
      },
      {
        q: 'Read the description. What is the word? «You open this when it rains and you hold it over your head.»',
        fig: null,
        o: ['a raincoat', 'a window', 'an umbrella', 'a hat'],
      },
    ],
    boleto: 'En la entrada de un gimnasio lees «Members only». ¿Puede entrar cualquier persona? Escribe sí o no y la palabra que te lo dice.',
  },
  docente: {
    proposito: 'Ubicar un aviso corto en inglés en su lugar y decir qué permite o prohíbe, y pasar de una descripción sencilla a la palabra que nombra.',
    plataforma: [
      'Dos lecciones: «Signs and notices» (dónde va un aviso y qué quiere decir) y «Words and meanings» (de la descripción a la palabra).',
      'El estudiante ya ubicó avisos tocando el lugar y aprendió a buscar la palabra clave antes de traducir todo.',
      'Lo que la plataforma no le pide es hablar: en clase dice en voz alta por qué y escribe su propio aviso.',
    ],
    tablero: [
      'Aciertos del grupo en «Signs and notices» frente a «Words and meanings»: la más baja decide en qué paso de la actividad te detienes.',
      'Quiénes no han abierto el mundo. Siéntalos con alguien que ya lo terminó: la actividad es en parejas y eso los nivela.',
    ],
    clases: {
      base: 'Lee los seis avisos en voz alta y que el grupo repita. Hagan juntos el aviso 1 en el tablero (lugar y palabra clave). Las parejas siguen con los pasos 1 y 2; el paso 4 lo hacen completando «Please ____» o «No ____».',
      normal: 'Las parejas hacen los cuatro pasos. A los 12 minutos, tres parejas leen su aviso sin decir el lugar y el grupo adivina dónde va. Cierra con la lista «No / Do not / Please / only» en el tablero.',
      reto: 'Tapa la lista de lugares: las parejas los escriben sin ayuda. En el paso 4, cada pareja crea dos avisos y además una descripción («You use this to…») para que otra pareja diga la palabra.',
    },
    respuestas: {
      reto: 'No. «Back» (volver) dice que la persona salió y todavía no ha regresado: está cerrado por unos minutos. Quien responde «sí» leyó solo «10 minutes» y lo tomó como horario de atención.',
      actividad: [
        '1 a zoo · 2 a swimming pool · 3 a bus · 4 an art museum · 5 a clothes shop · 6 a hotel. Sobran a library y a bank.',
        '1 animals (animales) · 2 diving o water (clavados, agua) · 3 seat (silla) · 4 paintings (cuadros) · 5 fitting rooms (probadores) · 6 check-out o reception (salida, recepción). Vale otra palabra si la pareja la justifica.',
        'Prohíben: 1 y 4 («Do not») y 2 («No»). Pide un favor: 3 («Please»). Informan una regla del lugar: 5 (cuántas prendas) y 6 (la hora de salida).',
        'Respuesta abierta. Revisa tres cosas: que empiece con «No», «Do not», «Please» o un sustantivo; que el verbo vaya sin «to» ni «-s» («Please close the door»); y que al describirlo digan el lugar y lo que significa.',
      ],
      examen: [
        { r: 0, porque: '«Fresh» (fresco) y «counter» (mostrador) hablan de pescado que se vende como comida. De las cuatro opciones, solo en un supermercado hay un mostrador donde pedir.', trampas: 'B une «fish» con el lugar donde viven los peces. C piensa en comida, pero en una casa no hay avisos ni mostrador. D une «fish» con mascotas: allí los peces no son «fresh».' },
        { r: 2, porque: 'La sombrilla es lo único que se abre cuando llueve y se sostiene sobre la cabeza. La frase tiene tres pistas (open, rains, hold over your head) y solo «an umbrella» cumple las tres.', trampas: 'A sirve para la lluvia, pero se viste, no se sostiene. B se abre, pero no cuando llueve. D va en la cabeza, pero no se abre ni se sostiene.' },
      ],
      boleto: 'No. «Only» pone el límite: solo entran los «members», las personas afiliadas al gimnasio.',
    },
    errores: [
      ['Si ubican el aviso por una sola palabra conocida («fish» → río, «water» → playa)', 'pide que busquen una segunda pista en el mismo aviso («counter», «diving») antes de decidir.'],
      ['Si traducen palabra por palabra y se bloquean con una desconocida («shallow», «fitting»)', 'muéstrales que el aviso se resuelve con las palabras que sí conocen; la desconocida se deduce al final por el lugar.'],
      ['Si en su aviso escriben «No to run» o «Please not running»', 'escribe el molde en el tablero: «No + -ing» (No running) y «Please / Do not + verbo» (Do not run). Que lo corrijan ellos.'],
    ],
    refuerzo: 'A quien falló el boleto o ubicó menos de cuatro avisos, asígnale de nuevo «Signs and notices» y el reto de Fuerza del gimnasio. A quien terminó antes, «Words and meanings» completa y el reto de Élite del mundo.',
  },
}];
