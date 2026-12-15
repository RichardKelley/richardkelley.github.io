// All articles, formulas, module listings and their links work without JavaScript.
(() => {
  const chart = document.querySelector('.branches');
  if (chart) {
    const links = [...chart.querySelectorAll('a[data-n]')];
    const nodes = [...chart.querySelectorAll('[data-n]')];
    const highlight = (start) => {
      const ancestors = new Set([start]);
      for (const id of ancestors) {
        for (const el of nodes) {
          if (el.dataset.n === id && el.dataset.parent) ancestors.add(el.dataset.parent);
        }
      }
      for (const el of nodes) el.classList.toggle('fade', !!start && !ancestors.has(el.dataset.n));
    };
    for (const link of links) {
      for (const event of ['mouseenter','focus']) link.addEventListener(event, () => highlight(link.dataset.n));
      for (const event of ['mouseleave','blur']) link.addEventListener(event, () => highlight());
    }
  }

  const input = document.querySelector('#module-query');
  if (input) {
    input.parentElement.hidden = false;
    const sections = [...document.querySelectorAll('.modules details')].map(section => ({
      section, open: section.open,
      entries: [...section.querySelectorAll('li')].map(item => ({
        item, name: item.querySelector('code').textContent.toLowerCase(),
        namespace: item.querySelector('span').textContent.toLowerCase()
      }))
    }));
    const filter = () => {
      const raw = input.value.trim().toLowerCase().replaceAll('/','.').replace(/^src\./,'');
      const q = raw.replace(/\.lean$/, '');
      const filename = raw.endsWith('.lean');
      let count = 0, first;
      for (const {section,entries,open} of sections) {
        let size = 0;
        for (const {item, name, namespace} of entries) {
          item.hidden = filename ? !(name === q || name.endsWith('.' + q))
                                 : !name.includes(q) && !namespace.includes(q);
          if (!item.hidden) {
            size++;
            first ??= item.querySelector('a');
          }
        }
        section.hidden = !size;
        section.open = q ? size > 0 : open;
        section.querySelector('summary span').textContent = size + (size===1 ? ' module' : ' modules');
        count += size;
      }
      document.querySelector('#module-count').textContent = count.toLocaleString('en-US') + (count===1 ? ' match' : ' matches');
      return first;
    };
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') filter()?.click(); });
    filter();
  }

  // Slightly reduce wide displays. Keep a scrollable region for long formulas.
  const formulas = [...document.querySelectorAll('.formula')];
  if (formulas.length) {
    function fitEquations() {
      for (const f of formulas) f.style.removeProperty('font-size');
      const ratios = formulas.map(f => Math.max(0.83, f.clientWidth / f.scrollWidth));
      formulas.forEach((f, i) => {
        if (ratios[i] < 1) f.style.fontSize = (ratios[i] * 0.99) + 'em';
      });
      for (const f of formulas) {
        const overflow = f.scrollWidth > f.clientWidth + 2;
        f.toggleAttribute('data-scroll', overflow);
        f.tabIndex = overflow ? 0 : -1;
        if (overflow) f.setAttribute('aria-label', 'Scroll horizontally for the full equation');
        else f.removeAttribute('aria-label');
      }
    }
    document.fonts.ready.then(fitEquations);
    window.addEventListener('resize', fitEquations);
  }

  const contents = [...document.querySelectorAll('.contents ol a')];
  if (contents.length) {
    const headings = contents.map(a => document.getElementById(a.hash.slice(1)));
    function current() {
      let i = headings.findLastIndex(h => h && h.getBoundingClientRect().top < 130);
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) i = headings.length - 1;
      contents.forEach((a,j) => {
        if (j===Math.max(0,i)) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll',current,{passive:true});
    current();
  }
})();
