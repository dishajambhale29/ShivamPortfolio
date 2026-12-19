

(function () {
  'use strict';

  /* ========================================================================
     SINGLE CONFIGURATION OBJECT — EDIT YOUR REAL CONTACT DETAILS HERE
     ------------------------------------------------------------------------
     whatsappNumber: Country code + number ONLY (NO '+' symbol, NO spaces).
                     Example for India (+91 98765 43210): '919876543210'
     ======================================================================== */
  const CONTACT_CONFIG = {
    whatsappNumber: '918788807064',
    designerEmail: 'shivamjambhale@gmail.com',
    designerName: 'Shivam'
  };

  function showToast(message, type = 'success', duration = 5200) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type !== 'success' ? `toast--${type}` : ''}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    const text = document.createElement('span');
    text.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast__close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '×';

    closeBtn.addEventListener('click', () => toast.remove());
    toast.append(text, closeBtn);
    container.appendChild(toast);

    window.setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, duration);
  }

  function buildInquiryMessage(data) {
    return [
      'Hello! You have received a new portfolio inquiry.',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget}`,
      '',
      'Message:',
      data.message
    ].join('\n');
  }

  function buildWhatsAppUrl(message) {
    const cleanNumber = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  }

  function buildMailtoUrl(data, message) {
    const subject = `Portfolio Inquiry — ${data.service} (${data.name})`;
    return `mailto:${CONTACT_CONFIG.designerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  function selectServiceAndScroll(serviceName) {
    const serviceSelect = document.getElementById('contactService');
    const contactSection = document.getElementById('contact');
    const navbar = document.getElementById('navbar');

    if (serviceSelect) {
      const optionExists = Array.from(serviceSelect.options).some(
        (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
      );
      if (optionExists) {
        serviceSelect.value = serviceName;
        serviceSelect.dispatchEvent(new Event('change'));
      }
    }

    if (contactSection) {
      const navOffset = navbar ? navbar.offsetHeight : 72;
      const topPos = contactSection.getBoundingClientRect().top + window.scrollY - (navOffset - 2);
      window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('contactName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    }
  }

  function initContact() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const phoneEl = document.getElementById('contactPhone');
    const serviceEl = document.getElementById('contactService');
    const budgetEl = document.getElementById('contactBudget');
    const messageEl = document.getElementById('contactMessage');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const submitText = document.getElementById('contactSubmitText');
    const mailtoFallbackBtn = document.getElementById('mailtoQuickBtn');

    // Direct WhatsApp links across the page (sync automatically with CONTACT_CONFIG)
    document.querySelectorAll('[data-wa-direct]').forEach((link) => {
      const defaultMsg =
        link.dataset.waMessage ||
        `Hello ${CONTACT_CONFIG.designerName}! I visited your portfolio website and would love to discuss a design project.`;
      link.setAttribute('href', buildWhatsAppUrl(defaultMsg));
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-email-direct]').forEach((link) => {
      link.setAttribute('href', `mailto:${CONTACT_CONFIG.designerEmail}`);
      if (link.dataset.fillEmail === 'true') {
        link.textContent = CONTACT_CONFIG.designerEmail;
      }
    });

    const waPanel = document.getElementById('waResultPanel');
    const waPreview = document.getElementById('waMessagePreview');
    const waOpenAgain = document.getElementById('waOpenAgainBtn');
    const waMailtoBtn = document.getElementById('waMailtoFallbackBtn');
    const waCopyBtn = document.getElementById('waCopyMsgBtn');

    // Validation rules
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(inputEl, message) {
      const field = inputEl.closest('.form-field');
      if (!field) return false;
      const errSpan = field.querySelector('.form-error');
      if (message) {
        field.classList.add('has-error');
        inputEl.setAttribute('aria-invalid', 'true');
        if (errSpan) errSpan.textContent = message;
        return false;
      }
      field.classList.remove('has-error');
      inputEl.removeAttribute('aria-invalid');
      if (errSpan) errSpan.textContent = '';
      return true;
    }

    function validateField(inputEl) {
      const val = (inputEl.value || '').trim();
      switch (inputEl.id) {
        case 'contactName':
          if (!val) return setFieldError(inputEl, 'Please enter your full name.');
          if (val.length < 2) return setFieldError(inputEl, 'Name must be at least 2 characters.');
          return setFieldError(inputEl, '');

        case 'contactEmail':
          if (!val) return setFieldError(inputEl, 'Please enter your email address.');
          if (!emailRegex.test(val)) return setFieldError(inputEl, 'Please enter a valid email address (e.g. name@domain.com).');
          return setFieldError(inputEl, '');

        case 'contactPhone': {
          if (!val) return setFieldError(inputEl, 'Please enter your phone or WhatsApp number.');
          const digits = val.replace(/\D/g, '');
          if (!/^[+\d\s()-]+$/.test(val) || digits.length < 10 || digits.length > 15) {
            return setFieldError(inputEl, 'Enter a valid phone number (10–15 digits, country code optional).');
          }
          return setFieldError(inputEl, '');
        }

        case 'contactService':
          if (!val) return setFieldError(inputEl, 'Please select the service you need.');
          return setFieldError(inputEl, '');

        case 'contactBudget':
          if (!val) return setFieldError(inputEl, 'Please choose an estimated project budget.');
          return setFieldError(inputEl, '');

        case 'contactMessage':
          if (!val) return setFieldError(inputEl, 'Please tell us a bit about your project.');
          if (val.length < 12) return setFieldError(inputEl, 'Please share at least 12 characters about your goals.');
          return setFieldError(inputEl, '');

        default:
          return true;
      }
    }

    const fields = [nameEl, emailEl, phoneEl, serviceEl, budgetEl, messageEl].filter(Boolean);

    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-field')?.classList.contains('has-error')) {
          validateField(field);
        }
      });
      field.addEventListener('change', () => {
        if (field.closest('.form-field')?.classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    // Wire quick "Email Instead" button before submit
    if (mailtoFallbackBtn) {
      mailtoFallbackBtn.addEventListener('click', () => {
        const data = {
          name: (nameEl?.value || '').trim() || '[Your Name]',
          email: (emailEl?.value || '').trim() || '[Your Email]',
          phone: (phoneEl?.value || '').trim() || '[Your Phone]',
          service: (serviceEl?.value || '').trim() || 'Design Inquiry',
          budget: (budgetEl?.value || '').trim() || 'To Be Discussed',
          message: (messageEl?.value || '').trim() || 'Hi, I would like to discuss a project.'
        };
        const msg = buildInquiryMessage(data);
        window.location.href = buildMailtoUrl(data, msg);
      });
    }

    let lastGeneratedMessage = '';

    if (waCopyBtn) {
      waCopyBtn.addEventListener('click', async () => {
        if (!lastGeneratedMessage) return;
        try {
          await navigator.clipboard.writeText(lastGeneratedMessage);
          showToast('Inquiry message copied to clipboard!', 'success');
        } catch {
          showToast('Could not copy automatically. Please select the text above.', 'warning');
        }
      });
    }

    // Wire service cards' Contact CTAs
    document.querySelectorAll('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = btn.dataset.selectService;
        if (svc) selectServiceAndScroll(svc);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validate all fields
      let firstInvalid = null;
      let allValid = true;
      fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        showToast('Please fix the highlighted fields before continuing.', 'error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Show loading state
      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Preparing WhatsApp Inquiry…';

      const data = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        phone: phoneEl.value.trim(),
        service: serviceEl.value.trim(),
        budget: budgetEl.value.trim(),
        message: messageEl.value.trim()
      };

      const formattedMessage = buildInquiryMessage(data);
      const waUrl = buildWhatsAppUrl(formattedMessage);
      const mailtoUrl = buildMailtoUrl(data, formattedMessage);
      lastGeneratedMessage = formattedMessage;

      window.setTimeout(() => {
        try {
          const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');

          if (waPreview) waPreview.textContent = formattedMessage;
          if (waOpenAgain) waOpenAgain.setAttribute('href', waUrl);
          if (waMailtoBtn) waMailtoBtn.setAttribute('href', mailtoUrl);
          if (waPanel) {
            waPanel.classList.add('is-visible');
            waPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }

          if (popup) {
            showToast(
              'WhatsApp opened with your pre-filled inquiry. Please press Send in WhatsApp to deliver it.',
              'info',
              6500
            );
          } else {
            showToast(
              'Your inquiry is ready! If your browser blocked the popup, click "Open in WhatsApp" below or use the Email fallback.',
              'warning',
              7000
            );
          }
        } catch {
          showToast(
            'Could not launch WhatsApp automatically. Please use the buttons below or send via email.',
            'error',
            6500
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitText) submitText.textContent = 'Continue to WhatsApp';
        }
      }, 480);
    });
  }

  window.PortfolioApp = window.PortfolioApp || {};
  window.PortfolioApp.initContact = initContact;
  window.PortfolioApp.selectServiceAndScroll = selectServiceAndScroll;
  window.PortfolioApp.CONTACT_CONFIG = CONTACT_CONFIG;
  window.PortfolioApp.showToast = showToast;
})();
