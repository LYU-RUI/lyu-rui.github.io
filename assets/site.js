(() => {
  const root = document.documentElement;
  const theme = document.querySelector('button.theme');
  function dark(enabled) {
    root.dataset.theme = enabled ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(enabled));
  }
  dark(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    dark(root.dataset.theme !== 'dark');
    try { localStorage.setItem('rl-theme', root.dataset.theme); } catch {}
  });
  const menu = document.querySelector('button.menu');
  const nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  const language = document.querySelector('.language');
  function anchor() { language.hash = location.hash; }
  anchor();
  addEventListener('hashchange', anchor);
  for (const trigger of document.querySelectorAll('[data-figure]')) {
    const modal = document.getElementById(trigger.dataset.figure);
    if (!modal?.showModal) continue;
    trigger.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.showModal();
    });
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const box = modal.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) modal.close();
    });
  }
  document.getElementById('print')?.addEventListener('click', () => window.print());
})();
