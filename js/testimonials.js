/* ==========================================================================
   DISHA® — GRAPHIC DESIGNER PORTFOLIO
   js/testimonials.js — Interactive Testimonial Slider (Arrows, Dots, Swipe)
   ========================================================================== */

(function () {
  'use strict';

  const TESTIMONIALS = [
    {
      initials: 'RN',
      avatarClass: 'testimonial-slide__avatar--lime',
      name: 'Rohan Nair',
      role: 'Founder & CEO, KORA Botanicals',
      project: 'Brand Identity & Packaging',
      rating: 5,
      quote:
        'Shivam completely redefined how our brand shows up in the world. Our unboxing experience turned into our strongest organic growth channel — wholesale inquiries tripled in the first quarter after launch.'
    },
    {
      initials: 'MP',
      avatarClass: 'testimonial-slide__avatar--blue',
      name: 'Maya Patel',
      role: 'Creative Producer, FORMA Biennale',
      project: 'Poster Series & Exhibition Print',
      rating: 5,
      quote:
        'Rarely do you find a designer who pairs raw editorial boldness with razor-sharp production discipline. Every poster, wayfinding totem, and catalog spread came back press-ready and unforgettable.'
    },
    {
      initials: 'AK',
      avatarClass: 'testimonial-slide__avatar--orange',
      name: 'Arjun Kapoor',
      role: 'Head of Product, TEMPO Labs',
      project: 'UI/UX & Design System',
      rating: 5,
      quote:
        'Working with Disha felt like adding an entire brand studio to our product team. She built a joyful visual language and Figma component system that cut our engineering handoff time in half.'
    },
    {
      initials: 'SC',
      avatarClass: 'testimonial-slide__avatar--dark',
      name: 'Sanya Chatterjee',
      role: 'Marketing Director, Solstice Audio',
      project: 'Social Campaign & Launch Kit',
      rating: 5,
      quote:
        'Our launch campaign finally stopped looking like every other audio brand on the feed. Engagement jumped 180%, and every single asset — from carousels to packaging stickers — felt cohesive and electric.'
    }
  ];

  function renderStars(count) {
    const starSvg =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
    return Array.from({ length: count }, () => starSvg).join('');
  }

  function initTestimonials() {
    const track = document.getElementById('testimonialsTrack');
    const dotsWrap = document.getElementById('testimonialsDots');
    const counter = document.getElementById('testimonialsCounter');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const viewport = document.getElementById('testimonialsViewport');

    if (!track || !dotsWrap || !counter) return;

    let current = 0;
    let autoplayTimer = null;
    const total = TESTIMONIALS.length;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    track.innerHTML = TESTIMONIALS.map(
      (item, idx) => `
      <article class="testimonial-slide" role="group" aria-roledescription="slide" aria-label="Testimonial ${idx + 1} of ${total}">
        <div class="testimonial-slide__author">
          <div class="testimonial-slide__avatar ${item.avatarClass}" aria-hidden="true">${item.initials}</div>
          <div>
            <div class="testimonial-slide__name">${item.name}</div>
            <div class="testimonial-slide__role">${item.role}</div>
          </div>
          <span class="testimonial-slide__project">${item.project}</span>
        </div>
        <div class="testimonial-slide__content">
          <div class="testimonial-slide__stars" role="img" aria-label="${item.rating} out of 5 stars">
            ${renderStars(item.rating)}
          </div>
          <blockquote class="testimonial-slide__quote">“${item.quote}”</blockquote>
        </div>
      </article>
    `
    ).join('');

    dotsWrap.innerHTML = TESTIMONIALS.map(
      (_, idx) =>
        `<button class="testimonials__dot ${idx === 0 ? 'is-active' : ''}" type="button" data-slide="${idx}" aria-label="Go to testimonial ${idx + 1}" aria-pressed="${idx === 0}"></button>`
    ).join('');

    const dots = Array.from(dotsWrap.querySelectorAll('.testimonials__dot'));

    function updateSlide(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      dots.forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    }

    function startAutoplay() {
      if (prefersReduced) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(() => updateSlide(current + 1), 6500);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        updateSlide(current - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        updateSlide(current + 1);
        startAutoplay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = Number(dot.dataset.slide);
        if (!Number.isNaN(target)) {
          updateSlide(target);
          startAutoplay();
        }
      });
    });

    // Keyboard navigation when focused inside viewport/controls
    const shell = document.querySelector('.testimonials__shell');
    if (shell) {
      shell.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          updateSlide(current - 1);
          startAutoplay();
        } else if (e.key === 'ArrowRight') {
          updateSlide(current + 1);
          startAutoplay();
        }
      });

      shell.addEventListener('mouseenter', stopAutoplay);
      shell.addEventListener('mouseleave', startAutoplay);
      shell.addEventListener('focusin', stopAutoplay);
      shell.addEventListener('focusout', startAutoplay);
    }

    // Touch swipe support
    if (viewport) {
      let touchStartX = 0;
      let touchEndX = 0;

      viewport.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
          stopAutoplay();
        },
        { passive: true }
      );

      viewport.addEventListener(
        'touchend',
        (e) => {
          touchEndX = e.changedTouches[0].screenX;
          const diff = touchStartX - touchEndX;
          if (Math.abs(diff) > 45) {
            updateSlide(diff > 0 ? current + 1 : current - 1);
          }
          startAutoplay();
        },
        { passive: true }
      );
    }

    updateSlide(0);
    startAutoplay();
  }

  window.PortfolioApp = window.PortfolioApp || {};
  window.PortfolioApp.initTestimonials = initTestimonials;
})();
