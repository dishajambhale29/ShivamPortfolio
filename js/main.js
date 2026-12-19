

(function () {
  'use strict';

  function boot() {
    const app = window.PortfolioApp || {};
    const initializers = [
      ['Animations', app.initAnimations],
      ['Navigation', app.initNavigation],
      ['Portfolio', app.initPortfolio],
      ['Testimonials', app.initTestimonials],
      ['Contact', app.initContact]
    ];

    initializers.forEach(([name, fn]) => {
      if (typeof fn !== 'function') return;
      try {
        fn();
      } catch (err) {
        console.error(`[PortfolioApp] Failed to initialize ${name}:`, err);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
