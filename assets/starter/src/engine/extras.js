<script>
(function () {
  /* ---------- split-word reveal: [data-split] ---------- */
  document.querySelectorAll('[data-split]').forEach((root) => {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.match(/[A-Za-z0-9.+/#-]+|\s+|[^\sA-Za-z0-9]/g) || [];
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const s = document.createElement('span');
            s.className = 'sw-w';
            s.style.setProperty('--i', i++);
            s.textContent = p;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          walk(n);
        }
      });
    };
    walk(root);
  });

  /* ---------- gallery navigation in lightbox: .zoomable[data-gallery] ---------- */
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const mk = (cls, html) => { const b = document.createElement('button'); b.className = cls; b.innerHTML = html; document.body.appendChild(b); return b; };
  const prev = mk('lb-nav lb-prev', '←');
  const next = mk('lb-nav lb-next', '→');
  const count = document.createElement('div');
  count.className = 'lb-count';
  document.body.appendChild(count);
  let list = [], idx = 0;
  const show = () => { img.src = list[idx]; count.textContent = (idx + 1) + ' / ' + list.length; };
  document.addEventListener('click', (e) => {
    const z = e.target.closest('.zoomable');
    if (!z) return;
    const g = z.dataset.gallery;
    if (g) {
      const items = Array.from(z.closest('.slide').querySelectorAll('[data-gallery="' + g + '"]'));
      list = items.map((el) => el.dataset.src);
      idx = items.indexOf(z);
      lb.classList.add('has-nav');
      setTimeout(show, 0);
    } else {
      lb.classList.remove('has-nav');
    }
  }, true);
  const step = (d) => { idx = (idx + d + list.length) % list.length; show(); };
  prev.addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
  next.addEventListener('click', (e) => { e.stopPropagation(); step(1); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open') || !lb.classList.contains('has-nav')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  /* ---------- step cyclers: [data-cycle] with [data-cy] items ---------- */
  // data-cycle="1700"  ms per step
  // data-rest="1"      extra idle steps at the end of each loop (holds the final frame)
  // data-cy="2 3"      steps at which an item is .cur; it becomes .done once all its steps have passed
  // The box itself gets data-step="N" so CSS can drive tokens, progress bars and captions.
  document.querySelectorAll('[data-cycle]').forEach((box) => {
    const slide = box.closest('.slide');
    const items = Array.from(box.querySelectorAll('[data-cy]')).map((el) => ({ el, at: el.dataset.cy.split(' ').map(Number) }));
    const total = Math.max(...items.flatMap((it) => it.at)) + 1 + Number(box.dataset.rest || 0);
    const period = Number(box.dataset.cycle) || 1600;
    let timer = null, step = 0;
    const paint = () => {
      box.dataset.step = step;
      items.forEach(({ el, at }) => {
        el.classList.toggle('cur', at.includes(step));
        el.classList.toggle('done', at.every((a) => a < step));
      });
    };
    const reset = () => {
      delete box.dataset.step;
      items.forEach(({ el }) => el.classList.remove('cur', 'done'));
    };
    const sync = () => {
      const on = slide.classList.contains('active');
      if (on && !timer) {
        step = 0;
        timer = setTimeout(function run() { paint(); step = (step + 1) % total; timer = setTimeout(run, period); }, 900);
      }
      if (!on && timer) { clearTimeout(timer); timer = null; reset(); }
    };
    new MutationObserver(sync).observe(slide, { attributes: true, attributeFilter: ['class'] });
    sync();
  });
})();
</script>
