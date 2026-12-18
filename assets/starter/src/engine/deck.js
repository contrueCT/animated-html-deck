<script>
(function () {
  const ICONS = {
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
    git: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    checklist: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    term: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    minimize: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    tree: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M6.5 10v4a2 2 0 0 0 2 2H14"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    aperture: '<circle cx="12" cy="12" r="10"/><line x1="14.31" y1="8" x2="20.05" y2="17.94"/><line x1="9.69" y1="8" x2="21.17" y2="8"/><line x1="7.38" y1="12" x2="13.12" y2="2.06"/><line x1="9.69" y1="16" x2="3.95" y2="6.06"/><line x1="14.31" y1="16" x2="2.83" y2="16"/><line x1="16.62" y1="12" x2="10.88" y2="21.94"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
  };
  document.querySelectorAll('[data-i]').forEach((el) => {
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[el.dataset.i] || '') + '</svg>';
  });

  const $ = (id) => document.getElementById(id);
  const deck = $('deck');
  const CHAPTERS = (deck.dataset.chapters || '').split('|').map((t) => t.trim()).filter(Boolean);
  const slides = Array.from(deck.querySelectorAll('.slide'));
  const total = slides.length;
  const pad2 = (n) => String(n).padStart(2, '0');

  const dbCh = $('dbCh');
  dbCh.innerHTML = CHAPTERS.map((t) => '<span class="db-seg">' + t + '</span>').join('');
  const segs = Array.from(dbCh.children);

  let current = 0;
  function fit() {
    const pad = document.fullscreenElement ? 0 : 24;
    deck.style.transform = 'scale(' + Math.max(0.2, Math.min((innerWidth - pad) / 1600, (innerHeight - pad) / 900)) + ')';
  }
  addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', fit);
  fit();

  function goTo(i) {
    current = Math.max(0, Math.min(total - 1, i));
    slides.forEach((s, k) => s.classList.toggle('active', k === current));
    const s = slides[current];
    const ch = Number(s.dataset.ch);
    deck.classList.toggle('on-cover', ch === 0);
    segs.forEach((seg, k) => {
      seg.classList.toggle('on', k + 1 === ch);
      seg.classList.toggle('done', k + 1 < ch);
    });
    $('dbPg').innerHTML = '<b>' + pad2(current + 1) + '</b> / ' + total;
    $('count').textContent = (current + 1) + ' / ' + total;
    $('ntTitle').textContent = pad2(current + 1) + ' · ' + (s.dataset.title || '');
    $('ntText').textContent = s.dataset.note || '';
    history.replaceState(null, '', '#' + (current + 1));
    $('ovGrid').querySelectorAll('.ov-card').forEach((c, k) => c.classList.toggle('cur', k === current));
  }
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  const overview = $('overview'), ovGrid = $('ovGrid');
  function buildOverview() {
    slides.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'ov-card' + (i === current ? ' cur' : '');
      const thumb = document.createElement('div');
      thumb.className = 'ov-thumb';
      const clone = s.cloneNode(true);
      clone.classList.add('active');
      clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      thumb.appendChild(clone);
      const meta = document.createElement('div');
      meta.className = 'ov-meta';
      meta.innerHTML = '<b>' + pad2(i + 1) + '</b><span></span>';
      meta.querySelector('span').textContent = s.dataset.title || '';
      card.append(thumb, meta);
      card.onclick = () => { goTo(i); toggleOverview(false); };
      ovGrid.appendChild(card);
    });
  }
  function scaleThumbs() {
    ovGrid.querySelectorAll('.ov-thumb').forEach((t) => { t.firstChild.style.transform = 'scale(' + t.clientWidth / 1600 + ')'; });
  }
  function toggleOverview(force) {
    const open = typeof force === 'boolean' ? force : !overview.classList.contains('open');
    if (open && !ovGrid.children.length) buildOverview();
    overview.classList.toggle('open', open);
    if (open) scaleThumbs();
  }
  addEventListener('resize', () => overview.classList.contains('open') && scaleThumbs());

  const notes = $('notes');
  function toggleNotes() { $('btnNotes').classList.toggle('on', notes.classList.toggle('open')); }
  function toggleFull() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  $('btnPrev').onclick = prev;
  $('btnNext').onclick = next;
  $('btnOv').onclick = () => toggleOverview();
  $('btnCloseOv').onclick = () => toggleOverview(false);
  $('count').onclick = () => toggleOverview();
  $('btnNotes').onclick = toggleNotes;
  $('btnFull').onclick = toggleFull;

  const lightbox = $('lightbox');
  deck.querySelectorAll('.zoomable').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      $('lbImg').src = el.dataset.src || el.querySelector('img').src;
      lightbox.classList.add('open');
    });
  });
  lightbox.onclick = () => lightbox.classList.remove('open');

  let idle;
  addEventListener('mousemove', () => {
    document.body.classList.add('pointer');
    clearTimeout(idle);
    idle = setTimeout(() => document.body.classList.remove('pointer'), 1800);
  });

  document.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'Escape') {
      if (lightbox.classList.contains('open')) return lightbox.classList.remove('open');
      if (overview.classList.contains('open')) return toggleOverview(false);
      if (notes.classList.contains('open')) return toggleNotes();
      return;
    }
    if (lightbox.classList.contains('open')) return;
    if (overview.classList.contains('open')) { if (k === 'g' || k === 'G') toggleOverview(false); return; }
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); goTo(0); break;
      case 'End': e.preventDefault(); goTo(total - 1); break;
      case 'g': case 'G': e.preventDefault(); toggleOverview(); break;
      case 'n': case 'N': e.preventDefault(); toggleNotes(); break;
      case 'f': case 'F': e.preventDefault(); toggleFull(); break;
    }
  });

  function fromHash() {
    const n = parseInt(location.hash.slice(1), 10);
    goTo(n >= 1 && n <= total ? n - 1 : 0);
  }
  addEventListener('hashchange', fromHash);
  fromHash();
})();
</script>
