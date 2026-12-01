// Generado por tools/empaquetar.js: no editar a mano.
(function () {
;
//#archivo js/courses/trig.js
// Curso de Trigonometría — sigue la Parte IV «Trigonometría» (unidades 13–15) del Manual de
// Álgebra y Trigonometría (Instituto de Matemáticas, UdeA, 2024).

const PI = Math.PI;

const COURSE_TRIG = {
  id: 'trig', level: 'Fundamentos', name: 'Trigonometría', icon: 'θ', color: '#00c9ef',
  tagline: 'Ángulos, triángulos y ondas: medir lo que no se puede alcanzar con una regla.',
  units: [
    {
      world: 'ondas', title: 'Funciones trigonométricas, propiedades y gráficas',
      lessons: [
        {
          id: 'trig-41a', title: 'Grados y radianes',
          // Clase T1 (video/clase_trig_t1): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'Un ángulo en **posición estándar** empieza en el eje $x$ positivo. Girar en sentido antihorario es positivo.', { viz: { type: 'circle', from: 0, to: 135 } }),
            sc(5, 'Un **radián** es el ángulo cuyo arco mide lo mismo que el radio. Media vuelta son $\\pi$ radianes.', { title: '$180^\\circ = \\pi \\text{ rad}$', viz: { type: 'circle', from: 0, to: 180 } }),
            sc(5, 'Para convertir, multiplica por $\\tfrac{\\pi}{180}$ o por $\\tfrac{180}{\\pi}$.', { steps: ['$135^\\circ \\cdot \\dfrac{\\pi}{180} = \\dfrac{3\\pi}{4}$', '$\\dfrac{7\\pi}{6} \\cdot \\dfrac{180}{\\pi} = 210^\\circ$'] }),
            sc(5, 'Ángulos **coterminales** terminan en el mismo lado: difieren en vueltas completas.', { title: '$\\theta + 360^\\circ k$', steps: ['$400^\\circ - 360^\\circ = 40^\\circ$', '$40^\\circ - 360^\\circ = -320^\\circ$'] }),
          ] },
          ex: [
            play('rueda-angulo', 'Gira el lado terminal hasta cada ángulo en radianes', {
              snap: 15,
              rounds: [{ target: 150, label: '5π/6', tex: '\\tfrac{5\\pi}{6}' }, { target: -135, label: '−3π/4', tex: '-\\tfrac{3\\pi}{4}' }, { target: 300, label: '5π/3', tex: '\\tfrac{5\\pi}{3}' }],
            }, 'Cada $\\tfrac{\\pi}{6}$ son $30^\\circ$ y cada $\\tfrac{\\pi}{4}$ son $45^\\circ$: $\\tfrac{5\\pi}{6} = 5 \\cdot 30^\\circ = 150^\\circ$, $-\\tfrac{3\\pi}{4} = -135^\\circ$ (hacia el reloj) y $\\tfrac{5\\pi}{3} = 5 \\cdot 60^\\circ = 300^\\circ$.',
              { hint: 'Convierte primero la fracción de π: π son 180°, así que π/6 son 30°, π/4 son 45° y π/3 son 60°. Multiplica por el número de arriba. Si hay un menos, gira como las manecillas del reloj.' }),
            play('rueda-angulo', 'Gira con vueltas completas, hacia atrás o hasta el suplemento', {
              snap: 5,
              rounds: [{ target: 405, label: '405°', tex: '405^\\circ' }, { target: -210, label: '−210°', tex: '-210^\\circ' }, { target: 145, label: 'el suplemento de 35°', tex: '180^\\circ - 35^\\circ' }],
            }, '$405^\\circ$ es una vuelta completa y $45^\\circ$ más (coterminal con $45^\\circ$); $-210^\\circ$ gira hacia el reloj y queda donde $150^\\circ$; el suplemento de $35^\\circ$ completa media vuelta: $180^\\circ - 35^\\circ = 145^\\circ$.',
              { hint: 'Puedes dar más de una vuelta: la espiral cuenta las vueltas. Para un ángulo negativo, gira como las manecillas del reloj. Dos ángulos suplementarios suman 180°.' }),
            num('¿Cuántos grados mide, aproximadamente, un radián? (redondea a una décima)', 180 / PI, '$1 \\text{ rad} = \\tfrac{180^\\circ}{\\pi} \\approx 57.3^\\circ$: el ángulo cuyo arco mide lo mismo que el radio.',
              { tol: 0.06, suffix: '°', answerText: '$\\approx 57.3^\\circ$', hint: 'Media vuelta se puede medir de dos maneras: en grados y en radianes. Compara las dos medidas para saber a cuánto equivale uno solo.' }),
          ],
        },
        {
          id: 'trig-41b', title: 'Arco, sector y movimiento circular',
          // Clase T2 (video/clase_trig_t2): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'Con el ángulo en **radianes**, la longitud del arco es radio por ángulo.', { title: '$s = r\\theta$', viz: { type: 'sector', r: 12, anim: [30, 150], unit: 'cm' } }),
            sc(5, 'El área del sector es una fracción del círculo:', { title: '$A = \\tfrac12 r^2 \\theta$', viz: { type: 'sector', r: 12, ang: 150, unit: 'cm' } }),
            sc(6, 'En una rueda que gira, la **rapidez angular** $\\omega$ y la **lineal** $v$ se relacionan con el radio.', { steps: ['$\\omega = \\dfrac{\\theta}{t}$', '$v = \\dfrac{s}{t} = r\\,\\omega$', '300 rpm $= 300 \\cdot 2\\pi = 600\\pi$ rad/min'] }),
          ] },
          ex: [
            play('corta-pizza', 'Corta la porción con el arco o el área que se pide', {
              rounds: [
                { goal: 'arc', value: 4 * PI, r: 6, label: 'arco s = 4π ≈ 12.57 con r = 6' },
                { goal: 'area', value: 2 * PI, r: 4, label: 'área A = 2π ≈ 6.28 con r = 4' },
                { goal: 'arc', value: 2 * PI, deg: 60, rMin: 2, rMax: 10, label: 'arco 2π ≈ 6.28 con un ángulo de 60°' },
              ],
            }, 'Con $s = r\\theta$: $\\theta = \\tfrac{4\\pi}{6} = \\tfrac{2\\pi}{3} = 120^\\circ$. Con $A = \\tfrac12 r^2 \\theta$: $\\theta = \\tfrac{2 \\cdot 2\\pi}{16} = \\tfrac{\\pi}{4} = 45^\\circ$. Y con $60^\\circ = \\tfrac{\\pi}{3}$: $r = \\tfrac{2\\pi}{\\pi/3} = 6$.',
              { hint: 'Despeja antes de cortar: del arco, θ = s / r; del área, θ = 2A / r². El ángulo sale en radianes: pásalo a grados multiplicando por 180/π. En la última ronda el ángulo está fijo y lo que cambias es el radio.' }),
            play('ordena-terminos', 'Una rueda de bicicleta de 0.3 m de radio da 3 vueltas por segundo. Ordena los pasos para hallar su rapidez con $v = r\\omega$', { tex: 'v = r\\omega', chips: ['ω = 3 · 2π = 6π rad/s', 'v = 0.3 · 6π', 'v = 1.8π ≈ 5.65 m/s', 'ω = 3 rad/s', 'v = 0.3 · 3'], order: [0, 1, 2], sep: '→' },
              'Cada vuelta son $2\\pi$ radianes: $\\omega = 3 \\cdot 2\\pi = 6\\pi$ rad/s. Luego $v = r\\,\\omega = 0.3 \\cdot 6\\pi = 1.8\\pi \\approx 5.65$ m/s. «3 rad/s» olvida pasar las vueltas a radianes.',
              { hint: 'Primero pasa las vueltas por segundo a radianes por segundo: una vuelta son 2π radianes. Después multiplica por el radio.' }),
            num('Un punto del borde de una rueda de 50 cm de radio gira $120^\\circ$. ¿Cuántos centímetros recorre? (usa $\\pi \\approx 3.1416$)', 100 * PI / 3, '$120^\\circ = \\tfrac{2\\pi}{3}$ y $s = 50 \\cdot \\tfrac{2\\pi}{3} = \\tfrac{100\\pi}{3} \\approx 104.7$ cm.',
              { tol: 0.5, suffix: 'cm', answerText: '$\\tfrac{100\\pi}{3} \\approx 104.7$ cm', hint: 'Pasa el ángulo a radianes (120° es dos tercios de π) y usa s = r θ.' }),
          ],
        },
        {
          id: 'trig-1', title: 'SOH · CAH · TOA',
          // Clase T3 (video/clase_trig_t3): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(4, 'En un triángulo rectángulo nombramos los lados respecto al ángulo $\\theta$.', { viz: { type: 'triangle', from: 35 } }),
            sc(5, '**SOH**: seno = opuesto ÷ hipotenusa.', { title: '$\\sen\\theta = \\dfrac{\\text{op}}{\\text{hip}}$', viz: { type: 'triangle', from: 20, to: 60, show: 'sin' } }),
            sc(5, '**CAH**: coseno = adyacente ÷ hipotenusa.', { title: '$\\cos\\theta = \\dfrac{\\text{ady}}{\\text{hip}}$', viz: { type: 'triangle', from: 60, to: 20, show: 'cos' } }),
            sc(5, '**TOA**: tangente = opuesto ÷ adyacente.', { title: '$\\tan\\theta = \\dfrac{\\text{op}}{\\text{ady}}$', viz: { type: 'triangle', from: 20, to: 70, show: 'tan' } }),
          ] },
          ex: [
            play('arma-triangulo', 'Arma un triángulo rectángulo cuya razón valga lo pedido', {
              max: 12,
              rounds: [{ fn: 'sen', num: 4, den: 5 }, { fn: 'cos', num: 12, den: 13 }, { fn: 'tan', num: 5, den: 2 }],
            }, 'Con catetos $3$ (adyacente) y $4$ (opuesto) la hipotenusa es $5$: $\\operatorname{sen}\\theta = \\tfrac45$. Con $12$ y $5$ la hipotenusa es $13$: $\\cos\\theta = \\tfrac{12}{13}$. Y $\\tan\\theta = \\tfrac{\\text{op}}{\\text{ady}} = \\tfrac52$ con opuesto $5$ y adyacente $2$ (o $10$ y $4$).',
              { hint: 'SOH CAH TOA: el seno usa opuesto e hipotenusa, el coseno adyacente e hipotenusa, la tangente opuesto y adyacente. Mueve los catetos hasta que, con Pitágoras, la hipotenusa salga entera y la fracción coincida.' }),
            num('En un triángulo rectángulo, $\\operatorname{sen}\\theta = \\tfrac35$ y la hipotenusa mide 10. ¿Cuánto mide el lado opuesto a $\\theta$?', 6, 'El seno es opuesto entre hipotenusa: $\\text{op} = 10 \\cdot \\tfrac35 = 6$.',
              { hint: 'El seno compara dos lados: ¿cuáles? Si conoces esa fracción y uno de los dos lados, el otro sale multiplicando.' }),
          ],
        },
        {
          id: 'trig-2', title: 'Ángulos notables',
          // Clase T4 (video/clase_trig_t4): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'Hay ángulos que aparecen en todas partes: 30°, 45° y 60°. Salen del triángulo equilátero y del cuadrado.', { viz: { type: 'triangle', from: 30, to: 60 } }),
            sc(5, 'Truco: el seno sube como $\\sqrt{1}, \\sqrt{2}, \\sqrt{3}$ sobre 2.', { steps: ['$\\sen 30^\\circ = \\tfrac{1}{2}$', '$\\sen 45^\\circ = \\tfrac{\\sqrt{2}}{2}$', '$\\sen 60^\\circ = \\tfrac{\\sqrt{3}}{2}$'] }),
            sc(5, 'El coseno va al revés:', { steps: ['$\\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2}$', '$\\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2}$', '$\\cos 60^\\circ = \\tfrac{1}{2}$'] }),
            sc(4, 'Con esto calculas alturas y distancias sin calculadora.', { title: '$h = 10 \\tan 45^\\circ = 10$', viz: { type: 'triangle', from: 45, labels: { adj: '10 m', op: 'h' } } }),
          ] },
          ex: [
            play('atrapa-punto', 'Atrapa en la circunferencia unitaria el punto que cumple cada pista', {
              rounds: [
                { prompt: 'sen θ = cos θ, con θ agudo', angles: [45] },
                { prompt: 'cos θ = sen 30°, con θ agudo', angles: [60] },
                { prompt: 'tan θ · tan 60° = 1, con θ agudo', angles: [30] },
                { prompt: 'cos θ = 0 y sen θ = 1', angles: [90] },
              ],
            }, 'El seno y el coseno son iguales en $45^\\circ$: el medio cuadrado tiene los dos catetos iguales. $\\operatorname{sen} 30^\\circ = \\tfrac12 = \\cos 60^\\circ$: lo que es opuesto para un ángulo es adyacente para el otro. $\\tan 60^\\circ = \\sqrt3$ y su recíproco, $\\tfrac{\\sqrt3}{3}$, es $\\tan 30^\\circ$. En $90^\\circ$ el punto es $(0, 1)$.',
              { hint: 'Piensa en los dos triángulos notables. ¿En cuál los catetos son iguales? En el otro, lo que queda al frente de 30° queda pegado a 60°: por eso sus razones se intercambian.' }),
            num('Una escalera de 10 m se apoya en una pared formando $60^\\circ$ con el suelo. ¿A qué altura toca la pared? (en metros, con dos decimales)', 5 * Math.sqrt(3), '$h = 10 \\operatorname{sen} 60^\\circ = 10 \\cdot \\tfrac{\\sqrt3}{2} = 5\\sqrt3 \\approx 8.66$ m.',
              { tol: 0.02, suffix: 'm', answerText: '$5\\sqrt3 \\approx 8.66$ m', hint: 'La escalera es la hipotenusa y la altura es el lado opuesto al ángulo de 60°. ¿Qué razón une opuesto e hipotenusa?' }),
          ],
        },
        {
          id: 'trig-42c', title: 'Las seis razones y la medición indirecta',
          // Clase T5 (video/clase_trig_t5): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'Además de seno, coseno y tangente, están sus **recíprocas**:', { steps: ['$\\csc\\theta = \\dfrac{1}{\\sen\\theta}$', '$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$', '$\\cot\\theta = \\dfrac{1}{\\tan\\theta}$'] }),
            sc(5, 'Ángulo de **elevación**: se mide hacia arriba desde la horizontal. Con él calculas alturas sin subirte al edificio.', { title: '$h = d \\tan\\theta$', viz: { type: 'triangle', from: 25, to: 52, labels: { adj: '40 m', op: 'h' }, show: 'tan' } }),
            sc(5, 'Ejemplo: a 40 m del edificio, el ángulo de elevación es $52^\\circ$.', { steps: ['$h = 40 \\tan 52^\\circ$', '$h \\approx 40 \\cdot 1.28 \\approx 51.2$ m'] }),
          ] },
          ex: [
            play('arma-triangulo', 'Arma triángulos con las razones recíprocas', {
              max: 12,
              rounds: [{ fn: 'csc', num: 5, den: 3 }, { fn: 'sec', num: 13, den: 12 }, { fn: 'cot', num: 3, den: 4 }],
            }, 'La cosecante es hipotenusa sobre opuesto: con catetos $4$ y $3$ (opuesto), $\\csc\\theta = \\tfrac53$. La secante es hipotenusa sobre adyacente: con adyacente $12$ y opuesto $5$, $\\sec\\theta = \\tfrac{13}{12}$. La cotangente es adyacente sobre opuesto: $\\cot\\theta = \\tfrac34$.',
              { hint: 'Da vuelta la fracción: csc es el seno al revés (hip/op), sec es el coseno al revés (hip/ady) y cot es la tangente al revés (ady/op).' }),
            play('mide-altura', 'Muévete hasta ver cada cima con el ángulo pedido', {
              rounds: [
                { kind: 'edificio', h: 30, angle: 45, maxD: 60 },
                { kind: 'arbol', h: 12, angle: 60, maxD: 30 },
                { kind: 'faro', h: 40, angle: 25, mode: 'dep', maxD: 120 },
              ],
            }, 'La tangente une la altura (opuesto) con la distancia (adyacente): $d = \\tfrac{h}{\\tan\\theta}$. Edificio: $\\tfrac{30}{\\tan 45^\\circ} = 30$ m; árbol: $\\tfrac{12}{\\tan 60^\\circ} \\approx 6.93$ m; barco: $\\tfrac{40}{\\tan 25^\\circ} \\approx 85.8$ m. El ángulo de depresión desde arriba es igual al de elevación desde abajo.',
              { hint: 'Si te alejas, el ángulo se hace más pequeño; si te acercas, más grande. Puedes calcularlo antes: distancia = altura / tan(ángulo).' }),
            num('Un avión vuela a 2000 m de altura y ve una luz del aeropuerto con un ángulo de depresión de $30^\\circ$. ¿Qué distancia hay en línea recta del avión a la luz? (en metros)', 4000, 'La altura es el opuesto y la distancia buscada la hipotenusa: $d = \\tfrac{2000}{\\operatorname{sen} 30^\\circ} = \\tfrac{2000}{1/2} = 4000$ m.',
              { suffix: 'm', hint: 'Dibuja el triángulo: la altura del avión es el cateto opuesto al ángulo y la línea recta a la luz es la hipotenusa. ¿Qué razón une el opuesto con la hipotenusa?' }),
          ],
        },
        {
          id: 'trig-3', title: 'La circunferencia unitaria',
          // Clase T6 (video/clase_trig_t6): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(4, 'Una circunferencia de radio 1 centrada en el origen.', { viz: { type: 'circle', from: 0, to: 30 } }),
            sc(6, 'Gira un ángulo $t$: el punto terminal tiene coordenadas $(\\cos t, \\sen t)$.', { title: '$P(t) = (\\cos t, \\sen t)$', viz: { type: 'circle', from: 30, to: 360 } }),
            sc(5, 'Así el seno y el coseno funcionan para **cualquier** número real, no solo ángulos agudos.', { viz: { type: 'circle', from: 90, to: 270 } }),
            sc(4, 'Después de una vuelta completa, todo se repite: son funciones **periódicas**.', { steps: ['$\\sen(t + 2\\pi) = \\sen t$', '$\\cos(t + 2\\pi) = \\cos t$'] }),
          ] },
          ex: [
            play('atrapa-punto', 'Atrapa el punto de la circunferencia unitaria', {
              rounds: [
                { prompt: '(−1/2, √3/2)', angles: [120] },
                { prompt: '(0, −1)', angles: [270] },
                { prompt: 't = 7π/6', angles: [210] },
                { prompt: '(√2/2, −√2/2)', angles: [315] },
              ],
            }, 'El punto es $(\\cos t, \\operatorname{sen} t)$: $\\left(-\\tfrac12, \\tfrac{\\sqrt3}{2}\\right)$ está en $120^\\circ$ (referencia $60^\\circ$, cuadrante II), $(0, -1)$ abajo en $270^\\circ$, $\\tfrac{7\\pi}{6} = 210^\\circ$ y $\\left(\\tfrac{\\sqrt2}{2}, -\\tfrac{\\sqrt2}{2}\\right)$ en $315^\\circ$.',
              { hint: 'La primera coordenada es el coseno (izquierda o derecha) y la segunda el seno (arriba o abajo). Los signos te dicen el cuadrante; el valor, el ángulo de referencia.' }),
            num('El lado terminal de un ángulo $t$ pasa por el punto $(5, -12)$. ¿Cuánto vale $\\operatorname{sen} t$? (en decimal)', -12 / 13, '$r = \\sqrt{25 + 144} = 13$ y $\\operatorname{sen} t = \\tfrac{y}{r} = -\\tfrac{12}{13} \\approx -0.923$.',
              { tol: 0.005, answerText: '$-\\tfrac{12}{13} \\approx -0.923$', hint: 'Primero halla r, la distancia del punto al origen, con Pitágoras. El seno es y sobre r, con el signo de y.' }),
          ],
        },
        {
          id: 'trig-43b', title: 'Signos y ángulo de referencia',
          // Clase T7 (video/clase_trig_t7): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'El signo depende del cuadrante. Regla: **I** todas, **II** seno, **III** tangente, **IV** coseno.', { viz: { type: 'circle', from: 45, to: 315 } }),
            sc(5, 'El **ángulo de referencia** es el ángulo agudo con el eje $x$. Da el valor; el cuadrante da el signo.', { steps: ['$225^\\circ$: referencia $45^\\circ$, cuadrante III', '$\\sen 225^\\circ = -\\tfrac{\\sqrt2}{2}$'] }),
            sc(5, '**Paridad**: el coseno es par y el seno es impar.', { steps: ['$\\cos(-t) = \\cos t$', '$\\sen(-t) = -\\sen t$', '$\\tan(-t) = -\\tan t$'] }),
          ] },
          ex: [
            play('noria', 'Gira la noria hasta un ángulo que cumpla cada condición', {
              rounds: [
                { prompt: 'sen θ < 0 y tan θ > 0', sen: '-', tan: '+' },
                { prompt: 'Referencia 75°, en el cuadrante II', ref: 75, sen: '+', cos: '-' },
                { prompt: 'El mismo coseno que 60°, pero con seno negativo', ref: 60, cos: '+', sen: '-' },
                { prompt: 'cos θ < 0 y tan θ < 0', cos: '-', tan: '-' },
              ],
            }, 'Seno negativo y tangente positiva: cuadrante III (por ejemplo $210^\\circ$). Referencia $75^\\circ$ en el II: $180^\\circ - 75^\\circ = 105^\\circ$. Mismo coseno que $60^\\circ$ con seno negativo: $360^\\circ - 60^\\circ = 300^\\circ$. Coseno y tangente negativos: cuadrante II.',
              { hint: 'Recuerda: I todas positivas, II solo el seno, III solo la tangente, IV solo el coseno. El ángulo de referencia es la distancia al eje x más cercano.' }),
            play('atrapa-punto', 'Atrapa el punto que cumple el valor y el signo', {
              rounds: [
                { prompt: 'cos θ = −√3/2 y sen θ < 0', angles: [210] },
                { prompt: 'cos θ = √3/2 y sen θ < 0', angles: [330] },
                { prompt: 'tan θ = −1 en el cuadrante II', angles: [135] },
              ],
            }, 'El valor da el ángulo de referencia y el signo, el cuadrante: $210^\\circ$ (referencia $30^\\circ$, III), $330^\\circ$ (referencia $30^\\circ$, IV) y $135^\\circ$ (referencia $45^\\circ$, II).',
              { hint: 'Primero busca el ángulo agudo que da ese valor (sin el signo). Luego decide el cuadrante con los signos y refleja el ángulo allí.' }),
            num('Ángulo de referencia de $\\tfrac{7\\pi}{4}$, en grados', 45, '$\\tfrac{7\\pi}{4} = 315^\\circ$, en el cuadrante IV: $360^\\circ - 315^\\circ = 45^\\circ$.',
              { suffix: '°', hint: 'Pasa a grados (π son 180°), mira en qué cuadrante queda y mide la distancia al eje x más cercano.' }),
          ],
        },
        {
          id: 'trig-44a', title: 'Seno y coseno: amplitud',
          // Clase T8 (video/clase_trig_t8): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'Al "desenrollar" la circunferencia, la altura del punto dibuja la onda **seno**.', { title: '$y = \\sen x$', viz: { type: 'graph', xr: [0, 7], yr: [-3.5, 3.5], f: Math.sin, draw: true, ax: ['x', 'y'] } }),
            sc(5, 'La **amplitud** $|a|$ estira la onda verticalmente.', { title: '$y = a \\sen x$', viz: { type: 'graph', xr: [0, 7], yr: [-3.5, 3.5], f: (x, a) => a * Math.sin(x), anim: [1, 3], label: a => `a = ${fmt(a, 1)}` } }),
            sc(5, '$d$ desplaza la onda hacia arriba o abajo. El rango es $[d - |a|,\\, d + |a|]$.', { title: '$y = a \\sen x + d$', viz: { type: 'graph', xr: [0, 7], yr: [-3.5, 4.5], f: (x, d) => Math.sin(x) + d, anim: [0, 2], label: d => `d = ${fmt(d, 1)}` } }),
          ] },
          ex: [
            play('sintoniza-onda', 'Sintoniza tu onda con la onda fantasma', {
              rounds: [
                { fn: 'sen', target: { a: 2, b: 1, cq: 0, d: 0 }, knobs: ['a'] },
                { fn: 'cos', target: { a: -1.5, b: 1, cq: 0, d: 0 }, knobs: ['a'] },
                { fn: 'sen', target: { a: 1.5, b: 1, cq: 0, d: -1 }, knobs: ['a', 'd'] },
                { fn: 'cos', target: { a: 2, b: 1, cq: 0, d: 1 }, knobs: ['a', 'd'] },
              ],
            }, 'La amplitud $|a|$ es la distancia de la línea media a la cresta; si la onda empieza al revés, $a$ es negativo. $d$ es la altura de la línea media: $y = 2\\operatorname{sen} x$, $y = -1.5\\cos x$, $y = 1.5\\operatorname{sen} x - 1$ y $y = 2\\cos x + 1$.',
              { hint: 'Mira primero la línea media de la onda fantasma: esa altura es d. Luego mide desde ahí hasta la cresta: es la amplitud. Si la onda fantasma va al revés que la tuya, cambia el signo de a.' }),
            num('Amplitud de $y = -4\\cos x$', 4, 'La amplitud es $|a| = |-4| = 4$: el signo solo voltea la onda.',
              { hint: 'La amplitud es el número que multiplica al coseno, pero siempre positivo: el signo menos solo voltea la onda.' }),
          ],
        },
        {
          id: 'trig-44b', title: 'Periodo, desfase y tangente',
          // Clase T9 (video/clase_trig_t9): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, '$b$ comprime la onda: el **periodo** pasa a ser $\\tfrac{2\\pi}{b}$.', { title: '$y = \\sen(bx)$', viz: { type: 'graph', xr: [0, 7], yr: [-2, 2], f: (x, b) => Math.sin(b * x), anim: [1, 3], label: b => `b = ${fmt(b, 1)}  ·  periodo = ${fmt(2 * PI / b, 2)}` } }),
            sc(5, 'El **desfase** $\\tfrac{c}{b}$ corre la onda a la derecha.', { title: '$y = a \\sen(bx - c) + d$', viz: { type: 'graph', xr: [0, 7], yr: [-2, 2], f: (x, c) => Math.sin(x - c), anim: [0, 1.5], label: c => `desfase = ${fmt(c, 2)}` } }),
            sc(5, 'La tangente tiene periodo $\\pi$ y **asíntotas verticales** donde el coseno vale cero.', { title: '$x = \\tfrac{\\pi}{2} + k\\pi$', viz: { type: 'graph', xr: [-0.5, 7], yr: [-4, 4], f: Math.tan, draw: true } }),
          ] },
          ex: [
            play('sintoniza-onda', 'Sintoniza la frecuencia y el desfase de tu onda', {
              rounds: [
                { fn: 'sen', target: { a: 1, b: 3, cq: 0, d: 0 }, knobs: ['b'] },
                { fn: 'sen', target: { a: 1, b: 1, cq: 1, d: 0 }, knobs: ['c'] },
                { fn: 'cos', target: { a: 1, b: 2, cq: 2, d: 0 }, knobs: ['b', 'c'] },
                { fn: 'sen', target: { a: 2, b: 0.5, cq: 0, d: 1 }, knobs: ['a', 'b', 'd'] },
              ],
            }, 'Cuenta ondas completas en $[0, 2\\pi]$: $b$ ondas. El desfase es $\\tfrac{c}{b}$: $\\operatorname{sen}\\left(x - \\tfrac{\\pi}{4}\\right)$ se corre $\\tfrac{\\pi}{4}$; $\\cos\\left(2x - \\tfrac{\\pi}{2}\\right)$ se corre $\\tfrac{\\pi}{4}$ con periodo $\\pi$; y $y = 2\\operatorname{sen}\\tfrac{x}{2} + 1$ tiene periodo $4\\pi$.',
              { hint: 'b es cuántas ondas completas caben entre 0 y 2π (el periodo es 2π/b). Para el desfase, mira cuánto se corrió la onda fantasma a la derecha y multiplícalo por b para obtener c.' }),
            num('La tangente se repite cada $\\pi$. ¿Cada cuánto se repite $y = \\tan 4x$? (en decimal, con $\\pi \\approx 3.1416$)', Math.PI / 4, 'El periodo de $\\tan bx$ es $\\tfrac{\\pi}{b}$: $\\tfrac{\\pi}{4} \\approx 0.785$. Sus asíntotas también quedan separadas $\\tfrac{\\pi}{4}$.',
              { tol: 0.005, answerText: '$\\tfrac{\\pi}{4} \\approx 0.785$', hint: 'El 4 comprime la gráfica: ahora cabe cuatro veces donde antes cabía una. Ojo: el periodo de la tangente no es el mismo del seno.' }),
          ],
        },
      ],
    },
    {
      world: 'inversas', title: 'Funciones trigonométricas inversas y aplicaciones',
      lessons: [
        {
          id: 'trig-45', title: 'Seno, coseno y tangente inversos',
          // Clase T10 (video/clase_trig_t10): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(5, 'El seno no es inyectivo: muchos ángulos dan el mismo valor. Para invertirlo, **restringimos** el dominio a $\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$.', { viz: { type: 'graph', xr: [-4, 4], yr: [-2, 2], fs: [{ f: Math.sin, color: 'rgba(255,255,255,.3)' }, { f: x => (Math.abs(x) <= PI / 2 ? Math.sin(x) : NaN) }] } }),
            sc(5, '$\\sen^{-1} x$ responde: ¿qué ángulo de ese intervalo tiene seno $x$?', { title: '$y = \\sen^{-1}x \\iff \\sen y = x$', viz: { type: 'graph', xr: [-1.5, 1.5], yr: [-2, 2], f: Math.asin, draw: true } }),
            sc(5, 'Cada inversa tiene su rango:', { steps: ['$\\sen^{-1}: \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$', '$\\cos^{-1}: [0, \\pi]$', '$\\tan^{-1}: \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$'] }),
          ] },
          ex: [
            play('canon-inverso', 'Dos globos tienen el mismo valor, pero solo uno está en el rango de la inversa. Apunta el cañón al del valor principal', {
              rounds: [
                { fn: 'asin', x: -Math.SQRT1_2, label: '−√2/2' },
                { fn: 'acos', x: -Math.sqrt(3) / 2, label: '−√3/2' },
                { fn: 'atan', x: -Math.sqrt(3), label: '−√3' },
                { fn: 'atan', x: 1, label: '1', guide: false },
              ],
            }, '$\\sen^{-1}\\left(-\\tfrac{\\sqrt2}{2}\\right) = -45^\\circ$ (no $225^\\circ$: el rango del seno inverso es $[-90^\\circ, 90^\\circ]$); $\\cos^{-1}\\left(-\\tfrac{\\sqrt3}{2}\\right) = 150^\\circ$, en $[0^\\circ, 180^\\circ]$; $\\tan^{-1}(-\\sqrt3) = -60^\\circ$ y $\\tan^{-1} 1 = 45^\\circ$.',
              { hint: 'Primero busca el ángulo agudo que da ese valor sin signo. Luego ubícalo dentro del rango: para seno y tangente inversos, negativo significa por debajo del eje x; para coseno inverso, negativo significa pasar al lado izquierdo.' }),
            play('canon-inverso', 'Ahora sin ángulos notables: apunta con precisión de 1°', {
              rounds: [
                { fn: 'atan', x: 5 / 12, label: '5/12', snap: 1 },
                { fn: 'acos', x: 0.8, label: '0.8', snap: 1 },
                { fn: 'asin', x: -0.6, label: '−0.6', snap: 1 },
              ],
            }, '$\\tan^{-1}\\tfrac{5}{12} \\approx 22.6^\\circ$, $\\cos^{-1} 0.8 \\approx 36.9^\\circ$ y $\\sen^{-1}(-0.6) \\approx -36.9^\\circ$: el seno negativo apunta hacia abajo, dentro de $[-90^\\circ, 90^\\circ]$.',
              { hint: 'Antes de girar, dibuja el triángulo con esos dos lados (por ejemplo, opuesto 5 y adyacente 12) y estima: ¿el ángulo es mayor o menor que 30°?, ¿que 45°? El signo decide si el cañón apunta arriba o abajo. Al final afina con − y +.' }),
            num('Calcula $\\cos^{-1}\\left(\\cos \\tfrac{7\\pi}{6}\\right)$, en grados', 150, '$\\cos\\tfrac{7\\pi}{6} = \\cos 210^\\circ = -\\tfrac{\\sqrt3}{2}$, y el ángulo de $[0^\\circ, 180^\\circ]$ con ese coseno es $150^\\circ$. No se cancela porque $210^\\circ$ está fuera del rango.',
              { suffix: '°', hint: 'Calcula primero el coseno de adentro. Después busca el ángulo entre 0° y 180° que tenga ese mismo coseno: no siempre es el ángulo con el que empezaste.' }),
            num('Una escalera de 6 m alcanza 5 m de altura en un muro. Ángulo con el piso, en grados', Math.asin(5 / 6) * 180 / PI, '$\\operatorname{sen}\\theta = \\tfrac56$, así que $\\theta = \\operatorname{sen}^{-1}\\tfrac56 \\approx 56.4^\\circ$.',
              { tol: 0.3, suffix: '°', answerText: '$\\approx 56.4^\\circ$', hint: 'Dibuja el triángulo: la escalera es la hipotenusa y la altura es el lado opuesto al ángulo con el piso. ¿Qué razón usa esos dos lados? Despeja el ángulo con su inversa.' }),
          ],
        },
        {
          id: 'trig-4', title: 'Identidades fundamentales',
          // Clase T11 (video/clase_trig_t11).
          clip: { scenes: [
            sc(5, 'En la circunferencia unitaria, coseno y seno forman un triángulo con hipotenusa 1.', { viz: { type: 'circle', from: 20, to: 70 } }),
            sc(5, 'Por Pitágoras, siempre se cumple:', { title: '$\\sen^2\\theta + \\cos^2\\theta = 1$', viz: { type: 'circle', from: 70, to: 160 } }),
            sc(6, 'Dividiendo entre $\\cos^2\\theta$ o entre $\\sen^2\\theta$ salen las otras dos:', { steps: ['$1 + \\tan^2\\theta = \\sec^2\\theta$', '$1 + \\cot^2\\theta = \\csc^2\\theta$'] }),
            sc(5, '**Cofunciones**: el seno de un ángulo es el coseno de su complemento.', { steps: ['$\\sen\\left(\\tfrac{\\pi}{2} - x\\right) = \\cos x$', '$\\tan\\left(\\tfrac{\\pi}{2} - x\\right) = \\cot x$'] }),
          ] },
          ex: [
            play('tanque-pitagorico', 'Llena el tanque justo hasta la marca y elige el signo según el cuadrante', {
              rounds: [
                { id: 'sc', given: 'sen', value: 0.6, ask: 'cos', q: 2 },
                { id: 'sc', given: 'cos', value: 0.28, ask: 'sen', q: 4 },
                { id: 'ts', given: 'tan', value: 0.75, ask: 'sec', q: 3 },
                { id: 'ts', given: 'sec', value: -1.25, ask: 'tan', q: 2 },
              ],
            }, '$\\cos\\theta = -\\sqrt{1 - 0.36} = -0.8$ (II); $\\operatorname{sen}\\theta = -\\sqrt{1 - 0.0784} = -0.96$ (IV); $\\sec\\theta = -\\sqrt{1 + 0.5625} = -1.25$ (III, como el coseno); $\\tan\\theta = -\\sqrt{1.5625 - 1} = -0.75$ (II).',
              { hint: 'El tanque llena cuando los cuadrados suman lo que pide la identidad: resta para hallar el cuadrado que falta y saca raíz. El signo lo decide el cuadrante: I todas positivas, II solo el seno, III solo la tangente, IV solo el coseno (la secante lleva el signo del coseno).' }),
            num('Si $\\tan\\theta = 2$ y $\\theta$ está en el cuadrante III, ¿cuánto vale $\\sec\\theta$?', -Math.sqrt(5), '$\\sec^2\\theta = 1 + \\tan^2\\theta = 5$, y en el III el coseno (y la secante) es negativo: $\\sec\\theta = -\\sqrt5 \\approx -2.24$.',
              { tol: 0.01, answerText: '$-\\sqrt5 \\approx -2.24$', hint: 'Usa la identidad que une la tangente con la secante y despeja el cuadrado. Para el signo, piensa en el signo del coseno en ese cuadrante.' }),
          ],
        },
        {
          id: 'trig-47b', title: 'Simplificar y demostrar',
          // Clase T12 (video/clase_trig_t12).
          clip: { scenes: [
            sc(5, 'Una **identidad** es cierta para todo $x$ del dominio; una **ecuación** solo para algunos valores.', { steps: ['$\\sen^2x + \\cos^2x = 1$: identidad', '$\\sen x = \\tfrac12$: ecuación'] }),
            sc(6, 'Estrategia: trabaja con el lado más complejo y escribe todo en senos y cosenos.', { steps: ['$\\tan x + \\cot x = \\dfrac{\\sen x}{\\cos x} + \\dfrac{\\cos x}{\\sen x}$', '$= \\dfrac{\\sen^2 x + \\cos^2 x}{\\sen x \\cos x}$', '$= \\dfrac{1}{\\sen x \\cos x} = \\sec x \\csc x$'] }),
            sc(5, 'Para refutar una falsa identidad basta **un contraejemplo**.', { steps: ['¿$\\sen(x + y) = \\sen x + \\sen y$?', '$x = y = \\tfrac{\\pi}{2}$: $\\sen \\pi = 0 \\neq 2$'] }),
          ] },
          ex: [
            play('detector-identidades', 'Detective de identidades: si las gráficas se separan, marca un contraejemplo; si no, sella «Es identidad»', {
              rounds: [
                { lhs: 'sen 2x', rhs: '2 sen x', f: x => Math.sin(2 * x), g: x => 2 * Math.sin(x), identity: false },
                { lhs: 'tan x · cos x', rhs: 'sen x', f: x => Math.tan(x) * Math.cos(x), g: x => Math.sin(x), identity: true },
                { lhs: '(sen x + cos x)²', rhs: '1', f: x => (Math.sin(x) + Math.cos(x)) ** 2, g: () => 1, identity: false },
                { lhs: 'sec²x − tan²x', rhs: '1', f: x => 1 / Math.cos(x) ** 2 - Math.tan(x) ** 2, g: () => 1, identity: true },
              ],
            }, '$\\operatorname{sen} 2x \\ne 2\\operatorname{sen} x$ (en $x = \\tfrac{\\pi}{2}$: $0 \\ne 2$). $\\tan x \\cos x = \\tfrac{\\operatorname{sen} x}{\\cos x}\\cos x = \\operatorname{sen} x$: identidad. $(\\operatorname{sen} x + \\cos x)^2 = 1 + 2\\operatorname{sen} x\\cos x$, que no es 1 en $x = \\tfrac{\\pi}{4}$. $\\sec^2 x - \\tan^2 x = 1$ sale de $1 + \\tan^2 x = \\sec^2 x$.',
              { hint: 'Mueve la lupa y mira los dos valores de abajo. Si en algún x son distintos, ese x ya es un contraejemplo. Si coinciden en todas partes (salvo donde no existen), escribe ambos lados en senos y cosenos para confirmarlo.' }),
            play('ordena-terminos', 'Ordena la demostración de $\\operatorname{sen} x\\,(\\csc x - \\operatorname{sen} x) = \\cos^2 x$', {
              tex: '\\operatorname{sen} x\\,(\\csc x - \\operatorname{sen} x)',
              chips: ['sen x · csc x − sen²x', '1 − sen²x', 'cos²x', '1 + sen²x', 'sen²x − 1'],
              order: [0, 1, 2], sep: '=',
            }, 'Se reparte: $\\operatorname{sen} x\\csc x - \\operatorname{sen}^2 x$. Como $\\operatorname{sen} x \\csc x = 1$, queda $1 - \\operatorname{sen}^2 x$, que por la identidad pitagórica es $\\cos^2 x$.',
              { hint: 'Primero reparte el sen x del paréntesis. Luego recuerda que la cosecante es el recíproco del seno, así que su producto vale 1. Al final usa sen² + cos² = 1.' }),
            num('Simplifica $(1 - \\cos^2 x)(1 + \\cot^2 x)$', 1, '$1 - \\cos^2 x = \\operatorname{sen}^2 x$ y $1 + \\cot^2 x = \\csc^2 x$: su producto es $\\operatorname{sen}^2 x \\cdot \\tfrac{1}{\\operatorname{sen}^2 x} = 1$.',
              { hint: 'Cada paréntesis es una identidad pitagórica disfrazada. Cámbialos por su forma corta y mira qué pasa al multiplicar.' }),
          ],
        },
        {
          id: 'trig-48a', title: 'Suma y resta de ángulos',
          // Clase T13 (video/clase_trig_t13).
          clip: { scenes: [
            sc(6, 'El seno y el coseno de una suma **no** se reparten: tienen su propia fórmula.', { steps: ['$\\sen(x \\pm y) = \\sen x \\cos y \\pm \\cos x \\sen y$', '$\\cos(x \\pm y) = \\cos x \\cos y \\mp \\sen x \\sen y$'] }),
            sc(6, 'Así obtienes valores exactos de ángulos "raros":', { steps: ['$\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ)$', '$= \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} - \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12$', '$= \\dfrac{\\sqrt6 - \\sqrt2}{4}$'] }),
            sc(5, 'Y para la tangente:', { title: '$\\tan(x \\pm y) = \\dfrac{\\tan x \\pm \\tan y}{1 \\mp \\tan x \\tan y}$' }),
          ] },
          ex: [
            play('encadena-angulos', 'Encadena dos ángulos notables para llegar al ángulo «raro»', {
              rounds: [{ target: 165 }, { target: 195 }, { target: 285 }],
            }, 'Por ejemplo $165^\\circ = 120^\\circ + 45^\\circ$, $195^\\circ = 150^\\circ + 45^\\circ$ y $285^\\circ = 240^\\circ + 45^\\circ$ (también valen restas como $165^\\circ = 210^\\circ - 45^\\circ$).',
              { hint: 'Los notables son los múltiplos de 30° y de 45°. Busca uno cerca del ángulo pedido y mira cuánto falta o sobra: si esa diferencia también es notable, ya lo tienes.' }),
            num('Si $\\operatorname{sen}\\alpha = \\tfrac35$ ($\\alpha$ en I) y $\\cos\\beta = -\\tfrac{5}{13}$ ($\\beta$ en II), calcula $\\operatorname{sen}(\\alpha + \\beta)$', 33 / 65, '$\\cos\\alpha = \\tfrac45$, $\\operatorname{sen}\\beta = \\tfrac{12}{13}$: $\\tfrac35\\left(-\\tfrac{5}{13}\\right) + \\tfrac45 \\cdot \\tfrac{12}{13} = \\tfrac{33}{65}$.',
              { tol: 0.005, answerText: '$\\tfrac{33}{65} \\approx 0.508$', hint: 'Te faltan cos α y sen β: sácalos con sen² + cos² = 1 y el signo de cada cuadrante. Luego usa sen(α + β) = sen α cos β + cos α sen β.' }),
          ],
        },
        {
          id: 'trig-48b', title: 'Ángulo doble y ángulo medio',
          // Clase T14 (video/clase_trig_t14).
          clip: { scenes: [
            sc(5, 'Si en la fórmula de suma haces $y = x$, obtienes el **ángulo doble**:', { steps: ['$\\sen 2x = 2 \\sen x \\cos x$', '$\\cos 2x = \\cos^2 x - \\sen^2 x$', '$= 1 - 2\\sen^2 x = 2\\cos^2 x - 1$'] }),
            sc(5, 'Despejando, reduces potencias (muy útil en cálculo):', { steps: ['$\\sen^2 x = \\dfrac{1 - \\cos 2x}{2}$', '$\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}$'] }),
            sc(5, '**Ángulo medio**: el signo depende del cuadrante de $\\tfrac{u}{2}$.', { title: '$\\sen\\dfrac{u}{2} = \\pm\\sqrt{\\dfrac{1 - \\cos u}{2}}$' }),
          ] },
          ex: [
            play('corredores-dobles', 'El corredor rosa va siempre al doble. Mantén «Correr», suelta cerca y ajusta con − y + hasta que se cumpla cada condición', {
              rounds: [
                { prompt: 'El rápido llega a (0, −1) y el lento está en el cuadrante II', fast: 270, q: 2 },
                { prompt: 'cos 2θ = −1/2 con el lento en el cuadrante III', cos2: -0.5, q: 3 },
                { prompt: 'El rápido está en 60° y el lento tiene sen θ < 0', fast: 60, slowSen: '-' },
                { prompt: 'sen 2θ = 1 con cos θ < 0', sen2: 1, slowCos: '-' },
              ],
            }, '$2\\theta = 270^\\circ$ da $\\theta = 135^\\circ$ o $315^\\circ$: en el II, $135^\\circ$. $\\cos 2\\theta = -\\tfrac12$ con $\\theta$ en III: $\\theta = 240^\\circ$ ($2\\theta = 480^\\circ$, coterminal con $120^\\circ$). Ángulo medio de $60^\\circ$: $30^\\circ$ o $210^\\circ$; con seno negativo, $210^\\circ$. $\\operatorname{sen} 2\\theta = 1$: $2\\theta = 90^\\circ$ o $450^\\circ$, y con coseno negativo $\\theta = 225^\\circ$.',
              { hint: 'Piensa al revés: primero dónde debe estar el rápido (2θ), luego divide entre 2. Ojo, como el rápido da dos vueltas, hay dos lentos posibles separados por 180°: la condición sobre θ decide cuál.' }),
            play('detector-identidades', '¿Cuáles fórmulas de ángulo doble son de verdad?', {
              rounds: [
                { lhs: 'cos 2x', rhs: '1 − 2 sen²x', f: x => Math.cos(2 * x), g: x => 1 - 2 * Math.sin(x) ** 2, identity: true },
                { lhs: 'cos²x', rhs: '(1 − cos 2x) / 2', f: x => Math.cos(x) ** 2, g: x => (1 - Math.cos(2 * x)) / 2, identity: false },
                { lhs: 'sen 2x', rhs: '2 sen x cos x', f: x => Math.sin(2 * x), g: x => 2 * Math.sin(x) * Math.cos(x), identity: true },
                { lhs: 'cos 2x', rhs: '2 cos²x + 1', f: x => Math.cos(2 * x), g: x => 2 * Math.cos(x) ** 2 + 1, identity: false },
              ],
            }, '$\\cos 2x = 1 - 2\\operatorname{sen}^2 x$ y $\\operatorname{sen} 2x = 2\\operatorname{sen} x\\cos x$ son identidades. $\\cos^2 x = \\tfrac{1 + \\cos 2x}{2}$ (con más, no con menos) y $\\cos 2x = 2\\cos^2 x - 1$ (con menos).',
              { hint: 'Prueba con x = 0, donde cos x = 1 y sen x = 0: si los dos lados ya no coinciden ahí, tienes el contraejemplo. Si coinciden, mueve la lupa a otros valores antes de sellar.' }),
            num('Si $\\operatorname{sen} x = \\tfrac{5}{13}$ y $x$ está en el cuadrante II, calcula $\\operatorname{sen} 2x$', -120 / 169, '$\\cos x = -\\tfrac{12}{13}$ (II), así que $\\operatorname{sen} 2x = 2 \\cdot \\tfrac{5}{13} \\cdot \\left(-\\tfrac{12}{13}\\right) = -\\tfrac{120}{169} \\approx -0.710$.',
              { tol: 0.005, answerText: '$-\\tfrac{120}{169} \\approx -0.710$', hint: 'Necesitas el coseno: sácalo con la identidad pitagórica y el signo del cuadrante II. Luego multiplica 2 · sen x · cos x.' }),
          ],
        },
        {
          id: 'trig-49', title: 'Resolver ecuaciones trigonométricas',
          // Clase T15 (video/clase_trig_t15).
          clip: { scenes: [
            sc(5, 'Al resolver $\\sen x = \\tfrac12$ hay **dos** soluciones en cada vuelta.', { title: '$2\\sen x - 1 = 0$', viz: { type: 'graph', xr: [0, 6.6], yr: [-1.5, 1.5], fs: [{ f: Math.sin }, { f: () => 0.5, color: '#facc15', dash: true }], points: [[PI / 6, 0.5, 'π/6'], [5 * PI / 6, 0.5, '5π/6']] } }),
            sc(5, 'Solución general: suma vueltas completas.', { steps: ['$x = \\tfrac{\\pi}{6} + 2n\\pi$', '$x = \\tfrac{5\\pi}{6} + 2n\\pi$'] }),
            sc(6, 'Las de tipo cuadrático se factorizan como en álgebra:', { steps: ['$2\\cos^2 x + \\cos x - 1 = 0$', '$(2\\cos x - 1)(\\cos x + 1) = 0$', '$x = \\tfrac{\\pi}{3}, \\; \\pi, \\; \\tfrac{5\\pi}{3}$'] }),
            sc(5, 'Si elevas al cuadrado, verifica: pueden aparecer **soluciones extrañas**.', { steps: ['$\\sen x + \\cos x = 1$', 'Al elevar al cuadrado: $\\sen 2x = 0$', 'Verifica cada candidato en la original'] }),
          ] },
          ex: [
            play('pesca-raices', 'Los peces están donde la ola cruza o toca el agua. Atrápalos todos en $[0, 2\\pi)$ sin anzuelos de más', {
              rounds: [
                { label: '2 cos x = −1', g: x => 2 * Math.cos(x), k: -1, yr: 3 },
                { label: '2 sen²x − sen x − 1 = 0', g: x => 2 * Math.sin(x) ** 2 - Math.sin(x) - 1, k: 0, yr: 3 },
                { label: 'sen 2x − cos x = 0', g: x => Math.sin(2 * x) - Math.cos(x), k: 0, yr: 2.5 },
                { label: 'tan x = −1', g: Math.tan, k: -1, yr: 4 },
              ],
            }, '$\\cos x = -\\tfrac12$: $\\tfrac{2\\pi}{3}, \\tfrac{4\\pi}{3}$. $(2\\operatorname{sen} x + 1)(\\operatorname{sen} x - 1) = 0$: $\\tfrac{\\pi}{2}, \\tfrac{7\\pi}{6}, \\tfrac{11\\pi}{6}$. $\\cos x\\,(2\\operatorname{sen} x - 1) = 0$: $\\tfrac{\\pi}{6}, \\tfrac{\\pi}{2}, \\tfrac{5\\pi}{6}, \\tfrac{3\\pi}{2}$. $\\tan x = -1$: $\\tfrac{3\\pi}{4}, \\tfrac{7\\pi}{4}$.',
              { hint: 'Despeja la función (o factoriza como en álgebra) hasta llegar a «sen x = número», «cos x = número»… Cada una suele dar dos ángulos por vuelta; revisa también los puntos donde la ola apenas toca el agua.' }),
            play('atrapa-punto', 'Atrapa en la circunferencia la solución que cumple cada pista', {
              rounds: [
                { prompt: '2 sen θ + √3 = 0, en el cuadrante IV', angles: [300] },
                { prompt: '√2 cos θ = 1, con sen θ < 0', angles: [315] },
                { prompt: '√3 tan θ = 1, en el cuadrante III', angles: [210] },
              ],
            }, '$\\operatorname{sen}\\theta = -\\tfrac{\\sqrt3}{2}$ en el IV: $300^\\circ$. $\\cos\\theta = \\tfrac{\\sqrt2}{2}$ con seno negativo: $315^\\circ$. $\\tan\\theta = \\tfrac{1}{\\sqrt3}$ en el III: $180^\\circ + 30^\\circ = 210^\\circ$.',
              { hint: 'Despeja la razón y busca su ángulo de referencia entre los notables. Después llévalo al cuadrante que pide la pista.' }),
            num('¿Cuántas soluciones tiene $\\tan 3x = 1$ en $[0, \\pi)$?', 3, '$3x = \\tfrac{\\pi}{4} + n\\pi \\Rightarrow x = \\tfrac{\\pi}{12} + \\tfrac{n\\pi}{3}$: $\\tfrac{\\pi}{12}, \\tfrac{5\\pi}{12}, \\tfrac{9\\pi}{12}$.',
              { hint: 'Resuelve primero para 3x con la solución general (la tangente se repite cada π) y luego divide entre 3. Cuenta cuántos valores caen antes de π.' }),
          ],
        },
        {
          id: 'trig-46a', title: 'Ley de senos',
          // Clase T16 (video/clase_trig_t16).
          clip: { scenes: [
            sc(5, 'Un triángulo **oblicuo** no tiene ángulo recto. Igual podemos resolverlo.', { viz: { type: 'oblique', a: 8, b: 10, C: 70 } }),
            sc(6, 'Cada lado es proporcional al seno de su ángulo opuesto.', { title: '$\\dfrac{\\sen A}{a} = \\dfrac{\\sen B}{b} = \\dfrac{\\sen C}{c}$', viz: { type: 'oblique', a: 8, b: 10, anim: [50, 100], show: 'senos' } }),
            sc(5, 'Úsala cuando conozcas dos ángulos y un lado (ALA, AAL). Con LLA puede haber 0, 1 o 2 triángulos: el **caso ambiguo**.', { steps: ['$A + B + C = 180^\\circ$', '$b = \\dfrac{a \\sen B}{\\sen A}$'] }),
          ] },
          ex: [
            play('compas-ambiguo', 'El lado $a$ es el brazo de un compás clavado en $C$. Marca cada lugar donde toca la base, o di que no hay triángulo', {
              rounds: [{ A: 30, b: 10, a: 6 }, { A: 30, b: 10, a: 4 }, { A: 30, b: 10, a: 5 }, { A: 50, b: 8, a: 10 }],
            }, 'La altura desde $C$ es $h = b\\operatorname{sen} A = 5$ en las tres primeras. Con $a = 6 > h$ (y menor que $b$) hay dos triángulos; con $a = 4 < h$, ninguno; con $a = h = 5$, uno rectángulo. Con $a = 10 > b = 8$ solo un corte cae a la derecha de $A$: un triángulo.',
              { hint: 'Calcula la altura h = b · sen A desde C hasta la base. Si a es menor que h, el brazo no llega; si es igual, toca en un punto; si es mayor, puede cortar dos veces, pero solo valen los cortes del lado derecho de A.' }),
            num('Si $a = 10$, $A = 30^\\circ$ y $B = 45^\\circ$, ¿cuánto mide $b$? (con dos decimales)', 10 * Math.SQRT2, '$b = \\dfrac{10 \\operatorname{sen} 45^\\circ}{\\operatorname{sen} 30^\\circ} = 10\\sqrt2 \\approx 14.14$.',
              { tol: 0.02, answerText: '$10\\sqrt2 \\approx 14.14$', hint: 'Tienes la pareja a y A completa. Plantea a / sen A = b / sen B y despeja b.' }),
          ],
        },
        {
          id: 'trig-46b', title: 'Ley de cosenos y área',
          // Clase T17 (video/clase_trig_t17).
          clip: { scenes: [
            sc(6, 'Con dos lados y el ángulo entre ellos (LAL), la **ley de cosenos** da el tercer lado. Es un Pitágoras generalizado.', { title: '$c^2 = a^2 + b^2 - 2ab\\cos C$', viz: { type: 'oblique', a: 7, b: 9, anim: [40, 120], show: 'cosenos' } }),
            sc(5, 'Si $C = 90^\\circ$, $\\cos C = 0$ y vuelve a ser Pitágoras.', { viz: { type: 'oblique', a: 7, b: 9, C: 90, show: 'cosenos' } }),
            sc(6, 'Área: con dos lados y el ángulo comprendido, o con los tres lados (**Herón**).', { steps: ['$\\text{Área} = \\tfrac12 ab \\sen C$', '$\\text{Área} = \\sqrt{s(s - a)(s - b)(s - c)}$', '$s = \\tfrac{a + b + c}{2}$'] }),
          ] },
          ex: [
            play('brazo-robot', 'Dobla el codo del robot para que la pinza agarre la gema', {
              rounds: [{ a: 8, b: 15, c: 13, ring: true }, { a: 3, b: 5, c: 7 }, { a: 4, b: 7, c: 6 }, { a: 6, b: 9, c: 10 }],
            }, 'Despejando la ley de cosenos, $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$: $\\tfrac{64 + 225 - 169}{240} = \\tfrac12$ da $60^\\circ$; $\\tfrac{9 + 25 - 49}{30} = -\\tfrac12$ da $120^\\circ$; $\\tfrac{16 + 49 - 36}{56} \\approx 0.518$ da $\\approx 58.8^\\circ$; $\\tfrac{36 + 81 - 100}{108} \\approx 0.157$ da $\\approx 81^\\circ$.',
              { hint: 'Despeja cos C de c² = a² + b² − 2ab cos C y usa la inversa del coseno. Si cos C sale negativo, el codo queda abierto: más de 90°.' }),
            num('Halla $c$ si $a = 5$, $b = 8$ y $C = 60^\\circ$', 7, '$c^2 = 25 + 64 - 2(5)(8)(0.5) = 49 \\Rightarrow c = 7$.',
              { hint: 'Es el caso LAL: aplica c² = a² + b² − 2ab cos C con cos 60° = 0.5 y saca la raíz al final.' }),
          ],
        },
      ],
    },
    {
      world: 'polar', title: 'Forma polar de números complejos',
      lessons: [
        {
          id: 'trig-151', title: 'Forma trigonométrica de un complejo',
          // Clase T18 (video/clase_trig_t18): escenas de respaldo hasta enlazar el video de Bunny. Libro UdeA §15.1.
          clip: { scenes: [
            sc(6, 'Un complejo $z = a + bi$ es un punto del plano; también se describe por su **módulo** $r$ y su **argumento** $\\theta$.', { title: '$z = r(\\cos\\theta + i\\,\\sen\\theta)$', steps: ['$a = r\\cos\\theta,\\quad b = r\\,\\sen\\theta$', '$r = \\sqrt{a^2 + b^2},\\quad \\tan\\theta = \\tfrac{b}{a}$'] }),
            sc(6, 'El argumento se elige mirando el **cuadrante** del punto $(a, b)$, no solo la tangente.', { steps: ['$z = -2 - 2\\sqrt3\\,i$: $r = 4$, tercer cuadrante', '$\\tan\\theta = \\sqrt3 \\Rightarrow \\theta = \\tfrac{\\pi}{3} + \\pi = \\tfrac{4\\pi}{3}$'] }),
            sc(5, 'Los puntos sobre los ejes son los fáciles: reales positivos $\\theta = 0$, imaginarios positivos $\\theta = \\tfrac{\\pi}{2}$, reales negativos $\\theta = \\pi$, imaginarios negativos $\\theta = \\tfrac{3\\pi}{2}$.', { steps: ['$3i = 3(\\cos\\tfrac{\\pi}{2} + i\\,\\sen\\tfrac{\\pi}{2})$'] }),
          ] },
          ex: [
            play('mapa-tesoro', 'El pirata solo entiende rumbo y pasos: programa su caminata hasta la X', {
              rounds: [
                { a: -1, b: Math.sqrt(3), label: '−1 + √3 i' },
                { a: 2, b: -2, label: '2 − 2i' },
                { a: 0, b: -3, label: '−3i' },
                { a: -Math.sqrt(3), b: -1, label: '−√3 − i' },
              ],
            }, '$-1 + \\sqrt3\\,i$: $r = \\sqrt{1 + 3} = 2$, segundo cuadrante, $\\theta = 120^\\circ$. $2 - 2i$: $r = 2\\sqrt2$, cuarto cuadrante, $315^\\circ$. $-3i$: $r = 3$ sobre el eje imaginario negativo, $270^\\circ$. $-\\sqrt3 - i$: $r = 2$, tercer cuadrante, $180^\\circ + 30^\\circ = 210^\\circ$.',
              { hint: 'Los pasos son el módulo: la raíz de a² + b². El rumbo es el argumento: busca el ángulo de referencia con |b| / |a| y luego mira en qué cuadrante está la X.' }),
            play('mapa-tesoro', 'Cuadrantes engañosos: la tangente sola no basta', {
              rounds: [
                { a: -3, b: 3, label: '−3 + 3i' },
                { a: 1, b: -Math.sqrt(3), label: '1 − √3 i' },
                { a: -4, b: 0, label: '−4' },
              ],
            }, '$-3 + 3i$: $r = 3\\sqrt2$ y, aunque $\\tfrac{b}{a} = -1$, el punto está en el II: $135^\\circ$ (no $-45^\\circ$). $1 - \\sqrt3\\,i$: $r = 2$, cuarto cuadrante, $300^\\circ$. $-4$: $r = 4$ sobre el eje real negativo, $180^\\circ$.',
              { hint: 'Dos puntos opuestos tienen la misma tangente. Ubica primero el punto en el plano y decide el cuadrante; solo después calcula el ángulo.' }),
            num('¿Cuál es el módulo de $z = -6 + 8i$?', 10, '$r = \\sqrt{36 + 64} = \\sqrt{100} = 10$.',
              { hint: 'El módulo es la distancia del punto (−6, 8) al origen: los signos no importan, porque se elevan al cuadrado.' }),
            num('Argumento, en grados entre $0^\\circ$ y $360^\\circ$, de $z = -1 - i$', 225, 'El punto $(-1, -1)$ está en el tercer cuadrante; el ángulo de referencia es $45^\\circ$ porque $\\tfrac{1}{1} = \\tan 45^\\circ$: $\\theta = 180^\\circ + 45^\\circ = 225^\\circ$.',
              { suffix: '°', hint: 'Ubica el punto: a y b negativos. Halla el ángulo agudo con |b| / |a| y llévalo a ese cuadrante.' }),
          ],
        },
        {
          id: 'trig-152', title: 'Producto, cociente y potencias: De Moivre',
          // Video zoom `demoivre` (video/trig-zoom): escenas de respaldo hasta enlazar su ID de Bunny. Las raíces son la lección trig-153.
          clip: { scenes: [
            sc(6, 'En forma polar, **multiplicar** es multiplicar módulos y **sumar** argumentos; **dividir** es dividir módulos y **restar** argumentos.', { steps: ['$z_1 z_2 = r_1 r_2\\,[\\cos(\\theta_1 + \\theta_2) + i\\,\\sen(\\theta_1 + \\theta_2)]$', '$\\tfrac{z_1}{z_2} = \\tfrac{r_1}{r_2}\\,[\\cos(\\theta_1 - \\theta_2) + i\\,\\sen(\\theta_1 - \\theta_2)]$'] }),
            sc(5, 'Multiplicar por $i = \\mathrm{cis}\\,90^\\circ$ **gira** el punto un cuarto de vuelta sin cambiar su tamaño.', { steps: ['$i \\cdot (3 + 2i) = -2 + 3i$', '$i^2 = -1$: dos cuartos de vuelta'] }),
            sc(6, '**Teorema de De Moivre**: elevar a $n$ es elevar el módulo a $n$ y multiplicar el argumento por $n$.', { title: '$z^n = r^n(\\cos n\\theta + i\\,\\sen n\\theta)$', steps: ['$(-1 + \\sqrt3\\,i)^{12} = 2^{12}(\\cos 8\\pi + i\\,\\sen 8\\pi) = 2^{12}$'] }),
          ] },
          ex: [
            play('telarana-polar', 'Lleva la araña al nudo del producto', {
              rounds: [
                { op: '×', z1: { r: 2, deg: 150 }, z2: { r: 3, deg: 300 } },
                { op: '×', z1: { r: 4, deg: 60 }, z2: { r: 0.5, deg: 75 } },
                { op: '×', z1: { r: 3, deg: 200 }, z2: { r: 2, deg: 220 } },
              ],
            }, 'Producto: se multiplican los módulos y se suman los ángulos. $2 \\cdot 3 = 6$ y $150^\\circ + 300^\\circ = 450^\\circ \\to 90^\\circ$; $4 \\cdot 0.5 = 2$ y $60^\\circ + 75^\\circ = 135^\\circ$; $3 \\cdot 2 = 6$ y $200^\\circ + 220^\\circ = 420^\\circ \\to 60^\\circ$.',
              { hint: 'Los hilos son módulos y los rayos son ángulos. Al multiplicar, los módulos se multiplican (no se suman) y los ángulos se suman. Si el ángulo se pasa de 360°, réstale una vuelta.' }),
            play('telarana-polar', 'Ahora divide: lleva la araña al nudo del cociente', {
              rounds: [
                { op: '÷', z1: { r: 6, deg: 45 }, z2: { r: 2, deg: 120 } },
                { op: '÷', z1: { r: 6, deg: 30 }, z2: { r: 3, deg: 210 } },
                { op: '÷', z1: { r: 8, deg: 90 }, z2: { r: 4, deg: 300 } },
              ],
            }, 'Cociente: se dividen los módulos y se restan los ángulos. $6 / 2 = 3$ y $45^\\circ - 120^\\circ = -75^\\circ \\to 285^\\circ$; $6 / 3 = 2$ y $30^\\circ - 210^\\circ = -180^\\circ \\to 180^\\circ$; $8 / 4 = 2$ y $90^\\circ - 300^\\circ = -210^\\circ \\to 150^\\circ$.',
              { hint: 'Dividir deshace multiplicar: los módulos se dividen y los ángulos se restan (el de arriba menos el de abajo). Si el ángulo queda negativo, súmale una vuelta.' }),
            play('espiral-potencias', 'Multiplica por z hasta caer justo en la estrella', {
              rounds: [
                { z: { r: Math.SQRT2, deg: 315 }, goal: { r: 8, deg: 90 }, zLabel: '1 − i', label: '8i' },
                { z: { r: 1, deg: 72 }, goal: { r: 1, deg: 0 }, zLabel: 'cis 72°', label: '1' },
                { z: { r: 2, deg: 90 }, goal: { r: 16, deg: 0 }, zLabel: '2i', label: '16' },
                { z: { r: 1, deg: 135 }, goal: { r: 1, deg: 270 }, zLabel: 'cis 135°', label: '−i' },
              ],
            }, 'De Moivre: $z^n = r^n\\,\\mathrm{cis}\\,n\\theta$. $(\\sqrt2)^6 = 8$ y $6 \\cdot 315^\\circ = 1890^\\circ$, coterminal con $90^\\circ$: $n = 6$. $5 \\cdot 72^\\circ = 360^\\circ$: $n = 5$. $2^4 = 16$ y $4 \\cdot 90^\\circ = 360^\\circ$: $n = 4$. $2 \\cdot 135^\\circ = 270^\\circ$: $n = 2$.',
              { hint: 'Cada multiplicación suma θ al ángulo y multiplica el módulo por r. Busca un n que dé el módulo de la estrella y, a la vez, un ángulo coterminal con el suyo.' }),
            num('Calcula $(-1 + i)^4$ (es un número real)', -4, '$-1 + i = \\sqrt2\\,\\mathrm{cis}\\,135^\\circ$, así que $(-1 + i)^4 = 4\\,\\mathrm{cis}\\,540^\\circ = 4\\,\\mathrm{cis}\\,180^\\circ = -4$.',
              { hint: 'Pasa −1 + i a forma polar, eleva el módulo a la cuarta y multiplica el ángulo por 4. Quita vueltas completas para ver dónde cae.' }),
          ],
        },
        {
          id: 'trig-153', title: 'Raíces n-ésimas de un complejo',
          // Video zoom `raices` (video/trig-zoom): escenas de respaldo hasta enlazar su ID de Bunny. Libro UdeA §15.2 (raíces).
          clip: { scenes: [
            sc(6, '¿Qué número al cubo da 1? En la recta real solo el 1, pero una ecuación de grado 3 tiene **tres** raíces: las otras dos viven en el plano complejo.', { title: '$x^3 = 1$', steps: ['$1$', '$-\\tfrac12 + \\tfrac{\\sqrt3}{2}\\,i$', '$-\\tfrac12 - \\tfrac{\\sqrt3}{2}\\,i$'] }),
            sc(7, 'Es De Moivre al revés: si $w^n = z$, el módulo de $w$ es $\\sqrt[n]{r}$ y su ángulo es $\\tfrac{\\theta}{n}$. Como $z$ también vive en $\\theta + 360^\\circ$, $\\theta + 720^\\circ$…, salen **$n$ raíces distintas**, una cada $\\tfrac{360^\\circ}{n}$.', { title: '$w_k = \\sqrt[n]{r}\\;\\mathrm{cis}\\,\\dfrac{\\theta + 360^\\circ k}{n}$', steps: ['Raíces cuartas de $-16$ ($r = 16$, $\\theta = 180^\\circ$): $2\\,\\mathrm{cis}\\,45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$'] }),
            sc(5, 'Las $n$ raíces tienen el mismo módulo y reparten la vuelta en partes iguales: son los **vértices de un polígono regular**.', { steps: ['Raíces cúbicas: un triángulo equilátero', 'Raíces sextas de $64$: radio $2$, cada $60^\\circ$, un hexágono'] }),
          ] },
          ex: [
            play('flor-de-raices', 'Gira la flor y elige su radio para que cada pétalo sea una raíz', {
              rounds: [
                { n: 4, r: 16, deg: 240, label: '−8 − 8√3 i' },
                { n: 3, r: 27, deg: 180, label: '−27' },
                { n: 3, r: 8, deg: 270, label: '−8i' },
              ],
            }, 'Radio $\\sqrt[n]{r}$ y un pétalo en $\\tfrac{\\theta}{n}$; los demás cada $\\tfrac{360^\\circ}{n}$. $-8 - 8\\sqrt3\\,i = 16\\,\\mathrm{cis}\\,240^\\circ$: radio 2 y pétalos en $60^\\circ, 150^\\circ, 240^\\circ, 330^\\circ$. $-27$: radio 3, en $60^\\circ, 180^\\circ, 300^\\circ$. $-8i = 8\\,\\mathrm{cis}\\,270^\\circ$: radio 2, en $90^\\circ, 210^\\circ, 330^\\circ$.',
              { hint: 'El radio de la flor es la raíz n-ésima del módulo, no el módulo dividido entre n. Para girarla, divide el ángulo de z entre n: ahí va un pétalo, y los demás lo siguen solos.' }),
            play('flor-de-raices', 'Más pétalos: cuadradas, quintas y sextas', {
              rounds: [
                { n: 2, r: 4, deg: 90, label: '4i' },
                { n: 5, r: 32, deg: 0, label: '32' },
                { n: 6, r: 64, deg: 180, label: '−64' },
              ],
            }, '$4i = 4\\,\\mathrm{cis}\\,90^\\circ$: radio 2, pétalos en $45^\\circ$ y $225^\\circ$ (a media vuelta). $32$: radio 2, en $0^\\circ, 72^\\circ, 144^\\circ, 216^\\circ, 288^\\circ$. $-64 = 64\\,\\mathrm{cis}\\,180^\\circ$: radio $\\sqrt[6]{64} = 2$ y un pétalo cada $60^\\circ$ desde $30^\\circ$.',
              { hint: 'Cuantos más pétalos, más juntos: el salto entre uno y otro es 360° dividido entre n. El radio es el número que, elevado a n, da el módulo.' }),
            play('espiral-potencias', 'Comprueba la raíz: multiplica w por sí misma hasta caer en la estrella', {
              rounds: [
                { z: { r: 1, deg: 90 }, goal: { r: 1, deg: 0 }, zLabel: 'i', label: '1' },
                { z: { r: 3, deg: 60 }, goal: { r: 9, deg: 120 }, zLabel: '3 cis 60°', label: '9 cis 120°' },
                { z: { r: 2, deg: 40 }, goal: { r: 8, deg: 120 }, zLabel: '2 cis 40°', label: '8 cis 120°' },
              ],
            }, 'Una raíz $n$-ésima de $z$ es un $w$ que, multiplicado $n$ veces por sí mismo, da $z$. $i$ llega a 1 en $n = 4$: es raíz cuarta de 1. $3\\,\\mathrm{cis}\\,60^\\circ$ llega a $9\\,\\mathrm{cis}\\,120^\\circ$ en $n = 2$: es una raíz cuadrada. $2\\,\\mathrm{cis}\\,40^\\circ$ llega a $8\\,\\mathrm{cis}\\,120^\\circ$ en $n = 3$.',
              { hint: 'Cada vez que multiplicas, el módulo se multiplica por el de w y el ángulo suma el de w. Busca el n que deja las dos cosas justo en la estrella.' }),
            num('Entre las raíces cúbicas de $8i$, ¿cuál es el argumento (en grados) de la de menor argumento positivo?', 30, '$8i = 8\\,\\mathrm{cis}\\,90^\\circ$: las raíces son $2\\,\\mathrm{cis}\\,30^\\circ$, $2\\,\\mathrm{cis}\\,150^\\circ$ y $2\\,\\mathrm{cis}\\,270^\\circ$.',
              { suffix: '°', hint: 'Escribe 8i en forma polar. Al elevar al cubo, el ángulo se multiplica por 3: aquí hay que deshacer eso. Las otras dos raíces quedan igual de separadas en la vuelta.' }),
          ],
        },
      ],
    },
  ],
};
;
//#archivo js/courses/trig-juegos.js
// Trigonometría: los juegos nuevos de cada lección (spec 2026-11-22-trigonometria-juegos). Va después de trig.js y
// añade al final de cada lección lo de TRIG_EXTRA: el último es siempre el juego propio de la lección.

const TRIG_EXTRA = (() => {
  const F3 = ['sen', 'cos', 'tan'];
  return {
    'trig-41a': [
      play('quita-vueltas', 'Un ángulo muy grande o negativo termina en el mismo lado que otro más sencillo. Toca «− 1 vuelta» o «+ 1 vuelta» hasta dejarlo en el intervalo pedido y luego «Listo»', {
        rounds: [
          { title: 'Más de una vuelta', items: [{ deg: 765 }, { deg: -300 }] },
          { title: 'Muy lejos y en otro intervalo', items: [{ deg: -1000 }, { deg: 500, lo: -180 }] },
          { title: 'En radianes: una vuelta son 2π', items: [{ deg: 495, rad: true }, { deg: -510, rad: true }] },
        ],
      }, '$765^\\circ - 2 \\cdot 360^\\circ = 45^\\circ$; $-300^\\circ + 360^\\circ = 60^\\circ$; $-1000^\\circ + 3 \\cdot 360^\\circ = 80^\\circ$; $500^\\circ - 360^\\circ = 140^\\circ$, que ya está entre $-180^\\circ$ y $180^\\circ$. En radianes la vuelta es $2\\pi$: $\\tfrac{11\\pi}{4} - 2\\pi = \\tfrac{3\\pi}{4}$ y $-\\tfrac{17\\pi}{6} + 4\\pi = \\tfrac{7\\pi}{6}$.',
        { hint: 'Sumar o restar una vuelta completa (360° o 2π) no mueve el lado terminal. Mira si el ángulo se pasa por arriba o se queda por debajo del intervalo: eso te dice si hay que quitar vueltas o ponerlas.' }),
    ],
    'trig-41b': [
      play('rueda-rodante', 'La rueda debe parar justo en la bandera. Elige con − y + el ángulo que tiene que girar y toca «Rodar»', {
        rounds: [
          { title: 'Del arco al ángulo', items: [{ r: 2, n: 9 }, { r: 3, n: 4 }] },
          { title: 'Otros radios', items: [{ r: 1, n: 15 }, { r: 4, n: 3 }] },
          { title: 'Rueda grande y rueda pequeña', items: [{ r: 3, n: 10 }, { r: 0.5, n: 12 }] },
        ],
      }, 'La rueda avanza lo que mide el arco que apoya: $s = r\\theta$, así que $\\theta = \\tfrac{s}{r}$. $\\tfrac{3\\pi}{2}$, $\\tfrac{2\\pi}{3}$, $\\tfrac{5\\pi}{2}$ (una vuelta y cuarto), $\\tfrac{\\pi}{2}$, $\\tfrac{5\\pi}{3}$ y, con el radio de medio metro, $\\tfrac{\\pi}{0.5} = 2\\pi$: una vuelta entera para avanzar apenas $\\pi$ metros.',
        { hint: 'La distancia que rueda es igual al arco, y el arco es radio por ángulo (en radianes). Despeja el ángulo: divide la distancia entre el radio. Una rueda pequeña tiene que girar más para avanzar lo mismo.' }),
    ],
    'trig-1': [
      play('toca-lados', 'El triángulo sale girado o volteado. Mira desde θ y toca dos lados: primero el que va arriba de la fracción y luego el que va abajo', {
        rounds: [
          { title: 'Triángulo de pie', items: [{ fn: 'sen', t: 0, len: [3, 4, 5] }, { fn: 'cos', t: 1, len: [12, 5, 13] }] },
          { title: 'Volteado', items: [{ fn: 'tan', t: 2, len: [8, 15, 17] }, { fn: 'sen', t: 5, len: [24, 7, 25] }] },
          { title: 'De cabeza', items: [{ fn: 'cos', t: 6, len: [20, 21, 29] }, { fn: 'tan', t: 7, len: [35, 12, 37] }] },
        ],
      }, 'No importa cómo esté puesto el triángulo: el opuesto es el lado que no toca a θ, la hipotenusa está frente al ángulo recto y el adyacente es el otro lado que sale de θ. $\\operatorname{sen}\\theta = \\tfrac{\\text{op}}{\\text{hip}}$, $\\cos\\theta = \\tfrac{\\text{ady}}{\\text{hip}}$ y $\\tan\\theta = \\tfrac{\\text{op}}{\\text{ady}}$.',
        { hint: 'Primero ubica la hipotenusa: es el lado frente al cuadradito del ángulo recto. De los otros dos, el que no toca a θ es el opuesto. Luego recuerda SOH CAH TOA.' }),
    ],
    'trig-2': [
      play('figuras-notables', 'Las razones de 30°, 45° y 60° salen de dos figuras partidas por la mitad. Busca el ángulo y toca dos lados: el de arriba de la fracción y luego el de abajo', {
        rounds: [
          { title: 'Del medio equilátero', items: [{ fn: 'sen', deg: 30 }, { fn: 'cos', deg: 30 }] },
          { title: 'Del medio cuadrado', items: [{ fn: 'tan', deg: 45 }, { fn: 'sen', deg: 45 }] },
          { title: 'El otro ángulo del equilátero', items: [{ fn: 'tan', deg: 60 }, { fn: 'cos', deg: 60 }] },
        ],
      }, 'Medio equilátero de lado 2: catetos $1$ y $\\sqrt3$, hipotenusa $2$. Frente a $30^\\circ$ está el $1$: $\\operatorname{sen} 30^\\circ = \\tfrac12$ y $\\cos 30^\\circ = \\tfrac{\\sqrt3}{2}$; frente a $60^\\circ$ está $\\sqrt3$: $\\tan 60^\\circ = \\sqrt3$ y $\\cos 60^\\circ = \\tfrac12$. Medio cuadrado de lado 1: hipotenusa $\\sqrt2$, así que $\\tan 45^\\circ = 1$ y $\\operatorname{sen} 45^\\circ = \\tfrac{1}{\\sqrt2} = \\tfrac{\\sqrt2}{2}$.',
        { hint: 'Primero decide en cuál figura vive el ángulo. Párate en ese ángulo: el lado que no lo toca es el opuesto. El lado más largo de cada triángulo es la hipotenusa.' }),
    ],
    'trig-42c': [
      play('toca-lados', 'Ahora con las razones recíprocas: son las mismas fracciones dadas vuelta. Toca primero el lado de arriba de la fracción y luego el de abajo', {
        rounds: [
          { title: 'Cosecante y secante', items: [{ fn: 'csc', t: 3, len: [9, 40, 41] }, { fn: 'sec', t: 4, len: [60, 11, 61] }] },
          { title: 'Cotangente y otra más', items: [{ fn: 'cot', t: 1, len: [28, 45, 53] }, { fn: 'csc', t: 6, len: [56, 33, 65] }] },
        ],
      }, 'La cosecante es el seno al revés: $\\csc\\theta = \\tfrac{\\text{hip}}{\\text{op}}$. La secante es el coseno al revés: $\\sec\\theta = \\tfrac{\\text{hip}}{\\text{ady}}$. La cotangente es la tangente al revés: $\\cot\\theta = \\tfrac{\\text{ady}}{\\text{op}}$. En la cosecante y la secante la hipotenusa va arriba, así que siempre valen más que 1.',
        { hint: 'Piensa primero en la razón conocida (seno, coseno o tangente) y después dale la vuelta: lo que iba abajo pasa arriba. Cosecante va con seno; secante, con coseno.' }),
      play('multiplica-razon', 'Medir sin alcanzar: en cada situación conoces un lado (azul) y buscas otro (rojo). Toca, entre las seis razones, la que multiplica al lado conocido para dar el buscado', {
        rounds: [
          { title: 'Alturas y distancias', items: [
            { q: 'A 30 m de una torre, la cima se ve a 40°. ¿Qué razón da la altura?', known: 'ady', want: 'op', val: 30, deg: 40, unit: 'm' },
            { q: 'Un árbol de 9 m se ve a 35° desde el suelo. ¿Qué razón da la distancia al árbol?', known: 'op', want: 'ady', val: 9, deg: 35, unit: 'm' }] },
          { title: 'Cables y miradas', items: [
            { q: 'Un globo a 150 m de altura se ve a 48°. ¿Qué razón da la distancia en línea recta?', known: 'op', want: 'hip', val: 150, deg: 48, unit: 'm' },
            { q: 'Un cable sale del suelo a 65° hacia un poste que está a 7 m. ¿Qué razón da su largo?', known: 'ady', want: 'hip', val: 7, deg: 65, unit: 'm' }] },
          { title: 'Desde arriba', items: [
            { q: 'Desde un faro de 25 m se ve un bote con 15° de depresión. ¿Qué razón da la distancia al bote?', known: 'op', want: 'ady', val: 25, deg: 15, unit: 'm' },
            { q: 'Un dron baja 80 m en línea recta con 30° de inclinación. ¿Qué razón da la altura que pierde?', known: 'hip', want: 'op', val: 80, deg: 30, unit: 'm' }] },
        ],
      }, 'Cada razón es «buscado entre conocido». Altura con la distancia: $30\\tan 40^\\circ \\approx 25.2$ m. Distancia con la altura: $9\\cot 35^\\circ \\approx 12.9$ m. Línea recta con la altura: $150\\csc 48^\\circ \\approx 201.8$ m. Cable con la distancia: $7\\sec 65^\\circ \\approx 16.6$ m. El ángulo de depresión es igual al de elevación desde el bote: $25\\cot 15^\\circ \\approx 93.3$ m. Y el dron: $80\\operatorname{sen} 30^\\circ = 40$ m.',
        { hint: 'Nombra los dos lados desde el ángulo (opuesto, adyacente o hipotenusa) y forma la fracción «buscado sobre conocido». Si la hipotenusa queda arriba, es una recíproca: cosecante o secante.' }),
    ],
    'trig-3': [
      play('quita-vueltas', 'En la circunferencia unitaria, después de una vuelta todo se repite. Quita o pon vueltas de $2\\pi$ hasta dejar el número entre $0$ y $2\\pi$, y toca «Listo»', {
        rounds: [
          { title: 'Se pasó de la vuelta', items: [{ deg: 390, rad: true }, { deg: 840, rad: true }] },
          { title: 'Giros hacia atrás', items: [{ deg: -45, rad: true }, { deg: -780, rad: true }] },
        ],
      }, '$\\tfrac{13\\pi}{6} - 2\\pi = \\tfrac{\\pi}{6}$; $\\tfrac{14\\pi}{3} - 4\\pi = \\tfrac{2\\pi}{3}$; $-\\tfrac{\\pi}{4} + 2\\pi = \\tfrac{7\\pi}{4}$ y $-\\tfrac{13\\pi}{3} + 6\\pi = \\tfrac{5\\pi}{3}$. Como el punto terminal es el mismo, el seno y el coseno también: por eso son funciones periódicas, con periodo $2\\pi$.',
        { hint: 'Escribe 2π con el mismo denominador del ángulo (por ejemplo, 2π = 12π/6) y resta o suma hasta caer entre 0 y 2π.' }),
      play('proyecta-punto', 'Ahora en toda la circunferencia: el coseno puede ser negativo (a la izquierda) y el seno también (abajo). Elige los dos valores con su signo y toca «Proyectar»', {
        rounds: [
          { title: 'A la izquierda', items: [{ deg: 150 }, { deg: 225 }] },
          { title: 'Abajo y sobre un eje', items: [{ deg: 300 }, { deg: 180 }] },
          { title: 'En radianes', items: [{ deg: 240, rad: true }, { deg: 330, rad: true }] },
        ],
      }, '$150^\\circ \\to \\left(-\\tfrac{\\sqrt3}{2}, \\tfrac12\\right)$; $225^\\circ \\to \\left(-\\tfrac{\\sqrt2}{2}, -\\tfrac{\\sqrt2}{2}\\right)$; $300^\\circ \\to \\left(\\tfrac12, -\\tfrac{\\sqrt3}{2}\\right)$; $180^\\circ \\to (-1, 0)$; $\\tfrac{4\\pi}{3} \\to \\left(-\\tfrac12, -\\tfrac{\\sqrt3}{2}\\right)$ y $\\tfrac{11\\pi}{6} \\to \\left(\\tfrac{\\sqrt3}{2}, -\\tfrac12\\right)$. El tamaño sale del ángulo con el eje x; el signo, del lado donde está el punto.',
        { hint: 'Decide primero los signos: ¿el punto está a la derecha o a la izquierda?, ¿arriba o abajo? Después mira qué tan lejos está de cada eje para elegir entre 1/2, √2/2 y √3/2.' }),
    ],
    'trig-43b': [
      play('espejo-cuadrantes', 'Los espejos reflejan el punto: «↕» lo pasa al otro lado del eje x y «↔» al otro lado del eje y. Llévalo adonde se pide sin gastar espejos de más; cuando caiga en el cuadrante I, pon con − y + cuánto mide su ángulo de referencia y toca «Comprobar»', {
        rounds: [
          { title: 'Ángulo de referencia', items: [{ deg: 160, to: 1, max: 1 }, { deg: 250, to: 1 }] },
          { title: 'Más referencias', items: [{ deg: 320, to: 1, max: 1 }, { deg: 195, to: 1 }] },
          { title: 'Según los signos', items: [
            { deg: 40, to: 3, cond: 'el seno y el coseno sean negativos' },
            { deg: 70, to: 4, max: 1, cond: 'solo el coseno sea positivo' },
            { deg: 25, to: 2, max: 1, cond: 'solo el seno sea positivo' }] },
        ],
      }, 'El reflejo que cae en el cuadrante I muestra el ángulo de referencia: $160^\\circ \\to 20^\\circ$, $250^\\circ \\to 70^\\circ$, $320^\\circ \\to 40^\\circ$ y $195^\\circ \\to 15^\\circ$. Cada espejo cambia un signo: «↕» el del seno y «↔» el del coseno; la tangente cambia con cualquiera de los dos. Seno y coseno negativos: cuadrante III ($220^\\circ$); solo coseno positivo: IV ($290^\\circ$); solo seno positivo: II ($155^\\circ$).',
        { hint: 'Mira las tres etiquetas de signos: te dicen en qué cuadrante estás. El espejo «↕» cambia arriba por abajo (el seno) y el «↔» cambia derecha por izquierda (el coseno). El ángulo de referencia es lo que le falta o le sobra al ángulo para llegar a 180° o a 360°.' }),
    ],
    'trig-44a': [
      play('ola-entre-lineas', 'La ola debe tocar justo el techo y el piso, sin pasarse. Elige la amplitud y la línea media con − y +, y toca «Lanzar ola» para verla', {
        rounds: [
          { title: 'Centrada en cero', items: [{ hi: 3, lo: -3 }, { hi: 1.5, lo: -1.5 }] },
          { title: 'Subida o bajada', items: [{ hi: 3, lo: 1 }, { hi: 1, lo: -3 }] },
          { title: 'Con medios', items: [{ hi: 4, lo: -1 }, { hi: -0.5, lo: -2.5 }] },
        ],
      }, 'La línea media queda en la mitad del techo y el piso, $d = \\tfrac{\\text{techo} + \\text{piso}}{2}$, y la amplitud es la mitad de la separación, $a = \\tfrac{\\text{techo} - \\text{piso}}{2}$. Por ejemplo, entre $1$ y $3$: $d = 2$ y $a = 1$; entre $-1$ y $4$: $d = 1.5$ y $a = 2.5$. El rango de $y = a\\operatorname{sen} x + d$ es $[d - a,\\, d + a]$.',
        { hint: 'La línea media está justo en la mitad entre el techo y el piso. La amplitud es lo que hay de esa línea al techo, no del piso al techo.' }),
    ],
    'trig-44b': [
      play('crestas-faroles', 'Cada cresta de la ola debe caer en un farol. Elige cuántas ondas caben en $2\\pi$ y cuánto se corre la ola, y toca «Soltar la ola»', {
        rounds: [
          { title: 'Solo el periodo', items: [{ b: 2, h: 0 }, { b: 3, h: 0 }, { b: 0, h: 0 }] },
          { title: 'Solo la corrida', items: [{ b: 1, h: 2 }, { b: 1, h: 5 }] },
          { title: 'Las dos cosas', items: [{ b: 2, h: 1 }, { b: 3, h: 1 }] },
        ],
      }, 'La distancia entre dos faroles es el periodo, $\\tfrac{2\\pi}{b}$: faroles cada $\\pi$ piden $b = 2$; cada $\\tfrac{\\pi}{2}$, $b = 4$; cada $4\\pi$, $b = \\tfrac12$. La ola $y = \\cos(b(x - h))$ tiene una cresta en $x = h$: se corre hasta el primer farol. Con $h = \\tfrac{\\pi}{2}$ y $b = 1$ sale $\\cos\\left(x - \\tfrac{\\pi}{2}\\right)$, que es el seno.',
        { hint: 'Mide primero la distancia entre dos faroles vecinos: ese es el periodo. Abajo el juego te dice el periodo de tu ola. Después mira dónde está el primer farol: hasta ahí hay que correr la cresta.' }),
    ],
    'trig-45': [
      play('ventana-inversa', 'Para poder «devolver» un ángulo, la función no puede repetir alturas. Mueve la ventana (dónde empieza y qué tan ancha es) y toca «Probar»', {
        rounds: [
          { title: 'Una ventana que sirva', items: [{ fn: 'sen' }, { fn: 'cos' }] },
          { title: 'La ventana oficial', items: [{ fn: 'sen', std: true }, { fn: 'cos', std: true }] },
          { title: 'La tangente', items: [{ fn: 'tan' }, { fn: 'tan', std: true }] },
        ],
      }, 'Un tramo sirve si recorre todas las alturas una sola vez: para el seno y el coseno, de un extremo (cresta o valle) al siguiente, con ancho $\\pi$; para la tangente, de una asíntota a la otra. Las oficiales contienen los ángulos agudos: $\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$ para $\\operatorname{sen}^{-1}$ y $\\tan^{-1}$ (abierto en la tangente), y $[0, \\pi]$ para $\\cos^{-1}$. Por eso cada inversa devuelve un solo ángulo.',
        { hint: 'Si la ventana es muy ancha, la curva sube y vuelve a bajar: repite alturas. Si es muy angosta, no alcanza todas. Busca un tramo donde la curva solo suba o solo baje, de extremo a extremo.' }),
    ],
    'trig-4': [
      play('escala-triangulo', 'El triángulo tiene lados cos θ, sen θ y 1. Divídelo entero entre cos θ o entre sen θ y toca el lado que queda valiendo lo que se pide', {
        rounds: [
          { title: 'Una de cada triángulo', items: [{ want: 'tan' }, { want: 'csc' }] },
          { title: 'Las otras dos', items: [{ want: 'sec' }, { want: 'cot' }] },
        ],
      }, 'Al dividir los tres lados entre $\\cos\\theta$ quedan $1$, $\\tan\\theta$ y $\\sec\\theta$ (la hipotenusa): por Pitágoras, $1 + \\tan^2\\theta = \\sec^2\\theta$. Al dividir entre $\\operatorname{sen}\\theta$ quedan $\\cot\\theta$, $1$ y $\\csc\\theta$: $\\cot^2\\theta + 1 = \\csc^2\\theta$. Las tres identidades pitagóricas son el mismo triángulo en tres tamaños.',
        { hint: 'Divide mentalmente cada lado: sen θ entre cos θ es la tangente; 1 entre cos θ es la secante. La hipotenusa era 1, así que la nueva hipotenusa es 1 dividido entre lo que elegiste.' }),
    ],
    'trig-47b': [
      play('todo-en-senos', 'La estrategia para simplificar: todo a senos y cosenos. Toca una ficha amarilla y arma su fracción (qué va arriba y qué va abajo); luego toca una ficha de arriba y una igual de abajo para cancelarlas, y al final «Listo»', {
        rounds: [
          { title: 'Dos fichas', items: [{ f: ['cot', 'sen'] }, { f: ['sec', 'sen'] }] },
          { title: 'Tres fichas', items: [{ f: ['tan', 'csc', 'cos'] }, { f: ['sec', 'cot', 'cos'] }] },
          { title: 'Con una pitagórica', items: [{ f: ['ps', 'sec'] }, { f: ['pc', 'csc', 'cot'] }] },
        ],
      }, '$\\cot x \\operatorname{sen} x = \\tfrac{\\cos x}{\\operatorname{sen} x}\\operatorname{sen} x = \\cos x$; $\\sec x \\operatorname{sen} x = \\tfrac{\\operatorname{sen} x}{\\cos x} = \\tan x$; $\\tan x \\csc x \\cos x = 1$; $\\sec x \\cot x \\cos x = \\tfrac{\\cos x}{\\operatorname{sen} x} = \\cot x$. Con las pitagóricas: $1 - \\operatorname{sen}^2 x = \\cos^2 x$, y $\\cos^2 x \\sec x = \\cos x$; $1 - \\cos^2 x = \\operatorname{sen}^2 x$, y $\\operatorname{sen}^2 x \\csc x \\cot x = \\cos x$.',
        { hint: 'Cada función se escribe con senos y cosenos: tan = sen/cos, cot = cos/sen, sec = 1/cos y csc = 1/sen. Solo se cancela un factor de arriba con uno igual de abajo; si no queda pareja, ya terminaste.' }),
    ],
    'trig-48a': [
      play('rectangulo-suma', 'Un triángulo de hipotenusa 1 está inclinado dentro de un rectángulo, y sus catetos miden cos β y sen β. Toca cada tramo de color y luego la ficha con su medida: juntos dan el lado marcado con «?»', {
        rounds: [
          { title: 'Con letras', items: [{ ask: 'sen' }, { ask: 'cos' }] },
          { title: 'Con un ángulo que ya conoces: 30° + 30°', items: [
            { ask: 'sen', a: 30, b: 30, vals: ['\\tfrac34', '\\tfrac{\\sqrt3}{4}', '\\tfrac{\\sqrt3}{4}', '\\tfrac14'], res: '\\tfrac{\\sqrt3}{2}' },
            { ask: 'cos', a: 30, b: 30, vals: ['\\tfrac34', '\\tfrac{\\sqrt3}{4}', '\\tfrac{\\sqrt3}{4}', '\\tfrac14'], res: '\\tfrac12' }] },
        ],
      }, 'Los lados opuestos de un rectángulo miden lo mismo. El izquierdo es $\\operatorname{sen}(\\alpha + \\beta)$ y el derecho tiene dos tramos: $\\operatorname{sen}\\alpha\\cos\\beta + \\cos\\alpha\\operatorname{sen}\\beta$. Arriba, $\\cos(\\alpha + \\beta)$ es el lado de abajo menos un pedazo: $\\cos\\alpha\\cos\\beta - \\operatorname{sen}\\alpha\\operatorname{sen}\\beta$. Con $30^\\circ + 30^\\circ$ se comprueba: $\\tfrac{\\sqrt3}{4} + \\tfrac{\\sqrt3}{4} = \\tfrac{\\sqrt3}{2} = \\operatorname{sen} 60^\\circ$ y $\\tfrac34 - \\tfrac14 = \\tfrac12 = \\cos 60^\\circ$.',
        { hint: 'Cada tramo de color es cateto de un triángulo pequeño que tiene el ángulo α. Mira cuál es la hipotenusa de ese triángulo (cos β o sen β) y si el tramo queda frente a α (va con seno) o pegado a α (va con coseno).' }),
    ],
    'trig-48b': [
      play('tira-doble', 'Una tira de largo 1 se parte en dos: lo azul es cos²θ y lo rojo es sen²θ. Mueve el corte con − y + para que azul menos rojo dé lo pedido, y toca «Restar»', {
        rounds: [
          { title: 'Azul contra rojo', items: [{ t: 2 }, { t: 0 }] },
          { title: 'Más rojo que azul', items: [{ t: -2 }, { t: -4 }] },
          { title: 'Cortes finos', items: [{ t: 1 }, { t: -3 }] },
        ],
      }, 'Como las dos partes suman 1, $\\cos 2\\theta = \\cos^2\\theta - \\operatorname{sen}^2\\theta = 2\\cos^2\\theta - 1$. Despejando, $\\cos^2\\theta = \\tfrac{1 + \\cos 2\\theta}{2}$: para $\\cos 2\\theta = \\tfrac12$ el corte va en $\\tfrac34$ ($\\theta = 30^\\circ$); para $0$, en $\\tfrac12$ ($45^\\circ$); para $-\\tfrac12$, en $\\tfrac14$ ($60^\\circ$); para $-1$, en $0$ ($90^\\circ$); para $\\tfrac14$, en $\\tfrac58$ y para $-\\tfrac34$, en $\\tfrac18$.',
        { hint: 'Las dos partes siempre suman 1. Si quieres que la resta dé un número positivo, lo azul debe ser más de la mitad. Prueba a pensar: ¿qué dos números suman 1 y se diferencian en lo pedido?' }),
    ],
    'trig-49': [
      play('red-periodica', 'Las soluciones se repiten sin fin: cada red atrapa una familia. Resuelve la ecuación, pon con − y + la primera solución y el salto de cada red, y toca «Lanzar»: ahí se ven los peces', {
        rounds: [
          { title: 'Una sola red', items: [{ eq: '\\tan x = 1', fams: [[3, 12]] }, { eq: '\\cos x = 0', fams: [[6, 12]] }] },
          { title: 'Dos redes', items: [{ eq: '\\operatorname{sen} x = -\\tfrac12', fams: [[14, 24], [22, 24]] }, { eq: '2\\cos x = -\\sqrt3', fams: [[10, 24], [14, 24]] }] },
          { title: 'Ángulos múltiples', items: [{ eq: '\\tan 2x = \\sqrt3', fams: [[2, 6]] }, { eq: '\\operatorname{sen} 3x = 1', fams: [[2, 8]] }] },
        ],
      }, 'La tangente se repite cada $\\pi$: $x = \\tfrac{\\pi}{4} + k\\pi$. Los ceros del coseno también van cada $\\pi$: $x = \\tfrac{\\pi}{2} + k\\pi$. El seno y el coseno dan dos soluciones por vuelta, cada una con salto $2\\pi$: $\\tfrac{7\\pi}{6}$ y $\\tfrac{11\\pi}{6}$; $\\tfrac{5\\pi}{6}$ y $\\tfrac{7\\pi}{6}$. Con ángulo múltiple el salto se divide: $2x = \\tfrac{\\pi}{3} + k\\pi$ da $x = \\tfrac{\\pi}{6} + \\tfrac{k\\pi}{2}$, y $3x = \\tfrac{\\pi}{2} + 2k\\pi$ da $x = \\tfrac{\\pi}{6} + \\tfrac{2k\\pi}{3}$.',
        { hint: 'Despeja primero la función y busca los ángulos entre 0 y 2π que la cumplen. El salto es el periodo: 2π para seno y coseno, π para la tangente; si adentro va 2x o 3x, ese periodo se divide entre 2 o entre 3.' }),
    ],
    'trig-46a': [
      play('pareja-opuesta', 'Lo azul ya se conoce. Toca, en orden, lo que ya se puede calcular hasta llegar a lo que se pide (en rojo): un ángulo sale de los otros dos, y la ley de senos necesita una pareja completa de lado y ángulo opuesto', {
        rounds: [
          { title: 'Con la pareja lista', items: [
            { ang: [30, 105, 45], base: [0, 10], know: ['A', 'C', 'a'], want: 'c' },
            { ang: [40, 60, 80], base: [1, 12], know: ['A', 'B', 'b'], want: 'a' }] },
          { title: 'Primero falta algo', items: [
            { ang: [50, 70, 60], base: [0, 9], know: ['A', 'B', 'a'], want: 'c' },
            { ang: [35, 100, 45], base: [2, 20], know: ['A', 'B', 'c'], want: 'b' }] },
          { title: 'Dos lados y un ángulo opuesto', items: [
            { ang: [50, 37.8, 92.2], base: [0, 10], know: ['A', 'a', 'b'], want: 'B' },
            { ang: [60, 40, 80], base: [0, 13], know: ['A', 'a', 'b'], want: 'c' }] },
        ],
      }, 'La ley de senos, $\\tfrac{a}{\\operatorname{sen} A} = \\tfrac{b}{\\operatorname{sen} B} = \\tfrac{c}{\\operatorname{sen} C}$, solo arranca con una pareja completa. Si el lado buscado no tiene su ángulo, primero se saca con $A + B + C = 180^\\circ$. Con dos lados y un ángulo opuesto (LLA) se despeja primero el seno del otro ángulo: $\\operatorname{sen} B = \\tfrac{b\\operatorname{sen} A}{a}$. En estos dos retos el lado $a$ es mayor que $b$, así que $B$ es agudo y solo hay un triángulo; si $a$ fuera menor, habría que revisar el caso ambiguo.',
        { hint: 'Busca una pareja completa: un lado y el ángulo que tiene al frente, los dos en azul. Si a lo que buscas le falta su compañero del frente, calcula primero ese compañero.' }),
    ],
    'trig-46b': [
      play('bisagra-area', 'El lado azul gira como una bisagra. El área solo depende de qué tan alto queda su punta: llévala hasta la línea punteada, toca «Marcar» y busca si hay otro ángulo que sirva. Al final, «Listo»', {
        rounds: [
          { title: 'Dos ángulos o uno', items: [{ a: 6, b: 10, area: 15 }, { a: 8, b: 8, area: 32 }] },
          { title: 'Con raíces', items: [{ a: 4, b: 6, area: 8.49, atex: '6\\sqrt2' }, { a: 10, b: 6, area: 25.98, atex: '15\\sqrt3' }] },
          { title: 'Otra pareja', items: [{ a: 8, b: 5, area: 17.32, atex: '10\\sqrt3' }, { a: 6, b: 6, area: 12.73, atex: '9\\sqrt2' }] },
        ],
      }, 'Área $= \\tfrac12 ab\\operatorname{sen} C$, y $\\operatorname{sen} C = \\operatorname{sen}(180^\\circ - C)$: un ángulo agudo y su suplemento dejan la punta a la misma altura. $\\operatorname{sen} C = \\tfrac12$: $30^\\circ$ y $150^\\circ$; $\\operatorname{sen} C = \\tfrac{\\sqrt2}{2}$: $45^\\circ$ y $135^\\circ$; $\\operatorname{sen} C = \\tfrac{\\sqrt3}{2}$: $60^\\circ$ y $120^\\circ$. Cuando el área es la mayor posible, $\\tfrac12 ab$, solo sirve $90^\\circ$.',
        { hint: 'La punta sube mientras abres el ángulo hasta 90° y después vuelve a bajar: pasa dos veces por casi todas las alturas. Si ya encontraste un ángulo, busca su reflejo al otro lado de la vertical.' }),
    ],
    'trig-151': [
      play('parientes-polares', 'El punto azul es z. Mueve el punto rojo w con las perillas de módulo y ángulo hasta el pariente de z que se pide, y toca «Fijar»', {
        rounds: [
          { title: 'Conjugado y opuesto', items: [{ r: 2, deg: 45, rel: 'conj' }, { r: 3, deg: 120, rel: 'op' }] },
          { title: 'Girar con i', items: [{ r: 2, deg: 150, rel: 'i' }, { r: 4, deg: 300, rel: 'i' }] },
          { title: 'El inverso y un repaso', items: [{ r: 2, deg: 60, rel: 'inv' }, { r: 0, deg: 210, rel: 'inv' }, { r: 1, deg: 135, rel: 'conj' }] },
        ],
      }, 'En forma polar todo se lee en el módulo y el ángulo. Conjugado: mismo módulo y ángulo opuesto ($45^\\circ \\to 315^\\circ$, $135^\\circ \\to 225^\\circ$). Opuesto: media vuelta ($120^\\circ \\to 300^\\circ$). Multiplicar por $i$: un cuarto de vuelta ($150^\\circ \\to 240^\\circ$, $300^\\circ \\to 30^\\circ$). Inverso: el módulo se invierte y el ángulo cambia de signo ($2\\,\\mathrm{cis}\\,60^\\circ \\to \\tfrac12\\,\\mathrm{cis}\\,300^\\circ$ y $\\tfrac12\\,\\mathrm{cis}\\,210^\\circ \\to 2\\,\\mathrm{cis}\\,150^\\circ$).',
        { hint: 'Pregúntate dos cosas: ¿cambia la distancia al origen? ¿Y el ángulo: se refleja en el eje real, gira un cuarto de vuelta o media vuelta? Un ángulo negativo se escribe sumándole 360°.' }),
    ],
    'trig-152': [
      play('multiplicador-oculto', 'La bandera gris se multiplicó por un número w y quedó en color. Mira cuánto giró y cuánto se estiró, y toca w en la telaraña', {
        rounds: [
          { title: 'Girar y estirar', items: [{ r: 2, deg: 90 }, { r: 1, deg: 150 }] },
          { title: 'Achicar y girar hacia atrás', items: [{ r: 0.5, deg: 0 }, { r: 1.5, deg: 300 }] },
          { title: 'Dos veces el mismo w', items: [{ r: 1, deg: 30, k: 2 }, { r: 1, deg: 90, k: 2 }] },
        ],
      }, 'Multiplicar por $w = r\\,\\mathrm{cis}\\,\\theta$ gira la figura $\\theta$ y la estira $r$ veces: $2\\,\\mathrm{cis}\\,90^\\circ$ la gira un cuarto de vuelta y la duplica; $\\tfrac12\\,\\mathrm{cis}\\,0^\\circ$ solo la achica; $1.5\\,\\mathrm{cis}\\,300^\\circ$ la gira $60^\\circ$ hacia el reloj. Multiplicar dos veces gira el doble ($w^2 = r^2\\,\\mathrm{cis}\\,2\\theta$), así que hay dos respuestas a media vuelta: $\\mathrm{cis}\\,30^\\circ$ o $\\mathrm{cis}\\,210^\\circ$, y $\\mathrm{cis}\\,90^\\circ$ o $\\mathrm{cis}\\,270^\\circ$.',
        { hint: 'Compara las dos banderas: el ángulo que giró es el de w y las veces que creció es su módulo. Si se multiplicó dos veces, el giro total es el doble del de w: parte el giro a la mitad, y no olvides que media vuelta más también sirve.' }),
    ],
    'trig-153': [
      play('hermanas-raiz', 'Ya tienes una raíz (el punto amarillo). Las demás tienen el mismo módulo y reparten la vuelta en partes iguales: toca sobre la circunferencia dónde están', {
        rounds: [
          { title: 'Tres y cuatro raíces', items: [{ n: 3, deg0: 45, step: 15 }, { n: 4, deg0: 15, step: 15 }] },
          { title: 'Seis y cinco raíces', items: [{ n: 6, deg0: 30, step: 15 }, { n: 5, deg0: 12, step: 12 }] },
          { title: 'Dos y ocho raíces', items: [{ n: 2, deg0: 255, step: 15 }, { n: 8, deg0: 15, step: 15 }] },
        ],
      }, 'Las $n$ raíces $n$-ésimas están separadas $\\tfrac{360^\\circ}{n}$: cúbicas cada $120^\\circ$ ($45^\\circ, 165^\\circ, 285^\\circ$), cuartas cada $90^\\circ$, sextas cada $60^\\circ$, quintas cada $72^\\circ$ ($12^\\circ, 84^\\circ, 156^\\circ, 228^\\circ, 300^\\circ$), cuadradas a media vuelta ($255^\\circ$ y $75^\\circ$) y octavas cada $45^\\circ$. Forman un polígono regular.',
        { hint: 'Divide la vuelta completa, 360°, entre el número de raíces: ese es el salto de una raíz a la siguiente. Súmalo una y otra vez al ángulo de la raíz que ya tienes; si te pasas de 360°, resta una vuelta.' }),
    ],
  };
})();

for (const u of COURSE_TRIG.units) for (const l of u.lessons) l.ex.push(...(TRIG_EXTRA[l.id] || []));

// ====================== Jefes finales (spec 2026-11-23-trig-jefes-y-movimiento) ======================
// Un jefe por mundo, con el juego `jefe-rueda`: cada ataque se responde marcando nudos de la rueda de ángulos.
// Ataque = [rótulo, nudos [[grados, anillo?]], por qué, opciones?].
const TRIG_BOSS = {
  ondas: { id: 'jefe-trig-ondas', title: 'El Guardián de las Ondas', name: 'el Guardián de las Ondas', kind: 'kraken',
    intro: ['Al cierre del mundo espera el **Guardián de las Ondas**. Cada ataque es un reto de ángulos, triángulos y ondas.', 'Marca en la rueda los ángulos que responden cada reto y ataca. No hay reloj: gana el que piensa.'],
    phases: [
      ['Fase 1 · Ángulos y arcos', [
        ['Marca el ángulo $\\tfrac{5\\pi}{4}$', [[225]], '$\\tfrac{5\\pi}{4} = 5 \\cdot 45^\\circ = 225^\\circ$'],
        ['Marca el coterminal de $-420^\\circ$', [[300]], '$-420^\\circ + 2 \\cdot 360^\\circ = 300^\\circ$'],
        ['Arco $s = 4\\pi$ con radio 3: marca el ángulo', [[240]], '$\\theta = \\tfrac{s}{r} = \\tfrac{4\\pi}{3}$, que son 240°', { rad: true }]]],
      ['Fase 2 · Triángulos y circunferencia', [
        ['$\\operatorname{sen}\\theta = \\tfrac12$: marca los dos ángulos', [[30], [150]], 'El seno es la altura del punto: vale ½ en 30° y en 150°'],
        ['$\\cos\\theta = -\\tfrac{\\sqrt2}{2}$: marca los dos ángulos', [[135], [225]], 'Coseno negativo: a la izquierda, con referencia 45°'],
        ['$\\tan\\theta = \\sqrt3$ con $\\operatorname{sen}\\theta < 0$', [[240]], 'Referencia 60° y seno negativo: cuadrante III']]],
      ['Fase 3 · Signos y ondas', [
        ['Referencia $60^\\circ$ en el cuadrante IV', [[300]], '$360^\\circ - 60^\\circ = 300^\\circ$'],
        ['$y = 3\\operatorname{sen} x$: marca dónde está su cresta', [[90]], 'La cresta del seno está en 90°; el 3 solo la hace más alta'],
        ['$y = \\cos 2x$ vale 1: marca todos los $x$', [[0], [180]], 'Su periodo es $\\pi$: se repite cada 180°'],
        ['$\\tan x$ no existe: marca dónde', [[90], [270]], 'Donde el coseno vale 0 están las asíntotas']]],
    ] },
  inversas: { id: 'jefe-trig-inversas', title: 'El Vigía de los Ángulos', name: 'el Vigía de los Ángulos', kind: 'faro',
    intro: ['Al cierre del mundo vigila el **Vigía de los Ángulos** desde su torre. Su luz esconde inversas, identidades, ecuaciones y triángulos.', 'Marca en la rueda todos los ángulos que responden cada reto, y solo esos. Luego ataca.'],
    phases: [
      ['Fase 1 · Inversas e identidades', [
        ['Marca el lado terminal de $\\operatorname{sen}^{-1}\\left(-\\tfrac{\\sqrt3}{2}\\right)$', [[300]], 'Su valor es −60° (el rango va de −90° a 90°): ese lado es el de 300°'],
        ['Marca el valor de $\\cos^{-1}\\left(-\\tfrac12\\right)$', [[120]], 'El coseno inverso responde entre 0° y 180°: 120°'],
        ['$\\operatorname{sen}^2\\theta = \\tfrac34$: marca los cuatro ángulos', [[60], [120], [240], [300]], 'El seno vale más o menos $\\tfrac{\\sqrt3}{2}$: referencia 60° en los cuatro cuadrantes']]],
      ['Fase 2 · Suma, doble y ecuaciones', [
        ['$\\operatorname{sen} 2\\theta = -1$: marca los $\\theta$ de una vuelta', [[135], [315]], '$2\\theta$ es 270° o 630°: la mitad da 135° y 315°'],
        ['Resuelve $2\\cos^2\\theta - \\cos\\theta - 1 = 0$', [[0], [120], [240]], 'Se factoriza: $(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0$'],
        ['Marca $\\theta$ si $\\operatorname{sen}(\\theta + 30^\\circ) = 1$', [[60]], 'El seno vale 1 en 90°: $\\theta + 30^\\circ = 90^\\circ$']]],
      ['Fase 3 · Triángulos sin ángulo recto', [
        ['En un triángulo, $\\operatorname{sen} B = \\tfrac{\\sqrt3}{2}$: marca los $B$ posibles', [[60], [120]], 'El caso ambiguo: un ángulo y su suplemento'],
        ['En un triángulo, $\\cos C = -\\tfrac12$: marca $C$', [[120]], 'Un ángulo de triángulo no pasa de 180°: solo 120°'],
        ['Área $\\tfrac12 \\cdot 4 \\cdot 6 \\operatorname{sen} C = 6$: marca los $C$', [[30], [150]], 'El seno de C vale ½: 30° y 150° dan la misma altura']]],
    ] },
  polar: { id: 'jefe-trig-polar', title: 'La Nebulosa Polar', name: 'la Nebulosa Polar', kind: 'nebulosa', rings: ['1', '2', '4', '8'],
    intro: ['Al cierre del mundo gira la **Nebulosa Polar**. Solo la detienen los complejos puestos en su lugar exacto del plano.', 'Cada anillo es un módulo (1, 2, 4 y 8) y cada radio, un ángulo. Marca los puntos pedidos y ataca.'],
    phases: [
      ['Fase 1 · Forma polar', [
        ['Marca $z = 2i$', [[90, 1]], 'Módulo 2 sobre el eje imaginario: ángulo de 90°'],
        ['Marca $z = -1 - \\sqrt3\\,i$', [[240, 1]], 'Módulo 2 y tercer cuadrante: 180° + 60°'],
        ['Marca el conjugado de $4\\,\\mathrm{cis}\\,330^\\circ$', [[30, 2]], 'El conjugado cambia el signo del ángulo: −330° es 30°']]],
      ['Fase 2 · Producto, cociente y potencia', [
        ['Marca el producto $(2\\,\\mathrm{cis}\\,60^\\circ)(4\\,\\mathrm{cis}\\,90^\\circ)$', [[150, 3]], 'Los módulos se multiplican (8) y los ángulos se suman (150°)'],
        ['Marca el cociente $\\tfrac{8\\,\\mathrm{cis}\\,30^\\circ}{2\\,\\mathrm{cis}\\,120^\\circ}$', [[270, 2]], 'Módulos: 8 ÷ 2 = 4. Ángulos: 30° − 120° = −90°, que es 270°'],
        ['Marca la potencia $(2\\,\\mathrm{cis}\\,150^\\circ)^3$', [[90, 3]], 'Módulo 2³ = 8 y ángulo 3 · 150° = 450°, que es 90°']]],
      ['Fase 3 · Raíces', [
        ['Raíces cuadradas de $4\\,\\mathrm{cis}\\,120^\\circ$', [[60, 1], [240, 1]], 'Módulo 2; ángulos 60° y media vuelta más'],
        ['Raíces cúbicas de $-8$', [[60, 1], [180, 1], [300, 1]], '−8 está en 180°: módulo 2 y una raíz cada 120°'],
        ['Raíces cuartas de $16$', [[0, 1], [90, 1], [180, 1], [270, 1]], 'Módulo 2 y una cada 90°: 2, 2i, −2 y −2i']]],
    ] },
};
for (const u of COURSE_TRIG.units) {
  const b = TRIG_BOSS[u.world];
  if (!b) continue;
  u.boss = { id: b.id, title: b.title,
    clip: { scenes: [sc(5, b.intro[0], { title: 'Jefe final' }), sc(5, b.intro[1], { steps: b.phases.map(f => f[0]) })] },
    ex: [play('jefe-rueda', `Vence ${('a ' + b.name).replace(/^a el /, 'al ')}: marca en la rueda los puntos que responden cada reto y toca «¡Atacar!»`,
      { name: b.name, kind: b.kind, rounds: b.phases.map(([title, attacks]) => ({ title, items: attacks.map(([say, targets, why, o]) => ({ say, targets, why, ...(b.rings ? { rings: b.rings } : {}), ...o })) })) },
      'Cada reto del jefe se responde con ángulos de la rueda. Algunos tienen una sola respuesta y otros varias: hay que marcarlas todas y solo esas.',
      { hint: 'Resuelve el reto antes de tocar: decide cuántas respuestas tiene y en qué cuadrantes caen. Los nudos van de 15° en 15° (o de 30° en 30° cuando hay anillos); una marca mal puesta se quita tocándola otra vez.' })] };
}
;
const COURSES = [COURSE_TRIG];
;
//#archivo js/courses/sin-escribir.js
// Sin escribir (spec 2026-11-17-sin-escribir): ningún ejercicio pide teclear un número. Cada ejercicio `num(...)` de los
// cursos se cambia aquí, al cargar, por un juego: «Arma la cuenta» (el estudiante plantea la operación con fichas y el
// juego la calcula) o «Escala la solución» (elige el paso válido en cada nivel del razonamiento). El enunciado, la
// explicación y la pista del ejercicio original se conservan.
// La tabla va por `lección#posición` (las evaluaciones: `exam-<mundo>#posición`). Si alguien mueve un ejercicio y la
// ficha deja de dar su respuesta, el cambio no se aplica (queda el ejercicio de escribir) y `tests/sin-escribir.test.js` avisa.
//   C('7 * 200000 / 100000', ['1000'])  → Arma la cuenta: una cuenta correcta y las fichas que sobran.
//   E([paso válido, falso, falso], …)   → Escala la solución: un nivel por paso; el válido va primero.

const SIN_ESCRIBIR = (() => {
  const C = (sol, traps = []) => ({ game: 'arma-la-cuenta', sol: sol.split(' '), traps });
  const E = (...levels) => ({ game: 'escala-solucion', levels });
  return {
    // ---------- Álgebra ----------
    'alg-0a#4': C('7 - 2', ['3', '1']),
    'alg-0b#3': C('2 ^ 4', ['1', '6', '8']),
    'exam-conjuntos#3': C('2 ^ 5', ['10', '4']),
    'alg-12b#4': E(['Junta 4 · 25 = 100', 'Junta 4 · 19 = 100', 'Junta 4 · 25 = 29'], ['19 · 100 = 1900', '19 · 100 = 190', '19 + 100 = 119']),
    'alg-12c#3': C('5/6 * 9/10', ['6/5']),
    'exam-numeros#6': C('2.25 - -3.5', ['3.5']),
    'alg-12#3': C('7 * 200000 / 100000', ['1000', '100']),
    'alg-12#4': C('13500 / 5', ['5600', '2']),
    'alg-13c#5': C('476000 / 1.19', ['0.19', '0.81']),
    'exam-razones#6': C('7 * 15 / 2', ['100']),
    'alg-22a#3': C('r ( 64 + 36 )', ['8', '6']),
    'alg-22b#2': C('2 + 4', ['20', '80', '5']),
    'exam-potencias#5': C('( r r 16 ) ^ 3', ['4', '12']),
    'alg-14d#3': C('6 + 2 * 6', ['12', '3']),
    'alg-4a#3': C('-5 * 3 ^ 2 + 30 * 3 + 1', ['6']),
    'alg-4a#4': C('15 * 15', ['30', '2']),
    'alg-73#3': C('ln(30) / ln(4)', ['30', '4']),
    'alg-73#4': C('ln(2) / 0.04', ['2', '4']),
    // ---------- Trigonometría ----------
    'trig-41a#2': C('180 / π', ['360', '2']),
    'trig-41b#2': C('50 * 120 * π / 180', ['360']),
    'trig-1#1': C('10 * 3/5', ['5/3', '4/5']),
    'trig-2#1': C('10 * sen(60°)', ['cos(60°)', 'tan(60°)']),
    'trig-42c#2': C('2000 / sen(30°)', ['cos(30°)', 'tan(30°)']),
    'trig-3#1': C('-12 / r ( 5 ^ 2 + 12 ^ 2 )', ['13', '17']),
    'trig-43b#2': C('360 - 315', ['180', '270']),
    'trig-44a#1': E(['La amplitud es |a|', 'La amplitud es a', 'La amplitud es 2π ÷ |a|'], ['4', '−4', 'π/2']),
    'trig-44b#1': C('π / 4', ['2', '8']),
    'trig-45#2': C('360 - 210', ['180', '30']),
    'trig-45#3': E(['sen θ = 5/6', 'cos θ = 5/6', 'tan θ = 5/6'], ['θ = sen⁻¹(5/6)', 'θ = cos⁻¹(5/6)', 'θ = tan⁻¹(5/6)'], ['θ ≈ 56.4°', 'θ ≈ 33.6°', 'θ ≈ 39.8°']),
    'trig-4#1': C('-1 * r ( 1 + 2 ^ 2 )'),
    'trig-47b#2': E(['1 − cos²x = sen²x', '1 − cos²x = −sen²x'], ['1 + cot²x = csc²x', '1 + cot²x = sec²x'], ['sen²x · csc²x = 1', 'sen²x · csc²x = sen⁴x', 'sen²x · csc²x = 0']),
    'trig-48a#1': C('3/5 * -5/13 + 4/5 * 12/13', ['-4/5', '-12/13']),
    'trig-48b#2': C('2 * 5/13 * -12/13', ['12/13']),
    'trig-49#2': E(['3x = π/4 + kπ', '3x = π/4 + kπ/2'], ['x = π/12 + kπ/3', 'x = π/12 + kπ/6'], ['k = 0, 1, 2: tres soluciones', 'k = 0 a 5: seis soluciones', 'k = 0: una solución']),
    'trig-46a#1': C('10 * sen(45°) / sen(30°)', ['cos(30°)']),
    'trig-46b#1': E(['c² = 5² + 8² − 2·5·8·cos 60°', 'c² = 5² + 8² + 2·5·8·cos 60°', 'c² = 5² + 8² − 2·5·8'], ['c² = 89 − 40 = 49', 'c² = 89 + 40 = 129', 'c² = 89 − 80 = 9'], ['c = √49 = 7', 'c = √129 ≈ 11.36', 'c = √9 = 3']),
    'trig-151#2': C('r ( 6 ^ 2 + 8 ^ 2 )', ['14']),
    'trig-151#3': C('180 + 45', ['360', '90']),
    'trig-152#3': E(['z = √2 cis 135°', 'z = √2 cis 45°', 'z = 2 cis 135°'], ['z⁴ = (√2)⁴ cis (4 · 135°)', 'z⁴ = 4 · √2 cis (135° + 4°)'], ['4 cis 540° = 4 cis 180°', '4 cis 540° = 4 cis 0°'], ['−4', '4']),
    'trig-153#3': C('90 / 3', ['8', '360', '2']),
    // ---------- Cálculo ----------
    'alg-32#4': E(['15 > 5x', '15 < 5x', '−1 > 5x'], ['x < 3', 'x > 3', 'x ≤ 3'], ['mayor entero: 2', 'mayor entero: 3', 'mayor entero: 4']),
    'alg-26c#3': C('75 - 0.4', ['2']),
    'alg-26c#4': C('7 * -2', ['2', '-7', '9', '5']),
    'alg-51#3': C('6 + 8 + r ( 6 * 6 + 8 * 8 )', ['0']),
    'alg-51#4': C('2 * -1 - 4', ['3']),
    'calc-recta#3': C('12 / 3', ['2', '-2']),
    'calc-recta#4': C('-1 / -1/4 + 1', ['1/4']),
    'alg-52#3': C('( -2 ) ^ 2 - 3 * -2'),
    'alg-52#4': C('6 / 2', ['-6', '1']),
    'calc-tipos#3': C('5 - 3', ['11', '1']),
    'calc-tipos#4': C('24 / 2 ^ 3', ['6']),
    'alg-53#3': E(['Primero g: g(1) = 1', 'Primero f: f(1) = 2'], ['Luego f(1) = 1² + 1', 'Luego g(2) = 3 · 2 − 2'], ['2', '4']),
    'alg-53#4': E(['Primero f: f(2) = 5', 'Primero g: g(2) = 4'], ['Luego g(5) = 3 · 5 − 2', 'Luego f(4) = 4² + 1'], ['13', '17']),
    'calc-tramos#3': C('6 + 1.5 * ( 6 - 2 )'),
    'calc-tramos#4': C('5 - 3', ['-5', '7']),
    'alg-61#3': C('3 * 5 - 4', ['2']),
    'alg-61#4': C('1 - 3', ['6']),
    'alg-62#3': C('( 13 + 7 ) / 4'),
    'alg-62#4': C('( 29 - 2 ) ^ 1/3'),
    'calc-1#0': C('3 * 2 + 1'),
    'calc-1#1': E(['(x − 1)(x + 1) ÷ (x − 1)', '(x − 1)² ÷ (x − 1)'], ['x + 1, con x → 1', 'x − 1, con x → 1'], ['2', '0']),
    'calc-2#0': E(['Divide todo entre x²', 'Reemplaza x por ∞ y resta'], ['3 + 1/x²', '3x² + 1'], ['3', '∞']),
    'calc-3#1': C('2 * 3', ['9']),
    'calc-4#1': C('6 * 1 + 2', ['3']),
    'calc-5#1': C('6 / 2', ['-6', '1']),
    // ---------- Física, Cálculo integral, Álgebra lineal ----------
    'fis-1#0': C('20 * 5', ['2']),
    'fis-1#1': C('2 * 6', ['0']),
    'fis-1#2': C('2 * 6 ^ 2 / 2'),
    'fis-2#2': C('r ( 2 * 20 / 10 )'),
    'fis-3#0': C('5 * 3', ['2']),
    'fis-3#2': C('10 * 9.8'),
    'fis-4#1': C('10 * sen(30°)', ['cos(30°)']),
    'fis-5#0': C('2 * 3 ^ 2 / 2'),
    'fis-5#1': C('1 * 10 * 5'),
    'fis-5#2': C('r ( 2 * 10 * 5 )'),
    'int-1#0': C('2 * 4 / 2'),
    'int-2#1': C('3 ^ 3 / 3', ['2']),
    'lin-1#1': C('r ( 3 ^ 2 + 4 ^ 2 )', ['7']),
    'lin-1#2': C('1 * 3 + 2 * 4'),
    'lin-2#1': C('2 * 3 - 1 * 1'),
  };
})();

// Cambia en los cursos cada ejercicio de escribir por su juego. Devuelve cuántos cambió y cuáles no pudo.
function sinEscribir(courses, table = SIN_ESCRIBIR) {
  const out = { done: 0, missing: [], mismatch: [], unused: new Set(Object.keys(table)) };
  const swap = (list, id) => (list || []).forEach((ex, i) => {
    if (!ex || ex.type !== 'input') return;
    const key = `${id}#${i}`, t = table[key];
    if (!t) { out.missing.push(key); return; }
    out.unused.delete(key);
    const { type, answer, tol, prefix, suffix, answerText, ...rest } = ex;
    let params;
    if (t.game === 'arma-la-cuenta') {
      const v = GAMES['arma-la-cuenta']?.evaluate(t.sol), lim = tol ?? 1e-6 * Math.max(1, Math.abs(answer));
      if (!(Math.abs(v - answer) <= lim)) { out.mismatch.push(key); return; }   // la ficha ya no es de este ejercicio: se deja como estaba
      // El juego calcula exacto: vale la cuenta de la ficha, no el redondeo que se aceptaba al escribir (con ese margen
      // pasaban cuentas falsas). La tolerancia vieja solo dice cuántos decimales mostrar.
      const round = { sol: t.sol, traps: t.traps, answer: v, tol: 1e-9 * Math.max(1, Math.abs(v)), ...(tol != null ? { digits: tol } : {}), ...(suffix ? { unit: suffix } : {}) };
      params = { rounds: [round] };
    } else params = { rounds: [{ levels: t.levels }] };
    list[i] = { ...rest, type: 'play', game: t.game, params };
    out.done++;
  });
  for (const c of courses) for (const u of c.units || []) {
    for (const l of u.lessons || []) swap(l.ex, l.id);
    if (u.exam) { const exs = u.exam.items.map(it => it.ex); swap(exs, `exam-${u.world}`); exs.forEach((ex, i) => { u.exam.items[i].ex = ex; }); }
    if (u.boss) swap(u.boss.ex, u.boss.id);
  }
  out.unused = [...out.unused];
  return out;
}
if (typeof COURSES !== 'undefined') {
  const r = sinEscribir(COURSES);
  if ((r.missing.length || r.mismatch.length) && typeof console !== 'undefined') console.warn('sin-escribir: quedan ejercicios de escribir', r.missing, r.mismatch);
}
;
//#archivo js/courses/trig-escenas.js
// Trigonometría: ejercicios con las escenas de la explicación (spec 2026-11-25-explora-algebra-trigonometria). Va después de
// sin-escribir.js: quita «arma la cuenta», «escala la solución», «ordena» y los juegos repetidos de cada lección, y pone los nuevos
// antes del juego que cierra. Los juegos están en js/games/trig-escena.js.
const TRIG_ESCENAS = (() => {
  const E = (game, q, params, explain, hint) => ({ ...play(game, q, { mira: hint, ok: 'Esa era la idea.', ...params }, explain, { hint }) });
  // Fichas: [rótulos], [buenas], [sobran]
  const C = (game, q, et, metas, sobra, explain, hint, x = {}) => E(game, q, { et, metas, fichas: [...metas, ...sobra], mira: metas.map(() => hint), trampas: {}, ...x }, explain, hint);
  const r = (metas, x = {}) => ({ metas, ...x });
  return {
    'trig-41a': [
      E('coterminal-rueda', 'Un ángulo de **−165°** termina en un punto de la rueda. Lleva el punto hasta allá.', r([195]), '$-165^\\circ + 360^\\circ = 195^\\circ$: los dos terminan en el mismo lugar.', 'El signo menos gira hacia el otro lado. ¿En qué cuadrante acaba si vas hacia abajo?'),
      E('radianes-rueda', 'Lleva el punto al ángulo de $\\tfrac{7\\pi}{6}$ radianes.', r([210]), '$\\pi$ es media vuelta: $\\tfrac{7}{6} \\cdot 180^\\circ = 210^\\circ$.', 'Un sexto de π son 30 grados. Cuenta cuántos sextos hay.'),
      C('grados-radianes', 'Pasa cada ángulo a radianes.', ['72°', '108°', '−40°'], ['2π/5', '3π/5', '−2π/9'], ['5π/2', '5π/3', '2π/9'], 'Se multiplica por $\\tfrac{\\pi}{180}$: $\\tfrac{72\\pi}{180} = \\tfrac{2\\pi}{5}$.', 'Cada ángulo es una fracción de 180. Simplifica esa fracción y ponle π.', { g: 72 }),
      C('vueltas-sobran-trig', 'A **1100°** se le quitan todas las vueltas completas que caben. ¿Cuántas son y cuántos grados quedan?', ['vueltas', 'queda'], ['3', '20'], ['2', '380', '30'], '$3 \\cdot 360 = 1080$ y sobran $20^\\circ$.', 'Cada vuelta son 360 grados. Quita todas las que quepan enteras.', { g: 360, cap: '1100°' }),
    ],
    'trig-41b': [
      E('sector-fraccion', 'Pinta el sector que es **cinco doceavos** del disco.', { ks: [['g', 0, 360, 'ángulo', 30]], v: { g: 30 }, meta: { g: 150 } }, '$\\tfrac{5}{12} \\cdot 360^\\circ = 150^\\circ$ de la vuelta.', 'Un doceavo de vuelta son 30 grados. Cuenta cuántos necesitas.'),
      E('vuelta-arco', 'Una rueda de radio 1 rueda hasta que su arco mide $\\tfrac{4\\pi}{3}$. Lleva el punto al ángulo que giró.', r([240]), 'Con radio 1 el arco es el ángulo: $\\tfrac{4\\pi}{3} = 240^\\circ$.', 'Con radio 1, el arco y el ángulo en radianes miden lo mismo.'),
      C('arco-cuenta', 'Un péndulo de 60 cm barre **30°**. Pon el ángulo en radianes y el arco en centímetros.', ['radianes', 'arco'], ['π/6', '10π'], ['π/3', '1800', '20π'], '$s = r\\theta = 60 \\cdot \\tfrac{\\pi}{6} = 10\\pi$.', 'Primero pasa los grados a radianes; luego, radio por ángulo.', { g: 30, cap: '30°' }),
      C('velocidad-cuenta', 'Una rueda de 2 m de radio da **3 vueltas** por minuto. Pon cuántos radianes y cuántos metros por minuto recorre el borde.', ['rad/min', 'm/min'], ['6π', '12π'], ['3π', '6', '24π'], 'Cada vuelta son $2\\pi$: $\\omega = 6\\pi$ y $v = r\\omega = 12\\pi$.', 'Cada vuelta tiene dos pi radianes; la velocidad del borde es radio por eso.', { g: 360, cap: '3 vueltas' }),
    ],
    'trig-1': [
      E('catetos-razon', 'Mueve los catetos hasta que la **tangente** de θ sea $\\tfrac{4}{7}$.', { ks: [['x', 2, 12, 'adyacente'], ['y', 2, 8, 'opuesto']], v: { x: 4, y: 4 }, meta: { x: 7, y: 4 } }, 'Tangente es opuesto sobre adyacente: 4 sobre 7.', 'La tangente compara el cateto de enfrente con el de al lado, en ese orden.'),
      C('lados-nombra', 'Triángulo de lados 20, 21 y 29. Desde θ, el opuesto es el **20**. Pon los otros.', ['adyacente', 'hipotenusa'], ['21', '29'], ['20', '41'], 'La hipotenusa es el lado más largo y el adyacente, el cateto que queda.', '¿Cuál lado mira al ángulo recto? El otro cateto está al lado de θ.', { t: { co: '20' } }),
      C('razones-tres', 'Opuesto 33, adyacente 56, hipotenusa 65. Pon cada razón de θ.', ['sen', 'cos', 'tan'], ['33/65', '56/65', '33/56'], ['65/33', '56/33'], 'SOH, CAH y TOA: cada razón con sus dos lados.', 'Seno y coseno llevan abajo la hipotenusa. La tangente no la usa.', { t: { co: '33', ca: '56', hi: '65' } }),
      E('escalera-apoya', 'La altura a la que llega una escalera es la **mitad** de su largo. Inclínala.', { ks: [['g', 15, 75, 'ángulo con el piso', 15]], v: { g: 75 }, meta: { g: 30 } }, '$\\operatorname{sen}30^\\circ = \\tfrac12$: la altura es la mitad de la hipotenusa.', 'Altura sobre escalera es el seno. ¿De qué ángulo notable el seno es un medio?'),
    ],
    'trig-2': [
      E('notables-rueda', 'Marca los **dos** ángulos del primer cuadrante con $\\operatorname{sen} = \\tfrac{\\sqrt2}{2}$ y con $\\operatorname{sen} = \\tfrac{\\sqrt3}{2}$.', r([45, 60], { ini: [15, 75] }), 'El de 45° viene del medio cuadrado y el de 60°, del medio equilátero.', 'Uno sale de partir un cuadrado y otro, de partir un triángulo equilátero.'),
      C('recta-notables', 'El triángulo de **60°** tiene adyacente 5. Pon el opuesto y la hipotenusa.', ['opuesto', 'hipotenusa'], ['5√3', '10'], ['5√2', '10√3', '5'], 'En 30–60 los lados son 1, √3 y 2: aquí, por 5.', 'Frente a 60° está la raíz de tres veces el lado corto; la hipotenusa es su doble.', { t: { a: '60°', ca: '5', b: 64, h: 110 } }),
      C('recta-mitad', 'La diagonal de una cancha cuadrada mide **14√2** m. Pon el lado y el perímetro.', ['lado', 'perímetro'], ['14', '56'], ['28', '14√2', '196'], 'La diagonal es lado por √2: el lado mide 14.', 'La diagonal de un cuadrado es el lado por raíz de dos.', { t: { a: '45°', hi: '14√2', b: 110, h: 110 } }),
      E('mirador', 'Desde **50 m**, la altura de una torre es justo de 50 m. Inclina la mirada.', { d: 50, ks: [['g', 15, 60, 'elevación', 15]], v: { g: 15 }, meta: { g: 45 } }, '$\\tan 45^\\circ = 1$: altura y distancia iguales.', 'Altura sobre distancia da 1. ¿De qué ángulo notable es la tangente 1?'),
    ],
    'trig-42c': [
      C('seis-razones', 'Opuesto 5, adyacente 12, hipotenusa 13. Pon las recíprocas.', ['csc', 'sec', 'cot'], ['13/5', '13/12', '12/5'], ['5/13', '5/12'], 'Son seno, coseno y tangente dados vuelta.', 'Cosecante voltea al seno; secante, al coseno; cotangente, a la tangente.', { t: { co: '5', ca: '12', hi: '13' } }),
      C('de-una-todas', 'θ es agudo y $\\cot\\theta = \\tfrac{45}{28}$. Pon la hipotenusa y el seno.', ['hipotenusa', 'sen'], ['53', '28/53'], ['73', '45/53', '53/28'], 'Adyacente 45 y opuesto 28: $\\sqrt{2025 + 784} = 53$.', 'La cotangente es adyacente sobre opuesto. Completa con Pitágoras.', { t: { ca: '45', co: '28' } }),
      C('depresion-faro', 'Desde una torre de 60 m se ve un auto con depresión de **45°**; otro, con **30°**. Pon la distancia de cada uno a la base.', ['a 45°', 'a 30°'], ['60', '60√3'], ['30', '20√3', '120'], 'Distancia es altura entre tangente: $\\tfrac{60}{1}$ y $\\tfrac{60}{\\sqrt3/3} = 60\\sqrt3$.', 'La depresión es igual al ángulo en el auto. Altura sobre distancia es su tangente.', { t: { co: '60' } }),
    ],
    'trig-3': [
      E('punto-unidad', 'Lleva el punto a donde está $\\left(\\tfrac12, -\\tfrac{\\sqrt3}{2}\\right)$.', r([300]), 'Coseno $\\tfrac12$ y seno negativo: $300^\\circ$.', 'Derecha y abajo. ¿Qué ángulo notable tiene coseno un medio?'),
      E('gemelos-seno', 'Marca los **dos** ángulos cuya altura es la línea punteada: $\\operatorname{sen}\\theta = -\\tfrac12$.', r([210, 330], { linea: ['y', -0.5] }), 'Referencia 30° por debajo del eje: 210° y 330°.', 'Los dos puntos están a la misma altura, uno a cada lado.'),
      C('valores-eje', 'Pon el valor en los ejes.', ['cos 270°', 'sen 450°', 'tan 360°'], ['0', '1', '0'], ['−1', 'no existe'], 'Los puntos son (0, −1), (0, 1) y (1, 0).', 'Quita vueltas. La x es el coseno; la altura, el seno; la tangente los divide.', { gs: [270, 90] }),
      E('gemelos-coseno', 'Marca los **dos** ángulos sobre la línea vertical: $\\cos\\theta = \\tfrac{\\sqrt2}{2}$.', r([45, 315], { linea: ['x', 0.707], ini: [90, 180] }), 'Mismo coseno: un ángulo y su espejo de abajo.', 'El espejo sobre el eje horizontal conserva x.'),
    ],
    'trig-43b': [
      E('cuadrante-referencia', 'Lleva el punto al ángulo del **cuarto cuadrante** con referencia **60°**.', r([300]), '$360^\\circ - 60^\\circ = 300^\\circ$.', 'Desde el eje derecho, baja lo que diga la referencia.'),
      C('signo-valor', 'Pon cada valor con su signo.', ['cos 150°', 'sen 225°', 'tan 300°'], ['−√3/2', '−√2/2', '−√3'], ['√3/2', '√3', '√2/2'], 'Referencias 30°, 45° y 60° con el signo del cuadrante.', 'Halla la referencia y después mira si ese lado es positivo en el cuadrante.', { gs: [150, 225, 300] }),
      C('referencia-valor', '$\\tan\\theta = \\tfrac{8}{15}$ y θ está en el **tercer** cuadrante. Pon sen y cos.', ['sen', 'cos'], ['−8/17', '−15/17'], ['8/17', '15/17', '−8/15'], 'Hipotenusa 17; en el tercero, los dos negativos.', 'Arma el triángulo con Pitágoras y luego mira los signos del tercer cuadrante.', { gs: [208] }),
    ],
    'trig-44a': [
      E('ola-amplitud', 'Ajusta la ola para que toque justo las **dos líneas** y empiece **subiendo**.', { franja: [3, -3], ks: [['A', -4, 4, 'A']], v: { A: 1 }, meta: { A: 3 } }, 'Va de −3 a 3: amplitud 3, y empieza subiendo con signo positivo.', 'La amplitud es lo que se aleja del centro. Un signo menos la voltearía.'),
      E('ola-centro', 'Lleva la ola hasta que quede entre **las dos líneas** (arriba 1, abajo −3).', { franja: [1, -3], ks: [['A', 1, 3, 'amplitud'], ['k', -2, 2, 'centro']], v: { A: 1, k: 0 }, meta: { A: 2, k: -1 } }, 'Centro $\\tfrac{1 - 3}{2} = -1$ y amplitud $1 - (-1) = 2$.', 'El centro es el promedio de los extremos; la amplitud, de ahí hasta el tope.'),
      C('lee-ola', 'Lee la ola del dibujo: pon su máximo, su mínimo y su amplitud.', ['máximo', 'mínimo', 'amplitud'], ['−1', '−3', '1'], ['−2', '2', '3'], 'Se mueve alrededor de −2 y se aleja 1: de −3 a −1.', 'Mira el punto más alto y el más bajo; la amplitud es la mitad de lo que los separa. Cada raya vale 1.', { o: { A: 1, k: -2 } }),
      C('ficha-ola', 'La ola $y = -2\\operatorname{sen}x - 1$ está dibujada. Pon su amplitud, su centro y su máximo.', ['amplitud', 'centro', 'máximo'], ['2', '−1', '1'], ['−2', '3', '−3'], 'La amplitud es $|{-2}| = 2$; el máximo, $-1 + 2 = 1$.', 'La amplitud nunca es negativa. Al centro se le suma para hallar el máximo.', { o: { A: -2, k: -1 } }),
    ],
    'trig-44b': [
      E('ola-periodo', 'Haz que la ola coincida con la **sombra**: mueve ω.', { sombra: 1, ks: [['w', 0.5, 3, 'ω', 0.5]], v: { A: 2, w: 1 }, meta: { w: 1.5 } }, 'En 4π caben tres ciclos: cada uno mide $\\tfrac{4\\pi}{3}$ y $\\omega = 1.5$.', 'Cuenta cuántos ciclos completos hace la sombra en el cuadro, que mide 4π.'),
      E('ola-desfase', 'La sombra es la misma ola **corrida**. Mueve cuánto: cada paso es un cuarto de π, cerca de 0.79.', { sombra: 1, ks: [['f', 0, 3.1415926, 'corrimiento', 0.78539815]], v: { A: 2, w: 1, f: 0 }, meta: { f: 2.356 } }, 'Se corrió $\\tfrac{3\\pi}{4}$ hacia la derecha.', 'Mira dónde empieza a subir la sombra y llévala hasta allí.'),
      C('lee-periodo', 'Lee la ola: pon el periodo, ω y la amplitud. Cada columna mide π/2.', ['periodo', 'ω', 'amplitud'], ['3π', '2/3', '3'], ['2π', '3/2', '6'], 'Un ciclo ocupa seis columnas: 3π, y $\\omega = \\tfrac{2\\pi}{3\\pi} = \\tfrac23$.', 'Mide una ola completa en columnas y divide 2π entre ese largo.', { o: { A: 3, w: 2 / 3 } }),
      C('ficha-desfase', '$y = 2\\operatorname{sen}(3x - \\pi)$ se escribe $2\\operatorname{sen}\\,3(x - \\square)$. Pon el desfase y el periodo.', ['desfase', 'periodo'], ['π/3', '2π/3'], ['π', '3π', '6π'], 'Se saca factor 3: $3(x - \\tfrac{\\pi}{3})$; y $T = \\tfrac{2\\pi}{3}$.', 'Saca el 3 de los dos términos antes de leer el desfase.', { o: { A: 2, w: 3, f: 1.047 } }),
    ],
    'trig-45': [
      E('arco-inverso', 'Lleva el punto a $\\arccos\\left(-\\tfrac{\\sqrt3}{2}\\right)$.', r([150]), 'El arcocoseno responde entre 0° y 180°: 150°.', 'La respuesta tiene que estar en la mitad de arriba.'),
      C('rango-inversa', 'Pon cada ángulo, en su ventana.', ['arcsen(√3/2)', 'arctan(−1)', 'arccos 0'], ['60°', '−45°', '90°'], ['120°', '135°', '0°'], 'arcsen y arctan van de −90° a 90°; arccos, de 0° a 180°.', 'Pregunta de qué ángulo es ese valor y escoge el de la ventana.', { cap: '¿de qué ángulo?' }),
      C('triangulo-inversa', '¿Cuánto valen $\\cos(\\operatorname{arcsen}\\tfrac{20}{29})$ y $\\tan(\\operatorname{arcsen}\\tfrac{20}{29})$?', ['cos', 'tan'], ['21/29', '20/21'], ['29/21', '21/20', '20/29'], 'El ángulo tiene opuesto 20 e hipotenusa 29: adyacente 21.', 'Dibuja el triángulo de ese ángulo y completa con Pitágoras.', { t: { co: '20', hi: '29' } }),
      C('deshace-inversa', 'Deshacer solo funciona dentro de la ventana. Pon cada resultado.', ['arcsen(sen 70°)', 'arcsen(sen 110°)', 'arccos(cos 200°)'], ['70°', '70°', '160°'], ['110°', '200°', '−20°'], '110° tiene el mismo seno que 70°, y 200° el mismo coseno que 160°.', 'Si el ángulo está fuera de la ventana, busca el gemelo que sí está.', { cap: 'deshacer' }),
    ],
    'trig-4': [
      E('pitagoras-uno', '$\\cos^2\\theta$ vale **0.28**. Mueve $\\operatorname{sen}^2\\theta$ (en centésimas) hasta que se cumpla Pitágoras.', { cs: 28, ks: [['s', 0, 100, 'centésimas', 4]], v: { s: 0 }, meta: { s: 72 } }, '$0.72 + 0.28 = 1$: juntos siempre hacen uno.', 'Los dos cuadrados juntos tienen que completar 1.'),
      E('secante-barra', '$\\tan^2\\theta = 6$. Mueve $\\sec^2\\theta$ hasta que sea la suma correcta.', { t: 6, ks: [['s', 1, 10, 'sec²']], v: { s: 1 }, meta: { s: 7 } }, '$\\sec^2\\theta = 1 + \\tan^2\\theta = 7$.', 'La secante al cuadrado es la tangente al cuadrado y algo más.'),
      E('negativo-espejo', 'El punto de **150°** tiene un espejo: lleva el punto a **−150°**.', r([210]), 'El ángulo negativo es el espejo de abajo: termina donde $-150^\\circ + 360^\\circ = 210^\\circ$.', 'Girar al revés refleja sobre el eje horizontal.'),
      C('par-impar', '$\\cos\\theta = \\tfrac{5}{13}$ y $\\operatorname{sen}\\theta = \\tfrac{12}{13}$. Pon los valores en −θ.', ['cos(−θ)', 'sen(−θ)', 'tan(−θ)'], ['5/13', '−12/13', '−12/5'], ['−5/13', '12/13', '12/5'], 'El coseno es par; seno y tangente, impares.', 'El espejo de abajo conserva x y cambia el signo de y.', { gs: [67, 293] }),
    ],
    'trig-47b': [
      C('simplifica-senos', 'Pasa todo a seno y coseno y simplifica.', ['cot θ · sen θ', 'cos θ · csc θ'], ['cos θ', 'cot θ'], ['sen θ', '1', 'tan θ'], '$\\tfrac{\\cos}{\\operatorname{sen}}\\operatorname{sen} = \\cos$ y $\\cos \\cdot \\tfrac{1}{\\operatorname{sen}} = \\cot$.', 'Escribe cada una con seno y coseno; después cancela o reconoce el cociente.', { cap: 'todo en sen y cos' }),
      C('demuestra-pasos', '$\\csc\\theta - \\operatorname{sen}\\theta$ con denominador sen θ: pon lo de arriba y el resultado.', ['arriba', 'resultado'], ['cos²θ', 'cos θ · cot θ'], ['1', 'sen²θ', 'tan θ'], '$\\tfrac{1 - \\operatorname{sen}^2}{\\operatorname{sen}} = \\tfrac{\\cos^2}{\\operatorname{sen}}$.', 'Uno menos seno al cuadrado es una identidad conocida.', { cap: 'csc θ − sen θ' }),
      C('conjugado-trig', '$\\tfrac{1}{1 - \\cos\\theta}$ por su conjugado: pon arriba y abajo.', ['arriba', 'abajo'], ['1 + cos θ', 'sen²θ'], ['1 − cos θ', 'cos²θ', '1'], '$(1 - \\cos)(1 + \\cos) = 1 - \\cos^2 = \\operatorname{sen}^2$.', 'El conjugado tiene el signo contrario; abajo queda una diferencia de cuadrados.', { cap: '1 / (1 − cos θ)' }),
      C('reemplaza-identidad', 'Con $\\operatorname{sen}^2\\theta = \\tfrac{1}{4}$, pon el valor de cada una.', ['cos²θ', 'csc²θ', 'cot²θ'], ['3/4', '4', '3'], ['1/4', '1/3', '2'], '$1 - \\tfrac14$, $\\tfrac{1}{1/4}$ y $4 - 1$.', 'Usa Pitágoras, la recíproca y después csc² menos 1.', { cap: 'sen²θ = 1/4' }),
    ],
    'trig-48a': [
      E('suma-angulos', 'El primer ángulo es de **90°**. Agrega el que hace falta para llegar a **135°**.', { a: 90, ks: [['b', 0, 90, 'segundo ángulo', 15]], v: { b: 0 }, meta: { b: 45 } }, '$135^\\circ = 90^\\circ + 45^\\circ$: dos conocidos.', 'Resta para saber cuánto falta: debe salir un ángulo notable.'),
      E('resta-angulos', 'Quita a **60°** el ángulo notable que deja **15°**.', { a: 60, ks: [['b', 0, 60, 'se quita', 15]], v: { b: 0 }, meta: { b: 45 } }, '$15^\\circ = 60^\\circ - 45^\\circ$.', 'Piensa cuánto hay entre 60 y 15.'),
      C('suma-formula', '$\\operatorname{sen}15^\\circ = \\operatorname{sen}(45^\\circ - 30^\\circ)$: pon los dos productos que se restan.', ['sen·cos', 'cos·sen'], ['√6/4', '√2/4'], ['1/2', '√3/2', '√8/4'], '$\\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} - \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\tfrac{\\sqrt6 - \\sqrt2}{4}$.', 'El seno cruza: seno por coseno, y coseno por seno.', { ops: ['−'], cap: 'sen(45° − 30°)' }),
      C('suma-tangente', '$\\tan a = \\tfrac12$ y $\\tan b = \\tfrac13$. Pon arriba, abajo y $\\tan(a + b)$.', ['arriba', 'abajo', 'resultado'], ['5/6', '5/6', '1'], ['1/6', '7/6', '2/5'], '$\\tfrac12 + \\tfrac13 = \\tfrac56$ y $1 - \\tfrac16 = \\tfrac56$: el cociente es 1.', 'Arriba la suma; abajo, uno menos el producto.', { cap: 'tan(a + b)' }),
    ],
    'trig-48b': [
      E('doble-vuelta', 'El punto está en **75°**. Llévalo al **doble** de ese ángulo.', r([150], { ini: [75] }), '$2 \\cdot 75^\\circ = 150^\\circ$: cambió de cuadrante.', 'Suma el ángulo consigo mismo.'),
      E('mitad-angulo', 'El radio amarillo está en **210°**. Pon el otro en la **mitad** de ese ángulo.', { g: 210, ks: [['m', 0, 180, 'mitad', 15]], v: { m: 0 }, meta: { m: 105 } }, 'La mitad de 210° es 105°, en el segundo cuadrante.', 'La mitad de un ángulo del tercer cuadrante no está en el tercero.'),
      C('doble-cuenta', '$\\cos a = \\tfrac{8}{17}$, a agudo. Pon sen a, sen 2a y cos 2a.', ['sen a', 'sen 2a', 'cos 2a'], ['15/17', '240/289', '−161/289'], ['161/289', '30/17', '120/289'], '$2 \\cdot \\tfrac{15}{17} \\cdot \\tfrac{8}{17}$ y $\\tfrac{64 - 225}{289}$.', 'El doble del producto; y coseno al cuadrado menos seno al cuadrado.', { cap: 'cos a = 8/17' }),
      C('mitad-cuenta', '$\\cos 2a = -\\tfrac{1}{9}$, a agudo. Pon sen²a, cos²a y tan²a.', ['sen²a', 'cos²a', 'tan²a'], ['5/9', '4/9', '5/4'], ['1/9', '10/9', '4/5'], '$\\tfrac{1 + 1/9}{2} = \\tfrac59$ y $\\tfrac{1 - 1/9}{2} = \\tfrac49$.', 'Seno al cuadrado lleva uno menos; coseno al cuadrado, uno más; y la mitad.', { cap: 'cos 2a = −1/9' }),
    ],
    'trig-49': [
      E('corta-ola', 'Mueve la recta hasta que haya **una sola** solución por ciclo y esté **abajo**.', { ks: [['h', -1.5, 1.5, 'altura', 0.5]], v: { h: 0 }, meta: { h: -1 } }, '$\\operatorname{sen}x = -1$ toca solo el valle de cada ciclo.', 'La recta debe rozar la ola sin cruzarla, en la parte baja.'),
      E('pareja-ecuacion', 'Marca las **dos** soluciones de $2\\cos x + \\sqrt3 = 0$ en una vuelta.', r([150, 210]), '$\\cos x = -\\tfrac{\\sqrt3}{2}$: referencia 30° a la izquierda.', 'Despeja el coseno y mira de qué lado de la rueda es negativo.'),
      C('despeja-trig', '$4\\operatorname{sen}^2x - 3 = 0$: pon sen²x, la referencia y cuántas soluciones hay en una vuelta.', ['sen²x', 'referencia', 'cuántas'], ['3/4', '60°', '4'], ['2', '30°', '4/3'], '$\\operatorname{sen}x = \\pm\\tfrac{\\sqrt3}{2}$: una por cuadrante.', 'El cuadrado permite dos signos: piensa en los cuatro cuadrantes.', { cap: '4 sen²x − 3 = 0' }),
      C('factoriza-trig', '$2\\cos^2x + \\cos x = 0$: pon los dos valores de cos x, el mayor primero.', ['uno', 'otro'], ['0', '−1/2'], ['1/2', '1', '−2'], '$\\cos x(2\\cos x + 1) = 0$.', 'Saca factor común: cada factor puede ser cero.', { cap: '2 cos²x + cos x = 0' }),
    ],
    'trig-46a': [
      E('angulo-tercero', 'En un triángulo, A = 47° y B = 68°. Mueve C hasta completar.', { A: 47, B: 68, ks: [['C', 20, 100, 'C (grados)', 5]], v: { C: 20 }, meta: { C: 65 } }, '$180 - 47 - 68 = 65$.', 'Los tres ángulos juntos llenan 180 grados.'),
      E('cuelga-lado', 'Con A = 30° y b = 12, mueve a hasta que haya **un triángulo rectángulo**.', { b: 12, ks: [['a', 3, 14, 'lado a']], v: { a: 3 }, meta: { a: 6 } }, 'La altura es $12\\operatorname{sen}30^\\circ = 6$: el lado cae derecho.', 'El lado que cuelga debe medir justo la altura: b por el seno de 30°.'),
      C('senos-ley', 'A = 45°, B = 60° y a = 4. Pon C y b.', ['C', 'b'], ['75°', '2√6'], ['105°', '4√3', '2√3'], '$b = \\tfrac{4\\operatorname{sen}60^\\circ}{\\operatorname{sen}45^\\circ} = 4\\cdot\\tfrac{\\sqrt3}{\\sqrt2} = 2\\sqrt6$.', 'Primero el ángulo que falta; luego, lado sobre seno de su opuesto.', { a: '4', b: 'b' }),
      C('senos-pareja', '¿Con qué ley se empieza? Datos: **a, B, C**; **a, b, c**; **b, c, A**.', ['a, B, C', 'a, b, c', 'b, c, A'], ['senos', 'cosenos', 'cosenos'], ['ninguna', 'senos'], 'Con dos ángulos sale el tercero y hay pareja; en las otras no hay ángulo opuesto conocido.', 'Busca si puedes tener un lado y su ángulo opuesto.', { a: 'a', b: 'b', c: 'c' }),
    ],
    'trig-46b': [
      E('abre-bisagra', 'Lados 6 y 6. Abre el ángulo hasta que el tercer lado mida también **6**.', { a: 6, b: 6, ks: [['g', 15, 150, 'ángulo', 15]], v: { g: 15 }, meta: { g: 60 } }, 'Tres lados iguales: cada ángulo mide 60°.', '¿Qué triángulo tiene los tres lados iguales? ¿Cuánto miden sus ángulos?'),
      E('area-bisagra', 'Lados 5 y 8. Abre el ángulo, **más de 90°**, para que el área sea la **misma que con 45°**.', { a: 5, b: 8, ks: [['g', 30, 165, 'ángulo', 15]], v: { g: 45 }, meta: { g: 135 } }, '$\\operatorname{sen}135^\\circ = \\operatorname{sen}45^\\circ$: la misma altura.', 'Busca el ángulo obtuso que tiene el mismo seno.'),
      C('cosenos-ley', 'Lados 7 y 8 con **120°** entre ellos. Pon $-2ab\\cos C$, c² y c.', ['corrección', 'c²', 'c'], ['56', '169', '13'], ['−56', '57', '113'], '$49 + 64 + 56 = 169$: el ángulo obtuso agrega.', 'El coseno de 120° es menos un medio: la corrección suma.', { a: '7', b: '8', c: 'c' }),
      C('cosenos-angulo', 'Lados 3, 5 y 7. Para el ángulo opuesto a **7**, pon a² + b² − c², 2ab y el coseno.', ['a²+b²−c²', '2ab', 'cos'], ['−15', '30', '−1/2'], ['15', '1/2', '83'], '$9 + 25 - 49 = -15$ y $-\\tfrac{15}{30} = -\\tfrac12$.', 'El lado que se resta es el opuesto al ángulo buscado.', { a: '3', b: '5', c: '7' }),
      C('area-senos', 'Lados 6 y 10 con **30°** entre ellos. Pon la altura sobre el 10 y el área.', ['altura', 'área'], ['3', '15'], ['6', '30', '5'], 'Altura $6\\operatorname{sen}30^\\circ = 3$; área $\\tfrac12\\cdot10\\cdot3$.', 'La altura es un lado por el seno; el área, media base por altura.', { an: 30, a: '6', c: '10' }),
    ],
    'trig-151': [
      E('argumento-plano', 'Lleva el radio a la dirección del número $-1 - i$.', r([225]), 'Está en el tercer cuadrante, a 45° del eje: 225°.', 'Izquierda y abajo por igual. ¿Cuánto se pasó de media vuelta?'),
      E('polar-flecha', 'Lleva la flecha hasta el punto amarillo, $-4i$: pon módulo y ángulo.', { pto: [0, -4], ks: [['r', 1, 5, 'módulo'], ['g', 0, 330, 'ángulo', 30]], v: { r: 2, g: 30 }, meta: { r: 4, g: 270 } }, '$-4i = 4\\operatorname{cis}270^\\circ$.', 'El módulo es la distancia al centro; el ángulo se cuenta desde la derecha.'),
      C('componentes-polar', '$10\\operatorname{cis}150^\\circ$: pon la parte real y la imaginaria.', ['real', 'imaginaria'], ['−5√3', '5'], ['5√3', '−5', '10'], '$10\\cos150^\\circ = -5\\sqrt3$ y $10\\operatorname{sen}150^\\circ = 5$.', 'Segundo cuadrante: la parte real es negativa. Referencia 30°.', { t: { a: '30°', hi: '10' } }),
      C('modulo-argumento', '$z = 3 - 3\\sqrt3\\,i$: pon el módulo y el argumento entre 0° y 360°.', ['módulo', 'argumento'], ['6', '300°'], ['36', '60°', '240°'], '$\\sqrt{9 + 27} = 6$; cuarto cuadrante con referencia 60°.', 'Pitágoras para el módulo; dibuja el cuadrante antes de decir el ángulo.', { cap: '3 − 3√3 i' }),
    ],
    'trig-152': [
      E('producto-polar', 'z (amarillo) es $2\\operatorname{cis}30^\\circ$. Lleva la flecha a $z \\cdot 2\\operatorname{cis}120^\\circ$.', { z: [2, 30], ks: [['r', 1, 5, 'módulo'], ['g', 0, 330, 'ángulo', 30]], v: { r: 1, g: 0 }, meta: { r: 4, g: 150 } }, 'Módulos: $2 \\cdot 2 = 4$. Ángulos: $30^\\circ + 120^\\circ$.', 'Los módulos se multiplican y los ángulos se suman.'),
      E('cociente-polar', 'z es $4\\operatorname{cis}210^\\circ$. Lleva la flecha a $z \\div 2\\operatorname{cis}60^\\circ$.', { z: [4, 210], ks: [['r', 1, 5, 'módulo'], ['g', 0, 330, 'ángulo', 30]], v: { r: 1, g: 0 }, meta: { r: 2, g: 150 } }, 'Módulos: $4 \\div 2 = 2$. Ángulos: $210^\\circ - 60^\\circ$.', 'Dividir hace lo contrario de multiplicar.'),
      E('demoivre-rueda', 'w tiene módulo 1 y ángulo **75°**. Lleva el punto a $w^4$.', r([300], { ini: [75] }), '$4 \\cdot 75^\\circ = 300^\\circ$.', 'Elevar repite el giro tantas veces como diga el exponente.'),
      C('potencia-polar', '$(\\sqrt3 + i)^3$: pon el módulo, el ángulo y el resultado.', ['módulo', 'ángulo', 'resultado'], ['8', '90°', '8i'], ['2', '30°', '−8'], '$2\\operatorname{cis}30^\\circ$ al cubo es $8\\operatorname{cis}90^\\circ = 8i$.', 'Pasa a polar; el módulo al cubo y tres veces el ángulo.', { cap: '(√3 + i)³' }),
    ],
    'trig-153': [
      E('raiz-primera', 'Lleva el punto a la primera raíz **cuarta** de $\\operatorname{cis}240^\\circ$.', r([60]), '$240^\\circ \\div 4 = 60^\\circ$.', 'La raíz parte el ángulo en tantas partes como el índice.'),
      E('raices-opuestas', 'Marca las **dos** raíces cuadradas de $\\operatorname{cis}150^\\circ$.', r([75, 255], { ini: [15, 120] }), 'La mitad de 150° y media vuelta más.', 'Una es la mitad del ángulo; la otra está enfrente.'),
      E('petalos', 'Arma las raíces **sextas** de un número cuya primera raíz está en **40°**.', { ks: [['n', 2, 8, 'cuántas raíces'], ['a', 0, 60, 'primera', 10]], v: { n: 2, a: 0 }, meta: { n: 6, a: 40 } }, 'Seis raíces, cada $60^\\circ$, empezando en $40^\\circ$.', 'El índice dice cuántas son; la primera ya la conoces.'),
      C('raices-ordenadas', 'Raíces cúbicas de $8\\operatorname{cis}90^\\circ$: pon el módulo y los tres ángulos en orden.', ['módulo', '1.ª', '2.ª', '3.ª'], ['2', '30°', '150°', '270°'], ['8', '90°', '120°'], '$90 \\div 3 = 30$ y luego cada $120^\\circ$.', 'Parte el ángulo en tres y después suma un tercio de vuelta.', { cap: 'w³ = 8 cis 90°' }),
    ],
  };
})();
{
  const FUERA = ['arma-la-cuenta', 'escala-solucion', 'ordena-terminos', 'une-parejas'];
  for (const l of COURSE_TRIG.units.flatMap(u => u.lessons)) {
    const vistos = new Set(), fin = l.ex.at(-1), base = l.ex.slice(0, -1).filter(e => !FUERA.includes(e.game) && e.type === 'play' && e.game !== fin.game && !vistos.has(e.game) && vistos.add(e.game));
    l.ex = [...base, ...(TRIG_ESCENAS[l.id] || []), fin];
  }
}
;
ZUKA_DATOS(COURSES);
})();
ZUKA_EXTRA(JSON.parse('{"GYM_RETOS":[{"id":"gym-m-ondas-1","after":["trig-41a","trig-41b"],"level":2,"title":"La rueda del molino","strategy":"Radianes para todo","problem":"Un aspa de 9 m gira −210°: ¿dónde queda? ¿Y qué arco recorre si gira 80°?","answer":"Queda en 150°; con 80° recorre 4π m.","wrap":"En radianes, arco es radio por ángulo.","steps":[{"title":"Dónde queda","coach":"Quita vueltas hasta quedar en una sola.","ex":{"type":"play","game":"coterminal-rueda","q":"El aspa giró **−210°**. Lleva el punto a donde quedó.","params":{"mira":"Gira en el sentido del reloj.","ok":"Esa era la posición.","metas":[150]},"explain":"$-210^\\\\circ + 360^\\\\circ = 150^\\\\circ$.","hint":"Gira en el sentido del reloj."},"hints":["Gira en el sentido del reloj.","Suma una vuelta completa."],"note":"−210° + una vuelta = 150°"},{"title":"El arco","coach":"Primero radianes; luego radio por ángulo.","ex":{"type":"play","game":"arco-cuenta","q":"Un aspa de **9 m** gira **80°**. Pon el ángulo en radianes y el arco.","params":{"mira":["Simplifica 80 sobre 180.","Simplifica 80 sobre 180."],"trampas":{},"ok":"Así se arma.","fichas":["4π/9","4π","9π/4","720","8π"],"et":["radianes","arco"],"metas":["4π/9","4π"],"sobra":["9π/4","720","8π"],"g":80,"cap":"80°"},"explain":"$\\\\tfrac{80\\\\pi}{180} = \\\\tfrac{4\\\\pi}{9}$ y $9 \\\\cdot \\\\tfrac{4\\\\pi}{9} = 4\\\\pi$.","hint":"Simplifica 80 sobre 180."},"hints":["Simplifica 80 sobre 180.","Multiplica por el radio."],"note":"9 · 4π/9 = 4π"}]},{"id":"gym-m-ondas-2","after":["trig-3","trig-43b"],"level":3,"title":"Espejos de la rueda","strategy":"Referencia y signo","problem":"Encuentra parejas de ángulos y valores exactos.","answer":"240° y 300°; √2/2, 1/2 y −√3/3.","wrap":"Referencia para el valor, cuadrante para el signo.","steps":[{"title":"Las parejas","coach":"Misma altura, uno a cada lado.","ex":{"type":"play","game":"gemelos-seno","q":"Marca los dos ángulos con $\\\\operatorname{sen}\\\\theta = -\\\\tfrac{\\\\sqrt3}{2}$.","params":{"mira":"Debajo del eje, a cada lado.","ok":"Esa era la posición.","metas":[240,300],"linea":["y",-0.866]},"explain":"Referencia 60° debajo del eje.","hint":"Debajo del eje, a cada lado."},"hints":["Debajo del eje, a cada lado.","La referencia es la de raíz de tres medios."],"note":"dos ángulos bajo el eje; el mayor = 300°"},{"title":"Los valores","coach":"Valor de la referencia con el signo del cuadrante.","ex":{"type":"play","game":"signo-valor","q":"Pon cada valor exacto.","params":{"mira":["Halla cada referencia.","Halla cada referencia.","Halla cada referencia."],"trampas":{},"ok":"Así se arma.","fichas":["√2/2","1/2","−√3/3","−√2/2","−1/2","√3"],"et":["sen 135°","cos 300°","tan 330°"],"metas":["√2/2","1/2","−√3/3"],"sobra":["−√2/2","−1/2","√3"],"gs":[135,300,330]},"explain":"Referencias 45°, 60° y 30°.","hint":"Halla cada referencia."},"hints":["Halla cada referencia.","Mira qué función es positiva en ese cuadrante."],"note":"referencias 45°, 60° y 30°; la última = −√3/3"}]},{"id":"gym-m-ondas-3","after":["trig-44a","trig-44b"],"level":3,"title":"La marea","strategy":"Centro, amplitud y periodo","problem":"Modela una marea con una ola.","answer":"Centro −1, amplitud 3 y ω = π/6.","wrap":"Tres lecturas: centro, amplitud y periodo.","steps":[{"title":"Altura","coach":"El centro es el promedio; la amplitud, lo que se aleja.","ex":{"type":"play","game":"ola-centro","q":"Ajusta la ola entre **las dos líneas** (arriba 2, abajo −4).","params":{"mira":"Promedia 2 y −4.","ok":"Esa era la posición.","franja":[2,-4],"ks":[["A",1,4,"amplitud"],["k",-2,2,"centro"]],"v":{"A":1,"k":0},"meta":{"A":3,"k":-1}},"explain":"Centro $-1$, amplitud 3.","hint":"Promedia 2 y −4."},"hints":["Promedia 2 y −4.","Cuenta del centro al tope."],"note":"centro −1; amplitud = 3"},{"title":"El ritmo","coach":"El periodo es 2π entre ω.","ex":{"type":"play","game":"lee-periodo","q":"Una marea se repite cada **12** horas. La del dibujo, cada 4π. Pon ω de cada una.","params":{"mira":["Divide 2π entre el periodo.","Divide 2π entre el periodo."],"trampas":{},"ok":"Así se arma.","fichas":["π/6","1/2","6π","2","24π"],"et":["12 horas","dibujo"],"metas":["π/6","1/2"],"sobra":["6π","2","24π"],"o":{"A":2,"w":0.5}},"explain":"$\\\\tfrac{2\\\\pi}{12}$ y $\\\\tfrac{2\\\\pi}{4\\\\pi}$.","hint":"Divide 2π entre el periodo."},"hints":["Divide 2π entre el periodo.","Simplifica las dos fracciones."],"note":"2π ÷ 12 y 2π ÷ 4π = 1/2"}]},{"id":"gym-m-ident-1","after":["trig-4","trig-47b"],"level":2,"title":"Pitágoras disfrazado","strategy":"Todo a seno y coseno","problem":"Usa Pitágoras para completar y simplificar.","answer":"sen² = 0.16; tan θ y cot θ.","wrap":"Pitágoras completa; seno y coseno simplifican.","steps":[{"title":"Completar","coach":"Los dos cuadrados juntos hacen 1.","ex":{"type":"play","game":"pitagoras-uno","q":"$\\\\cos^2\\\\theta = 0.84$. Mueve $\\\\operatorname{sen}^2\\\\theta$ (centésimas).","params":{"mira":"Juntos completan cien centésimas.","ok":"Esa era la posición.","cs":84,"ks":[["s",0,100,"centésimas",4]],"v":{"s":0},"meta":{"s":16}},"explain":"$1 - 0.84 = 0.16$.","hint":"Juntos completan cien centésimas."},"hints":["Juntos completan cien centésimas.","Quita 84 a 100."],"note":"100 − 84 = 16"},{"title":"Simplificar","coach":"Cambia todo a seno y coseno.","ex":{"type":"play","game":"simplifica-senos","q":"Simplifica.","params":{"mira":["La secante es uno sobre coseno.","La secante es uno sobre coseno."],"trampas":{},"ok":"Así se arma.","fichas":["tan θ","cot θ","1","csc θ","cos θ"],"et":["sec θ · sen θ","csc θ ÷ sec θ"],"metas":["tan θ","cot θ"],"sobra":["1","csc θ","cos θ"],"cap":"todo en sen y cos"},"explain":"$\\\\tfrac{\\\\operatorname{sen}}{\\\\cos}$ y $\\\\tfrac{1}{\\\\operatorname{sen}} \\\\div \\\\tfrac{1}{\\\\cos} = \\\\tfrac{\\\\cos}{\\\\operatorname{sen}}$.","hint":"La secante es uno sobre coseno."},"hints":["La secante es uno sobre coseno.","Dividir entre una fracción es multiplicar por la volteada."],"note":"sen/cos es tan; cos/sen = cot θ"}]},{"id":"gym-m-ident-2","after":["trig-48a","trig-48b","trig-49"],"level":3,"title":"Doblar y resolver","strategy":"Fórmula y factor","problem":"Usa el ángulo doble y resuelve una ecuación.","answer":"840/841; 45° y 135°.","wrap":"La fórmula arma; el factor resuelve.","steps":[{"title":"El doble","coach":"El doble usa los dos: seno y coseno.","ex":{"type":"play","game":"doble-cuenta","q":"$\\\\operatorname{sen}a = \\\\tfrac{20}{29}$, a agudo. Pon cos a y sen 2a.","params":{"mira":["Pitágoras con 20 y 29.","Pitágoras con 20 y 29."],"trampas":{},"ok":"Así se arma.","fichas":["21/29","840/841","9/29","40/29","41/841"],"et":["cos a","sen 2a"],"metas":["21/29","840/841"],"sobra":["9/29","40/29","41/841"],"cap":"sen a = 20/29"},"explain":"$2 \\\\cdot \\\\tfrac{20}{29} \\\\cdot \\\\tfrac{21}{29}$.","hint":"Pitágoras con 20 y 29."},"hints":["Pitágoras con 20 y 29.","Dos veces el producto."],"note":"2 · 20 · 21 sobre 29² = 840/841"},{"title":"La ecuación","coach":"Despeja y busca los dos cuadrantes.","ex":{"type":"play","game":"pareja-ecuacion","q":"Marca las dos soluciones de $\\\\operatorname{sen}x - \\\\sqrt2 = -\\\\operatorname{sen}x$ en una vuelta.","params":{"mira":"Junta los senos a un lado.","ok":"Esa era la posición.","metas":[45,135]},"explain":"$2\\\\operatorname{sen}x = \\\\sqrt2$.","hint":"Junta los senos a un lado."},"hints":["Junta los senos a un lado.","Seno positivo: primero y segundo."],"note":"2 sen x = √2; la mayor = 135°"}]},{"id":"gym-m-ident-3","after":["trig-46a","trig-46b"],"level":3,"title":"El terreno sin ángulo recto","strategy":"¿Hay pareja?","problem":"Escoge la ley y halla lados y área.","answer":"El lado mide 7 y el área, 21.","wrap":"Sin pareja, cosenos; el área, con seno.","steps":[{"title":"Cosenos","coach":"Dos lados y el ángulo entre ellos: no hay pareja.","ex":{"type":"play","game":"cosenos-ley","q":"Lados **5** y **8** con **60°** entre ellos. Pon 2ab cos C, c² y c.","params":{"mira":["El coseno de 60° es un medio.","El coseno de 60° es un medio.","El coseno de 60° es un medio."],"trampas":{},"ok":"Así se arma.","fichas":["40","49","7","80","129","89"],"et":["2ab cos C","c²","c"],"metas":["40","49","7"],"sobra":["80","129","89"],"a":"5","b":"8","c":"c"},"explain":"$25 + 64 - 40 = 49$.","hint":"El coseno de 60° es un medio."},"hints":["El coseno de 60° es un medio.","Pitágoras menos la corrección."],"note":"25 + 64 − 40 es c²; c = 7"},{"title":"El área","coach":"Medio lado por lado por seno.","ex":{"type":"play","game":"area-senos","q":"Lados **12** y **7** con **150°** entre ellos. Pon la altura sobre el 12 y el área.","params":{"mira":["El seno de 150° es el de 30°.","El seno de 150° es el de 30°."],"trampas":{},"ok":"Así se arma.","fichas":["3.5","21","7","42","6"],"et":["altura","área"],"metas":["3.5","21"],"sobra":["7","42","6"],"an":150,"a":"7","c":"12"},"explain":"$7\\\\operatorname{sen}150^\\\\circ = 3.5$ y $\\\\tfrac12 \\\\cdot 12 \\\\cdot 3.5$.","hint":"El seno de 150° es el de 30°."},"hints":["El seno de 150° es el de 30°.","Media base por altura."],"note":"½ · 12 · 3.5 = 21"}]},{"id":"gym-m-polar-1","after":["trig-151","trig-152"],"level":2,"title":"El mapa polar","strategy":"Cuánto y hacia dónde","problem":"Lleva números a polar y multiplícalos.","answer":"3 cis 180° y 5 cis 300°.","wrap":"Multiplicar gira y estira.","steps":[{"title":"A polar","coach":"Distancia y dirección.","ex":{"type":"play","game":"polar-flecha","q":"Lleva la flecha al punto amarillo, $-3$.","params":{"mira":"El módulo no es negativo.","ok":"Esa era la posición.","pto":[-3,0],"ks":[["r",1,5,"módulo"],["g",0,330,"ángulo",30]],"v":{"r":1,"g":30},"meta":{"r":3,"g":180}},"explain":"$-3 = 3\\\\operatorname{cis}180^\\\\circ$.","hint":"El módulo no es negativo."},"hints":["El módulo no es negativo.","El punto está a la izquierda."],"note":"módulo 3 y ángulo = 180°"},{"title":"Multiplicar","coach":"Módulos por, ángulos más.","ex":{"type":"play","game":"producto-polar","q":"z es $1\\\\operatorname{cis}90^\\\\circ$. Lleva la flecha a $z \\\\cdot 5\\\\operatorname{cis}210^\\\\circ$.","params":{"mira":"Suma los ángulos.","ok":"Esa era la posición.","z":[1,90],"ks":[["r",1,5,"módulo"],["g",0,330,"ángulo",30]],"v":{"r":1,"g":0},"meta":{"r":5,"g":300}},"explain":"$5\\\\operatorname{cis}300^\\\\circ$.","hint":"Suma los ángulos."},"hints":["Suma los ángulos.","Multiplica los módulos."],"note":"90° + 210° = 300°"}]},{"id":"gym-m-polar-2","after":["trig-152","trig-153"],"level":3,"title":"Potencias y pétalos","strategy":"Repite o reparte","problem":"Eleva un número y encuentra sus raíces.","answer":"−4 + 4i; y cuatro raíces desde 30°.","wrap":"Elevar repite; la raíz reparte.","steps":[{"title":"Elevar","coach":"Pasa a polar, eleva y vuelve.","ex":{"type":"play","game":"potencia-polar","q":"$(1 - i)^5$: pon el módulo, el ángulo final (0° a 360°) y el resultado.","params":{"mira":["El módulo de 1 − i es √2 y está en 315°.","El módulo de 1 − i es √2 y está en 315°.","El módulo de 1 − i es √2 y está en 315°."],"trampas":{},"ok":"Así se arma.","fichas":["4√2","135°","−4 + 4i","5√2","315°","4 − 4i"],"et":["módulo","ángulo","resultado"],"metas":["4√2","135°","−4 + 4i"],"sobra":["5√2","315°","4 − 4i"],"cap":"(1 − i)⁵"},"explain":"$315^\\\\circ \\\\cdot 5 = 1575^\\\\circ$, que es $135^\\\\circ$.","hint":"El módulo de 1 − i es √2 y está en 315°."},"hints":["El módulo de 1 − i es √2 y está en 315°.","Quita vueltas a 1575."],"note":"5 · 315° son cuatro vueltas y 135°; da = −4 + 4i"},{"title":"Las raíces","coach":"El índice dice cuántas y la vuelta se reparte.","ex":{"type":"play","game":"petalos","q":"Arma las raíces **cuartas** de $\\\\operatorname{cis}120^\\\\circ$.","params":{"mira":"Parte el ángulo en cuatro.","ok":"Esa era la posición.","ks":[["n",2,8,"cuántas"],["a",0,60,"primera",10]],"v":{"n":2,"a":0},"meta":{"n":4,"a":30}},"explain":"Cuatro, cada 90°, desde 30°.","hint":"Parte el ángulo en cuatro."},"hints":["Parte el ángulo en cuatro.","Cuatro pétalos."],"note":"120° ÷ 4 = 30°"}]}],"CONCEPTOS":{},"PI_SIMULACROS":[]}'));
