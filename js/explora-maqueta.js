// Explora · maqueta (spec 2026-12-27-icfes-inmersivo). Va después de explora.js; usa el escenario TRES (js/tres.js) y las
// maquetas por mundo (js/tres-<mundo>.js). Cada acto de una maqueta es un paso normal de la explicación, sin chat: una frase,
// la escena en 3D (o en vista plana si lo que se mira es un dibujo) y algo que lograr con las manos. Va DESPUÉS de la
// explicación con la que hace pareja: primero se entiende, luego se manipula.
//
// Los actos no se escriben en EXPLORA: `xpMaquetas(id)` los mete al abrir la lección y solo si el equipo puede con 3D
// (TRES.puede). Sin WebGL o con «reducir movimiento», la lección queda como estaba.
const XP_MAQUETA_ESPERA = 45000;   // quien no lo logra puede seguir después de este tiempo

function xpMaquetas(id) {
  const def = EXPLORA[id];
  if (!def || def.conMaquetas || typeof TRES === 'undefined' || !TRES.puede()) return;
  const actos = TRES.escena(id)?.actos?.[id];
  if (!actos) return;
  def.conMaquetas = true;
  delete XP_MEM[id];   // si ya se había abierto sin 3D, su avance contaba los pasos sin estos
  // El número de un acto cuenta los pasos de la lección sin los laboratorios (js/explora-inmersa.js), que se añadieron después.
  const suyos = def.pasos.filter(p => p.tipo !== 'inmersa');
  for (const k of Object.keys(actos).map(Number)) {
    const p = suyos[k];
    if (p) def.pasos.splice(def.pasos.indexOf(p) + 1, 0, xpMaquetaPaso(id, k, actos[k], p.cap));
  }
}
const xpMaquetaPaso = (id, k, a, cap) => ({ cap, tipo: 'maqueta', leccion: id, acto: k, texto: a.invita, idea: a.meta?.bien || 'Así se ve la idea en el espacio.' });

XP.maqueta = {
  ini: () => ({ ok: false }),
  ok: s => !!s.ok,
  sol: () => ({ ok: true }),
  lee: () => '',
  dice: s => (s.salto ? 'Sigue: puedes volver a esta escena cuando quieras.' : ''),
};

XPD.maqueta = (stage, p, s, api) => {
  stage.innerHTML = '<div class="mq-caja"><p class="mq-carga">Preparando la escena…</p></div><button type="button" class="mq-seguir" hidden>Seguir sin lograrlo</button>';
  const caja = stage.firstElementChild, seguir = stage.lastElementChild;
  let T = null, maq = null, muerto = false, reloj = 0, espera = 0;
  const cumplido = extra => { clearInterval(reloj); clearTimeout(espera); seguir.hidden = true; api.set({ ok: true, ...extra }); };
  seguir.onclick = () => cumplido({ salto: true });
  const falla = e => {   // la escena no abrió: la idea se lee y la lección no se detiene
    if (e) console.warn('maqueta', p.leccion, p.acto, e);
    maq?.destruye(); maq = null; T?.destruye(); T = null;
    caja.innerHTML = '<p class="mq-carga">La escena en 3D no pudo abrirse aquí. Lee la idea y sigue.</p>';
    cumplido();
  };
  TRES.listo(9000).then(ok => {
    if (muerto) return;
    if (!ok) return falla();
    try {
      caja.textContent = '';
      T = TRES.monta(caja, { titulo: TRES.escena(p.leccion).titulo });
      maq = TRES.maqueta(T, p.leccion);
      const a = maq.ve(p.acto);
      if (s.ok) return;   // ya se logró: queda para volver a jugar con ella
      if (!a.meta) return cumplido();
      reloj = setInterval(() => { let y = false; try { y = maq.cumple(p.acto); } catch (e) { return falla(e); } if (y) cumplido(); }, 200);
      espera = setTimeout(() => { seguir.hidden = false; }, XP_MAQUETA_ESPERA);
    } catch (e) { falla(e); }
  });
  const limpia = () => { muerto = true; clearInterval(reloj); clearTimeout(espera); maq?.destruye(); T?.destruye(); };
  limpia.maqueta = () => ({ T, maq, resuelve: () => TRES.escena(p.leccion).actos[p.leccion][p.acto].meta?.resuelve?.(maq.ctx) });   // para el robot
  stage._maqueta = limpia.maqueta;
  return limpia;
};
