/* ==========================================================================
   DISHA® — GRAPHIC DESIGNER PORTFOLIO
   js/navigation.js — Sticky Navbar, Active Spy, Mobile Drawer & Smooth Scroll
   ========================================================================== */

(function () {
  'use strict';

  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerCloseBtn');
    const fabTop = document.getElementById('fabTop');
    const desktopLinks = Array.from(document.querySelectorAll('.navbar__link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-drawer__link'));
    const allNavLinks = [...desktopLinks, ...mobileLinks];
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    if (!navbar) return;

    function handleScroll() {
      const y = window.scrollY || window.pageYOffset;
      navbar.classList.toggle('is-scrolled', y > 40);
      if (fabTop) {
        fabTop.classList.toggle('is-visible', y > 520);
      }
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    function openDrawer() {
      if (!drawer || !hamburger) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      hamburger.classList.add('is-open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      if (drawerClose) drawerClose.focus();
    }

    function closeDrawer(restoreFocus = false) {
      if (!drawer || !hamburger) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      if (restoreFocus) hamburger.focus();
    }

    if (hamburger) {
      hamburger.addEventListener('click', () => {
        if (drawer.classList.contains('is-open')) {
          closeDrawer(false);
        } else {
          openDrawer();
        }
      });
    }

    if (drawerClose) {
      drawerClose.addEventListener('click', () => closeDrawer(true));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && drawer && drawer.classList.contains('is-open')) {
        closeDrawer(false);
      }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        if (drawer && drawer.classList.contains('is-open')) {
          closeDrawer(false);
        }

        const navOffset = navbar.offsetHeight || 72;
        const topPos = targetEl.getBoundingClientRect().top + window.scrollY - (navOffset - 2);
        window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
      });
    });

    function setActiveLink(id) {
      const sectionMap = {
        home: 'home',
        about: 'about',
        portfolio: 'portfolio',
        services: 'services',
        process: 'services',
        experience: 'about',
        testimonials: 'portfolio',
        contact: 'contact'
      };
      const mapped = sectionMap[id] || id;

      allNavLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        const matches = href === `#${mapped}`;
        link.classList.toggle('is-active', matches);
        if (matches) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window && sections.length > 0) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveLink(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5]
        }
      );

      sections.forEach((sec) => spyObserver.observe(sec));
    }

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  window.PortfolioApp = window.PortfolioApp || {};
  window.PortfolioApp.initNavigation = initNavigation;
})();
