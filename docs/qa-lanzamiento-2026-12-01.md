# QA de lanzamiento · 2026-12-01

Revisión completa antes de abrir Zuka al público: pruebas, seguridad, recorrido en el navegador y preparación para producción.
Se trabajó sobre lo publicado (`origin/main`, `zuka-v483`) en una copia aparte, porque la carpeta de siempre tenía trabajo sin
guardar de otras sesiones.

## Veredicto

**Lista con condiciones.** El código está sano: no apareció ninguna forma de que un estudiante vea o cambie datos de otro, se
dé permisos o se alargue el plan, y las pruebas pasan. Pero hay tres cosas que no dependen del código y que el dueño debe
resolver antes de cobrarle a nadie:

1. **Bunny está suspendido** (crítico). Las tres zonas (`vz-1a76d229-c83`, `vz-2449e89f-b51` y `zukavoz`) responden
   «Domain suspended or not configured» a cualquier petición. Ningún video ni ninguna voz se reproduce. Con el arreglo de hoy la
   lección cambia a sus escenas de respaldo y la explicación interactiva sigue funcionando, pero los videos son lo que se vende.
   Revisar la cuenta y la facturación en el panel de Bunny.
2. **La base no tiene copias de seguridad** (alta). El proyecto de Supabase está en el plan gratuito: sin copias descargables ni
   recuperación a un punto en el tiempo, y ahí están los pagos y los datos de menores. Pasar a Pro o programar un `pg_dump` diario.
3. **Configuración de Auth** (alta). El registro con correo está abierto (`disable_signup: false`) aunque la app nunca lo usa:
   cualquiera crea cuentas sin límite y cada una gasta 20 preguntas diarias del tutor de IA. Los dos administradores no tienen
   segundo factor y la protección contra contraseñas filtradas está apagada.

## Pruebas

| | Antes | Después |
|---|---|---|
| Pruebas de Node | 4 124 (3 fallan: archivos pesados que no van a git) | 4 351, pasan 4 348; las 3 que fallan son las mismas (PDF, mp4 y capturas que no van a git; pasan en la carpeta con los archivos) |
| Pruebas de permisos de la base (pgTAP) | 183 escritas, **nadie las corría** (una estaba vieja) | 217, todas pasan; corren solas con `ZUKA_PGLITE` |
| Cobertura de `acceso.js` (candados del plan) | sin medir (el `vm` no se veía) | 97.5 % de líneas |
| Cobertura de `estado.js` (avance en la nube) | 55 % | 79 % de líneas |

Nuevas:
- `tests/qa-lanzamiento.test.js`: candados (fechas ilegibles fallan cerradas, matriz rol × estado × recurso, cursos incluidos con
  2 000 casos al azar), códigos (alfabeto, limpieza, 500 al azar), datos personales, mensajes de Auth, WhatsApp, mezcla del avance
  (5 000 pares al azar: lo ganado nunca baja; idempotente; reinicios; datos basura), subida a la nube con un Supabase de mentira
  (sin red, error al subir, cambio de cuenta a mitad, dos a la vez, apartar y recuperar), errores sin datos personales,
  redirección abierta después de entrar, las cinco `esc()`, video que no carga, resumen ausente y contraste de los colores de curso.
- `supabase/tests/estudiante.test.sql` (34): lo que un estudiante con sesión y uno sin sesión no pueden hacer (ponerse rol,
  regalarse cursos, canjear códigos ajenos o usados o en pausa, pasar el tope de intentos, leer o pisar el avance de otro).
- `tools/sql-pruebas.mjs`: aplica las 25 migraciones sobre una base vacía (pglite) con lo mínimo de Supabase y corre todos los
  `supabase/tests/*.test.sql`. Se comprobó rompiendo la base a propósito: las pruebas lo detectan.
- `tests/load.js` carga los scripts con ruta absoluta: así `--experimental-test-coverage` los mide.

Ninguna prueba vieja se borró ni se aflojó. Una de pgTAP («el gestor, todo el contrato») esperaba 2 cursos y hoy son 3 porque la
migración `20261201000001` regala Aritmética con Álgebra: ahora comprueba los tres cursos por nombre.

## Hallazgos

| # | Severidad | Hallazgo | Estado |
|---|---|---|---|
| 1 | Crítica | Bunny suspendido: ningún video ni voz carga | **Pendiente del dueño** |
| 2 | Alta | Con el video caído la lección quedaba en negro: hls.js fallaba sin avisar y la lección no tenía respaldo (`js/player.js`, `js/app.js`) | Corregido: pasa a sus escenas de respaldo; Clips también |
| 3 | Alta | Los 13 resúmenes PDF y `distancias.mp4` dan 404 en producción (no van a git) | Mitigado: el enlace se cambia por «en preparación». Falta alojarlos |
| 4 | Alta | Plan gratuito de Supabase: sin copias de seguridad | **Pendiente del dueño** |
| 5 | Alta | Registro abierto en Auth; 0 factores MFA; contraseñas filtradas sin revisar | **Pendiente del dueño** (Authentication → Providers → Email: apagar «Allow new users to sign up»; activar MFA y «Leaked password protection») |
| 6 | Alta | Videos de la biblioteca nueva sin token: los ID son públicos (tabla `lecciones`) y Bunny solo mira el `Referer` | Pendiente del dueño (de la auditoría del 26-11): activar Token Authentication y firmar también en `video-url` |
| 7 | Media | Tutor: una pregunta que Gemini bloquea se devolvía al saldo; preguntas bloqueables sin fin, pagadas en tokens | Corregido en el código (`supabase/functions/tutor/index.ts`); **falta publicarlo** (el permiso de publicar se negó en la sesión) |
| 8 | Media | Contraste bajo en tema claro: «Nivel 1-1» 3.26:1, «0/26» 3.44:1; amarillo y lima bajo 4.5:1 sobre `--card2` | Corregido: `--c-ink` en vez de una mezcla fija y `--ink-mix` 45 % en claro (mínimo medido 5.94:1) |
| 9 | Media | Cotización pública sin captcha; la IP sale de `x-forwarded-for`, que se falsifica: se puede llenar el tope diario | Pendiente: usar `cf-connecting-ip` o Turnstile |
| 10 | Media | CSP amplia: `cdn.jsdelivr.net` y `cdnjs` enteros, `*.supabase.co`, `img-src https:` | Pendiente: acotar a rutas y al proyecto |
| 11 | Media | El historial de migraciones de la base (19, con otros nombres) no coincide con el repositorio (25) | Pendiente: el repositorio sí aplica en limpio (comprobado); falta un volcado del esquema real para compararlo |
| 12 | Baja | `tipoCuenta` se caía con una copia vieja o dañada en el celular | Corregido |
| 13 | Baja | Celular compartido: el avance local y las respuestas del simulacro del anterior quedan al cerrar sesión | Pendiente |
| 14 | Baja | KaTeX 0.16.9 tiene avisos de cuelgue con macros; las preguntas de docentes pasan por él | Pendiente: subir a 0.16.11+ |
| 15 | Baja | Límite por IP de `entrar-codigo` y `errores_app` se pueden saltar (IP falsificable; muchas cuentas) | Pendiente; fuerza bruta de códigos no es viable (32¹⁰) |
| 16 | Baja | El estudiante puede inventar su XP o sus notas (las ven docentes) | Aceptado por diseño; avisar en el portal |

Revisado y correcto: RLS en todas las tablas, funciones `SECURITY DEFINER` con `search_path` fijo, solo 4 funciones de lectura
para `anon`, canje atómico, aislamiento entre colegios, escapado de HTML en app, panel y portal, sin redirección abierta, service
worker que no guarda respuestas con sesión, cabeceras (HSTS, CSP con huellas, `frame-ancestors`, `nosniff`), Vercel no publica
`tests/`, `supabase/`, `tools/`, `.md` ni archivos de llaves (404 comprobado), sin secretos en git.

## Recorrido en el navegador

Entrada (código mal escrito → mensaje en español, `aria-invalid`, `role="alert"`; un correo abre la contraseña), lección con
explicación interactiva, video caído → escenas de respaldo, evaluación entera en blanco → informe con «Para repasar», vista de
mundo con resumen ausente, Inicio, Perfil y Ajustes a 320 px en los dos temas (sin desbordes, sin botones sin nombre, sin
imágenes sin texto alternativo), contraste de todo el texto visible, `/admin/` sin sesión (pide entrar, fondo inerte, foco en
el título) y `/instituciones/` (campos con etiqueta, sin errores de consola).

No se pudo: entrar con una cuenta real (no hay credenciales de prueba y no se crean cuentas en producción), comprar, el portal con
sesión, lector de pantalla real, un celular físico, carga con muchos usuarios.

## Comandos

```
node --test tests/
npm i --prefix <carpeta> @electric-sql/pglite@0.3.14
node tools/sql-pruebas.mjs <carpeta>
$env:ZUKA_PGLITE = '<carpeta>'; node --test tests/
node --test --experimental-test-coverage tests/qa-lanzamiento.test.js tests/acceso.test.js tests/estado.test.js
```

Publicar el arreglo del tutor (lo hace el dueño): `supabase functions deploy tutor --project-ref bzzzufyjhzjqawwrduom`.
