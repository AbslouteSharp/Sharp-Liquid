
(() => {
  const dock = document.getElementById('dock');
  const indicator = document.getElementById('dockIndicator');

  const links = [
    ...document.querySelectorAll('.dock-item')
  ];

  const sections = [
    ...document.querySelectorAll('main section[id]')
  ];

  const menuToggle = document.getElementById('menuToggle');
  const menuPanel = document.getElementById('menuPanel');

  function moveIndicator(link) {
    if (!dock || !indicator || !link) return;

    const dockRect = dock.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    indicator.style.transform =
      `translateX(${dockRect.right - linkRect.right}px)`;
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(item => {
        item.classList.toggle('active', item === link);
      });

      moveIndicator(link);
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const active = links.find(link =>
        link.getAttribute('href') === `#${entry.target.id}`
      );

      if (active) {
        links.forEach(link => {
          link.classList.toggle('active', link === active);
        });

        moveIndicator(active);
      }
    });
  }, {
    rootMargin: '-35% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));

  menuToggle?.addEventListener('click', () => {
    const opened = menuPanel.classList.toggle('open');

    menuToggle.setAttribute(
      'aria-expanded',
      String(opened)
    );
  });

  menuPanel?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuPanel.classList.remove('open');
    });
  });

  document.addEventListener('click', event => {
    if (
      !menuPanel?.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      menuPanel?.classList.remove('open');
    }
  });

  document.querySelectorAll(
    '.project, .skill-row, .timeline-item, .display-statement, .cap-layout h2'
  ).forEach(element => {
    element.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: .12
  });

  document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
  });

  document.querySelectorAll('.glass-control').forEach(control => {
    control.addEventListener('pointermove', event => {
      const rect = control.getBoundingClientRect();

      control.style.setProperty(
        '--pointer-x',
        `${event.clientX - rect.left}px`
      );

      control.style.setProperty(
        '--pointer-y',
        `${event.clientY - rect.top}px`
      );
    });
  });

  window.addEventListener('resize', () => {
    const active = document.querySelector('.dock-item.active');

    if (active) {
      moveIndicator(active);
    }
  });

  if (links[0]) {
    moveIndicator(links[0]);
  }
})();
