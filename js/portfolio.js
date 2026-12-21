/* ==========================================================================
   DISHA® — GRAPHIC DESIGNER PORTFOLIO
   js/portfolio.js — 4 Curated Projects, Category Filtering & Detail Modal
   ========================================================================== */

(function () {
  'use strict';

  const CATEGORIES = [
    'All Projects',
    'Advertising Design',
    'Book Cover Design',
    'Social Media Design',
    'Corporate Advertising'
  ];

  const PROJECTS = [
    {
      id: 'handloom-sarees',
      title: 'Handloom Sarees',
      category: 'Advertising Design',
      badgeClass: 'project-card__cat--orange',
      layoutClass: 'project-card--half',
      mediaClass: 'project-card__media--portrait',
      year: '2026',
      client: 'Handloom Sarees',
      role: 'Promotional Creative & Art Direction',
      tools: 'Photoshop, Illustrator',
      shortDesc:
        'An elegant promotional advertisement celebrating Indian handloom sarees through traditional aesthetics, rich burgundy tones, and intricate golden detailing.',
      image: 'assets/images/project-handloom.jpg',
      alt: 'Luxury maroon handloom saree promotional advertisement',
      challenge:
        'Creating an advertisement that communicates the elegance of traditional Indian sarees while attracting modern fashion-conscious customers.',
      solution:
        'Combined rich burgundy and golden colour palettes, traditional textile-inspired patterns, elegant typography, and lifestyle imagery to create a premium visual presentation.',
      deliverables: [
        'Promotional Poster',
        'Typography Composition',
        'Product Presentation',
        'Brand Visual Direction',
        'Advertising Creative'
      ],
      palette: ['#800020', '#C99A45', '#F7E8CC', '#4A1B16'],
      impact: 'Designed to highlight traditional craftsmanship through a premium advertising aesthetic'
    },

    
{
  id: 'the-risk-algorithm',
  title: 'The Risk Algorithm',
  category: 'Book Cover Design',
  badgeClass: 'project-card__cat--orange',
  layoutClass: 'project-card--narrow',
  year: '2026',
  client: 'Dr. Abd Shaha',
  role: 'Book Cover Design & Typography',
  tools: 'Photoshop, Illustrator',
  shortDesc:
    'A bold financial book cover exploring the world of market uncertainty, cryptocurrency, and investment strategies through powerful typography and dark financial imagery.',
  image: 'assets/images/project-risk-algorithm.jpg',
  alt: 'The Risk Algorithm book cover featuring financial market charts, cryptocurrency coins, and bold golden typography',
  challenge:
    'Creating a visually compelling book cover that communicates financial uncertainty, market risks, and profit strategies while maintaining a strong professional editorial identity.',
  solution:
    'Combined a dark stock market background, cryptocurrency imagery, bold golden typography, and a clean text hierarchy to create a modern and impactful financial book cover.',
  deliverables: [
    'Front Book Cover Design',
    'Typography & Layout Design',
    'Financial Image Composition',
    'Colour & Visual Direction',
    'Print-ready Artwork'
  ],
  palette: ['#080A0B', '#FFC45C', '#FFFFFF', '#59452B'],
  impact:
    'Created a bold financial editorial cover highlighting the relationship between market risk and profitability'
},

    {
      id: 'christmas-greetings',
      title: 'Merry Christmas',
      category: 'Social Media Design',
      badgeClass: 'project-card__cat--orange',
      layoutClass: 'project-card--half',
      mediaClass: 'project-card__media--square',
      year: '2026',
      client: 'Corporate Holiday Campaign',
      role: 'Festive Campaign & Creative Design',
      tools: 'Photoshop, Illustrator',
      shortDesc:
        'A festive Christmas greeting creative combining holiday storytelling, warm office photography, elegant typography, and traditional seasonal colours.',
      image: 'assets/images/project-christmas.jpg',
      alt: 'Christmas greeting creative featuring Santa Claus and office celebrations',
      challenge:
        'Creating a festive greeting that feels warm, memorable, and suitable for professional corporate communication.',
      solution:
        'Combined festive red and green colours, golden decorative elements, Christmas imagery, and elegant script typography to deliver a cheerful seasonal composition.',
      deliverables: [
        'Christmas Greeting Creative',
        'Social Media Artwork',
        'Festive Typography',
        'Visual Composition',
        'Seasonal Campaign Design'
      ],
      palette: ['#A71920', '#164B27', '#D5A43B', '#FFF4DF'],
      impact: 'Developed a festive visual concept for corporate holiday communication'
    },

    {
      id: 'veelee-hiring',
      title: 'Veelee Creations Hiring',
      category: 'Corporate Advertising',
      badgeClass: 'project-card__cat--blue',
      layoutClass: 'project-card--half',
      mediaClass: 'project-card__media--square',
      year: '2026',
      client: 'Veelee Creations',
      role: 'Recruitment Poster & Advertising Design',
      tools: 'Photoshop, Illustrator',
      shortDesc:
        'A professional recruitment advertisement designed to promote interior design job openings using modern office imagery, structured information, and bold typography.',
      image: 'assets/images/project-veelee.jpg',
      alt: 'Veelee Creations interior designer recruitment advertisement',
      challenge:
        'Presenting multiple job opportunities, qualifications, responsibilities, and contact information in a single easy-to-read promotional layout.',
      solution:
        'Created a structured corporate layout with a strong hiring headline, interior photography, clearly separated job descriptions, and an organised contact information section.',
      deliverables: [
        'Recruitment Poster',
        'Corporate Advertising Creative',
        'Job Information Layout',
        'Typography & Icon Design',
        'Contact Information Section'
      ],
      palette: ['#263B3D', '#E7C58F', '#F5F2EA', '#222222'],
      impact: 'Created an organised recruitment creative highlighting two interior design job positions'
    }
  ];


  // Reliable inline SVG fallback data URI in case an image is missing or fails to load
  function createFallbackSvg(title, category, accentHex) {
    const safeTitle = title.replace(/[<>&'"]/g, '');
    const safeCat = category.replace(/[<>&'"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <rect width="800" height="600" fill="${accentHex || '#3155FF'}"/>
      <circle cx="660" cy="140" r="180" fill="#C7FF3D" opacity="0.9"/>
      <rect x="60" y="340" width="260" height="200" fill="#171717"/>
      <rect x="88" y="368" width="204" height="144" fill="#FF7043"/>
      <text x="60" y="120" font-family="monospace" font-size="24" font-weight="bold" fill="#FFFFFF">${safeCat.toUpperCase()}</text>
      <text x="60" y="210" font-family="sans-serif" font-size="56" font-weight="900" fill="#FFFFFF">${safeTitle}</text>
      <text x="60" y="258" font-family="monospace" font-size="18" fill="#171717">DISHA® STUDIO ARCHIVE</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function initPortfolio() {
    const filtersWrap = document.getElementById('portfolioFilters');
    const grid = document.getElementById('portfolioGrid');
    const countLabel = document.getElementById('portfolioCount');
    const activeCatLabel = document.getElementById('portfolioActiveCat');

    // Modal elements
    const modal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalClose = document.getElementById('modalClose');
    const modalStageImg = document.getElementById('modalStageImg');
    const modalStageBadge = document.getElementById('modalStageBadge');
    const modalGallery = document.getElementById('modalGallery');
    const modalTopCat = document.getElementById('modalTopCat');
    const modalTopYear = document.getElementById('modalTopYear');
    const modalTitle = document.getElementById('modalTitle');
    const modalClient = document.getElementById('modalClient');
    const modalRole = document.getElementById('modalRole');
    const modalTools = document.getElementById('modalTools');
    const modalImpact = document.getElementById('modalImpact');
    const modalChallenge = document.getElementById('modalChallenge');
    const modalSolution = document.getElementById('modalSolution');
    const modalDeliverables = document.getElementById('modalDeliverables');
    const modalSwatches = document.getElementById('modalSwatches');
    const modalPrevBtn = document.getElementById('modalPrevBtn');
    const modalNextBtn = document.getElementById('modalNextBtn');
    const modalInquireBtn = document.getElementById('modalInquireBtn');

    if (!filtersWrap || !grid) return;

    let activeCategory = 'All Projects';
    let currentModalIndex = 0;
    let lastTriggerEl = null;

    // 1. Render category filter buttons with accurate counts
    filtersWrap.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat === 'All Projects'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.category === cat).length;
      const isActive = cat === activeCategory;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? 'is-active' : ''}"
          data-filter="${cat}"
          aria-pressed="${isActive}"
        >
          <span>${cat}</span>
          <span class="filter-btn__count">(${count})</span>
        </button>
      `;
    }).join('');

    // 2. Render project cards
    grid.innerHTML = PROJECTS.map((project, idx) => {
      const fallbackColor = project.palette[0] || '#3155FF';
      const num = String(idx + 1).padStart(2, '0');
      return `
        <article
          class="project-card ${project.layoutClass}"
          data-category="${project.category}"
          data-project-id="${project.id}"
          data-cursor="VIEW"
          tabindex="0"
          role="button"
          aria-label="View project details for ${project.title}, ${project.category}"
        >
          <div class="project-card__media ${project.mediaClass || ''}">
            <img
              src="${project.image}"
              alt="${project.alt}"
              loading="lazy"
              decoding="async"
              data-fallback-title="${project.title}"
              data-fallback-cat="${project.category}"
              data-fallback-color="${fallbackColor}"
            />
            <span class="project-card__index">${num}</span>
            <span class="project-card__year">${project.year}</span>
            <div class="project-card__overlay" aria-hidden="true">
              <span class="project-card__view-badge">View Case Study ↗</span>
            </div>
          </div>
          <div class="project-card__body">
            <div class="project-card__top">
              <span class="project-card__cat ${project.badgeClass}">${project.category}</span>
            </div>
            <h3 class="project-card__title">${project.title}</h3>
            <p class="project-card__desc">${project.shortDesc}</p>
            <div class="project-card__footer">
              <span>${project.client}</span>
              <span class="project-card__arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach image error fallback safely
    grid.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', function onErr() {
        img.removeEventListener('error', onErr);
        img.src = createFallbackSvg(
          img.dataset.fallbackTitle || 'Project',
          img.dataset.fallbackCat || 'Design',
          img.dataset.fallbackColor || '#3155FF'
        );
      });
    });

    const cards = Array.from(grid.querySelectorAll('.project-card'));
    const filterBtns = Array.from(filtersWrap.querySelectorAll('.filter-btn'));

    function updateMetaCount(visibleCount, category) {
      if (countLabel) {
        countLabel.textContent = `Showing ${visibleCount} of ${PROJECTS.length} projects`;
      }
      if (activeCatLabel) {
        activeCatLabel.textContent = `Collection: ${category}`;
      }
    }

    updateMetaCount(PROJECTS.length, activeCategory);

    // 3. Smooth filtering
    function applyFilter(category) {
      activeCategory = category;

      filterBtns.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      grid.classList.toggle('is-filtered', category !== 'All Projects');

      let visibleCount = 0;
      cards.forEach((card) => {
        const matches = category === 'All Projects' || card.dataset.category === category;
        if (matches) {
          visibleCount += 1;
          card.classList.remove('is-hidden', 'is-fading-out');
          card.classList.remove('is-entering');
          // Trigger reflow for crisp pop-in animation
          void card.offsetWidth;
          card.classList.add('is-entering');
        } else {
          card.classList.add('is-hidden');
          card.classList.remove('is-entering');
        }
      });

      updateMetaCount(visibleCount, category);
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'All Projects');
      });
    });

    // 4. Project Detail Modal with interactive image gallery switcher
    function setStageView(view) {
      if (!modalStageImg || !modalStageBadge) return;
      modalStageImg.src = view.src;
      modalStageImg.alt = view.alt;
      modalStageBadge.textContent = view.label;
      modalStageImg.style.objectFit = view.objectFit || 'contain';
      modalStageImg.style.objectPosition = view.objectPosition || 'center center';
      modalStageImg.style.transform = view.scale ? `scale(${view.scale})` : 'scale(1)';
    }

    function createSpecimenBoardSvg(project) {
      const [c0, c1, c2, c3] = project.palette;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750">
        <rect width="1200" height="750" fill="#F7F6F2"/>
        <rect x="48" y="48" width="1104" height="654" fill="none" stroke="#171717" stroke-width="4"/>
        <text x="88" y="128" font-family="monospace" font-size="24" font-weight="bold" fill="#171717">VISUAL SYSTEM BOARD — ${project.year}</text>
        <text x="88" y="236" font-family="sans-serif" font-size="88" font-weight="900" fill="#171717">${project.title.toUpperCase().replace(/[<>&'"]/g, '')}</text>
        <text x="88" y="294" font-family="monospace" font-size="26" fill="#3155FF">${project.category.toUpperCase()} / ${project.role.toUpperCase().replace(/[<>&'"]/g, '')}</text>
        <rect x="88" y="346" width="240" height="240" fill="${c0 || '#171717'}" stroke="#171717" stroke-width="4"/>
        <rect x="352" y="346" width="240" height="240" fill="${c1 || '#F7F6F2'}" stroke="#171717" stroke-width="4"/>
        <rect x="616" y="346" width="240" height="240" fill="${c2 || '#C7FF3D'}" stroke="#171717" stroke-width="4"/>
        <rect x="880" y="346" width="232" height="240" fill="${c3 || '#FF7043'}" stroke="#171717" stroke-width="4"/>
        <text x="88" y="628" font-family="monospace" font-size="22" font-weight="bold" fill="#171717">${(c0 || '').toUpperCase()}</text>
        <text x="352" y="628" font-family="monospace" font-size="22" font-weight="bold" fill="#171717">${(c1 || '').toUpperCase()}</text>
        <text x="616" y="628" font-family="monospace" font-size="22" font-weight="bold" fill="#171717">${(c2 || '').toUpperCase()}</text>
        <text x="880" y="628" font-family="monospace" font-size="22" font-weight="bold" fill="#171717">${(c3 || '').toUpperCase()}</text>
        <text x="88" y="676" font-family="monospace" font-size="18" fill="#555550">TOOLS: ${project.tools.toUpperCase()}</text>
      </svg>`;
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function populateModal(index) {
      currentModalIndex = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
      const project = PROJECTS[currentModalIndex];
      const fallbackSrc = createFallbackSvg(project.title, project.category, project.palette[0]);
      const specimenSrc = createSpecimenBoardSvg(project);

      // Build 3 interactive gallery views
      const views = [
        {
          label: '01 / Hero Showcase',
          src: project.image,
          alt: project.alt,
          objectFit: 'contain',
          objectPosition: 'center center',
          scale: 1
        },
        {
          label: '02 / Detail Close-Up',
          src: project.image,
          alt: `${project.title} detailed close-up crop`,
          objectFit: 'cover',
          objectPosition: 'center 35%',
          scale: 1.48
        },
        {
          label: '03 / Color & System Board',
          src: specimenSrc,
          alt: `${project.title} brand color palette and visual system specimen`,
          objectFit: 'contain',
          objectPosition: 'center center',
          scale: 1
        }
      ];

      if (modalTopCat) modalTopCat.textContent = project.category;
      if (modalTopYear) modalTopYear.textContent = `${project.year} • ${String(currentModalIndex + 1).padStart(2, '0')}/${String(PROJECTS.length).padStart(2, '0')}`;
      if (modalTitle) modalTitle.textContent = project.title;
      if (modalClient) modalClient.textContent = project.client;
      if (modalRole) modalRole.textContent = project.role;
      if (modalTools) modalTools.textContent = project.tools;
      if (modalImpact) modalImpact.textContent = project.impact;
      if (modalChallenge) modalChallenge.textContent = project.challenge;
      if (modalSolution) modalSolution.textContent = project.solution;

      if (modalDeliverables) {
        modalDeliverables.innerHTML = project.deliverables
          .map((item) => `<span class="service-card__tag">${item}</span>`)
          .join('');
      }

      if (modalSwatches) {
        modalSwatches.innerHTML = project.palette
          .map(
            (hex) => `
            <div class="modal__swatch">
              <span class="modal__swatch-color" style="background:${hex}" aria-hidden="true"></span>
              <span>${hex}</span>
            </div>`
          )
          .join('');
      }

      if (modalStageImg) {
        modalStageImg.onerror = () => {
          modalStageImg.onerror = null;
          modalStageImg.src = fallbackSrc;
        };
      }

      setStageView(views[0]);

      if (modalGallery) {
        modalGallery.innerHTML = views
          .map(
            (view, vIdx) => `
            <button
              type="button"
              class="modal__thumb ${vIdx === 0 ? 'is-active' : ''}"
              data-view-idx="${vIdx}"
              aria-label="View ${view.label}"
            >
              <img src="${view.src}" alt="${view.label}" style="object-position:${view.objectPosition};${view.scale > 1 ? `transform:scale(${view.scale});` : ''}" />
            </button>`
          )
          .join('');

        const thumbs = Array.from(modalGallery.querySelectorAll('.modal__thumb'));
        thumbs.forEach((thumb) => {
          const tImg = thumb.querySelector('img');
          if (tImg) {
            tImg.addEventListener('error', function onThumbErr() {
              tImg.removeEventListener('error', onThumbErr);
              tImg.src = fallbackSrc;
            });
          }
          thumb.addEventListener('click', () => {
            const vIdx = Number(thumb.dataset.viewIdx);
            if (!Number.isNaN(vIdx) && views[vIdx]) {
              setStageView(views[vIdx]);
              thumbs.forEach((t, i) => t.classList.toggle('is-active', i === vIdx));
            }
          });
        });
      }

      // Wire "Start Similar Project" button to pre-select service in contact form
      if (modalInquireBtn) {
        const serviceMap = {
          'Advertising Design': 'Marketing Materials',
          'Book Cover Design': 'Poster & Print Design',
          'Social Media Design': 'Social Media Creatives',
          'Corporate Advertising': 'Poster & Print Design',
          Branding: 'Brand Identity Design',
          'Logo Design': 'Logo Design',
          'Poster Design': 'Poster & Print Design',
          'Packaging Design': 'Packaging Design',
          'UI/UX Design': 'UI/UX Design',
          Illustration: 'Marketing Materials',
          'Print Design': 'Poster & Print Design'
        };
        modalInquireBtn.dataset.servicePrefill = serviceMap[project.category] || 'Brand Identity Design';
      }
    }

    function openModal(index, triggerEl) {
      if (!modal) return;
      lastTriggerEl = triggerEl || document.activeElement;
      populateModal(index);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => openModal(idx, card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(idx, card);
        }
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener('click', () => populateModal(currentModalIndex - 1));
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener('click', () => populateModal(currentModalIndex + 1));
    }

    if (modalInquireBtn) {
      modalInquireBtn.addEventListener('click', () => {
        const prefill = modalInquireBtn.dataset.servicePrefill;
        closeModal();
        if (prefill && window.PortfolioApp && typeof window.PortfolioApp.selectServiceAndScroll === 'function') {
          window.PortfolioApp.selectServiceAndScroll(prefill);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        populateModal(currentModalIndex - 1);
      } else if (e.key === 'ArrowRight') {
        populateModal(currentModalIndex + 1);
      }
    });
  }

  window.PortfolioApp = window.PortfolioApp || {};
  window.PortfolioApp.initPortfolio = initPortfolio;
})();
