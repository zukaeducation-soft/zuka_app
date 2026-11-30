// Ejercicios de lectura sobre la hoja · Preicfes «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir). Van por datos.
{
  const { esc, completo, hoja, zona, zonas, toca } = HOJA;
  // Dos pistas arriba y, debajo, lo que juntas permiten saber. Sobran fichas: detalles y conclusiones que se pasan.
  zonas('suma-pistas', {
    varias: true, rot: (p, i) => ['pista', 'deducción'][i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-marco"><small>dos pistas del texto</small>${zona(0, 'las pistas', '', 'las pistas')}</div><div class="hj-marco"><small>entonces se puede saber que…</small>${zona(1, 'la deducción', '', 'la deducción')}</div>${completo(p.doc)}`,
    ayuda: 'Lleva arriba las dos pistas y abajo lo que juntas permiten saber. Sobran fichas.',
  });
  // Se tachan las palabras que opinan; lo que queda es el hecho.
  const trozos = p => p.texto.split('|');
  toca('quita-opinion', {
    modo: 'tacha', claves: p => trozos(p).map((_, i) => i).filter(i => i % 2),
    texto: p => `Queda: ${trozos(p).filter((_, i) => !p.va.includes(i)).join('').replace(/\s+/g, ' ').replace(/ ([,.;])/g, '$1').trim()}`,
    ayuda: 'Toca una palabra para tacharla; otro toque la devuelve.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${trozos(p).map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.doc)}`,
  });
}
