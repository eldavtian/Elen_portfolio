// Elen Davtyan — Data Analyst Portfolio
// Main JS: mobile nav, scrollspy, project rendering/filtering, project
// detail modal, back-to-top button.

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================
     1. Mobile nav toggle
     ========================================================== */
  const navToggle = document.getElementById('navToggle');
  const navbarNav = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMobileNav() {
    navbarNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navbarNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(link => link.addEventListener('click', closeMobileNav));

  /* ==========================================================
     2. Navbar shadow on scroll + scrollspy
     ========================================================== */
  const navbar = document.querySelector('.navbar');

  function handleNavbarScroll() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  const sections = document.querySelectorAll('main section[id]');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => spyObserver.observe(section));

  /* ==========================================================
     3. Projects: render cards + filters from projects-data.js
     ========================================================== */
  const projectsGrid = document.getElementById('projectsGrid');
  const projectFilters = document.getElementById('projectFilters');

  const CATEGORY_LABELS = { all: 'All', tableau: 'Tableau', sql: 'SQL', python: 'Python' };

  function projectIconSVG(category) {
    // Simple, distinct monochrome icon per project type — used when no
    // screenshot image is supplied for a project.
    const icons = {
      tableau: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19V10M12 19V5M20 19v-7"/></svg>',
      sql:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
      python:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>'
    };
    return icons[category] || icons.sql;
  }

  function renderFilters() {
    const categories = ['all', ...new Set(projectsData.map(p => p.category))];
    projectFilters.innerHTML = categories.map((cat, i) => `
      <button class="filter-btn ${i === 0 ? 'is-active' : ''}" data-filter="${cat}">
        ${CATEGORY_LABELS[cat] || cat}
      </button>
    `).join('');

    projectFilters.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        projectFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderProjects(btn.dataset.filter);
      });
    });
  }

  function renderProjects(filter = 'all') {
    const list = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);

    projectsGrid.innerHTML = list.map(p => `
      <article class="project-card" data-id="${p.id}" tabindex="0" role="button"
                aria-label="View details for ${p.title}">
        <div class="project-card__media">
          ${p.image ? `<img src="${p.image}" alt="${p.title} preview">` : `<span class="project-card__icon">${projectIconSVG(p.category)}</span>`}
        </div>
        <div class="project-card__body">
          <span class="tag tag--${p.category}">${p.categoryLabel}</span>
          <h3>${p.title}</h3>
          <p>${p.shortDesc}</p>
          <span class="project-card__link">View details &rarr;</span>
        </div>
      </article>
    `).join('');

    projectsGrid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openProjectModal(card.dataset.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(card.dataset.id);
        }
      });
    });
  }

  /* ==========================================================
     4. Project detail modal
     ========================================================== */
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('projectModalBody');
  const modalClose = document.getElementById('projectModalClose');
  const modalBackdrop = document.getElementById('projectModalBackdrop');
  let lastFocusedElement = null;

  function listMarkup(items) {
    return `<ul class="modal-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  }

  function openProjectModal(id) {
    const p = projectsData.find(proj => proj.id === id);
    if (!p) return;

    modalBody.innerHTML = `
      <span class="tag tag--${p.category}">${p.categoryLabel}</span>
      <h2 id="projectModalTitle">${p.title}</h2>
      ${p.note ? `<p class="modal-note">${p.note}</p>` : ''}

      <h3>Business Problem</h3>
      <p>${p.businessProblem}</p>

      <h3>Approach</h3>
      <p>${p.approach}</p>

      <h3>Tools &amp; Technologies</h3>
      <div class="modal-tools">${p.tools.map(t => `<span class="pill">${t}</span>`).join('')}</div>

      <h3>Key Analysis Performed</h3>
      ${listMarkup(p.keyAnalysis)}

      <h3>Insights</h3>
      ${listMarkup(p.insights)}

      <h3>What I Learned</h3>
      <p>${p.whatLearned}</p>

      <h3>Skills Demonstrated</h3>
      <div class="modal-tools">${p.skills.map(s => `<span class="pill pill--alt">${s}</span>`).join('')}</div>

      <div class="modal-links">
        ${p.githubUrl ? `<a href="${p.githubUrl}" class="btn btn--secondary" target="_blank" rel="noopener">View on GitHub</a>` : ''}
        ${p.tableauUrl ? `<a href="${p.tableauUrl}" class="btn btn--primary" target="_blank" rel="noopener">Open Live Dashboard</a>` : ''}
      </div>
    `;

    lastFocusedElement = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  modalClose.addEventListener('click', closeProjectModal);
  modalBackdrop.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeProjectModal();
  });

  renderFilters();
  renderProjects('all');

  /* ==========================================================
     4b. Footer year
     ========================================================== */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  /* ==========================================================
     6. Scroll-reveal animations
     ========================================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  function observeRevealTargets() {
    document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible)')
      .forEach(el => revealObserver.observe(el));
  }
  observeRevealTargets();

  // Re-observe after project cards re-render (filter clicks) so the new
  // cards get the same stagger-in effect.
  const projectsGridEl = document.getElementById('projectsGrid');
  if (projectsGridEl) {
    const gridObserver = new MutationObserver(() => {
      projectsGridEl.classList.remove('is-visible');
      observeRevealTargets();
    });
    gridObserver.observe(projectsGridEl, { childList: true });
  }

  /* ==========================================================
     7. Language switch (EN / HY)
     ========================================================== */
  const langToggle = document.getElementById('langToggle');
  const langToggleLabel = document.getElementById('langToggleLabel');
  const LANG_KEY = 'portfolio-lang';

  // Only wire this up if the toggle button exists AND a translations
  // dictionary has been loaded (e.g. via a separate js/translations.js).
  // Guarded so a missing element/dictionary can't throw and silently
  // stop the rest of this script from running.
  if (langToggle && langToggleLabel && typeof translations !== 'undefined') {
    function applyLanguage(lang) {
      const dict = translations[lang] || translations.en;

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      document.documentElement.lang = lang;
      langToggleLabel.textContent = lang === 'en' ? 'HY' : 'EN';
      langToggle.setAttribute('title', lang === 'en' ? 'Switch to Armenian' : 'Անցնել անգլերենի');
      localStorage.setItem(LANG_KEY, lang);
    }

    langToggle.addEventListener('click', () => {
      const current = document.documentElement.lang === 'hy' ? 'hy' : 'en';
      applyLanguage(current === 'en' ? 'hy' : 'en');
    });

    applyLanguage(localStorage.getItem(LANG_KEY) || 'en');
  }

  /* ==========================================================
     8. Welcome banner
     ========================================================== */
  const welcomeBanner = document.getElementById('welcomeBanner');
  const welcomeDismiss = document.getElementById('welcomeDismiss');
  const WELCOME_KEY = 'portfolio-welcome-dismissed';

  if (welcomeBanner) {
    if (!sessionStorage.getItem(WELCOME_KEY)) {
      // Small delay so it doesn't compete with the hero's own entrance animation
      setTimeout(() => welcomeBanner.classList.add('is-visible'), 500);
    }

    welcomeDismiss.addEventListener('click', () => {
      welcomeBanner.classList.remove('is-visible');
      sessionStorage.setItem(WELCOME_KEY, 'true');
    });
  }

  /* ==========================================================
     5. Back to top button
     ========================================================== */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTopVisibility() {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  handleBackToTopVisibility();
  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================================
     9. Hero dashboard mockup — KPI count-up
     Purely decorative: animates the two sample numbers in the hero's
     illustrative dashboard card from 0 up to their target value once,
     on page load. Skips straight to the final value if the visitor
     prefers reduced motion.
     ========================================================== */
  const kpiValues = document.querySelectorAll('.dash-kpi__value[data-count-to]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCountUp(el) {
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (kpiValues.length) {
    setTimeout(() => {
      kpiValues.forEach(animateCountUp);
    }, prefersReducedMotion ? 0 : 950);
  }

});