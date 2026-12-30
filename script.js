/* ==========================================================================
   TRADE FOREX WITH SOLOMON — Vanilla JavaScript
   No frameworks. Clean, accessible interactivity & WhatsApp integration.
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '233540834343';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Enable progressive reveal class only when JS executes
  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll Shadow & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');

  const handleScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', y > 520);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION ? 'auto' : 'smooth',
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Responsive Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !isOpen;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Navigation Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;
        const activeId = `#${visible[0].target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeId);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations & 70/30 Donut Chart Animation
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const donutFills = Array.from(document.querySelectorAll('.donut-fill'));
  const DONUT_CIRCUMFERENCE = 2 * Math.PI * 48; // r = 48

  const animateDonuts = () => {
    donutFills.forEach((circle) => {
      const pct = Number(circle.dataset.percent || 0);
      const offset = DONUT_CIRCUMFERENCE * (1 - pct / 100);
      circle.style.strokeDasharray = String(DONUT_CIRCUMFERENCE);
      circle.style.strokeDashoffset = String(offset);
    });
  };

  const equitySegments = Array.from(document.querySelectorAll('.equity-bar-segment'));
  const equityBars = Array.from(document.querySelectorAll('.eq-col-bar'));

  const animateEquityViz = () => {
    equitySegments.forEach((seg) => {
      const target = Number(seg.dataset.targetWidth || 0);
      seg.style.width = `${target}%`;
    });
    equityBars.forEach((bar) => {
      const target = Number(bar.dataset.targetHeight || 0);
      bar.style.height = `${target}%`;
    });
  };

  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    animateDonuts();
    animateEquityViz();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('investment-panel')) {
              animateDonuts();
            }
            if (entry.target.classList.contains('perf-viz-card')) {
              animateEquityViz();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Hypothetical 70 / 30 Profit-Split Calculator
     ------------------------------------------------------------------------ */
  const calcCurrency = document.getElementById('calcCurrency');
  const calcInput = document.getElementById('calcProfitInput');
  const calcInvestorOut = document.getElementById('calcInvestorOut');
  const calcTeamOut = document.getElementById('calcTeamOut');

  const formatMoney = (symbol, amount) => {
    const formatted = amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${symbol}${formatted}`;
  };

  const updateSplitCalculator = () => {
    if (!calcCurrency || !calcInput || !calcInvestorOut || !calcTeamOut) return;
    const raw = parseFloat(calcInput.value);
    const profit = Number.isFinite(raw) && raw > 0 ? raw : 0;
    const symbol = calcCurrency.value || 'GH₵';
    calcInvestorOut.textContent = formatMoney(symbol, profit * 0.7);
    calcTeamOut.textContent = formatMoney(symbol, profit * 0.3);
  };

  if (calcCurrency && calcInput) {
    calcCurrency.addEventListener('change', updateSplitCalculator);
    calcInput.addEventListener('input', updateSplitCalculator);
    updateSplitCalculator();
  }

  /* ------------------------------------------------------------------------
     7. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  const accordionItems = Array.from(document.querySelectorAll('#faqAccordion .accordion-item'));

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Close sibling items for clean focus
      accordionItems.forEach((other) => {
        if (other !== item) {
          const otherTrigger = other.querySelector('.accordion-trigger');
          const otherPanel = other.querySelector('.accordion-panel');
          other.classList.remove('is-open');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      const nextOpen = !isOpen;
      item.classList.toggle('is-open', nextOpen);
      trigger.setAttribute('aria-expanded', String(nextOpen));
      panel.hidden = !nextOpen;
    });
  });

  /* ------------------------------------------------------------------------
     8. Contact Form — Client-Side Validation & WhatsApp Message Builder
     ------------------------------------------------------------------------ */
  const form = document.getElementById('whatsappContactForm');
  const formStatus = document.getElementById('formStatus');
  const formStatusText = document.getElementById('formStatusText');
  const formWhatsAppLink = document.getElementById('formWhatsAppLink');
  const copyMessageBtn = document.getElementById('copyMessageBtn');

  let lastCompiledMessage = '';

  const setFieldError = (field, errorId, message) => {
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = message;
    if (field) {
      field.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', String(Boolean(message)));
    }
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = document.getElementById('fullName');
      const whatsappNumber = document.getElementById('whatsappNumber');
      const emailAddress = document.getElementById('emailAddress');
      const investmentInterest = document.getElementById('investmentInterest');
      const messageField = document.getElementById('message');

      let valid = true;

      if (!fullName.value.trim() || fullName.value.trim().length < 2) {
        setFieldError(fullName, 'fullNameError', 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError(fullName, 'fullNameError', '');
      }

      const cleanedPhone = whatsappNumber.value.replace(/[^\d+]/g, '');
      if (cleanedPhone.length < 7) {
        setFieldError(whatsappNumber, 'whatsappNumberError', 'Please enter a valid WhatsApp number.');
        valid = false;
      } else {
        setFieldError(whatsappNumber, 'whatsappNumberError', '');
      }

      const emailVal = emailAddress.value.trim();
      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailAddress, 'emailAddressError', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailAddress, 'emailAddressError', '');
      }

      if (!investmentInterest.value) {
        setFieldError(investmentInterest, 'investmentInterestError', 'Please select your area of interest.');
        valid = false;
      } else {
        setFieldError(investmentInterest, 'investmentInterestError', '');
      }

      if (!messageField.value.trim() || messageField.value.trim().length < 5) {
        setFieldError(messageField, 'messageError', 'Please enter a brief message.');
        valid = false;
      } else {
        setFieldError(messageField, 'messageError', '');
      }

      if (!valid) {
        if (formStatus) formStatus.hidden = true;
        return;
      }

      const lines = [
        'Hello Solomon, I visited your Trade Forex with Solomon website.',
        '',
        `Name: ${fullName.value.trim()}`,
        `WhatsApp: ${whatsappNumber.value.trim()}`,
        emailVal ? `Email: ${emailVal}` : null,
        `Interest: ${investmentInterest.value}`,
        `Message: ${messageField.value.trim()}`,
      ].filter((line) => line !== null);

      lastCompiledMessage = lines.join('\n');
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastCompiledMessage)}`;

      if (formWhatsAppLink) {
        formWhatsAppLink.href = waUrl;
      }
      if (formStatusText) {
        formStatusText.textContent =
          'Your message is ready. Because this is a static website with no backend server, click the button below to send it directly to Solomon on WhatsApp (or copy the text).';
      }
      if (formStatus) {
        formStatus.hidden = false;
      }
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      if (!lastCompiledMessage) return;
      try {
        await navigator.clipboard.writeText(lastCompiledMessage);
        copyMessageBtn.textContent = 'Copied';
        setTimeout(() => {
          copyMessageBtn.textContent = 'Copy Message';
        }, 2000);
      } catch {
        copyMessageBtn.textContent = 'Select link above';
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Accessible Full-Size Image Lightbox Modal
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxDownload = document.getElementById('lightboxDownload');
  const lightboxCloseBtn = document.getElementById('lightboxClose');
  const lightboxTriggers = Array.from(document.querySelectorAll('.lightbox-trigger'));

  let lastFocusedTrigger = null;

  const openLightbox = (trigger) => {
    if (!lightbox || !lightboxImage) return;
    const src = trigger.dataset.lightboxSrc || '';
    const title = trigger.dataset.lightboxTitle || 'Image Preview';
    const caption = trigger.dataset.lightboxCaption || '';
    const downloadName = trigger.dataset.lightboxDownload || 'image.png';

    lastFocusedTrigger = trigger;
    lightboxImage.src = src;
    lightboxImage.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxDownload) {
      lightboxDownload.href = src;
      lightboxDownload.setAttribute('download', downloadName);
    }

    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lightboxImage) {
      lightboxImage.src = '';
    }
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  if (lightbox) {
    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', closeLightbox);
    }

    lightbox.querySelectorAll('[data-lightbox-close="true"]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }
})();
