// Generado por tools/empaquetar.js: no editar a mano.
;
//#esqueleto retos
// Esqueleto (retos): lo saca tools/empaquetar.js de los datos ya armados; el contenido llega con su curso.
GYM_RETOS.push(...JSON.parse('[{"id":"gym-hermanas","after":["alg-1"],"level":2,"title":"Las tres hermanas","strategy":"Una sola incógnita para todo","steps":[{"ex":{"type":"play","game":"cinta-ecuacion"}},{"ex":{"type":"play","game":"despeja-x"}}]},{"id":"gym-madre","after":["alg-1"],"level":3,"title":"La madre y el hijo","strategy":"El tiempo pasa igual para todos","steps":[{"ex":{"type":"play","game":"edades-barras"}},{"ex":{"type":"play","game":"despeja-x"}}]},{"id":"gym-recibos","after":["alg-101"],"level":2,"title":"Los dos recibos","strategy":"Comparar para eliminar","steps":[{"ex":{"type":"play","game":"elimina-variable"}},{"ex":{"type":"play","game":"dos-compras"}},{"ex":{"type":"play","game":"dos-rectas"}}]},{"id":"gym-z-ct-caja","after":["pu-ct-1","pu-ct-2"],"level":2,"title":"La caja y el pedido","strategy":"Rompe lo justo y parte en bloques","steps":[{"ex":{"type":"play","game":"ct-rompe-diez"}},{"ex":{"type":"play","game":"ct-bloques-producto"}}]},{"id":"gym-z-ct-cambio","after":["pu-ct-3","pu-ct-4"],"level":3,"title":"Canastas y devuelta","strategy":"Reparte por puestos y empieza por lo grande","steps":[{"ex":{"type":"play","game":"ct-division-larga"}},{"ex":{"type":"play","game":"ct-devuelta-monedas"}}]},{"id":"gym-z-curso","after":["pu-cm-2","pu-cm-3"],"level":2,"title":"Cómo llega el curso","strategy":"Cada porcentaje, con su todo","steps":[{"ex":{"type":"play","game":"rejilla-otra"}},{"ex":{"type":"play","game":"que-porcentaje"}}]},{"id":"gym-z-cadena","after":["pu-cm-3","pu-cm-4"],"level":3,"title":"Sube, baja y se multiplica","strategy":"Los cambios se multiplican","steps":[{"ex":{"type":"play","game":"factor-final"}},{"ex":{"type":"play","game":"crece-factor"}}]},{"id":"gym-z-marco","after":["pu-ge-4","pu-ge-5"],"level":2,"title":"El marco y su hueco","strategy":"Área grande menos hueco","steps":[{"ex":{"type":"play","game":"marco-hueco"}},{"ex":{"type":"play","game":"anden-ancho"}}]},{"id":"gym-z-cables","after":["pu-ge-2","pu-ge-3"],"level":3,"title":"Los cables y la sombra","strategy":"Busca el triángulo escondido","steps":[{"ex":{"type":"play","game":"cateto-falta"}},{"ex":{"type":"play","game":"sombra-poste"}}]},{"id":"gym-z-fila","after":["pu-or-1","pu-or-2"],"level":2,"title":"La fila y la mesa","strategy":"Empieza por la pista que fija un puesto","steps":[{"ex":{"type":"play","game":"fila-cine"}},{"ex":{"type":"play","game":"vuelta-silla"}}]},{"id":"gym-z-equipo","after":["pu-or-4"],"level":3,"title":"Quién tiene que ir","strategy":"Sigue las reglas en cadena","steps":[{"ex":{"type":"play","game":"casos-si"}},{"ex":{"type":"play","game":"quien-seguro"}}]},{"id":"gym-z-reparto","after":["pu-pr-1","pu-pr-2"],"level":2,"title":"El pago del trabajo","strategy":"Cuánto vale una parte","steps":[{"ex":{"type":"play","game":"corta-reparto"}},{"ex":{"type":"play","game":"rectangulo-trabajo"}}]},{"id":"gym-z-viaje","after":["pu-pr-3","pu-pr-5"],"level":3,"title":"Alcanzar y volver al precio","strategy":"Compara con lo que se acerca","steps":[{"ex":{"type":"play","game":"reloj-caza"}},{"ex":{"type":"play","game":"vuelta-atras"}}]},{"id":"gym-z-claves","after":["pu-co-1","pu-co-4"],"level":2,"title":"Las claves del taller","strategy":"Una casilla por decisión","steps":[{"ex":{"type":"play","game":"placa-casillas"}},{"ex":{"type":"play","game":"todos-ninguno"}}]},{"id":"gym-z-comite","after":["pu-co-2","pu-co-3"],"level":3,"title":"Fotos y comités","strategy":"¿Importa el orden?","steps":[{"ex":{"type":"play","game":"repetidas-divide"}},{"ex":{"type":"play","game":"divide-ordenes"}},{"ex":{"type":"play","game":"paquete-juntos"}}]},{"id":"gym-z-cubos","after":["pu-es-1","pu-es-2"],"level":2,"title":"Cuadras y cubitos","strategy":"Cuenta por partes","steps":[{"ex":{"type":"play","game":"pintura-lugar"}},{"ex":{"type":"play","game":"regresa-ya"}}]},{"id":"gym-z-dado","after":["pu-es-3","pu-es-4"],"level":3,"title":"El dado y el papel","strategy":"Lo que no cambia","steps":[{"ex":{"type":"play","game":"dado-escondidas"}},{"ex":{"type":"play","game":"dobla-y-cuenta"}}]},{"id":"gym-z-salto","after":["pu-se-1","pu-se-2"],"level":2,"title":"El término lejano","strategy":"Primero más los saltos","steps":[{"ex":{"type":"play","game":"termino-lejano"}},{"ex":{"type":"play","game":"fijo-y-crece"}}]},{"id":"gym-z-ciclo","after":["pu-se-3"],"level":3,"title":"La última cifra y la letra lejana","strategy":"El residuo dice el lugar","steps":[{"ex":{"type":"play","game":"ultima-ciclo"}},{"ex":{"type":"play","game":"vueltas-sobran"}}]},{"id":"gym-z-mensaje","after":["pu-cd-1"],"level":2,"title":"El mensaje corrido","strategy":"Descifrar es devolver","steps":[{"ex":{"type":"play","game":"descifra-mensaje"}},{"ex":{"type":"play","game":"suma-letras"}}]},{"id":"gym-z-maquina","after":["pu-cd-2"],"level":3,"title":"La máquina escondida","strategy":"Una regla que sirva siempre","steps":[{"ex":{"type":"play","game":"maquina-dos-pasos"}},{"ex":{"type":"play","game":"puestos-cambian"}}]},{"id":"gym-z-anuncio","after":["pu-gr-1","pu-gr-3"],"level":2,"title":"El anuncio con truco","strategy":"Compara los números, no el dibujo","steps":[{"ex":{"type":"play","game":"diferencia-real"}},{"ex":{"type":"play","game":"ida-vuelta-porciento"}}]},{"id":"gym-z-datos","after":["pu-gr-2"],"level":3,"title":"El centro de los datos","strategy":"El promedio reparte, la mediana parte","steps":[{"ex":{"type":"play","game":"centros-par"}},{"ex":{"type":"play","game":"meses-mas"}}]},{"id":"gym-z-negar","after":["pu-lo-1","pu-lo-2"],"level":2,"title":"Negar sin equivocarse","strategy":"Basta que falle una parte","steps":[{"ex":{"type":"play","game":"niega-y"}},{"ex":{"type":"play","game":"frase-larga"}}]},{"id":"gym-z-si","after":["pu-lo-3","pu-lo-4"],"level":3,"title":"Lo que se concluye y lo que no","strategy":"Solo dos caminos seguros","steps":[{"ex":{"type":"play","game":"deduce-seguro"}},{"ex":{"type":"play","game":"cadena-todos"}}]},{"id":"gym-z-receta","after":["pu-op-1"],"level":2,"title":"La receta del operador","strategy":"Cada número en su lugar","steps":[{"ex":{"type":"play","game":"arma-receta"}},{"ex":{"type":"play","game":"entran-negativos"}}]},{"id":"gym-z-anidado","after":["pu-op-2"],"level":3,"title":"Operadores dentro de operadores","strategy":"De adentro hacia afuera","steps":[{"ex":{"type":"play","game":"dos-parentesis"}},{"ex":{"type":"play","game":"deshace-operador"}}]},{"id":"gym-z-resto","after":["pu-ar-1","pu-ar-2"],"level":2,"title":"Gastar de lo que queda","strategy":"Cada gasto estrena un todo","steps":[{"ex":{"type":"play","game":"queda-producto"}},{"ex":{"type":"play","game":"cambia-uno"}}]},{"id":"gym-z-peor","after":["pu-ar-3","pu-ar-4"],"level":3,"title":"La peor suerte","strategy":"Supón lo peor y suma uno","steps":[{"ex":{"type":"play","game":"peor-suerte"}},{"ex":{"type":"play","game":"bloques-volteo"}}]},{"id":"gym-z-edades","after":["pu-ec-1","pu-ec-2"],"level":2,"title":"Todo con una x","strategy":"Escribe lo demás con la misma letra","steps":[{"ex":{"type":"play","game":"cinco-seguidos"}},{"ex":{"type":"play","game":"hace-cuantos"}}]},{"id":"gym-z-recibos","after":["pu-ec-2","pu-ec-3"],"level":3,"title":"Recibos y mezclas","strategy":"Compara y resta","steps":[{"ex":{"type":"play","game":"resta-recibos"}},{"ex":{"type":"play","game":"todos-iguales"}}]},{"id":"gym-z-encuesta","after":["pu-cj-1","pu-cj-2"],"level":2,"title":"La encuesta del barrio","strategy":"Empieza por los dos","steps":[{"ex":{"type":"play","game":"llena-encuesta"}},{"ex":{"type":"play","game":"desde-los-totales"}}]},{"id":"gym-z-tres","after":["pu-cj-2"],"level":3,"title":"Nadan y trotan","strategy":"Lo que sobra se solapa","steps":[{"ex":{"type":"play","game":"corre-solape"}},{"ex":{"type":"play","game":"porciento-comun"}}]},{"id":"gym-z-coinciden","after":["pu-nu-1","pu-nu-2"],"level":2,"title":"Juntos otra vez","strategy":"Coincidir es mínimo común múltiplo","steps":[{"ex":{"type":"play","game":"saltos-cada-una"}},{"ex":{"type":"play","game":"paquetes-iguales"}}]},{"id":"gym-z-residuos","after":["pu-nu-1","pu-nu-3"],"level":3,"title":"Residuos y divisores","strategy":"Los residuos también se operan","steps":[{"ex":{"type":"play","game":"opera-residuos"}},{"ex":{"type":"play","game":"opciones-divisor"}}]},{"id":"gym-z-dados","after":["pu-pb-1"],"level":2,"title":"Dados y personas","strategy":"Casos que sirven sobre todos","steps":[{"ex":{"type":"play","game":"cuantas-parejas"}},{"ex":{"type":"play","game":"grupo-gafas"}}]},{"id":"gym-z-urna","after":["pu-pb-2"],"level":3,"title":"La urna y las alarmas","strategy":"Alguna es 1 menos ninguna","steps":[{"ex":{"type":"play","game":"arbol-bolsa"}},{"ex":{"type":"play","game":"fallan-todos"}}]},{"id":"gym-l-paradero-1","after":["pu-os-1","pu-os-2"],"level":2,"title":"Quién va en el bus","strategy":"Quién actúa y qué sobra","steps":[{"ex":{"type":"play","game":"voltea-escena"}},{"ex":{"type":"play","game":"pliega-incisos"}}]},{"id":"gym-l-paradero-2","after":["pu-os-2","pu-os-3"],"level":3,"title":"Negaciones en el salón","strategy":"Apagar de dos en dos","steps":[{"ex":{"type":"play","game":"apaga-negaciones"}},{"ex":{"type":"play","game":"caso-regla"}}]},{"id":"gym-l-lluvia-1","after":["pu-el-1","pu-el-3"],"level":2,"title":"Antes de leer","strategy":"Bordes, comienzos y dato","steps":[{"ex":{"type":"play","game":"antes-de-leer"}},{"ex":{"type":"play","game":"donde-mirar"}}]},{"id":"gym-l-lluvia-2","after":["pu-el-2","pu-el-3"],"level":3,"title":"El mapa y la intrusa","strategy":"Qué hace cada párrafo","steps":[{"ex":{"type":"play","game":"mapa-margen"}},{"ex":{"type":"play","game":"sella-parrafo"}}]},{"id":"gym-l-campana-1","after":["pu-tt-1","pu-tt-2"],"level":2,"title":"Cinco maneras en una crónica","strategy":"La pista de cada tipología","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"signo-oficio"}}]},{"id":"gym-l-campana-2","after":["pu-tt-1","pu-tt-3"],"level":3,"title":"Lo que manda en la crónica","strategy":"De todo el texto o de una parte","steps":[{"ex":{"type":"play","game":"todo-o-parte"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-semillas-1","after":["pu-ie-1","pu-ie-4"],"level":2,"title":"Datos de la casa de semillas","strategy":"Palabra clave y dueño","steps":[{"ex":{"type":"play","game":"donde-mirar"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-semillas-2","after":["pu-ie-2","pu-ie-3"],"level":3,"title":"Ni más ni menos","strategy":"Cuida lo que mide","steps":[{"ex":{"type":"play","game":"ajusta-alcance"}},{"ex":{"type":"play","game":"todo-o-parte"}}]},{"id":"gym-l-taller-1","after":["pu-in-1","pu-in-4"],"level":2,"title":"Lo que muestra don Nacho","strategy":"Del gesto al sentimiento","steps":[{"ex":{"type":"play","game":"pista-tipo"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-taller-2","after":["pu-in-2","pu-in-3"],"level":3,"title":"Lo que se da por hecho","strategy":"Antes, ahora y por qué","steps":[{"ex":{"type":"play","game":"dice-deduce"}},{"ex":{"type":"play","game":"pinta-voces"}}]},{"id":"gym-l-feria-1","after":["pu-vo-1","pu-vo-2"],"level":2,"title":"Palabras de feria","strategy":"La palabra en su oración","steps":[{"ex":{"type":"play","game":"cambia-palabra"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-l-feria-2","after":["pu-vo-3","pu-vo-4"],"level":3,"title":"Dichos y piezas","strategy":"Al pie de la letra o no","steps":[{"ex":{"type":"play","game":"genero-o-cita"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-hormigas-1","after":["pu-ap-1"],"level":2,"title":"La idea de las hormigas","strategy":"Saca el principio y pruébalo","steps":[{"ex":{"type":"play","game":"talla-idea"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-hormigas-2","after":["pu-ap-2"],"level":3,"title":"La huella y el rastro","strategy":"La relación con un verbo","steps":[{"ex":{"type":"play","game":"cambia-tipo"}},{"ex":{"type":"play","game":"comprueba-apuesta"}}]},{"id":"gym-l-perros-1","after":["pu-fu-1"],"level":2,"title":"Las voces del bus","strategy":"Quién y cómo lo dice","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-perros-2","after":["pu-fu-2"],"level":3,"title":"Posturas y citas de afuera","strategy":"Frente a la tesis","steps":[{"ex":{"type":"play","game":"linea-vida"}},{"ex":{"type":"play","game":"balanza-tesis"}}]},{"id":"gym-l-bici-1","after":["pu-cn-1"],"level":2,"title":"Lo que anuncian los conectores","strategy":"El conector dice qué viene","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-bici-2","after":["pu-cn-2"],"level":3,"title":"Qué hace cada parte","strategy":"Nombra la función","steps":[{"ex":{"type":"play","game":"mapa-margen"}},{"ex":{"type":"play","game":"signo-oficio"}}]},{"id":"gym-l-siesta-1","after":["pu-ag-1","pu-ag-3"],"level":2,"title":"Razones y hechos","strategy":"¿Con qué lo defiende?","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"pinta-voces"}}]},{"id":"gym-l-siesta-2","after":["pu-ag-1","pu-ag-2"],"level":3,"title":"La objeción y el tono","strategy":"Conceder sin perder","steps":[{"ex":{"type":"play","game":"pieza-argumento"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-libros-1","after":["pu-dt-1"],"level":2,"title":"Papel y pantalla","strategy":"En los dos o en uno","steps":[{"ex":{"type":"play","game":"linea-vida"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-l-libros-2","after":["pu-dt-2"],"level":3,"title":"¿Qué diría el otro?","strategy":"Su tesis como lente","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-puente-1","after":["pu-rf-1"],"level":2,"title":"A quién apunta","strategy":"Atrás, reemplaza y lee","steps":[{"ex":{"type":"play","game":"tira-referente"}},{"ex":{"type":"play","game":"tira-referente"}}]},{"id":"gym-l-puente-2","after":["pu-rf-2"],"level":3,"title":"Otros nombres y silencios","strategy":"Lo que se sustituye y lo que se calla","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"cambia-tipo"}}]},{"id":"gym-l-sequia-1","after":["pu-lf-1"],"level":2,"title":"Las imágenes de la quebrada","strategy":"Nombra y traduce","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"talla-idea"}}]},{"id":"gym-l-sequia-2","after":["pu-lf-2"],"level":3,"title":"La ironía del acueducto","strategy":"Compara con los hechos","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-m-sucesiones-1","after":["alg-14","alg-14b"],"level":2,"title":"Las graderías","strategy":"Un salto menos","steps":[{"ex":{"type":"play","game":"fichas-escalera"}},{"ex":{"type":"play","game":"fichas-escalera"}}]},{"id":"gym-m-sucesiones-2","after":["alg-14c","alg-14d","alg-15"],"level":3,"title":"La pelota que rebota","strategy":"La razón manda","steps":[{"ex":{"type":"play","game":"escalera-salto"}},{"ex":{"type":"play","game":"fichas-escalera"}}]},{"id":"gym-m-polinomios-1","after":["alg-23a","alg-3"],"level":2,"title":"El mural","strategy":"Llena el rectángulo","steps":[{"ex":{"type":"play","game":"fichas-area"}},{"ex":{"type":"play","game":"fichas-area"}}]},{"id":"gym-m-polinomios-2","after":["alg-24b","alg-24c"],"level":3,"title":"De vuelta a los lados","strategy":"Suma y producto","steps":[{"ex":{"type":"play","game":"rectangulo-barras"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-parabolas-1","after":["alg-4a","alg-1"],"level":2,"title":"El arco del puente","strategy":"Vértice primero","steps":[{"ex":{"type":"play","game":"vertice-mueve"}},{"ex":{"type":"play","game":"fichas-parabola"}}]},{"id":"gym-m-parabolas-2","after":["alg-4","alg-23c"],"level":3,"title":"Raíces que se ven y que no","strategy":"El discriminante decide","steps":[{"ex":{"type":"play","game":"fichas-parabola"}},{"ex":{"type":"play","game":"fichas-parabola"}}]},{"id":"gym-m-raices-1","after":["alg-92","alg-23b"],"level":2,"title":"El residuo sin dividir","strategy":"Evalúa","steps":[{"ex":{"type":"play","game":"toca-raiz"}},{"ex":{"type":"play","game":"fichas-cubica"}}]},{"id":"gym-m-raices-2","after":["alg-93"],"level":3,"title":"Armar el polinomio","strategy":"Raíces y multiplicidad","steps":[{"ex":{"type":"play","game":"fichas-cubica"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-fracciones-1","after":["alg-25a","alg-25b"],"level":2,"title":"Cancelar y sumar","strategy":"Factoriza primero","steps":[{"ex":{"type":"play","game":"fichas-fraccion"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-fracciones-2","after":["alg-101","alg-102"],"level":3,"title":"El cruce","strategy":"Cumplir las dos","steps":[{"ex":{"type":"play","game":"cruce-rectas"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-expo-1","after":["alg-71","alg-13b"],"level":2,"title":"La laguna y el ahorro","strategy":"Multiplica cada paso","steps":[{"ex":{"type":"play","game":"curva-crece"}},{"ex":{"type":"play","game":"fichas-crece"}}]},{"id":"gym-m-expo-2","after":["alg-72","alg-73"],"level":3,"title":"La pregunta del exponente","strategy":"Misma base o logaritmo","steps":[{"ex":{"type":"play","game":"fichas-crece"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-ondas-1","after":["trig-41a","trig-41b"],"level":2,"title":"La rueda del molino","strategy":"Radianes para todo","steps":[{"ex":{"type":"play","game":"coterminal-rueda"}},{"ex":{"type":"play","game":"arco-cuenta"}}]},{"id":"gym-m-ondas-2","after":["trig-3","trig-43b"],"level":3,"title":"Espejos de la rueda","strategy":"Referencia y signo","steps":[{"ex":{"type":"play","game":"gemelos-seno"}},{"ex":{"type":"play","game":"signo-valor"}}]},{"id":"gym-m-ondas-3","after":["trig-44a","trig-44b"],"level":3,"title":"La marea","strategy":"Centro, amplitud y periodo","steps":[{"ex":{"type":"play","game":"ola-centro"}},{"ex":{"type":"play","game":"lee-periodo"}}]},{"id":"gym-m-ident-1","after":["trig-4","trig-47b"],"level":2,"title":"Pitágoras disfrazado","strategy":"Todo a seno y coseno","steps":[{"ex":{"type":"play","game":"pitagoras-uno"}},{"ex":{"type":"play","game":"simplifica-senos"}}]},{"id":"gym-m-ident-2","after":["trig-48a","trig-48b","trig-49"],"level":3,"title":"Doblar y resolver","strategy":"Fórmula y factor","steps":[{"ex":{"type":"play","game":"doble-cuenta"}},{"ex":{"type":"play","game":"pareja-ecuacion"}}]},{"id":"gym-m-ident-3","after":["trig-46a","trig-46b"],"level":3,"title":"El terreno sin ángulo recto","strategy":"¿Hay pareja?","steps":[{"ex":{"type":"play","game":"cosenos-ley"}},{"ex":{"type":"play","game":"area-senos"}}]},{"id":"gym-m-polar-1","after":["trig-151","trig-152"],"level":2,"title":"El mapa polar","strategy":"Cuánto y hacia dónde","steps":[{"ex":{"type":"play","game":"polar-flecha"}},{"ex":{"type":"play","game":"producto-polar"}}]},{"id":"gym-m-polar-2","after":["trig-152","trig-153"],"level":3,"title":"Potencias y pétalos","strategy":"Repite o reparte","steps":[{"ex":{"type":"play","game":"potencia-polar"}},{"ex":{"type":"play","game":"petalos"}}]},{"id":"gym-a-conjuntos-1","after":["alg-0a","alg-0b"],"todas":true,"level":2,"title":"Las plantillas del letrero","strategy":"Ver cada palabra como un conjunto de letras","steps":[{"ex":{"type":"play","game":"cj-sin-repetir"}},{"ex":{"type":"play","game":"cj-traduce"}},{"ex":{"type":"play","game":"cj-cabe-en"}}]},{"id":"gym-a-conjuntos-2","after":["alg-0a","alg-0c"],"todas":true,"level":2,"title":"La muestra de lulo","strategy":"De la frase a la zona del diagrama","steps":[{"ex":{"type":"play","game":"cj-elige-op"}},{"ex":{"type":"play","game":"cj-encuesta"}},{"ex":{"type":"play","game":"cj-zonas-tienda"}}]},{"id":"gym-a-conjuntos-3","after":["alg-0a","alg-0b"],"todas":true,"level":3,"title":"La promesa de los batidos","strategy":"Probar con un caso pequeño y ver cómo crece","steps":[{"ex":{"type":"play","game":"cj-tiro-cardinal"}},{"ex":{"type":"play","game":"cj-arma-partes"}},{"ex":{"type":"play","game":"cj-tiro-partes"}},{"ex":{"type":"play","game":"cj-cuantos"}}]},{"id":"gym-a-conjuntos-4","after":["alg-0a","alg-0c"],"todas":true,"level":3,"title":"El casillero olvidado","strategy":"Convertir pistas en conjuntos y cruzarlos","steps":[{"ex":{"type":"play","game":"cj-bien-definido"}},{"ex":{"type":"play","game":"cj-tres-zonas"}},{"ex":{"type":"play","game":"cj-extension"}},{"ex":{"type":"play","game":"cj-pertenece"}}]},{"id":"gym-a-operar-1","after":["ari-operar-1","ari-operar-2"],"todas":true,"level":2,"title":"El cambio de aceite","strategy":"Escribir, completar y redondear","steps":[{"ex":{"type":"play","game":"op-escribe-numero"}},{"ex":{"type":"play","game":"op-saltos-completar"}},{"ex":{"type":"play","game":"op-redondea-marca"}}]},{"id":"gym-a-operar-2","after":["ari-operar-3","ari-operar-4","ari-operar-5"],"todas":true,"level":2,"title":"Libros para cuatro escuelas","strategy":"El plan en una línea y luego cada cuenta","steps":[{"ex":{"type":"play","game":"op-primero-toca"}},{"ex":{"type":"play","game":"op-cuadros-cuatro"}},{"ex":{"type":"play","game":"op-division-larga"}}]},{"id":"gym-a-operar-3","after":["ari-operar-3","ari-operar-4","ari-operar-5"],"todas":true,"level":3,"title":"Dos listas y un viaje","strategy":"Saber cuántos son y pasar dos filtros","steps":[{"ex":{"type":"play","game":"op-por-capas"}},{"ex":{"type":"play","game":"op-arma-igualdad"}},{"ex":{"type":"play","game":"op-tiro-orden"}},{"ex":{"type":"play","game":"op-mismo-valor"}}]},{"id":"gym-a-operar-4","after":["ari-operar-1","ari-operar-2","ari-operar-4"],"todas":true,"level":3,"title":"La hoja sin fechas","strategy":"Descartar hasta dejar un solo número","steps":[{"ex":{"type":"play","game":"op-se-redondea"}},{"ex":{"type":"play","game":"op-toca-valor"}},{"ex":{"type":"play","game":"cj-traslapa"}},{"ex":{"type":"play","game":"op-que-sobra"}}]},{"id":"gym-a-dv-1","after":["ari-divisibilidad-1","ari-divisibilidad-2","ari-divisibilidad-3"],"todas":true,"level":2,"title":"La etiqueta borrosa","strategy":"Recuperar el número y mirar de qué está hecho","steps":[{"ex":{"type":"play","game":"dv-cifra-hueco"}},{"ex":{"type":"play","game":"arbol-primos"}},{"ex":{"type":"play","game":"dv-quien-divide"}}]},{"id":"gym-a-dv-2","after":["ari-divisibilidad-1","ari-divisibilidad-4","ari-divisibilidad-5"],"todas":true,"level":2,"title":"El taller de pintura","strategy":"Primero repartir, después esperar la coincidencia","steps":[{"ex":{"type":"play","game":"dv-bolsas"}},{"ex":{"type":"play","game":"dv-calendario"}},{"ex":{"type":"play","game":"dv-primer-multiplo"}}]},{"id":"gym-a-dv-3","after":["ari-divisibilidad-1","ari-divisibilidad-2","ari-divisibilidad-3"],"todas":true,"level":3,"title":"Las baldosas que sobraron","strategy":"Descartar, buscar el total y comprobar los riesgos","steps":[{"ex":{"type":"play","game":"dv-hasta-raiz"}},{"ex":{"type":"play","game":"dv-numero-secreto"}},{"ex":{"type":"play","game":"dv-rectangulos"}},{"ex":{"type":"play","game":"toca-primos"}}]},{"id":"gym-a-dv-4","after":["ari-divisibilidad-3","ari-divisibilidad-4","ari-divisibilidad-5"],"todas":true,"level":3,"title":"Los faroles del parque","strategy":"La solución más grande no siempre se permite","steps":[{"ex":{"type":"play","game":"dv-venn-primos"}},{"ex":{"type":"play","game":"dv-comunes"}},{"ex":{"type":"play","game":"dv-reparte-trozos"}},{"ex":{"type":"play","game":"dv-multiplos-comunes"}}]},{"id":"gym-a-sg-1","after":["ari-signos-1","ari-signos-2"],"todas":true,"level":2,"title":"La cuerda de la cueva","strategy":"Ubicar, medir y comparar","steps":[{"ex":{"type":"play","game":"sg-altura"}},{"ex":{"type":"play","game":"sg-pasos-entre"}},{"ex":{"type":"play","game":"sg-opuesto-suma"}}]},{"id":"gym-a-sg-2","after":["ari-signos-2","ari-signos-3"],"todas":true,"level":2,"title":"El jurado revisa","strategy":"Quitar algo negativo hace subir","steps":[{"ex":{"type":"play","game":"sg-orden-pasos"}},{"ex":{"type":"play","game":"sg-salto-falta"}},{"ex":{"type":"play","game":"sg-reparte"}}]},{"id":"gym-a-sg-3","after":["ari-signos-1","ari-signos-2"],"todas":true,"level":3,"title":"Apagón en el laboratorio","strategy":"Corregir el dato antes de decidir","steps":[{"ex":{"type":"play","game":"recta-muda"}},{"ex":{"type":"play","game":"op-por-capas"}},{"ex":{"type":"play","game":"termometro-cambio"}},{"ex":{"type":"play","game":"op-mismo-valor"}}]},{"id":"gym-a-sg-4","after":["ari-signos-2","ari-signos-3"],"todas":true,"level":3,"title":"Rojas y negras","strategy":"Una pista abre casos y la otra los cierra","steps":[{"ex":{"type":"play","game":"sg-neutros"}},{"ex":{"type":"play","game":"op-familia-cuentas"}},{"ex":{"type":"play","game":"op-que-sobra"}},{"ex":{"type":"play","game":"arma-viaje"}}]},{"id":"gym-a-fracciones-1","after":["ari-fracciones-1","ari-fracciones-2","ari-fracciones-3"],"todas":true,"level":2,"title":"La cinta de luces","strategy":"Igualar pedazos, juntar y comparar","steps":[{"ex":{"type":"play","game":"fr-comun"}},{"ex":{"type":"play","game":"fr-cinta"}},{"ex":{"type":"play","game":"fr-signos"}}]},{"id":"gym-a-fracciones-2","after":["ari-fracciones-4","ari-fracciones-5"],"todas":true,"level":2,"title":"Jugo para la excursión","strategy":"Repetir, ver cuántas veces cabe y tomar una parte","steps":[{"ex":{"type":"play","game":"fr-veces"}},{"ex":{"type":"play","game":"fr-cabe"}},{"ex":{"type":"play","game":"fr-de-cantidad"}}]},{"id":"gym-a-fracciones-3","after":["ari-fracciones-1","ari-fracciones-2","ari-fracciones-3"],"todas":true,"level":3,"title":"El tanque de la vereda","strategy":"Reconstruir el día que nadie anotó","steps":[{"ex":{"type":"play","game":"resta-falta"}},{"ex":{"type":"play","game":"piezas-exactas"}},{"ex":{"type":"play","game":"fr-tiro-equivale"}},{"ex":{"type":"play","game":"op-llena-cajas"}}]},{"id":"gym-a-fracciones-4","after":["ari-fracciones-1","ari-fracciones-4","ari-fracciones-5"],"todas":true,"level":3,"title":"El bosque de guayacanes","strategy":"De la parte de una parte al total, y de vuelta","steps":[{"ex":{"type":"play","game":"parte-de-parte"}},{"ex":{"type":"play","game":"total-escondido"}},{"ex":{"type":"play","game":"fr-resto"}},{"ex":{"type":"play","game":"fr-tiro-cabe"}}]},{"id":"gym-a-decimales-1","after":["ari-decimales-1","ari-decimales-2"],"todas":true,"level":2,"title":"La encomienda","strategy":"Sumar por columnas y completar hasta el tope","steps":[{"ex":{"type":"play","game":"de-columnas-cero"}},{"ex":{"type":"play","game":"de-alinea-puntos"}},{"ex":{"type":"play","game":"de-balanza-bolsas"}}]},{"id":"gym-a-decimales-2","after":["ari-decimales-3","ari-decimales-4"],"todas":true,"level":2,"title":"Jabón hecho en casa","strategy":"Pasar a decimal, dividir y multiplicar","steps":[{"ex":{"type":"play","game":"de-amplifica-cien"}},{"ex":{"type":"play","game":"de-corre-los-dos"}},{"ex":{"type":"play","game":"de-cohete-cuenta"}}]},{"id":"gym-a-decimales-3","after":["ari-decimales-1","ari-decimales-2","ari-decimales-4"],"todas":true,"level":3,"title":"Agua para el páramo","strategy":"Apartar la reserva antes de gastar","steps":[{"ex":{"type":"play","game":"de-flecha-fraccion"}},{"ex":{"type":"play","game":"de-sirve-jarra"}},{"ex":{"type":"play","game":"de-jarra-falta"}},{"ex":{"type":"play","game":"de-compara-decimales"}}]},{"id":"gym-a-decimales-4","after":["ari-decimales-1","ari-decimales-3","ari-decimales-4"],"todas":true,"level":3,"title":"La llave que gotea","strategy":"De una gota diminuta a las horas de espera","steps":[{"ex":{"type":"play","game":"corre-coma"}},{"ex":{"type":"play","game":"de-cuantas-caben"}},{"ex":{"type":"play","game":"de-punto-producto"}},{"ex":{"type":"play","game":"op-mismo-valor"}}]},{"id":"gym-a-numeros-1","after":["alg-11","alg-12b","alg-12c"],"todas":true,"level":2,"title":"Las baldosas que sobraron","strategy":"Contar sin los extremos y mirar solo lo que sobra","steps":[{"ex":{"type":"play","game":"rr-entre-enteros"}},{"ex":{"type":"play","game":"rr-casi-cien"}},{"ex":{"type":"play","game":"rr-viajes"}}]},{"id":"gym-a-numeros-2","after":["alg-11b","alg-11c","alg-12d"],"todas":true,"level":2,"title":"El listón de la puerta","strategy":"Del reparto al lado, del lado a la diagonal y de ahí al tramo que se acepta","steps":[{"ex":{"type":"play","game":"rr-reparte-panelas"}},{"ex":{"type":"play","game":"rr-regla-carpintero"}},{"ex":{"type":"play","game":"rr-calibrador"}}]},{"id":"gym-a-numeros-3","after":["alg-11c","alg-12d"],"todas":true,"level":3,"title":"La tapa del tanque","strategy":"Encerrar un irracional, compararlo y comprobar con π","steps":[{"ex":{"type":"play","game":"rr-baldosa-diagonal"}},{"ex":{"type":"play","game":"rr-acota-raiz"}},{"ex":{"type":"play","game":"de-compara-decimales"}},{"ex":{"type":"play","game":"rr-rueda-pi"}}]},{"id":"gym-a-numeros-4","after":["alg-11","alg-11b"],"todas":true,"level":3,"title":"El promedio que esconde dos números","strategy":"Volver del decimal periódico a los enteros que lo formaron","steps":[{"ex":{"type":"play","game":"rr-generatriz-pura"}},{"ex":{"type":"play","game":"dv-primer-multiplo"}},{"ex":{"type":"play","game":"rr-donde-cae"}},{"ex":{"type":"play","game":"sg-salto-falta"}}]},{"id":"gym-a-numeros-5","after":["alg-12b","alg-12c","alg-12d"],"todas":true,"level":3,"title":"La hoja de cálculo del paseo","strategy":"Simplificar sin borrar de más, despejar y volver a comprobar","steps":[{"ex":{"type":"play","game":"rr-cancela-mal"}},{"ex":{"type":"play","game":"op-llena-cajas"}},{"ex":{"type":"play","game":"rr-cumplen"}},{"ex":{"type":"play","game":"rr-rectangulo-parte"}}]},{"id":"gym-a-razones-1","after":["alg-12","alg-12e"],"todas":true,"level":2,"title":"El mural del patio","strategy":"Del plano a la compra","steps":[{"ex":{"type":"play","game":"rz-plano-casa"}},{"ex":{"type":"play","game":"rz-balanza-prop"}},{"ex":{"type":"play","game":"rz-razon-equiv"}}]},{"id":"gym-a-razones-2","after":["alg-12e","alg-12f","alg-13"],"todas":true,"level":2,"title":"El pedido de uniformes","strategy":"Pasa por la unidad y mira lo que falta","steps":[{"ex":{"type":"play","game":"rz-costureras"}},{"ex":{"type":"play","game":"rz-tiro-cien"}},{"ex":{"type":"play","game":"rz-tabla-inversa"}}]},{"id":"gym-a-razones-3","after":["alg-13c","alg-13d"],"todas":true,"level":2,"title":"La rebaja del morral","strategy":"Encadena los factores","steps":[{"ex":{"type":"play","game":"rz-precio-original"}},{"ex":{"type":"play","game":"rz-cuanto-subio"}},{"ex":{"type":"play","game":"rz-factor-total"}}]},{"id":"gym-a-razones-4","after":["alg-12","alg-12e"],"todas":true,"level":3,"title":"Los vasos de la feria","strategy":"Primero cuánto hace falta, después cómo comprarlo","steps":[{"ex":{"type":"play","game":"rz-cruzados"}},{"ex":{"type":"play","game":"rz-compara-ofertas"}},{"ex":{"type":"play","game":"op-llena-cajas"}},{"ex":{"type":"play","game":"de-alcanza-plata"}}]},{"id":"gym-a-razones-5","after":["alg-12","alg-12f","alg-13"],"todas":true,"level":3,"title":"La ambulancia y la vereda","strategy":"Del tanque al mapa","steps":[{"ex":{"type":"play","game":"rz-tanque-porc"}},{"ex":{"type":"play","game":"fr-de-cantidad"}},{"ex":{"type":"play","game":"rz-gasolina"}},{"ex":{"type":"play","game":"rz-escala-mapa"}}]},{"id":"gym-a-razones-6","after":["alg-13","alg-13c","alg-13d"],"todas":true,"level":3,"title":"El letrero más grande","strategy":"Compara lo que sale del bolsillo","steps":[{"ex":{"type":"play","game":"rz-dos-descuentos"}},{"ex":{"type":"play","game":"rz-ahorro-porc"}},{"ex":{"type":"play","game":"rz-iva"}},{"ex":{"type":"play","game":"rz-etiqueta-desc"}}]},{"id":"gym-a-potencias-5","after":["alg-21a","alg-21b"],"todas":true,"level":2,"title":"Boletas que no se repiten","strategy":"Pasar todo a la misma base y mirar solo los exponentes","steps":[{"ex":{"type":"play","game":"pt-paquetes"}},{"ex":{"type":"play","game":"pt-doblar"}},{"ex":{"type":"play","game":"pt-tren"}}]},{"id":"gym-a-potencias-6","after":["alg-22a","alg-22b"],"todas":true,"level":2,"title":"El sendero de la huerta","strategy":"Juntar áreas, nunca lados, y simplificar al final","steps":[{"ex":{"type":"play","game":"pt-lote"}},{"ex":{"type":"play","game":"pt-junta-cuadrados"}},{"ex":{"type":"play","game":"pt-saca-parejas"}}]},{"id":"gym-a-potencias-7","after":["alg-21a","alg-21b"],"todas":true,"level":3,"title":"La cascada de seda","strategy":"Contar duplicaciones y armar el mismo exponente de varias formas","steps":[{"ex":{"type":"play","game":"sg-salto-falta"}},{"ex":{"type":"play","game":"pt-balanza"}},{"ex":{"type":"play","game":"pt-valen-igual"}},{"ex":{"type":"play","game":"pt-escalera"}}]},{"id":"gym-a-potencias-8","after":["alg-22a","alg-22b"],"todas":true,"level":3,"title":"La vara que no cabía","strategy":"Del volumen a la arista y de la arista a las dos diagonales","steps":[{"ex":{"type":"play","game":"pt-cubo-raiz"}},{"ex":{"type":"play","game":"pt-acota"}},{"ex":{"type":"play","game":"pt-ladrillos"}},{"ex":{"type":"play","game":"cuelga-decimales"}}]},{"id":"gym-a-logaritmos-1","after":["ari-logaritmos-1","ari-logaritmos-2"],"todas":true,"level":2,"title":"El torneo en línea","strategy":"Cuenta rondas, no jugadores","steps":[{"ex":{"type":"play","game":"crece-factor"}},{"ex":{"type":"play","game":"lg-tacha-factores"}},{"ex":{"type":"play","game":"lg-junta-factores"}}]},{"id":"gym-a-logaritmos-2","after":["ari-logaritmos-1","ari-logaritmos-2","ari-logaritmos-3"],"todas":true,"level":2,"title":"Cuatro relojes a la vez","strategy":"De veces a decibeles","steps":[{"ex":{"type":"play","game":"lg-regla-diez"}},{"ex":{"type":"play","game":"lg-regla-dato"}},{"ex":{"type":"play","game":"lg-dentro-primero"}}]},{"id":"gym-a-logaritmos-3","after":["ari-logaritmos-1","ari-logaritmos-2","ari-logaritmos-3"],"todas":true,"level":3,"title":"Buscar entre miles de nombres","strategy":"Cuenta los cortes y lo que cuesta cada uno","steps":[{"ex":{"type":"play","game":"lg-entre-dos"}},{"ex":{"type":"play","game":"lg-lanza-leyes"}},{"ex":{"type":"play","game":"lg-salta-potencias"}},{"ex":{"type":"play","game":"lg-lanza-mezcla"}}]},{"id":"gym-a-logaritmos-4","after":["ari-logaritmos-1","ari-logaritmos-2"],"todas":true,"level":3,"title":"El molino y el generador","strategy":"Cuenta duplicaciones y compra cajas","steps":[{"ex":{"type":"play","game":"lg-ascensor"}},{"ex":{"type":"play","game":"sg-pasos-entre"}},{"ex":{"type":"play","game":"lg-valen"}},{"ex":{"type":"play","game":"de-alcanza-plata"}}]},{"id":"gym-a-medidas-1","after":["ari-medidas-1","ari-medidas-2"],"todas":true,"level":2,"title":"La gelatina del bazar","strategy":"Una sola unidad de principio a fin","steps":[{"ex":{"type":"play","game":"md-jarra-mezcla"}},{"ex":{"type":"play","game":"md-envases-litro"}},{"ex":{"type":"play","game":"md-balanza-bolsas"}}]},{"id":"gym-a-medidas-2","after":["ari-medidas-1","ari-medidas-3"],"todas":true,"level":2,"title":"La salida al mirador","strategy":"Del ritmo al reloj","steps":[{"ex":{"type":"play","game":"md-tabla-punto"}},{"ex":{"type":"play","game":"md-rapidez-hora"}},{"ex":{"type":"play","game":"md-reloj-antes"}}]},{"id":"gym-a-medidas-3","after":["ari-medidas-1","ari-medidas-2"],"todas":true,"level":3,"title":"El aguacero guardado","strategy":"Seguir el agua y mirar por dónde se escapa","steps":[{"ex":{"type":"play","game":"convierte-unidades"}},{"ex":{"type":"play","game":"rz-tanque-porc"}},{"ex":{"type":"play","game":"md-tanque-litros"}},{"ex":{"type":"play","game":"md-pasa-de"}}]},{"id":"gym-a-medidas-4","after":["ari-medidas-1","ari-medidas-3"],"todas":true,"level":3,"title":"Que no se pierda el frío","strategy":"Parte el viaje en tramos","steps":[{"ex":{"type":"play","game":"fr-de-cantidad"}},{"ex":{"type":"play","game":"md-dial-hora"}},{"ex":{"type":"play","game":"op-que-sobra"}},{"ex":{"type":"play","game":"md-mas-rapido"}}]},{"id":"gym-a-problemas-1","after":["ari-problemas-1","ari-problemas-2","ari-problemas-4"],"todas":true,"level":2,"title":"La decoración de la fiesta","strategy":"Del promedio al total y del total al vuelto","steps":[{"ex":{"type":"play","game":"pb-suma-total"}},{"ex":{"type":"play","game":"pb-tiro-pasos"}},{"ex":{"type":"play","game":"pb-vaca-vuelto"}}]},{"id":"gym-a-problemas-2","after":["ari-problemas-2","ari-problemas-3","ari-problemas-4"],"todas":true,"level":2,"title":"Las jarras de cerámica","strategy":"Primero la deuda, después la ganancia","steps":[{"ex":{"type":"play","game":"pb-escalera-interes"}},{"ex":{"type":"play","game":"pb-plan-tienda"}},{"ex":{"type":"play","game":"pb-bolsa-partes"}}]},{"id":"gym-a-problemas-3","after":["ari-problemas-3","ari-problemas-4"],"todas":true,"level":3,"title":"El horno de la panadería","strategy":"Sigue cada peso hasta el final","steps":[{"ex":{"type":"play","game":"rz-etiqueta-desc"}},{"ex":{"type":"play","game":"pb-ano-en-meses"}},{"ex":{"type":"play","game":"convierte-unidades"}},{"ex":{"type":"play","game":"pb-revisa-respuesta"}}]},{"id":"gym-a-problemas-4","after":["ari-problemas-1","ari-problemas-2","ari-problemas-4"],"todas":true,"level":3,"title":"La buseta de la vereda","strategy":"Un límite que se va llenando","steps":[{"ex":{"type":"play","game":"pb-entra-sale"}},{"ex":{"type":"play","game":"op-que-sobra"}},{"ex":{"type":"play","game":"fr-reparto"}},{"ex":{"type":"play","game":"md-pasa-de"}}]},{"id":"gym-i-datos-1","after":["icf-ma-datos-1","icf-ma-datos-2"],"level":2,"title":"El torneo de lectura","strategy":"De la gráfica al promedio","steps":[{"ex":{"type":"play","game":"pasa-tabla"}},{"ex":{"type":"play","game":"dato-para-promedio"}}]},{"id":"gym-i-datos-2","after":["icf-ma-datos-3"],"level":3,"title":"La noticia del barrio","strategy":"Desconfía del dibujo y de la muestra","steps":[{"ex":{"type":"play","game":"sube-piso"}},{"ex":{"type":"play","game":"se-concluye"}}]},{"id":"gym-i-texto-1","after":["icf-lc-literal-1"],"level":2,"title":"El cable de la loma","strategy":"Idea, prueba, voces y deducción","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-texto-2","after":["icf-lc-literal-2"],"level":3,"title":"Las palabras del cable","strategy":"Probar y tirar el hilo","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-esquema"}}]},{"id":"gym-i-estado-1","after":["icf-sc-constitucion-2"],"level":2,"title":"El pozo de Las Brisas","strategy":"De quién es el derecho","steps":[{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-estado-2","after":["icf-sc-constitucion-1"],"level":3,"title":"Quién hace qué","strategy":"El verbo dice la rama","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-poder"}}]},{"id":"gym-i-notice-1","after":["icf-en-avisos-1"],"level":2,"title":"Saturday at the sports centre","strategy":"Cada aviso dice a quién va y cuándo vale","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-notice-2","after":["icf-en-avisos-2"],"level":3,"title":"The food festival","strategy":"Juntar dos datos y leer la palabra que cambia el sentido","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-mc-1","after":["icf-ma-cuentas-1","icf-ma-cuentas-2"],"level":2,"title":"La rifa del barrio","strategy":"Cada cifra en su lugar","steps":[{"ex":{"type":"play","game":"mc-ruedas"}},{"ex":{"type":"play","game":"mc-billetes"}}]},{"id":"gym-i-mc-2","after":["icf-ma-cuentas-2","icf-ma-cuentas-3"],"level":3,"title":"La bodega de la plaza","strategy":"Tablas que ordenan","steps":[{"ex":{"type":"play","game":"mc-empaca"}},{"ex":{"type":"play","game":"mc-cintas"}}]},{"id":"gym-i-fr-1","after":["icf-ma-frecuencias-1","icf-ma-frecuencias-2"],"level":2,"title":"El cine del barrio","strategy":"Contar y después acumular","steps":[{"ex":{"type":"play","game":"fr-apila"}},{"ex":{"type":"play","game":"fr-peldanos"}}]},{"id":"gym-i-fr-2","after":["icf-ma-frecuencias-2","icf-ma-frecuencias-3"],"level":3,"title":"La piscina de las dos sedes","strategy":"Leer la figura y comparar partes","steps":[{"ex":{"type":"play","game":"fr-lee-histo"}},{"ex":{"type":"play","game":"fr-porcientos"}}]},{"id":"gym-i-base-1","after":["icf-ma-base-1","icf-ma-base-2"],"level":2,"title":"El paseo al páramo","strategy":"Un cambio a la vez","steps":[{"ex":{"type":"play","game":"termometro-cambio"}},{"ex":{"type":"play","game":"parte-de-parte"}}]},{"id":"gym-i-base-2","after":["icf-ma-base-3","icf-ma-base-4"],"level":3,"title":"La tienda del barrio","strategy":"Factores y pasos al revés","steps":[{"ex":{"type":"play","game":"factor-final"}},{"ex":{"type":"play","game":"maquina-formula"}}]},{"id":"gym-i-potencias-1","after":["icf-ma-potencias-1","icf-ma-potencias-2"],"level":2,"title":"La cancha del barrio","strategy":"El lado y los ceros","steps":[{"ex":{"type":"play","game":"patio-cuadrado"}},{"ex":{"type":"play","game":"saltos-de-diez"}}]},{"id":"gym-i-potencias-2","after":["icf-ma-potencias-2","icf-ma-potencias-3"],"level":3,"title":"El mapa del dron","strategy":"Coordenadas con signo","steps":[{"ex":{"type":"play","game":"ubica-punto"}},{"ex":{"type":"play","game":"mide-tramo"}}]},{"id":"gym-i-leer-1","after":["icf-lc-bases-1","icf-lc-bases-2"],"level":2,"title":"El cuaderno del fiado","strategy":"Tema, idea y palabra","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-evidencia"}}]},{"id":"gym-i-leer-2","after":["icf-lc-bases-3","icf-lc-bases-4"],"level":3,"title":"La quebrada que volvió","strategy":"Conectores y mapa","steps":[{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-inferir-1","after":["icf-lc-inferir-1","icf-lc-inferir-2"],"level":2,"title":"La nota en la nevera","strategy":"Pistas y propósito","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-inferir-2","after":["icf-lc-inferir-2","icf-lc-inferir-3"],"level":3,"title":"La reseña del almuerzo","strategy":"Hechos, opiniones y propósito","steps":[{"ex":{"type":"play","game":"lc-tijera"}},{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-tiempo-1","after":["icf-sc-bases-1","icf-sc-bases-2"],"level":2,"title":"La estación que volvió a abrir","strategy":"Siglos, orden y lugar","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-ubica"}}]},{"id":"gym-i-tiempo-2","after":["icf-sc-bases-2","icf-sc-bases-3"],"level":3,"title":"El acueducto de la vereda","strategy":"Norma, autoridad y Estado","steps":[{"ex":{"type":"play","game":"sc-camino"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-poder"}}]},{"id":"gym-i-ciudadania-1","after":["icf-sc-ciudadania-1","icf-sc-ciudadania-2"],"level":2,"title":"La ruta escolar de la vereda","strategy":"Derecho, deber, favor y nivel","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-ciudadania-2","after":["icf-sc-ciudadania-2","icf-sc-ciudadania-3"],"level":3,"title":"La feria de las lenguas","strategy":"Diversidad e igualdad","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-primeros-1","after":["icf-en-base-1","icf-en-base-2"],"level":2,"title":"El campamento de Santa Marta","strategy":"Quién es quién y a qué hora","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-primeros-2","after":["icf-en-base-3","icf-en-base-4"],"level":3,"title":"La casa de huéspedes","strategy":"Dónde está cada cosa y qué se puede hacer","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-palabras-1","after":["icf-en-palabras-1","icf-en-palabras-2"],"level":2,"title":"El almuerzo de la salida","strategy":"Precios, pedidos y lo que duele","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-palabras-2","after":["icf-en-palabras-3","icf-en-palabras-4"],"level":3,"title":"De Barranquilla a Ipiales","strategy":"Clima, maleta y camino","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-verbos-1","after":["icf-en-verbos-1","icf-en-verbos-2"],"level":2,"title":"La panadería de Tunja","strategy":"Costumbre o ahora mismo","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-verbos-2","after":["icf-en-verbos-2","icf-en-verbos-3"],"level":3,"title":"El correo de Sergio","strategy":"Lo que pasó y lo que pasa ahora","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-modales-1","after":["icf-en-modales-1","icf-en-modales-2"],"level":2,"title":"El campamento en el parque","strategy":"Regla, consejo o condición","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-modales-2","after":["icf-en-modales-2","icf-en-modales-3"],"level":3,"title":"La finca cafetera","strategy":"Proceso, planes y reglas","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-prop-1","after":["icf-ma-proporcion-1","icf-ma-proporcion-3"],"level":2,"title":"La cooperativa","strategy":"Partes iguales y trabajo fijo","steps":[{"ex":{"type":"play","game":"corta-reparto"}},{"ex":{"type":"play","game":"rectangulo-trabajo"}}]},{"id":"gym-i-prop-2","after":["icf-ma-proporcion-2","icf-ma-proporcion-4"],"level":3,"title":"Precios y carreteras","strategy":"Factores y diferencias","steps":[{"ex":{"type":"play","game":"dos-cambios"}},{"ex":{"type":"play","game":"reloj-caza"}}]},{"id":"gym-i-arma-1","after":["icf-lc-estructura-1","icf-lc-estructura-2"],"level":2,"title":"La cancha que pintamos","strategy":"Oficios, bisagras y voces","steps":[{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-arma-2","after":["icf-lc-estructura-3"],"level":3,"title":"La voz del recreo","strategy":"Quién dice, qué imagen y cómo es","steps":[{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-voz-1","after":["icf-sc-participacion-1"],"level":2,"title":"La mina de La Esperanza","strategy":"Mecanismo según el propósito","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-urna"}},{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-grafica"}}]},{"id":"gym-i-voz-2","after":["icf-sc-participacion-2","icf-sc-participacion-3"],"level":3,"title":"El puente que nunca terminaron","strategy":"Cada entidad, su pregunta","steps":[{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-puerta"}}]},{"id":"gym-i-chat-1","after":["icf-en-dialogos-1"],"level":2,"title":"First trip alone","strategy":"La palabra que pregunta dice qué dato se responde","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-chat-2","after":["icf-en-dialogos-2","icf-en-dialogos-3"],"level":3,"title":"At the hostel desk","strategy":"Cortesía, sentimiento y la fórmula que encaja","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-azar-1","after":["icf-ma-azar-1","icf-ma-azar-2"],"level":2,"title":"Uniformes y cargos","strategy":"Y multiplica; el orden decide","steps":[{"ex":{"type":"play","game":"arbol-ramas"}},{"ex":{"type":"play","game":"cuantos-candidatos"}}]},{"id":"gym-i-azar-2","after":["icf-ma-azar-3","icf-ma-azar-4"],"level":3,"title":"La bolsa y los sensores","strategy":"Entre quiénes y todo menos ninguno","steps":[{"ex":{"type":"play","game":"iguala-urnas"}},{"ex":{"type":"play","game":"falla-cuadrado"}}]},{"id":"gym-i-tesis-1","after":["icf-lc-argumento-1"],"level":2,"title":"Adiós a los pitillos","strategy":"Tesis, razón y respuesta","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-esquema"}}]},{"id":"gym-i-tesis-2","after":["icf-lc-argumento-2"],"level":3,"title":"El peso de los datos","strategy":"Creer más o creer menos","steps":[{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-evidencia"}}]},{"id":"gym-i-actor-1","after":["icf-sc-perspectivas-1"],"level":2,"title":"La cancha de las seis","strategy":"Posición, interés y actor","steps":[{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-actor-2","after":["icf-sc-perspectivas-2","icf-sc-perspectivas-3"],"level":3,"title":"Turnos y prejuicios","strategy":"Hecho contra etiqueta","steps":[{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-gram-1","after":["icf-en-gramatica-1"],"level":2,"title":"Grandma\'s sewing machine","strategy":"La palabra de tiempo decide el verbo","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-gram-2","after":["icf-en-gramatica-2","icf-en-gramatica-3"],"level":3,"title":"Choosing a farm for the trip","strategy":"Comparar con cuidado y leer el conector","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-medida-1","after":["icf-ma-medida-1","icf-ma-medida-2"],"level":2,"title":"La placa y la plazoleta","strategy":"Completar y quitar","steps":[{"ex":{"type":"play","game":"marco-hueco"}},{"ex":{"type":"play","game":"anillo-justo"}}]},{"id":"gym-i-medida-2","after":["icf-ma-medida-3"],"level":3,"title":"El tanque y el embudo","strategy":"Capas, tercios y litros","steps":[{"ex":{"type":"play","game":"litros-nivel"}},{"ex":{"type":"play","game":"piramide-altura"}}]},{"id":"gym-i-lit-1","after":["icf-lc-literario-1"],"level":2,"title":"El paraguas rojo","strategy":"Voces, imágenes y lo que no se dice","steps":[{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-lit-2","after":["icf-lc-literario-2","icf-lc-literario-3"],"level":3,"title":"Una flor terca","strategy":"Repetición, imagen, tema y tono","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-fuentes-1","after":["icf-sc-fuentes-1"],"level":2,"title":"El puente de Agua Clara","strategy":"Tipo y propósito","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-fuentes-2","after":["icf-sc-fuentes-2","icf-sc-fuentes-3"],"level":3,"title":"Lo que prueba y lo que calla","strategy":"Límites y conclusiones","steps":[{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-corto-1","after":["icf-en-corto-1"],"level":2,"title":"The trip to the Botanical Garden","strategy":"Quién escribe, para qué y qué hay que hacer","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-corto-2","after":["icf-en-corto-2"],"level":3,"title":"The bicycle library","strategy":"Idea principal, sentido figurado y razones","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-lineal-1","after":["icf-ma-lineal-1","icf-ma-lineal-2"],"level":2,"title":"La bicicleta alquilada","strategy":"Fijo y por cada uno","steps":[{"ex":{"type":"play","game":"tarifa-recta"}},{"ex":{"type":"play","game":"llega-presupuesto"}}]},{"id":"gym-i-lineal-2","after":["icf-ma-lineal-3"],"level":3,"title":"Dos planes de internet","strategy":"El cruce decide","steps":[{"ex":{"type":"play","game":"cruce-planes"}},{"ex":{"type":"play","game":"zona-conviene"}}]},{"id":"gym-i-filo-1","after":["icf-lc-filosofico-1"],"level":2,"title":"¿Es bueno olvidar?","strategy":"Caso imaginado, consecuencia y tesis","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-filo-2","after":["icf-lc-filosofico-2"],"level":3,"title":"¿Qué es un amigo?","strategy":"Distinguir, objetar y precisar","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-sist-1","after":["icf-sc-sistemico-1"],"level":2,"title":"Menos peces en Puerto Lindo","strategy":"Detonante, fondo y cadena","steps":[{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-red"}}]},{"id":"gym-i-sist-2","after":["icf-sc-sistemico-2","icf-sc-sistemico-3"],"level":3,"title":"Motores y manglares","strategy":"Efectos y dimensiones","steps":[{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-largo-1","after":["icf-en-largo-1"],"level":2,"title":"Reading at seventy","strategy":"Primero la idea general, después los detalles","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-largo-2","after":["icf-en-largo-2"],"level":3,"title":"The cafeteria letter","strategy":"Para qué escribe, con qué razones y qué pide","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-forma-1","after":["icf-ma-forma-1","icf-ma-forma-2"],"level":2,"title":"La carpa y el mástil","strategy":"Ángulos, cierre y cuadrados","steps":[{"ex":{"type":"play","game":"tercer-lado"}},{"ex":{"type":"play","game":"cateto-falta"}}]},{"id":"gym-i-forma-2","after":["icf-ma-forma-3","icf-ma-forma-4"],"level":3,"title":"Sombras y razones","strategy":"El mismo factor","steps":[{"ex":{"type":"play","game":"sombra-poste"}},{"ex":{"type":"play","game":"razones-tres"}}]},{"id":"gym-i-disco-1","after":["icf-lc-discontinuo-1"],"level":2,"title":"La etiqueta","strategy":"Leer cifras, comparar y mirar la letra pequeña","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-balanza"}}]},{"id":"gym-i-disco-2","after":["icf-lc-discontinuo-2","icf-lc-discontinuo-3"],"level":3,"title":"La reunión","strategy":"Globos, gestos y crítica","steps":[{"ex":{"type":"play","game":"lc-vineta"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-hist-1","after":["icf-sc-historia-1","icf-sc-historia-2"],"level":2,"title":"La familia de Charalá","strategy":"Fechas, rutas y causas","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-ruta"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-fuente"}}]},{"id":"gym-i-hist-2","after":["icf-sc-historia-3"],"level":3,"title":"El pacto","strategy":"Del pacto cerrado a la Constitución abierta","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-vocab-1","after":["icf-en-vocabulario-1"],"level":2,"title":"A weekend job at the bakery","strategy":"Cada verbo con su compañía","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-vocab-2","after":["icf-en-vocabulario-2"],"level":3,"title":"The blog about the Gold Museum","strategy":"La forma de la palabra y el conector dicen el sentido","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-ecua-1","after":["icf-ma-ecuaciones-1","icf-ma-ecuaciones-2"],"level":2,"title":"El marco y el cuadrado","strategy":"Plantear y completar","steps":[{"ex":{"type":"play","game":"ancho-del-marco"}},{"ex":{"type":"play","game":"cuadrado-falta"}}]},{"id":"gym-i-ecua-2","after":["icf-ma-ecuaciones-3","icf-ma-ecuaciones-4"],"level":3,"title":"Recibos y bordes","strategy":"Restar y decidir el borde","steps":[{"ex":{"type":"play","game":"resta-recibos"}},{"ex":{"type":"play","game":"pinta-intervalo"}}]},{"id":"gym-i-evalua-1","after":["icf-lc-evalua-1"],"level":2,"title":"La canasta de los celulares","strategy":"Supuesto, límite e intención","steps":[{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-evalua-2","after":["icf-lc-evalua-2","icf-lc-evalua-3"],"level":3,"title":"Crema Juventud Total","strategy":"Medir, comparar y mirar quién habla","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-mundo-1","after":["icf-sc-mundo-1","icf-sc-mundo-2"],"level":2,"title":"La sala del museo","strategy":"Periodos, lugares, causas y cifras","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-grafica"}}]},{"id":"gym-i-mundo-2","after":["icf-sc-mundo-3"],"level":3,"title":"El banco del parque","strategy":"Apartheid: fechas, formas, salida y mapa","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-tematico"}}]},{"id":"gym-i-infer-1","after":["icf-en-inferencia-1"],"level":2,"title":"The new girl","strategy":"Los gestos dicen lo que nadie dice","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-infer-2","after":["icf-en-inferencia-2"],"level":3,"title":"The trip or the computers?","strategy":"Hechos, opiniones, razones y un cambio de idea","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-argu-1","after":["icf-ma-argumenta-1","icf-ma-argumenta-2"],"level":2,"title":"El club de los múltiplos","strategy":"Dirección y contraejemplo","steps":[{"ex":{"type":"play","game":"deduce-seguro"}},{"ex":{"type":"play","game":"tumba-todos"}}]},{"id":"gym-i-argu-2","after":["icf-ma-argumenta-3"],"level":3,"title":"¿Se puede saber?","strategy":"Una sola respuesta","steps":[{"ex":{"type":"play","game":"alcanza-o-no"}},{"ex":{"type":"play","game":"datos-que-sobran"}}]},{"id":"gym-i-compara-1","after":["icf-lc-comparar-1"],"level":2,"title":"El parque nuevo","strategy":"Lo común, lo distinto y quién lo dice","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-voces"}}]},{"id":"gym-i-compara-2","after":["icf-lc-comparar-2"],"level":3,"title":"Wifi gratis en el parque","strategy":"Cómo responde un texto al otro","steps":[{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-geo-1","after":["icf-sc-geografia-1"],"level":2,"title":"El viaje de Valentina","strategy":"Mapas, altura y población","steps":[{"ex":{"type":"play","game":"sc-ruta"}},{"ex":{"type":"play","game":"sc-pinta"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-geo-2","after":["icf-sc-geografia-2"],"level":3,"title":"La represa del río","strategy":"Tres patas y una mesa","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-red"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-plata-1","after":["icf-ma-finanzas-1"],"level":2,"title":"El ahorro de la moto","strategy":"Sumar lo mismo","steps":[{"ex":{"type":"play","game":"plazo-simple"}},{"ex":{"type":"play","game":"plazo-compuesto"}}]},{"id":"gym-i-plata-2","after":["icf-ma-finanzas-2"],"level":3,"title":"La bicicleta a plazos","strategy":"Volver y completar","steps":[{"ex":{"type":"play","game":"antes-del-iva"}},{"ex":{"type":"play","game":"cuotas-justas"}}]},{"id":"gym-i-econo-1","after":["icf-sc-economia-1"],"level":2,"title":"La feria del mango","strategy":"Curvas, poder e impuestos","steps":[{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-econo-2","after":["icf-sc-economia-2","icf-sc-economia-3"],"level":3,"title":"La fábrica que llegó","strategy":"Cadena global, empleo y efectos","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-red"}}]},{"id":"gym-i-curva-1","after":["icf-ma-curvas-1","icf-ma-curvas-2"],"level":2,"title":"El puente y el cultivo","strategy":"Simetría y factores","steps":[{"ex":{"type":"play","game":"vertice-parabola"}},{"ex":{"type":"play","game":"veces-factor"}}]},{"id":"gym-i-curva-2","after":["icf-ma-curvas-3","icf-ma-curvas-4"],"level":3,"title":"La marea y la recta","strategy":"Centro y cortes","steps":[{"ex":{"type":"play","game":"amplitud-onda"}},{"ex":{"type":"play","game":"corte-ejes"}}]},{"id":"gym-i-modelo-1","after":["icf-sc-modelos-1"],"level":2,"title":"La carretera del resguardo","strategy":"Conceptos en un caso","steps":[{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-modelo-2","after":["icf-sc-modelos-2"],"level":3,"title":"Los buses de Santa Fe","strategy":"Lógicas y consecuencias","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-urna"}}]},{"id":"gym-i-espa-1","after":["icf-ma-espacio-1","icf-ma-espacio-2"],"level":2,"title":"El logo y la pila","strategy":"Un movimiento a la vez","steps":[{"ex":{"type":"play","game":"rota-punto"}},{"ex":{"type":"play","game":"vista-frente"}}]},{"id":"gym-i-espa-2","after":["icf-ma-espacio-3"],"level":3,"title":"El terreno","strategy":"Restar y promediar","steps":[{"ex":{"type":"play","game":"cuarto-vertice"}},{"ex":{"type":"play","game":"punto-medio"}}]},{"id":"gym-i-disp-1","after":["icf-ma-dispersion-1","icf-ma-dispersion-2"],"level":2,"title":"Los tiros al aro","strategy":"Equilibrio y caja","steps":[{"ex":{"type":"play","game":"desvios-cero"}},{"ex":{"type":"play","game":"arma-caja"}}]},{"id":"gym-i-disp-2","after":["icf-ma-dispersion-3"],"level":3,"title":"El café y las horas","strategy":"Tendencia y causa","steps":[{"ex":{"type":"play","game":"predice-nube"}},{"ex":{"type":"play","game":"causa-o-no"}}]},{"id":"gym-i-nume-1","after":["icf-ma-numeros-1","icf-ma-numeros-2"],"level":2,"title":"La célula y el coro","strategy":"Coma y cruce","steps":[{"ex":{"type":"play","game":"coma-cientifica"}},{"ex":{"type":"play","game":"cruce-grupos"}}]},{"id":"gym-i-nume-2","after":["icf-ma-numeros-3"],"level":3,"title":"La escalera y la hormiga","strategy":"Saltos y mitades","steps":[{"ex":{"type":"play","game":"que-termino"}},{"ex":{"type":"play","game":"mitades-faltan"}}]},{"id":"gym-i-medir-1","after":["icf-cn-medir-1","icf-cn-medir-2"],"level":2,"title":"La limonada de la feria","strategy":"Pasar a la misma unidad antes de medir","steps":[{"ex":{"type":"play","game":"medir-balanza-pesas"}},{"ex":{"type":"play","game":"medir-dos-probetas"}},{"ex":{"type":"play","game":"medir-cajitas-jarra"}}]},{"id":"gym-i-medir-2","after":["icf-cn-medir-3","icf-cn-medir-4"],"level":3,"title":"Aguacero en la vereda","strategy":"Leer el ritmo de un cambio y lo que se conserva","steps":[{"ex":{"type":"play","game":"medir-tanque-historia"}},{"ex":{"type":"play","game":"medir-llaves-piscina"}},{"ex":{"type":"play","game":"medir-rio-alarma"}}]},{"id":"gym-i-moho-1","after":["icf-cn-indaga-1"],"level":2,"title":"La albahaca del huerto","strategy":"Grupos parejos, condiciones iguales","steps":[{"ex":{"type":"play","game":"indaga-reparte-grupos"}},{"ex":{"type":"play","game":"indaga-macetas-justas"}}]},{"id":"gym-i-moho-2","after":["icf-cn-indaga-2"],"level":3,"title":"La olla de la feria","strategy":"Relación, promedio y predicción con tope","steps":[{"ex":{"type":"play","game":"indaga-barras-dicen"}},{"ex":{"type":"play","game":"indaga-apoyo-promedio"}},{"ex":{"type":"play","game":"indaga-probeta-gotea"}}]},{"id":"gym-i-particulas-1","after":["icf-cn-particulas-1","icf-cn-particulas-2"],"level":2,"title":"El frasco de agua del kit","strategy":"Armar, etiquetar y revisar","steps":[{"ex":{"type":"play","game":"particulas-maquina-moleculas"}},{"ex":{"type":"play","game":"particulas-escribe-caja"}},{"ex":{"type":"play","game":"particulas-repara-frasco"}}]},{"id":"gym-i-particulas-2","after":["icf-cn-particulas-2","icf-cn-particulas-3"],"level":3,"title":"La fogata del campamento","strategy":"Sustancias y calor en una fogata","steps":[{"ex":{"type":"play","game":"particulas-dos-cajas"}},{"ex":{"type":"play","game":"particulas-predice-contacto"}},{"ex":{"type":"play","game":"particulas-curvas-rio"}}]},{"id":"gym-i-materia-1","after":["icf-cn-materia-1","icf-cn-materia-2"],"level":2,"title":"La sal que va y vuelve","strategy":"La sal disuelta sigue ahí","steps":[{"ex":{"type":"play","game":"materia-lupa-mezcla"}},{"ex":{"type":"play","game":"materia-huevo-sal"}},{"ex":{"type":"play","game":"materia-salina-sol"}}]},{"id":"gym-i-materia-2","after":["icf-cn-materia-3"],"level":3,"title":"Cristales de cloruro de potasio","strategy":"De la curva a los cristales","steps":[{"ex":{"type":"play","game":"materia-curva-solub"}},{"ex":{"type":"play","game":"materia-enfria-cristal"}},{"ex":{"type":"play","game":"materia-vaso-saturado"}}]},{"id":"gym-i-mov-1","after":["icf-cn-movimiento-2"],"level":2,"title":"La caja de la mudanza","strategy":"Neta cero no es quieto","steps":[{"ex":{"type":"play","game":"movimiento-equilibra-flecha"}},{"ex":{"type":"play","game":"movimiento-contra-neta"}}]},{"id":"gym-i-mov-2","after":["icf-cn-movimiento-1","icf-cn-movimiento-3"],"level":3,"title":"De la rampa a la torre","strategy":"Ganar lo mismo cada segundo","steps":[{"ex":{"type":"play","game":"movimiento-estrobo"}},{"ex":{"type":"play","game":"movimiento-suelta-reloj"}},{"ex":{"type":"play","game":"movimiento-saco-globo"}}]},{"id":"gym-i-atomo-1","after":["icf-cn-atomo-1"],"level":2,"title":"El litio de la batería","strategy":"Del promedio al ion","steps":[{"ex":{"type":"play","game":"atomo-mezcla-isotopos"}},{"ex":{"type":"play","game":"atomo-octeto-suelta"}}]},{"id":"gym-i-atomo-2","after":["icf-cn-atomo-2"],"level":3,"title":"Tres frascos sin etiqueta","strategy":"Del comportamiento al enlace","steps":[{"ex":{"type":"play","game":"atomo-estufa-molecular"}},{"ex":{"type":"play","game":"atomo-pareja-tabla"}},{"ex":{"type":"play","game":"atomo-comparte-hidrogenos"}}]},{"id":"gym-i-energia-1","after":["icf-cn-energia-1"],"level":2,"title":"La montaña rusa de la feria","strategy":"Todo en julios","steps":[{"ex":{"type":"play","game":"energia-suelta-carro"}},{"ex":{"type":"play","game":"energia-lomo"}}]},{"id":"gym-i-energia-2","after":["icf-cn-energia-2"],"level":3,"title":"El paseo de olla","strategy":"Lo que uno cede, el otro lo gana","steps":[{"ex":{"type":"play","game":"energia-mezcla-tina"}},{"ex":{"type":"play","game":"energia-suelta-equilibrio"}},{"ex":{"type":"play","game":"energia-termo"}}]},{"id":"gym-i-cel-1","after":["icf-cn-celula-1"],"level":2,"title":"El suero del laboratorio","strategy":"Primero la concentración, después hacia dónde va el agua","steps":[{"ex":{"type":"play","game":"celula-suero-globulo"}},{"ex":{"type":"play","game":"celula-pepino-vasos"}},{"ex":{"type":"play","game":"celula-gota-pared"}}]},{"id":"gym-i-cel-2","after":["icf-cn-celula-2","icf-cn-celula-3"],"level":3,"title":"Una letra de menos en la insulina","strategy":"Del gen a la proteína y de la proteína al cuerpo","steps":[{"ex":{"type":"play","game":"celula-transcribe-arn"}},{"ex":{"type":"play","game":"celula-corre-marco"}},{"ex":{"type":"play","game":"celula-insulina-dosis"}}]},{"id":"gym-i-og-1","after":["icf-cn-organelos-1","icf-cn-organelos-2"],"level":2,"title":"El músculo de la ciclista","strategy":"Reconocer, comparar y hacer la cuenta","steps":[{"ex":{"type":"play","game":"organelos-rotulos-cruzados"}},{"ex":{"type":"play","game":"organelos-cuantas-mitos"}},{"ex":{"type":"play","game":"organelos-regla-seis"}}]},{"id":"gym-i-og-2","after":["icf-cn-organelos-3","icf-cn-organelos-4"],"level":3,"title":"De la mata de papa al almuerzo","strategy":"Seguir la materia de la hoja a la célula","steps":[{"ex":{"type":"play","game":"organelos-puertas"}},{"ex":{"type":"play","game":"organelos-piezas-cadena"}},{"ex":{"type":"play","game":"organelos-enzima-cortes"}}]},{"id":"gym-i-reac-1","after":["icf-cn-reacciones-1","icf-cn-reacciones-2"],"level":2,"title":"La estufa de gas natural","strategy":"Receta, límite y rendimiento","steps":[{"ex":{"type":"play","game":"reacciones-quemador-propano"}},{"ex":{"type":"play","game":"reacciones-limite-tanques"}},{"ex":{"type":"play","game":"reacciones-rendimiento-medidor"}}]},{"id":"gym-i-reac-2","after":["icf-cn-reacciones-3"],"level":3,"title":"El estanque de los peces","strategy":"Contar dieces y emparejar","steps":[{"ex":{"type":"play","game":"reacciones-dieces-escala"}},{"ex":{"type":"play","game":"reacciones-acuario-ajusta"}},{"ex":{"type":"play","game":"reacciones-antiacido-justo"}}]},{"id":"gym-i-eco-1","after":["icf-cn-ecosistemas-1","icf-cn-ecosistemas-2"],"level":2,"title":"La laguna de la vereda","strategy":"Quién come a quién y adónde va la materia","steps":[{"ex":{"type":"play","game":"ecosistemas-pisos"}},{"ex":{"type":"play","game":"ecosistemas-laguna-verde"}},{"ex":{"type":"play","game":"ecosistemas-pila"}}]},{"id":"gym-i-eco-2","after":["icf-cn-ecosistemas-3"],"level":3,"title":"La sabana inundable","strategy":"Signos, lazos y capacidad de carga","steps":[{"ex":{"type":"play","game":"ecosistemas-signos"}},{"ex":{"type":"play","game":"ecosistemas-vecinos"}},{"ex":{"type":"play","game":"ecosistemas-cupo"}}]},{"id":"gym-i-gas-1","after":["icf-cn-gases-1"],"level":2,"title":"El baño María","strategy":"Qué paredes se mueven","steps":[{"ex":{"type":"play","game":"gases-lata-y-globo"}},{"ex":{"type":"play","game":"gases-globo-congelador"}}]},{"id":"gym-i-gas-2","after":["icf-cn-gases-2"],"level":3,"title":"La soda para el jabón","strategy":"Seguir el soluto","steps":[{"ex":{"type":"play","game":"gases-soda-matraz"}},{"ex":{"type":"play","game":"gases-diluye-jarra"}},{"ex":{"type":"play","game":"gases-mezcla-jarras"}}]},{"id":"gym-i-here-1","after":["icf-cn-herencia-1","icf-cn-herencia-2"],"level":2,"title":"El maíz de la vereda","strategy":"Del polen a la cosecha","steps":[{"ex":{"type":"play","game":"herencia-fabrica-gametos"}},{"ex":{"type":"play","game":"herencia-cosecha-esperada"}}]},{"id":"gym-i-here-2","after":["icf-cn-herencia-3"],"level":3,"title":"La infección que volvió","strategy":"Las que quedan se multiplican","steps":[{"ex":{"type":"play","game":"herencia-antibiotico-dias"}},{"ex":{"type":"play","game":"herencia-reloj-bacterias"}},{"ex":{"type":"play","game":"herencia-censo-despues"}}]},{"id":"gym-i-onda-1","after":["icf-cn-ondas-1"],"level":2,"title":"Las olas del lago","strategy":"Medir la onda y después su viaje","steps":[{"ex":{"type":"play","game":"ondas-mide-cuerda"}},{"ex":{"type":"play","game":"ondas-cresta-orilla"}}]},{"id":"gym-i-onda-2","after":["icf-cn-ondas-2"],"level":3,"title":"Pesca en la represa","strategy":"Ecos para medir, luz que se quiebra","steps":[{"ex":{"type":"play","game":"ondas-sonda-fondo"}},{"ex":{"type":"play","game":"ondas-tres-rayos"}},{"ex":{"type":"play","game":"ondas-arpon-pez"}}]},{"id":"gym-i-elec-1","after":["icf-cn-electrico-1"],"level":2,"title":"La incubadora del club","strategy":"Ohm para el voltaje, serie para repartirlo","steps":[{"ex":{"type":"play","game":"electrico-pilas-ohm"}},{"ex":{"type":"play","game":"electrico-serie-reparto"}}]},{"id":"gym-i-elec-2","after":["icf-cn-electrico-2"],"level":3,"title":"La grúa de la chatarrería","strategy":"Del electroimán al tablero","steps":[{"ex":{"type":"play","game":"electrico-grua-clips"}},{"ex":{"type":"play","game":"electrico-taco-salta"}},{"ex":{"type":"play","game":"electrico-alambre-justo"}}]},{"id":"gym-i-cts-1","after":["icf-cn-cts-1","icf-cn-cts-2"],"level":2,"title":"La nevera de las vacunas","strategy":"Energía para proteger a tiempo","steps":[{"ex":{"type":"play","game":"cts-contador-kwh"}},{"ex":{"type":"play","game":"cts-panel-se-paga"}},{"ex":{"type":"play","game":"cts-vacuna-a-tiempo"}}]},{"id":"gym-i-cts-2","after":["icf-cn-cts-3"],"level":3,"title":"La vitamina contra el resfriado","strategy":"Pesar la prueba, medir el efecto, repetir","steps":[{"ex":{"type":"play","game":"cts-escalera-prueba"}},{"ex":{"type":"play","game":"cts-puntos-diferencia"}},{"ex":{"type":"play","game":"cts-repite-estudio"}}]},{"id":"gym-gva-sistemas-1","after":["geo-1"],"level":2,"title":"Los dos fertilizantes","strategy":"Dibuja y luego elimina","steps":[{"ex":{"type":"play","game":"cruce-de-rectas"}},{"ex":{"type":"play","game":"multiplo-elimina"}}]},{"id":"gym-gva-matrices-1","after":["geo-2"],"level":2,"title":"El pedido de la carpintería","strategy":"Primero las tallas, después las casillas","steps":[{"ex":{"type":"play","game":"domino-dimensiones"}},{"ex":{"type":"play","game":"columnas-del-pedido"}},{"ex":{"type":"play","game":"fila-por-columna"}}]},{"id":"gym-gva-sistemas-2","after":["geo-1","geo-3"],"level":3,"title":"El tráfico del centro","strategy":"Escalona, mira qué queda libre y acota","steps":[{"ex":{"type":"play","game":"pivote-o-libre"}},{"ex":{"type":"play","game":"red-de-flujo"}}]},{"id":"gym-gva-inversa-1","after":["geo-2","geo-4"],"level":3,"title":"La clave del mensaje","strategy":"Clave invertible, inversa y descifrado","steps":[{"ex":{"type":"play","game":"aplasta-paralelogramo"}},{"ex":{"type":"play","game":"formula-inversa"}},{"ex":{"type":"play","game":"descifra-pares"}}]},{"id":"gym-gva-inversa-2","after":["geo-5"],"level":2,"title":"La planta de concentrados","strategy":"Clave válida, inversa comprobada y pedidos","steps":[{"ex":{"type":"play","game":"gj-fila-de-ceros"}},{"ex":{"type":"play","game":"gj-comprueba-identidad"}},{"ex":{"type":"play","game":"gj-dosifica-mezclas"}}]},{"id":"gym-gva-area-2","after":["geo-6"],"level":2,"title":"El terreno en el plano","strategy":"Área por coordenadas y factor |det|","steps":[{"ex":{"type":"play","game":"lote-por-coordenadas"}},{"ex":{"type":"play","game":"area-signo-columnas"}},{"ex":{"type":"play","game":"sello-escala-area"}}]},{"id":"gym-gva-det-2","after":["geo-6","geo-7"],"level":3,"title":"La cadena de operaciones","strategy":"Triangula, sigue el factor y multiplica","steps":[{"ex":{"type":"play","game":"diagonal-y-factor"}},{"ex":{"type":"play","game":"rastro-determinante"}},{"ex":{"type":"play","game":"escala-todo-volumen"}},{"ex":{"type":"play","game":"maquinas-en-serie"}}]},{"id":"gym-gva-cramer-2","after":["geo-8"],"level":3,"title":"La fundición","strategy":"Determinante distinto de cero, luego Cramer","steps":[{"ex":{"type":"play","game":"rectas-paralelas-k"}},{"ex":{"type":"play","game":"cramer-lanza-incognita"}},{"ex":{"type":"play","game":"caja-aplastada-k"}},{"ex":{"type":"play","game":"cramer-tres-incognitas"}}]},{"id":"gym-gva-viento-3","after":["geo-9","geo-11"],"level":2,"title":"La avioneta fumigadora","strategy":"Resta el viento, mide con el coseno y ubica el cuadrante","steps":[{"ex":{"type":"play","game":"corrige-el-viento"}},{"ex":{"type":"play","game":"diagonal-por-coseno"}},{"ex":{"type":"play","game":"brujula-del-cuadrante"}}]},{"id":"gym-gva-ruta-3","after":["geo-12"],"level":2,"title":"El dron de la costa","strategy":"De dos instantes a la recta, sus formas y su perpendicular","steps":[{"ex":{"type":"play","game":"dron-por-dos-instantes"}},{"ex":{"type":"play","game":"convierte-forma-recta"}},{"ex":{"type":"play","game":"muelle-perpendicular"}},{"ex":{"type":"play","game":"instante-del-cruce"}}]},{"id":"gym-gva-vitrina-3","after":["geo-10","geo-11"],"level":3,"title":"La vitrina inclinada","strategy":"Cierra el paralelogramo, pruébalo y escribe sus puntos con los lados","steps":[{"ex":{"type":"play","game":"cuarto-vertice-marco"}},{"ex":{"type":"play","game":"diagonales-se-bisecan"}},{"ex":{"type":"play","game":"combina-dos-lados"}},{"ex":{"type":"play","game":"coordenadas-en-otra-base"}}]},{"id":"gym-gva-pueblos-3","after":["geo-13"],"level":3,"title":"El pozo de los tres pueblos","strategy":"Dos mediatrices se cortan en el punto que equidista de los tres","steps":[{"ex":{"type":"play","game":"mediatriz-en-fichas"}},{"ex":{"type":"play","game":"pozo-equidistante"}},{"ex":{"type":"play","game":"onda-de-antena"}}]},{"id":"gym-gva-rampa-4","after":["geo-14","geo-15"],"level":2,"title":"La rampa de carga","strategy":"Mide el ángulo con el coseno, parte el peso con la proyección y suma trabajos con el signo","steps":[{"ex":{"type":"play","game":"punto-transportador-3d"}},{"ex":{"type":"play","game":"peso-que-aprieta-rampa"}},{"ex":{"type":"play","game":"punto-trineo-trabajo"}}]},{"id":"gym-gva-carretera-4","after":["geo-16"],"level":2,"title":"La casa junto a la carretera","strategy":"De dos mojones a la normal; de la normal a la distancia y al ángulo","steps":[{"ex":{"type":"play","game":"normal-de-la-carretera"}},{"ex":{"type":"play","game":"casa-a-la-carretera"}},{"ex":{"type":"play","game":"angulo-entre-avenidas"}}]},{"id":"gym-gva-techo-4","after":["geo-16","geo-18"],"level":3,"title":"El techo de la bodega","strategy":"Tres puntos dan la normal; la normal da ángulos y distancias","steps":[{"ex":{"type":"play","game":"normal-de-tres-postes"}},{"ex":{"type":"play","game":"antena-sobre-el-techo"}},{"ex":{"type":"play","game":"baja-por-la-normal"}}]},{"id":"gym-gva-vitrina-4","after":["geo-17","geo-18"],"level":3,"title":"La vitrina inclinada","strategy":"El triple producto mide volúmenes; si vale cero, los puntos están en un plano","steps":[{"ex":{"type":"play","game":"pvec-tapa-columnas"}},{"ex":{"type":"play","game":"pvec-llena-oblicua"}},{"ex":{"type":"play","game":"cuarta-pata-de-la-tarima"}}]},{"id":"gym-gva-andamio-5","after":["geo-19","geo-21"],"level":2,"title":"La carga del andamio","strategy":"Equilibrio en el nudo, trabajo con signo y la sombra de la fuerza","steps":[{"ex":{"type":"play","game":"semaforo-dos-cables"}},{"ex":{"type":"play","game":"trabajo-total-resultante"}},{"ex":{"type":"play","game":"trabajo-componente-del-riel"}}]},{"id":"gym-gva-rio-5","after":["geo-19","geo-20"],"level":2,"title":"El bote del río","strategy":"Suma con la corriente, cierra el polígono de fuerzas y mira desde el otro móvil","steps":[{"ex":{"type":"play","game":"apunta-proa-corriente"}},{"ex":{"type":"play","game":"nudo-equilibrante"}},{"ex":{"type":"play","game":"acercamiento-mas-cercano"}}]},{"id":"gym-gva-giros-5","after":["geo-21"],"level":3,"title":"El taller de los giros","strategy":"Fuerza por brazo, signo de r₁F₂ − r₂F₁ y momentos que se cancelan","steps":[{"ex":{"type":"play","game":"momento-angulo-del-empuje"}},{"ex":{"type":"play","game":"momento-sentido-de-giro"}},{"ex":{"type":"play","game":"momento-balancin-equilibrio"}},{"ex":{"type":"play","game":"momento-suelta-la-tuerca"}}]},{"id":"gym-gva-feria-5","after":["geo-20","geo-21"],"level":3,"title":"La feria de los empujes","strategy":"Signo del trabajo, la parte de la fuerza que trabaja y el vuelo como suma de flechas","steps":[{"ex":{"type":"play","game":"trabajo-signo-de-cada-fuerza"}},{"ex":{"type":"play","game":"trabajo-empuje-carrito"}},{"ex":{"type":"play","game":"tiro-tres-flechas"}}]},{"id":"gym-gva-antena-6","after":["geo-22"],"level":2,"title":"La antena del mirador","strategy":"Foco y directriz, completar el cuadrado y leer p en la figura","steps":[{"ex":{"type":"play","game":"equidista-foco-directriz"}},{"ex":{"type":"play","game":"foco-de-la-ecuacion"}},{"ex":{"type":"play","game":"receptor-de-la-antena"}},{"ex":{"type":"play","game":"camion-bajo-el-arco"}}]},{"id":"gym-gva-parque-6","after":["geo-22"],"level":2,"title":"El parque de las curvas","strategy":"Tres puntos dan un sistema, el radio tangente es una distancia y el cuadrado se completa","steps":[{"ex":{"type":"play","game":"circulo-tres-postes-def"}},{"ex":{"type":"play","game":"aspersor-tangente-cerca"}},{"ex":{"type":"play","game":"parabola-completa-cuadrado"}}]},{"id":"gym-gva-sala-6","after":["geo-23"],"level":3,"title":"La sala ovalada","strategy":"Suma constante, cuadrados completos, c² = a² − b² y los focos que se escuchan","steps":[{"ex":{"type":"play","game":"cuerda-del-jardinero"}},{"ex":{"type":"play","game":"elipse-centro-y-semiejes"}},{"ex":{"type":"play","game":"ficha-de-la-elipse"}},{"ex":{"type":"play","game":"galeria-de-susurros"}}]},{"id":"gym-gva-trueno-6","after":["geo-23"],"level":3,"title":"El trueno y el barco","strategy":"Signos de A y C, rectángulo auxiliar, c² = a² + b² y la diferencia de distancias","steps":[{"ex":{"type":"play","game":"conica-por-signos"}},{"ex":{"type":"play","game":"rectangulo-auxiliar-hiperbola"}},{"ex":{"type":"play","game":"focos-de-la-hiperbola"}},{"ex":{"type":"play","game":"radar-de-dos-estaciones"}}]},{"id":"gym-lin-vectores-1","after":["lin-1"],"level":2,"title":"El gancho de la bodega","strategy":"Primero la combinación, después el recorrido","steps":[{"ex":{"type":"play","game":"lv-rejilla-oblicua"}},{"ex":{"type":"play","game":"lv-punta-cola"}}]},{"id":"gym-lin-vectores-2","after":["lin-2"],"level":2,"title":"La antena y el globo","strategy":"La distancia es la norma de la diferencia","steps":[{"ex":{"type":"play","game":"lv-equidista"}},{"ex":{"type":"play","game":"lv-dron-altura"}}]},{"id":"gym-lin-vectores-3","after":["lin-3"],"level":3,"title":"El techo inclinado del galpón","strategy":"Todo sale de la normal","steps":[{"ex":{"type":"play","game":"lv-poste-techo"}},{"ex":{"type":"play","game":"lv-distancia-plano"}},{"ex":{"type":"play","game":"lv-cruz-componentes"}}]},{"id":"gym-lin-vectores-4","after":["lin-3"],"level":3,"title":"La vela y el viento","strategy":"Partir un vector en dos piezas perpendiculares","steps":[{"ex":{"type":"play","game":"lv-componente-ortogonal"}},{"ex":{"type":"play","game":"lv-sombra-proyeccion"}},{"ex":{"type":"play","game":"lv-angulo-panel"}}]},{"id":"gym-lin-sistemas-1","after":["lin-4"],"level":2,"title":"El puesto de jugos","strategy":"Tres datos, un solo punto; después, un sistema equivalente","steps":[{"ex":{"type":"play","game":"ls-tres-rectas"}},{"ex":{"type":"play","game":"ls-equivalente"}}]},{"id":"gym-lin-sistemas-2","after":["lin-5"],"level":2,"title":"La fábrica de muebles","strategy":"Ceros bajo el pivote y luego de abajo hacia arriba","steps":[{"ex":{"type":"play","game":"ls-multiplicador-fila"}},{"ex":{"type":"play","game":"ls-sustitucion-atras"}}]},{"id":"gym-lin-sistemas-3","after":["lin-6"],"level":3,"title":"La mezcla con un ajuste k","strategy":"Primero el valor de k, después las libres y la solución","steps":[{"ex":{"type":"play","game":"ls-parametro-k"}},{"ex":{"type":"play","game":"ls-columnas-libres"}},{"ex":{"type":"play","game":"ls-arma-parametrica"}}]},{"id":"gym-lin-sistemas-4","after":["lin-6"],"level":3,"title":"Los dos senderos del parque","strategy":"Los valores especiales de k y la geometría de cada caso","steps":[{"ex":{"type":"play","game":"ls-recta-de-k"}},{"ex":{"type":"play","game":"ls-gira-paralela"}},{"ex":{"type":"play","game":"ls-rango-geometria"}}]},{"id":"gym-lin-matrices-1","after":["lin-10"],"level":2,"title":"La cocina del comedor","strategy":"Primero las tallas, después la mezcla","steps":[{"ex":{"type":"play","game":"lm-tallas-encajan"}},{"ex":{"type":"play","game":"lm-recetas-columnas"}}]},{"id":"gym-lin-matrices-2","after":["lin-11"],"level":2,"title":"La clave del candado","strategy":"Arma la inversa y deshaz","steps":[{"ex":{"type":"play","game":"lm-formula-dos"}},{"ex":{"type":"play","game":"lm-vuelve-origen"}}]},{"id":"gym-lin-matrices-3","after":["lin-12"],"level":3,"title":"La misma fábrica, otro pedido","strategy":"Factoriza una vez, sustituye dos","steps":[{"ex":{"type":"play","game":"lm-multiplicadores-l"}},{"ex":{"type":"play","game":"lm-cascada-l"}},{"ex":{"type":"play","game":"lm-atras-u"}}]},{"id":"gym-lin-matrices-4","after":["lin-13"],"level":3,"title":"La audiencia de tres medios","strategy":"Arma la transición, predice y cuenta caminos","steps":[{"ex":{"type":"play","game":"lm-columna-completa"}},{"ex":{"type":"play","game":"lm-flujo-ciudades"}},{"ex":{"type":"play","game":"lm-cuenta-caminos"}}]},{"id":"gym-lin-det-1","after":["lin-14"],"level":2,"title":"La placa y el filtro","strategy":"Del área al desarrollo","steps":[{"ex":{"type":"play","game":"ld-area-signo"}},{"ex":{"type":"play","game":"ld-sarrus"}}]},{"id":"gym-lin-det-2","after":["lin-15"],"level":2,"title":"Sin ver las matrices","strategy":"Factores de escala","steps":[{"ex":{"type":"play","game":"ld-propiedades-fichas"}},{"ex":{"type":"play","game":"ld-cadena-det"}}]},{"id":"gym-lin-det-3","after":["lin-14","lin-15"],"level":3,"title":"La pieza que debe caber","strategy":"Cofactores y luego escala","steps":[{"ex":{"type":"play","game":"ld-k-del-det"}},{"ex":{"type":"play","game":"ld-caja-escala"}}]},{"id":"gym-lin-det-4","after":["lin-16"],"level":3,"title":"La dieta del zoológico","strategy":"Cramer y la adjunta","steps":[{"ex":{"type":"play","game":"ld-cramer-fichas"}},{"ex":{"type":"play","game":"ld-adjunta-fichas"}}]},{"id":"gym-lin-esp-1","after":["lin-18"],"level":2,"title":"El dron y su corredor","strategy":"De las reglas a las tres pruebas","steps":[{"ex":{"type":"play","game":"le-distribuye"}},{"ex":{"type":"play","game":"le-recta-por-cero"}}]},{"id":"gym-lin-esp-2","after":["lin-19"],"level":2,"title":"Curvas y alturas","strategy":"Igualar coeficiente a coeficiente","steps":[{"ex":{"type":"play","game":"le-combina-curvas"}},{"ex":{"type":"play","game":"le-altura-en-plano"}}]},{"id":"gym-lin-esp-3","after":["lin-20"],"level":3,"title":"Tres curvas y un polígono","strategy":"Generar, depender y cerrar","steps":[{"ex":{"type":"play","game":"le-coef-faltante"}},{"ex":{"type":"play","game":"le-k-dependiente"}},{"ex":{"type":"play","game":"le-cierra-poligono"}}]},{"id":"gym-lin-esp-4","after":["lin-20"],"level":3,"title":"Lo que sobra","strategy":"Quitar lo repetido sin perder nada","steps":[{"ex":{"type":"play","game":"le-aplana-tercero"}},{"ex":{"type":"play","game":"le-sobra-uno"}},{"ex":{"type":"play","game":"le-multiplo-funcion"}}]},{"id":"gym-lin-bases-1","after":["lin-21"],"level":2,"title":"Los comandos del brazo pintor","strategy":"Primero se recorta lo que sobra, después se completa lo que falta","steps":[{"ex":{"type":"play","game":"lb-recorta-base"}},{"ex":{"type":"play","game":"lb-completa-base"}}]},{"id":"gym-lin-bases-2","after":["lin-22"],"level":2,"title":"La consola de mezcla","strategy":"El rango cuenta lo independiente; el nulo, lo que se cancela","steps":[{"ex":{"type":"play","game":"lb-rango-barra"}},{"ex":{"type":"play","game":"lb-nulo-flecha"}}]},{"id":"gym-lin-bases-3","after":["lin-21","lin-22"],"level":3,"title":"El informe de la planta","strategy":"La escalonada responde todo de una vez","steps":[{"ex":{"type":"play","game":"lb-rango-con-k"}},{"ex":{"type":"play","game":"lb-bases-de-a"}},{"ex":{"type":"play","game":"lb-relacion-columnas"}}]},{"id":"gym-lin-bases-4","after":["lin-23"],"level":3,"title":"Dos mapas del mismo almacén","strategy":"Traducir coordenadas con una matriz de cambio","steps":[{"ex":{"type":"play","game":"lb-matriz-cambio"}},{"ex":{"type":"play","game":"lb-aplica-cambio"}},{"ex":{"type":"play","game":"lb-dos-rejillas"}}]},{"id":"gym-lin-transformaciones-1","after":["lin-27"],"level":2,"title":"La gráfica que se corre","strategy":"Primero las columnas, después repetir","steps":[{"ex":{"type":"play","game":"lt-columnas-polinomio"}},{"ex":{"type":"play","game":"lt-aplica-veces"}}]},{"id":"gym-lin-isomorfismos-1","after":["lin-28"],"level":2,"title":"El mensaje cifrado","strategy":"La inversa deshace","steps":[{"ex":{"type":"play","game":"lt-deshace"}},{"ex":{"type":"play","game":"lt-descifra"}}]},{"id":"gym-lin-transformaciones-2","after":["lin-27"],"level":3,"title":"La base que simplifica","strategy":"Cambia de base y mira la diagonal","steps":[{"ex":{"type":"play","game":"lt-base-buena"}},{"ex":{"type":"play","game":"lt-imagen-base-b"}},{"ex":{"type":"play","game":"lt-orden-cambio"}}]},{"id":"gym-lin-isomorfismos-2","after":["lin-28"],"level":3,"title":"Guardar polinomios en una tabla","strategy":"Cuenta la dimensión","steps":[{"ex":{"type":"play","game":"lt-rejilla-coeficientes"}},{"ex":{"type":"play","game":"lt-polinomio-punto"}},{"ex":{"type":"play","game":"lt-deshaz-pasos"}}]},{"id":"gym-lin-propios-1","after":["lin-29"],"level":2,"title":"La lámina elástica","strategy":"Primero los valores propios, después la dirección","steps":[{"ex":{"type":"play","game":"lp-anula-determinante"}},{"ex":{"type":"play","game":"lp-alinea-propio"}}]},{"id":"gym-lin-propios-2","after":["lin-31"],"level":2,"title":"Bicicletas en la ciudad","strategy":"Lo que sale es lo que entra","steps":[{"ex":{"type":"play","game":"lp-reparto-que-no-cambia"}},{"ex":{"type":"play","game":"lp-cadena-tres"}}]},{"id":"gym-lin-propios-3","after":["lin-30"],"level":3,"title":"La tercera copia","strategy":"Diagonalizar y elevar la diagonal","steps":[{"ex":{"type":"play","game":"lp-arma-p-y-d"}},{"ex":{"type":"play","game":"lp-potencia-diagonal"}}]},{"id":"gym-lin-propios-4","after":["lin-31"],"level":3,"title":"El rastro de dos especies","strategy":"Fórmula cerrada, dirección dominante y tiempo continuo","steps":[{"ex":{"type":"play","game":"lp-formula-cerrada"}},{"ex":{"type":"play","game":"lp-hacia-donde-tiende"}},{"ex":{"type":"play","game":"lp-silla-de-montar"}}]},{"id":"gym-lin-ortogonal-1","after":["lin-32"],"level":2,"title":"El riel y el brazo","strategy":"Primero la dirección a 90°, después la longitud 1","steps":[{"ex":{"type":"play","game":"lw-recta-perpendicular"}},{"ex":{"type":"play","game":"lw-normaliza"}}]},{"id":"gym-lin-ortogonal-2","after":["lin-33"],"level":2,"title":"Dos antenas sin interferencia","strategy":"Quitar la sombra y guardar lo que se quitó","steps":[{"ex":{"type":"play","game":"lw-quita-sombra"}},{"ex":{"type":"play","game":"lw-arma-qr"}}]},{"id":"gym-lin-ortogonal-3","after":["lin-34"],"level":3,"title":"El termómetro que se calienta","strategy":"Las sumas primero, la recta después","steps":[{"ex":{"type":"play","game":"lw-arma-normales"}},{"ex":{"type":"play","game":"lw-recta-residuos"}}]},{"id":"gym-lin-ortogonal-4","after":["lin-35"],"level":3,"title":"El mapa con escalas","strategy":"Otro producto interno, la misma idea de sombra","steps":[{"ex":{"type":"play","game":"lw-ponderado"}},{"ex":{"type":"play","game":"lw-mejor-constante"}}]},{"id":"gym-lin-espectral-1","after":["lin-36"],"level":2,"title":"La membrana del tambor","strategy":"Primero los ejes, después las piezas","steps":[{"ex":{"type":"play","game":"lq-eje-elipse"}},{"ex":{"type":"play","game":"lq-suma-espectral"}}]},{"id":"gym-lin-formas-1","after":["lin-37"],"level":2,"title":"La placa caliente","strategy":"De la fórmula a la matriz, de la matriz a los ejes","steps":[{"ex":{"type":"play","game":"lq-forma-matriz"}},{"ex":{"type":"play","game":"lq-ecuacion-principal"}}]},{"id":"gym-lin-espectral-2","after":["lin-36"],"level":3,"title":"Los tres ejes del cristal","strategy":"Completa la base y luego deja que cada eje trabaje solo","steps":[{"ex":{"type":"play","game":"lq-tercer-eje"}},{"ex":{"type":"play","game":"lq-estira-componentes"}},{"ex":{"type":"play","game":"lq-potencia-espectral"}}]},{"id":"gym-lin-formas-2","after":["lin-37"],"level":3,"title":"El plato de la antena","strategy":"Gira a los ejes, ubica los extremos y busca los máximos","steps":[{"ex":{"type":"play","game":"lq-gira-conica"}},{"ex":{"type":"play","game":"lq-vertice-rotado"}},{"ex":{"type":"play","game":"lq-maximo-circulo"}}]}]'));
;
//#archivo js/inicio.js
// Aprender (Inicio), la lista de cursos y la portada de un curso (spec 2026-11-19-inicio-mis-cursos, pruebas tests/inicio-mis-cursos.test.js).
// Inicio muestra los cursos en grande y lo que se estudia ahora; Mis cursos, los cursos en que está inscrito el estudiante;
// la vista de un curso (pestaña interna 'learn', en app.js) empieza con una portada limpia. El gimnasio está en Practicar (js/practicar.js).

if (typeof ICON !== 'undefined') ICON.book = svg('<path d="M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z"/><path d="M5 19a2 2 0 0 0 2 2h12v-4"/><path d="M9 7.5h6"/>');

// El mundo que corresponde al nivel que lleva el estudiante en el curso c (y en el componente block, si hay uno abierto):
// el mundo abierto (s.open), o el de la primera lección sin hacer, o el último si ya terminó. Con componentes y ninguno
// abierto, el componente que se estudió por última vez (s.last, id de lección), como «Sigue aquí». s = { done, open, last }.
function courseLevelUi(c, block, s) {
  if (s.open != null && c.units[s.open]) return s.open;
  if (!block && c.blocks) {
    const lastU = c.units.find(u => u.lessons.some(l => l.id === s.last));
    block = c.blocks.find(b => b.id === lastU?.block) || c.blocks[0];
  }
  const idx = c.units.map((u, i) => (!block || u.block === block.id ? i : -1)).filter(i => i >= 0);
  return idx.find(i => c.units[i].lessons.some(l => !(s.done || {})[l.id])) ?? idx[idx.length - 1] ?? 0;
}

// Inscrito: está en S.misCursos o ya tiene alguna lección hecha. En el orden del catálogo, sin cursos que no existen.
function enrolledIds(s, courses) {
  const mine = new Set(s.misCursos || []), done = s.done || {};
  return courses.filter(c => mine.has(c.id) || c.units.some(u => u.lessons.some(l => done[l.id]))).map(c => c.id);
}

const courseExercises = c => c.units.reduce((t, u) => t + u.lessons.reduce((s, l) => s + l.ex.length, 0), 0);
const cursosInscritos = () => { const ids = enrolledIds(S, cursosVisibles()); return cursosVisibles().filter(c => ids.includes(c.id)); };
// Mis cursos: los comprados. En desarrollo y para el administrador (todo abierto), los inscritos.
const myCourses = () => (SIN_CANDADOS || cuentaEsAdmin() ? cursosInscritos() : cursosVisibles().filter(c => cursoComprado(c)));

// Inscribe un curso (sin repetir). renderLearn lo llama: el curso que se ve queda siempre en Mis cursos.
function enroll(id) {
  if ((S.misCursos || []).includes(id)) return;
  S.misCursos = [...(S.misCursos || []), id]; save();
}
// Abre un curso: lo inscribe y muestra su portada (mapa de mundos o, con componentes, la elección de componente).
function openCourse(id) {
  S.course = id; enroll(id);
  openWorld = null; openBlock = null; save();
  go('learn'); view.scrollTop = 0;
}

// ---- Inicio ----
// «Sigue aprendiendo» va dentro de cada curso, no en el Inicio ni en Mis cursos (pedido del 2026-11-19): la lección que toca
// en ese curso (o en su componente), el mundo, el avance y «Continuar». ls: las lecciones que cuenta el avance.
function continueCardHTML(c, cur, ls, conCurso = false) {
  const ui = c.units.findIndex(u => u.lessons.includes(cur)), u = c.units[ui], w = WORLDS[u.world] || { name: u.title };
  const blockName = c.blocks?.find(b => b.id === u.block)?.name, d = ls.filter(isDone).length;
  const i = ls.indexOf(cur), nx = ls[i + 1], next = nx && c.units.find(x => x.lessons.includes(nx))?.block === u.block ? nx : null;
  return `<section class="home-continue" aria-label="Sigue aprendiendo">
    <div class="hk-top">${courseArt(c, 'lg')}<div><p class="hk-eyebrow">${conCurso ? `${d ? 'Sigue en' : 'Empieza'} ${esc(c.name)}` : d ? 'Sigue aprendiendo' : 'Empieza aquí'}${blockName ? ` · ${esc(blockName)}` : ''}</p>
      <b class="hk-title">${esc(cur.title)}</b><span class="hk-sub">Mundo ${worldNo(c, ui)} · ${esc(w.name)}</span></div></div>
    <div class="hk-prog"><span class="mini-bar"><i style="width:${(d / ls.length) * 100}%"></i></span><small>${d}/${ls.length}</small></div>
    ${next ? `<p class="hk-next">Después: ${esc(next.title)}</p>` : ''}
    <button class="btn" data-continue>${d ? 'Continuar' : 'Empezar'} · +10 XP</button>
  </section>`;
}

// La lección que sigue en el último curso abierto o, si ya lo terminó, en otro de los suyos: va dentro del campo azul de la bienvenida (spec
// 2026-12-28-diseno-como-la-portada). Sin curso o sin lección pendiente, invita a elegir uno.
const hmSigue = mine => {
  const c = typeof courseById === 'function' && courseById(S.course), orden = [...mine].sort((x, y) => (y === c) - (x === c));
  for (const x of orden) { const cur = currentLesson(x); if (cur) return { c: x, cur }; }   // terminado el último, sigue otro de los suyos
  return null;
};
function hmSigueHTML(mine) {
  const sg = hmSigue(mine);
  if (!sg) return `<div class="hm-primer"><h2>${mine.length ? '¿Qué quieres aprender ahora?' : 'Elige tu primer curso'}</h2><p>${mine.length ? 'Vas al día. Abre otro curso o repasa uno tuyo.' : 'Cada lección se aprende moviendo las cosas, desde cero.'}</p><button class="btn" type="button" data-hm-cursos>Ver los cursos</button></div>`;
  const blk = typeof blockOf === 'function' && sg.c.blocks ? blockOf(sg.c, sg.cur) : null, ls = lessonsOf(sg.c).filter(l => !blk || blockOf(sg.c, l) === blk);
  return `<div class="hm-sigue" style="--c:${sg.c.color}">${continueCardHTML(sg.c, sg.cur, ls, true)}<button class="hm-vertodos" type="button" data-dk-cursos>Ver todos tus cursos ${ICON.right}</button></div>`;
}

// Saludo según la hora. Pura.
const hmSaludo = h => (h < 5 ? 'Buenas noches' : h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches');
// El día de hoy, arriba del saludo («Domingo 30 de noviembre»). Pura.
const hmFecha = d => { const t = d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''); return t[0].toUpperCase() + t.slice(1); };
// Filtros del Inicio: para qué sirve cada curso. Pura.
const HM_FILTROS = [['todos', 'Todos'], ['entrar', 'Entrar a la U', ['preuda', 'preicfes']], ['carrera', 'Para la carrera', ['aritmetica', 'algebra', 'trig', 'calc', 'geo', 'euc', 'int', 'lin', 'fis']]];
const hmPasa = (c, f) => { const x = HM_FILTROS.find(y => y[0] === f); return !x || !x[2] || x[2].includes(c.id); };
let hmFiltro = 'todos';
// Tarjeta de un curso (rediseño del 2026-11-30): su figura sobre un plato en 3D, como los niveles. La usan el Inicio del
// estudiante y el de docentes y gestores (js/equipo.js).
const cursoEscena = c => `<span class="hc-esc"><span class="hc-plato" aria-hidden="true"><i class="pl-lado"></i><span class="pl-cara"></span></span><span class="hc-art">${courseArt(c, 'xl')}</span></span>`;
const cursoCifras = (c, n) => `<span class="hc-stats">${ICON.book}${n} lecciones<span class="hc-ex"><span aria-hidden="true">· </span>${courseExercises(c)} ejercicios</span></span>`;
// Un día de la semana: plato encendido con la llama si hubo actividad, y los XP que se sumaron.
const hmDia = (x, xp) => `<li class="${x.lit ? 'lit' : ''}${x.today ? ' today' : ''}"${x.today ? ' aria-current="date"' : ''}><small>${x.l}</small><span class="hm-plato" aria-hidden="true"><i class="pl-lado"></i><span class="pl-cara">${x.lit ? ICON.flame : ''}</span></span><b aria-hidden="true">${xp ? `+${xp}` : ''}</b><span class="hm-sr">${x.lit ? `con actividad${xp ? `, ${xp} XP` : ''}` : 'sin actividad'}</span></li>`;

// Aro de avance alrededor de una figura.
const aroHTML = (p, dentro, cls = '') => `<span class="aro ${cls}" style="--p:${Math.max(0, Math.min(1, p)).toFixed(3)}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" pathLength="1"/><circle class="v" cx="50" cy="50" r="45" pathLength="1"/></svg><span class="aro-in">${dentro}</span></span>`;

function renderHome() {
  if (rolEquipo()) return renderHomeEquipo();   // js/equipo.js: docentes y gestores
  const mine = cursosInscritos(), sg = hmSigue(mine), now = new Date(), hoy = todayXP(), goalP = Math.min(1, hoy / S.goal), name = (S.name || '').trim().split(/\s+/)[0], racha = streakNow();
  const y = $('.hm', view) ? view.scrollTop : 0, sem = dkSemana(dkActive(now), now).map(x => (x.today && hoy ? { ...x, lit: true } : x)), b = activeTutorias(S.tutorias, +now)[0], nx = b ? null : nextFree(+now, []);
  const tarjeta = c => {
    const ls = lessonsOf(c), d = ls.filter(isDone).length, inscrito = mine.includes(c);
    return `<button class="hc-card${inscrito ? ' mio' : ''}" data-open="${c.id}" data-inclina style="--c:${c.color}" aria-label="${esc(c.name)}${inscrito ? `, ${d} de ${ls.length} lecciones` : ''}">
        ${cursoEscena(c)}
        <span class="hc-body"><b>${esc(c.name)}</b><span class="hc-tag">${esc(c.tagline || '')}</span>
          ${cursoCifras(c, ls.length)}
          ${inscrito ? `<span class="hc-prog"><span class="mini-bar"><i style="width:${(d / ls.length) * 100}%"></i></span><small>${d}/${ls.length}</small></span>` : ''}
          <span class="hc-go">${inscrito ? 'Entrar' : 'Empezar'} ${ICON.right}</span></span>
      </button>`;
  };
  view.innerHTML = `<div class="home"><div class="hm">
    <section class="hm-hero"><header class="home-head"><p>${hmFecha(now)}</p><h1>${hmSaludo(now.getHours())}${name ? `, ${esc(name)}` : ''}</h1></header>
      ${sg ? `<span class="hm-lam wnode-art" aria-hidden="true">${(WORLDS[sg.c.units.find(u => u.lessons.includes(sg.cur))?.world] || {}).art || ''}</span>` : `<span class="hm-robot" aria-hidden="true">${mascotSVG(mine.length ? 'cheer' : 'hola')}</span>`}
      ${hmSigueHTML(mine)}</section>
    <section class="hm-dia" aria-label="Tu día">
      <button class="hm-aro" type="button" data-dk="streak" data-inclina aria-label="Meta de hoy: ${hoy} de ${S.goal} XP. Ver tu actividad">${aroHTML(goalP, `<span class="hm-xp"><b>${hoy}</b> de ${S.goal} XP</span>`, goalP >= 1 ? 'lleno' : '')}</button>
      <div class="hm-dia-t"><p class="hm-meta">${goalP >= 1 ? '<b>¡Meta cumplida!</b> Todo lo que sigue es ganancia.' : hoy ? `Te faltan <b>${S.goal - hoy} XP</b> para tu meta de hoy.` : `Tu meta de hoy: <b>${S.goal} XP</b>, más o menos ${Math.ceil(S.goal / 10)} lecciones.`}</p>
        <div class="hm-chips"><button class="hm-racha" type="button" data-dk="streak">${ICON.flame}<span>${racha ? `<b>${racha} ${racha === 1 ? 'día' : 'días'}</b> de racha` : 'Empieza tu racha hoy'}</span>${ICON.right}</button><span class="hm-total" title="Experiencia total">${ICON.bolt}<span><b>${shortNum(S.xp)} XP</b><span class="hm-tl"> en total</span></span></span></div></div>
      <ol class="hm-sem" aria-label="Tu semana">${sem.map(x => hmDia(x, x.today ? hoy : (S.days || {})[x.k])).join('')}</ol></section>
    ${diagIcfInicioHTML()}${simulacrosHTML()}${metasHTML()}
    <section class="hm-cursos"><div class="hm-fila"><h2 class="home-h2">Cursos</h2><div class="hm-filtros" role="group" aria-label="Filtrar cursos">${HM_FILTROS.filter(f => cursosVisibles().some(c => hmPasa(c, f[0]))).map(f => `<button type="button" data-hm="${f[0]}" aria-pressed="${f[0] === hmFiltro}">${f[1]}</button>`).join('')}</div></div>
      <div class="home-courses"></div></section>
    ${rutasHTML()}
    <section class="hm-ase"><span class="hm-cal" aria-hidden="true">${(() => { const d = b ? tuDate(b.date) : nx ? tuDate(nx.date) : now; return `<small>${TU_MON[d.getMonth()]}</small><b>${d.getDate()}</b>`; })()}</span><div><h2>${b ? 'Tu próxima asesoría' : '¿Te enredas con un tema?'}</h2>
        <p>${b ? `<b>${esc(dayLabel(b.date, +now))}, ${hourLabel(b.time)}</b> · ${esc(tuCourse(b.course)?.name || 'Asesoría')}` : nx ? `Hay cupo con un profe: <b>${esc(dayLabel(nx.date, +now))}, ${hourLabel(nx.time)}</b>` : 'No quedan cupos esta semana.'}</p>
        <button class="btn ghost" type="button" data-dk="tutorias">${b ? 'Ver mi asesoría' : 'Separar asesoría'}</button></div></section>
    ${installEvt && !S.hideInstall ? `<section class="install-banner">
      <img src="icons/zuka-color-192.png" alt="" width="44" height="44">
      <div><b>Instala Zuka</b><p>Ábrela como app, incluso sin conexión.</p></div>
      <button class="btn brand sm" data-install>Instalar</button>
      <button class="icon-btn" data-hide-install aria-label="Ocultar">${ICON.x}</button>
    </section>` : ''}
  </div></div>`;
  metasBind(view); simulacrosBind(view); simIcfBind(view);
  $('.hm-sigue [data-continue]', view)?.addEventListener('click', () => startLesson(sg.c, sg.cur));
  $('.hm-sigue [data-dk-cursos]', view)?.addEventListener('click', () => go('cursos'));
  $('[data-hm-cursos]', view)?.addEventListener('click', () => $('.hm-cursos', view).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  const pintaCursos = () => {
    if (!cursosVisibles().some(c => hmPasa(c, hmFiltro))) hmFiltro = 'todos';
    // primero los cursos que ya está estudiando (ocupan una fila ancha)
    $('.home-courses', view).innerHTML = cursosVisibles().filter(c => hmPasa(c, hmFiltro)).sort((x, y) => mine.includes(y) - mine.includes(x)).map(tarjeta).join('');
    view.querySelectorAll('[data-hm]').forEach(k => k.setAttribute('aria-pressed', k.dataset.hm === hmFiltro));
    view.querySelectorAll('[data-open]').forEach(k => k.onclick = () => openCourse(k.dataset.open));
    inclina($('.home-courses', view));
  };
  view.querySelectorAll('[data-hm]').forEach(k => k.onclick = () => { hmFiltro = k.dataset.hm; pintaCursos(); });
  pintaCursos(); rutasBind(view); dkBind(view); inclina($('.hm-dia', view));
  $('[data-install]', view)?.addEventListener('click', promptInstall);
  $('[data-hide-install]', view)?.addEventListener('click', () => { S.hideInstall = true; save(); renderHome(); });
  view.scrollTop = y;
}
// Lo que se inclina hacia el puntero (solo ratón; nada con «reducir movimiento»).
function inclina(raiz) {
  if (!raiz || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  raiz.querySelectorAll('[data-inclina]').forEach(e => {
    e.onpointermove = ev => { const r = e.getBoundingClientRect(); e.style.setProperty('--ry', `${((ev.clientX - r.left) / r.width - .5) * 12}deg`); e.style.setProperty('--rx', `${(.5 - (ev.clientY - r.top) / r.height) * 10}deg`); };
    e.onpointerleave = () => { e.style.setProperty('--rx', '0deg'); e.style.setProperty('--ry', '0deg'); };
  });
}

// ---- Mis cursos (spec 2026-11-25-inicio-y-mis-cursos) ----
// Curso, componente y mundo que se miran: se recuerdan al volver.
const mcVe = { c: null, b: {}, u: {}, va: '' };   // va: por dónde iba; si avanzó o cambió de curso, se vuelve a lo que toca
const MC_PASO = 132;   // distancia entre mundos en el sendero
const mcY = i => 100 + 30 * Math.sin(i * 1.15);   // con sitio arriba para «Aquí vas» y abajo para «Mundo N»   // altura del mundo i (admite decimales, para el trazo)
// Trazo del sendero de n mundos. Pura.
const mcTrazo = n => Array.from({ length: (n - 1) * 10 + 1 }, (_, k) => `${k ? 'L' : 'M'}${(70 + k / 10 * MC_PASO).toFixed(1)} ${mcY(k / 10).toFixed(1)}`).join('');
// Hasta dónde va encendido: mundos completos seguidos, más la parte del que va a medias. `av`: avance 0–1 de cada mundo. Pura.
function mcHasta(av) {
  let i = 0; while (i < av.length && av[i] >= 1) i++;
  return Math.min(av.length - 1, i >= av.length ? av.length - 1 : i + av[i] * .999);
}
function renderMyCourses() {
  const mine = myCourses(), y = $('.mc', view) ? view.scrollTop : 0;
  const va = `${S.course}|${S.lastLesson}|${Object.keys(S.done).length}`;
  if (va !== mcVe.va) Object.assign(mcVe, { c: null, b: {}, u: {}, va });
  if (!mine.some(c => c.id === mcVe.c)) mcVe.c = (mine.find(c => c.id === S.course) || mine[0])?.id || null;
  view.innerHTML = `<div class="mycourses"><div class="mc">
    <header class="home-head mc-head"><div><h1>Tus cursos</h1>${mine.length ? '' : `<p>${cuentaDeColegio() ? 'Tu institución aún no te asigna cursos.' : 'Aún no has comprado ningún curso.'}</p>`}</div><button class="btn ${mine.length ? 'ghost' : 'brand'} sm mc-more" data-home${mine.length ? ' aria-label="Comprar más cursos"' : ''}>${mine.length ? '+ Más cursos' : 'Explorar cursos'}</button></header>
    ${mine.length ? `<div class="mc-list${mine.length > 1 ? '' : ' solo'}" role="group" aria-label="Tus cursos">${mine.map(c => {
      const ls = lessonsOf(c), d = ls.filter(isDone).length;
      return `<button class="mc-row" type="button" data-ve="${c.id}" style="--c:${c.color}">${cursoEscena(c)}<span class="mc-body"><b>${esc(c.name)}</b><small>${d} de ${ls.length}</small><span class="mini-bar" aria-hidden="true"><i style="width:${(d / ls.length) * 100}%"></i></span></span></button>`;
    }).join('')}</div><section class="mc-esc" aria-live="off"></section>`
    : `<div class="m-empty">${mascotSVG('duda')}<p>${cuentaDeColegio() ? 'Cuando tu institución te asigne un curso, aparecerá aquí con todos sus mundos.' : cursosConAcceso().length ? 'Tu prueba está en Aprender. Cuando compres un curso, aparecerá aquí con todos sus mundos.' : 'Cuando compres un curso, aparecerá aquí con todos sus mundos.'}</p></div>`}
  </div></div>`;
  $('[data-home]', view).onclick = () => openTienda('cursos');
  view.querySelectorAll('[data-ve]').forEach(b => b.onclick = () => { mcVe.c = b.dataset.ve; mcPinta(mine); });
  if (mine.length) mcPinta(mine, true);
  view.scrollTop = y;
}
function mcPinta(mine, primera = false) {
  const c = mine.find(x => x.id === mcVe.c), esc0 = $('.mc-esc', view), cur = currentLesson(c), ls = lessonsOf(c), d = ls.filter(isDone).length;
  view.querySelectorAll('[data-ve]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ve === c.id));
  if (primera) $(`[data-ve="${c.id}"]`, view)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  const acc = accesoCurso(Cuenta.accesos, c.id), al = cursoComprado(c, true), donde = cur && c.units.findIndex(u => u.lessons.includes(cur));
  const retos = gymRetos(c).flatMap(g => g.retos), est = Object.entries(S.gym || {}).reduce((t, [id, v]) => t + (retos.some(r => r.id === id) || id.startsWith(`cal-${c.id}-`) ? v.best || 0 : 0), 0);
  const mundos = c.units.filter(u => u.lessons.every(isDone)).length;
  if (c.blocks && !c.blocks.some(b => b.id === mcVe.b[c.id])) mcVe.b[c.id] = (cur && blockOf(c, cur)) || c.blocks[0].id;
  esc0.style.cssText = `--c:${c.color}`;
  const cifra = (v, t, cls = '') => `<span${cls ? ` class="${cls}"` : ''}><b>${v}</b><small>${t}</small></span>`;
  esc0.innerHTML = `<div class="mc-cab"><span class="mc-arte" data-inclina>${cursoEscena(c)}</span>
      <div class="mc-info"><h2>${esc(c.name)}</h2><p>${cur ? `${d ? 'Vas en' : 'Comienza por'} <b>${esc((WORLDS[c.units[donde].world] || { name: c.units[donde].title }).name)}</b>: ${esc(cur.title)}` : '¡Curso completado! Puedes repasar cualquier mundo.'}</p></div>
      <p class="mc-cifras">${cifra(`${Math.round(d / ls.length * 100)} %`, 'del curso')}${cifra(`${mundos}<i>/${c.units.length}</i>`, 'mundos')}${est ? cifra(`<i class="mc-star">★</i>${est}`, 'en el gimnasio') : ''}${acc.estado === 'pago' ? cifra(diasTexto(acc.dias), 'de acceso', acc.dias <= 7 ? 'poco' : '') : ''}</p>
      <div class="mc-acts"><button class="btn" type="button" data-entra>Entrar al curso ${ICON.right}</button>${acc.estado === 'vencido' ? '<button class="btn ghost" type="button" data-renueva>Renovar</button>' : ''}<button class="mc-mini" type="button" data-gim>${ICON.gym || ICON.bolt}<span>Gimnasio</span></button>${al ? `<button class="mc-mini" type="button" data-tut>${ICON.calendar}<span>Asesoría</span></button>` : ''}</div></div>
    ${c.blocks ? `<div class="mc-comps" role="group" aria-label="Componentes">${dkTramos(c, isDone).map(t => `<button type="button" data-comp="${t.b.id}">${blockArt(c, t.b)}<span><b>${esc(t.name)}</b><small>${t.d} de ${t.n} lecciones</small><span class="mini-bar" aria-hidden="true"><i style="width:${(t.d / t.n) * 100}%"></i></span></span></button>`).join('')}</div>` : ''}
    <div class="mc-ruta" tabindex="0" role="group" aria-label="Mundos. Desliza de lado para recorrerlos."></div><div class="mc-det" role="status"></div>`;
  $('[data-entra]', esc0).onclick = () => openCourse(c.id);
  const rn = $('[data-renueva]', esc0); if (rn) rn.onclick = () => openComprar(c.id);
  $('[data-gim]', esc0).onclick = () => { S.course = c.id; enroll(c.id); save(); mcVe.va = `${S.course}|${S.lastLesson}|${Object.keys(S.done).length}`; gymFocus = { course: c.id, ui: courseLevelUi(c, c.blocks?.find(b => b.id === mcVe.b[c.id]), { done: S.done, last: S.lastLesson }) }; go('gym'); view.scrollTop = 0; };
  const tt = $('[data-tut]', esc0); if (tt) tt.onclick = () => { tuElige(c); go('tutorias'); };
  esc0.querySelectorAll('[data-comp]').forEach(b => b.onclick = () => { mcVe.b[c.id] = b.dataset.comp; mcRuta(c, cur); });
  inclina(esc0); mcRuta(c, cur);
}
// El sendero: los mundos del curso (o del componente) en una ola que se recorre de lado; tocar uno lo muestra abajo.
function mcRuta(c, cur) {
  const esc0 = $('.mc-esc', view), ruta = $('.mc-ruta', esc0), bid = c.blocks ? mcVe.b[c.id] : null, clave = `${c.id}/${bid || ''}`;
  const idx = c.units.map((u, i) => (!bid || u.block === bid ? i : -1)).filter(i => i >= 0), aqui = bid ? currentLesson(c, bid) : cur, av = idx.map(i => c.units[i].lessons.filter(isDone).length / c.units[i].lessons.length);
  if (!idx.includes(mcVe.u[clave])) mcVe.u[clave] = idx.find(i => aqui && c.units[i].lessons.includes(aqui)) ?? idx[0];
  esc0.querySelectorAll('[data-comp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.comp === bid));
  const W = 140 + (idx.length - 1) * MC_PASO, D = mcTrazo(idx.length), lejos = idx.length > 1 ? mcHasta(av) / (idx.length - 1) : 0;
  ruta.innerHTML = `<div class="mc-lienzo" style="width:${W}px"><svg width="${W}" height="210" aria-hidden="true"><path d="${D}"/><path class="v" d="${D}" pathLength="1" style="--h:${lejos.toFixed(4)}"/></svg>${idx.map((ui, k) => {
    const u = c.units[ui], { w, wDone, all, closed } = worldInfo(c, u), here = !!aqui && u.lessons.includes(aqui);
    return `<button type="button" class="mc-mundo${all ? ' todo' : ''}${closed ? ' cerrado' : ''}${here ? ' aqui' : ''}" data-mu="${ui}" style="left:${70 + k * MC_PASO}px;top:${mcY(k).toFixed(1)}px;--p:${av[k].toFixed(3)};--c:${mundoColor(c, ui)}" aria-label="Mundo ${worldNo(c, ui)}: ${esc(w.name)}, ${wDone} de ${u.lessons.length} lecciones${here ? ', aquí vas' : ''}${closed ? ', cerrado' : ''}"><i class="pl-lado" aria-hidden="true"></i><span class="pl-cara"><span class="mm-art world-art">${w.art || ''}</span></span><span class="mm-n" aria-hidden="true">Mundo ${worldNo(c, ui)}</span>${all ? `<span class="mm-b">${ICON.star}</span>` : closed ? `<span class="mm-b">${ICON.lock}</span>` : ''}${here ? '<span class="mm-aqui" aria-hidden="true">Aquí vas</span>' : ''}</button>`;
  }).join('')}</div>`;
  const pon = (ui, foco) => {
    mcVe.u[clave] = ui;
    const u = c.units[ui], { w, wDone, closed } = worldInfo(c, u);
    ruta.querySelectorAll('[data-mu]').forEach(b => { const on = +b.dataset.mu === ui; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
    const det = $('.mc-det', esc0);
    det.style.setProperty('--c', mundoColor(c, ui));
    det.innerHTML = `<span class="md-art world-art" aria-hidden="true">${w.art || ''}</span><div><p class="md-n">Mundo ${worldNo(c, ui)} · ${wDone} de ${u.lessons.length} lecciones</p><h3>${esc(w.name)}</h3><ol class="md-lecs">${u.lessons.map((l, i) => `<li class="${isDone(l) ? 'ok' : l === aqui ? 'ya' : ''}"><span class="md-plato" aria-hidden="true"><i class="pl-lado"></i><span class="pl-cara">${isDone(l) ? ICON.check : i + 1}</span></span><span>${esc(l.title)}${isDone(l) ? '<span class="hm-sr"> (hecha)</span>' : l === aqui ? '<span class="hm-sr"> (aquí vas)</span>' : ''}</span></li>`).join('')}</ol>${closed ? '<p class="md-c">Se abre al avanzar por los mundos anteriores.</p>' : ''}<button class="btn" type="button" data-ir>Ir a este mundo ${ICON.right}</button></div>`;
    $('[data-ir]', esc0).onclick = () => { S.course = c.id; enroll(c.id); openBlock = c.blocks ? { course: c.id, id: u.block } : null; openWorld = { course: c.id, i: ui }; save(); go('learn'); };
    const n = $(`[data-mu="${ui}"]`, ruta);
    ruta.scrollTo({ left: n.offsetLeft + n.offsetWidth / 2 - ruta.clientWidth / 2, behavior: foco === 'salto' || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (foco === true) n.focus({ preventScroll: true });
  };
  let id = null, x0 = 0, s0 = 0, movio = false;   // con ratón también se arrastra
  ruta.onpointerdown = e => { movio = false; if (e.pointerType !== 'mouse' || e.button) return; id = e.pointerId; x0 = e.clientX; s0 = ruta.scrollLeft; };
  ruta.onpointermove = e => { if (e.pointerId !== id) return; if (!e.buttons) { id = null; ruta.classList.remove('mano'); return; } if (!movio && Math.abs(e.clientX - x0) > 6) { movio = true; ruta.setPointerCapture(id); ruta.classList.add('mano'); } if (movio) ruta.scrollLeft = s0 - (e.clientX - x0) / zk(); };
  ruta.onpointerup = ruta.onpointercancel = e => { if (e.pointerId === id) { id = null; ruta.classList.remove('mano'); } };
  ruta.onclick = e => { if (movio) { movio = false; return; } const b = e.target.closest('[data-mu]'); if (b) pon(+b.dataset.mu); };
  ruta.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); const i = Math.max(0, Math.min(idx.length - 1, idx.indexOf(mcVe.u[clave]) + k)); pon(idx[i], true); };
  pon(mcVe.u[clave], 'salto');
}

// Portada limpia de un curso o de un componente: enlace a Mis cursos, dibujo grande, título, descripción y cifras.
function courseHeadHTML(c, block) {
  const ls = block ? lessonsOf(c).filter(l => c.units.find(u => u.lessons.includes(l))?.block === block.id) : lessonsOf(c);
  const units = block ? c.units.filter(u => u.block === block.id) : c.units;
  const ex = units.reduce((t, u) => t + u.lessons.reduce((s, l) => s + l.ex.length, 0), 0), d = ls.filter(isDone).length;
  return `${block ? '' : `<button class="ch-back" data-courses>${ICON.back}<span>Aprender</span></button>`}
    <header class="course-head">
      ${courseArt(c, 'xl')}
      ${block ? `<p class="ch-eyebrow">Componente ${c.blocks.indexOf(block) + 1} · ${esc(c.name)}</p>` : c.level ? `<p class="ch-eyebrow">${esc(c.level)}</p>` : ''}
      <h1>${esc(block ? block.name : c.name)}</h1>
      <p class="ch-sub">${esc(block ? block.desc : c.tagline || '')}</p>
      <p class="ch-stats"><span>${ICON.book}${ls.length} lecciones</span><span>${ICON.target}${ex} ejercicios</span></p>
      ${d ? `<div class="ch-prog"><span class="mini-bar"><i style="width:${(d / ls.length) * 100}%"></i></span><small>${d}/${ls.length}</small></div>` : ''}
    </header>`;
}
function bindCourseHead() { $('[data-courses]', view)?.addEventListener('click', () => go(menuActivo('learn', panelGestor()))); }

// ---- la pesa del gimnasio ----
// Mancuerna en relieve sobre una base (pedido del 2026-11-19): discos con costado y cara, en los colores del curso
// (--g1..--g4, de ART_PAL; ver gymFabColors); la base toma los tonos del tema (--gb*, --gd*, en css/styles.css).
// Se dibuja con el eje horizontal y luego se inclina; la cara visible de los discos mira a la izquierda.
const GYM_3D = (() => {
  const plate = (x0, x1, face) => `<rect x="${Math.min(x0, x1)}" y="-13" width="${Math.abs(x1 - x0)}" height="26" fill="url(#gf-g)"/>
    <rect x="${Math.min(x0, x1)}" y="-13" width="${Math.abs(x1 - x0)}" height="26" fill="url(#gf-s)"/>
    <ellipse cx="${x1}" cy="0" rx="4.6" ry="13" fill="url(#gf-g)"/><ellipse cx="${x1}" cy="0" rx="4.6" ry="13" fill="url(#gf-s)"/>
    <ellipse cx="${x0}" cy="0" rx="4.6" ry="13" fill="url(#gf-g)"/><ellipse cx="${x0}" cy="0" rx="4.6" ry="13" fill="#fff" opacity=".38"/>
    ${face ? `<ellipse cx="${x0 - .3}" cy="0" rx="1.6" ry="3.8" style="fill:var(--g4)" opacity=".5"/>` : ''}`;
  return `<svg class="gf-art" viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <linearGradient id="gf-g" gradientUnits="userSpaceOnUse" x1="-20" y1="0" x2="20" y2="0">
      <stop offset="0" style="stop-color:var(--g1)"/><stop offset=".5" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient>
    <linearGradient id="gf-s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" style="stop-color:var(--g4)" stop-opacity=".35"/></linearGradient>
    <radialGradient id="gf-b" cx=".5" cy=".35" r=".7">
      <stop offset="0" style="stop-color:var(--gb1)"/><stop offset="1" style="stop-color:var(--gb2)"/></radialGradient>
    <radialGradient id="gf-d" cx=".5" cy=".3" r=".75">
      <stop offset="0" style="stop-color:var(--gd1)"/><stop offset="1" style="stop-color:var(--gd2)"/></radialGradient>
    <radialGradient id="gf-h" cx=".5" cy=".5" r=".5">
      <stop offset="0" style="stop-color:var(--g2)" stop-opacity=".55"/><stop offset=".6" style="stop-color:var(--g3)" stop-opacity=".2"/><stop offset="1" style="stop-color:var(--g3)" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="32" cy="52" rx="30" ry="11" fill="url(#gf-h)"/>
  <ellipse cx="32" cy="48" rx="25" ry="10.5" fill="url(#gf-b)"/>
  <ellipse cx="32" cy="47.2" rx="25" ry="10.5" fill="none" style="stroke:var(--grim)" stroke-width=".8"/>
  <ellipse cx="32" cy="47.5" rx="19" ry="7.4" fill="url(#gf-d)"/>
  <ellipse cx="33" cy="47" rx="12" ry="3.6" style="fill:var(--g4)" opacity=".3"/>
  <g class="gf-db"><g transform="translate(32 28) rotate(-36)">
    ${plate(10, 19, false)}
    <rect x="-10" y="-3.6" width="20" height="7.2" rx="1" fill="url(#gf-g)"/><rect x="-10" y="-3.6" width="20" height="7.2" rx="1" fill="url(#gf-s)"/>
    ${plate(-19, -10, true)}
  </g></g>
</svg>`;
})();

// Degradado de la pesa: tono claro → color del curso → su acento; --g4 es la sombra.
function gymFabColors(c) {
  const p = (typeof ART_PAL !== 'undefined' && ART_PAL[c.id]) || {};
  return `--c:${c.color};--g1:${p.soft || c.color};--g2:${p.blue || c.color};--g3:${p.sun || c.color};--g4:${p.deep || c.color}`;
}
;
//#archivo js/practicar.js
// Practicar (spec 2026-12-30-interfaz-nueva, pruebas tests/interfaz-nueva.test.js): todo lo que sirve para practicar un curso en un
// solo lugar del menú. Arriba, el entrenamiento de hoy; debajo, el gimnasio, la evaluación del mundo que se estudia y, si el curso
// los tiene, el diagnóstico y los simulacros (antes estaban escondidos: el gimnasio, en una pesa flotante que tapaba textos).

let prSub = null;   // 'simulacros': la lista de pruebas del curso, dentro de esta misma pestaña

// Lo de hoy: el entrenamiento que toca; si aún no hay lecciones hechas, la primera lección; si no hay nada, nada. Pura.
const prHoy = (rec, hayLeccion) => {
  const it = rec?.item, abierto = !!it && (!it.warm || it.open);
  return abierto ? { tipo: 'reto', item: it } : { tipo: hayLeccion ? 'leccion' : 'nada' };
};
// Las formas de practicar que tiene un curso, cada una con su nombre y lo que dice debajo. Pura.
function prFilas({ retos = 0, hechos = 0, examen = null, diag = false, diagN = 0, sims = 0, simsDe = 'prueba' }) {
  return [
    retos && { id: 'gimnasio', ico: 'gym', t: 'Gimnasio', s: hechos ? `Llevas ${hechos} ${hechos === 1 ? 'reto superado' : 'retos superados'}` : 'Retos por nivel, con un entrenador que te guía' },
    examen && { id: 'examen', ico: 'trophy', t: `Evaluación de ${examen.nombre}`, s: examen.best != null ? `Tu mejor resultado: ${examen.best} %` : 'Con reloj y un informe al final' },
    diag && { id: 'diagnostico', ico: 'target', t: 'Diagnóstico de entrada', s: diagN >= 5 ? 'Mira tu informe y tu plan' : diagN ? `Llevas ${diagN} de 5 secciones` : 'Descubre tu punto de partida' },
    sims && { id: 'simulacros', ico: 'clock', t: 'Simulacros', s: `${sims} ${simsDe}${sims === 1 ? '' : 's'} con reloj` },
  ].filter(Boolean);
}

// Cursos en los que se puede practicar: los comprados, los de prueba o del colegio y los que ya se están estudiando.
const prCursos = () => { const ids = new Set([...myCourses(), ...cursosConAcceso(), ...cursosInscritos()].map(c => c.id)); return cursosVisibles().filter(c => ids.has(c.id)); };
const prCurso = (cs = prCursos()) => cs.find(x => x.id === S.course) || cs[0] || null;   // el que pinta la pantalla
const prPruebas = c => (c.id === 'preicfes' ? PI_SIMULACROS.length : c.id === 'geo' ? GVA_PRUEBAS.length : (c.pruebas || []).length);

function renderPracticar() {
  const cs = prCursos(), c = prCurso(cs);
  if (!c) {
    prSub = null;
    const cole = cuentaDeColegio();
    view.innerHTML = `<div class="pr"><header class="pr-cab"><h1>Practicar</h1></header>
      <section class="pr-vacio">${mascotSVG('think')}<div><h2>${cole ? 'Aún no tienes cursos' : 'Primero elige un curso'}</h2><p>${cole ? 'Cuando tu institución te asigne uno, aquí podrás practicar lo que aprendas.' : 'Cuando hagas tu primera lección, aquí tendrás entrenamientos y retos con lo que ya viste.'}</p>
      ${cole ? '' : '<button class="btn" type="button" data-pr-ir>Ver los cursos</button>'}</div></section></div>`;
    const ir = $('[data-pr-ir]', view); if (ir) ir.onclick = () => go(menuActivo('cursos', panelGestor()));
    return;
  }
  if (prSub === 'simulacros' && prPruebas(c)) return prSimulacros(c);
  prSub = null;
  const mine = S.gym || {}, ui = courseLevelUi(c, null, { done: S.done, last: S.lastLesson }), u = c.units[ui], cur = currentLesson(c);
  const hoy = prHoy(gymRecommend(c, ui, S.done, S.unlockAll, mine), !!cur), W = i => (WORLDS[c.units[i]?.world] || {}).name || c.units[i]?.title || '';
  const retos = gymRetos(c).flatMap(g => g.retos), rUi = hoy.item ? gymUi(c, hoy.item) : ui;
  const filas = prFilas({ retos: retos.length, hechos: retos.filter(r => mine[r.id]).length, examen: u?.exam ? { nombre: W(ui), best: S.exams[u.exam.id]?.best ?? null } : null,
    diag: c.id === 'preicfes', diagN: c.id === 'preicfes' ? diagHechas().length : 0, sims: prPruebas(c), simsDe: c.id === 'preicfes' ? 'simulacro' : 'prueba' });
  const tit = hoy.tipo === 'reto' ? (hoy.item.warm ? 'Entrenamiento de hoy' : hoy.item.title) : hoy.tipo === 'leccion' ? 'Empieza con una lección' : 'Vas al día';
  const dice = hoy.tipo === 'reto' ? (hoy.item.warm ? `${hoy.item.steps.length} ejercicios ${c.units[rUi]?.lessons.some(isDone) ? 'de lo que ya viste en' : 'para entrar en calor en'} ${esc(W(rUi))}.` : `Un reto de ${esc(W(rUi))} en ${hoy.item.steps.length} pasos, con tu entrenador.`)
    : hoy.tipo === 'leccion' ? `Aquí se practica lo que ya aprendiste. Haz «${esc(cur.title)}» y vuelve.` : 'Repasa con el gimnasio o mide lo que sabes con una evaluación.';
  view.innerHTML = `<div class="pr">
    <header class="pr-cab"><h1>Practicar</h1>${cs.length > 1 ? `<div class="pr-cursos" role="group" aria-label="Curso">${cs.map(x => `<button type="button" data-pr-c="${x.id}" aria-pressed="${x === c}">${esc(x.name)}</button>`).join('')}</div>` : `<p>${esc(c.name)}</p>`}</header>
    <section class="pr-hoy"><span class="pr-lam wnode-art" aria-hidden="true">${(WORLDS[c.units[rUi]?.world] || {}).art || ''}</span>
      <div><h2>${esc(tit)}</h2><p>${dice}</p>${hoy.tipo === 'nada' ? '' : `<button class="btn" type="button" data-pr-hoy>${hoy.tipo === 'reto' ? 'Entrenar' : 'Ir a la lección'}</button>`}</div></section>
    ${filas.length ? `<ul class="pr-lista">${filas.map(f => `<li><button type="button" data-pr="${f.id}"><i class="pr-i" aria-hidden="true">${ICON[f.ico] || ICON.target}</i><span><b>${esc(f.t)}</b><small>${esc(f.s)}</small></span>${ICON.right}</button></li>`).join('')}</ul>` : ''}
  </div>`;
  $('.pr-cursos [aria-pressed="true"]', view)?.scrollIntoView({ inline: 'center', block: 'nearest' });   // con muchos cursos, el elegido siempre a la vista
  view.querySelectorAll('[data-pr-c]').forEach(b => { b.onclick = () => { S.course = b.dataset.prC; save(); renderPracticar(); $(`[data-pr-c="${S.course}"]`, view)?.focus({ preventScroll: true }); }; });
  const h = $('[data-pr-hoy]', view); if (h) h.onclick = () => { S.course = c.id; save(); if (hoy.tipo === 'reto') startReto(c, hoy.item); else startLesson(c, cur); };
  const A = {
    gimnasio: () => { S.course = c.id; save(); gymFocus = { course: c.id, ui }; go('gym'); view.scrollTop = 0; },
    examen: () => (planMotivo(u.exam.id) ? openBloqueo(u.exam.id) : openExamSheet(c, u)),
    diagnostico: () => { const D = diagD(), sig = SIM_PRUEBAS.find(([k]) => D.curso?.[k]) || SIM_PRUEBAS.find(([k]) => D.pruebas[k]?.estado !== 'hecha'); if (sig) diagAbre(sig[0]); else diagInforme(); },
    simulacros: () => { S.course = c.id; save(); prSub = 'simulacros'; renderPracticar(); view.scrollTop = 0; $('[data-back]', view).focus({ preventScroll: true }); },
  };
  view.querySelectorAll('[data-pr]').forEach(b => { b.onclick = A[b.dataset.pr]; });
}
// Los simulacros del curso: la misma sección que tenía su pantalla (Preicfes, Geometría Vectorial y Álgebra Lineal).
function prSimulacros(c) {
  view.innerHTML = `<div class="pr"><button class="world-back" type="button" data-back>${ICON.back}<span>Practicar</span></button><header class="pr-cab"><h1>${esc(c.name)}</h1></header>
    ${c.id === 'preicfes' ? simIcfHTML(c) : c.id === 'geo' ? gvaPruebasHTML(c) : cursoPruebasHTML(c)}</div>`;
  $('[data-back]', view).onclick = () => { prSub = null; renderPracticar(); $('[data-pr="simulacros"]', view)?.focus({ preventScroll: true }); };
  simIcfBind(view); gvaPruebasBind(view, c); cursoPruebasBind(view, c);
}
;
//#archivo js/rutas.js
// Rutas sugeridas de aprendizaje (spec 2026-12-04-rutas-aprendizaje, pruebas tests/rutas.test.js). El orden sale de los
// planes de estudio de la UdeA y la Nacional: Fundamentos (Aritmética → Álgebra → Trigonometría) y, después, el ciclo básico
// de Ingeniería o el de Ciencias exactas. Va en el Inicio del estudiante, después de «Cursos».

// Lo que pide cada curso antes (los planes reales). Un previo que aún no está en la app no cierra el paso.
const RUTA_PREVIOS = {
  aritmetica: [], algebra: ['aritmetica'], trig: ['algebra'],
  calc: ['algebra', 'trig'], geo: ['algebra', 'trig'], euc: ['algebra'],
  fis: ['calc'], int: ['calc'], lin: ['geo'],
};
// Por qué va ahí: una frase para la tarjeta.
const RUTA_POR = {
  aritmetica: 'Fracciones, signos, potencias y porcentajes sin dudar.',
  algebra: 'Ecuaciones, funciones y factorización: el idioma de todo lo que sigue.',
  trig: 'Ángulos, razones y ondas; el cálculo y los vectores los usan todo el tiempo.',
  calc: 'Límites y derivadas: cómo cambia algo y dónde es máximo.',
  geo: 'Vectores, rectas, planos y cónicas: la geometría hecha con álgebra.',
  euc: 'Demostrar con figuras: congruencia, semejanza y círculos.',
  fis: 'Movimiento, fuerzas y energía con derivadas y vectores.',
  int: 'Áreas, volúmenes y acumulación: el camino de vuelta de la derivada.',
  lin: 'Matrices, sistemas y espacios vectoriales.',
};
const RUTAS = [
  { id: 'fundamentos', name: 'Fundamentos', para: 'Para llegar firme a la universidad o repasar lo básico.',
    etapas: [{ t: 'Paso 1', cursos: ['aritmetica'] }, { t: 'Paso 2', cursos: ['algebra'] }, { t: 'Paso 3', cursos: ['trig'] }] },
  { id: 'ingenieria', name: 'Ingeniería', para: 'El ciclo básico de cualquier ingeniería, después de Fundamentos.',
    etapas: [{ t: 'Semestre 1', cursos: ['calc', 'geo'] }, { t: 'Semestre 2', cursos: ['int', 'lin', 'fis'] }] },
  { id: 'ciencias', name: 'Ciencias exactas', para: 'Matemáticas, Física y licenciaturas, después de Fundamentos.',
    etapas: [{ t: 'Semestre 1', cursos: ['euc', 'calc'] }, { t: 'Semestre 2', cursos: ['geo', 'int', 'fis'] }, { t: 'Semestre 3', cursos: ['lin'] }] },
];
const RUTA_LISTO = 0.8;   // con el 80 % de las lecciones, el curso cuenta como visto

// Estado de una ruta. o = { cursos: { id: curso publicado }, done, se: [ids marcados «Ya lo sé»] }. Pura.
// → { cursos: [{ id, etapa, estado: 'listo'|'ahora'|'luego'|'pronto', p, faltan }], toca, fin, p }
function rutaEstado(ruta, o) {
  const done = o.done || {}, se = o.se || [], cursos = o.cursos || {};
  const avance = id => { const c = cursos[id]; if (!c) return 0; const ls = c.units.flatMap(u => u.lessons); return ls.length ? ls.filter(l => done[l.id]).length / ls.length : 0; };
  const listo = id => se.includes(id) || avance(id) >= RUTA_LISTO;
  const xs = ruta.etapas.flatMap((e, etapa) => e.cursos.map(id => {
    const faltan = (RUTA_PREVIOS[id] || []).filter(p => cursos[p] && !listo(p));
    const estado = !cursos[id] ? 'pronto' : listo(id) ? 'listo' : faltan.length ? 'luego' : 'ahora';
    return { id, etapa, estado, p: avance(id), se: se.includes(id), faltan };
  }));
  const hay = xs.filter(x => x.estado !== 'pronto');
  const toca = xs.find(x => x.estado === 'ahora')?.id || null;
  return { cursos: xs, toca, fin: hay.length > 0 && hay.every(x => x.estado === 'listo'), p: hay.length ? hay.reduce((t, x) => t + (x.estado === 'listo' ? 1 : Math.min(x.p, 1)), 0) / hay.length : 0 };
}

// ---- Inicio ----
const rutaCursos = () => Object.fromEntries(cursosVisibles().map(c => [c.id, c]));
const rutasVisibles = () => { const cs = rutaCursos(); return RUTAS.filter(r => r.etapas.some(e => e.cursos.some(id => cs[id]))); };
const rutaNombre = id => (COURSES.find(c => c.id === id) || { name: id }).name;
// La ruta que se muestra: la elegida o, si no hay, Ingeniería cuando Fundamentos ya está hecho.
function rutaActual() {
  const rs = rutasVisibles(), r = rs.find(x => x.id === S.ruta);
  if (r) return r;
  const f = rs.find(x => x.id === 'fundamentos');
  return f && rutaEstado(f, { cursos: rutaCursos(), done: S.done, se: S.rutaSe }).fin ? rs.find(x => x.id === 'ingenieria') || rs[0] : rs[0];
}
function rutasHTML() {
  const rs = rutasVisibles(); if (!rs.length) return '';
  return `<section class="hm-rutas" aria-labelledby="hm-rutas-t"><div class="hm-fila"><h2 class="home-h2" id="hm-rutas-t">Rutas sugeridas</h2>
    <div class="hm-filtros" role="group" aria-label="Elegir ruta">${rs.map(r => `<button type="button" data-ruta="${r.id}">${esc(r.name)}</button>`).join('')}</div></div>
    <p class="hm-sr rt-aviso" role="status"></p><div class="rt-cuerpo"></div></section>`;
}
function rutaPinta(raiz, foco) {
  const r = rutaActual(), cs = rutaCursos(), e = rutaEstado(r, { cursos: cs, done: S.done, se: S.rutaSe }), cuerpo = $('.rt-cuerpo', raiz);
  raiz.querySelectorAll('[data-ruta]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ruta === r.id));
  const dice = x => (x.estado === 'listo' ? (x.se ? 'Ya lo sabes' : 'Listo') : x.estado === 'ahora' ? (x.id === e.toca ? 'Te toca' : 'Puedes empezar') : x.estado === 'luego' ? `Después de ${x.faltan.map(rutaNombre).join(' y ')}` : 'Muy pronto');
  const tarjeta = x => {
    const c = cs[x.id] || COURSES.find(y => y.id === x.id) || { id: x.id, name: x.id, color: 'var(--mute)', tagline: '' };
    return `<li class="rt-c ${x.estado}${x.id === e.toca ? ' toca' : ''}" style="--c:${c.color}">
      <button type="button" class="rt-abre"${cs[x.id] ? ` data-open="${x.id}"` : ' aria-disabled="true"'}>${courseArt(c, 'lg')}
        <span class="rt-txt"><b>${esc(c.name)}</b><small>${esc(RUTA_POR[x.id] || c.tagline || '')}</small>
        <span class="rt-est">${x.estado === 'listo' ? ICON.check : ''}${esc(dice(x))}${x.p > 0 && x.estado !== 'pronto' ? ` · ${Math.round(x.p * 100)} %` : ''}</span>
        ${x.p > 0 ? `<span class="mini-bar" aria-hidden="true"><i style="width:${Math.min(1, x.p) * 100}%"></i></span>` : ''}</span></button>
      ${x.se ? `<button type="button" class="rt-deshace" data-nose="${x.id}">Deshacer «Ya lo sé»</button>` : ''}</li>`;
  };
  const antes = !e.toca && !e.fin ? e.cursos.find(x => x.estado === 'luego') : null;
  const t = e.toca && cs[e.toca];
  cuerpo.innerHTML = `<p class="rt-para">${esc(r.para)}<span class="rt-av"> · ${Math.round(e.p * 100)} % de la ruta</span></p>
    <ol class="rt-etapas">${r.etapas.map((et, i) => `<li class="rt-etapa"><span class="rt-et">${esc(et.t)}</span><ul class="rt-cursos">${e.cursos.filter(x => x.etapa === i).map(tarjeta).join('')}</ul></li>`).join('')}</ol>
    ${t ? `<div class="rt-toca" style="--c:${t.color}"><p>Te toca: <b>${esc(t.name)}</b></p><button class="btn" type="button" data-open="${t.id}">${(e.cursos.find(x => x.id === t.id).p > 0) ? 'Seguir' : 'Empezar'} ${ICON.right}</button><button class="btn ghost" type="button" data-se="${t.id}">Ya lo sé</button></div>`
    : e.fin ? '<div class="rt-toca"><p><b>¡Ruta completa!</b> Mira la siguiente o repasa en el gimnasio.</p></div>'
    : antes ? `<div class="rt-toca"><p>Antes de esta ruta: <b>${esc(antes.faltan.map(rutaNombre).join(' y '))}</b>. Hazlos en Fundamentos o marca «Ya lo sé» allá.</p><button class="btn ghost" type="button" data-ruta="fundamentos">Ver Fundamentos</button></div>` : ''}`;
  cuerpo.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openCourse(b.dataset.open));
  const cambia = () => { save(); if (typeof estadoPronto === 'function') estadoPronto(); };
  cuerpo.querySelectorAll('[data-se]').forEach(b => b.onclick = () => { S.rutaSe = [...new Set([...(S.rutaSe || []), b.dataset.se])]; cambia(); rutaPinta(raiz, true); });
  cuerpo.querySelectorAll('[data-nose]').forEach(b => b.onclick = () => { S.rutaSe = (S.rutaSe || []).filter(id => id !== b.dataset.nose); cambia(); rutaPinta(raiz, true); });
  cuerpo.querySelectorAll('[data-ruta]').forEach(b => b.onclick = () => { S.ruta = b.dataset.ruta; cambia(); rutaPinta(raiz, 'pestaña'); });
  // Un aviso corto para el lector de pantalla y el foco en un lugar estable (el cuerpo se rehace entero).
  if (foco) {
    $('.rt-aviso', raiz).textContent = `Ruta ${r.name}. ${t ? `Te toca ${t.name}.` : e.fin ? 'Ruta completa.' : ''}`;
    (foco === 'pestaña' ? raiz.querySelector(`.hm-fila [data-ruta="${r.id}"]`) : cuerpo.querySelector('.rt-toca .btn')) ?.focus({ preventScroll: true });
  }
}
function rutasBind(view) {
  const raiz = $('.hm-rutas', view); if (!raiz) return;
  raiz.querySelectorAll('.hm-fila [data-ruta]').forEach(b => b.onclick = () => { S.ruta = b.dataset.ruta; save(); if (typeof estadoPronto === 'function') estadoPronto(); rutaPinta(raiz, 'pestaña'); });
  rutaPinta(raiz);
}
;
//#archivo js/acceso.js
// Acceso por código y por curso: lógica pura (sin red ni DOM), compartida por la app y el panel /admin.
// La validación que cuenta está en Supabase (privado.puede, acceso_video, entrar-codigo); esto solo decide qué se pinta.
// Spec: docs/superpowers/specs/2026-11-24-acceso-por-codigo.md

const SUPA_URL = 'https://bzzzufyjhzjqawwrduom.supabase.co';
const SUPA_KEY = 'sb_publishable_g9nE6w3Da54IrmHbeKkXQg_iWR8eiAC';   // llave pública: va en el navegador

const DIA_MS = 86400000;
const vigente = (hasta, now) => !hasta || new Date(hasta).getTime() > now;

// Cómo está el acceso a un curso: 'pago', 'prueba' (primer mundo), 'vencido' (pagó y venció: conserva el primer mundo),
// 'prueba_vencida' o 'ninguno'. `accesos`: filas { curso, tipo, desde, hasta }.
function accesoCurso(accesos, curso, now = Date.now()) {
  const a = (accesos || []).find(x => x.curso === curso);
  if (!a) return { estado: 'ninguno', dias: null };
  const ok = vigente(a.hasta, now), dias = a.hasta ? Math.max(0, Math.ceil((new Date(a.hasta).getTime() - now) / DIA_MS)) : null;
  return { estado: a.tipo === 'pago' ? (ok ? 'pago' : 'vencido') : ok ? 'prueba' : 'prueba_vencida', dias, desde: a.desde, hasta: a.hasta };
}
// ---------- cursos que vienen dentro de otro ----------
// Aritmética salió de Álgebra (spec 2026-12-01-curso-aritmetica) y nadie pierde lo que tenía: quien tiene el curso de la
// derecha tiene el de la izquierda, en las mismas condiciones. La base repite la regla (privado.puede).
const INCLUIDOS = { aritmetica: 'algebra' };
const cursosIncluidosEn = id => Object.keys(INCLUIDOS).filter(c => INCLUIDOS[c] === id);
const pesoAcceso = (a, now) => ({ pago: 4, vencido: 3, prueba: 2, prueba_vencida: 1 })[accesoCurso([a], a.curso, now).estado];
const finAcceso = a => (a.hasta ? new Date(a.hasta).getTime() : Infinity);
// A las filas de la cuenta les suma las de los cursos incluidos (marcadas con `incluido`). Si ya hay una propia, gana la
// mejor: primero el estado, luego la que más dura. Repetirlo da lo mismo.
function conIncluidos(accesos, now = Date.now()) {
  const out = (accesos || []).filter(a => !a.incluido);
  Object.entries(INCLUIDOS).forEach(([hijo, padre]) => {
    const p = out.find(a => a.curso === padre);
    if (!p) return;
    const i = out.findIndex(a => a.curso === hijo), fila = { ...p, curso: hijo, incluido: padre };
    if (i < 0) { out.push(fila); return; }
    const d = pesoAcceso(out[i], now) - pesoAcceso(p, now);
    if (d < 0 || (!d && finAcceso(out[i]) < finAcceso(p))) out[i] = fila;
  });
  return out;
}
// Dónde se compra: un curso incluido sin producto propio se compra con el que lo incluye.
const cursoQueSeCompra = (id, productos) => (INCLUIDOS[id] && !(productos || []).some(p => p.curso === id && p.activo) ? INCLUIDOS[id] : id);
// ¿Publicado? Un curso incluido que aún no tiene fila en la tabla `cursos` sigue la publicación del que lo incluye.
const cursoPublicado = (mapa, id) => (mapa[id] ?? mapa[INCLUIDOS[id]]) === true;

// Comprado: lo pagó, esté vigente o vencido (la prueba no cuenta). Con `alDia`, solo vigente.
const comprado = (accesos, curso, alDia = false, now = Date.now()) => { const e = accesoCurso(accesos, curso, now).estado; return e === 'pago' || (!alDia && e === 'vencido'); };
const tienePago = (accesos, now = Date.now()) => (accesos || []).some(a => a.tipo === 'pago' && vigente(a.hasta, now));

// Por qué no se puede abrir un recurso { curso, prueba, tipo }: null (sí se puede), 'sesion', 'bloqueado', 'ninguno',
// 'prueba' (hay que comprar), 'vencido', 'prueba_vencida' o 'tutorias' (sin horas en el saldo). Los clips, para todos.
function motivoBloqueo({ perfil, accesos, horas = 0 }, rec, now = Date.now()) {
  if (!rec || rec.tipo === 'clip') return null;
  if (!perfil) return 'sesion';
  if (perfil.rol === 'admin') return null;
  if (perfil.bloqueado) return 'bloqueado';
  if (rec.tipo === 'tutorias') return horas > 0 ? null : 'tutorias';
  const { estado } = accesoCurso(accesos, rec.curso, now);
  if (estado === 'pago' || (rec.prueba && (estado === 'prueba' || estado === 'vencido'))) return null;
  return estado;
}

// Textos de la hoja que sale al tocar algo con candado.
function textoBloqueo(motivo, curso = 'este curso') {
  return ({
    sesion: { title: 'Entra con tu código', text: 'Este contenido se abre con tu código de acceso. Si aún no tienes uno, pídelo por WhatsApp.' },
    bloqueado: { title: 'Tu acceso está en pausa', text: 'Escríbenos por WhatsApp para revisarlo. Tu avance sigue guardado.' },
    ninguno: { title: `${curso} no está en tu plan`, text: 'Puedes comprarlo y se activa en tu mismo código, junto a lo que ya tienes.' },
    prueba: { title: 'Aquí termina tu prueba', text: `Tu código de prueba abre el primer mundo de ${curso}. Compra el acceso y sigue donde vas: tu avance no se pierde.` },
    prueba_vencida: { title: 'Tu prueba terminó', text: `Compra el acceso a ${curso} para continuar. Tu avance sigue guardado.` },
    vencido: { title: 'Tu plan venció', text: `Renueva ${curso} para seguir. Conservas el primer mundo y todo tu avance.` },
    tutorias: { title: 'Necesitas horas de asesoría', text: 'Compra una hora o un paquete y separa tu asesoría virtual cuando quieras.' },
  })[motivo] || null;
}

// Todo lo que la app puede abrir, como filas de la tabla `lecciones` (tools/sync-lecciones.js). `prueba`: lo abre un código
// de prueba (el primer mundo del curso; con componentes, el primer mundo de cada uno).
function catalogo(courses, curios = [], summaryOf = () => null) {
  const rows = [], seen = new Set();
  const add = r => { if (r.id && !seen.has(r.id)) { seen.add(r.id); rows.push(r); } };
  const videos = l => [l.clip, ...(l.more || [])].map(c => c && c.bunny).filter(Boolean);
  courses.forEach(c => {
    let n = 0;
    c.units.forEach((u, ui) => {
      const prueba = ui === 0 || (!!c.blocks && !!u.block && c.units[ui - 1].block !== u.block);
      const base = { curso: c.id, prueba };
      u.lessons.forEach(l => add({ ...base, id: l.id, tipo: 'leccion', titulo: l.title, orden: n++, videos: videos(l) }));
      if (u.boss) add({ ...base, id: u.boss.id, tipo: 'jefe', titulo: u.boss.title, orden: n, videos: videos(u.boss) });
      if (u.exam) add({ ...base, id: u.exam.id, tipo: 'evaluacion', titulo: u.exam.title, orden: n, videos: [] });
      if (summaryOf(u)) add({ ...base, id: `resumen-${u.world}`, tipo: 'resumen', titulo: `Resumen: ${u.title}`, orden: n, videos: [] });
    });
  });
  curios.forEach((q, i) => add({ id: q.id, tipo: 'clip', curso: 'clips', prueba: true, titulo: q.title, orden: i, videos: videos(q) }));
  add({ id: 'tutorias', tipo: 'tutorias', curso: '', prueba: false, titulo: 'Tutorías', orden: 0, videos: [] });
  return rows;
}

// Códigos: 10 letras o números, en mayúsculas, sin I, O, 0 ni 1. Se aceptan con espacios o guiones.
const limpiaCodigo = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const codigoValido = s => /^[A-HJ-NP-Z2-9]{10}$/.test(s);
const muestraCodigo = c => `${c.slice(0, 5)}-${c.slice(5)}`;

// ---- entrada con animación (pedido del 2026-12-01, spec 2026-12-01-entrada-animada) ----
// Al tocar «Plataforma virtual» sale el logo con el eslogan y después el formulario. Sale una vez por visita y nunca con
// «reducir movimiento». Pura.
// ENTRADA_INTRO_MS: lo que dura la animación (su raya); ENTRADA_SALIDA_MS: lo que tarda en irse antes de que entre el formulario.
const ENTRADA_LEMA = 'Te acercamos a tus sueños', ENTRADA_INTRO_MS = 3200, ENTRADA_SALIDA_MS = 520;
const entradaIntroToca = ({ vista = false, quieto = false } = {}) => !vista && !quieto;
// Pista en vivo del campo «Código o correo»: qué se está escribiendo y si ya está completo. Pura.
function entradaPista(valor) {
  const v = String(valor || '').trim();
  if (!v) return { tipo: 'vacio', ok: false, texto: 'Tu código de 10 caracteres o tu correo.' };
  if (v.includes('@')) {
    const ok = /^\S+@\S+\.\S+$/.test(v);
    return { tipo: 'correo', ok, texto: ok ? 'Correo listo. Ahora escribe tu contraseña.' : 'Sigue con tu correo: nombre@colegio.edu.co.' };
  }
  const c = limpiaCodigo(v);
  if (/[IO01]/.test(c)) return { tipo: 'codigo', ok: false, texto: 'Los códigos no llevan I, O, 0 ni 1. Revisa esa letra.' };
  if (codigoValido(c)) return { tipo: 'codigo', ok: true, texto: 'Código completo. Toca Entrar.' };
  const faltan = 10 - c.length;
  return { tipo: 'codigo', ok: false, texto: faltan > 0 ? `Código: faltan ${faltan} ${faltan === 1 ? 'carácter' : 'caracteres'}.` : 'El código tiene 10 caracteres: sobran algunos.' };
}

const CANJE_ERRORES = {
  formato: 'El código tiene 10 letras y números. Revísalo: no lleva la letra I, la O, el 0 ni el 1.',
  no_existe: 'Ese código no existe. Revisa que esté escrito igual que te lo enviaron.',
  ya_usado: 'Ese código ya pertenece a otra cuenta.',
  es_tuyo: 'Ese código ya es el de tu cuenta.',
  bloqueado: 'Ese código está en pausa. Escríbenos por WhatsApp para revisarlo.',
  es_admin: 'Esa cuenta es administradora: entra con correo y contraseña.',
  dispositivos: 'Ese código ya está abierto en el máximo de dispositivos. Escríbenos por WhatsApp para liberar uno.',
  demasiados_intentos: 'Demasiados intentos fallidos. Espera 15 minutos y vuelve a intentarlo.',
  sin_sesion: 'Entra con tu código para continuar.',
  sin_perfil: 'Tu cuenta aún no está lista. Cierra sesión, vuelve a entrar e inténtalo de nuevo.',
  red: 'No hay conexión. Revisa tu internet e inténtalo de nuevo.',
};
const canjeError = e => CANJE_ERRORES[e] || 'No se pudo usar el código. Inténtalo de nuevo.';

// ---------- WhatsApp ----------
const waNumero = s => { const d = String(s || '').replace(/\D/g, ''); return d.length === 10 ? `57${d}` : d; };   // celular de Colombia sin indicativo
function waLink(numero, texto) {
  const n = waNumero(numero);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(texto)}` : '';
}
const mesesTexto = n => (n === 1 ? '1 mes' : `${n} meses`);
const WA = {
  prueba: () => 'Hola, quiero un código de prueba de Zuka.',
  info: que => `Hola, quiero información${que ? ` sobre ${que}` : ''} de Zuka.`,
  compra: ({ curso, meses, precio, codigo, nombre }) => `Hola, quiero comprar ${curso} por ${mesesTexto(meses)}${precio != null ? ` (${cop(precio)})` : ''}.${nombre ? ` Soy ${nombre}.` : ''}${codigo ? ` Mi código de Zuka es ${muestraCodigo(codigo)}.` : ''}`,
  ayuda: codigo => `Hola, necesito ayuda con mi acceso a Zuka.${codigo ? ` Mi código es ${muestraCodigo(codigo)}.` : ''}`,
  envio: ({ nombre, codigo, cursos, prueba, dias, url }) => `Hola${nombre ? ` ${nombre}` : ''}, este es tu código de acceso a Zuka: *${muestraCodigo(codigo)}*\n\nEntra en ${url} y escríbelo. ${prueba
    ? `Es de prueba: abre el primer mundo de ${cursos}${dias ? ` durante ${diasTexto(dias)}` : ''}.` : `Abre ${cursos} completo${dias ? ` por ${diasTexto(dias)}, desde que lo uses por primera vez` : ''}.`}\n\nGuárdalo: con el mismo código entras siempre y conservas tu avance.`,
  activado: ({ nombre, codigo, cursos, hasta, url }) => `Hola${nombre ? ` ${nombre}` : ''}, tu acceso a ${cursos} ya está activo${hasta ? ` hasta el ${fechaCorta(hasta)}` : ''}. Entra en ${url} con tu código de siempre${codigo ? `: *${muestraCodigo(codigo)}*` : ''}. Tu avance sigue igual.`,
  vence: ({ nombre, curso, hasta }) => `Hola${nombre ? ` ${nombre}` : ''}, tu acceso a ${curso} en Zuka vence el ${fechaCorta(hasta)}. Si renuevas antes, los días se suman y no pierdes tu avance.`,
};

// ---------- datos personales (obligatorios con un curso pagado) ----------
const DATOS = {
  genero: [['mujer', 'Mujer'], ['hombre', 'Hombre'], ['no_binario', 'No binario'], ['otro', 'Otro'], ['no_dice', 'Prefiero no decirlo']],
  edad: [['menos_14', 'Menos de 14'], ['14_15', '14 a 15'], ['16_17', '16 a 17'], ['18_20', '18 a 20'], ['21_25', '21 a 25'], ['26_35', '26 a 35'], ['mas_35', 'Más de 35']],
  ocupacion: [['colegio', 'Colegio, antes de 10.º'], ['decimo', 'Estoy en 10.º'], ['once', 'Estoy en 11.º'], ['egresado', 'Ya me gradué del colegio'], ['universidad', 'Estoy en la universidad'], ['trabajo', 'Trabajo'], ['otro', 'Otro']],
  presentacion: [['1_mes', 'En menos de un mes'], ['3_meses', 'En 1 a 3 meses'], ['6_meses', 'En 4 a 6 meses'], ['mas', 'En más de 6 meses'], ['no', 'No voy a presentar examen']],
  horas: [['1_2', '1 a 2 horas'], ['3_5', '3 a 5 horas'], ['6_10', '6 a 10 horas'], ['mas_10', 'Más de 10 horas']],
  medio: [['amigo', 'Me la recomendaron'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['facebook', 'Facebook'], ['whatsapp', 'WhatsApp'], ['colegio', 'Colegio o profesor'], ['google', 'Google'], ['otro', 'Otro']],
};
const datoTexto = (k, v) => ((DATOS[k] || []).find(x => x[0] === v) || [])[1] || v || '—';
const esMenor = edad => ['menos_14', '14_15', '16_17'].includes(edad);
const datosFaltan = (perfil, accesos, now = Date.now()) => !!perfil && !['admin', 'gestor'].includes(perfil.rol) && !perfil.datos_en && tienePago((accesos || []).filter(a => !a.institucion), now);
// El primer dato que falta o no es válido: { campo, texto }, o null.
function datosError(d) {
  const falta = k => !String(d[k] || '').trim();
  const pide = { nombre: 'Escribe tu nombre completo.', correo: 'Escribe tu correo.', telefono: 'Escribe tu celular.', ciudad: 'Escribe tu ciudad.',
    genero: 'Elige tu género o «Prefiero no decirlo».', edad: 'Elige tu rango de edad.', ocupacion: 'Cuéntanos qué haces ahora.' };
  const orden = ['nombre', 'correo', 'telefono', 'ciudad', 'genero', 'edad', 'ocupacion'];
  for (const campo of orden) {
    if (falta(campo)) return { campo, texto: pide[campo] };
    if (campo === 'correo' && !/^\S+@\S+\.\S+$/.test(d.correo.trim())) return { campo, texto: 'Ese correo no parece válido.' };
    const n = campo === 'telefono' ? d.telefono.replace(/\D/g, '').length : 10;
    if (n < 7 || n > 15) return { campo, texto: 'Revisa tu celular: debe tener al menos 7 números.' };
  }
  if (!d.acepta) return { campo: 'acepta', texto: esMenor(d.edad) ? 'Falta la autorización de tu acudiente.' : 'Falta tu autorización para guardar los datos.' };
  return null;
}

// Mensajes de Supabase Auth en español.
function authError(err) {
  const m = String((err && (err.code || err.message)) || '').toLowerCase();
  if (/invalid login|invalid_credentials/.test(m)) return 'Correo o contraseña incorrectos.';
  if (/not confirmed|email_not_confirmed/.test(m)) return 'Confirma tu correo: te enviamos un enlace al registrarte.';
  if (/already registered|user_already_exists/.test(m)) return 'Ya hay una cuenta con ese correo. Inicia sesión.';
  if (/weak_password|at least|should be/.test(m)) return 'La contraseña es muy corta o débil: usa 8 caracteres o más.';
  if (/rate limit|too many|over_/.test(m)) return 'Demasiados intentos. Espera un momento e inténtalo de nuevo.';
  if (/valid email|invalid.*email|email_address_invalid/.test(m)) return 'Ese correo no parece válido.';
  if (/fetch|network/.test(m)) return 'No hay conexión. Revisa tu internet e inténtalo de nuevo.';
  return 'No se pudo completar. Inténtalo de nuevo.';
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function fechaCorta(iso) {
  const d = new Date(iso);
  return iso && !Number.isNaN(d.getTime()) ? `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}` : '—';
}
const cop = n => `$ ${String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
const diasTexto = n => (n === 1 ? '1 día' : `${n} días`);

// Entrada única (spec 2026-11-26-entrada-unica): qué cuenta acaba de entrar y adónde va. La institución entra con el código
// de su gestor. inst = lo que trae mi_institucion (nombres de los colegios del estudiante y el equipo donde enseña).
function tipoCuenta(perfil, inst) {
  if (!perfil) return null;
  if (perfil.rol === 'admin') return { tipo: 'admin', destino: 'admin' };
  const lista = x => (Array.isArray(x) ? x : []);   // una copia vieja o dañada en el celular no debe tumbar la entrada
  const eq = lista(inst && inst.equipo).filter(Boolean), g = eq.find(e => e.papel === 'gestor'), nom = x => (typeof x === 'string' ? x : (x && (x.institucion || x.nombre)) || '');
  if (g) return { tipo: 'gestor', destino: 'portal', inst: nom(g) };
  if (eq.length) return { tipo: 'docente', destino: 'portal', inst: nom(eq[0]) };
  if (perfil.rol === 'gestor') return { tipo: 'gestor', destino: 'portal' };
  const n = lista(inst && inst.nombres);
  return n.length ? { tipo: 'colegio', destino: 'app', inst: nom(n[0]) } : { tipo: 'independiente', destino: 'app' };
}
function bienvenidaCuenta(t) {
  if (!t) return '';
  const de = t.inst ? ` de ${t.inst}` : '';
  return { gestor: `Entraste como gestor${de}`, docente: `Entraste como docente${de}`, colegio: t.inst ? `Entraste con ${t.inst}` : '' }[t.tipo] || '';
}
;
//#archivo js/estado.js
// Avance completo en la nube (tabla `estado_app`, spec 2026-11-24-acceso-por-codigo): XP, racha, evaluaciones, gimnasio,
// guardados… para que el mismo código muestre lo mismo en cualquier dispositivo. Las lecciones van aparte (`progreso`).
// Se junta con lo que haya en la nube: ningún dispositivo borra lo que hizo otro.

const ESTADO_MAPAS = ['saved', 'likes', 'watched', 'guides'];
const ESTADO_CAMPOS = ['reinicio', 'name', 'xp', 'correct', 'answered', 'streak', 'maxStreak', 'lastDay', 'goal', 'course', 'lastLesson', 'misCursos', 'libros', 'ruta', 'rutaSe',
  'today', 'tourDone', 'carne', 'days', 'exams', 'gym', 'simIcf', 'diagIcf', ...ESTADO_MAPAS];

const estadoToma = s => Object.fromEntries(ESTADO_CAMPOS.filter(k => s[k] !== undefined && s[k] !== null).map(k => [k, s[k]]));

// Aritmética salió de Álgebra (spec 2026-12-01-curso-aritmetica): quien venía en Álgebra y su última lección se mudó, sigue
// en Aritmética. Una sola vez (después ya está inscrito y no se le vuelve a mover). Pura sobre `s`.
function cursoPartido(s, idsAritmetica) {
  if (s.course !== 'algebra' || !idsAritmetica.includes(s.lastLesson) || (s.misCursos || []).includes('aritmetica')) return false;
  if (idsAritmetica.every(id => (s.done || {})[id])) return false;   // ya la terminó: lo que sigue está en Álgebra
  s.course = 'aritmetica'; s.misCursos = [...(s.misCursos || []), 'aritmetica'];
  return true;
}
// Lo mismo sobre el avance de este celular, con los cursos ya cargados.
function cursoMudado() {
  const c = typeof COURSES === 'undefined' ? null : COURSES.find(x => x.id === 'aritmetica');
  return !!c && cursoPartido(S, c.units.flatMap(u => u.lessons.map(l => l.id)));
}

const estadoDia = d => Math.round(Date.parse(`${d}T00:00:00Z`) / 86400000);
// Resultados de diagnóstico y simulacros ({ prueba: { área: { best, first, last } } }): son un registro, así que se juntan siempre,
// aunque alguien haya reiniciado su progreso. Queda el primer intento más viejo, el último más nuevo y el mejor. Pura.
function estadoSimulacros(a, b) {
  const r = {};
  [b, a].forEach(x => Object.entries(x || {}).forEach(([id, areas]) => Object.entries(areas || {}).forEach(([pr, v]) => {
    if (!v || typeof v !== 'object') return;
    const y = (r[id] ||= {})[pr];
    if (!y) { r[id][pr] = v; return; }
    const primero = [y.first || y.last, v.first || v.last].filter(Boolean).sort((p, q) => (p.at || 0) - (q.at || 0))[0];
    const ultimo = ((v.last || {}).at || 0) >= ((y.last || {}).at || 0) ? v.last : y.last;
    r[id][pr] = { best: Math.max(y.best || 0, v.best || 0), ...(primero ? { first: { pct: primero.pct, at: primero.at } } : {}), ...(ultimo ? { last: ultimo } : {}) };
  })));
  return r;
}
// Diagnóstico de entrada (S.diagIcf, spec 2026-12-03-diagnostico-preicfes): también es un registro. Por prueba queda el resultado
// más nuevo; de cada sección a medias, la que lleva más respuestas; de la entrada, la más vieja. Un estado vacío (lo crea pintar la
// tarjeta) nunca borra el del otro dispositivo. Pura.
function estadoDiag(a, b) {
  if (!a || !b) return a || b;
  const r = { ...b, ...a, pruebas: {}, curso: {}, entrada: {} };
  for (const x of [b, a]) {
    for (const [k, v] of Object.entries(x.pruebas || {})) if (v && (!r.pruebas[k] || (v.at || 0) >= (r.pruebas[k].at || 0))) r.pruebas[k] = v;
    for (const [k, v] of Object.entries(x.entrada || {})) if (v && (!r.entrada[k] || (v.at || 0) < (r.entrada[k].at || 0))) r.entrada[k] = v;
  }
  for (const x of [b, a]) for (const [k, v] of Object.entries(x.curso || {})) if (v && (v.resp || []).length >= (r.curso[k]?.resp || []).length) r.curso[k] = v;
  r.perfil = a.perfil || b.perfil; r.invitado = !!(a.invitado || b.invitado);
  if (!r.perfil) delete r.perfil;
  return r;
}
// `local` manda en las preferencias; en lo ganado, lo mejor de los dos. Si uno reinició su progreso después, manda ese.
// Pura.
function estadoMezcla(local, nube) {
  // Solo los campos de hoy: lo que guardó una versión vieja (p. ej. `tutorias`, que ya vive en la base) no vuelve.
  const solo = x => Object.fromEntries(ESTADO_CAMPOS.filter(k => x && x[k] !== undefined).map(k => [k, x[k]]));
  const a = solo(local), b = solo(nube);
  const sim = { ...(a.simIcf || b.simIcf ? { simIcf: estadoSimulacros(a.simIcf, b.simIcf) } : {}), ...(a.diagIcf || b.diagIcf ? { diagIcf: estadoDiag(a.diagIcf, b.diagIcf) } : {}) };
  if ((a.reinicio || 0) !== (b.reinicio || 0) && nube && local) return { ...((a.reinicio || 0) > (b.reinicio || 0) ? a : b), ...sim };
  const r = { ...b, ...a, ...sim };
  const max = k => { const v = Math.max(Number(a[k]) || 0, Number(b[k]) || 0); if (a[k] !== undefined || b[k] !== undefined) r[k] = v; };
  ['xp', 'maxStreak'].forEach(max);
  const mas = (Number(b.answered) || 0) > (Number(a.answered) || 0) ? b : a;   // aciertos y respuestas van juntos
  if (mas.answered !== undefined) { r.answered = mas.answered; r.correct = mas.correct || 0; }
  const la = a.lastDay || '', lb = b.lastDay || '', rac = lb > la || (lb === la && (b.streak || 0) > (a.streak || 0)) ? b : a;
  if (rac.lastDay) {
    r.lastDay = rac.lastDay; r.streak = rac.streak || 0;
    // Dos dispositivos: si la racha del otro llega hasta la víspera de esta (o se cruza), es la misma y empieza donde empezó la más vieja.
    const otra = rac === a ? b : a;
    if (otra.lastDay && otra.streak && r.streak) {
      const fin = estadoDia(r.lastDay), ini = fin - r.streak + 1, ini2 = estadoDia(otra.lastDay) - otra.streak + 1;
      if (estadoDia(otra.lastDay) >= ini - 1 && ini2 < ini) r.streak = fin - ini2 + 1;
    }
    r.maxStreak = Math.max(r.maxStreak || 0, r.streak);
  }
  const ta = a.today, tb = b.today;
  if (tb && (!ta || !ta.day || tb.day > ta.day || (tb.day === ta.day && (tb.xp || 0) > (ta.xp || 0)))) r.today = tb;
  ESTADO_MAPAS.forEach(k => { if (a[k] || b[k]) r[k] = { ...b[k], ...a[k] }; });
  if (a.days || b.days) {
    r.days = { ...b.days };
    Object.entries(a.days || {}).forEach(([d, n]) => { r.days[d] = Math.max(n, r.days[d] || 0); });
  }
  ['exams', 'gym'].forEach(k => {
    if (!a[k] && !b[k]) return;
    r[k] = { ...b[k] };
    Object.entries(a[k] || {}).forEach(([id, x]) => {
      const y = r[k][id];
      const nuevo = y && (y.at || 0) > (x.at || 0) ? y : x;
      r[k][id] = y ? { ...nuevo, best: Math.max(x.best || 0, y.best || 0) } : x;
    });
  });
  if (a.misCursos || b.misCursos) r.misCursos = [...new Set([...(a.misCursos || []), ...(b.misCursos || [])])];
  if (!a.name && b.name) r.name = b.name;
  if (((b.carne || {}).at || 0) > ((a.carne || {}).at || 0)) r.carne = b.carne;   // el carné, el que se cambió de último
  if (!a.answered && b.answered && b.goal) r.goal = b.goal;
  if (!a.lastLesson && b.lastLesson) { r.lastLesson = b.lastLesson; if (b.course) r.course = b.course; }
  r.tourDone = !!(a.tourDone || b.tourDone);
  return r;
}

// ---------- subir y bajar ----------
let estadoSubido = '', estadoTimer = null, estadoEnCurso = null;
const estadoTexto = () => JSON.stringify(estadoToma(S));
const estadoListo = () => Cuenta.sb && Cuenta.user && !Cuenta.user.offline && (S.cuenta || {}).uid === Cuenta.user.id;

// Junta y guarda. En `_unir` deja el panel el avance de otra cuenta que se unió a esta.
async function estadoSync() {
  if (!estadoListo()) return false;
  if (estadoEnCurso) return estadoEnCurso;
  estadoEnCurso = (async () => {
    const uid = Cuenta.user.id;
    try {
      const { data, error } = await Cuenta.sb.from('estado_app').select('datos').eq('usuario', uid).maybeSingle();
      if (error || !estadoListo() || Cuenta.user.id !== uid) return false;
      const nube = data && data.datos;
      let datos = nube ? estadoMezcla(estadoToma(S), nube) : estadoToma(S);
      ((nube && nube._unir) || []).forEach(x => { datos = estadoMezcla(datos, { ...x, reinicio: datos.reinicio }); });
      const ans = S.answered || 0, cor = S.correct || 0;
      Object.assign(S, datos); cursoMudado(); save();
      if (uso.ans != null) { uso.ans += (S.answered || 0) - ans; uso.ok += (S.correct || 0) - cor; }   // lo hecho en otro dispositivo no cuenta como de hoy
      const texto = estadoTexto();
      const up = await Cuenta.sb.from('estado_app').upsert({ usuario: uid, datos, actualizado_en: new Date().toISOString() });
      if (up.error) return false;
      if (Cuenta.user && Cuenta.user.id === uid) estadoSubido = texto;
      return true;
    } catch (e) { return false; }
  })();
  const ok = await estadoEnCurso;
  estadoEnCurso = null;
  return ok;
}
// Sube si algo cambió.
function estadoEnvia() {
  clearTimeout(estadoTimer);
  if (estadoListo() && estadoTexto() !== estadoSubido) return estadoSync();
  return Promise.resolve(true);
}
function estadoPronto() { clearTimeout(estadoTimer); estadoTimer = setTimeout(estadoEnvia, 4000); }
// Lo que quedara sin subir de una cuenta se aparta en el dispositivo y se junta cuando esa cuenta vuelva.
function estadoAparta(uid) {
  try { localStorage.setItem(`zuka-pend-${uid}`, JSON.stringify({ done: S.done, secs: S.secs, estado: estadoToma(S) })); } catch (e) { /* sin espacio */ }
}
function estadoRecupera(uid) {
  try {
    const x = JSON.parse(localStorage.getItem(`zuka-pend-${uid}`));
    if (!x) return;
    Object.assign(S.done, x.done);
    Object.entries(x.secs || {}).forEach(([k, n]) => { S.secs[k] = Math.max(S.secs[k] || 0, n); });
    Object.assign(S, estadoMezcla(estadoToma(S), x.estado));
    cursoMudado();
    localStorage.removeItem(`zuka-pend-${uid}`); save();
  } catch (e) { /* sin copia */ }
}
// Otra pestaña de la misma cuenta guardó (`otro` es lo que dejó en el disco): se junta con lo de esta, para que el
// próximo save() de aquí no borre lo que se hizo allá. Pura, salvo que cambia `s`; false si no había nada que juntar.
function estadoJunta(s, otro) {
  if (!otro || ((otro.cuenta || {}).uid || '') !== ((s.cuenta || {}).uid || '')) return false;
  const ra = s.reinicio || 0, rb = otro.reinicio || 0;
  // Reinició allá: lo que allá ya no existe (gimnasio, última lección…) tampoco se queda aquí.
  if (rb > ra) { s.done = { ...otro.done }; s.secs = { ...otro.secs }; ESTADO_CAMPOS.forEach(k => { if (k !== 'simIcf' && otro[k] === undefined) delete s[k]; }); }
  else if (rb === ra) {
    s.done = Object.assign(s.done || {}, otro.done);
    s.secs = s.secs || {};
    Object.entries(otro.secs || {}).forEach(([k, n]) => { s.secs[k] = Math.max(s.secs[k] || 0, n); });
  }
  Object.assign(s, estadoMezcla(estadoToma(s), otro));
  return true;
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('storage', e => {
    if (e.key !== KEY || !e.newValue) return;
    try {
      const ans = S.answered || 0, cor = S.correct || 0;
      estadoJunta(S, JSON.parse(e.newValue));
      // Lo respondido en la otra pestaña ya lo reporta ella: aquí no cuenta como uso de esta (igual que en estadoSync).
      if (typeof uso !== 'undefined' && uso.ans != null) { uso.ans += (S.answered || 0) - ans; uso.ok += (S.correct || 0) - cor; }
    } catch (err) { /* copia ilegible: se deja lo de esta pestaña */ }
  });
}
// Otra cuenta entra en este dispositivo: lo ganado por la anterior no se le pasa.
function estadoLimpia() {
  const d = DEFAULTS();
  ESTADO_CAMPOS.forEach(k => { if (k in d) S[k] = d[k]; else delete S[k]; });
  S.tutorias = []; delete S.libros; delete S.simIcfCurso;
  estadoSubido = '';
}
if (typeof document !== 'undefined' && document.addEventListener) {
  setInterval(() => { if (!document.hidden) estadoEnvia(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) estadoEnvia(); });
}
;
//#archivo js/cuenta.js
// Cuenta del estudiante: entrada con código de acceso, «Mi plan», compra, progreso en la nube, candados por curso y
// enlaces de video (spec 2026-11-24-acceso-por-codigo). La lógica pura está en js/acceso.js.
// Sin conexión (o si no carga la librería de Supabase) la app sigue con lo guardado en el celular.

const Cuenta = {
  sb: null,        // cliente de Supabase (null sin conexión)
  user: null,      // usuario con sesión
  perfil: null,    // fila de `perfiles` (se guarda en S.cuenta para abrir sin conexión)
  accesos: [],     // filas de `accesos`: los cursos de esta cuenta (y los que abre su institución, con `institucion`)
  inst: { nombres: [], metas: [] },   // institución del estudiante: quién ve su avance y sus metas
  codigo: '',      // el código con el que se entra
  productos: null, // planes a la venta (tabla `productos`)
  ajustes: {},     // tabla `ajustes`: whatsapp, pago_info…
  recursos: {},    // id de lección o recurso → { curso, prueba, tipo }
  cursos: null,    // id de curso → publicado (tabla `cursos`); null si aún no se sabe
  bases: new Map() // id de video → { base, hasta }
};

// En el computador de desarrollo no hay candados (para revisar contenido y correr los robots);
// con ?candados en la dirección sí se ven, y también al pedir la entrada (?entrar, ?admin, ?portal: spec 2026-11-26-entrada-unica).
const SIN_CANDADOS = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
  && !/[?&](candados|entrar|admin|portal)\b/.test(location.search);

// Motivo por el que algo está cerrado para quien usa la app ahora (null = abierto).
function planMotivo(id) {
  if (SIN_CANDADOS) return null;
  return motivoBloqueo({ perfil: Cuenta.user ? Cuenta.perfil : null, accesos: Cuenta.accesos, horas: typeof Tienda === 'undefined' ? 0 : Tienda.saldo.general + Tienda.saldo.universidad }, Cuenta.recursos[id] || { tipo: 'leccion' });
}

function cuentaCache() {
  // uid = cuenta cuyo avance está en este celular; solo cambia cuando la sincronización termina bien.
  S.cuenta = { uid: (S.cuenta || {}).uid || null, perfil: Cuenta.perfil, accesos: Cuenta.accesos, inst: Cuenta.inst, codigo: Cuenta.codigo, sesion: !!Cuenta.user };
  save();
}
// Repinta la pestaña abierta (no durante una lección ni sobre el feed de clips, que se reiniciaría).
function cuentaRepinta() {
  if (typeof go !== 'function' || lessonClose || $('#overlay.open')) return;
  if (tab !== 'clips') go(tab);
}

// Qué es cada cosa (curso, si la abre un código de prueba). Va al cargar el archivo, antes de que app.js pinte.
if (typeof COURSES !== 'undefined') {
  catalogo(COURSES, typeof CURIOS === 'undefined' ? [] : CURIOS, typeof summaryOf === 'function' ? summaryOf : undefined)
    .forEach(r => { Cuenta.recursos[r.id] = { curso: r.curso, prueba: r.prueba, tipo: r.tipo }; });
  try { const t = JSON.parse(localStorage.getItem('zuka-tienda')) || {}; Cuenta.productos = t.productos || null; Cuenta.ajustes = t.ajustes || {}; } catch (e) { /* sin copia */ }
}

// ---------- quién ve todo abierto ----------
// Esconde lo que no es suyo (css/acceso.css, `.de-colegio`) y, si estaba en una de esas pestañas, lo lleva a Inicio.
function colegioMarca() {
  document.body.classList.toggle('de-colegio', cuentaDeColegio());
  if (cuentaDeColegio() && typeof tab !== 'undefined' && ['tienda', 'tutorias'].includes(tab) && !lessonClose) go('home');
}
// Estudiante de un colegio (o su gestor): solo Inicio, Mis cursos y Tú; no compra (spec 2026-11-25-estudiante-colegio).
const cuentaDeColegio = () => !!Cuenta.user && instManda({ perfil: Cuenta.perfil, accesos: Cuenta.accesos, inst: Cuenta.inst, horas: typeof Tienda === 'undefined' ? 0 : Tienda.saldo.general + Tienda.saldo.universidad });
const cuentaFija = () => !!Cuenta.user && (typeof Cuenta.inst.fija === 'boolean' && (Cuenta.perfil || {}).rol !== 'admin' ? Cuenta.inst.fija : instFija({ perfil: Cuenta.perfil, accesos: Cuenta.accesos, inst: Cuenta.inst }));   // lo dice la base; con una copia vieja, la misma regla
const colegioAvisa = () => toast('Tu institución maneja tus cursos. Si necesitas algo, pídelo a tu docente.');
const cuentaEsAdmin = () => !!(Cuenta.user && Cuenta.perfil && Cuenta.perfil.rol === 'admin');
// El administrador tiene siempre todo abierto (S.unlockAll: cursos, mundos, lecciones, jefes y
// evaluaciones, sin perder vidas); no se puede apagar. A los demás las lecciones y los mundos se les
// abren uno tras otro, al completar el anterior. En el computador de desarrollo no se toca (allí el
// interruptor «Modo revisión» de Ajustes decide).
function cuentaRol() {
  if (SIN_CANDADOS) return;
  S.unlockAll = cuentaEsAdmin() || (Cuenta.perfil || {}).rol === 'gestor';   // quien enseña mira cualquier lección, sin vidas ni orden
  save();
}

// ---------- pantalla de entrada ----------
// Sale al abrir la app sin sesión (y al cerrar sesión): se entra con el código de acceso. El correo queda para la
// administración y para cuentas creadas antes de los códigos.
// Se llegó desde /admin (sin sesión de administración): al entrar como administración, de vuelta al panel.
let entradaAdmin = typeof location !== 'undefined' && /[?&]admin\b/.test(location.search || '');
// ?admin=/instituciones/portal/?i=… vuelve ahí; cualquier otra cosa, al panel.
const entradaVuelta = (q => { const m = /[?&]admin=([^&]+)/.exec(q || ''); let v = ''; try { v = m ? decodeURIComponent(m[1]) : ''; } catch (e) { /* mal escrita */ }
  return /^\/(admin|instituciones\/portal)\/[^\\]*$/.test(v) && !v.startsWith('//') ? v : '/admin/'; })(typeof location !== 'undefined' ? location.search : '');
let entrando = false;   // se envió la pantalla de entrada: la sesión que llegue es una entrada nueva
function cuentaPideEntrar() {
  if (!Cuenta.sb || Cuenta.user || SIN_CANDADOS) return false;
  authScreen();
  return true;
}
function authCerrar() {
  const el = $('#auth'), pz = $('#landing');   // también la presentación (js/presentacion.js), si seguía abierta
  if (!el && !pz) return;
  el?.remove(); if (pz) presentacionCerrar(); else if (typeof applyTheme === 'function') applyTheme();
  if (!datosFaltan(Cuenta.perfil, Cuenta.accesos) && (Cuenta.perfil || {}).rol !== 'gestor' && typeof tourShouldStart === 'function' && tourShouldStart(S)) startTour();   // el recorrido de bienvenida esperaba (los datos van antes)
}
const waBoton = (texto, rotulo, cls = 'ghost') => {
  const u = waLink(Cuenta.ajustes.whatsapp, texto);
  return u ? `<a class="btn ${cls} wa" href="${esc(u)}" target="_blank" rel="noopener">${rotulo}</a>` : '';
};
// Entrada única (spec 2026-11-26-entrada-unica): estudiantes, colegios, docentes, gestores y administración entran aquí. Un
// solo campo: un código entra con entrar-codigo; un correo (lleva «@») abre la contraseña en el mismo formulario. Al entrar,
// tipoCuenta decide adónde va cada uno (cuentaSesion). modo 'correo' abre la contraseña desde el principio.
// Animación de entrada (pedido del 2026-12-01, spec 2026-12-01-entrada-animada): el cerebro llega, aparece ZUKA y el
// eslogan entra palabra por palabra; una raya marca cuánto falta. Sale al tocar «Plataforma virtual» en la portada, una vez
// por visita, y con «reducir movimiento» no sale. **Termina sola**: la cierra el final de su raya (no un reloj, así no se
// corta si el equipo va lento) y un toque no la salta; con teclado, Escape, Entrar o espacio. Solo cuando ya se fue aparece
// el formulario.
let authIntroVista = false;
function authIntroHTML() {
  return `<div class="auth-anim" tabindex="-1" role="img" aria-label="Zuka. ${ENTRADA_LEMA}" style="--aa-ms:${ENTRADA_INTRO_MS}ms">
    <span class="aa-halo" aria-hidden="true"></span>
    <div class="aa-marca" aria-hidden="true"><span class="aa-logo">${brainSVG()}</span><span class="aa-palabra">${WORDMARK}</span></div>
    <p class="aa-lema" aria-hidden="true">${ENTRADA_LEMA.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')}</p>
    <i class="aa-barra" aria-hidden="true"><b></b></i>
  </div>`;
}
function authIntro(el) {
  const quieto = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!entradaIntroToca({ vista: authIntroVista, quieto })) return false;
  authIntroVista = true;
  const panel = $('.auth-acceso', el);
  el.insertAdjacentHTML('beforeend', authIntroHTML());
  const an = $('.auth-anim', el);
  el.classList.add('con-anim'); panel.inert = true;
  let fin = false, reloj = 0;
  const tecla = e => { if (fin) return; e.stopPropagation(); if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); cierra(); } };
  const cierra = () => {
    if (fin) return; fin = true; clearTimeout(reloj); el.removeEventListener('keydown', tecla, true);
    an.classList.add('sale');
    // Primero se va la animación; cuando ya no se ve (ENTRADA_SALIDA_MS), se quita y el formulario entra por partes.
    setTimeout(() => {
      an.remove(); el.classList.remove('con-anim'); el.classList.add('entra');
      panel.inert = false; $('#auth-title', el)?.focus({ preventScroll: true });
      setTimeout(() => el.classList.remove('entra'), 900);
    }, ENTRADA_SALIDA_MS);
  };
  an.addEventListener('animationend', e => { if (e.animationName === 'aa-llena') cierra(); });
  reloj = setTimeout(cierra, ENTRADA_INTRO_MS + 2000);   // respaldo, por si el navegador no avisa el final
  el.addEventListener('keydown', tecla, true);   // esté donde esté el foco (la portada intenta ponerlo en el título)
  an.focus({ preventScroll: true });
  return true;
}
const AUTH_ICO = {
  llave: '<svg class="i" data-ico="codigo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3M14 9l2 2"/></svg>',
  sobre: '<svg class="i" data-ico="correo" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7.5l8 6 8-6"/></svg>',
};
function authScreen(modo = 'codigo', aviso = '', opts = {}) {
  let el = $('#auth');
  if (!el) { el = document.createElement('div'); el.id = 'auth'; document.body.appendChild(el); }
  const volver = typeof pzDesde !== 'undefined' && pzDesde;   // se llegó desde la presentación: se puede volver a ella
  const pedirUrl = waLink(Cuenta.ajustes.whatsapp, WA.prueba());
  el.innerHTML = `<section class="auth-in auth-acceso" role="dialog" aria-modal="true" aria-labelledby="auth-title">
    ${volver ? `<button class="auth-cerrar" type="button" data-pz-volver aria-label="Volver a la portada de Zuka">${ICON.x}</button>` : ''}
    <div class="auth-cuerpo">
      <div class="auth-brand">${zukaWord()}<p class="auth-eslogan">${ENTRADA_LEMA}</p></div>
      <h1 id="auth-title" tabindex="-1">Entra a Zuka</h1>
      <form class="acct-form" novalidate>
        <label class="fld auth-quien"><span>Código o correo</span>
          <span class="auth-caja" data-tipo="vacio"><span class="auth-ico" aria-hidden="true">${AUTH_ICO.llave}${AUTH_ICO.sobre}</span>
            <input name="codigo" type="text" aria-label="Código o correo" aria-describedby="auth-pista" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="120" placeholder="ABCDE-FGH23" required>
            <span class="auth-listo" aria-hidden="true">${ICON.check}</span></span>
          <small class="auth-pista" id="auth-pista" aria-live="polite">${esc(entradaPista('').texto)}</small></label>
        <div class="auth-clave"${modo === 'correo' ? '' : ' hidden'}>
          <label class="fld" for="auth-password">Contraseña</label>
          <div class="auth-secreto"><input id="auth-password" name="clave" type="password" autocomplete="current-password">
            <button type="button" aria-controls="auth-password" aria-label="Mostrar contraseña" aria-pressed="false">Ver</button></div>
          <p class="auth-mayus" role="status" hidden>${ICON.lock}<span>Tienes las mayúsculas activadas.</span></p>
          <button class="link-btn" type="button" data-olvide>Olvidé mi contraseña</button>
        </div>
        <p id="auth-error" class="form-msg${aviso ? ' bad' : ''}" role="alert"${aviso ? '' : ' hidden'}>${esc(aviso)}</p>
        <button class="btn main auth-entrar" type="submit"><i class="auth-giro" aria-hidden="true"></i><span>Entrar</span>${ICON.right}</button>
      </form>
      <p class="auth-guest">¿Aún no tienes código? ${pedirUrl ? `<a class="auth-pedir" href="${esc(pedirUrl)}" target="_blank" rel="noopener">Pide uno de prueba</a>` : '<span class="auth-pedir">Pídelo por el WhatsApp de Zuka.</span>'}</p>
    </div>
  </section>`;
  const f = $('form', el), msg = $('.form-msg', el), b = $('button[type=submit]', el), clave = $('.auth-clave', el), quien = f.codigo;
  const ver = $('[aria-controls="auth-password"]', el), rotulo = $('span', b);
  const muestraClave = mostrar => {
    f.clave.type = mostrar ? 'text' : 'password';
    ver.setAttribute('aria-pressed', String(mostrar));
    ver.textContent = mostrar ? 'Ocultar' : 'Ver';
  };
  ver.onclick = () => muestraClave(f.clave.type === 'password');
  const esCorreo = () => quien.value.includes('@');
  const caja = $('.auth-caja', el), pistaEl = $('#auth-pista', el), mayus = $('.auth-mayus', el);
  const pinta = () => { const p = entradaPista(quien.value); caja.dataset.tipo = p.tipo; caja.classList.toggle('ok', p.ok); pistaEl.textContent = p.texto; };
  quien.oninput = () => {
    quien.classList.toggle('es-correo', esCorreo());
    clave.hidden = !esCorreo() && modo !== 'correo';
    if (clave.hidden) muestraClave(false);
    pinta();
  };
  // Aviso de mayúsculas mientras se escribe la contraseña (las contraseñas distinguen mayúsculas).
  const miraMayus = e => { mayus.hidden = !(e.getModifierState && e.getModifierState('CapsLock')); };
  f.clave.addEventListener('keydown', miraMayus); f.clave.addEventListener('keyup', miraMayus);
  f.clave.addEventListener('blur', () => { mayus.hidden = true; });
  const limpiaError = () => {
    msg.hidden = true; msg.textContent = '';
    for (const campo of [quien, f.clave]) {
      campo.removeAttribute('aria-invalid');
      campo.removeAttribute('aria-describedby');
    }
    quien.setAttribute('aria-describedby', 'auth-pista');
  };
  f.oninput = limpiaError;
  $('[data-olvide]', el).addEventListener('click', openOlvide);
  $('[data-pz-volver]', el)?.addEventListener('click', () => pzVolver());
  const panel = $('.auth-acceso', el);
  panel.onkeydown = e => {
    if (e.key === 'Escape' && volver) { e.stopPropagation(); pzVolver(); return; }
    if (e.key !== 'Tab') return;
    const controles = sheetFocusables(panel);
    const ir = trapIndex(e.shiftKey, controles.indexOf(document.activeElement), controles.length);
    if (ir >= 0) { e.preventDefault(); controles[ir].focus(); }
  };
  $('#auth-title', el).focus({ preventScroll: true });
  // En el computador es una ventana sobre la presentación: tocar afuera la cierra y vuelve a ella.
  el.onclick = e => { if (e.target === el && $('#landing')) pzVolver(); };
  const error = (t, campo) => {
    msg.textContent = t; msg.className = 'form-msg bad'; msg.hidden = false;
    if (campo) {
      campo.setAttribute('aria-invalid', 'true');
      campo.setAttribute('aria-describedby', 'auth-error');
      campo.focus();
      const sacude = campo.closest('.auth-caja, .auth-secreto');
      if (sacude) { sacude.classList.remove('tiembla'); void sacude.offsetWidth; sacude.classList.add('tiembla'); }
    }
  };
  f.onsubmit = async e => {
    e.preventDefault();
    if (b.disabled) return;
    limpiaError();
    const d = Object.fromEntries(new FormData(f)), cod = !esCorreo();
    d.correo = d.codigo;
    if (sinRed()) return error(sinRed());
    if (cod && !codigoValido(limpiaCodigo(d.codigo))) return error(canjeError('formato'), quien);
    if (!cod) {
      clave.hidden = false;
      if (!/^\S+@\S+\.\S+$/.test(d.correo.trim())) return error('Revisa tu correo. Por ejemplo, nombre@colegio.edu.co.', quien);
      if (!d.clave) return error('Escribe tu contraseña para entrar.', f.clave);
    }
    b.disabled = true; b.setAttribute('aria-busy', 'true'); rotulo.textContent = 'Entrando…';
    let mal = null;
    try {
      entrando = true;
      if (cod) mal = await entrarConCodigo(limpiaCodigo(d.codigo));
      else {
        const r = await Cuenta.sb.auth.signInWithPassword({ email: d.correo.trim(), password: d.clave });
        mal = r.error ? authError(r.error) : null;
      }
    } catch (x) { mal = authError(x); }
    if (!f.isConnected) return;
    b.disabled = false; b.removeAttribute('aria-busy'); rotulo.textContent = 'Entrar';
    if (mal) { entrando = false; error(mal); }   // con sesión, la pantalla la cierra cuentaSesion
  };
  if (opts.intro) authIntro(el);
}
// Este navegador, para el límite de dispositivos por código.
function dispositivoId() {
  let id = null;
  try { id = localStorage.getItem('zuka-dispositivo'); } catch (e) { /* sin almacenamiento */ }
  if (!id) {
    id = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
    try { localStorage.setItem('zuka-dispositivo', id); } catch (e) { /* idem */ }
  }
  return id;
}
function dispositivoNombre() {
  const u = navigator.userAgent;
  const so = /android/i.test(u) ? 'Android' : /iphone|ipad/i.test(u) ? 'iPhone o iPad' : /windows/i.test(u) ? 'Windows' : /mac/i.test(u) ? 'Mac' : 'Otro';
  const nav = /edg\//i.test(u) ? 'Edge' : /firefox/i.test(u) ? 'Firefox' : /chrome|crios/i.test(u) ? 'Chrome' : /safari/i.test(u) ? 'Safari' : 'Navegador';
  return `${so} · ${nav}${isStandalone() ? ' (app)' : ''}`;
}
// Devuelve un texto de error o null si quedó la sesión abierta.
async function entrarConCodigo(codigo) {
  const { data, error } = await Cuenta.sb.functions.invoke('entrar-codigo', { body: { codigo, dispositivo: dispositivoId(), nombre: dispositivoNombre() } });
  if (error) return /fetch|network|failed to send/i.test(`${error.name} ${error.message}`) && !navigator.onLine ? canjeError('red') : canjeError('');
  if (!data || !data.ok) return canjeError(data && data.error);
  const v = await Cuenta.sb.auth.verifyOtp({ token_hash: data.token_hash, type: 'magiclink' });
  return v.error ? authError(v.error) : null;
}

// ---------- cursos habilitados ----------
// El estudiante ve los cursos de su cuenta y, para comprarlos, los que el administrador publicó (tabla `cursos`).
// El administrador los ve todos, con la marca «Borrador» en los que aún no habilita. Sin datos del servidor valen los
// de CURSOS_LISTOS.
const CURSOS_LISTOS = ['aritmetica', 'algebra', 'trig'];
try { Cuenta.cursos = JSON.parse(localStorage.getItem('zuka-cursos')) || null; } catch (e) { /* sin copia */ }
const cursoBorrador = c => (Cuenta.cursos ? !cursoPublicado(Cuenta.cursos, c.id) : !CURSOS_LISTOS.includes(c.id));
const cursoVisible = c => (portalMios() ? c.id === 'preicfes' : SIN_CANDADOS || cuentaEsAdmin() || (Cuenta.accesos || []).some(a => a.curso === c.id) || (!cuentaDeColegio() && !cursoBorrador(c)));
// «Mis cursos», el perfil y las asesorías: solo lo comprado (pedido del 2026-11-24). La prueba se abre desde Inicio.
const cursoComprado = (c, alDia = false) => SIN_CANDADOS || cuentaEsAdmin() || comprado(Cuenta.accesos, c.id, alDia);
const accesoCursoFila = id => (Cuenta.accesos || []).find(a => a.curso === id);
const cursosConAcceso = () => cursosVisibles().filter(c => SIN_CANDADOS || cuentaEsAdmin() || (Cuenta.accesos || []).some(a => a.curso === c.id));
function cursosVisibles() {
  const v = COURSES.filter(cursoVisible);
  return v.length ? v : COURSES.slice(0, 1);
}

// ---------- uso diario ----------
// Tiempo con la app abierta y a la vista, lecciones completadas y ejercicios respondidos: se envían
// cada minuto (registrar_uso) y alimentan las estadísticas del panel. Solo con sesión.
// Cuenta mientras hay alguien: un toque o una tecla en los últimos tres minutos (lo que dura leer un texto), o algo que se mira o se oye
// hasta el final (video, escenas, voz de Explora: usoVivo). Los clips en bucle no cuentan solos.
// Sin eso, dejar la app abierta sumaba horas (se vio en los datos: 4 horas sin un solo ejercicio).
const uso = { seg: 0, t: Date.now(), lec: 0, ans: null, ok: null, act: Date.now() };
const USO_QUIETO = 180000;
const usoHayAlguien = now => now - uso.act < USO_QUIETO || [...document.querySelectorAll('video')].some(v => !v.paused && !v.ended && !v.loop);
function usoVivo(seg = 0) { uso.act = Math.max(uso.act, Date.now() + seg * 1000); }
function usoTick(visible = !document.hidden) {
  const now = Date.now(), dt = (now - uso.t) / 1000;
  uso.t = now;
  if (visible && usoHayAlguien(now) && dt > 0 && dt < 40 && Cuenta.user && !Cuenta.user.offline) uso.seg += dt;
  if (uso.seg >= 60) usoEnvia();
}
function usoEnvia() {
  if (!Cuenta.sb || !Cuenta.user || Cuenta.user.offline || typeof S === 'undefined') return;
  if (uso.ans == null) { uso.ans = S.answered; uso.ok = S.correct; }
  const seg = Math.round(uso.seg), ej = Math.max(0, S.answered - uso.ans), ac = Math.max(0, S.correct - uso.ok), lec = uso.lec;
  if (!seg && !ej && !lec) return;
  uso.seg = 0; uso.lec = 0; uso.ans = S.answered; uso.ok = S.correct;
  Cuenta.sb.rpc('registrar_uso', { p_segundos: seg, p_lecciones: lec, p_ejercicios: ej, p_aciertos: Math.min(ac, ej), p_xp: S.xp, p_racha: streakNow() })
    .then(() => {}, () => {});
}
if (typeof document !== 'undefined') {
  setInterval(() => usoTick(), 15000);
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove'].forEach(k => addEventListener(k, () => { uso.act = Date.now(); }, { passive: true, capture: true }));
  // Al esconder la app se cuenta lo que iba y se envía; al volver, el reloj arranca de nuevo.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { usoTick(true); usoEnvia(); } else uso.t = uso.act = Date.now();
  });
}

function cuentaInit() {
  if (typeof S === 'undefined') return;
  // Lo último que se supo de la cuenta: sirve para abrir sin conexión.
  if (S.cuenta && S.cuenta.sesion && S.cuenta.perfil) {
    Cuenta.user = { id: S.cuenta.perfil.id, offline: true }; Cuenta.perfil = S.cuenta.perfil;
    Cuenta.accesos = conIncluidos(S.cuenta.accesos || []); Cuenta.inst = S.cuenta.inst || { nombres: [], metas: [] }; Cuenta.codigo = S.cuenta.codigo || '';
  }
  cuentaRol();
  if (!window.supabase || !window.supabase.createClient) return;
  Cuenta.sb = window.supabase.createClient(SUPA_URL, SUPA_KEY);
  // Dentro del aviso de Supabase no se le puede volver a llamar: se sale primero con setTimeout.
  Cuenta.sb.auth.onAuthStateChange((ev, session) => setTimeout(() => cuentaSesion(ev, session), 0));
  // Al llegar el WhatsApp por primera vez, la entrada lo muestra (sin borrar lo que ya se estaba escribiendo).
  cuentaTienda().then(() => {
    const sinEnlace = $('#auth .auth-guest span.auth-pedir'), u = waLink(Cuenta.ajustes.whatsapp, WA.prueba());
    if (sinEnlace && u) sinEnlace.outerHTML = `<a class="auth-pedir" href="${esc(u)}" target="_blank" rel="noopener">Pide uno de prueba</a>`;
  }, () => {});
  Cuenta.sb.from('cursos').select('id,publicado').then(({ data }) => {
    if (!data || !data.length) return;
    const m = {}; data.forEach(r => { m[r.id] = r.publicado; });
    const cambio = JSON.stringify(m) !== JSON.stringify(Cuenta.cursos);
    Cuenta.cursos = m;
    try { localStorage.setItem('zuka-cursos', JSON.stringify(m)); } catch (e) { /* sin espacio */ }
    if (cambio) { cuentaRepinta(); if (typeof presentacionRefresca === 'function') presentacionRefresca(); }
  });
}

async function cuentaSesion(ev, session) {
  const antes = Cuenta.user && !Cuenta.user.offline ? Cuenta.user.id : null;
  if (!session) {
    if (ev === 'INITIAL_SESSION' && !navigator.onLine) return;   // sin red: vale lo guardado
    Cuenta.user = null; Cuenta.perfil = null; Cuenta.accesos = []; Cuenta.inst = { nombres: [], metas: [] }; Cuenta.codigo = ''; tiendaFuera(!!antes); Cuenta.bases.clear(); cuentaCola.clear();
    cuentaCache(); cuentaRol(); cuentaRepinta();
    if (!SIN_CANDADOS && !Clave.vista) { const tapa = datosAbierta; datosAbierta = false; if (tapa || (!$('#auth') && !$('#landing') && !lessonClose)) authScreen(); }
    return;
  }
  const uidPrevio = (S.cuenta || {}).uid || null, perfilPrevio = cuentaHuella();
  Cuenta.user = session.user;
  if (ev === 'PASSWORD_RECOVERY') claveRecupera();   // js/clave.js
  if (antes === session.user.id && ev === 'TOKEN_REFRESHED') return;
  const recien = entrando && !Clave.vista;   // acaba de entrar con la pantalla de entrada (no al abrir con una sesión guardada)
  entrando = false;
  await cuentaPerfil();
  cuentaRol();
  // Entrada única: cada cuenta va a lo suyo (tipoCuenta, js/acceso.js). La administración, a su panel; gestores y docentes, al portal.
  const quien = tipoCuenta(Cuenta.perfil, Cuenta.inst);
  if (quien && quien.destino === 'admin' && (recien || entradaAdmin)) { location.replace(entradaVuelta); return; }
  entradaAdmin = false;
  if (recien && quien && quien.destino === 'portal') portalPend = true;
  if (portalPend && quien && quien.destino === 'app') {   // llegó por «Entrar al portal» con una cuenta de estudiante
    portalPend = false; try { history.replaceState(history.state, '', location.pathname); } catch (e) { /* da igual */ }
    toast('Esta cuenta no tiene portal. Para entrar como docente o gestor, cierra sesión en Tú y escribe tu código.');
  }
  if (recien && bienvenidaCuenta(quien)) toast(bienvenidaCuenta(quien));
  if (datosAbierta) { /* los datos personales se quedan a la vista */ } else if (!Clave.vista) authCerrar(); else if (typeof presentacionCerrar === 'function') presentacionCerrar();   // la contraseña nueva se queda a la vista
  // Supabase repite el aviso de sesión cada vez que se vuelve a la pestaña: solo se repinta si algo cambió.
  if (antes === session.user.id) { if (cuentaHuella() !== perfilPrevio) cuentaRepinta(); datosPide(); return; }
  Cuenta.bases.clear(); cuentaCola.clear();   // nada pendiente de otra cuenta sube a esta
  uso.seg = 0; uso.lec = 0; uso.ans = S.answered; uso.ok = S.correct; uso.t = Date.now();
  if (await cuentaSyncProgreso(uidPrevio)) await estadoSync();
  await Promise.all([tiendaCarga().catch(() => {}), asesoriasCarga().catch(() => {})]);
  cuentaRepinta(); portalAbre();
  datosPide();
}
// Si la primera sincronización falló (sin red), se vuelve a intentar.
async function cuentaReintenta() {
  if (!Cuenta.sb || !Cuenta.user || Cuenta.user.offline || lessonClose) return;
  // La tienda (libros, artículos) se pide al entrar; si esa vez falló la red, el libro de cada componente no saldría nunca.
  if (!Tienda.cargada) { await tiendaCarga().catch(() => {}); if (Tienda.cargada) cuentaRepinta(); }
  if ((S.cuenta || {}).uid === Cuenta.user.id) return;
  if (await cuentaSyncProgreso((S.cuenta || {}).uid || null)) { await estadoSync(); cuentaRepinta(); }
}
if (typeof document !== 'undefined') setInterval(() => { if (!document.hidden) cuentaReintenta().catch(() => {}); }, 60000);
const cuentaHuella = () => JSON.stringify([Cuenta.perfil, Cuenta.accesos, Cuenta.inst, Tienda.mios, Tienda.saldo]);
// Al volver a la app se pregunta si cambió el acceso (el administrador acaba de confirmar un pago…).
let cuentaVista = 0;
async function cuentaRevisa() {
  if (!Cuenta.sb || !Cuenta.user || Cuenta.user.offline || Date.now() - cuentaVista < 30000) return;
  cuentaVista = Date.now();
  await cuentaReintenta();
  const antes = cuentaHuella(), pagos = new Set(Cuenta.accesos.filter(a => a.tipo === 'pago' && vigente(a.hasta, Date.now())).map(a => a.curso));
  await Promise.all([cuentaPerfil(), tiendaMios().catch(() => {}), asesoriasCarga().catch(() => {})]);
  if (tab === 'tienda' && !$('#tienda')) tiendaPinta('', false);
  if (cuentaHuella() === antes) return;
  const nuevo = Cuenta.accesos.find(a => a.tipo === 'pago' && vigente(a.hasta, Date.now()) && !pagos.has(a.curso));
  if (nuevo) toast(`¡Listo! Tu acceso a ${cursoNombre(nuevo.curso)} está activo.`);
  Cuenta.bases.clear(); cuentaRepinta(); datosPide();
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (!document.hidden) cuentaRevisa(); });

const nombreFijo = () => { const n = ((Cuenta.inst.persona || (Cuenta.inst.equipo || [])[0] || {}).nombre || (Cuenta.perfil || {}).nombre || '').trim(); return n.split(/\s+/)[0].slice(0, 24); };
const primerNombre = p => ((p && p.nombre) || '').trim().split(/\s+/)[0].slice(0, 24);
async function cuentaPerfil() {
  if (!Cuenta.sb || !Cuenta.user) return null;
  const uid = Cuenta.user.id;
  const [{ data }, acc, cod, ins] = await Promise.all([Cuenta.sb.from('perfiles').select('*').eq('id', uid).maybeSingle(),
    Cuenta.sb.from('accesos').select('curso,tipo,desde,hasta').eq('usuario', uid), Cuenta.sb.rpc('mi_codigo'), Cuenta.sb.rpc('mi_institucion')]);
  if (!Cuenta.user || Cuenta.user.id !== uid) return null;   // mientras tanto cambió de cuenta
  if (Cuenta.perfil && Cuenta.perfil.id !== uid) Cuenta.inst = { nombres: [], metas: [] };   // otra cuenta
  const deInst = ins.data ? ins.data.accesos : (Cuenta.perfil?.id === uid ? Cuenta.accesos || [] : []).filter(a => a.institucion);
  if (acc.data) Cuenta.accesos = conIncluidos(instJunta(acc.data, deInst));
  if (ins.data) Cuenta.inst = { nombres: ins.data.instituciones || [], metas: ins.data.metas || [], simulacros: ins.data.simulacros || [], avisos: ins.data.avisos || [], equipo: ins.data.equipo || [], persona: ins.data.persona || null, fija: ins.data.fija };
  if (!cod.error) Cuenta.codigo = cod.data || '';
  if (data) {
    Cuenta.perfil = data;
    if (!S.name) S.name = primerNombre(data);
    if (cuentaFija()) { const n = nombreFijo(); if (n && n !== S.name) { S.name = n; save(); } }   // el que puso su institución
    cuentaCache(); colegioMarca();
  }
  return data;
}

// Junta el avance del celular con el de la nube. Si en este celular estudiaba otra cuenta, su avance
// local no se le pasa a la nueva: se reemplaza por el de la nube.
async function cuentaSyncProgreso(uidPrevio) {
  if (!Cuenta.sb || !Cuenta.user) return false;
  const uid = Cuenta.user.id, otro = uidPrevio && uidPrevio !== uid;
  // Se aparta lo de la otra cuenta antes de nada: aunque falle la red, esta no estudia encima de lo ajeno.
  if (otro) { estadoAparta(uidPrevio); S.done = {}; S.secs = {}; estadoLimpia(); S.tourDone = true; S.name = primerNombre(Cuenta.perfil); }   // tampoco XP, racha, evaluaciones… de la cuenta anterior
  S.secs = S.secs || {};
  if (otro) { S.cuenta = Object.assign(S.cuenta || {}, { uid: null }); save(); }
  estadoRecupera(uid);
  const { data, error } = await Cuenta.sb.from('progreso').select('leccion,completada,segundos_vistos').eq('usuario', uid);
  if (error || !data || !Cuenta.user || Cuenta.user.id !== uid) return false;
  const nube = new Map(data.map(r => [r.leccion, r]));
  data.forEach(r => {
    if (r.completada) S.done[r.leccion] = true;
    S.secs[r.leccion] = Math.max(S.secs[r.leccion] || 0, r.segundos_vistos || 0);
  });
  const faltan = [...new Set([...Object.keys(S.done).filter(id => S.done[id]), ...Object.keys(S.secs)])]
    .filter(id => { const r = nube.get(id); return !r || (!!S.done[id] && !r.completada) || (S.secs[id] || 0) > (r.segundos_vistos || 0); })
    .map(id => ({ leccion: id, completada: !!S.done[id], segundos: Math.round(S.secs[id] || 0) }));
  S.cuenta = Object.assign(S.cuenta || {}, { uid: Cuenta.user.id });   // desde aquí el avance del celular es de esta cuenta
  save();
  for (let i = 0; i < faltan.length; i += 400) await Cuenta.sb.rpc('guardar_progreso', { p_filas: faltan.slice(i, i + 400) });
  return true;
}

// Guarda el avance de una lección (al completarla y mientras se ve su video). Lo que no alcanza a
// subir queda en S.done / S.secs y sube en el siguiente inicio de sesión.
const cuentaCola = new Map();
let cuentaTimer = null;
function cuentaProgreso(id, { completada = false, segundos = 0 } = {}) {
  S.secs = S.secs || {};
  if (segundos > (S.secs[id] || 0)) S.secs[id] = Math.round(segundos);
  const q = cuentaCola.get(id) || { leccion: id, completada: false, segundos: 0 };
  if (completada && !q.completada) uso.lec++;
  q.completada = q.completada || completada; q.segundos = Math.max(q.segundos, Math.round(S.secs[id] || 0));
  cuentaCola.set(id, q);
  clearTimeout(cuentaTimer);
  if (completada) { cuentaEnvia(); estadoPronto(); } else cuentaTimer = setTimeout(cuentaEnvia, 15000);
}
function cuentaEnvia() {
  clearTimeout(cuentaTimer);
  if (!cuentaCola.size) return;
  save();
  if (!Cuenta.sb || !Cuenta.user || Cuenta.user.offline) return;
  // Solo sube si lo que hay en el celular es de esta cuenta (ya se sincronizó con ella).
  if ((S.cuenta || {}).uid !== Cuenta.user.id) return;
  const filas = [...cuentaCola.values()], uid = Cuenta.user.id; cuentaCola.clear();
  Cuenta.sb.rpc('guardar_progreso', { p_filas: filas }).then(({ error }) => {
    if (error && Cuenta.user && Cuenta.user.id === uid) filas.forEach(f => { if (!cuentaCola.has(f.leccion)) cuentaCola.set(f.leccion, f); });
  }, () => {});
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) cuentaEnvia(); });

// Dirección de la carpeta de un video de Bunny (sin la barra final). La firma el servidor y solo si
// la cuenta puede verlo. Si el servidor no contesta se prueba la dirección sin firma, que sirve
// mientras Bunny no exija token.
// La dirección ya pedida y aún vigente, o null: deja adjuntar el video en el mismo toque que abre la lección.
function cuentaVideoBaseYa(id) {
  const hit = Cuenta.bases.get(id);
  return hit && hit.hasta > Date.now() ? hit.base : null;
}
function cuentaVideoBase(id, reintento = false) {
  const libre = `https://${bunnyHost(id)}/${id}`;
  // Biblioteca nueva (sin token): el servidor solo dice si la cuenta puede verlo; la dirección es la libre.
  const vieja = BUNNY_VIEJOS.has(id);
  const ya = cuentaVideoBaseYa(id);
  if (ya) return Promise.resolve(ya);
  if (!Cuenta.sb) return Promise.resolve(libre);
  return Cuenta.sb.functions.invoke('video-url', { body: { video: id } }).then(({ data, error }) => {
    if (data && data.ok && data.base) {
      const base = vieja ? data.base : libre;
      Cuenta.bases.set(id, { base, hasta: vieja && data.expira ? data.expira * 1000 - 600000 : Date.now() + 3600000 });
      return base;
    }
    const status = error && error.context && error.context.status;
    // 401: la sesión venció mientras la app estaba en segundo plano. Se renueva y se pide otra vez.
    if (status === 401 && !reintento) return Cuenta.sb.auth.refreshSession().then(() => cuentaVideoBase(id, true), () => cuentaVideoBase(id, true));
    if ((status === 403 || status === 401) && !SIN_CANDADOS) throw new Error('sin_acceso');
    return libre;
  }, () => libre);
}

// ---------- formularios (hojas inferiores) ----------
const campo = (name, label, type = 'text', extra = '') =>
  `<label class="fld"><span>${label}</span><input name="${name}" type="${type}" aria-label="${label}" ${extra}></label>`;
const CAMPO_CODIGO = campo('codigo', 'Código de acceso', 'text', 'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14" placeholder="ABCDE-FGH23" required');

// Hoja con un formulario: `enviar(datos)` devuelve un texto de error o nada si salió bien.
function hojaForm({ title, intro = '', campos, ok, pie = '', enviar }) {
  openSheet(`<form class="acct-form" novalidate><h3 class="sheet-title">${title}</h3>
    ${intro ? `<p class="muted">${intro}</p>` : ''}${campos}
    <p class="form-msg" role="alert" hidden></p>
    <button class="btn main" type="submit">${ok}</button>${pie}</form>`, sh => {
    const f = $('form', sh), msg = $('.form-msg', sh), b = $('button[type=submit]', sh);
    f.onsubmit = async e => {
      e.preventDefault();
      if (b.disabled) return;
      msg.hidden = true; b.disabled = true; const txt = b.textContent; b.textContent = 'Un momento…';
      let err = null;
      try { err = await enviar(Object.fromEntries(new FormData(f)), sh); } catch (x) { err = authError(x); }
      b.disabled = false; b.textContent = b.dataset.txt || txt;
      if (err) { msg.textContent = err; msg.hidden = false; msg.className = 'form-msg bad'; }
    };
    setTimeout(() => $('input', f)?.focus({ preventScroll: true }), 250);
  });
}
const sinRed = () => (!Cuenta.sb ? 'No hay conexión. Revisa tu internet e inténtalo de nuevo.' : null);
const cursoNombre = id => (COURSES.find(c => c.id === id) || {}).name || id;
function openEntrar() { closeSheet(false); authScreen(); }

// Otro código para esta misma cuenta: añade lo que trae (debe estar sin estrenar); el avance no cambia.
function openCanje() {
  if (cuentaDeColegio()) return colegioAvisa();
  if (!Cuenta.user) return openEntrar();
  hojaForm({
    title: 'Añadir un código',
    intro: 'Si te dieron otro código, lo que trae se suma a tu cuenta. Sigues entrando con el de siempre y tu avance no cambia.',
    campos: CAMPO_CODIGO, ok: 'Añadir',
    enviar: async (d, sh) => {
      const c = limpiaCodigo(d.codigo);
      if (!codigoValido(c)) return canjeError('formato');
      if (sinRed()) return canjeError('red');
      const { data, error } = await Cuenta.sb.rpc('canjear_codigo', { p_codigo: c });
      if (error) return canjeError(/fetch|network/i.test(error.message || '') ? 'red' : '');
      if (!data || !data.ok) return canjeError(data && data.error);
      await cuentaPerfil(); Cuenta.bases.clear();
      $('.sheet-card', sh).innerHTML = `<div class="grabber"></div><div class="acct-form canje-ok"><span class="canje-check">${ICON.check}</span>
        <h3 class="sheet-title">Código añadido</h3>
        <p class="muted">${(data.concede || []).map(x => `${esc(cursoNombre(x.curso))} (${x.tipo === 'pago' ? 'completo' : 'prueba'})`).join(', ')}.</p>
        <button class="btn main" type="button" data-ok>Entendido</button></div>`;
      $('[data-ok]', sh).onclick = () => { closeSheet(); cuentaRepinta(); if (!datosPide()) go('home'); };
    },
  });
}

// ---------- pagar con el QR de Bre-B ----------
// brand/pago-breb.png: el QR de Zuka Education redibujado con el mismo contenido (tests/tienda.test.js lo vigila). No trae el
// valor: el estudiante lo escribe. Desde el mismo celular se guarda la imagen y se sube en la app del banco.
const PAGO_QR = 'brand/pago-breb.png';
const pagoHTML = total => `<section class="pago"><h3>Paga con Bre-B</h3>${total != null ? `<p class="pago-valor">${cop(total)}</p>` : ''}
  <img src="${PAGO_QR}" width="260" height="260" alt="Código QR de Bre-B para pagar a Zuka Education"><b>Zuka Education</b>
  <ol><li>Escanéalo desde Nequi o la app de tu banco. Si estás en este celular, guarda la imagen y súbela en la opción de leer QR.</li>
    <li>Revisa que diga <b>Zuka Education</b>${total != null ? ` y escribe <b>${cop(total)}</b>` : ' y escribe el valor'}.</li><li>Envíanos el comprobante por WhatsApp.</li></ol>
  <a class="btn ghost" href="${PAGO_QR}" download="Zuka-pago-BreB.png">Guardar QR</a></section>`;
const openPago = (total, texto) => openSheet(`<div class="acct-form">${pagoHTML(total)}${waBoton(texto, 'Enviar comprobante', 'main brand')}</div>`);

// ---------- comprar ----------
// Se elige cuánto tiempo; queda la solicitud en el panel y se abre WhatsApp con el mensaje escrito. El acceso se activa
// en el mismo código cuando el administrador confirma el pago.
const productosDe = id => (Cuenta.productos || []).filter(p => p.curso === id && p.activo).sort((a, b) => a.meses - b.meses);
async function cuentaTienda() {
  if (!Cuenta.sb) return;
  const [pr, aj] = await Promise.all([Cuenta.sb.from('productos').select('*'), Cuenta.sb.from('ajustes').select('*')]);
  if (pr.data) Cuenta.productos = pr.data;
  if (aj.data) Cuenta.ajustes = Object.fromEntries(aj.data.map(x => [x.clave, x.valor]));
  try { localStorage.setItem('zuka-tienda', JSON.stringify({ productos: Cuenta.productos, ajustes: Cuenta.ajustes })); } catch (e) { /* sin espacio */ }
}
async function openComprar(id, elegido) {
  if (!Cuenta.user) return openEntrar();
  if (cuentaDeColegio()) return colegioAvisa();
  id = cursoQueSeCompra(id, Cuenta.productos);   // Aritmética se compra con Álgebra
  const a = accesoCurso(Cuenta.accesos, id), renueva = !accesoCursoFila(id)?.institucion && (a.estado === 'pago' || a.estado === 'vencido'), curso = cursoNombre(id);
  const trae = cursosIncluidosEn(id).map(cursoNombre).join(' y ');
  openSheet(`<div class="acct-form compra"><h3 class="sheet-title">${renueva ? 'Renovar' : 'Comprar'} ${esc(curso)}</h3>${trae ? `<p class="muted">Incluye el curso de ${esc(trae)}.</p>` : ''}
    <p class="muted">${a.estado === 'pago' ? `Te quedan ${diasTexto(a.dias)}: los que compres se suman.` : 'Se activa en tu mismo código y sigues donde vas: no pierdes nada de tu avance.'}</p>
    <div class="compra-lista" role="radiogroup" aria-label="Duración">${silueta('opciones', 3)}</div>
    <p class="form-msg" role="alert" hidden></p></div>`);
  if (!Cuenta.productos) await cuentaTienda().catch(() => {});
  const box = $('#sheet .compra'), lista = $('#sheet .compra-lista');
  if (!box) return;
  const ps = productosDe(id);
  if (!ps.length) { lista.outerHTML = `<p class="muted">Escríbenos y te contamos cómo comprarlo.</p>${waBoton(WA.ayuda(Cuenta.codigo), 'Escribir por WhatsApp', 'main brand')}`; return; }
  let sel = ps.find(p => p.id === elegido) || ps[ps.length - 1];
  const mes = ps[0].meses === 1 ? ps[0].precio : null;
  lista.innerHTML = ps.map(p => `<button type="button" role="radio" class="compra-op" data-p="${esc(p.id)}" aria-checked="${p === sel}" tabindex="${p === sel ? 0 : -1}">
    <span><b>${mesesTexto(p.meses)}</b><small>${mes && p.precio && p.meses > 1 ? `${cop(p.precio / p.meses)} al mes` : diasTexto(p.dias)}</small></span>
    <strong>${p.precio != null ? cop(p.precio) : 'Precio por WhatsApp'}</strong></button>`).join('');
  const ops = [...lista.querySelectorAll('.compra-op')];
  const elige = i => { sel = ps[i]; ops.forEach((o, k) => { o.setAttribute('aria-checked', k === i); o.tabIndex = k === i ? 0 : -1; }); pinta(); };
  ops.forEach((o, i) => {
    o.onclick = () => elige(i);
    o.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const j = (i + d + ops.length) % ops.length; elige(j); ops[j].focus(); } };
  });
  box.insertAdjacentHTML('beforeend', `${Cuenta.ajustes.pago_info ? `<p class="muted compra-info">${esc(Cuenta.ajustes.pago_info)}</p>` : ''}<div class="compra-pie"></div><details class="pago-mas"><summary>Ver QR para pagar</summary><div></div></details>`);
  // Enlace de verdad (no window.open tras una espera): así ningún navegador lo bloquea.
  const pinta = () => {
    const u = waLink(Cuenta.ajustes.whatsapp, WA.compra({ curso, meses: sel.meses, precio: sel.precio, codigo: Cuenta.codigo, nombre: (Cuenta.perfil || {}).nombre }));
    const mas = $('.pago-mas', box);
    mas.hidden = sel.precio == null; $('div', mas).innerHTML = sel.precio == null ? '' : pagoHTML(sel.precio);
    $('.compra-pie', box).innerHTML = u ? `<a class="btn main brand" href="${esc(u)}" target="_blank" rel="noopener" data-pide>Pedir por WhatsApp</a>` : '<button class="btn main brand" type="button" data-pide>Solicitar</button>';
    $('[data-pide]', box).onclick = async () => {
      const msg = $('.form-msg', box);
      const r = await Cuenta.sb?.rpc('pedir_compra', { p_producto: sel.id }).then(x => x, x => ({ error: x }));
      if (!box.isConnected) return;
      msg.hidden = false;
      if (!r || r.error) { msg.className = 'form-msg bad'; msg.textContent = u ? 'No quedó registrada aquí, pero puedes enviar el mensaje de WhatsApp.' : 'No se pudo enviar. Inténtalo de nuevo.'; return; }
      msg.className = 'form-msg ok'; msg.textContent = 'Solicitud enviada. Cuando confirmemos tu pago, el curso se abre aquí mismo.';
    };
  };
  pinta();
}
// Hoja que sale al tocar algo con candado: dice por qué y qué hacer.
function openBloqueo(id) {
  const motivo = planMotivo(id), rec = Cuenta.recursos[id] || {}, t = textoBloqueo(motivo, cursoNombre(rec.curso));
  if (!t) return;
  if (cuentaDeColegio() && motivo !== 'bloqueado' && motivo !== 'sesion') return openSheet(`<div class="acct-form lock-sheet"><span class="lock-ico">${ICON.lock}</span><h3 class="sheet-title">No está en tus cursos</h3><p class="muted">Tu institución elige los cursos que tienes. Si lo necesitas, pídelo a tu docente.</p><button class="btn main" type="button" data-a>Entendido</button></div>`, sh => { $('[data-a]', sh).onclick = () => closeSheet(); });
  const compra = rec.curso && ['ninguno', 'prueba', 'prueba_vencida', 'vencido'].includes(motivo);
  openSheet(`<div class="acct-form lock-sheet"><span class="lock-ico">${ICON.lock}</span>
    <h3 class="sheet-title">${esc(t.title)}</h3><p class="muted">${esc(t.text)}</p>
    ${motivo === 'sesion' ? '<button class="btn main" type="button" data-a="entrar">Entrar con mi código</button>'
    : motivo === 'bloqueado' ? waBoton(WA.ayuda(Cuenta.codigo), 'Escribir por WhatsApp', 'main')
    : `<button class="btn main" type="button" data-a="compra">${motivo === 'vencido' ? 'Renovar' : compra ? 'Comprar acceso' : 'Comprar horas'}</button>
      ${motivo === 'tutorias' ? '' : '<button class="btn ghost" type="button" data-a="paquetes">Ver paquetes y libros</button><button class="link-btn" type="button" data-a="canje">Ya tengo otro código</button>'}`}</div>`,
  sh => sh.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => ({ entrar: openEntrar, canje: openCanje, paquetes: () => openTienda(), compra: () => (compra ? openComprar(rec.curso) : openTienda('asesorias')) })[b.dataset.a](); }));
}
// Aviso dentro del curso (portada): prueba, plan por vencer o vencido, con su botón.
function accesoAvisoHTML(c) {
  if (SIN_CANDADOS || cuentaEsAdmin() || !Cuenta.user || accesoCursoFila(c.id)?.institucion) return '';   // renueva la institución, no el estudiante
  const a = accesoCurso(Cuenta.accesos, c.id);
  const t = {
    prueba: `Estás en la <b>prueba</b>: se abre el primer mundo${c.blocks ? ' de cada componente' : ''}${a.dias != null ? ` (${a.dias === 1 ? 'queda' : 'quedan'} ${diasTexto(a.dias)})` : ''}.`,
    prueba_vencida: 'Tu prueba terminó. Tu avance sigue guardado.', vencido: 'Tu plan venció. Conservas el primer mundo y tu avance.',
    ninguno: 'Este curso no está en tu plan.', pago: a.dias != null && a.dias <= 7 ? `Tu plan vence en <b>${diasTexto(a.dias)}</b>. Si renuevas ya, los días se suman.` : '',
  }[a.estado];
  return t ? `<section class="acc-aviso"><p>${t}</p><button class="btn sm main brand" type="button" data-comprar="${esc(c.id)}">${a.estado === 'pago' || a.estado === 'vencido' ? 'Renovar' : 'Comprar'}</button></section>` : '';
}
const bindAccesoAviso = () => $('[data-comprar]', view)?.addEventListener('click', e => openComprar(e.currentTarget.dataset.comprar));

// ---------- tarjeta «Mi plan» de la pestaña Tú ----------
const accesoPill = a => ({ pago: '<span class="pill ok">Activo</span>', prueba: '<span class="pill warn">Prueba</span>', vencido: '<span class="pill bad">Vencido</span>', prueba_vencida: '<span class="pill bad">Prueba terminada</span>' })[a.estado] || '';
function cuentaCard() {
  if (!Cuenta.user) {
    return `<section class="card acct-card"><h3>Mi plan</h3><p class="muted">Entra con tu código de acceso para ver tus cursos y guardar tu avance.</p>
      <button class="btn brand" data-acct="entrar">Entrar con mi código</button></section>`;
  }
  const p = Cuenta.perfil || {}, admin = p.rol === 'admin', mios = Cuenta.accesos || [], gestor = p.rol === 'gestor', de = Cuenta.inst.nombres;
  return `<section class="card acct-card"><div class="acct-head"><h3>${admin ? 'Administración' : 'Mi plan'}</h3></div>
    ${gestor ? '<p class="muted">Esta es una cuenta de gestión. En el portal registras a tus estudiantes y sigues su avance.</p><button class="btn brand" type="button" data-acct="portal">Abrir el portal</button>' : de.length ? `<p class="acct-inst">Estudias con <b>${esc(de.join(' y '))}</b>. Sus docentes ven tu avance y tu tiempo de estudio.</p>` : ''}
    ${admin ? '<p class="muted">Tienes todo el contenido abierto. Entra directo a lo que necesites:</p>'
    : mios.length ? `<ul class="plan-cursos">${mios.map(x => {
      const a = accesoCurso(mios, x.curso);
      const cu = COURSES.find(k => k.id === x.curso);
      return `<li style="--c:${cu?.color || 'var(--brand)'}">${cu ? aroHTML(pfQueda(x, a), courseArt(cu, 'md')) : ''}<div class="acct-head"><b>${esc(cursoNombre(x.curso))}</b>${accesoPill(a)}</div>
        <p class="muted">${a.estado === 'pago' ? `Del ${fechaCorta(a.desde)} al ${fechaCorta(a.hasta)} · <b class="${a.dias <= 7 ? 'warn' : ''}">${a.dias === 1 ? 'queda' : 'quedan'} ${diasTexto(a.dias)}</b>`
        : a.estado === 'prueba' ? `Primer mundo abierto${a.hasta ? ` hasta el ${fechaCorta(a.hasta)}` : ''}.` : `Terminó el ${fechaCorta(a.hasta)}. Tu avance sigue guardado.`}</p>
        ${x.institucion ? `<p class="muted">Con ${esc(x.institucion)}</p>` : x.incluido ? `<p class="muted">Incluido con ${esc(cursoNombre(x.incluido))}.</p>` : `<button class="btn sm ${a.estado === 'pago' ? 'ghost' : 'main brand'}" type="button" data-acct="comprar" data-curso="${esc(x.curso)}">${x.tipo === 'pago' ? 'Renovar' : 'Comprar acceso'}</button>`}</li>`;
    }).join('')}</ul>` : '<p class="muted">Aún no tienes cursos en tu cuenta.</p>'}
    ${admin ? `<nav class="adm-atajos" aria-label="Administración">${[['estudiantes', 'Estudiantes', 'user'], ['codigos', 'Códigos', 'lock'], ['solicitudes', 'Solicitudes', 'bag'], ['pedidos', 'Pedidos', 'doc'], ['asesorias', 'Asesorías', 'calendar'], ['ventas', 'Ventas', 'trophy']].map(([h, t, i]) => `<a href="admin/#${h}">${ICON[i]}<span>${t}</span></a>`).join('')}</nav><a class="btn brand" href="admin/">Panel de administración</a>` : `<div class="acct-actions"><button class="btn brand" data-acct="tienda">Explorar cursos</button><button class="btn ghost" data-acct="canje">Añadir código</button></div>`}
    <div class="acct-foot">${admin || cuentaFija() ? '<span></span>' : '<button class="link-btn" data-acct="datos">Mis datos</button>'}<button class="link-btn" data-acct="salir">Cerrar sesión</button></div></section>`;
}
async function cuentaSalir() {
  cuentaEnvia(); usoEnvia();
  if (typeof presenciaFuera === 'function') presenciaFuera();
  await estadoEnvia().catch(() => {});   // nada de lo ganado se queda sin subir
  if (Cuenta.sb) await Cuenta.sb.auth.signOut({ scope: 'local' }).catch(() => {});
  portalVe(false); Cuenta.user = null; Cuenta.perfil = null; Cuenta.accesos = []; Cuenta.inst = { nombres: [], metas: [] }; Cuenta.codigo = ''; tiendaFuera(); cuentaCache(); cuentaRol(); toast('Sesión cerrada.'); cuentaRepinta();
  if (!SIN_CANDADOS) authScreen();
}
function cuentaBind(root) {
  const acts = { portal: () => go('portal'), entrar: openEntrar, tienda: () => openTienda(), canje: openCanje, datos: () => datosScreen(false),
    comprar: b => openComprar(b.dataset.curso),
    copia: () => navigator.clipboard?.writeText(muestraCodigo(Cuenta.codigo)).then(() => toast('Código copiado.'), () => toast(muestraCodigo(Cuenta.codigo))),
    salir: () => ask({ title: '¿Cerrar sesión?', text: Cuenta.codigo ? `Para volver necesitarás tu código: ${muestraCodigo(Cuenta.codigo)}. Guárdalo antes.` : 'Tu avance queda guardado en tu cuenta.', ok: 'Cerrar sesión', cancel: 'Quedarme' })
      .then(si => { if (si) cuentaSalir(); }) };
  root.querySelectorAll('[data-acct]').forEach(b => { b.onclick = () => acts[b.dataset.acct](b); });
}
;
//#archivo js/presencia.js
// Presencia (spec 2026-12-04-presencia-en-linea): quién está usando la app ahora. Con sesión, la app manda un latido a la
// tabla `presencia` (presencia_marca): «activo» si está a la vista y hay alguien, «pausa» si quedó quieta o en segundo
// plano, «fuera» al cerrar sesión. El administrador lo ve en /admin#enlinea, que también carga este archivo para decidir
// el estado con las mismas reglas. Va después de cuenta.js (usa su reloj de actividad).
const PRES_LATE = 45000, PRES_MIN = 5000;
// Un latido activo vale 100 s (dos latidos y algo de red); después, y con latidos de pausa, es pausa hasta los 3 min.
const PRES_LINEA = 100000, PRES_PAUSA = 180000;
const PRES_DONDE = /^[a-z0-9][a-z0-9:_-]{0,79}$/;
const PRES_LUGAR = { home: 'En el inicio', learn: 'En sus cursos', cursos: 'En sus cursos', practicar: 'Practicando', gym: 'En el gimnasio', clips: 'Viendo clips', profile: 'En su perfil',
  tienda: 'En la tienda', tutorias: 'En tutorías', portal: 'En el portal del colegio', prueba: 'En una evaluación o un reto' };

// Pura: lo que dice el latido.
function presenciaLatido({ visible, presente }) { return visible && presente ? 'activo' : 'pausa'; }

// Pura: 'linea' | 'pausa' | 'fuera' de una fila { estado, visto } vista a la hora `ahora` (ms, la del servidor).
function presenciaEstado(fila, ahora) {
  const t = fila && fila.visto ? Date.parse(fila.visto) : NaN;
  if (!Number.isFinite(t) || fila.estado === 'fuera') return 'fuera';
  const edad = ahora - t;
  if (fila.estado === 'activo' && edad <= PRES_LINEA) return 'linea';
  return edad <= PRES_PAUSA ? 'pausa' : 'fuera';
}

// Pura: cuántos hay en cada estado.
function presenciaCuenta(filas, ahora) {
  const c = { linea: 0, pausa: 0, fuera: 0 };
  for (const f of filas) c[presenciaEstado(f, ahora)]++;
  return c;
}

// Pura: si ya toca mandar otro latido (`ultimo` = { estado, donde, t } del anterior).
function presenciaToca(ultimo, nuevo, ahora) {
  if (!ultimo) return true;
  const dt = ahora - ultimo.t;
  if (nuevo.estado !== ultimo.estado) return true;
  if (nuevo.donde !== ultimo.donde) return dt >= PRES_MIN;
  return dt >= PRES_LATE;
}

// Puras: el lugar que se guarda (o '' si no sirve) y cómo lo lee el panel.
function presenciaDondeLimpia(d) { return PRES_DONDE.test(String(d || '')) ? String(d) : ''; }
function presenciaDondeTexto(d, titulo) {
  d = String(d || '');
  if (d.startsWith('leccion:')) { const t = titulo && titulo(d.slice(8)); return t ? `En la lección «${t}»` : 'En una lección'; }
  return PRES_LUGAR[d] || '';
}

// Dónde está el estudiante: la lección abierta, una evaluación o reto, o la pestaña.
function presenciaDonde() {
  try {
    if (document.body.classList.contains('in-lesson')) {
      const l = document.querySelector('.lesson[data-leccion]');
      return presenciaDondeLimpia(l ? `leccion:${l.dataset.leccion}` : 'prueba');
    }
    return presenciaDondeLimpia(tab);
  } catch (e) { return ''; }
}

let presUltimo = null;
function presenciaManda(estado, donde) {
  let c = null;
  try { c = Cuenta; } catch (e) { return; }
  if (!c || !c.sb || !c.user || c.user.offline) return;
  // En el computador de desarrollo no manda nada («?presencia» lo prueba).
  if (/^(localhost|127\.0\.0\.1)$|\.localhost$/.test(location.hostname) && !/[?&]presencia\b/.test(location.search)) return;
  presUltimo = { estado, donde, t: Date.now(), uid: c.user.id };
  Promise.resolve(c.sb.rpc('presencia_marca', { p_estado: estado, p_donde: donde })).then(() => {}, () => {});
}
function presenciaTick() {
  let uid = null, presente = false;
  try { uid = Cuenta.user && Cuenta.user.id; presente = usoHayAlguien(Date.now()); } catch (e) { return; }
  if (!uid) { presUltimo = null; return; }
  if (presUltimo && presUltimo.uid !== uid) presUltimo = null;   // entró otra cuenta
  const nuevo = { estado: presenciaLatido({ visible: !document.hidden, presente }), donde: presenciaDonde() };
  if (presenciaToca(presUltimo, nuevo, Date.now())) presenciaManda(nuevo.estado, nuevo.donde);
}
// Al cerrar sesión: sale de la lista de una vez, sin esperar a que el latido se enfríe.
function presenciaFuera() { if (presUltimo) presenciaManda('fuera', ''); presUltimo = null; }

if (typeof document !== 'undefined' && typeof Cuenta !== 'undefined') {
  setInterval(presenciaTick, 15000);
  setTimeout(presenciaTick, 4000);   // el primero, cuando la sesión ya cargó
  document.addEventListener('visibilitychange', presenciaTick);
}
;
//#archivo js/clave.js
// Restablecer la contraseña (spec 2026-11-24-restablecer-clave): pedir el enlace, poner la contraseña nueva al
// volver del correo, y qué hacer si el enlace ya no sirve. Usa la pantalla de entrada (#auth) de js/cuenta.js.

// Dirección pública de la app: a ella vuelven los enlaces de los correos. Tiene que estar en Supabase →
// Authentication → URL Configuration (Site URL y Redirect URLs); si no está, Supabase manda al Site URL.
const APP_URL = 'https://zukaapp-mu.vercel.app/';
const correoVuelve = (loc = location) =>
  (/^(localhost|127\.0\.0\.1)$|\.localhost$/.test(loc.hostname) ? loc.origin + loc.pathname : APP_URL);

// Qué trae la dirección al volver del correo: 'nueva' (enlace de recuperar), 'vencido' (no sirve) o null.
function claveEnlace(hash = '', search = '') {
  const h = new URLSearchParams(hash.replace(/^#/, '')), q = new URLSearchParams(search);
  if (h.get('error_code') || h.get('error') || q.get('error_code')) return 'vencido';
  return h.get('type') === 'recovery' && h.get('access_token') ? 'nueva' : null;
}

const CLAVE_MIN = 8;
// Estado de los dos campos, para la lista que se va marcando y para el aviso al guardar.
function claveRevisa(clave = '', otra = '') {
  const largo = clave.length >= CLAVE_MIN, igual = !!otra && clave === otra;
  return { largo, igual, error: !largo ? `La contraseña debe tener ${CLAVE_MIN} caracteres o más.` : !igual ? 'Las dos contraseñas no son iguales.' : null };
}

// Vista abierta por un enlace del correo: mientras está, el aviso de sesión de Supabase no la cierra.
// Se lee al cargar el archivo, antes de que Supabase limpie la dirección.
const Clave = { vista: typeof location === 'undefined' ? null : claveEnlace(location.hash, location.search) };
function claveAlAbrir() {
  if (!Clave.vista) return false;
  if (Clave.vista === 'vencido') history.replaceState(history.state, '', location.pathname);
  claveScreen(Clave.vista);
  return true;
}
// Supabase avisó que se entró con el enlace (por si la dirección no lo decía).
function claveRecupera() {
  if (!Clave.vista) claveScreen(Clave.vista = 'nueva');
}
function claveSal() {   // a la pantalla de entrada
  Clave.vista = null;
  if (Cuenta.user) authCerrar(); else authScreen('correo');
}

const claveCampo = (name, label) => `<div class="fld"><label for="cl-${name}">${label}</label>
  <span class="clave-in"><input id="cl-${name}" name="${name}" type="password" autocomplete="new-password" minlength="${CLAVE_MIN}" required aria-describedby="cl-reglas">
  <button type="button" data-ver="cl-${name}" aria-pressed="false" aria-label="Mostrar: ${label.toLowerCase()}">Mostrar</button></span></div>`;

const CLAVE_SOBRE = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';
const claveForm = (campos, ok) => `<form class="acct-form" novalidate>${campos}
  <p class="form-msg" role="alert" hidden></p><button class="btn main" type="submit">${ok}</button></form>`;

function claveHTML(vista, correo = '') {
  const pedir = () => claveForm(campo('correo', 'Correo', 'email', `autocomplete="email" inputmode="email" value="${esc(correo)}" required`), 'Enviar enlace')
    + `<button class="link-btn" type="button" data-sal>${Cuenta.user ? 'Volver' : 'Volver a iniciar sesión'}</button>`;
  const V = {
    pedir: () => [ICON.lock, 'Recupera tu contraseña', 'Escribe el correo de tu cuenta y te enviamos un enlace para poner una contraseña nueva.', pedir()],
    enviado: () => [CLAVE_SOBRE, 'Revisa tu correo', `Si hay una cuenta con <b>${esc(correo)}</b>, te llegará un enlace. Si no lo ves, mira en correo no deseado.`,
      '<button class="btn main" type="button" data-sal>Entendido</button><button class="link-btn" type="button" data-otro>No me llegó: pedir otro</button>'],
    nueva: () => [ICON.lock, 'Crea tu contraseña nueva', 'Elige una que no uses en otros sitios.', claveForm(
      claveCampo('clave', 'Contraseña nueva') + claveCampo('otra', 'Repite la contraseña')
      + `<ul class="clave-reglas" id="cl-reglas"><li data-r="largo">${ICON.check}${CLAVE_MIN} caracteres o más</li><li data-r="igual">${ICON.check}Las dos son iguales</li></ul>`,
      'Guardar contraseña') + '<button class="link-btn" type="button" data-cancela>Cancelar</button>'],
    vencido: () => [ICON.clock, 'Este enlace ya no sirve', 'Los enlaces se usan una sola vez y vencen pronto. Escribe tu correo y te enviamos otro para entrar.', pedir()],
    lista: () => [ICON.check, 'Contraseña cambiada', 'Ya tienes la sesión abierta aquí. En tus otros dispositivos, entra con la contraseña nueva.',
      '<button class="btn main" type="button" data-empieza>Empezar a estudiar</button>'],
  };
  const [ico, titulo, texto, cuerpo] = V[vista]();
  return `<div class="auth-in clave clave-${vista}"><div class="auth-brand">${zukaWord()}</div>
    <span class="clave-ico">${ico}</span><h1 tabindex="-1">${titulo}</h1><p class="muted">${texto}</p>${cuerpo}</div>`;
}

function claveScreen(vista, correo = '') {
  let el = $('#auth');
  if (!el) { el = document.createElement('div'); el.id = 'auth'; document.body.appendChild(el); }
  el.onclick = null;   // tocar afuera no la cierra: se perdería lo escrito
  el.innerHTML = claveHTML(vista, correo);
  el.scrollTop = 0;
  const f = $('form', el), msg = $('.form-msg', el), b = $('button[type=submit]', el);
  const error = t => { msg.textContent = t; msg.className = 'form-msg bad'; msg.hidden = false; };
  $('[data-sal]', el)?.addEventListener('click', claveSal);
  $('[data-otro]', el)?.addEventListener('click', () => claveScreen('pedir', correo));
  $('[data-empieza]', el)?.addEventListener('click', () => { Clave.vista = null; authCerrar(); go('learn'); });
  // Sin cambiarla no se queda la sesión que abrió el enlace.
  $('[data-cancela]', el)?.addEventListener('click', async () => {
    try { await Cuenta.sb?.auth.signOut({ scope: 'local' }); } catch (e) { /* ya no había sesión */ }
    Cuenta.user = null;
    claveSal();
  });
  el.querySelectorAll('[data-ver]').forEach(x => x.onclick = () => {
    const i = $('#' + x.dataset.ver, el), ver = i.type === 'password';
    i.type = ver ? 'text' : 'password'; x.textContent = ver ? 'Ocultar' : 'Mostrar'; x.setAttribute('aria-pressed', ver);
  });
  if (vista === 'nueva') f.oninput = () => {
    const r = claveRevisa(f.clave.value, f.otra.value);
    el.querySelectorAll('[data-r]').forEach(li => li.classList.toggle('on', r[li.dataset.r]));
  };
  if (f) f.onsubmit = async e => {
    e.preventDefault();
    if (b.disabled) return;
    msg.hidden = true;
    const d = Object.fromEntries(new FormData(f));
    const mal = vista === 'nueva' ? claveRevisa(d.clave, d.otra).error : /^\S+@\S+\.\S+$/.test(d.correo.trim()) ? null : 'Ese correo no parece válido.';
    if (mal || sinRed()) return error(mal || sinRed());
    const txt = b.textContent; b.disabled = true; b.textContent = 'Un momento…';
    let r;
    try {
      r = vista === 'nueva' ? await Cuenta.sb.auth.updateUser({ password: d.clave })
        : await Cuenta.sb.auth.resetPasswordForEmail(d.correo.trim(), { redirectTo: correoVuelve() });
    } catch (x) { r = { error: x }; }
    if (!f.isConnected) return;
    b.disabled = false; b.textContent = txt;
    if (r.error) {
      const t = `${r.error.code || ''} ${r.error.name || ''} ${r.error.message || ''}`;
      if (vista === 'nueva' && /session|jwt|expired/i.test(t)) return claveScreen(Clave.vista = 'vencido');
      return error(/same_password/.test(t) ? 'Esa es tu contraseña actual. Elige otra.' : authError(r.error));
    }
    if (vista !== 'nueva') { Clave.vista = null; return claveScreen('enviado', d.correo.trim()); }
    Cuenta.sb.auth.signOut({ scope: 'others' }).then(() => {}, () => {});   // se cierran las demás sesiones
    claveScreen(Clave.vista = 'lista');
  };
  // El foco va al primer campo, o al título para que el lector de pantalla anuncie la vista.
  ($('input', el) || $('h1', el)).focus({ preventScroll: true });
}

// «Olvidé mi contraseña» (desde la pantalla de entrada o la hoja de iniciar sesión).
function openOlvide() {
  const escrito = ($('#sheet.open input[name="correo"]') || $('#auth input[name="codigo"]'))?.value.trim() || '', correo = escrito.includes('@') ? escrito : '';
  closeSheet(false);
  claveScreen('pedir', correo);
}
;
//#archivo js/datos.js
// Datos personales del estudiante (spec 2026-11-24-acceso-por-codigo): obligatorios con un curso pagado y vigente. Tres
// pasos cortos en la pantalla #auth. Con `fija` no se puede saltar; desde «Tú» se abre para editarlos.

const DATOS_PASOS = [
  { t: 'Completa tus datos', p: 'Los usamos para tu plan, tu soporte y para recomendarte qué estudiar.', campos: ['nombre', 'correo', 'telefono', 'ciudad'] },
  { t: 'Sobre ti', p: 'Así conocemos a quienes estudian en Zuka.', campos: ['genero', 'edad', 'ocupacion', 'institucion'] },
  { t: 'Tu meta', p: 'Con esto sabemos cómo ayudarte mejor.', campos: ['meta', 'presentacion', 'horas', 'dificultad', 'medio', 'acepta'] },
];
const datosOpc = (k, v) => `<option value="">Elige…</option>${DATOS[k].map(([id, t]) => `<option value="${id}"${id === v ? ' selected' : ''}>${t}</option>`).join('')}`;
function datosCampo(k, d) {
  const inp = (label, type, extra) => `<label class="fld"><span>${label}</span><input name="${k}" type="${type}" value="${esc(d[k] || '')}" ${extra}></label>`;
  const sel = label => `<label class="fld"><span>${label}</span><select name="${k}">${datosOpc(k, d[k])}</select></label>`;
  return ({
    nombre: () => inp('Nombre completo', 'text', 'autocomplete="name" maxlength="80" required'),
    correo: () => inp('Correo', 'email', 'autocomplete="email" inputmode="email" maxlength="120" required'),
    telefono: () => inp('Celular (con WhatsApp)', 'tel', 'autocomplete="tel" inputmode="tel" maxlength="30" required'),
    ciudad: () => inp('Ciudad o municipio', 'text', 'autocomplete="address-level2" maxlength="80" required'),
    genero: () => sel('Género'), edad: () => sel('Rango de edad'), ocupacion: () => sel('¿Qué haces ahora?'),
    institucion: () => inp('Colegio, universidad o institución (opcional)', 'text', 'maxlength="120"'),
    meta: () => inp('¿Qué carrera o meta tienes? (opcional)', 'text', 'maxlength="120" placeholder="Por ejemplo, Medicina en la UdeA"'),
    presentacion: () => sel('¿Cuándo presentas tu próximo examen? (opcional)'),
    horas: () => sel('¿Cuánto puedes estudiar a la semana? (opcional)'),
    dificultad: () => inp('¿Qué tema te cuesta más? (opcional)', 'text', 'maxlength="120"'),
    medio: () => sel('¿Cómo conociste Zuka? (opcional)'),
    acepta: () => `<label class="check"><input type="checkbox" name="acepta"${d.acepta ? ' checked' : ''}><span data-acepta>${datosAcepta(d.edad)}</span></label>
      <label class="check"><input type="checkbox" name="acepta_mensajes"${d.acepta_mensajes ? ' checked' : ''}><span>Quiero recibir novedades y consejos por WhatsApp o correo (opcional).</span></label>`,
  })[k]();
}
const datosAcepta = edad => (esMenor(edad)
  ? 'Soy menor de edad y mi madre, padre o acudiente autoriza que Zuka guarde estos datos para prestar el servicio (Ley 1581 de 2012).'
  : 'Autorizo que Zuka guarde estos datos para prestar el servicio (Ley 1581 de 2012). Puedo pedir que se corrijan o se borren.');

let datosAbierta = false;
// ¿Hay que pedirlos ya? Nunca en medio de una lección.
function datosPide() {
  if (datosAbierta || lessonClose || tourOpen() || Clave.vista || $('#overlay.open') || !datosFaltan(Cuenta.perfil, Cuenta.accesos)) return false;
  datosScreen(true);
  return true;
}
function datosScreen(fija) {
  if (!fija && cuentaFija()) return toast('Tus datos los cambia el gestor de tu institución.');
  datosAbierta = true;
  const p = Cuenta.perfil || {};
  const d = { ...Object.fromEntries(DATOS_PASOS.flatMap(x => x.campos).map(k => [k, p[k] || ''])), acepta: !!p.datos_en, acepta_mensajes: !!p.acepta_mensajes };
  let paso = 0;
  let el = $('#auth');
  if (!el) { el = document.createElement('div'); el.id = 'auth'; document.body.appendChild(el); }
  el.onclick = null;
  const toma = () => new FormData($('form', el)).forEach((v, k) => { d[k] = v; });
  const guarda = () => { toma(); ['acepta', 'acepta_mensajes'].forEach(k => { const c = $(`[name=${k}]`, el); if (c) d[k] = c.checked; }); };
  const cierra = () => { datosAbierta = false; authCerrar(); };
  const pinta = (foco = true, aviso = '') => {
    const s = DATOS_PASOS[paso], fin = paso === DATOS_PASOS.length - 1;
    el.innerHTML = `<div class="auth-in clave datos"><div class="auth-brand">${zukaWord()}</div>
      <p class="datos-paso">Paso ${paso + 1} de ${DATOS_PASOS.length}</p><span class="mini-bar" aria-hidden="true"><i style="width:${((paso + 1) / DATOS_PASOS.length) * 100}%"></i></span>
      <h1 tabindex="-1">${fija && !paso ? '¡Tu plan está activo! ' : ''}${s.t}</h1><p class="muted">${s.p}</p>
      <form class="acct-form" novalidate>${s.campos.map(k => datosCampo(k, d)).join('')}
        <p class="form-msg bad" role="alert"${aviso ? '' : ' hidden'}>${aviso}</p>
        <button class="btn main" type="submit">${fin ? 'Guardar' : 'Continuar'}</button></form>
      <div class="form-links">${paso ? '<button type="button" data-atras>Atrás</button>' : ''}${fija ? '<button type="button" data-salir>Cerrar sesión</button>' : '<button type="button" data-cierra>Cancelar</button>'}</div></div>`;
    el.scrollTop = 0;
    const f = $('form', el), msg = $('.form-msg', el), b = $('button[type=submit]', el);
    const error = ({ campo: k, texto }) => {
      const en = DATOS_PASOS.findIndex(x => x.campos.includes(k));
      if (en !== paso) { paso = en; pinta(false, texto); } else { msg.textContent = texto; msg.hidden = false; }
      $(`[name=${k}]`, el)?.focus();
    };
    $('[data-atras]', el)?.addEventListener('click', () => { guarda(); paso--; pinta(); });
    $('[data-cierra]', el)?.addEventListener('click', cierra);
    $('[data-salir]', el)?.addEventListener('click', () => { datosAbierta = false; cuentaSalir(); });
    f.onsubmit = async e => {
      e.preventDefault();
      if (b.disabled) return;
      guarda(); msg.hidden = true;
      const mal = datosError(d);
      if (mal && (fin || s.campos.includes(mal.campo))) return error(mal);
      if (!fin) { paso++; return pinta(); }
      if (sinRed()) return error({ campo: 'acepta', texto: sinRed() });
      b.disabled = true; b.textContent = 'Un momento…';
      let r;
      try { r = await Cuenta.sb.rpc('guardar_datos', { p: d }); } catch (x) { r = { error: x }; }
      if (!f.isConnected) return;
      b.disabled = false; b.textContent = 'Guardar';
      if (r.error) return error({ campo: 'acepta', texto: /fetch|network/i.test(r.error.message || '') ? canjeError('red') : r.error.code === '42501' ? r.error.message : 'No se pudieron guardar. Inténtalo de nuevo.' });
      S.name = d.nombre.trim().split(/\s+/)[0].slice(0, 24); save();
      await cuentaPerfil();
      cierra(); toast('Datos guardados. ¡Gracias!'); cuentaRepinta();
    };
    if (foco) ($('h1', el)).focus({ preventScroll: true });
  };
  pinta();
}
;
//#archivo js/tienda.js
// Tienda: pestaña con el catálogo (cursos, paquetes, libros, asesorías) y mis pedidos (spec 2026-11-24-tienda-libros). El
// pedido (dirección, total y pago) se hace en una capa propia (#tienda) sobre la app.
// El precio lo pone la base al crear el pedido (crear_pedido); aquí solo se muestra. Se paga por fuera y el administrador
// confirma en el panel.

// ---------- lógica pura ----------
// Los libros no se venden sueltos, solo el paquete (spec 2026-11-25-paquete-libros).
const libroSuelto = a => ['fisico', 'digital'].includes(a.tipo) && ((a.da || {}).fisicos || (a.da || {}).libros || []).length === 1;
const tiendaPrecio = (a, conPlan) => (conPlan && a.precio_plan != null ? a.precio_plan : a.precio);
const tiendaFisicos = (items, arts) => items.reduce((t, x) => t + ((arts.find(a => a.id === x.id) || { da: {} }).da.fisicos || []).length * x.cantidad, 0);
// Cuentas del carrito: { subtotal, fisicos, envio, total }. `items`: [{ id, cantidad }].
function tiendaCuenta(items, arts, conPlan, zona) {
  const subtotal = items.reduce((t, x) => { const a = arts.find(y => y.id === x.id); return t + (a ? tiendaPrecio(a, conPlan) || 0 : 0) * x.cantidad; }, 0);
  const fisicos = tiendaFisicos(items, arts), envio = fisicos && zona ? zona.precio * Math.ceil(fisicos / 8) : 0;
  return { subtotal, fisicos, envio, total: subtotal + envio };
}
const PEDIDO_ESTADO = { pendiente: ['warn', 'Por pagar'], pagado: ['ok', 'Pagado'], preparando: ['ok', 'En preparación'], enviado: ['ok', 'Enviado'], entregado: ['ok', 'Entregado'], cancelado: ['', 'Cancelado'] };
const pedidoTexto = p => `Hola, hice el pedido ${p.id} en Zuka: ${p.items.map(x => `${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${x.nombre}`).join(', ')}. Total: ${cop(p.total)}${p.envio ? ` (incluye envío a ${p.direccion.ciudad})` : ''}.${p.codigo ? ` Mi código es ${muestraCodigo(p.codigo)}.` : ''}`;
const direccionError = d => [['nombre', 'Escribe quién recibe.'], ['telefono', 'Escribe el celular de quien recibe.'], ['departamento', 'Escribe el departamento.'], ['ciudad', 'Escribe la ciudad o el municipio.'], ['direccion', 'Escribe la dirección.']]
  .map(([campo, texto]) => (String(d[campo] || '').trim() ? null : { campo, texto })).find(Boolean) || null;

// ---------- datos ----------
// Tienda.* se llena al entrar (artículos, envíos y libros son públicos; lo demás es de la cuenta).
// Libros a la vista (pedido del 2026-12-04: por ahora no). `venta`: la tienda ofrece libros (paquetes, pestaña y sección);
// `ocultos`: cursos cuyos libros no salen dentro del curso ni en «Mis libros». La portada tiene su propio interruptor (PZ_VER en js/presentacion.js).
const LIBROS_VER = { venta: false, ocultos: ['preicfes', 'preuda'] };
const artConLibros = a => ((a.da || {}).fisicos || (a.da || {}).libros || []).length > 0;
const Tienda = { arts: [], envios: [], libros: [], mios: [], propios: [], saldo: { general: 0, universidad: 0, grupo: 0 }, pedidos: [], carro: {}, vista: 'todo', cargada: false };
async function tiendaCarga() {
  if (!Cuenta.sb) return false;
  const [a, e, l] = await Promise.all([Cuenta.sb.from('articulos').select('*'), Cuenta.sb.from('envios').select('*'), Cuenta.sb.from('libros').select('*')]);
  if (a.error || e.error || l.error) return false;
  const orden = (x, y) => x.orden - y.orden;
  Tienda.libros = l.data.sort((x, y) => x.id - y.id);
  // Lo digital no se vende hasta que sus libros estén subidos y publicados.
  const listo = x => (x.da.libros || []).every(id => Tienda.libros.some(b => b.id === id && libroListo(b)));
  Tienda.arts = a.data.filter(x => x.activo && x.precio != null && !libroSuelto(x) && listo(x) && (LIBROS_VER.venta || !artConLibros(x))).sort(orden);
  Tienda.envios = e.data.filter(x => x.activo).sort(orden);
  Tienda.cargada = true;
  return tiendaMios();
}
async function tiendaMios() {
  if (!Cuenta.sb || !Cuenta.user) { Tienda.mios = []; Tienda.propios = []; Tienda.pedidos = []; return true; }
  const uid = Cuenta.user.id;
  const [m, s, p, a] = await Promise.all([Cuenta.sb.from('libros_acceso').select('libro,hasta').eq('usuario', uid), Cuenta.sb.rpc('mi_saldo'), Cuenta.sb.from('pedidos').select('*').eq('usuario', uid),
    Cuenta.sb.from('accesos').select('curso,tipo,hasta').eq('usuario', uid)]);   // lo propio, sin mezclar con lo de la institución
  if (!Cuenta.user || Cuenta.user.id !== uid) return false;
  if (m.data) Tienda.mios = m.data.filter(x => vigente(x.hasta, Date.now()));
  if (a.data) Tienda.propios = a.data;
  if (s.data) Tienda.saldo = s.data;
  if (p.data) Tienda.pedidos = p.data.sort((x, y) => y.id - x.id);
  return true;
}
// Los libros de un curso vienen con él (pedido del 2026-11-30): con un pago propio y vigente (no la prueba ni el contrato de una
// institución) se leen sin activarlos aparte. El servidor lo comprueba igual (privado.puede_leer). Pura.
const librosDeCurso = (libros, propios, ahora) => (libros || []).filter(l => l.curso && (propios || []).some(a => a.curso === l.curso && a.tipo === 'pago' && !!a.hasta && vigente(a.hasta, ahora)));
const libroTengo = id => Tienda.mios.some(x => x.libro === id) || librosDeCurso(Tienda.libros, Tienda.propios, Date.now()).some(l => l.id === id);
const libroMio = id => cuentaEsAdmin() || libroTengo(id);
const cursoLibro = l => l.curso || 'preuda';   // antes de la migración, los cuatro del Preuniversitario
// ¿El curso trae libros que ya se pueden leer?
const cursoTraeLibros = id => Tienda.libros.some(l => l.curso === id && libroListo(l));
const libroListo = l => l.publicado && l.version > 0 && l.paginas > 0;
const conPlan = () => tienePago((Cuenta.accesos || []).filter(a => !a.institucion));   // lo que da una institución no es una compra
const carroItems = () => Object.entries(Tienda.carro).filter(([id]) => Tienda.arts.some(a => a.id === id)).map(([id, cantidad]) => ({ id, cantidad }));

// ---------- pestaña ----------
function tiendaAtras() {   // botón atrás (js/back.js): cierra el libro o el pedido
  if (sheetIsOpen || dialogOpen()) return false;
  if (lectorAtras()) return true;
  const el = $('#tienda');
  if (!el) return false;
  if (el.dataset.paso !== 'enviando') { tiendaCerrar(); if (tab === 'tienda') tiendaPinta(); }   // enviando: se está creando el pedido
  return true;
}
function tiendaCerrar() { const el = $('#tienda'); if (!el) return; el.remove(); tiendaInerte(false); }
function tiendaInerte(on) { ['#topbar', '#view', '#tabbar'].forEach(s => { const x = $(s); if (x) x.inert = on; }); }
function openTienda(vista = 'todo') {
  if (cuentaDeColegio()) return colegioAvisa();
  closeSheet(false); tiendaCerrar();
  Tienda.vista = vista;
  go('tienda'); view.scrollTop = 0;
}
// La pinta go('tienda'); los datos se ponen al día cada vez que se entra.
function renderTienda() {
  tiendaPinta('', false);
  tiendaCarga().catch(() => false).then(ok => {
    if (tab !== 'tienda' || lector || $('#tienda')) return;
    if (ok || Tienda.cargada) tiendaPinta('', false);
    else {
      $('.td-in', view).innerHTML = '<p class="td-vacio">No se pudo cargar la tienda. Revisa tu conexión.</p><button class="btn ghost td-otra" type="button">Reintentar</button>';
      $('.td-otra', view).onclick = renderTienda;
    }
  });
}
const tiendaPortada = (id, cls = '') => `<img class="td-portada ${cls}" src="brand/libros/${id}.webp" alt="" width="180" height="255" loading="lazy">`;
// Las horas son para cursos comprados: se venden a quien tiene uno o lo lleva en el mismo pedido.
const tiendaHorasOk = () => conPlan() || cuentaEsAdmin() || carroItems().some(x => (Tienda.arts.find(a => a.id === x.id).da.cursos || []).length);
const tiendaBoton = a => `<span class="td-ctl" data-ctl="${esc(a.id)}">${tiendaBotonIn(a)}</span>`;
function tiendaBotonIn(a) {
  const n = Tienda.carro[a.id] || 0;
  // quien ya los lee por su curso no tiene por qué pagar el paquete digital
  if (a.tipo === 'digital' && !n && ((a.da || {}).libros || []).length) {
    const delCurso = librosDeCurso(Tienda.libros, Tienda.propios, Date.now()).map(l => l.id);
    if (a.da.libros.every(id => delCurso.includes(id))) return '<small class="td-plan td-solo">Ya los tienes con tu curso</small>';
  }
  if (a.tipo === 'asesoria' && !n && !tiendaHorasOk()) return '<small class="td-plan td-solo">Con un curso comprado</small>';
  if (!n) return `<button class="btn sm main brand td-add" type="button" data-mas="${a.id}">${TD_CARRITO}<span>Añadir</span><span class="td-sr"> ${esc(a.nombre)} al carrito</span></button>`;
  return a.tipo === 'fisico' || a.tipo === 'asesoria'
    ? `<span class="td-cant" role="group" aria-label="Cantidad de ${esc(a.nombre)}"><button type="button" data-menos="${a.id}" aria-label="Quitar uno">−</button><b>${n}</b><button type="button" data-mas="${a.id}" aria-label="Añadir uno"${n >= 10 ? ' disabled' : ''}>+</button></span>`
    : `<span class="td-enc">${ICON.check}<span>En el carrito</span></span><button class="td-quita" type="button" data-menos="${a.id}" aria-label="Quitar ${esc(a.nombre)} del carrito">Quitar</button>`;
}
function tiendaPrecioHTML(a) {
  const p = tiendaPrecio(a, conPlan());
  return `<strong class="td-precio">${p !== a.precio ? `<s>${cop(a.precio)}</s> ` : ''}${cop(p)}</strong>${a.precio_plan != null && !conPlan() ? `<small class="td-plan">${cop(a.precio_plan)} si ya tienes plan</small>` : ''}`;
}
const tiendaDe = tipo => Tienda.arts.filter(a => a.tipo === tipo);
const tiendaPal = id => (typeof ART_PAL !== 'undefined' && ART_PAL[id]) || { blue: '#4f7cff', deep: '#24419c', soft: '#9db7ff', pale: '#dbe5ff', sun: '#6fd3ff' };
const tiendaColor = id => { const p = tiendaPal(id); return `--a:${p.blue};--b:${p.deep};--d:${p.soft};--e:${p.sun};--f:${p.pale}`; };
// Lo que costaría por separado lo que trae un paquete (0 si algo no se vende aparte): el ahorro es de verdad. Los libros cuentan como su paquete.
function tiendaSuelto(a, arts, productos, plan = false) {
  const d = a.da || {}, vale = x => (x ? tiendaPrecio(x, plan) : NaN), juego = (tipo, k, ids) => vale(arts.find(x => x.id !== a.id && x.tipo === tipo && !((x.da || {}).cursos || []).length && ((x.da || {})[k] || []).join() === ids.join()));
  const partes = [...(d.cursos || []).map(c => (productos || []).filter(p => p.curso === c && p.activo && p.dias === d.dias).map(p => p.precio)[0]),
    // Los digitales que acompañan a los mismos impresos van de regalo: no se cuentan.
    ...((d.fisicos || []).length ? [juego('fisico', 'fisicos', d.fisicos)] : (d.libros || []).length ? [juego('digital', 'libros', d.libros)] : []),
    ...(d.horas ? [vale(arts.find(x => x.id !== a.id && x.tipo === 'asesoria' && x.da.horas === 1 && x.da.horas_tipo === d.horas_tipo)) * d.horas] : [])];
  return partes.length > 1 || (d.horas > 1) ? (partes.every(Number.isFinite) ? partes.reduce((x, y) => x + y, 0) : 0) : 0;
}
const tiendaAhorro = a => Math.max(0, tiendaSuelto(a, Tienda.arts, Cuenta.productos, conPlan()) - tiendaPrecio(a, conPlan()));
const tiendaAhorroHTML = a => { const n = tiendaAhorro(a); return n >= 1000 ? `<span class="td-ahorro">Ahorras ${cop(n)}</span>` : ''; };
const tiendaCheck = xs => `<ul class="td-check">${xs.filter(Boolean).map(x => `<li>${ICON.check}<span>${x}</span></li>`).join('')}</ul>`;
// Pila de libros en perspectiva.
const tiendaPila = ids => `<span class="td-pila" aria-hidden="true">${ids.map((id, i) => `<span class="td-tomo" style="--i:${i - (ids.length - 1) / 2}">${tiendaPortada(id)}</span>`).join('')}</span>`;

// Paquete: banda de color con lo que trae, lista y precio con su ahorro.
function tiendaPaqHTML(a) {
  const d = a.da || {}, cs = (d.cursos || []).map(id => COURSES.find(c => c.id === id)).filter(Boolean), meses = Math.round((d.dias || 0) / 30);
  return `<article class="td-paq${a.destacado ? ' top' : ''}${Tienda.carro[a.id] ? ' on' : ''}" data-art="${esc(a.id)}" style="${tiendaColor((cs[0] || {}).id)}">
    <div class="td-escena${(d.libros || d.fisicos || []).length ? '' : ' luz'}">${a.destacado ? '<span class="td-top">Recomendado</span>' : ''}${tiendaAhorroHTML(a)}
      <span class="td-artes">${(d.libros || d.fisicos || []).length ? tiendaPila(d.libros || d.fisicos) : cs.map(c => courseArt(c, 'xl')).join('')}</span></div>
    <div class="td-cont"><h3>${esc(a.nombre)}</h3>
      ${tiendaCheck([...cs.map(c => `${esc(c.name)}${tiendaTrae(c.id) ? ` y ${esc(tiendaTrae(c.id))}` : ''}${meses ? `, ${mesesTexto(meses)}` : ''}`), (d.fisicos || []).length && `${d.fisicos.length} ${d.fisicos.length === 1 ? 'libro impreso' : 'libros impresos'} a color, en tu casa`,
    (d.libros || []).length && `${d.libros.length} ${d.libros.length === 1 ? 'libro digital' : 'libros digitales'} para leer en la app`, d.horas && `${d.horas === 1 ? '1 hora' : `${d.horas} horas`} de asesoría`])}
      <div class="td-pie"><span>${tiendaPrecioHTML(a)}</span>${tiendaBoton(a)}</div></div></article>`;
}
// Curso: su figura en grande sobre su color, qué trae y el tiempo, que se elige en la misma tarjeta.
function tiendaCursoHTML(c) {
  const a = accesoCurso(Cuenta.accesos, c.id), ps = productosDe(c.id), sel = ps.find(p => p.id === (Tienda.plan || {})[c.id]) || ps[ps.length - 1];
  const ex = c.units.reduce((t, u) => t + u.lessons.reduce((n, l) => n + l.ex.length, 0), 0), tiene = !accesoCursoFila(c.id)?.institucion && (a.estado === 'pago' || a.estado === 'vencido');
  return `<article class="td-curso" data-curso="${esc(c.id)}" style="--c:${c.color};${tiendaColor(c.id)}"><div class="td-escena luz">${accesoPill(a)}<span class="td-artes">${courseArt(c, 'xl')}</span></div>
    <div class="td-cont"><h3>${esc(c.name)}</h3><p>${esc(c.tagline || '')}</p>
      <p class="td-datos"><span><b>${c.units.length}</b> ${c.units.length === 1 ? 'mundo' : 'mundos'}</span><span><b>${lessonsOf(c).length}</b> lecciones</span><span><b>${ex}</b> ejercicios</span></p>
      ${LIBROS_VER.venta && cursoTraeLibros(c.id) ? '<p class="td-incluye">Incluye sus libros digitales mientras dure el curso.</p>' : ''}
      ${tiendaTrae(c.id) ? `<p class="td-incluye">Incluye el curso de ${esc(tiendaTrae(c.id))}.</p>` : ''}
      <div class="td-mundos" tabindex="0" role="group" aria-label="Mundos de ${esc(c.name)}">${c.units.slice(0, 14).map(u => { const w = WORLDS[u.world] || { name: u.title }; return `<figure><span class="world-art" aria-hidden="true">${w.art || ''}</span><figcaption>${esc(w.name)}</figcaption></figure>`; }).join('')}${c.units.length > 14 ? `<p>y ${c.units.length - 14} más</p>` : ''}</div>
      ${ps.length > 1 ? `<div class="td-dur" role="radiogroup" aria-label="Duración de ${esc(c.name)}">${ps.map(p => `<button type="button" role="radio" aria-checked="${p === sel}" data-dur="${esc(p.id)}" data-de="${esc(c.id)}">${mesesTexto(p.meses)}</button>`).join('')}</div>` : ''}
      <div class="td-pie"><span><strong class="td-precio" data-v-precio="${sel && sel.precio != null ? sel.precio : ''}">${sel && sel.precio != null ? cop(sel.precio) : 'Por WhatsApp'}</strong><small class="td-plan">${!sel ? '' : sel.precio != null && sel.meses > 1 ? `${mesesTexto(sel.meses)} · ${cop(sel.precio / sel.meses)} al mes` : mesesTexto(sel.meses)}</small></span>
        <button class="btn ${a.estado === 'pago' ? 'ghost' : 'main brand'}" type="button" data-compra="${esc(c.id)}">${tiene ? 'Renovar' : 'Comprar'}</button></div></div></article>`;
}
const tiendaJuegos = tipo => tiendaDe(tipo).filter(a => ((tipo === 'fisico' ? a.da.fisicos : a.da.libros) || []).length > 1);
const librosPaginas = ls => ls.reduce((s, l) => s + (l.paginas || 0), 0);
// Paquete de libros: banda ancha con los tomos abiertos en abanico y lo que trae.
const tiendaJuegoHTML = a => { const ids = a.da.fisicos || a.da.libros || [], ls = Tienda.libros.filter(l => ids.includes(l.id)), pags = librosPaginas(ls); return `<article class="td-banda${Tienda.carro[a.id] ? ' on' : ''}" data-art="${esc(a.id)}" style="${tiendaColor('preuda')}"><div class="td-cont"><span class="td-tipo">${a.tipo === 'fisico' ? 'Impresos, con envío' : 'Digitales, en la app'}</span><h3>${esc(a.nombre)}</h3><p>${esc(a.detalle)}</p>${tiendaCheck(ls.map(l => `${esc(l.titulo)}${l.paginas ? `, ${l.paginas} páginas` : ''}`))}${pags ? `<p class="td-pags"><b>${pags}</b> páginas a color en total</p>` : ''}
  <div class="td-pie"><span>${tiendaPrecioHTML(a)}</span>${tiendaBoton(a)}</div></div><div class="td-escena">${tiendaPila(ids)}</div></article>`; };
const tiendaBandas = () => tiendaLista('td-bandas', [...tiendaJuegos('fisico'), ...tiendaJuegos('digital')].map(tiendaJuegoHTML).join(''));
// Cada tomo se mira y se gira; se compra el paquete.
function tiendaLibroHTML(l) {
  const ver = libroListo(l) || cuentaEsAdmin();
  return `<article class="td-libro" data-libro="${l.id}"><div class="td-escena">${tiendaTomo3D(l)}<small class="td-gira" aria-hidden="true">Arrastra para girarlo</small></div><div class="td-cont"><span class="td-tipo">${esc(l.subtitulo)}</span><h3>${esc(l.titulo)}</h3><p>${l.paginas ? `${l.paginas} páginas a color` : ''}</p>
    ${ver ? `<button class="btn sm ${libroMio(l.id) ? 'main brand' : 'ghost'}" type="button" data-leer="${l.id}"${l.version ? '' : ' disabled'}>${libroMio(l.id) ? 'Leer' : 'Ver muestra'}</button>` : ''}</div></article>`;
}
// Libro en tres dimensiones: tapa, lomo, hojas y contratapa; gira con --g.
const tiendaTomo3D = l => `<span class="lb3" data-gira aria-hidden="true"><span class="lb3-in"><span class="lb3-t">${tiendaPortada(l.id)}</span><span class="lb3-l"><i>${esc(l.titulo)}</i></span><span class="lb3-h"></span><span class="lb3-c"><i>ZUKA</i></span></span></span>`;
// Asesoría: las horas en grande y cuánto sale cada una.
function tiendaHoraHTML(a) {
  const h = a.da.horas || 1, p = tiendaPrecio(a, conPlan());
  return `<article class="td-hora${a.destacado ? ' top' : ''}${Tienda.carro[a.id] ? ' on' : ''}" data-art="${esc(a.id)}">${a.destacado ? '<span class="td-top">Recomendado</span>' : ''}
    <div class="td-reloj" aria-hidden="true" style="--h:${Math.min(8, h)}"><b>${h}</b><small>${h === 1 ? 'hora' : 'horas'}</small></div>
    <h3>${esc(a.nombre)}</h3><p>${esc(a.detalle)}</p><small class="td-plan">${h > 1 ? `${cop(p / h)} por hora` : ''}</small>${tiendaAhorroHTML(a)}
    <div class="td-pie"><span>${tiendaPrecioHTML(a)}</span>${tiendaBoton(a)}</div></article>`;
}
const tiendaSec = (t, html, v = '', sub = '') => (html ? `<section><div class="td-tit"><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${v ? `<button class="link-btn" type="button" data-v="${v}">Ver todo</button>` : ''}</div>${html}</section>` : '');
const tiendaLista = (cls, html) => (html ? `<div class="${cls}">${html}</div>` : '');
// Los cursos que se venden: uno que viene dentro de otro (Aritmética en Álgebra) no tiene tarjeta mientras no tenga precio propio.
const tiendaCursos = () => cursosVisibles().filter(c => cursoQueSeCompra(c.id, Cuenta.productos) === c.id);
const tiendaTrae = id => cursosIncluidosEn(id).filter(h => cursoQueSeCompra(h, Cuenta.productos) === id).map(h => COURSES.find(c => c.id === h)?.name).filter(Boolean).join(' y ');
const tiendaCursosHTML = () => tiendaLista('td-cursos', tiendaCursos().map(tiendaCursoHTML).join(''));

// ---------- vitrina: los productos en una rueda que se desliza ----------
// Qué sale y en qué orden: el Preuniversitario si no lo tiene, los paquetes, el juego impreso, los demás cursos y las horas.
function tiendaVitrinaItems() {
  const cs = cursosVisibles(), arts = tiendaDe('paquete').concat(tiendaJuegos('fisico')), curso1 = c => {
    const pr = productosDe(c.id).filter(p => p.precio != null).sort((x, y) => x.precio / x.meses - y.precio / y.meses)[0];
    return { k: 'curso', id: c.id, pal: c.id, t: c.name, p: c.tagline || '', fig: courseArt(c, 'xl'), precio: pr ? pr.precio / pr.meses : null, nota: pr ? `al mes, en el plan de ${mesesTexto(pr.meses)}` : '', desde: !!pr };
  };
  const noTiene = tiendaCursos().filter(c => !comprado(Cuenta.accesos, c.id, true)), primero = noTiene.filter(c => c.id === 'preuda'), otros = noTiene.filter(c => c.id !== 'preuda');
  const libros = ids => tiendaPila(ids.slice(0, 4));
  const art = a => { const c = cs.find(x => x.id === (a.da.cursos || [])[0]), ids = a.da.fisicos || a.da.libros || []; return { k: 'art', id: a.id, a, pal: (c || { id: 'preuda' }).id, t: a.nombre, p: a.detalle, fig: ids.length ? libros(ids) + (c ? `<span class="vt-mini">${courseArt(c, 'xl')}</span>` : '') : (a.da.cursos || []).map(id => cs.find(x => x.id === id)).filter(Boolean).map(x => courseArt(x, 'xl')).join(''), precio: tiendaPrecio(a, conPlan()), nota: '' }; };
  const A = arts.map(art), B = otros.map(curso1), mez = [];   // intercalados: el color cambia de uno a otro
  for (let i = 0; i < Math.max(A.length, B.length); i++) mez.push(...[B[i], A[i]].filter(Boolean));
  return [...primero.map(curso1), ...mez].slice(0, 9);
}
// Índice más cercano de una rueda que no da la vuelta. Pura.
const tiendaCerca = (x, n) => Math.max(0, Math.min(n - 1, Math.round(x)));
function tiendaHeroHTML() {
  const xs = tiendaVitrinaItems();
  if (!xs.length) return '';
  return `<section class="td-hero vt" aria-roledescription="carrusel" aria-label="Destacados"><div class="vt-fondo"></div><div class="vt-rueda" tabindex="0" role="group" aria-label="Desliza o usa las flechas">${xs.map((x, i) => `<div class="vt-it" data-i="${i}" style="${tiendaColor(x.pal)}"><div class="vt-cart">${x.fig}</div><span class="vt-piso"></span></div>`).join('')}</div>
    <div class="vt-txt" aria-live="polite"></div>
    <button class="vt-fl ant" type="button" aria-label="Anterior">${ICON.back}</button><button class="vt-fl sig" type="button" aria-label="Siguiente">${ICON.right}</button>
    <div class="vt-ptos">${xs.map((x, i) => `<button type="button" data-pto="${i}" aria-label="${esc(x.t)}"></button>`).join('')}</div></section>`;
}
function tiendaVitrinaViva(el) {
  const h = $('.vt', el); if (!h) return;
  const xs = tiendaVitrinaItems(), rueda = $('.vt-rueda', h), its = [...h.querySelectorAll('.vt-it')], txt = $('.vt-txt', h), n = its.length, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let p = tiendaCerca(Tienda.vt || 0, n), meta = p, sel = -1, raf = 0, id = null, x0 = 0, y0 = 0, p0 = 0, movio = false;
  const info = i => {
    if (i === sel) return;
    sel = Tienda.vt = i; const x = xs[i];
    txt.innerHTML = `<h2>${esc(x.t)}</h2><p>${esc(x.p)}</p><div class="vt-acc">${x.precio != null ? `<span>${x.desde ? '<small>Desde</small>' : ''}<strong>${cop(x.precio)}</strong>${x.nota ? `<small>${x.nota}</small>` : ''}</span>` : ''}${x.k === 'curso' ? `<button class="btn main" type="button" data-compra="${esc(x.id)}">Comprar</button>` : tiendaBoton(x.a)}</div>${x.a ? tiendaAhorroHTML(x.a) : ''}`;
    h.style.cssText = tiendaColor(x.pal);
    h.querySelectorAll('[data-pto]').forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('.ant', h).disabled = i === 0; $('.sig', h).disabled = i === n - 1;
  };
  const pinta = () => {
    its.forEach((e, i) => { const d = i - p, a = Math.abs(d); e.style.transform = `translateX(${(d * 72).toFixed(1)}%) translateZ(${(-a * 130).toFixed(0)}px) rotateY(${(Math.max(-1, Math.min(1, d)) * -32).toFixed(1)}deg)`; e.style.opacity = Math.max(0, 1 - Math.max(0, a - .4) * .42).toFixed(2); e.style.zIndex = 20 - Math.round(a * 4); e.style.visibility = a > 2.6 ? 'hidden' : ''; });
    info(tiendaCerca(p, n));
  };
  const anda = () => { raf = 0; if (!h.isConnected) return; p += (meta - p) * .16; if (Math.abs(meta - p) < .002) p = meta; else raf = requestAnimationFrame(anda); pinta(); };
  const va = i => { meta = Math.max(0, Math.min(n - 1, i)); if (quieto) { p = meta; pinta(); } else if (!raf) raf = requestAnimationFrame(anda); };
  rueda.onpointerdown = e => { if (e.button) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; p0 = p; movio = false; };
  rueda.onpointermove = e => {
    if (e.pointerId !== id) return;
    if (!e.buttons) return suelta(e);
    if (!movio && Math.abs(e.clientX - x0) > 7) { movio = true; rueda.setPointerCapture(id); h.classList.add('mano'); cancelAnimationFrame(raf); raf = 0; }
    if (movio) { p = meta = Math.max(-.35, Math.min(n - .65, p0 - (e.clientX - x0) / zk() / (its[0].offsetWidth * .72))); pinta(); }
  };
  const suelta = e => { if (e.pointerId !== id) return; id = null; h.classList.remove('mano'); if (movio) va(tiendaCerca(p + Math.max(-.35, Math.min(.35, (x0 - e.clientX) / 260)), n)); };
  rueda.onpointerup = suelta; rueda.onpointercancel = suelta;
  rueda.onclick = e => { if (movio) { movio = false; return; } const it = e.target.closest('.vt-it'); if (it) va(+it.dataset.i); };
  rueda.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); va(tiendaCerca(meta, n) + d); } };
  $('.ant', h).onclick = () => va(tiendaCerca(meta, n) - 1); $('.sig', h).onclick = () => va(tiendaCerca(meta, n) + 1);
  h.querySelectorAll('[data-pto]').forEach(b => { b.onclick = () => va(+b.dataset.pto); });
  pinta();
}

// ---------- horas: el reloj se gira para elegir cuántas ----------
const tiendaHorasGen = () => tiendaDe('asesoria').filter(a => a.da.horas_tipo === 'general' && a.da.horas <= 12).sort((x, y) => x.da.horas - y.da.horas);
// La opción cuyas horas quedan más cerca. Pura.
const tiendaHoraCerca = (h, ops) => ops.reduce((m, o, i) => (Math.abs(o - h) < Math.abs(ops[m] - h) ? i : m), 0);
function tiendaDialHTML() {
  const ops = tiendaHorasGen();
  if (ops.length < 2) return tiendaLista('td-horas', tiendaDe('asesoria').map(tiendaHoraHTML).join(''));
  const i = Math.max(0, ops.findIndex(a => a.id === Tienda.dial) >= 0 ? ops.findIndex(a => a.id === Tienda.dial) : ops.findIndex(a => a.destacado)), a = ops[i], h = a.da.horas, p = tiendaPrecio(a, conPlan());
  return `<div class="td-dialc" data-art="${esc(a.id)}"><div class="td-dial" role="slider" tabindex="0" aria-label="Horas de asesoría" aria-valuemin="${ops[0].da.horas}" aria-valuemax="${ops[ops.length - 1].da.horas}" aria-valuenow="${h}" aria-valuetext="${h} ${h === 1 ? 'hora' : 'horas'}, ${cop(p)}" style="--f:${h / 12}">
      <svg viewBox="0 0 220 220" aria-hidden="true">${Array.from({ length: 12 }, (_, k) => { const t = (k + 1) * Math.PI / 6, r = ops.some(o => o.da.horas === k + 1); return `<circle class="${r ? 'op' : ''}${k + 1 <= h ? ' ll' : ''}" cx="${110 + 86 * Math.sin(t)}" cy="${110 - 86 * Math.cos(t)}" r="${r ? 9 : 4}"/>`; }).join('')}<circle class="riel" cx="110" cy="110" r="86" pathLength="12"/><circle class="arco" cx="110" cy="110" r="86" pathLength="12" style="stroke-dasharray:${h} 12"/><g class="ag" style="transform:rotate(${h * 30}deg)"><path d="M110 110V44"/><circle cx="110" cy="24" r="15"/></g></svg>
      <div class="td-dial-n"><b>${h}</b><small>${h === 1 ? 'hora' : 'horas'}</small></div></div>
    <div class="td-dial-t"><h3>${esc(a.nombre)} con un profe</h3><p>${esc(a.detalle)}</p>
      <div class="td-dur" role="radiogroup" aria-label="Cuántas horas">${ops.map(o => `<button type="button" role="radio" aria-checked="${o === a}" tabindex="${o === a ? 0 : -1}" data-hora="${esc(o.id)}">${o.da.horas} h</button>`).join('')}</div>
      ${h > 1 ? `<p class="td-cada"><b>${cop(p / h)}</b> cada hora</p>` : ''}${tiendaAhorroHTML(a)}<div class="td-pie"><span>${tiendaPrecioHTML(a)}</span>${tiendaBoton(a)}</div></div></div>
    ${tiendaLista('td-horas', tiendaDe('asesoria').filter(x => !ops.includes(x)).map(tiendaHoraHTML).join(''))}`;
}
function tiendaDialVivo(el) {
  const d = $('.td-dial', el); if (!d) return;
  const ops = tiendaHorasGen(), hs = ops.map(o => o.da.horas), i0 = hs.indexOf(+d.getAttribute('aria-valuenow'));
  const pon = (i, foco) => { const k = Math.max(0, Math.min(ops.length - 1, i)); if (ops[k].id === (Tienda.dial || ops[i0].id) && k === i0) return; Tienda.dial = ops[k].id; const c = $('.td-dialhueco', el); c.innerHTML = tiendaDialHTML(); tiendaDialVivo(el); tiendaLigaRadios(c); if (foco) $(foco, c)?.focus({ preventScroll: true }); };
  d.onkeydown = e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); pon(i0 + k, '.td-dial'); } };
  let id = null; const ag = $('.ag', d);
  const hora = e => { const r = d.getBoundingClientRect(); let t = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) / Math.PI * 6; if (t <= .4) t += 12; return t; };
  d.onpointerdown = e => { if (e.button) return; id = e.pointerId; d.setPointerCapture(id); d.classList.add('mano'); d.onpointermove(e); };
  d.onpointermove = e => { if (e.pointerId !== id) return; const t = hora(e); ag.style.transform = `rotate(${t * 30}deg)`; $('.arco', d).style.strokeDasharray = `${t} 12`; const h = hs[tiendaHoraCerca(t, hs)]; $('.td-dial-n b', d).textContent = h; $('.td-dial-n small', d).textContent = h === 1 ? 'hora' : 'horas'; };
  const fin = e => { if (e.pointerId !== id) return; id = null; d.classList.remove('mano'); const k = e.type === 'pointerup' ? tiendaHoraCerca(hora(e), hs) : i0; if (k !== i0) return pon(k); ag.style.transform = `rotate(${hs[i0] * 30}deg)`; $('.arco', d).style.strokeDasharray = `${hs[i0]} 12`; $('.td-dial-n b', d).textContent = hs[i0]; };
  d.onpointerup = fin; d.onpointercancel = fin;
  d.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
}

// ---------- carrito: lo que se lleva (spec 2026-12-01-tienda-carrito) ----------
const tiendaMini = a => { const d = a.da || {}, id = (d.fisicos || d.libros || [])[0], c = (d.cursos || [])[0]; return id ? tiendaPortada(id) : c && typeof courseArt === 'function' ? courseArt({ id: c }, 'md') : `<b>${d.horas || 1} h</b>`; };
const TD_CARRITO = '<svg class="td-carrito" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 3.5h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L20.5 7H6"/><circle cx="9.5" cy="19.6" r="1.4"/><circle cx="17.5" cy="19.6" r="1.4"/></svg>';
// Lo guardado se limpia contra el catálogo: lo que ya no se vende se va, lo digital va de a uno, impresos y horas hasta diez. Pura.
function carroLimpio(guardado, arts) {
  const out = {};
  if (!guardado || typeof guardado !== 'object') return out;
  for (const a of arts || []) {
    const n = Math.floor(+guardado[a.id]);
    if (n >= 1) out[a.id] = Math.min(a.tipo === 'fisico' || a.tipo === 'asesoria' ? 10 : 1, n);
  }
  return out;
}
// El carrito se conserva en este dispositivo: si la página se recarga, sigue ahí.
function carroGuarda() { if (typeof S === 'undefined') return; S.carro = { ...Tienda.carro }; save(); }
const carroN = items => items.reduce((t, x) => t + x.cantidad, 0);
// El carrito de arriba: siempre a la vista, con cuántas cosas lleva y cuánto suman.
function tiendaCarritoBtn() {
  if (!Tienda.cargada || Tienda.vista === 'pedidos') return '';
  const items = carroItems(), n = carroN(items), k = tiendaCuenta(items, Tienda.arts, conPlan());
  return `<button class="td-carritob${n ? '' : ' vacio'}" type="button" data-carrito aria-expanded="${!!(n && Tienda.abierto)}" aria-label="${n ? `Ver tu carrito: ${n} ${n === 1 ? 'artículo' : 'artículos'}, ${cop(k.subtotal)}` : 'Tu carrito está vacío'}">${TD_CARRITO}${n ? `<b class="td-n">${n}</b><span class="td-ct">${cop(k.subtotal)}</span>` : '<span class="td-ct">Carrito</span>'}</button>`;
}
function tiendaCarroHTML() {
  const items = carroItems(), n = carroN(items), k = tiendaCuenta(items, Tienda.arts, conPlan()), ver = Tienda.vista !== 'pedidos';
  if (!ver || !Tienda.cargada) return '';
  const abierto = n && Tienda.abierto, cuantos = `${n} ${n === 1 ? 'artículo' : 'artículos'}`;
  const fila = x => { const a = Tienda.arts.find(y => y.id === x.id), u = tiendaPrecio(a, conPlan()); return `<li><span class="td-mi">${tiendaMini(a)}</span><span class="td-mn">${esc(a.nombre)}<small>${x.cantidad > 1 ? `${cop(u)} cada uno` : cop(u)}</small></span>${tiendaBoton(a)}<b class="td-lt">${cop(u * x.cantidad)}</b></li>`; };
  // Abierto: panel a la derecha (computador) u hoja desde abajo (celular), con un velo que lo cierra al tocar afuera.
  if (abierto) return `<footer class="td-carro abierto"><button class="td-fondo" data-carrito type="button" tabindex="-1" aria-label="Cerrar el carrito"></button>
    <div class="td-panel" role="dialog" aria-label="Tu carrito">
      <div class="td-dcab"><h2>Tu carrito</h2><small>${cuantos}</small><button class="icon-btn" type="button" data-carrito aria-label="Cerrar el carrito">${ICON.x}</button></div>
      <ul class="td-dentro">${items.map(fila).join('')}</ul>
      <div class="td-dpie"><p class="td-sub"><span>Subtotal</span><b>${cop(k.subtotal)}</b></p>${k.fisicos ? '<small>El envío se calcula en el siguiente paso.</small>' : ''}
        <button class="btn main brand" type="button" data-td="pedir">Ir a pagar</button>
        <div class="td-dlinks"><button class="link-btn" type="button" data-carrito>Seguir comprando</button><button class="link-btn td-vacia" type="button" data-vaciar>Vaciar carrito</button></div></div>
    </div></footer>`;
  // Cerrado: una barra abajo con el total y el botón de pagar. Vacío no ocupa la pantalla (queda el carrito de arriba).
  return `<footer class="td-carro${n ? '' : ' vacio'}">
    <button class="td-bolsa" type="button" data-carrito aria-expanded="false"${n ? '' : ' disabled'} aria-label="${n ? `Ver tu carrito, ${cuantos}` : 'Tu carrito está vacío'}">${TD_CARRITO}${n ? `<b class="td-n">${n}</b>` : ''}</button>
    <span class="td-tot">${n ? `<small>${cuantos}${k.fisicos ? ' · envío aparte' : ''}</small><b>${cop(k.subtotal)}</b>` : '<small>Tu carrito está vacío</small>'}</span>
    ${n ? '<button class="btn main brand" type="button" data-td="pedir">Ir a pagar</button>' : ''}</footer>`;
}
// Suma o resta sin redibujar la página: cambia los huecos de ese artículo, las horas y el carrito.
function tiendaCambia(id, delta, desde) {
  const a = Tienda.arts.find(x => x.id === id); if (!a) return;
  if (delta > 0 && a.tipo === 'asesoria' && !Tienda.carro[id] && !tiendaHorasOk()) return toast('Las asesorías son para cursos comprados. Añade primero un curso o un paquete.');
  const n = Math.max(0, Math.min(a.tipo === 'fisico' || a.tipo === 'asesoria' ? 10 : 1, (Tienda.carro[id] || 0) + delta));
  if (n === (Tienda.carro[id] || 0)) return;
  if (n) Tienda.carro[id] = n; else delete Tienda.carro[id];
  if (!carroItems().length) Tienda.abierto = false;
  carroGuarda();
  if (delta > 0) tiendaVuela(a, desde);
  tiendaRefresca(delta > 0);
}
function tiendaRefresca(suma = false) {
  const act = document.activeElement, hueco0 = act?.closest?.('[data-ctl]'), foco = act?.dataset && (act.dataset.mas || act.dataset.menos), enCarro = act?.closest?.('.td-carro'), bolsa = act?.hasAttribute?.('data-carrito');
  view.querySelectorAll('[data-art]').forEach(x => x.classList.toggle('on', !!Tienda.carro[x.dataset.art]));
  const hueco = $('.td-carrohueco', view); hueco.innerHTML = tiendaCarroHTML();
  const arriba = $('.td-carritohueco', view); if (arriba) arriba.innerHTML = tiendaCarritoBtn();
  view.querySelectorAll('[data-ctl]').forEach(x => { const a = Tienda.arts.find(y => y.id === x.dataset.ctl); if (a) x.innerHTML = tiendaBotonIn(a); });
  if (suma) { $('.td-carritob', view)?.classList.add('salta'); $('.td-bolsa', hueco)?.classList.add('salta'); }
  if (foco) { (enCarro ? hueco.querySelector(`[data-ctl="${CSS.escape(foco)}"] button:not(:disabled)`) : hueco0?.querySelector('button:not(:disabled)') || $('[data-carrito]:not(:disabled)', hueco) || $('.td-carritob', view) || $('.td-tabs [aria-current]', view))?.focus({ preventScroll: true }); } else if (bolsa) (Tienda.abierto ? $('.td-panel .icon-btn', hueco) : $('.td-carritob', view) || $('[data-carrito]', hueco))?.focus({ preventScroll: true });
}
// La figura del artículo vuela al carrito de arriba.
function tiendaVuela(a, desde) {
  const dest = $('.td-carritob', view) || $('.td-bolsa', view);
  if (!desde || !dest || !dest.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = desde.getBoundingClientRect(), d = dest.getBoundingClientRect(), f = document.createElement('span');
  f.className = 'td-vuela'; f.innerHTML = tiendaMini(a); f.style.left = `${(r.left + r.width / 2) / zk()}px`; f.style.top = `${(r.top + r.height / 2) / zk()}px`;
  document.body.append(f);
  const dx = (d.left + d.width / 2 - r.left - r.width / 2) / zk(), dy = (d.top + d.height / 2 - r.top - r.height / 2) / zk();
  f.animate([{ transform: 'translate(-50%, -50%) scale(1)' }, { transform: `translate(calc(-50% + ${dx * .45}px), calc(-50% + ${dy * .45 - 110}px)) scale(1.15) rotate(-8deg)`, offset: .45 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.25) rotate(14deg)`, opacity: .6 }], { duration: 720, easing: 'cubic-bezier(.4, 0, .3, 1)' }).onfinish = () => f.remove();
  setTimeout(() => f.remove(), 1200);
}
// Los libros giran con el dedo; se quedan donde se sueltan.
function tiendaGira(el) {
  el.querySelectorAll('[data-gira]').forEach(b => {
    const caja = b.closest('.td-escena'); let id = null, x0 = 0, g0 = 0, g = -24;
    caja.onpointerdown = e => { if (e.button) return; id = e.pointerId; x0 = e.clientX; g0 = g; caja.setPointerCapture(id); b.classList.add('mano'); };
    caja.onpointermove = e => { if (e.pointerId !== id) return; g = g0 + (e.clientX - x0) * .7; b.style.setProperty('--g', `${g}deg`); if (Math.abs(e.clientX - x0) > 20) caja.classList.add('giro'); };
    caja.onpointerup = caja.onpointercancel = e => { if (e.pointerId === id) { id = null; b.classList.remove('mano'); } };
  });
}
// Radios en fila: flechas para cambiar.
function tiendaLigaRadios(el) {
  el.querySelectorAll('.td-dur').forEach(d => { d.onkeydown = e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const bs = [...d.querySelectorAll('button')], i = bs.findIndex(b => b.getAttribute('aria-checked') === 'true'); bs[(i + k + bs.length) % bs.length].click(); }; });
}
// Cambia una tarjeta en su sitio; `foco`: lo que queda enfocado.
function tiendaTarjeta(sel, html, foco) {
  const v = $(sel, view); if (!v) return;
  const antes = v.querySelector('[data-v-precio]')?.dataset.vPrecio, t = document.createElement('template'); t.innerHTML = html.trim();
  const n = t.content.firstElementChild, sc = $('.td-mundos', v)?.scrollLeft || 0; n.classList.add('quieta'); v.replaceWith(n);
  if ($('.td-mundos', n)) $('.td-mundos', n).scrollLeft = sc;
  tiendaGira(n); tiendaLigaRadios(n); if (n.dataset.art) n.classList.toggle('on', !!Tienda.carro[n.dataset.art]);
  const p = n.querySelector('[data-v-precio]'), a = +antes, b = +(p?.dataset.vPrecio || 0);   // el precio corre de un valor al otro
  if (p && a && b && a !== b && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const t0 = performance.now(); const paso = now => { const u = Math.min(1, (now - t0) / 420); p.textContent = cop(u < 1 ? Math.round((a + (b - a) * (1 - (1 - u) ** 3)) / 100) * 100 : b); if (u < 1 && p.isConnected) requestAnimationFrame(paso); }; requestAnimationFrame(paso); }
  if (foco) n.querySelector(foco)?.focus({ preventScroll: true });
}
const TIENDA_CONFIA = [['lock', 'Pago con QR de Bre-B'], ['bolt', 'Se activa en tu mismo código'], ['check', 'Tu avance no se pierde'], ['download', 'Envíos a todo el país']];
const tiendaConfiaHTML = () => `<ul class="td-confia">${TIENDA_CONFIA.map(([i, t]) => `<li>${ICON[i]}<span>${t}</span></li>`).join('')}</ul>`;

function tiendaVistaHTML() {
  if (Tienda.vista === 'todo') {
    return `${tiendaHeroHTML()}${tiendaConfiaHTML()}${Tienda.cargada ? '' : silueta('tarjetas', 3)}`
      + tiendaSec('Paquetes', tiendaLista('td-paqs', tiendaDe('paquete').map(tiendaPaqHTML).join('')), '', 'Todo junto sale mejor.')
      + tiendaSec('Cursos', tiendaCursosHTML(), 'cursos', 'Elige el tiempo y empieza hoy.')
      + tiendaSec('Libros', LIBROS_VER.venta && tiendaBandas(), 'libros', 'Los del Preuniversitario en un paquete: impresos en tu casa o digitales en la app. Con el curso, los digitales ya vienen.')
      + tiendaSec('Asesorías', tiendaDe('asesoria').length ? `<div class="td-dialhueco">${tiendaDialHTML()}</div>` : '', 'asesorias', 'Una hora con un profe, sobre lo que más te cuesta.');
  }
  if (Tienda.vista === 'cursos') {
    return tiendaSec('Cursos', tiendaCursosHTML(), '', 'Elige el tiempo y empieza hoy.') + tiendaSec('Paquetes', tiendaLista('td-paqs', tiendaDe('paquete').map(tiendaPaqHTML).join('')), '', 'Todo junto sale mejor.') + tiendaConfiaHTML();
  }
  if (Tienda.vista === 'libros') {
    return `${tiendaBandas() || (Tienda.cargada ? '<p class="td-vacio">El paquete no está disponible por ahora. Escríbenos por WhatsApp y te avisamos.</p>' : '')}
      ${tiendaSec('Lo que trae el paquete', tiendaLista('td-libros', Tienda.libros.filter(l => cursoLibro(l) === 'preuda').map(tiendaLibroHTML).join('')), '', 'Gíralos y mira la muestra de cada uno.')}
      <p class="td-nota">Si compras el curso, sus libros digitales ya vienen. Aparte, los libros se venden solo en el paquete de los cuatro. Los digitales se leen dentro de la app por 12 meses, con conexión; no se descargan. Los impresos se envían a todo el país.</p>`;
  }
  if (Tienda.vista === 'asesorias') {
    const s = Tienda.saldo, hay = s.general + s.universidad;
    return `<section class="td-saldo"><div><h2>${hay ? `Tienes ${hay} ${hay === 1 ? 'hora' : 'horas'}` : 'Aún no tienes horas'}</h2><p>${hay ? `${s.general} ${s.general === 1 ? 'general' : 'generales'} · ${s.universidad} de universidad${s.grupo ? ` · ${s.grupo} en grupo` : ''}` : 'Elige cuántas quieres y sepáralas cuando las necesites.'}</p></div>
      ${hay && conPlan() ? '<button class="btn main brand td-ir" type="button" data-td="separar">Separar una asesoría</button>' : ''}</section>
      <div class="td-dialhueco">${tiendaDialHTML()}</div>
      <p class="td-nota">Las asesorías son de los cursos que tienes comprados. Cada una es virtual y dura 1 hora. Si cancelas con 12 horas o más de anticipación, la hora vuelve a tu saldo.</p>`;
  }
  return `<section><h2>Mis pedidos</h2>${Tienda.pedidos.length ? `<div class="td-lista">${Tienda.pedidos.map(p => `<article class="td-pedido"><div class="acct-head"><b>Pedido ${p.id}</b><span class="pill ${PEDIDO_ESTADO[p.estado][0]}">${PEDIDO_ESTADO[p.estado][1]}</span></div>
    <p>${p.items.map(x => `${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${esc(x.nombre)}`).join(', ')}</p><p class="muted">${fechaCorta(p.creado_en)} · ${cop(p.total)}${p.envio ? ` (envío ${cop(p.envio)})` : ''}</p>
    ${p.guia ? `<p class="td-guia">${esc(p.transportadora)} · guía <b>${esc(p.guia)}</b></p>` : ''}
    ${p.estado === 'pendiente' ? `<div class="acct-actions"><button class="btn main brand" type="button" data-pago="${p.id}">Pagar</button><button class="btn ghost" type="button" data-cancela="${p.id}">Cancelar pedido</button></div>` : ''}</article>`).join('')}</div>` : '<p class="td-vacio">Aún no tienes pedidos.</p>'}</section>`;
}
const TD_ICO = { todo: 'bag', cursos: 'book', libros: 'doc', asesorias: 'calendar', pedidos: 'check' };
function tiendaPinta(foco = '', mueve = true) {
  if (tab !== 'tienda') return;
  // Con el catálogo ya cargado se recupera el carrito guardado (una sola vez por cuenta).
  if (Tienda.cargada && !Tienda.leido && typeof S !== 'undefined') { Tienda.leido = true; if (!carroItems().length) Tienda.carro = carroLimpio(S.carro, Tienda.arts); }
  const el = view, y = $('.tienda', el) ? el.scrollTop : 0;
  const porPagar = Tienda.pedidos.filter(p => p.estado === 'pendiente').length;
  const V = [['todo', 'Todo'], ['cursos', 'Cursos'], ['libros', 'Libros'], ['asesorias', 'Asesorías'], ['pedidos', `Mis pedidos${porPagar ? ` (${porPagar})` : ''}`]].filter(v => LIBROS_VER.venta || v[0] !== 'libros');
  if (!LIBROS_VER.venta && Tienda.vista === 'libros') Tienda.vista = 'todo';
  const tabs = $('.td-tabs', el)?.scrollLeft || 0, FILAS = '.td-paqs, .td-cursos, .td-libros, .td-mundos', corrido = el.dataset.vista === Tienda.vista ? [...el.querySelectorAll(FILAS)].map(x => x.scrollLeft) : [];
  el.dataset.vista = Tienda.vista;
  el.innerHTML = `<div class="tienda"><header class="td-head"><h1 tabindex="-1">Explorar</h1><span class="td-carritohueco">${tiendaCarritoBtn()}</span></header>
    <nav class="td-tabs" aria-label="Secciones">${V.map(([id, t]) => `<button type="button" data-v="${id}"${id === Tienda.vista ? ' aria-current="page"' : ''}>${ICON[TD_ICO[id]] || ''}${t}</button>`).join('')}</nav>
    <div class="td-in">${tiendaVistaHTML()}</div>
    <div class="td-carrohueco">${tiendaCarroHTML()}</div></div>`;
  [...el.querySelectorAll(FILAS)].forEach((x, i) => { if (corrido[i]) x.scrollLeft = corrido[i]; });
  el.scrollTop = y; $('.td-tabs', el).scrollLeft = tabs;
  const A = { pedir: tiendaPedir, separar: () => go('tutorias') };
  // Un solo manejador: los huecos cambian sin volver a ligar nada.
  $('.tienda', el).onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset, esc1 = () => b.closest('article, .td-dialc, .vt')?.querySelector('.td-escena, .td-dial, .vt-rueda') || b;
    if (d.td) return A[d.td]();
    if (d.mas) return tiendaCambia(d.mas, 1, esc1());
    if (d.menos) return tiendaCambia(d.menos, -1);
    if (d.leer) return openLector(+d.leer);
    if (d.compra) return openComprar(d.compra, (Tienda.plan || {})[d.compra]);
    if (d.dur) { Tienda.plan = { ...Tienda.plan, [d.de]: d.dur }; return tiendaTarjeta(`[data-curso="${d.de}"]`, tiendaCursoHTML(courseById(d.de)), '[data-dur][aria-checked="true"]'); }
    if (d.hora) { Tienda.dial = d.hora; const c = $('.td-dialhueco', el); c.innerHTML = tiendaDialHTML(); tiendaDialVivo(el); tiendaLigaRadios(c); tiendaRefresca(); return $('[data-hora][aria-checked="true"]', c).focus({ preventScroll: true }); }
    if ('carrito' in d) { Tienda.abierto = !Tienda.abierto && carroItems().length > 0; return tiendaRefresca(); }
    if ('vaciar' in d) { Tienda.carro = {}; Tienda.abierto = false; carroGuarda(); tiendaRefresca(); toast('Carrito vacío.'); return $('.td-carritob', el)?.focus({ preventScroll: true }); }
  };
  $('.tienda', el).onkeydown = e => { if (e.key === 'Escape' && Tienda.abierto) { e.stopPropagation(); Tienda.abierto = false; tiendaRefresca(); $('.td-carritob', el)?.focus({ preventScroll: true }); } };
  tiendaVitrinaViva(el); tiendaDialVivo(el); tiendaGira(el); tiendaLigaRadios(el);
  el.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { Tienda.vista = b.dataset.v; tiendaPinta(`.td-tabs [data-v="${b.dataset.v}"]`); el.scrollTop = 0; $('.td-tabs [aria-current]', el)?.scrollIntoView({ inline: 'nearest', block: 'nearest' }); }; });
  el.querySelectorAll('[data-pago]').forEach(b => { b.onclick = () => { const p = Tienda.pedidos.find(x => x.id === +b.dataset.pago); if (p) openPago(p.total, pedidoTexto(p)); }; });
  el.querySelectorAll('[data-cancela]').forEach(b => { b.onclick = () => ask({ title: '¿Cancelar este pedido?', text: 'Si ya pagaste, no lo canceles: envíanos el comprobante.', ok: 'Sí, cancelar', cancel: 'Conservarlo', danger: true }).then(async si => {
    if (!si) return;
    const r = await Cuenta.sb.rpc('cancelar_pedido', { p_id: +b.dataset.cancela });
    toast(r.error ? 'No se pudo cancelar. Inténtalo de nuevo.' : 'Pedido cancelado.'); await tiendaMios(); tiendaPinta();
  }); });
  if (mueve) (foco && el.querySelector(foco) || $('h1', el)).focus({ preventScroll: true });
}

// ---------- pedido: dirección (si hay impresos) → confirmar ----------
const DIR = [['nombre', 'Quién recibe', 'autocomplete="name" maxlength="80"'], ['telefono', 'Celular', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30"'], ['documento', 'Cédula o documento (opcional)', 'inputmode="numeric" maxlength="20"'],
  ['departamento', 'Departamento', 'autocomplete="address-level1" maxlength="60"'], ['ciudad', 'Ciudad o municipio', 'autocomplete="address-level2" maxlength="80"'], ['direccion', 'Dirección', 'autocomplete="street-address" maxlength="120"'], ['detalle', 'Barrio, apartamento o indicaciones (opcional)', 'maxlength="120"']];
// Pasos de la compra, arriba del pedido: Carrito, Entrega (solo si hay impresos) y Pago. `en`: 1, 2 o 3.
const tiendaPasos = (en, conEntrega) => `<ol class="td-pasos" aria-label="Pasos de la compra">${['Carrito', 'Entrega', 'Pago'].map((t, i) => (i === 1 && !conEntrega ? '' : `<li class="${i + 1 < en ? 'hecho' : i + 1 === en ? 'aqui' : ''}"${i + 1 === en ? ' aria-current="step"' : ''}><i>${i + 1 < en ? ICON.check : (conEntrega ? i + 1 : i === 2 ? 2 : 1)}</i><span>${t}</span></li>`)).join('')}</ol>`;
function tiendaCapa(paso) {
  let el = $('#tienda');
  if (!el) {
    el = document.createElement('div'); el.id = 'tienda';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Tu pedido');
    document.body.appendChild(el);
  }
  el.dataset.paso = paso;
  tiendaInerte(true);
  return el;
}
function tiendaPedir() {
  const items = carroItems();
  if (!items.length) return;
  if (!Cuenta.user) return openEntrar();
  if (!tiendaHorasOk() && items.some(x => Tienda.arts.find(a => a.id === x.id).tipo === 'asesoria')) return toast('Las asesorías son para cursos comprados. Añade un curso o quita las horas.');
  const el = tiendaCapa('pedir');
  const p = Cuenta.perfil || {}, d = { nombre: p.nombre || '', telefono: p.telefono || '', ciudad: p.ciudad || '', ...(S.envio || {}) };
  const fis = tiendaFisicos(items, Tienda.arts);
  const clave = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join('');   // si se reintenta, es el mismo pedido
  let zona = Tienda.envios.find(z => z.id === (S.envio || {}).zona) || null;
  el.innerHTML = `<header class="td-bar"><button class="icon-btn" type="button" data-td="volver" aria-label="Volver a Explorar">${ICON.back}</button><h1 tabindex="-1">Tu pedido</h1></header>
    <div class="td-cuerpo"><form class="td-in td-form acct-form" novalidate>
      ${tiendaPasos(fis ? 2 : 3, !!fis)}
      <section><div class="td-rcab"><h2>Resumen</h2><button class="link-btn" type="button" data-td="volver">Editar carrito</button></div><ul class="td-res">${items.map(x => { const a = Tienda.arts.find(y => y.id === x.id); return `<li><span>${x.cantidad > 1 ? `${x.cantidad} × ` : ''}${esc(a.nombre)}</span><b>${cop(tiendaPrecio(a, conPlan()) * x.cantidad)}</b></li>`; }).join('')}</ul></section>
      ${fis ? `<section><h2>¿A dónde lo enviamos?</h2><div class="compra-lista" role="radiogroup" aria-label="Zona de envío">${Tienda.envios.map(z => `<button type="button" role="radio" class="compra-op" data-z="${esc(z.id)}" aria-checked="${zona === z}"><span><b>${esc(z.nombre)}</b><small>${esc(z.detalle)}</small></span><strong>${cop(z.precio * Math.ceil(fis / 8))}</strong></button>`).join('')}</div>
        <div class="td-dir">${DIR.map(([k, t, x]) => `<label class="fld"><span>${t}</span><input name="${k}" value="${esc(d[k] || '')}" ${x}></label>`).join('')}</div></section>` : ''}
      <section class="td-total"></section>
      <p class="form-msg bad" role="alert" hidden></p><button class="btn main brand td-confirma" type="submit">Confirmar pedido</button></form></div>`;
  const f = $('form', el), msg = $('.form-msg', el), b = $('[type=submit]', el);
  const cuenta = () => { const k = tiendaCuenta(items, Tienda.arts, conPlan(), zona); $('.td-total', el).innerHTML = `<ul class="td-res">${fis ? `<li><span>Envío</span><b>${zona ? cop(k.envio) : 'Elige la zona'}</b></li>` : ''}<li class="t"><span>Total</span><b>${cop(k.total)}</b></li></ul>`; };
  const guarda = () => { if (!fis) return; DIR.forEach(([k]) => { d[k] = f[k].value; }); S.envio = { ...d, zona: zona ? zona.id : '' }; save(); };
  el.querySelectorAll('[data-td="volver"]').forEach(x => { x.onclick = () => { if (b.disabled) return; guarda(); tiendaCerrar(); tiendaPinta(); }; });
  const zs = [...el.querySelectorAll('[data-z]')];
  const elige = i => { zona = Tienda.envios[i]; zs.forEach((x, k) => x.setAttribute('aria-checked', k === i)); cuenta(); };
  zs.forEach((x, i) => { x.onclick = () => elige(i); });
  const error = (texto, campo) => { msg.textContent = texto; msg.hidden = false; (campo && f[campo] ? f[campo] : msg).focus?.(); msg.scrollIntoView({ block: 'nearest' }); };
  f.onsubmit = async e => {
    e.preventDefault();
    if (b.disabled) return;
    msg.hidden = true; guarda();
    if (fis && !zona) return error('Elige a dónde enviamos.');
    const mal = fis && direccionError(d);
    if (mal) return error(mal.texto, mal.campo);
    if (sinRed()) return error(sinRed());
    b.disabled = true; b.textContent = 'Un momento…'; el.dataset.paso = 'enviando';
    let r;
    try { r = await Cuenta.sb.rpc('crear_pedido', { p: { clave, items, zona: zona ? zona.id : '', direccion: fis ? d : {} } }); } catch (x) { r = { error: x }; }
    if (!r.error) { Tienda.carro = {}; carroGuarda(); tiendaMios().catch(() => {}); }
    if (!f.isConnected) return;
    el.dataset.paso = 'pedir'; b.disabled = false; b.textContent = 'Confirmar pedido';
    if (r.error) return error(/fetch|network/i.test(r.error.message || '') ? canjeError('red') : r.error.message || 'No se pudo hacer el pedido.');
    tiendaListo(r.data);
  };
  cuenta(); $('h1', el).focus({ preventScroll: true });
}
function tiendaListo(p) {
  const el = tiendaCapa('listo');
  el.innerHTML = `<header class="td-bar"><button class="icon-btn" type="button" data-td="cerrar" aria-label="Cerrar">${ICON.x}</button><h1 tabindex="-1">Pedido ${p.id}</h1></header>
    <div class="td-cuerpo"><div class="td-in td-listo">${tiendaPasos(3, !!p.envio)}<span class="canje-check">${ICON.check}</span><h2>Pedido recibido</h2>
      <p class="muted">Paga y envíanos el comprobante por WhatsApp. Al confirmarlo, lo digital se abre aquí mismo${p.envio ? ' y te avisamos el envío' : ''}.</p>
      ${Cuenta.ajustes.pago_info ? `<p class="td-info">${esc(Cuenta.ajustes.pago_info)}</p>` : ''}
      ${pagoHTML(p.total)}
      ${waBoton(pedidoTexto(p), 'Enviar comprobante', 'main brand')}<button class="btn ghost" type="button" data-td="pedidos">Ver mis pedidos</button></div></div>`;
  $('[data-td=cerrar]', el).onclick = () => { tiendaCerrar(); tiendaPinta(); };
  $('[data-td=pedidos]', el).onclick = () => openTienda('pedidos');
  $('h1', el).focus({ preventScroll: true });
}

// ---------- libros dentro de la app ----------
// «Mis libros» en «Tú». Dentro del curso, cada componente muestra los suyos (libroBloqueHTML).
function librosHTML() {
  const ls = Tienda.libros.filter(l => libroListo(l) && libroTengo(l.id) && !LIBROS_VER.ocultos.includes(cursoLibro(l)));
  if (!ls.length) return '';
  return `<section class="td-estante"><div class="acct-head"><h2>Mis libros</h2></div>
    <div class="td-fila-libros">${ls.map(l => `<button type="button" class="td-lomo" data-leer="${l.id}" aria-label="${esc(l.titulo)}: leer">${tiendaPortada(l.id)}<b>${esc(l.titulo)}</b><small>Leer</small></button>`).join('')}</div></section>`;
}
// Los libros de un componente: arriba de sus mundos y, en versión corta, en su tarjeta. Se leen de un toque, o se ve la muestra.
function libroBloqueHTML(block, corto = false) {
  if (!block || !block.libros || cuentaDeColegio()) return '';
  const cartas = block.libros.map(id => Tienda.libros.find(x => x.id === id)).filter(l => l && libroListo(l) && !LIBROS_VER.ocultos.includes(cursoLibro(l))).map(l => {
    const mio = libroMio(l.id), nota = mio ? `${l.paginas} páginas` : corto ? 'Muestra gratis' : 'Completo al comprar el curso';
    return `<button type="button" class="td-del-bloque" data-leer="${l.id}">${tiendaPortada(l.id)}
      <span>${corto ? '' : `<small>Libro de ${esc(block.name)}</small>`}<b>${esc(l.titulo)}</b><small>${nota}</small><em>${mio ? 'Leer' : 'Ver muestra'}</em></span></button>`;
  });
  return cartas.length ? `<div class="td-del-bloques${corto ? ' corto' : ''}">${corto ? `<p>${cartas.length === 1 ? 'Libro' : 'Libros'}</p>` : ''}${cartas.join('')}</div>` : '';
}
function bindLibros(root) {
  root.querySelectorAll('[data-leer]').forEach(b => { b.onclick = () => openLector(+b.dataset.leer); });
}
// Al cerrar sesión no queda nada de la cuenta.
function tiendaFuera(cambia = true) {   // cambia: había otra cuenta (sin sesión desde el inicio, el carrito se queda)
  if (lector) lectorCerrar();
  tiendaCerrar();
  Object.assign(Tienda, { mios: [], propios: [], pedidos: [], carro: {}, abierto: false, leido: cambia, saldo: { general: 0, universidad: 0, grupo: 0 } });
  if (cambia && typeof S !== 'undefined') S.carro = {};
  delete S.envio;
}
;
//#archivo js/lector.js
// Lector de los libros (spec 2026-11-24-tienda-libros): las páginas viven en una carpeta privada de Supabase y solo se
// entregan a quien tiene el libro. Se dibujan en un lienzo con el nombre y el código del estudiante como marca de agua; no
// hay archivo que descargar, ni menú, ni impresión. Nada evita del todo una captura: la marca dice de quién salió.

const lectorRuta = (l, n) => `${l.id}/v${l.version}/${String(n).padStart(4, '0')}.webp`;
// Páginas que se dibujan: las visibles y una a cada lado. Pura.
const lectorCerca = (vis, total) => [...new Set(vis.flatMap(n => [n - 1, n, n + 1]))].filter(n => n >= 1 && n <= total).sort((a, b) => a - b);
let lector = null;

function lectorAtras() {
  if (!lector) return false;
  if ($('.lx-indice.on')) { $('.lx-indice').classList.remove('on'); return true; }
  lectorCerrar();
  return true;
}
function lectorCerrar() {
  if (!lector) return;
  lector.io.disconnect(); removeEventListener('resize', lector.talla); document.removeEventListener('keydown', lector.tecla, true);
  lector.urls.forEach(b => b.close?.());
  $('#lector')?.remove();
  document.body.classList.remove('leyendo');
  lector = null;
  const t = $('#tienda'); if (t) t.inert = false; else tiendaInerte(false);
}
async function openLector(id) {
  if (!Cuenta.sb || !Cuenta.user) return toast('Necesitas conexión para leer.');
  // La fila al día: si se cambió el PDF, las páginas están en otra carpeta.
  const fila = await Cuenta.sb.from('libros').select('*').eq('id', id).maybeSingle().then(x => x, () => ({}));
  if (fila.data) Tienda.libros = Tienda.libros.map(x => (x.id === id ? fila.data : x));
  const l = Tienda.libros.find(x => x.id === id);
  if (!l || !Cuenta.user) return toast('Necesitas conexión para leer.');
  if (!l.version || !l.paginas) return toast('Este libro aún no está disponible.');
  const mio = libroMio(id), total = mio ? l.paginas : Math.min(l.muestra, l.paginas);
  if (!total) return;
  lectorCerrar();
  const marca = `${(Cuenta.perfil || {}).nombre || ''}${Cuenta.codigo ? ` · ${muestraCodigo(Cuenta.codigo)}` : ''}`.trim() || 'Zuka';
  const el = document.createElement('div');
  el.id = 'lector'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `Libro: ${l.titulo}`);
  el.innerHTML = `<header class="lx-bar"><button class="icon-btn" type="button" data-x="cerrar" aria-label="Cerrar el libro">${ICON.x}</button><h1 tabindex="-1">${esc(l.titulo)}</h1>
      <span class="lx-acc">${(l.indice || []).length && mio ? '<button class="btn sm ghost" type="button" data-x="indice">Índice</button>' : ''}<button class="icon-btn" type="button" data-x="menos" aria-label="Alejar">−</button><button class="icon-btn" type="button" data-x="mas" aria-label="Acercar">+</button></span></header>
    <div class="lx-hojas" tabindex="0" aria-label="Páginas">${Array.from({ length: total }, (_, i) => `<div class="lx-hoja" data-n="${i + 1}"><canvas aria-label="Página ${i + 1}" role="img"></canvas></div>`).join('')}
      ${mio ? '' : `<div class="lx-fin"><h2>Hasta aquí la muestra</h2><p>El libro completo tiene ${l.paginas} páginas.${l.curso && !cuentaDeColegio() ? ' Viene en digital al comprar el curso.' : ''}</p><button class="btn main brand" type="button" data-x="comprar">Ver precios</button></div>`}</div>
    <footer class="lx-pie"><label><span class="sr">Ir a la página</span><input type="number" min="1" max="${total}" inputmode="numeric" value="1"></label><span>de ${total}${mio ? '' : ' (muestra)'}</span></footer>
    ${(l.indice || []).length && mio ? `<nav class="lx-indice" aria-label="Índice"><ol>${l.indice.map(x => `<li style="--n:${Math.min(2, x.n || 0)}"><button type="button" data-ir="${x.p}">${esc(x.t)}<small>${x.p}</small></button></li>`).join('')}</ol></nav>` : ''}`;
  document.body.appendChild(el);
  document.body.classList.add('leyendo');
  const t = $('#tienda'); if (t) t.inert = true; else tiendaInerte(true);
  const cont = $('.lx-hojas', el), hojas = [...el.querySelectorAll('.lx-hoja')], input = $('.lx-pie input', el);
  const L = lector = { l, urls: new Map(), pidiendo: new Map(), vis: new Set(), zoom: 1, razon: 1.414, pag: 1 };
  const vivo = () => lector === L;

  // Cada página: se pide una vez, se dibuja al acercarse y se suelta al alejarse (un libro entero no cabe en memoria).
  const baja = n => {
    if (L.urls.has(n)) return Promise.resolve(L.urls.get(n));
    if (!L.pidiendo.has(n)) {
      L.pidiendo.set(n, Cuenta.sb.storage.from('libros').download(lectorRuta(l, n)).then(async ({ data, error }) => {
        if (error || !data) throw error || new Error('pagina');
        const bmp = await createImageBitmap(data);
        if (vivo()) { L.urls.set(n, bmp); L.razon = bmp.height / bmp.width; }
        return bmp;
      }).finally(() => L.pidiendo.delete(n)));
    }
    return L.pidiendo.get(n);
  };
  const dibuja = async n => {
    const h = hojas[n - 1], cv = $('canvas', h);
    if (!h || h.dataset.ok === String(cv.clientWidth)) return;
    let bmp;
    try { bmp = await baja(n); } catch (e) {
      if (vivo() && !$('.lx-mal', h)) {
        h.insertAdjacentHTML('beforeend', '<p class="lx-mal">No se pudo cargar la página. <button class="btn sm ghost" type="button">Reintentar</button></p>');
        $('.lx-mal button', h).onclick = () => { $('.lx-mal', h).remove(); dibuja(n); };
      }
      return;
    }
    if (!vivo() || !lectorCerca([...L.vis], total).includes(n)) return;
    const w = cv.clientWidth, px = Math.min(bmp.width, Math.round(w * Math.min(2, devicePixelRatio || 1)));
    h.style.setProperty('--r', bmp.height / bmp.width);
    cv.width = px; cv.height = Math.round(px * bmp.height / bmp.width);
    const g = cv.getContext('2d');
    g.drawImage(bmp, 0, 0, cv.width, cv.height);
    // Marca de agua en diagonal: se lee, pero no estorba.
    g.save(); g.globalAlpha = .07; g.fillStyle = '#0a1230'; g.font = `600 ${Math.round(px / 30)}px Jost, sans-serif`; g.textAlign = 'center';
    g.translate(cv.width / 2, cv.height / 2); g.rotate(-Math.PI / 6);
    for (let y = -cv.height; y <= cv.height; y += px / 4.5) g.fillText(`${marca}      ${marca}`, 0, y);
    g.restore();
    h.dataset.ok = String(w);
  };
  const ajusta = () => {
    const cerca = new Set(lectorCerca([...L.vis], total));
    cerca.forEach(dibuja);
    hojas.forEach((h, i) => { const n = i + 1; if (h.dataset.ok && !cerca.has(n)) { const c = $('canvas', h); c.width = c.height = 1; delete h.dataset.ok; } });
    [...L.urls.keys()].forEach(n => { if (!cerca.has(n)) { L.urls.get(n).close?.(); L.urls.delete(n); } });
  };
  L.io = new IntersectionObserver(es => {
    es.forEach(e => { const n = +e.target.dataset.n; e.isIntersecting ? L.vis.add(n) : L.vis.delete(n); });
    if (!L.vis.size) return;
    // La página que ocupa el centro de la pantalla.
    const b0 = cont.getBoundingClientRect(), medio = b0.top + b0.height / 2;
    L.pag = [...L.vis].sort((a, b) => { const c = n => { const r = hojas[n - 1].getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - medio); }; return c(a) - c(b); })[0];
    if (document.activeElement !== input) input.value = L.pag;
    if (mio) { S.libros = { ...S.libros, [id]: L.pag }; }
    ajusta();
  }, { root: cont, threshold: [0, .25, .5, .75] });
  const ir = n => { const k = Math.max(1, Math.min(total, n | 0)); hojas[k - 1].scrollIntoView({ block: 'start' }); };
  const zoom = k => {
    const antes = L.pag; L.zoom = Math.max(1, Math.min(2.5, Math.round((L.zoom + k) * 4) / 4));
    cont.style.setProperty('--z', L.zoom); hojas.forEach(h => delete h.dataset.ok); ir(antes); requestAnimationFrame(ajusta);
  };
  L.talla = () => { hojas.forEach(h => delete h.dataset.ok); ajusta(); };
  // Sin guardar, imprimir ni menú contextual sobre las páginas.
  L.tecla = e => {
    if ((e.ctrlKey || e.metaKey) && ['p', 's'].includes(e.key.toLowerCase())) { e.preventDefault(); e.stopPropagation(); toast('Este libro solo se lee en la app.'); }
    if (e.key === 'Escape' && !sheetIsOpen) { e.preventDefault(); e.stopPropagation(); lectorAtras(); }
  };
  document.addEventListener('keydown', L.tecla, true);
  addEventListener('resize', L.talla);
  el.oncontextmenu = e => e.preventDefault();
  el.ondragstart = e => e.preventDefault();
  const X = { cerrar: () => { save(); lectorCerrar(); }, menos: () => zoom(-.25), mas: () => zoom(.25), indice: () => $('.lx-indice', el).classList.toggle('on'), comprar: () => { const va = cursoLibro(l) === 'preuda' ? 'libros' : 'cursos'; lectorCerrar(); openTienda(va); } };
  el.querySelectorAll('[data-x]').forEach(b => { b.onclick = () => X[b.dataset.x](); });
  el.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => { $('.lx-indice', el).classList.remove('on'); ir(+b.dataset.ir); }; });
  input.onchange = () => { ir(+input.value); cont.focus({ preventScroll: true }); };
  hojas.forEach(h => L.io.observe(h));
  if (mio && (S.libros || {})[id] > 1) ir(S.libros[id]);
  $('h1', el).focus({ preventScroll: true });
}
;
//#archivo js/presentacion.js
// Página de presentación en la web (spec 2026-11-20-presentacion; referencia: la portada de Brilliant).
// Quien abre Zuka en el navegador sin tenerla instalada y sin sesión ve primero quiénes somos, con «Iniciar sesión»
// arriba. Va como capa propia (#landing) sobre la app; los botones de cuenta abren la pantalla de entrada (js/cuenta.js).

// ¿Sale? Pura: se prueba en Node.
function presentacionToca({ standalone, user, query = '' }) {
  const q = k => new RegExp(`[?&]${k}(=|&|$)`).test(query);
  if (q('presentacion')) return true;
  if (q('app') || q('entrar') || q('admin') || q('portal')) return false;   // piden la entrada (spec 2026-11-26-entrada-unica)
  return !standalone && !user;
}

// El nombre en letra (pedido del 2026-11-20: sin el cerebro de puntos): barra de la presentación, entrada y barra de
// escritorio. El logo es logoHTML (js/marca.js).
const zukaWord = () => logoHTML();

const pzEsc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const pzLessons = c => (c.units || []).reduce((n, u) => n + ((u.lessons || []).length), 0);

// ---- la portada se juega (spec 2026-11-24-portada-viva): cuentas puras, se prueban en Node ----
// Punto de la rueda: ángulo en grados [0, 360) de un desplazamiento en pantalla (y hacia abajo).
const pzAngulo = (dx, dy) => (Math.atan2(-dy, dx) * 180 / Math.PI + 360) % 360;
// La altura del punto, dibujada hacia la derecha: en x0 vale sen θ y más lejos, lo que valía antes.
function pzOnda(deg, { x0, x1, cy, r, largo = 2.6 }) {
  const t = deg * Math.PI / 180, n = Math.max(24, Math.ceil((x1 - x0) / 7));
  let d = '';
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n;
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(cy - r * Math.sin(t - (x - x0) / (r * largo / Math.PI))).toFixed(1)}`;
  }
  return d;
}
// Reto de la portada: que la altura sea ½. Devuelve el ángulo exacto (30 o 150) si quedó cerca; si no, null.
const pzReto = deg => [30, 150].find(a => Math.abs(deg - a) <= 2.5) ?? null;
const PZ_LADO = 10;   // lado del cuadrado de (a + b)²
const pzArea = a => ({ a, b: PZ_LADO - a, aa: a * a, ab: a * (PZ_LADO - a), bb: (PZ_LADO - a) ** 2 });
// Palanca: 2 kg a 3 pasos contra 3 kg a d pasos. Inclinación en grados (positiva: baja la derecha).
const pzPalanca = d => ({ izq: 2 * 3, der: 3 * d, giro: Math.max(-13, Math.min(13, (3 * d - 6) * 2.2)), ok: 3 * d === 6 });

const PZ_RETO = 'Arrastra el punto hasta que su altura sea <b>½</b>.';
const pzRueda = () => `<div class="pz-stage">
    <svg class="pz-rueda" viewBox="0 0 1440 380" preserveAspectRatio="xMinYMid meet">
      <path class="pz-eje"/><path class="pz-meta"/><text class="pz-meta-t">½</text>
      <path class="pz-onda"/><circle class="pz-aro"/><path class="pz-tri"/><path class="pz-arco"/><path class="pz-guia"/><path class="pz-alto"/>
      <circle class="pz-fin" r="5"/>
      <g class="pz-knob" role="slider" tabindex="0" aria-label="Ángulo del punto en la rueda" aria-valuemin="0" aria-valuemax="359" aria-valuenow="48">
        <circle class="pz-hit" r="40"/><circle class="pz-halo" r="20"/><circle class="pz-bola" r="11"/></g>
    </svg>
    <div class="pz-reto">
      <p class="pz-lee"><i>sen</i> <b>48°</b> = <b>0.74</b></p>
      <p class="pz-reto-t" aria-live="polite">${PZ_RETO}</p>
      <button class="pz-reto-go" type="button" data-pz="prueba" hidden>Pide tu código y sigue gratis</button>
    </div></div>`;

const PZ_AREA = `<svg class="pz-area" viewBox="0 0 320 300">
    <rect class="pz-aa"/><rect class="pz-ab"/><rect class="pz-ab pz-ba"/><rect class="pz-bb"/>
    <text class="pz-t-aa"/><text class="pz-t-ab"/><text class="pz-t-ba"/><text class="pz-t-bb"/>
    <text class="pz-l-a"/><text class="pz-l-b"/><path class="pz-corte"/>
    <g class="pz-knob" role="slider" tabindex="0" aria-label="Dónde se parte el lado del cuadrado" aria-valuemin="1" aria-valuemax="9" aria-valuenow="7">
      <circle class="pz-hit" r="30"/><circle class="pz-bola" r="10"/></g></svg>`;
const PZ_PALANCA = `<svg class="pz-pal" viewBox="0 0 360 250">
    <path class="pz-base" d="M180 148l-26 60h52z"/><path class="pz-suelo" d="M96 208h168"/>
    <g class="pz-viga"><path class="pz-brazo" d="M24 144h312"/>
      ${[-4, -3, -2, -1, 1, 2, 3, 4].map(k => `<path class="pz-marca" d="M${180 + k * 36} 144v9"/>`).join('')}
      <g class="pz-izq" transform="translate(72 144)"><rect x="-19" y="-40" width="38" height="38" rx="9"/><text y="-15">2</text></g>
      <g class="pz-knob pz-der" role="slider" tabindex="0" aria-label="Distancia del peso de 3 kilos al apoyo" aria-valuemin="1" aria-valuemax="4" aria-valuenow="4">
        <rect class="pz-hit" x="-32" y="-64" width="64" height="76"/><rect x="-23" y="-48" width="46" height="46" rx="10"/><text y="-18">3</text></g></g>
    <circle class="pz-pivote" cx="180" cy="145" r="6"/></svg>`;
const PZ_TUTOR = `<div class="pz-agenda" aria-hidden="true"><div class="pz-dias">${['L', 'M', 'M', 'J', 'V'].map((d, i) => `<span${i === 2 ? ' class="on"' : ''}><small>${d}</small>${11 + i}</span>`).join('')}</div>
    <div class="pz-horas">${['2:00 p. m.', '3:00 p. m.', '4:00 p. m.'].map((h, i) => `<span${i === 2 ? ' class="on"' : ''}>${h}</span>`).join('')}</div></div>`;
const PZ_MUNDOS = 12;   // mundos a la vista por curso; los demás se cuentan

// ---- tu camino: del colegio al grado (spec 2026-11-24-portada-aliado) ----
// Cada etapa nombra los cursos que la sirven; el que aún no está publicado sale como «Muy pronto».
const PZ_ETAPAS = [
  { id: 'colegio', name: 'Colegio', h: 'Llega con bases', p: 'Cierra los vacíos desde cero, con la idea antes que la fórmula.', cursos: ['aritmetica', 'algebra', 'trig', 'preicfes'] },
  { id: 'admision', name: 'Admisión', h: 'Presenta el examen sabiendo qué esperar', p: 'Razonamiento lógico y comprensión lectora, explicados paso a paso y con la forma en que se preguntan.', cursos: ['preuda'], mas: [{ t: 'Libros impresos', libros: true }, { t: 'Asesorías' }] },
  { id: 'semestres', name: 'Semestres', h: 'Que las matemáticas no te frenen la carrera', p: 'Temas que siguen el programa de la Universidad de Antioquia y ejercicios para llegar preparado al parcial.', cursos: ['aritmetica', 'algebra', 'trig', 'calc', 'geo'], mas: [{ t: 'Asesorías' }] },
  { id: 'grado', name: 'Grado', h: 'Alguien a quien preguntarle', p: 'Cálculo, Física y Álgebra Lineal, con asesorías virtuales de una hora para cuando una materia se ponga difícil.', cursos: ['int', 'lin', 'fis'], mas: [{ t: 'Asesorías de universidad' }] },
];
const PZ_PARADAS = [.1, .37, .64, .9];
const pzCaminoY = x => .8 - .62 * x - .09 * Math.sin(x * Math.PI * 3);   // altura del camino, 0 arriba y 1 abajo
const pzEtapaEn = x => PZ_PARADAS.reduce((m, p, i) => (Math.abs(p - x) < Math.abs(PZ_PARADAS[m] - x) ? i : m), 0);
const pzCursosDe = (e, visibles, todos) => e.cursos.map(id => ({ c: visibles.find(c => c.id === id) || todos.find(c => c.id === id), listo: visibles.some(c => c.id === id) })).filter(x => x.c);
// Resorte amortiguado (un paso): devuelve [posición, velocidad].
function pzResorte(x, v, meta, dt, k = 170, c = 24) {
  const h = Math.min(dt, .032), a = k * (meta - x) - c * v;
  return [x + (v + a * h) * h, v + a * h];
}
const pzCaminoD = () => Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${(i / 60 * 1000).toFixed(1)} ${(pzCaminoY(i / 60) * 300).toFixed(1)}`).join('');
const PZ_DUDAS = [
  ['En clase lo entiendo, pero en el parcial me bloqueo', 'Mirar no es hacer. Aquí mueves cada idea hasta que puedes reconstruirla sin ayuda, y después la usas en problemas distintos.'],
  ['Me aprendo la fórmula y al mes se me olvida', 'Primero ves de dónde sale. Cuando la idea es tuya, la fórmula se puede volver a armar.'],
  ['No sé por dónde empezar a estudiar', 'Cada curso es un camino desde cero: un mundo después de otro. Abres Zuka y la lección que sigue ya está lista.'],
  ['Me da pena preguntar', 'Te equivocas sin público y pides pistas cuando quieras. Si hace falta, separas una asesoría y lo resuelves con una persona.'],
];
const pzCamino = (cursos, todos) => `<div class="pz-ruta" data-en="1">
      <div class="pz-ruta-map"><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path class="pz-ruta-b" d="${pzCaminoD()}"/><path class="pz-ruta-l" d="${pzCaminoD()}"/></svg>
        <span class="pz-ruta-yo" aria-hidden="true"></span>
        <div role="tablist" aria-label="Etapas">${PZ_ETAPAS.map((e, i) => `<button type="button" role="tab" id="pz-et-${i}" aria-controls="pz-ep-${i}" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}" style="left:${PZ_PARADAS[i] * 100}%;top:${(pzCaminoY(PZ_PARADAS[i]) * 100).toFixed(1)}%"><i></i><span>${e.name}</span></button>`).join('')}</div></div>
      <div class="pz-ruta-txt">${PZ_ETAPAS.map((e, i) => `<div role="tabpanel" id="pz-ep-${i}" aria-labelledby="pz-et-${i}" class="pz-ep${i === 1 ? ' on' : ''}"${i === 1 ? '' : ' inert'}><h3>${e.h}</h3><p>${e.p}</p>
        <ul>${pzCursosDe(e, cursos, todos).map(({ c, listo }) => `<li style="--c:${c.color}"${listo ? '' : ' class="pronto"'}>${pzEsc(c.name)}${listo ? '' : '<small>Muy pronto</small>'}</li>`).join('')}${(e.mas || []).filter(m => PZ_VER.libros || !m.libros).map(m => (!m.si || cursos.some(c => m.si.includes(c.id)) ? `<li>${m.t}</li>` : `<li class="pronto">${m.t}<small>Muy pronto</small></li>`)).join('')}</ul></div>`).join('')}</div></div>`;

// ---- programas (spec 2026-11-24-portada-programas; referencia de estructura: instruimos.com) ----
// Los libros que acompañan a cada curso (el que aún no está publicado sale como «Muy pronto»).
// PZ_VER.libros: la portada anuncia los libros (lámina, tarjeta, sección, pregunta y enlace). Por ahora no (pedido del 2026-12-04).
const PZ_VER = { libros: false };
const PZ_LIBROS = [['preuda', 'Preuniversitario UdeA', '4 libros de razonamiento lógico y comprensión lectora.'], ['preicfes', 'Preicfes Saber 11', '5 libros, uno por cada prueba.']];
// Lo que cada curso es para el estudiante. `tag`: su etiqueta; `meta`: para qué sirve; `trae`: además de las lecciones.
const PZ_PROG = {
  preuda: { color: '#22a652', foto: '<img class="pz-img-udea" src="brand/udea.webp" alt="La biblioteca y la fuente de la Universidad de Antioquia" width="900" height="600" loading="lazy">', tag: 'Admisión', h: 'Entra a la UdeA entendiendo el examen', meta: 'Llega al examen de admisión sabiendo qué se pregunta y cómo razonarlo.', trae: 'Explicaciones interactivas, ejercicios y evaluaciones por mundo' },
  preicfes: { foto: '<img class="pz-img-saber" src="brand/saber11.webp" alt="Una mano rellena con lápiz una hoja de respuestas" width="1200" height="900" loading="lazy">', tag: 'Grado 11', h: 'Las cinco pruebas del Saber 11, una por una', meta: 'Prepara el Saber 11 área por área, con problemas en contexto.', trae: 'Matemáticas, Lectura, Sociales, Ciencias e Inglés' },
};
// Cursos de fundamentación en Ingeniería y Ciencias: van juntos en una lámina y una tarjeta ancha.
const PZ_FUND = ['aritmetica', 'algebra', 'trig', 'calc', 'geo', 'euc', 'int', 'lin', 'fis'], PZ_FUND_N = 'Fundamentación en Ingeniería y Ciencias', PZ_FUND_C = '#5eead4';
const PZ_CORTO = { aritmetica: 'Aritmética', algebra: 'Álgebra', trig: 'Trigo', calc: 'Cálculo', geo: 'Geometría', int: 'Integral', lin: 'Lineal', fis: 'Física' };
const PZ_ORDEN = ['preuda', 'preicfes', 'aritmetica', 'algebra', 'trig'];
// ---- tutorías individuales y fundamentación (pedido del 2026-11-30) ----
const PZ_TUT = [['Uno a uno', 'Una persona solo para ti, en vivo.'], ['Una hora virtual', 'Desde donde estés.'], ['Tú eliges', 'La materia, los temas, el día y la hora.']];
const PZ_TUT_M = ['Preuniversitario UdeA', 'Aritmética', 'Álgebra', 'Trigonometría', 'Geometría', 'Cálculo', 'Física', 'Álgebra Lineal'];
// Áreas del banner de fundamentación: cursos de la app y, al final, los que se anuncian y aún no están (siempre «Muy pronto»).
const PZ_AREAS = [['Matemáticas', ['aritmetica', 'algebra', 'trig', 'geo', 'euc']], ['Cálculo y álgebra lineal', ['calc', 'int', 'lin']], ['Física', ['fis']], ['Estadística', [], ['Estadística']]];
const pzOrdena = cs => [...cs].sort((a, b) => ((PZ_ORDEN.indexOf(a.id) + 1) || 99) - ((PZ_ORDEN.indexOf(b.id) + 1) || 99));
const PZ_TABS = { 'Zuka, tu aliado': 'Inicio', 'Estudia desde cualquier lugar': 'Donde quieras', 'Preuniversitario UdeA': 'UdeA', 'Preicfes Saber 11': 'Saber 11', 'Tutorías individuales': 'Tutorías', 'Fundamentación en Ingeniería y Ciencias': 'Ingeniería', 'Libros con tu curso': 'Libros', 'Zuka para instituciones': 'Colegios' };
// Precio más bajo que se vende hoy, de lo que publica la tienda: { precio, meses } o null (entonces no se muestra nada).
function pzDesdeCurso(productos, id) {
  const ps = (productos || []).filter(p => p.curso === id && p.activo && p.precio != null).sort((a, b) => a.precio - b.precio);
  return ps.length ? { precio: ps[0].precio, meses: ps[0].meses } : null;
}
function pzDesdeArt(arts, tipo) {
  // la hora en grupo se anuncia aparte: el precio de la tarjeta es el de una hora individual
  // «libros»: el paquete de los cuatro, impreso o digital (sueltos no se venden)
  const es = a => (tipo === 'libros' ? ['fisico', 'digital'].includes(a.tipo) && ((a.da || {}).fisicos || (a.da || {}).libros || []).length > 1 : a.tipo === tipo);
  const ps = (arts || []).filter(a => es(a) && a.activo && a.precio != null && (tipo !== 'asesoria' || (a.da.horas === 1 && a.da.horas_tipo === 'general'))).map(a => a.precio);
  return ps.length ? { precio: Math.min(...ps) } : null;
}
const PZ_I = {
  dia: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', hoja: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>', mas: '<path d="M3 5h18v12H3zM8 21h8M12 17v4"/>',
  meta: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', precio: '<path d="M3 12V4h8l10 10-7 7zM7.5 8.5v.01"/>',
  fl: '<path d="M9 5l7 7-7 7"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
const pzI = k => `<svg class="pz-i" viewBox="0 0 24 24" aria-hidden="true">${PZ_I[k]}</svg>`;
const PZ_WA = '<svg class="pz-wa-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.100-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .8.8-2.950-.2-.31A8.200 8.200 0 1 1 12 20.200zm4.700-6.100c-.26-.13-1.520-.75-1.760-.84-.23-.08-.4-.13-.57.13-.17.26-.66.84-.8 1-.15.17-.3.2-.55.07a6.900 6.900 0 0 1-3.450-3c-.26-.45.26-.42.75-1.390.08-.17.04-.31-.02-.44l-.8-1.900c-.2-.5-.42-.43-.57-.44h-.5c-.17 0-.44.06-.67.31-.23.26-.88.86-.88 2.100s.9 2.440 1.030 2.600c.13.17 1.780 2.720 4.310 3.810 1.600.69 2.230.75 3.030.63.49-.07 1.520-.62 1.730-1.220.21-.6.21-1.110.15-1.220-.06-.11-.23-.17-.49-.3z"/></svg>';

// Quiénes somos: tres afiches (entrar, no soltarla, cumplir el sueño). Símbolos: Phosphor Icons 2.1.1, duotono (licencia MIT).
const PZ_SUENOS = [
  { c: '#78e600', h: 'Que entrar a la U no sea un lujo', p: 'Educación de la buena, desde tu celu y a tu ritmo, vivas donde vivas. Y el primer mundo va por cuenta de la casa.',
    d: '<path d="M200,40V224H168V32h24A8,8,0,0,1,200,40Z" opacity="0.2"/><path d="M232,216H208V40a16,16,0,0,0-16-16H64A16,16,0,0,0,48,40V216H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16Zm-40,0H176V40h16ZM64,40h96V216H64Zm80,92a12,12,0,1,1-12-12A12,12,0,0,1,144,132Z"/>' },
  { c: '#ff9d8c', h: 'Que nadie tire la toalla', p: 'A muchos la carrera se les enreda por las mates del primer semestre. Nosotros te ayudamos a llegar bien parado, para que no te toque soltarla.',
    d: '<path d="M200,152l-40,40L96,176,40,136,72.68,70.63,128,56l55.32,14.63L183.6,72H144L98.34,116.29a8,8,0,0,0,1.38,12.42C117.23,139.9,141,139.13,160,120Z" opacity="0.2"/><path d="M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l55.07-55.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41ZM41.53,64,62,74.22,36.43,125.27,16,115.06Zm116,119.13L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm62-57.87-25.52-51L214.47,64,240,115.06Zm-87.75,92.67a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z"/>' },
  { c: '#ffd257', h: 'Que cumplas ese sueño', p: 'Ser la primera de la casa en graduarse, ingeniero, profe, doctora… El sueño lo pones tú. Nosotros le metemos la ficha contigo.',
    d: '<path d="M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z" opacity="0.2"/><path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z"/>' },
];
const PZ_COMO = ['Primero la idea, después la fórmula', 'Juegas en vez de memorizar', 'Pistas cuando te trabas', 'Sin cronómetro ni afán'];

// Clips de la app de verdad (webp animados, sin sonido); `-quieto` es el cuadro fijo, para la pausa y «reducir movimiento».
const PZ_CLIPS = [
  ['explora', 'Ves la idea', 'La lección te la construye paso a paso.', 'Lección: los cuadrados de los lados de un triángulo muestran el teorema de Pitágoras'],
  ['figura', 'La mueves tú', 'Arrastras la figura y la cuenta cambia contigo.', 'Ejercicio: se arrastra la esquina de una foto hasta ampliarla sin deformarla'],
  ['rotula', 'Armas la respuesta', 'Llevas cada ficha a su lugar y compruebas.', 'Ejercicio: se arrastran medidas al lado que le falta a cada triángulo'],
  ['lanza', 'Y hasta juegas', 'Mandas el dron al número que responde.', 'Juego: un dron vuela por una recta hasta el número de la respuesta'],
];

function presentacionHTML(lista, { worlds = {}, install = '', todos = lista } = {}) {
  const cursos = pzOrdena(lista);
  const logo = zukaWord();
  const mascot = pose => (typeof mascotSVG === 'function' ? mascotSVG(pose) : '');
  const art = c => (typeof courseArt === 'function' ? courseArt(c, 'lg') : `<span class="pz-dot" style="background:${c.color}"></span>`);
  const empieza = (cls = '') => `<button class="btn main brand ${cls}" type="button" data-pz="prueba">Pide tu código de prueba</button>`;
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const pasos = '<ol class="pz-pasos"><li><b>Pide tu código</b><span>Por WhatsApp, gratis.</span></li><li><b>Juega el primer mundo</b><span>Y decide con calma.</span></li><li><b>Sigue donde vas</b><span>Tu curso se activa en el mismo código.</span></li></ol>';
  const info = (que, cls = '', txt = '') => `<button class="pz-wa ${cls}" type="button" data-pz="info" data-que="${pzEsc(que)}"${txt ? '' : ` aria-label="Preguntar por WhatsApp sobre ${pzEsc(que || 'Zuka')}"`}>${PZ_WA}${txt}</button>`;
  const precio = k => `<p class="pz-f pz-f-precio" data-pz-precio="${k}" hidden>${pzI('precio')}<span></span></p>`;
  const fila = (i, b, t) => `<p class="pz-f">${pzI(i)}<span><b>${b}</b>${t ? `<br>${t}` : ''}</span></p>`;
  const celu = id => `<span class="pz-celu"><img src="brand/app/${id}.webp" alt="" width="480" height="973" loading="lazy"></span>`;
  const orden = cursos;
  // Tarjeta de servicio: la foto manda; una frase, los datos en un renglón y el precio.
  const tarjeta = ({ color, fig, cls = '', name, tag, frase, datos, pr, ir }) => `<article class="pz-prog ${cls} pz-rev" style="--c:${color}"><div class="pz-prog-art" aria-hidden="true">${fig}</div>
      <div class="pz-prog-txt"><p class="pz-prog-k">${tag}</p><h3>${pzEsc(name)}</h3><p class="pz-prog-f">${frase}</p><p class="pz-prog-d">${datos.map(d => `<span>${d}</span>`).join('')}</p>
        <div class="pz-prog-pie">${pr ? precio(pr) : ''}<span class="pz-prog-b">${ir === 'prueba' ? `<button class="btn sm" type="button" data-pz="prueba">Probar gratis<span class="pz-sr"> ${pzEsc(name)}</span></button>` : ir ? `<button class="btn sm" type="button" data-pz-ir="${ir}">Ver más<span class="pz-sr"> sobre ${pzEsc(name)}</span></button>` : ''}${info(name)}</span></div></div></article>`;
  const fund = PZ_FUND.map(id => cursos.find(c => c.id === id) || todos.find(c => c.id === id)).filter(Boolean), hayFund = cursos.some(c => PZ_FUND.includes(c.id));
  const foto = '<img src="brand/ingenieros.webp" alt="Dos ingenieros resuelven las reacciones de una viga en un tablero" width="1300" height="732" loading="lazy">';
  // Mazo: una carta por curso, una sobre otra; pzMazoVivo las abre bajo el puntero.
  const deCurso = c => (cursos.includes(c) ? `${plural((c.units || []).length, 'mundo', 'mundos')} y ${plural(pzLessons(c), 'lección', 'lecciones')}` : 'Muy pronto');
  const mazo = hayFund ? `<div class="pz-mazo" style="--n:${fund.length}"><div class="pz-cartas">${fund.map((c, i) => `<button type="button" class="pz-carta${cursos.includes(c) ? '' : ' pronto'}" style="--i:${i};--k:${i - (fund.length - 1) / 2};--c:${c.color}" data-pz-ir=".pz-prog-fund" data-n="${pzEsc(c.name)}" data-d="${deCurso(c)}" aria-label="${pzEsc(c.name)}: ${deCurso(c)}">${art(c)}<b>${PZ_CORTO[c.id] || pzEsc(c.name)}</b></button>`).join('')}</div><p class="pz-mazo-t" aria-hidden="true"><b>${pzEsc(fund[0].name)}</b><span>${deCurso(fund[0])}</span></p></div>` : '';
  const tarjetaFund = hayFund ? `<article class="pz-prog pz-prog-fund pz-rev" style="--c:${PZ_FUND_C}"><div class="pz-prog-art" aria-hidden="true">${foto}</div>
      <div class="pz-prog-txt"><p class="pz-prog-k">Primeros semestres</p><h3>${PZ_FUND_N}</h3><p class="pz-prog-f">Cierra los vacíos del colegio y llega preparado a tus parciales.</p>
        <ul class="pz-fcs">${fund.map(c => (cursos.includes(c) ? `<li><button type="button" data-pz="info" data-que="${pzEsc(c.name)}" style="--c:${c.color}">${art(c)}<span><b>${pzEsc(c.name)}</b><small>${plural((c.units || []).length, 'mundo', 'mundos')} y ${plural(pzLessons(c), 'lección', 'lecciones')}</small><small data-pz-precio="curso:${c.id}" hidden><span></span></small></span></button></li>` : `<li class="pronto" style="--c:${c.color}">${art(c)}<span><b>${pzEsc(c.name)}</b><small>Muy pronto</small></span></li>`)).join('')}</ul>
        <div class="pz-prog-pie"><span class="pz-prog-b"><button class="btn sm" type="button" data-pz="prueba">Probar gratis<span class="pz-sr"> ${PZ_FUND_N}</span></button>${info(`los cursos de ${PZ_FUND_N}`)}</span></div></div></article>` : '';
  const progs = orden.filter(c => !PZ_FUND.includes(c.id)).map(c => {
    const p = PZ_PROG[c.id] || { tag: pzEsc(c.level || 'Curso'), meta: pzEsc(c.tagline || ''), trae: 'Explicaciones y ejercicios que se juegan' };
    return tarjeta({ color: p.color || c.color, cls: `pz-prog-${c.id}`, fig: p.foto || (PZ_PROG[c.id] ? celu(c.id) : art(c)), name: c.name, tag: p.tag, frase: p.meta, pr: `curso:${c.id}`, ir: 'prueba',
      datos: [plural((c.units || []).length, 'mundo', 'mundos'), plural(pzLessons(c), 'lección', 'lecciones'), p.trae] });
  }).concat([
    PZ_VER.libros && tarjeta({ color: '#f5c451', cls: 'pz-prog-lib', fig: '<img src="brand/libros-estudiantes.webp" alt="Dos estudiantes leen el libro PreICFES de Zuka" width="1400" height="788" loading="lazy">', name: 'Libros con tu curso', tag: 'Digitales incluidos', pr: '', ir: '#pz-libros', frase: 'Los del Preuniversitario UdeA y el Preicfes vienen con el curso. En papel, bajo pedido.', datos: ['UdeA: 4 libros', 'Preicfes: 5 libros'] }),
    tarjeta({ color: '#ff8a7a', cls: 'pz-prog-ase', fig: PZ_TUTOR, name: 'Tutorías individuales', tag: 'Por horas', pr: 'art:asesoria', ir: '#pz-tutorias', frase: 'Resuelve uno a uno lo que se te puso difícil.', datos: ['Una hora virtual', 'Tú eliges los temas, el día y la hora'] }),
    tarjetaFund,
    `<article class="pz-prog-inst pz-rev"><div><p class="pz-prog-k">Colegios e instituciones</p><h3>Zuka para todo tu colegio</h3><p class="pz-prog-f">Cupos para tus estudiantes, un portal para ver cómo van y capacitación para tu equipo.</p><span class="pz-prog-b"><a class="btn sm" href="instituciones/">Cotizar</a><button class="btn sm ghost" type="button" data-pz-ir="#pz-inst">Ver precios</button></span></div>${pzInstMini()}</article>`,
  ]).filter(Boolean).join('');
  const tutorias = `<section class="pz-franja pz-tutorias" id="pz-tutorias"><div class="pz-in pz-tut-g">
      <div class="pz-tut-txt pz-rev"><p class="pz-somos-k">Tutorías individuales</p><h2>Una persona para lo que <em>se te puso difícil</em></h2>
        <p class="pz-lead">Asesorías virtuales uno a uno: llegas con tu duda y la resuelven contigo, paso a paso.</p>
        <ul class="pz-tut-l">${PZ_TUT.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ul>
        <p class="pz-tut-m">${PZ_TUT_M.map(m => `<span>${m}</span>`).join('')}</p>
        ${precio('art:asesoria')}
        <div class="pz-ctas"><button class="btn main" type="button" data-pz="info" data-que="las tutorías individuales">Separar mi tutoría</button></div></div>
      <div class="pz-tut-fotos pz-rev"><img src="brand/tutoria-profesora.webp" alt="Una tutora de Zuka explica derivadas en una sesión virtual" width="1400" height="788" loading="lazy"><img src="brand/tutoria-profe.webp" alt="Un tutor de Zuka explica derivadas con su tableta" width="1400" height="788" loading="lazy"></div></div></section>`;
  const cursoFund = id => { const c = cursos.find(x => x.id === id) || todos.find(x => x.id === id); return c ? { c, listo: cursos.includes(c) } : null; };
  const fundamentos = hayFund ? `<section class="pz-sec pz-in pz-fund" id="pz-fundamentacion">
      <header class="pz-head pz-rev"><h2>Fundamentación en <em>Ciencias e Ingeniería</em></h2><p>Matemáticas, cálculo y física desde cero, para llegar preparado a la carrera y a los parciales. Estadística, muy pronto.</p></header>
      <div class="pz-fa pz-rev">${PZ_AREAS.map(([area, ids, extra = []]) => `<article><h3>${area}</h3><ul>${ids.map(cursoFund).filter(Boolean).map(({ c, listo }) => `<li${listo ? '' : ' class="pz-fa-pronto"'}>${art(c)}<span><b>${pzEsc(c.name)}</b><small>${listo ? `${plural(pzLessons(c), 'lección', 'lecciones')}` : 'Muy pronto'}</small></span></li>`).join('')}${extra.map(n => `<li class="pz-fa-pronto"><span class="pz-fa-i" aria-hidden="true">σ</span><span><b>${n}</b><small>Muy pronto</small></span></li>`).join('')}</ul></article>`).join('')}</div>
      <div class="pz-ctas pz-fa-ctas pz-rev"><button class="btn main" type="button" data-pz="info" data-que="los cursos de fundamentación en Ciencias e Ingeniería">Quiero inscribirme</button><button class="btn ghost" type="button" data-pz="prueba">Probar gratis</button></div>
    </section>` : '';
  const prontos = todos.filter(c => !cursos.some(x => x.id === c.id) && !(hayFund && PZ_FUND.includes(c.id)));
  // Carrusel: la promesa con la foto, un programa por lámina y los libros. `data-c`: el color de la franja.
  const lamina = (c, name, cuerpo, fig, cls = '') => ({
    tab: pzEsc(PZ_TABS[name] || name),
    html: `<div class="pz-lamina ${cls}" data-c="${c}" role="group" aria-roledescription="lámina" aria-label="${pzEsc(name)}">
      <div class="pz-in pz-lam-in"><div class="pz-lam-txt">${cuerpo}</div><div class="pz-lam-fig">${fig}</div></div></div>`,
  });
  const mancha = f => `<div class="pz-mancha" data-inclina="7" aria-hidden="true">${f}</div>`;
  const laminas = [
    lamina('#78e600', 'Zuka, tu aliado', `<h1>Tu aliado para <em>entrar</em> a la universidad y <em>terminarla</em></h1><p class="pz-lead">${PZ_VER.libros ? 'Cursos que se juegan, libros y asesorías' : 'Cursos que se juegan y asesorías'} para preparar la admisión y sacar adelante las matemáticas de la carrera.</p>
      <div class="pz-ctas">${empieza()}<button class="btn ghost" type="button" data-pz-ir="#pz-programas">Ver programas</button></div>`, '<div class="pz-mancha pz-foto" data-inclina="5"><img src="brand/estudiantes.webp" alt="Cuatro estudiantes universitarios conversan en el campus" width="1200" height="885" fetchpriority="high"></div>', 'pz-lam-foto'),
    lamina('#fdeee0', 'Estudia desde cualquier lugar', `<h2>Estudia desde cualquier lugar, <em>a tu ritmo</em></h2><p class="pz-lead">Desde tu celular, computador o tablet. Entras con el mismo código y tu avance te sigue.</p>
      <div class="pz-ctas">${empieza()}<button class="btn ghost" type="button" data-pz-ir="#pz-dudas">Cómo funciona</button></div>`, `<div class="pz-disp"><img class="pz-disp-f" src="brand/dispositivos.webp" alt="Una estudiante sonríe con su computador en un parque" width="1072" height="694" loading="lazy">
      <div class="pz-equipos" role="img" aria-label="La app Zuka en un celular, un computador y una tablet"><span class="pz-eq-cel"><img src="brand/app/preuda.webp" alt="" width="480" height="973" loading="lazy"></span><span class="pz-eq-pc"><img src="brand/app/computador.webp" alt="" width="880" height="550" loading="lazy"><i></i></span><span class="pz-eq-tab"><img src="brand/app/tablet.webp" alt="" width="480" height="662" loading="lazy"></span></div></div>`, 'pz-lam-disp'),
    // Un programa por lámina, también el que sigue en borrador (2026-11-27: el Preicfes): ese dice que abre pronto y no ofrece la prueba.
    ...pzOrdena(todos).filter(c => PZ_PROG[c.id]).map(c => { const abre = cursos.some(x => x.id === c.id); return lamina(PZ_PROG[c.id].color || c.color, c.name, `<p class="pz-lam-k">${pzEsc(c.name)}</p><h2>${PZ_PROG[c.id].h}</h2><p class="pz-lead">${plural((c.units || []).length, 'mundo', 'mundos')} y ${plural(pzLessons(c), 'lección', 'lecciones')}, a tu ritmo. ${abre ? 'El primer mundo es gratis con un código de prueba.' : 'Abre muy pronto: escríbenos y te avisamos.'}</p>
      <div class="pz-ctas"><button class="btn main brand" type="button" data-pz="info" data-que="${pzEsc(c.name)}">Quiero inscribirme</button>${abre ? '<button class="btn ghost" type="button" data-pz="prueba">Probar gratis</button>' : ''}</div>`, PZ_PROG[c.id].foto ? `<div class="pz-mancha pz-foto pz-foto-ing" data-inclina="5">${PZ_PROG[c.id].foto}</div>` : mancha(celu(c.id))); }),
    lamina('#ffd6c9', 'Tutorías individuales', `<p class="pz-lam-k">Tutorías individuales</p><h2>Alguien que te explica <em>solo a ti</em></h2><p class="pz-lead">Asesorías virtuales de una hora, uno a uno. Tú eliges la materia, los temas, el día y la hora.</p>
      <div class="pz-ctas"><button class="btn main brand" type="button" data-pz="info" data-que="las tutorías individuales">Quiero una tutoría</button><button class="btn ghost" type="button" data-pz-ir="#pz-tutorias">Ver cómo son</button></div>`, '<div class="pz-mancha pz-foto" data-inclina="5"><img src="brand/tutoria-profe.webp" alt="Un tutor de Zuka explica derivadas en una sesión virtual" width="1400" height="788" loading="lazy"></div>', 'pz-lam-lado pz-lam-tutor'),
    ...(hayFund ? [lamina(PZ_FUND_C, PZ_FUND_N, `<p class="pz-lam-k">Primeros semestres</p><h2>Fundamentación en Ingeniería y Ciencias</h2><p class="pz-lead">Matemáticas, cálculo y física desde cero y a tu ritmo. Estadística, muy pronto.</p>${mazo}
      <div class="pz-ctas"><button class="btn main brand" type="button" data-pz="info" data-que="los cursos de ${PZ_FUND_N}">Quiero inscribirme</button><button class="btn ghost" type="button" data-pz-ir="#pz-fundamentacion">Ver los cursos</button></div>`, `<div class="pz-mancha pz-foto pz-foto-ing" data-inclina="5">${foto}</div>`, 'pz-lam-fund')] : []),
    PZ_VER.libros && lamina('#f5e6c0', 'Libros con tu curso', `<p class="pz-lam-k">Preuniversitario UdeA y Preicfes</p><h2>Tus libros vienen <em>con el curso</em></h2><p class="pz-lead">Se incluyen en digital cuando compras el curso. ¿Los prefieres en papel? Pídelos impresos.</p>
      <div class="pz-ctas"><button class="btn main brand" type="button" data-pz="info" data-que="los libros impresos">Pedir impresos</button><button class="btn ghost" type="button" data-pz-ir="#pz-libros">Conocerlos</button></div>`, '<div class="pz-mancha pz-foto" data-inclina="5"><img src="brand/libros-estudiantes.webp" alt="Dos estudiantes leen el libro PreICFES de Zuka en una biblioteca" width="1400" height="788" loading="lazy"></div>', 'pz-lam-lado pz-lam-libros'),
    lamina('#bfe3ff', 'Zuka para instituciones', `<p class="pz-lam-k">Colegios e instituciones</p><h2>Zuka para todo tu colegio</h2><p class="pz-lead">Cupos para tus estudiantes, un portal donde ves cómo va cada uno y capacitación para tu equipo.</p>
      <div class="pz-ctas"><a class="btn main brand" href="instituciones/">Cotizar</a><button class="btn ghost" type="button" data-pz-ir="#pz-inst">Ver precios</button></div>`, `<div class="pz-mini" data-inclina="8">${pzInstMini()}</div>`, 'pz-lam-inst'),
  ].filter(Boolean);
  const menu = [['#pz-programas', 'Programas'], ['#pz-tutorias', 'Tutorías'], ['#pz-somos', 'Quiénes somos'], ['#pz-ruta', 'Tu camino'], ['#pz-como', 'Cómo se aprende'], ['#pz-inst', 'Instituciones'], ['#pz-dudas', 'Preguntas']];
  return `<header class="pz-bar"><div class="pz-in"><span class="pz-logo">${logo}</span>
      <nav class="pz-nav" id="pz-nav" aria-label="Secciones">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
      <span class="pz-bar-acts"><button class="pz-plat" type="button" data-pz="login"><span class="pz-larga">Plataforma virtual</span><span class="pz-corta">Entrar</span>${pzI('fl')}</button>
      <button class="pz-menu" type="button" aria-label="Menú" aria-expanded="false" aria-controls="pz-nav">${pzI('menu')}</button></span></div></header>
    <main class="pz-main">
    <section class="pz-hero pz-tinta" aria-roledescription="carrusel" aria-label="Programas destacados">
      <div class="pz-pista">${laminas.map(l => l.html).join('')}</div>
      <div class="pz-in pz-controles" role="group" aria-label="Navegación del carrusel">
        <div class="pz-puntos">${laminas.map(({ tab }, i) => `<button type="button" class="pz-pto" aria-label="${tab}, lámina ${i + 1} de ${laminas.length}"${i ? '' : ' aria-current="true"'}>${tab}</button>`).join('')}</div>
        <select class="pz-selector" aria-label="Elegir lámina">${laminas.map(({ tab }, i) => `<option value="${i}">${tab}</option>`).join('')}</select>
        <div class="pz-transporte">
          <button class="pz-pausa" type="button" aria-label="Pausar el carrusel"></button>
          <button class="pz-fl pz-ant" type="button" aria-label="Lámina anterior">${pzI('fl')}</button>
          <button class="pz-fl pz-sig" type="button" aria-label="Lámina siguiente">${pzI('fl')}</button>
        </div>
      </div>
    </section>
    <section class="pz-sec pz-in pz-programas" id="pz-programas">
      <header class="pz-head pz-rev"><h2>Elige por dónde <em>empiezas</em></h2><p>${PZ_VER.libros ? 'Cursos, libros, asesorías' : 'Cursos, asesorías'} y un plan para colegios.</p><div class="pz-carril-ctl" aria-label="Ver más programas"><button class="pz-fl pz-ant" type="button" data-carril="-1" aria-label="Programas anteriores">${pzI('fl')}</button><button class="pz-fl pz-sig" type="button" data-carril="1" aria-label="Más programas">${pzI('fl')}</button></div></header>
      <div class="pz-progs" data-carril-de="programas">${progs}</div>
      ${prontos.length ? `<p class="pz-prontos"><b>Muy pronto</b>${prontos.map(c => `<span style="--c:${c.color}">${pzEsc(c.name)}</span>`).join('')}</p>` : ''}
    </section>
    ${tutorias}
    ${fundamentos}
    <section class="pz-franja pz-azul" id="pz-somos"><div class="pz-in">
      <div class="pz-somos-top pz-rev"><div class="pz-somos-txt"><p class="pz-somos-k">Quiénes somos</p>
        <h2>Acá nadie se queda <em>por fuera</em></h2>
        <p class="pz-lead">Somos Zuka, una app hecha en Colombia. Creemos que estudiar con calidad no debería depender de la plata ni del barrio. Por eso te acompañamos a entrar a la U, a quedarte en ella y a salir con el cartón en la mano.</p></div>
        <div class="pz-somos-m" data-inclina="10"><p class="pz-globo">¿Malo para las mates? <b>¡Qué va!</b> De pronto nadie te las había explicado bien.</p><span aria-hidden="true">${mascot('cheer')}</span></div></div>
      <div class="pz-tres">${PZ_SUENOS.map(s => `<article class="pz-rev" style="--c:${s.c}"><svg viewBox="0 0 256 256" aria-hidden="true">${s.d}</svg><h3>${s.h}</h3><p>${s.p}</p></article>`).join('')}</div>
      <div class="pz-somos-como pz-rev"><h3>¿Y cómo? Sin enredos:</h3><ul>${PZ_COMO.map(t => `<li>${t}</li>`).join('')}</ul></div>
      </div>
    </section>
    <section class="pz-sec pz-in" id="pz-ruta">
      <header class="pz-head pz-rev"><h2>Contigo del colegio al grado</h2><p>Recorre el camino y mira qué tienes en cada etapa.</p></header>
      <div class="pz-rev">${pzCamino(cursos, todos)}</div>
    </section>
    <section class="pz-sec pz-in pz-pasa">
      <h2 class="pz-rev">¿Te ha pasado?</h2>
      <ul class="pz-quejas pz-rev">${PZ_DUDAS.map(([q, r], i) => `<li${i ? '' : ' class="on"'}><button type="button" aria-expanded="${!i}" aria-controls="pz-q-${i}">«${q}»</button><div class="pz-resp" id="pz-q-${i}"><p>${r}</p></div></li>`).join('')}</ul>
    </section>
    <section class="pz-sec pz-in" id="pz-como">
      <header class="pz-head pz-rev"><h2>Cómo se aprende en Zuka</h2>
        <p>Así se ve una lección por dentro: primero la idea, después la fórmula, y siempre con las manos.</p></header>
      <div class="pz-clips-caja pz-rev"><ul class="pz-clips">${PZ_CLIPS.map(([id, h, p, alt]) => `<li><span class="pz-clip"><picture><source media="(prefers-reduced-motion: reduce)" srcset="brand/clips/${id}-quieto.webp"><img src="brand/clips/${id}.webp" data-clip="${id}" alt="${alt}" width="320" height="622" loading="lazy"></picture></span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
        <button class="pz-clips-p" type="button" aria-pressed="false">Pausar los videos</button></div>
    </section>
    ${pzInstHTML(cursos)}
    ${PZ_VER.libros ? `<section class="pz-sec pz-in pz-libros" id="pz-libros">
      <figure class="pz-libros-foto pz-rev"><img src="brand/libros-estudiantes.webp" alt="Dos estudiantes leen juntos el libro PreICFES de Zuka en una biblioteca" width="1400" height="788" loading="lazy"></figure>
      <div class="pz-libros-txt pz-rev"><h2>Tus libros vienen <em>con el curso</em></h2>
        <p>Al comprar el Preuniversitario UdeA o el Preicfes, sus libros se incluyen en digital para leerlos en la app. ¿Los prefieres en papel? También puedes pedirlos impresos.</p>
        <ul class="pz-libros-dos">${PZ_LIBROS.map(([id, n, t]) => `<li><b>${n}${cursos.some(c => c.id === id) ? '' : '<small>Muy pronto</small>'}</b><span>${t}</span></li>`).join('')}</ul>
        <div class="pz-ctas"><button class="btn main" type="button" data-pz="info" data-que="los libros impresos">Pedir impresos</button><button class="btn ghost" type="button" data-pz-ir="#pz-programas">Ver cursos</button></div></div>
    </section>` : ''}
    <section class="pz-sec pz-in pz-dudas" id="pz-dudas">
      <h2 class="pz-rev">Preguntas frecuentes</h2>
      <div class="pz-faq pz-rev">
        <details open><summary>¿Qué puedo hacer gratis?</summary><p>El primer mundo del curso, con un código de prueba que pides por WhatsApp. Para seguir, compras el curso y se activa en tu mismo código.</p></details>
        ${PZ_VER.libros ? '<details><summary>¿Los libros vienen con el curso?</summary><p>Sí. Los libros del Preuniversitario UdeA y del Preicfes se incluyen en digital cuando compras el curso. Si además los quieres impresos, pídelos por WhatsApp.</p></details>' : ''}
        <details><summary>¿Hay tutorías individuales?</summary><p>Sí. Son virtuales, uno a uno y de una hora: eliges la materia, los temas, el día y la hora.</p></details>
        <details><summary>¿Necesito saber mucho para empezar?</summary><p>No. Los cursos empiezan desde cero, y casi todos los ejercicios traen una pista.</p></details>
        <details><summary>¿Sirve en el celular y en el computador?</summary><p>Sí. Funciona en el navegador de los dos y también se instala como una app, sin pasar por la tienda.</p>${install}</details>
        <details><summary>¿Cómo entro y qué pasa con mi avance?</summary><p>Escribes tu código y listo. Con ese mismo código entras siempre y conservas tu avance.</p></details>
      </div>
    </section>
    <section class="pz-final pz-tinta"><div class="pz-in"><div class="pz-final-art" data-inclina="16">${mascot('cheer')}</div>
      <div class="pz-final-txt"><h2>¿Qué estás esperando?</h2><p class="pz-lead">La universidad empieza hoy, y el primer mundo es gratis.</p>${pasos}
      <div class="pz-ctas">${empieza()}<button class="btn ghost" type="button" data-pz="login">Ya tengo código</button></div></div></div></section>
    </main>
    <footer class="pz-foot"><div class="pz-in"><div class="pz-foot-m"><span class="pz-logo">${logo}</span><small>Potencia tu mente</small></div>
      <nav aria-label="Programas"><b>Programas</b>${orden.map(c => `<a href="#pz-programas">${pzEsc(c.name)}</a>`).join('')}${PZ_VER.libros ? '<a href="#pz-libros">Libros</a>' : ''}<a href="#pz-tutorias">Tutorías individuales</a></nav>
      <nav aria-label="Zuka"><b>Zuka</b>${menu.slice(2).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
      <div class="pz-foot-c"><b>Escríbenos</b>${info('', 'con', 'WhatsApp')}<button type="button" data-pz="login">Entrar a la plataforma</button></div>
      <small class="pz-foot-c2">© 2026 Zuka</small></div></footer>
    ${info('', 'pz-flota')}`;
}
// ---- instituciones (spec 2026-11-25-instituciones): qué trae y cuánto cuesta, con el precio en vivo ----
const PZ_INST = [['cupos', 'Tú registras', 'Pegas la lista de Excel y cada estudiante queda con su código.'], ['ve', 'Ves cómo van', 'Quién estudia, cuánto, qué domina y quién necesita una mano.'], ['meta', 'Pones metas', 'Un mundo o unas lecciones, con fecha, para cada grupo.'], ['docente', 'Invitas a tus docentes', 'Cada uno ve solo sus grupos.'], ['capacita', 'Te capacitamos', 'Enseñamos a tu equipo a usar la plataforma.']];
const PZ_INST_I = { capacita: '<path d="M3 5h18v11H3zM8 20h8M12 16v4M8.500 10.500l2.500 2.500 4.500-5"/>', cupos: '<path d="M4 7h10M4 12h7M4 17h5M16 13v8M12 17h8"/>', ve: '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>', meta: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/>', docente: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500s6.500 2 6.500 5.500M17 6v8M13.500 10H21"/>' };
// Un portal en pequeño (datos de ejemplo).
const pzInstMini = () => `<div class="pz-ip" role="img" aria-label="Ejemplo del portal: cupos usados, actividad de la semana y avance por grupo"><p class="pz-ip-t"><b>Tu institución</b><small>Ejemplo</small></p><div class="pz-ip-k"><span class="pz-ip-a"><b>84</b><small>de 100 cupos</small></span><div class="pz-ip-b">${[38, 62, 50, 88, 74, 30, 22].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div></div>${[['11A', 72], ['11B', 54], ['10A', 38]].map(([g, p]) => `<p class="pz-ip-g"><span>${g}</span><i style="--p:${p}%"></i><b>${p} %</b></p>`).join('')}</div>`;
function pzInstHTML(todos) {
  // Lo que viene dentro de otro curso (Aritmética en Álgebra) no se cotiza aparte.
  const cursos = typeof cursoQueSeCompra === 'function' ? todos.filter(c => cursoQueSeCompra(c.id, Cuenta.productos) === c.id) : todos;
  return `<section class="pz-sec pz-in pz-inst" id="pz-inst"><header class="pz-head pz-rev"><h2>Para colegios e instituciones</h2><p>Compra cupos para tus estudiantes y administra todo desde un portal. Mueve la barra y mira el precio.</p></header>
    <div class="pz-inst-g pz-rev"><div class="pz-inst-c"><p class="pz-inst-n"><output>60</output> estudiantes</p><input class="pz-inst-r" type="range" min="0" max="100" value="36" aria-label="Número de estudiantes">
        <div class="pz-inst-cs" role="group" aria-label="Cursos">${cursos.map((c, i) => `<button type="button" data-ic="${c.id}" aria-pressed="${!i}" style="--c:${c.color}">${pzEsc(c.name)}</button>`).join('')}</div>
        <div class="pz-inst-cs" role="group" aria-label="Duración"><button type="button" data-im="6" aria-pressed="true">6 meses</button><button type="button" data-im="12" aria-pressed="false">1 año</button></div>
        <div class="pz-inst-p" aria-live="polite"></div><div class="pz-ctas"><a class="btn main brand pz-inst-go" href="instituciones/">Pedir cotización</a><a class="btn ghost" href="?portal">Entrar al portal</a></div></div>
      <div class="pz-inst-v">${pzInstMini()}<ul>${PZ_INST.map(([k, h, p]) => `<li><svg class="pz-i" viewBox="0 0 24 24" aria-hidden="true">${PZ_INST_I[k]}</svg><span><b>${h}</b>${p}</span></li>`).join('')}</ul></div></div>
    <div class="pz-capa pz-rev"><div><h3>Capacitación en la plataforma</h3><p>Formamos a tus docentes y gestores para registrar estudiantes, leer los reportes, poner metas y asignar simulacros.</p></div><button class="btn main" type="button" data-pz="info" data-que="la capacitación para instituciones en el uso de la plataforma">Pedir capacitación</button></div></section>`;
}
// La barra va de 10 a 1000 estudiantes sin ser lineal: los números chicos tienen más sitio.
const pzInstN = v => { const n = 10 * Math.pow(100, v / 100); return n < 50 ? Math.round(n) : n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10; };
function pzInstVivo(el) {
  const s = el.querySelector('.pz-inst'), r = s?.querySelector('.pz-inst-r');
  if (!s) return;
  s.pinta = () => {
    const n = pzInstN(+r.value), cs = [...s.querySelectorAll('[data-ic][aria-pressed="true"]')].map(b => b.dataset.ic), meses = +s.querySelector('[data-im][aria-pressed="true"]').dataset.im, conf = instConf(Cuenta.ajustes.inst_precios);
    const p = instPrecio({ n, meses, cursos: cs }, Cuenta.productos, conf), sig = instSiguiente(n, conf), nom = id => pzEsc((COURSES.find(c => c.id === id) || {}).name || id);
    s.querySelector('output').textContent = n; r.setAttribute('aria-valuetext', `${n} estudiantes`);
    s.querySelector('.pz-inst-p').innerHTML = !cs.length ? '<p>Elige al menos un curso.</p>' : `${p.unitario ? `<p class="pz-inst-u"><b>${cop(p.unitario)}</b> por estudiante${p.descuento ? ` <em class="pz-inst-d">−${p.descuento} %</em>` : ''}</p><p>${cop(p.total)} en total por ${meses === 12 ? 'un año' : '6 meses'}.</p>` : '<p class="pz-inst-u"><b>Se cotiza</b></p>'}${p.unitario && p.sinPrecio.length ? `<p>${p.sinPrecio.map(nom).join(', ')} se cotiza aparte.</p>` : ''}${p.unitario && sig ? `<p>Desde ${sig[0]} estudiantes, ${sig[1]} % de descuento.</p>` : ''}`;
    s.querySelector('.pz-inst-go').href = `instituciones/?n=${n}&m=${meses}&c=${cs.join(',')}#cotizar`;
  };
  r.oninput = s.pinta;
  s.querySelectorAll('[data-ic]').forEach(b => { b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); s.pinta(); }; });
  s.querySelectorAll('[data-im]').forEach(b => { b.onclick = () => { s.querySelectorAll('[data-im]').forEach(x => x.setAttribute('aria-pressed', x === b)); s.pinta(); }; });
  s.pinta();
}
// Precios de la tienda: se escriben al llegar, sin volver a dibujar la página.
function pzPrecios(el, productos, arts) {
  el.querySelectorAll('[data-pz-precio]').forEach(p => {
    const [k, v] = p.dataset.pzPrecio.split(':'), d = k === 'curso' ? pzDesdeCurso(productos, v) : pzDesdeArt(arts, v);
    p.hidden = !d;
    if (d) p.querySelector('span').innerHTML = `Desde <b>${cop(d.precio)}</b>${d.meses ? ` por ${mesesTexto(d.meses)}` : v === 'asesoria' ? ' la hora' : ' los 4 libros'}`;
  });
}

// ---- dibujos que se mueven ----
// Arrastre directo (dedo, ratón) y flechas del teclado sobre una pieza `role="slider"`.
function pzArrastra(svg, knob, { mueve, tecla, suelta = () => {} }) {
  const punto = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  let id = null;
  knob.addEventListener('pointerdown', e => {
    if (id !== null || e.button) return;
    id = e.pointerId; knob.setPointerCapture(id); knob.classList.add('held'); mueve(punto(e));
  });
  knob.addEventListener('touchstart', e => e.preventDefault(), { passive: false });   // el dedo arrastra, no desplaza
  knob.addEventListener('pointermove', e => { if (e.pointerId === id) mueve(punto(e)); });
  const fin = e => { if (e.pointerId !== id) return; id = null; knob.classList.remove('held'); suelta(); };
  knob.addEventListener('pointerup', fin); knob.addEventListener('pointercancel', fin);
  knob.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); tecla(d); }
  });
}
// ---- lo que responde al puntero (solo ratón; con «reducir movimiento», nada) ----
function pzPuntero(el) {
  const cosas = [];   // { paso(dt) → ¿sigue en marcha? }
  let raf = 0, antes = 0;
  const bucle = t => {
    raf = 0;
    if (!el.isConnected) return;
    const dt = antes ? (t - antes) / 1000 : .016; antes = t;
    if (cosas.map(c => c.paso(dt)).some(Boolean)) raf = requestAnimationFrame(bucle); else antes = 0;
  };
  const anda = () => { if (!raf) raf = requestAnimationFrame(bucle); };
  // Dos números que persiguen su meta con un resorte y se pintan.
  const sigue = (pinta, k, c) => {
    const s = { x: 0, y: 0, vx: 0, vy: 0, mx: 0, my: 0, paso(dt) {
      [s.x, s.vx] = pzResorte(s.x, s.vx, s.mx, dt, k, c); [s.y, s.vy] = pzResorte(s.y, s.vy, s.my, dt, k, c);
      const vivo = Math.abs(s.mx - s.x) + Math.abs(s.my - s.y) + (Math.abs(s.vx) + Math.abs(s.vy)) * .1 > .02;
      if (!vivo) { s.x = s.mx; s.y = s.my; s.vx = s.vy = 0; }
      pinta(s.x, s.y); return vivo;
    } };
    cosas.push(s); return s;
  };
  const rel = (e, caja) => { const r = caja.getBoundingClientRect(); return [(e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5, r]; };
  // Botones principales: se dejan atraer un poco.
  el.querySelectorAll('.pz-main .btn.brand').forEach(b => {
    const s = sigue((x, y) => { b.style.translate = x || y ? `${x.toFixed(2)}px ${y.toFixed(2)}px` : ''; }, 220, 18);
    b.addEventListener('pointermove', e => { const [x, y] = rel(e, b); s.mx = x * 14; s.my = y * 10; anda(); });
    b.addEventListener('pointerleave', () => { s.mx = s.my = 0; anda(); });
  });
  // Piezas que se inclinan hacia el puntero en 3D (libros, mancuerna, personaje).
  el.querySelectorAll('[data-inclina]').forEach(d => {
    const g = +d.dataset.inclina, zona = d.closest('.pz-demo, .pz-final, .pz-libros, .pz-prog, .pz-lamina, .pz-somos-top') || d;
    const s = sigue((x, y) => { d.style.setProperty('--rx', `${y.toFixed(2)}deg`); d.style.setProperty('--ry', `${x.toFixed(2)}deg`); }, 120, 16);
    zona.addEventListener('pointermove', e => { const [x, y] = rel(e, zona); s.mx = x * 2 * g; s.my = -y * 2 * g; anda(); });
    zona.addEventListener('pointerleave', () => { s.mx = s.my = 0; anda(); });
  });
  // Luz que sigue al puntero en las tarjetas.
  el.querySelectorAll('.pz-demo, .pz-panel, .pz-ruta, .pz-prog').forEach(d => {
    d.classList.add('pz-luz');
    d.addEventListener('pointermove', e => { const [x, y] = rel(e, d); d.style.setProperty('--mx', `${((x + .5) * 100).toFixed(1)}%`); d.style.setProperty('--my', `${((y + .5) * 100).toFixed(1)}%`); });
  });
}
// El camino: el punto sigue al puntero (o al dedo) y se queda en la etapa elegida.
function pzCaminoVivo(el, quieto) {
  const ruta = el.querySelector('.pz-ruta'), map = ruta.querySelector('.pz-ruta-map'), yo = ruta.querySelector('.pz-ruta-yo'), luz = ruta.querySelector('.pz-ruta-l');
  const tabs = [...ruta.querySelectorAll('[role="tab"]')], eps = [...ruta.querySelectorAll('.pz-ep')];
  let x = PZ_PARADAS[1], v = 0, meta = x, sel = 1, raf = 0, t0 = 0;
  const pinta = () => {
    yo.style.left = `${x * 100}%`; yo.style.top = `${pzCaminoY(x) * 100}%`;
    luz.style.clipPath = `inset(0 ${(1 - x) * 100}% 0 0)`;
  };
  const bucle = t => {
    raf = 0;
    if (!el.isConnected) return;
    const dt = t0 ? (t - t0) / 1000 : .016; t0 = t;
    [x, v] = pzResorte(x, v, meta, dt, 150, 21);
    if (Math.abs(meta - x) < .0005 && Math.abs(v) < .002) { x = meta; v = t0 = 0; } else raf = requestAnimationFrame(bucle);
    pinta();
  };
  const va = m => { meta = Math.max(.02, Math.min(.98, m)); if (quieto) { x = meta; pinta(); } else if (!raf) raf = requestAnimationFrame(bucle); };
  const elige = (i, foco) => {
    if (i !== sel) {
      sel = i;
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      eps.forEach((d, k) => { d.classList.toggle('on', k === i); d.inert = k !== i; });
    }
    if (foco) tabs[i].focus();
  };
  const mueve = e => { const r = map.getBoundingClientRect(), m = (e.clientX - r.left) / r.width; va(m); elige(pzEtapaEn(m)); };
  // con el dedo, solo tras un arrastre de lado: empezar a bajar la página no cambia la etapa
  let x0 = 0, lado = false;
  map.addEventListener('pointerdown', e => { x0 = e.clientX; lado = e.pointerType === 'mouse'; });
  map.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || (lado = lado || Math.abs(e.clientX - x0) > 10)) mueve(e); });
  ['pointerleave', 'pointercancel', 'pointerup'].forEach(n => map.addEventListener(n, () => va(PZ_PARADAS[sel])));
  tabs.forEach((b, i) => {
    b.onclick = () => { elige(i); va(PZ_PARADAS[i]); };
    b.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault(); const j = (i + d + tabs.length) % tabs.length; elige(j, true); va(PZ_PARADAS[j]);
    };
  });
  pinta();
}
// «¿Te ha pasado?»: la frase que se toca (o se señala) muestra cómo ayuda Zuka.
function pzQuejasVivas(el, raton) {
  const lis = [...el.querySelectorAll('.pz-quejas li')];
  const abre = i => lis.forEach((li, k) => { li.classList.toggle('on', k === i); li.firstElementChild.setAttribute('aria-expanded', k === i); });
  lis.forEach((li, i) => {
    li.firstElementChild.onclick = () => abre(!esEscritorio() && li.classList.contains('on') ? -1 : i);   // en el celular, otro toque la cierra
    if (raton) li.firstElementChild.addEventListener('pointerenter', () => { if (esEscritorio()) abre(i); });
  });
}
// Carrusel: se desliza, con flechas, puntos o solo (cada 7 s hasta que alguien lo toca; nunca con «reducir movimiento»).
const PZ_PASA = 7000;
function pzCarrusel(el, quieto) {
  const hero = el.querySelector('.pz-hero'), pista = hero.querySelector('.pz-pista'), ls = [...pista.children], ptos = [...hero.querySelectorAll('.pz-pto')], pausa = hero.querySelector('.pz-pausa');
  let i = 0, anda = !quieto, enc = false, reloj = 0;
  const selector = hero.querySelector('.pz-selector');
  const contacto = el.querySelector('.pz-flota');
  if ('IntersectionObserver' in window) {
    const visibilidad = new IntersectionObserver(([entrada]) => {
      if (!hero.isConnected) return visibilidad.disconnect();
      contacto.classList.toggle('sobre-portada', entrada.isIntersecting);
    }, { root: el });
    visibilidad.observe(hero);
  }
  const marca = k => {
    i = k; ls.forEach((l, j) => l.classList.toggle('va', j === k)); hero.style.backgroundColor = ls[k].dataset.c; hero.classList.toggle('azul', ls[k].classList.contains('pz-azul'));
    ls.forEach((l, j) => { l.inert = j !== k; });
    selector.selectedIndex = k;
    ptos.forEach((b, j) => { if (j === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  };
  const va = k => pista.scrollTo({ left: ((k + ls.length) % ls.length) * pista.clientWidth, behavior: quieto ? 'auto' : 'smooth' });
  const para = () => { anda = false; clearInterval(reloj); pausa.hidden = true; };
  let ancho = 0;   // al cambiar de ancho la lámina se queda en su sitio
  const mira = () => { const w = pista.clientWidth; if (w !== ancho) return; const k = Math.max(0, Math.min(ls.length - 1, Math.round(pista.scrollLeft / (w || 1)))); if (k !== i) marca(k); };
  pista.addEventListener('scroll', mira, { passive: true });
  hero.querySelector('.pz-ant').onclick = () => { para(); va(i - 1); };
  hero.querySelector('.pz-sig').onclick = () => { para(); va(i + 1); };
  ptos.forEach((b, k) => { b.onclick = () => { para(); va(k); }; });
  selector.onpointerdown = para;
  selector.onkeydown = para;
  selector.onchange = () => { para(); va(selector.selectedIndex); };
  pausa.onclick = () => { para(); (selector.offsetWidth ? selector : ptos[i]).focus({ preventScroll: true }); };
  pista.addEventListener('pointerdown', para); pista.addEventListener('keydown', para);
  hero.addEventListener('pointerenter', () => { enc = true; }); hero.addEventListener('pointerleave', () => { enc = false; });
  const ro = new ResizeObserver(() => { if (!pista.isConnected) return ro.disconnect(); ancho = pista.clientWidth; pista.scrollLeft = i * ancho; }); ro.observe(pista);
  marca(0); pausa.hidden = !anda;
  if (anda) reloj = setInterval(() => {
    if (!pista.isConnected) return clearInterval(reloj);
    if (!enc && !document.hidden && !el.inert && el.scrollTop < 200 && !(hero.contains(document.activeElement) && document.activeElement.matches(':focus-visible'))) va(i + 1);
  }, PZ_PASA);
}
// Los clips se pueden detener: cada uno queda en su cuadro fijo.
// Carril de tarjetas (spec 2026-11-28-portada-encaja): una fila que se desliza para que la sección quepa en la pantalla. Las flechas
// corren lo que se ve y se apagan en los extremos; el dedo y la rueda del ratón también sirven.
function pzCarriles(el, quieto) {
  el.querySelectorAll('[data-carril-de]').forEach(fila => {
    const sec = fila.closest('section'), bs = [...sec.querySelectorAll('[data-carril]')];
    const marca = () => { const max = fila.scrollWidth - fila.clientWidth - 2; bs.forEach(b => { b.disabled = +b.dataset.carril < 0 ? fila.scrollLeft <= 2 : fila.scrollLeft >= max; }); sec.classList.toggle('pz-carril-lleno', max > 0); };
    bs.forEach(b => { b.onclick = () => fila.scrollBy({ left: +b.dataset.carril * fila.clientWidth * .9, behavior: quieto ? 'auto' : 'smooth' }); });
    fila.addEventListener('scroll', () => requestAnimationFrame(marca), { passive: true });
    addEventListener('resize', marca); marca();
  });
}
function pzClips(el, quieto) {
  const b = el.querySelector('.pz-clips-p');
  b.hidden = quieto;
  b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); b.textContent = on ? 'Reproducir los videos' : 'Pausar los videos';
    el.querySelectorAll('[data-clip]').forEach(i => { i.src = `brand/clips/${i.dataset.clip}${on ? '-quieto' : ''}.webp`; });
  };
}
// Cuánto se abre cada carta según su distancia (en cartas) al puntero: 1 encima, 0 desde carta y media.
const pzAbre = d => { const f = Math.max(0, 1 - Math.abs(d) / 1.6); return f * f * (3 - 2 * f); };
// El mazo de cursos: las cartas se abren bajo el puntero o el dedo y la de encima dice su nombre completo.
function pzMazoVivo(el) {
  const m = el.querySelector('.pz-mazo');
  if (!m) return;
  const caja = m.querySelector('.pz-cartas'), cs = [...caja.children], [nom, det] = m.querySelector('.pz-mazo-t').children;
  let sel = -1, antes = -1;
  const pon = (p, vivo) => {
    const k = Math.max(0, Math.min(cs.length - 1, Math.round(p)));
    cs.forEach((c, i) => {
      const d = i - p;
      c.style.setProperty('--f', vivo ? pzAbre(d).toFixed(3) : (i === k ? .35 : 0));
      c.style.setProperty('--e', vivo ? Math.max(-1, Math.min(1, d)).toFixed(3) : 0);
      c.style.zIndex = vivo && i === k ? 60 : i + 1;
      c.classList.toggle('on', vivo && i === k);
    });
    if (k === sel) return;
    sel = k; nom.textContent = cs[k].dataset.n; det.textContent = cs[k].dataset.d;
  };
  const donde = e => { const r = caja.getBoundingClientRect(), w = cs[0].offsetWidth, paso = cs.length > 1 ? (r.width - w) / (cs.length - 1) : w; return (e.clientX - r.left - w / 2) / paso; };
  caja.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') pon(donde(e), true); });
  // Con el dedo: el primer toque la saca del mazo y el segundo la abre.
  caja.addEventListener('pointerdown', e => {
    const i = cs.indexOf(e.target.closest('.pz-carta'));
    antes = e.pointerType === 'mouse' || i < 0 ? -1 : sel === i && cs[i].dataset.vista ? -1 : i;
  });
  caja.addEventListener('click', e => {
    const i = cs.indexOf(e.target.closest('.pz-carta'));
    if (i < 0 || antes !== i) return;
    antes = -1; e.stopPropagation(); e.preventDefault(); cs.forEach((c, k) => { if (k === i) c.dataset.vista = '1'; else delete c.dataset.vista; }); pon(i, true);
  }, true);
  caja.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') pon(sel, false); });
  cs.forEach((c, i) => { c.addEventListener('focus', () => { if (c.matches(':focus-visible')) pon(i, true); }); });
  pon(0, false);
}
// ---- en la página ----
let pzDesde = false;   // la pantalla de entrada se abrió desde aquí: muestra «Volver» (js/cuenta.js)
function presentacionPide() {
  if (claveAlAbrir()) return true;   // se vuelve del correo de la contraseña (js/clave.js)
  const ok = presentacionToca({ standalone: isStandalone(), user: Cuenta.user, query: location.search });
  if (ok) presentacionAbrir();
  return ok;
}
// Se ve la portada (o la entrada abierta desde ella): tema claro por defecto (applyTheme, js/app.js).
const presentacionClara = () => !!document.getElementById('landing') || (pzDesde && !!document.getElementById('auth'));
function presentacionCerrar() {
  pzDesde = false;
  document.getElementById('landing')?.remove();
  pzInerte(false); applyTheme();
}
// Mientras se ve, lo de atrás no se alcanza con Tab ni con el lector de pantalla.
const PZ_DETRAS = ['#topbar', '#view', '#tabbar', '#overlay'];
function pzInerte(on) {
  PZ_DETRAS.forEach(s => { const x = document.querySelector(s); if (x) x.inert = on && !!document.getElementById('landing'); });
}
// Botón atrás del celular (js/back.js): desde la pantalla de entrada abierta aquí, vuelve a la presentación.
function presentacionAtras() {
  if (!document.getElementById('auth') || !pzDesde) return false;
  pzVolver();
  return true;
}
// De la pantalla de entrada a la presentación: la ventana se cierra (escritorio) o la presentación vuelve (celular).
function pzVolver() {
  document.getElementById('auth')?.remove();
  const lz = document.getElementById('landing');
  if (!lz) return presentacionAbrir();
  lz.inert = false; pzDesde = false;
  lz.focus({ preventScroll: true });
}
// Llegó la lista de cursos publicados (js/cuenta.js): se redibuja sin perder el sitio.
function presentacionRefresca() {
  const el = document.getElementById('landing');
  if (!el || el.inert) return;
  const y = el.scrollTop; presentacionAbrir(); el.scrollTop = y;
}
function presentacionInstall() {
  if (isStandalone()) return '';
  if (installEvt) return '<button class="btn main brand" type="button" data-pz="install">Instalar Zuka</button>';
  return `<p class="pz-help">${installHelp()}</p>`;
}
function presentacionAbrir() {
  let el = document.getElementById('landing');
  if (!el) {
    el = document.createElement('div'); el.id = 'landing';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Conoce Zuka');
    document.body.appendChild(el);
    applyTheme();
  }
  el.innerHTML = presentacionHTML(cursosVisibles(), { worlds: typeof WORLDS === 'undefined' ? {} : WORLDS, install: presentacionInstall(), todos: COURSES });
  el.scrollTop = 0;
  pzInerte(true);
  el.tabIndex = -1; el.focus({ preventScroll: true });   // la capa, no el título: las láminas se vuelven inertes
  el.querySelectorAll('[data-pz]').forEach(b => b.onclick = () => {
    const m = b.dataset.pz;
    if (m === 'install') return promptInstall().then(() => b.remove());
    const wa = m !== 'login' && waLink(Cuenta.ajustes.whatsapp, m === 'info' ? WA.info(b.dataset.que) : WA.prueba());
    if (wa) { window.open(wa, '_blank', 'noopener'); return; }
    // En el computador la entrada es una ventana sobre la presentación (css/escritorio.css); en el celular la reemplaza.
    const encima = esEscritorio();
    if (!encima) presentacionCerrar();
    pzDesde = true; authScreen('codigo', '', { intro: true }); applyTheme();   // con la animación del logo (spec 2026-12-01-entrada-animada)
    const auth = document.getElementById('auth'), h1 = auth.querySelector('h1');
    h1.tabIndex = -1;
    if (encima) {
      el.inert = true; h1.focus();   // la presentación de atrás no se alcanza con Tab; Escape cierra la ventana
      if (!auth.dataset.pzEsc) { auth.dataset.pzEsc = '1'; auth.addEventListener('keydown', e => { if (e.key === 'Escape') pzVolver(); }); }
    }
  });
  // Pestañas de cursos (con flechas, foco itinerante).
  const tabs = [...el.querySelectorAll('[data-pz-tab]')];
  const pick = i => tabs.forEach((t, k) => {
    t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1;
    el.querySelector(`[data-pz-panel="${k}"]`).hidden = k !== i;
  });
  tabs.forEach((t, i) => {
    t.onclick = () => pick(i);
    t.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault(); const j = (i + d + tabs.length) % tabs.length; pick(j); tabs[j].focus();
    };
  });
  // Las secciones se alcanzan sin tocar la dirección (#… es de Supabase).
  const bar = el.querySelector('.pz-bar'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const boton = bar.querySelector('.pz-menu'), menu = on => { bar.classList.toggle('abre', on); boton.setAttribute('aria-expanded', on); };
  boton.onclick = () => menu(!bar.classList.contains('abre'));
  bar.onkeydown = e => { if (e.key === 'Escape' && bar.classList.contains('abre')) { menu(false); boton.focus(); } };
  const ir = (sel, tab) => {
    menu(false);
    if (tab != null && tabs.length) pick(+tab);
    const sec = el.querySelector(sel), fila = sec.closest('[data-carril-de]'), modo = quieto ? 'auto' : 'smooth';
    if (fila) fila.scrollTo({ left: fila.scrollLeft + sec.getBoundingClientRect().left - fila.getBoundingClientRect().left, behavior: modo });   // una tarjeta del carril: se corre la fila y se ve su sección
    (fila ? fila.closest('section') : sec).scrollIntoView({ behavior: modo });
    const h = sec.querySelector('h2, h3'); h.tabIndex = -1; h.focus({ preventScroll: true });
  };
  el.querySelectorAll('.pz-nav a, .pz-foot a').forEach(x => x.onclick = e => { e.preventDefault(); ir(x.getAttribute('href'), x.dataset.tab); });
  el.querySelectorAll('[data-pz-ir]').forEach(b => b.onclick = () => ir(b.dataset.pzIr, b.dataset.tab));
  // Precios: primero los guardados; después, los de la base.
  pzPrecios(el, Cuenta.productos, Tienda.arts); pzInstVivo(el);
  if (Cuenta.sb) Promise.all([cuentaTienda(), tiendaCarga()]).then(() => { if (el.isConnected) { pzPrecios(el, Cuenta.productos, Tienda.arts); el.querySelector('.pz-inst')?.pinta?.(); } }, () => {});
  pzCarrusel(el, quieto); pzMazoVivo(el); pzClips(el, quieto); pzCaminoVivo(el, quieto); pzCarriles(el, quieto);
  const raton = matchMedia('(hover: hover) and (pointer: fine)').matches;
  pzQuejasVivas(el, raton);
  if (raton && !quieto) pzPuntero(el);
  // Cada bloque aparece suave al entrar en pantalla.
  const rev = el.querySelectorAll('.pz-rev');
  if (!('IntersectionObserver' in window) || quieto) rev.forEach(r => r.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { root: el, threshold: .12 });
    rev.forEach(r => io.observe(r));
  }
}
