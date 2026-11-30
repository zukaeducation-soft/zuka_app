# Aspecto de los tableros: referencia del usuario y marca (2026-11-30)

Pedido: «Quiero que los dashboard del administrador, del gestor y de los docentes tengan este aspecto, como el del archivo adjunto»
(«Panel Pre-ICFES · Seguimiento institucional») y luego «inclusive los puede mejorar más con el logo y colores institucionales y que se
vea bien en tema claro y en tema oscuro» (segunda versión del mismo panel). Los archivos venían sin su hoja de estilos: el aspecto se
tomó de las imágenes de vista previa y de la estructura del HTML.

## Qué se hizo

- `admin/aspecto.css`, de último en `/admin` y en el portal: variables claro/oscuro, menú negro azulado con la marca (ficha del
  cerebro + ZUKA) y barra verde en lo elegido, línea de la marca arriba, tarjetas blancas de borde fino, cabecera con antetítulo,
  cifras con icono, tendencia y círculo de color. Colores de la marca: `--z1`…`--z4` (letra: `--t1`, `--t2`).
- `admin/bi.js`: `biKpi` con icono, curva suave `biSuave`, área de dos series, `biLinea`, `biRadar`, `biNiveles`, `biColumnas`.
- Resumen del gestor (`vPanorama`): cuatro cifras, actividad (estudiantes y lecciones por día), perfil por competencias del Preicfes,
  evolución de simulacros (o estado del grupo), niveles según aciertos, comparativo por grupo, mapa de actividad, alertas, ranking,
  grupos, metas, puesta en marcha, cupos y atajos; botón «Exportar».
- Componente del docente: la misma cabecera y las cifras nuevas. Inicio de administración: cifras en tarjetas y gráfica suave
  (reemplaza el «inicio sobrio» del 2026-11-26). El resto de pantallas toma el aspecto desde la hoja.

No se inventan datos: lo que la referencia mostraba y Zuka no mide (puntaje 0–500, promedio nacional, horarios por hora) se cambió
por lo que sí se calcula.

## Pruebas

`tests/bi.test.js`, `tests/admin-inicio.test.js`, `tests/admin-unslop.test.js`.
