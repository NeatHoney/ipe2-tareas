{
  const lista = [...(window.TAREAS || TAREAS)].sort((a, b) => a.num - b.num);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dos = n => String(n).padStart(2, '0');
  const fechaBonita = f => {
    if (!f) return '';
    const [y, m, d] = f.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  let tema = 'Todas';
  let q = '';

  $('nTareas').textContent = lista.filter(t => !t.ejemplo).length;

  const temas = ['Todas', ...new Set(lista.map(t => t.tema).filter(Boolean))];
  const pintarChips = () => {
    $('chips').innerHTML = temas.map(t =>
      `<button class="chip" type="button" data-t="${esc(t)}" aria-pressed="${t === tema}">${esc(t)}</button>`
    ).join('');
  };

  const pintar = () => {
    const txt = q.trim().toLowerCase();
    const vis = lista.filter(t =>
      (tema === 'Todas' || t.tema === tema) &&
      (!txt || [t.titulo, t.tema, t.resumen].join(' ').toLowerCase().includes(txt))
    );
    $('grid').innerHTML = vis.map(t => `
      <button class="card" type="button" data-n="${esc(t.num)}">
        ${t.ejemplo ? '<span class="ejemplo">Ejemplo</span>' : ''}
        <span class="num">${dos(t.num)}</span>
        <h3>${esc(t.titulo)}</h3>
        <p>${esc(t.resumen)}</p>
        <span class="meta">
          ${t.tema ? `<span class="tag">${esc(t.tema)}</span>` : ''}
          <span class="estado ${t.estado === 'entregada' ? 'entregada' : ''}">${t.estado === 'entregada' ? 'Entregada' : 'En curso'}</span>
          <span class="fecha">${esc(fechaBonita(t.fecha))}</span>
        </span>
      </button>`).join('');
    $('empty').hidden = vis.length > 0;
  };

  const dlg = $('detalle');
  const abrir = n => {
    const t = lista.find(x => String(x.num) === String(n));
    if (!t) return;
    const files = (t.archivos || []).map(a =>
      `<a class="btn" href="${esc(a.ruta)}" target="_blank" rel="noopener">${esc(a.nombre)} ↓</a>`).join('');
    $('dBody').innerHTML = `
      <span class="d-num">Tarea ${dos(t.num)}</span>
      <h2 id="dTitulo">${esc(t.titulo)}</h2>
      <span class="meta">
        ${t.tema ? `<span class="tag">${esc(t.tema)}</span>` : ''}
        <span class="estado ${t.estado === 'entregada' ? 'entregada' : ''}">${t.estado === 'entregada' ? 'Entregada' : 'En curso'}</span>
        <span class="fecha">${esc(fechaBonita(t.fecha))}</span>
      </span>
      <div class="d-body">${t.contenido || ''}</div>
      ${files ? `<div class="files">${files}</div>` : ''}`;
    if (!dlg.open) dlg.showModal();
    if (location.hash !== '#tarea-' + t.num) history.replaceState(null, '', '#tarea-' + t.num);
  };
  const cerrar = () => {
    if (dlg.open) dlg.close();
  };
  dlg.addEventListener('close', () => {
    if (location.hash.startsWith('#tarea-')) history.replaceState(null, '', '#tareas');
  });

  $('grid').addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (c) abrir(c.dataset.n);
  });
  $('chips').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    tema = b.dataset.t;
    pintarChips();
    pintar();
  });
  $('q').addEventListener('input', e => { q = e.target.value; pintar(); });
  $('cerrar').addEventListener('click', cerrar);
  dlg.addEventListener('click', e => { if (e.target === dlg) cerrar(); });

  const desdeHash = () => {
    const m = location.hash.match(/^#tarea-(\d+)$/);
    if (m) abrir(m[1]);
  };
  window.addEventListener('hashchange', desdeHash);

  pintarChips();
  pintar();
  desdeHash();
}
