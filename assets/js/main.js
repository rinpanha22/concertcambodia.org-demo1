(function () {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navItems = document.querySelectorAll('.nav-item.has-dropdown');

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
      if (window.innerWidth <= 1080) {
        if (!item.classList.contains('open')) {
          e.preventDefault();
          navItems.forEach((other) => {
            if (other !== item) other.classList.remove('open');
          });
          item.classList.add('open');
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
