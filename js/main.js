// ── Year ──────────────────────────────────────────────
    document.getElementById('year').textContent = new Date().getFullYear();

    // ── Collapse panels ───────────────────────────────────
    function togglePanel(id) {
      document.getElementById(id).classList.toggle('open');
    }

    // ── Highlight the nav link for the current page ──────
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
      if (link.getAttribute('href') === currentPage) link.classList.add('active');
    });

    // ── Scroll fade-in ────────────────────────────────────
    const fadeEls = document.querySelectorAll('.fade-in, .timeline-item');
    const fadeObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          fadeObs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px' });

    fadeEls.forEach(el => fadeObs.observe(el));
