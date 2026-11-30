(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const closeMenu = () => {
    nav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  };

  toggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Reveal content as it enters the viewport; keep it visible when motion is reduced.
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-visual, .strip-inner, .section-heading, .project-card, .more-automations, .automation-shot, .about-grid > div, .stack-item, .contact-inner'
  );
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.classList.contains('project-card') || element.classList.contains('stack-item')) {
      element.style.setProperty('--reveal-delay', `${(index % 3) * 85}ms`);
    }
  });

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }


  // Additional screenshot slots become real image tiles as soon as their files are uploaded to GitHub.
  document.querySelectorAll('.automation-shot-frame img').forEach(image => {
    const frame = image.closest('.automation-shot-frame');
    const markLoaded = () => frame?.classList.add('has-image');
    if (image.complete && image.naturalWidth > 0) markLoaded();
    image.addEventListener('load', markLoaded, { once: true });
  });

  // A small pointer-following glow adds depth on desktop without blocking interaction.
  const hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
      hero.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    });
  }

  // Filter the additional project gallery without reloading the page.
  const filters = document.querySelectorAll('.automation-filter');
  const automationCards = document.querySelectorAll('.automation-card');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      automationCards.forEach(card => {
        card.hidden = selected !== 'all' && card.dataset.category !== selected;
      });
    });
  });

  // Open workflow screenshots in an accessible native dialog.
  const lightbox = document.querySelector('.image-lightbox');
  const lightboxImage = lightbox?.querySelector('.lightbox-image');
  const lightboxTitle = lightbox?.querySelector('.lightbox-title');
  document.querySelectorAll('[data-lightbox]').forEach(button => {
    button.addEventListener('click', () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = button.dataset.lightbox;
      lightboxImage.alt = `${button.dataset.title || 'Workflow'} screenshot enlarged`;
      if (lightboxTitle) lightboxTitle.textContent = button.dataset.title || 'Workflow screenshot';
      lightbox.showModal();
    });
  });
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });

})();
