
(() => {
  const dock = document.querySelector('#dock');
  const aura = document.querySelector('#dockAura');
  const links = [...document.querySelectorAll('.dock-link')];
  const sections = [...document.querySelectorAll('main section[id]')];

  function placeAura(link) {
    if (!dock || !aura || !link) return;

    const dockBox = dock.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    const x = linkBox.left - dockBox.left;

    aura.style.width = `${linkBox.width}px`;
    aura.style.transform = `translateX(${x}px)`;
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(item => {
        item.classList.toggle('active', item === link);
      });

      placeAura(link);
    });
  });

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const active = links.find(link =>
        link.getAttribute('href') === `#${entry.target.id}`
      );

      if (active) {
        links.forEach(link => {
          link.classList.toggle('active', link === active);
        });

        placeAura(active);
      }
    });
  }, {
    rootMargin: '-38% 0px -52% 0px',
    threshold: 0
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(
    '.intro-main,.work-card,.skill,.journey-layout,.contact-section h2'
  ).forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });

  dock?.addEventListener('pointermove', event => {
    const rect = dock.getBoundingClientRect();

    dock.style.setProperty(
      '--light-x',
      `${event.clientX - rect.left}px`
    );
  });

  window.addEventListener('resize', () => {
    placeAura(document.querySelector('.dock-link.active'));
  });

  placeAura(document.querySelector('.dock-link.active'));
})();
