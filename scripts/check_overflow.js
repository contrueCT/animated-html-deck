// Injected by qa.py. Lays out every slide with animations disabled and reports, per slide:
//   lowest=<y>  bottom edge of the lowest top-level [data-a] block (deck bar starts at y=828)
//   OUT         element outside the safe area (x 40..1560, y 30..830; cover may use full height)
//   CLIPX/CLIPY element whose content is cut off by overflow:hidden/auto
//   OVERLAP     two top-level [data-a] blocks intersect
// Skip noisy subtrees with [data-qa-skip]; elements inside <svg> are ignored.
window.addEventListener('load', () => setTimeout(() => {
  const out = [];
  const deck = document.getElementById('deck');
  deck.style.transform = 'none';
  const st = document.createElement('style');
  st.textContent = '*{animation:none!important;transition:none!important} .slide [data-a]{opacity:1!important}';
  document.head.appendChild(st);
  const slides = [...deck.querySelectorAll('.slide')];
  slides.forEach((s, i) => {
    slides.forEach((x) => x.classList.toggle('active', x === s));
    const sr = s.getBoundingClientRect();
    const lim = s.dataset.ch === '0' ? 900 : 830;
    const issues = [];
    const R = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top, w: r.width, h: r.height }; };
    s.querySelectorAll('*').forEach((el) => {
      if (el.closest('[data-qa-skip]') || el.closest('svg')) return;
      const r = R(el); if (!r.w || !r.h) return;
      const name = el.tagName.toLowerCase() + '.' + [...el.classList].join('.');
      if (r.b > lim + 1 || r.r > 1600 - 40 || r.l < 40 || r.t < 30) issues.push('OUT ' + name + ` [${Math.round(r.l)},${Math.round(r.t)},${Math.round(r.r)},${Math.round(r.b)}] "` + (el.textContent || '').trim().slice(0, 20) + '"');
      const ov = getComputedStyle(el).overflow;
      if (el.scrollWidth > el.clientWidth + 2 && ov !== 'visible' && !el.classList.contains('url')) issues.push('CLIPX ' + name);
      if (el.scrollHeight > el.clientHeight + 2 && ov !== 'visible') issues.push('CLIPY ' + name + ' ' + el.scrollHeight + '>' + el.clientHeight);
    });
    const blocks = [...s.querySelectorAll('[data-a]')].filter((b) => !b.parentElement.closest('[data-a]'));
    for (let a = 0; a < blocks.length; a++) for (let b = a + 1; b < blocks.length; b++) {
      const A = R(blocks[a]), B = R(blocks[b]);
      const ox = Math.min(A.r, B.r) - Math.max(A.l, B.l), oy = Math.min(A.b, B.b) - Math.max(A.t, B.t);
      if (ox > 2 && oy > 2) issues.push(`OVERLAP ${blocks[a].className || blocks[a].tagName} x ${blocks[b].className || blocks[b].tagName} (${Math.round(ox)}x${Math.round(oy)})`);
    }
    const maxB = blocks.length ? Math.max(...blocks.map((b) => R(b).b)) : 0;
    out.push(`P${i + 1} lowest=${Math.round(maxB)}` + (issues.length ? '\n  ' + [...new Set(issues)].slice(0, 14).join('\n  ') : ''));
  });
  const pre = document.createElement('pre'); pre.id = 'OUT'; pre.textContent = out.join('\n'); document.body.appendChild(pre);
}, 400));
