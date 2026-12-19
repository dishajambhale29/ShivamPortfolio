/* ==========================================================================
   DISHA® — GRAPHIC DESIGNER PORTFOLIO
   js/animations.js — Preloader, Scroll Reveals, Process Stepper, Custom Cursor
   ========================================================================== */

(function () {
  'use strict';

  const PROCESS_STEPS = [
    {
      step: '01',
      badge: 'Phase 01 — Immersion',
      title: 'Discover',
      subtitle: 'Understanding the brand, audience and objectives.',
      description:
        'Every unforgettable visual starts with sharp questions. We audit your existing brand presence, map competitors, unpack audience psychology, and align on commercial goals before opening a single canvas.',
      deliverables: ['Brand Discovery Workshop', 'Competitor Visual Audit', 'Audience Persona Snapshot', 'Creative Brief Sign-Off'],
      duration: 'Week 01',
      output: 'Strategic Foundation'
    },
    {
      step: '02',
      badge: 'Phase 02 — Direction',
      title: 'Strategy',
      subtitle: 'Developing a creative direction and visual concept.',
      description:
        'We translate insights into distinct visual territories — pairing moodboards, typographic voices, color energy, and spatial composition rules so we commit to a direction with real stopping power.',
      deliverables: ['2–3 Moodboard Routes', 'Typography Pairing', 'Color Palette System', 'Art Direction North Star'],
      duration: 'Week 01–02',
      output: 'Approved Direction'
    },
    {
      step: '03',
      badge: 'Phase 03 — Craft',
      title: 'Design',
      subtitle: 'Creating and refining the visual identity.',
      description:
        'Here is where concepts become magnetic visual systems. We craft logos, packaging mockups, editorial grids, and digital screens in real-world contexts — refining every pixel and curve through structured feedback rounds.',
      deliverables: ['Primary Visual Concepts', 'Real-World Mockups', '2 Revision Cycles', 'System Stress-Testing'],
      duration: 'Week 02–04',
      output: 'Refined Visual System'
    },
    {
      step: '04',
      badge: 'Phase 04 — Launch',
      title: 'Deliver',
      subtitle: 'Delivering polished, ready-to-use creative assets.',
      description:
        'Zero messy folders. You receive organized master source files, press-ready CMYK artwork, crisp RGB digital exports, and clear brand guidelines so your team can deploy consistently from day one.',
      deliverables: ['AI / EPS / PDF / SVG Masters', 'Social & Web Export Kit', 'Brand Guidelines PDF', 'Post-Launch Support'],
      duration: 'Week 04–05',
      output: 'Production-Ready Handoff'
    }
  ];

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const count = document.getElementById('preloaderCount');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function finish() {
      document.body.classList.add('is-loaded');
      if (preloader) preloader.classList.add('is-done');
    }

    if (!preloader || prefersReduced) {
      finish();
      return;
    }

    let progress = 0;
    const timer = window.setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 18) + 12);
      if (fill) fill.style.width = `${progress}%`;
      if (count) count.textContent = `${String(progress).padStart(2, '0')}%`;

      if (progress >= 100) {
        window.clearInterval(timer);
        window.setTimeout(finish, 180);
      }
    }, 65);

    // Hard safety fallback so preloader never gets stuck
    window.setTimeout(finish, 1600);
  }

  function initScrollReveals() {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initProcessStepper() {
    const listWrap = document.getElementById('processSteps');
    const detailCard = document.getElementById('processDetailCard');
    if (!listWrap || !detailCard) return;

    let activeIdx = 0;

    listWrap.innerHTML = PROCESS_STEPS.map(
      (s, i) => `
      <button
        type="button"
        class="process-step ${i === 0 ? 'is-active' : ''}"
        data-step-idx="${i}"
        role="tab"
        aria-selected="${i === 0}"
        aria-controls="processDetailCard"
      >
        <span class="process-step__num">${s.step}</span>
        <span>
          <span class="process-step__title">${s.title}</span>
          <span class="process-step__sub" style="display:block;">${s.subtitle}</span>
        </span>
        <span class="process-step__icon" aria-hidden="true">→</span>
      </button>
    `
    ).join('');

    const stepBtns = Array.from(listWrap.querySelectorAll('.process-step'));

    function renderDetail(idx) {
      activeIdx = idx;
      const item = PROCESS_STEPS[idx];

      stepBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      detailCard.classList.remove('is-swapping');
      void detailCard.offsetWidth;
      detailCard.classList.add('is-swapping');

      detailCard.innerHTML = `
        <div>
          <span class="process__detail-badge">${item.badge}</span>
          <h3 class="process__detail-title" style="margin-top:1rem;">${item.step}. ${item.title}</h3>
          <p class="process__detail-desc" style="margin-top:0.85rem;">${item.description}</p>
        </div>
        <div>
          <div class="process__deliverables-title">Key Outputs</div>
          <div class="process__deliverables">
            ${item.deliverables.map((d) => `<div class="process__deliverable">${d}</div>`).join('')}
          </div>
        </div>
        <div class="process__detail-footer">
          <span>Timeline: ${item.duration}</span>
          <span style="color:var(--accent-blue);">${item.output}</span>
        </div>
      `;
    }

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stepIdx);
        if (!Number.isNaN(idx)) renderDetail(idx);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (activeIdx + 1) % PROCESS_STEPS.length;
          renderDetail(next);
          stepBtns[next].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (activeIdx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
          renderDetail(prev);
          stepBtns[prev].focus();
        }
      });
    });

    renderDetail(0);
  }

  function initCustomCursor() {
    const canHoverFine =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canHoverFine) return;

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      },
      { passive: true }
    );

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      window.requestAnimationFrame(animateRing);
    }
    window.requestAnimationFrame(animateRing);

    document.addEventListener('mouseover', (e) => {
      const labelEl = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, [role="button"]');
      if (labelEl) {
        ring.textContent = labelEl.dataset.cursor || '';
        ring.classList.add('is-label');
        ring.classList.remove('is-hover');
      } else if (interactive) {
        ring.textContent = '';
        ring.classList.add('is-hover');
        ring.classList.remove('is-label');
      } else {
        ring.textContent = '';
        ring.classList.remove('is-hover', 'is-label');
      }
    });

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  function initHeroParallax() {
    const shapes = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!shapes.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (y > window.innerHeight * 1.2) return;
        shapes.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || '0.08');
          el.style.transform = `translate3d(0, ${y * factor}px, 0)`;
        });
      },
      { passive: true }
    );
  }

  function initDynamicYear() {
    const yearEl = document.getElementById('copyrightYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initAnimations() {
    initPreloader();
    initScrollReveals();
    initProcessStepper();
    initCustomCursor();
    initHeroParallax();
    initDynamicYear();
  }

  window.PortfolioApp = window.PortfolioApp || {};
  window.PortfolioApp.initAnimations = initAnimations;
})();
