// Botón «atrás» del celular (y del navegador). La app deja dos entradas en el historial: la base y,
// encima, una «tapa». Cada atrás saca la tapa; aquí se decide qué cerrar y se vuelve a poner la tapa.
// En la pantalla principal (Aprender, mapa de mundos) el primer atrás deja la app en la base y pregunta
// si quieres salir; el segundo atrás ya lo atiende el sistema: cierra la app instalada (o, en el
// navegador, vuelve a la página anterior). «Quedarme» vuelve a poner la tapa.

// Qué hace un atrás según lo que está abierto, de lo más encima a lo más abajo.
function backStep(s) {
  if (s.exitAsk) return 'exit';        // se estaba preguntando si salir: segundo atrás
  if (s.dialog) return 'dialog';       // diálogo abierto: se cancela
  if (s.tour) return 'tour';           // recorrido guiado (js/tour.js): se salta
  if (s.guide) return 'guide';         // guía «Cómo se juega» (js/guia.js): se cierra
  if (s.sheet) return 'sheet';         // hoja inferior: se cierra
  if (s.lesson) return 'lesson';       // lección o evaluación: se sale (pregunta si hay progreso)
  if (s.world) return 'world';         // dentro de un mundo: vuelve al mapa
  if (s.tab !== 'home') return 'tab';  // un curso u otra pestaña vuelven a Aprender; el gimnasio, a Practicar
  return 'ask-exit';
}

// Instalada (pantalla completa) la app no puede cerrarse sola: ahí la pregunta solo invita a
// presionar atrás otra vez. En el navegador «Salir» vuelve a la página anterior.
const isInstalledApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function setupBack() {
  if (!history.pushState) return;
  let exitAsk = false;
  const cover = () => history.pushState({ zuka: 'top' }, '');
  // Al recargar (o al actualizar la versión) la tapa ya existe: no se apilan bases nuevas.
  if (history.state?.zuka !== 'top') { history.replaceState({ zuka: 'base' }, ''); cover(); }

  addEventListener('popstate', e => {
    // Al entrar por un enlace del correo, Supabase limpia el «#…» y eso también avisa aquí, con una entrada sin
    // marca: no es un «atrás». Se vuelve la tapa y no se pregunta nada.
    if (!e.state) { history.replaceState({ zuka: 'top' }, '', location.pathname + location.search); return; }
    if (typeof presentacionAtras === 'function' && presentacionAtras()) { cover(); return; }   // js/presentacion.js
    if (typeof tiendaAtras === 'function' && tiendaAtras()) { cover(); return; }   // js/tienda.js y js/lector.js
    if (typeof portalAtras === 'function' && portalAtras()) { cover(); return; }   // js/portal.js
    const step = backStep({
      exitAsk, tab, dialog: dialogOpen(), tour: tourOpen(), guide: typeof guideOpen !== 'undefined' && !!guideOpen, sheet: sheetIsOpen,
      lesson: !!lessonClose, world: (tab === 'learn' && ((!!openWorld && !esEscritorio()) || !!openBlock)) || (tab === 'profile' && !!profileSub) || (tab === 'practicar' && !!prSub),   // Ajustes vuelve al Perfil por su [data-back]
    });
    if (step === 'exit') { exitAsk = false; dismissDialog(); history.back(); return; }
    if (step === 'ask-exit') {
      // Sin volver a poner la tapa: el próximo atrás sale de la app.
      exitAsk = true;
      const installed = isInstalledApp();
      ask({ title: '¿Quieres salir de Zuka?',
        text: installed ? 'Tu progreso queda guardado. Presiona atrás otra vez para salir.' : 'Tu progreso queda guardado.',
        ok: installed ? null : 'Salir', cancel: 'Quedarme' })
        .then(yes => {
          if (!exitAsk) return;
          exitAsk = false;
          if (yes) history.back(); else cover();
        });
      return;
    }
    cover();
    if (step === 'dialog') dismissDialog();
    else if (step === 'tour') endTour();
    else if (step === 'guide') closeGuide();
    else if (step === 'sheet') closeSheet();
    else if (step === 'lesson') { const hoja = document.querySelector('.xp-sheet:not([hidden]) .xp-sheet-x'); hoja ? hoja.click() : lessonClose(); }   // la hoja de capítulos se cierra primero
    else if (step === 'world') { const b = $('[data-back]', view); if (b) b.click(); else if (tab === 'profile') { profileSub = null; renderProfile(); } else { openWorld = null; openBlock = null; renderLearn(); } }   // como «Mundos» o «Componentes»: un paso atrás
    else go(tab === 'learn' ? menuActivo('learn', panelGestor()) : tab === 'gym' ? 'practicar' : tab === 'clips' ? menuActivo('clips', panelGestor(), cuentaDeColegio()) : 'home');
  });
}
