(function () {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const themeBtn = document.querySelector('.theme-toggle');
  const navItems = document.querySelectorAll('.nav-item.has-dropdown');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeBtn) themeBtn.setAttribute('aria-pressed', 'true');
    } else {
      root.removeAttribute('data-theme');
      if (themeBtn) themeBtn.setAttribute('aria-pressed', 'false');
    }
  }

  const savedTheme = localStorage.getItem('concert-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('concert-theme', next);
    });
  }

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  if (toggleBtn && header) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = header.classList.toggle('mobile-open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  navItems.forEach((item) => {
    const link = item.querySelector(':scope > .nav-link');
    if (!link) return;

    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
      }
      if (window.innerWidth <= 1080) {
        if (!item.classList.contains('open')) {
          e.preventDefault();
          navItems.forEach((other) => {
            if (other !== item) other.classList.remove('open');
          });
          item.classList.add('open');
        } else if (link.getAttribute('href') === '#') {
          item.classList.remove('open');
        }
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header && header.classList.contains('mobile-open')) {
      header.classList.remove('mobile-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();
