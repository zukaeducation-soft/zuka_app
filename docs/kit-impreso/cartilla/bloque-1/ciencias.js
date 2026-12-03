// Cartilla del estudiante y guía del docente · Ciencias naturales · Bloque 1 (formato en ../FORMATO.md)
module.exports = [{
  id: 'icf-cn-indaga',
  estudiante: {
    gancho: '«Científicamente probado» no vale nada si en la prueba cambiaron dos cosas al mismo tiempo.',
    ilustracion: `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
      <rect class="kt" x="0" y="0" width="360" height="230" rx="10"/>
      <!-- piso de baldosa -->
      <rect class="sf" x="0" y="196" width="360" height="34"/>
      <line class="ln" x1="0" y1="196" x2="360" y2="196"/>
      <line class="lf" x1="40" y1="196" x2="30" y2="230"/><line class="lf" x1="110" y1="196" x2="104" y2="230"/>
      <line class="lf" x1="250" y1="196" x2="256" y2="230"/>
      <text class="ts" x="20" y="220">baldosa</text>
      <!-- metro pegado a la pared -->
      <rect class="pp" x="70" y="28" width="16" height="168"/>
      <line class="lf" x1="70" y1="164" x2="78" y2="164"/>
      <line class="lf" x1="70" y1="132" x2="78" y2="132"/>
      <line class="ln" x1="70" y1="116" x2="86" y2="116"/>
      <line class="lf" x1="70" y1="84" x2="78" y2="84"/>
      <line class="lf" x1="70" y1="52" x2="78" y2="52"/>
      <line class="ln" x1="70" y1="36" x2="86" y2="36"/>
      <text class="ts" x="64" y="39" text-anchor="end">100 cm</text>
      <text class="ts" x="64" y="119" text-anchor="end">50</text>
      <text class="ts" x="64" y="194" text-anchor="end">0</text>
      <rect class="am o" x="64" y="24" width="28" height="7" rx="2"/>
      <rect class="am o" x="64" y="154" width="28" height="7" rx="2"/>
      <!-- mano que suelta la pelota desde 100 cm -->
      <rect class="k o" x="186" y="6" width="44" height="24" rx="5"/>
      <path class="ik" d="M132 18 q8 -8 22 -8 H188 V26 H158 q-10 0 -14 8 l-8 -4 Z"/>
      <line class="lk" x1="86" y1="36" x2="109" y2="36"/>
      <circle class="k o" cx="120" cy="25" r="11"/>
      <path class="ln" d="M111 20 q9 7 18 0"/>
      <!-- caída -->
      <circle class="ik" cx="120" cy="50" r="1.6"/><circle class="ik" cx="120" cy="82" r="1.6"/>
      <circle class="ik" cx="120" cy="114" r="1.6"/>
      <circle class="ik" cx="120" cy="146" r="1.6"/><circle class="ik" cx="120" cy="162" r="1.6"/>
      <path class="ik" d="M114 170 h12 l-6 11 Z"/>
      <!-- golpe en el piso -->
      <ellipse class="k o" cx="121" cy="189" rx="12" ry="7"/>
      <!-- rebote -->
      <circle class="ik" cx="134" cy="172" r="1.6"/><circle class="ik" cx="141" cy="154" r="1.6"/>
      <circle class="ik" cx="148" cy="138" r="1.6"/><circle class="ik" cx="154" cy="124" r="1.6"/>
      <circle class="pp" cx="162" cy="97" r="11"/>
      <path class="ln" d="M153 92 q9 7 18 0"/>
      <line class="lk" x1="86" y1="108" x2="150" y2="108"/>
      <rect class="k" x="180" y="88" width="44" height="18" rx="4"/>
      <text class="tw" x="202" y="101" text-anchor="middle">? cm</text>
      <text class="ts" x="202" y="118" text-anchor="middle">rebote</text>
      <!-- celular que graba, apoyado en libros -->
      <rect class="k o" x="226" y="186" width="70" height="10" rx="2"/>
      <rect class="pp" x="232" y="177" width="60" height="9" rx="2"/>
      <rect class="am o" x="228" y="169" width="64" height="8" rx="2"/>
      <rect class="ik" x="250" y="124" width="24" height="45" rx="4"/>
      <rect class="sf" x="253" y="130" width="18" height="32" rx="1"/>
      <circle class="k" cx="264" cy="146" r="3"/>
      <text class="ts" x="262" y="118" text-anchor="middle">cámara lenta</text>
      <!-- otra pelota y un tapete: lo que se podría cambiar -->
      <rect class="kd o" x="300" y="188" width="56" height="8" rx="3"/>
      <text class="ts" x="328" y="182" text-anchor="middle">tapete</text>
      <circle class="am o" cx="206" cy="187" r="8"/>
      <!-- hoja de registro -->
      <rect class="pp" x="246" y="14" width="102" height="70" rx="4"/>
      <rect class="ik" x="246" y="14" width="102" height="18" rx="4"/>
      <text class="tw" x="297" y="27" text-anchor="middle">REGISTRO</text>
      <text class="ts" x="254" y="45">Caída</text><text class="ts" x="340" y="45" text-anchor="end">Rebote</text>
      <text class="ts" x="254" y="63">100 cm</text><rect class="sf" x="312" y="56" width="28" height="7"/>
      <text class="ts" x="254" y="77">80 cm</text><rect class="sf" x="318" y="70" width="22" height="7"/>
    </svg>`,
    recuerda: [
      'Una pregunta investigable nombra lo que cambias y lo que mides. Se responde con datos.',
      'Prueba justa: cambias una sola variable, mides otra y dejas iguales todas las demás.',
      'Una conclusión solo dice lo que los datos muestran, y solo en el rango que se probó.',
    ],
    reto: {
      q: 'Valentina quiere saber si una pelota rebota más sobre baldosa que sobre tapete. Suelta una pelota de tenis desde 1 m sobre la baldosa y una de caucho desde 1,5 m sobre el tapete. ¿Por qué su prueba no responde la pregunta? Escribe qué le cambiarías.',
      fig: null,
      renglones: 3,
    },
    actividad: {
      titulo: 'El rebote bajo la lupa',
      organizacion: 'En grupos de tres',
      tiempo: '25 min',
      intro: 'Un grupo de once quiere saber de qué depende la altura a la que rebota una pelota. Pegaron un metro a la pared, soltaron la misma pelota de tenis sobre la baldosa desde cuatro alturas y grabaron cada rebote con el celular para leer la altura. Estos son sus datos: altura del rebote, en centímetros.',
      fig: `<table class="ftab">
        <tr><th>Altura de caída</th><th>Ensayo 1</th><th>Ensayo 2</th><th>Ensayo 3</th><th>Promedio</th></tr>
        <tr><td>40 cm</td><td>22</td><td>21</td><td>23</td><td>22</td></tr>
        <tr><td>60 cm</td><td>33</td><td>34</td><td>32</td><td>33</td></tr>
        <tr><td>80 cm</td><td>44</td><td>45</td><td>43</td><td>44</td></tr>
        <tr><td>100 cm</td><td>56</td><td>54</td><td>55</td><td>____</td></tr>
      </table>`,
      pasos: [
        { t: 'Completen: lo que el grupo cambió a propósito fue ____ y lo que midió fue ____ . Escriban tres cosas que tuvo que dejar iguales en todos los ensayos.', renglones: 2 },
        { t: '¿Para qué soltaron la pelota tres veces desde cada altura? Calculen el promedio que falta y anótenlo en la tabla.', renglones: 1 },
        { t: 'Escriban SÍ o NO y por qué: ¿estos datos permiten concluir que…? (a) A mayor altura de caída, mayor rebote. (b) Esta pelota rebota cerca del 55 % de la altura de caída. (c) Desde 5 m rebotaría 2,75 m. (d) Sobre tapete rebotaría menos.', renglones: 3 },
        { t: 'Diseñen una prueba para hacer en el salón: ¿la superficie cambia el rebote? Escriban qué cambian, qué miden, qué dejan igual y cuántas veces repiten. Si hay pelota y regla, háganla.', renglones: 3 },
      ],
    },
    examen: [
      {
        q: 'Camila quiere saber si el color de una camiseta influye en cuánto se calienta al sol. Pone al sol, a la misma hora, una camiseta negra de algodón y una blanca de poliéster, y a los 15 minutos mide la temperatura de cada una. ¿Qué cambio hace que su prueba sí responda la pregunta?',
        fig: null,
        o: [
          'Dejar la camiseta negra el doble de tiempo al sol.',
          'Repetir la misma prueba tres veces y promediar los resultados.',
          'Usar dos camisetas del mismo material y grosor, una negra y una blanca.',
          'Medir la negra al mediodía y la blanca al final de la tarde.',
        ],
      },
      {
        q: 'Un grupo construyó helicópteros de papel con la misma hoja y el mismo clip, y solo cambió el largo de las aspas. Los soltó desde 2 m. Cada punto de la gráfica es el promedio de tres lanzamientos. ¿Cuál conclusión está respaldada por los datos?',
        fig: `<svg viewBox="0 0 360 172" xmlns="http://www.w3.org/2000/svg">
          <rect class="pp" x="2" y="2" width="356" height="168" rx="6"/>
          <line class="lf" x1="60" y1="97" x2="330" y2="97"/><line class="lf" x1="60" y1="59" x2="330" y2="59"/><line class="lf" x1="60" y1="21" x2="330" y2="21"/>
          <line class="ln" x1="60" y1="14" x2="60" y2="135"/><line class="ln" x1="60" y1="135" x2="336" y2="135"/>
          <text class="ts" x="52" y="138" text-anchor="end">0</text><text class="ts" x="52" y="100" text-anchor="end">1</text>
          <text class="ts" x="52" y="62" text-anchor="end">2</text><text class="ts" x="52" y="24" text-anchor="end">3</text>
          <line class="ln" x1="110" y1="135" x2="110" y2="140"/><line class="ln" x1="160" y1="135" x2="160" y2="140"/>
          <line class="ln" x1="210" y1="135" x2="210" y2="140"/><line class="ln" x1="260" y1="135" x2="260" y2="140"/><line class="ln" x1="310" y1="135" x2="310" y2="140"/>
          <text class="ts" x="60" y="150" text-anchor="middle">0</text><text class="ts" x="110" y="150" text-anchor="middle">2</text>
          <text class="ts" x="160" y="150" text-anchor="middle">4</text><text class="ts" x="210" y="150" text-anchor="middle">6</text>
          <text class="ts" x="260" y="150" text-anchor="middle">8</text><text class="ts" x="310" y="150" text-anchor="middle">10</text>
          <text class="tx" x="195" y="165" text-anchor="middle">Largo de las aspas (cm)</text>
          <text class="tx" x="18" y="76" text-anchor="middle" transform="rotate(-90 18 76)">Tiempo de caída (s)</text>
          <circle class="k o" cx="160" cy="89.4" r="4.5"/><circle class="k o" cx="210" cy="74.2" r="4.5"/>
          <circle class="k o" cx="260" cy="59" r="4.5"/><circle class="k o" cx="310" cy="43.8" r="4.5"/>
          <text class="ts" x="160" y="80" text-anchor="middle">1,2</text><text class="ts" x="210" y="65" text-anchor="middle">1,6</text>
          <text class="ts" x="260" y="50" text-anchor="middle">2,0</text><text class="ts" x="310" y="35" text-anchor="middle">2,4</text>
        </svg>`,
        o: [
          'Entre 4 cm y 10 cm, cuanto más largas son las aspas, más tarda el helicóptero en caer.',
          'Un helicóptero con aspas de 20 cm tardaría 4,4 segundos en caer.',
          'Los helicópteros de aspas largas caen más lento porque pesan menos.',
          'El largo de las aspas no influye; las diferencias son errores de medición.',
        ],
      },
    ],
    boleto: 'Sara mide la temperatura del patio al sol a las 12 m. y a la sombra a las 6 p. m. Concluye: «la sombra enfría 8 °C». ¿Qué no controló?',
  },
  docente: {
    proposito: 'Identificar qué se cambia, qué se mide y qué se deja igual en un experimento, y distinguir la conclusión que los datos permiten de la que no.',
    plataforma: [
      'Dos lecciones: «Preguntas, variables y control» (pregunta e hipótesis, las tres clases de variables, cambiar una sola cosa) y «Datos y conclusiones» (influye o no influye, proporcional o solo creciente, errores y límites).',
      'El estudiante ya clasificó variables y leyó tablas con otros montajes (germinación, péndulo). El rebote de una pelota y el helicóptero de papel son nuevos para él.',
      'La zona de examen de cada lección ya le mostró preguntas A–D con su explicación.',
    ],
    tablero: [
      'Aciertos del grupo en «Datos y conclusiones»: si están bajos, dale más tiempo al paso 3 y menos al diseño del paso 4.',
      'El error más repetido del mundo. Si es confundir la variable que se cambia con la que se mide, empieza la clase haciendo el paso 1 con todos.',
    ],
    clases: {
      base: 'Haz una demostración: suelta una pelota desde dos alturas frente al grupo y completen juntos el paso 1 en el tablero. Los grupos hacen los pasos 2 y 3 (solo a y d). El paso 4 se resuelve entre todos.',
      normal: 'Los grupos hacen los cuatro pasos. A los 15 minutos, dos grupos leen su diseño del paso 4 y el resto busca qué variable quedó sin controlar. Si hay pelotas y reglas, cada grupo hace su prueba con tres repeticiones.',
      reto: 'Salta el paso 1. Añade: «Predigan el rebote desde 70 cm y digan por qué esa predicción es más segura que la de 5 m». Los grupos hacen su prueba del paso 4 y presentan tabla, promedio y una conclusión con su límite.',
    },
    respuestas: {
      reto: 'Cambió tres cosas a la vez: la superficie, la pelota y la altura de caída. Si los rebotes son distintos, no se sabe cuál lo causó. Arreglo: la misma pelota, soltada desde la misma altura, sobre baldosa y sobre tapete.',
      actividad: [
        'Cambió la altura de caída (variable independiente) y midió la altura del rebote (dependiente). Iguales: la misma pelota, la misma baldosa, soltarla sin empujarla, el mismo metro y la misma forma de leer la altura en el video.',
        'Porque una sola medida puede salir un poco alta o baja (la mano, la lectura del video); con tres se ve cuánto varía y el promedio es más confiable. Promedio: (56 + 54 + 55) ÷ 3 = 165 ÷ 3 = 55 cm.',
        '(a) Sí: 22, 33, 44 y 55 cm, siempre sube. (b) Sí: 22 ÷ 40 = 33 ÷ 60 = 44 ÷ 80 = 55 ÷ 100 = 0,55. (c) No: 5 m está muy lejos de lo que se probó (40 a 100 cm); el patrón puede cambiar, y de hecho el aire frena más a la pelota. (d) No: nunca se probó el tapete; puede ser cierto, pero estos datos no lo muestran.',
        'Cambian solo la superficie (baldosa, cuaderno, saco doblado…). Miden la altura del rebote. Iguales: la pelota, la altura de caída, soltar sin impulso y la forma de medir. Mínimo tres repeticiones por superficie y promedio.',
      ],
      examen: [
        { r: 2, porque: 'La pregunta es por el color, así que el color debe ser lo único distinto. Con algodón frente a poliéster no se sabe si la diferencia de temperatura viene del color o de la tela.', trampas: 'A y D agregan otra variable sin controlar (tiempo, hora del día). B atrae porque repetir suena a buen método, pero repetir una prueba mal diseñada repite el mismo defecto.' },
        { r: 0, porque: 'Los cuatro puntos suben de forma constante (1,2; 1,6; 2,0; 2,4 s) y la conclusión se queda dentro del rango que se midió, de 4 a 10 cm.', trampas: 'B alarga la recta hasta 20 cm, que nadie probó. C da una causa que no se midió (además, más papel pesa más, no menos). D ignora que cada punto es un promedio y que la subida es regular, de 0,4 s por paso.' },
      ],
      boleto: 'La hora del día. A las 6 p. m. todo el patio está más fresco, con sombra o sin ella. Debe medir sol y sombra a la misma hora, con el mismo termómetro y a la misma altura del piso.',
    },
    errores: [
      ['Si confunden lo que se cambia con lo que se mide', 'pide que completen la frase «quiero saber si ____ cambia el ____»: el primer hueco es lo que cambias; el segundo, lo que mides.'],
      ['Si en la lista de «lo que dejo igual» escriben la variable que se mide', 'pregunta: «¿eso lo decides tú antes de soltar la pelota o lo descubres después?». Solo se controla lo que uno decide.'],
      ['Si aceptan una conclusión porque «suena lógica» (el tapete, los 5 m)', 'pide que señalen con el dedo la fila de la tabla que la respalda. Si no hay fila, es una hipótesis para otro experimento, no una conclusión.'],
    ],
    refuerzo: 'A quien falló el boleto, asígnale de nuevo «Preguntas, variables y control» y el reto de Fuerza del gimnasio. A quien terminó antes, el reto de Élite del mundo.',
  },
}];
