/* ==========================================================================
   NAVEQ LTD — Shared Vanilla JavaScript
   Zero dependencies | Accessible | Respects prefers-reduced-motion
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Sticky Header Scroll State */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');

  if (menuToggle && mobileNav) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && mobileNav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  /* 3. Scroll Reveal Animations */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* 4. Animated Counters */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const animateCounter = (el) => {
      const target = Number(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (Number.isNaN(target) || prefersReducedMotion) {
        el.textContent = prefix + target + suffix;
        return;
      }
      const duration = 900;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* 5. FAQ Accordion */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const accordion = trigger.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-trigger').forEach((other) => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
            if (otherPanel) otherPanel.hidden = true;
          }
        });
      }

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  /* 6. Projects Filter */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* 7. Projects Lightbox */
  const lightbox = document.getElementById('project-lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('.lightbox__img');
    const lbTitle = lightbox.querySelector('[data-lightbox-title]');
    const lbDesc = lightbox.querySelector('[data-lightbox-desc]');
    const lbClose = lightbox.querySelector('[data-lightbox-close]');
    let lastFocused = null;

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    };

    document.querySelectorAll('[data-lightbox-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lastFocused = trigger;
        const src = trigger.getAttribute('data-src') || '';
        const alt = trigger.getAttribute('data-alt') || '';
        const title = trigger.getAttribute('data-title') || '';
        const desc = trigger.getAttribute('data-desc') || '';
        if (lbImg) {
          lbImg.src = src;
          lbImg.alt = alt;
        }
        if (lbTitle) lbTitle.textContent = title;
        if (lbDesc) lbDesc.textContent = desc;
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lbClose) lbClose.focus();
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* 8. Contact / Quote Form Validation */
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    const statusEl = document.getElementById('form-status');

    const setFieldError = (field, message) => {
      const errorEl = document.getElementById(field.id + '-error');
      field.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) errorEl.textContent = message || '';
    };

    const validateField = (field) => {
      const value = field.value.trim();
      if (field.required && !value) {
        return 'This field is required.';
      }
      if (field.type === 'email' && value) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!emailOk) return 'Please enter a valid email address.';
      }
      if (field.type === 'tel' && value) {
        const digits = value.replace(/[\s\-()+]/g, '');
        if (!/^\d{10,14}$/.test(digits)) return 'Please enter a valid UK phone number.';
      }
      if (field.type === 'file' && field.files && field.files.length > 0) {
        const file = field.files[0];
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) return 'File must be smaller than 10 MB.';
      }
      return '';
    };

    quoteForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('blur', () => setFieldError(field, validateField(field)));
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) {
          setFieldError(field, validateField(field));
        }
      });
    });

    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;
      let valid = true;

      quoteForm.querySelectorAll('input, select, textarea').forEach((field) => {
        if (field.type === 'checkbox' && field.required && !field.checked) {
          setFieldError(field, 'Please confirm you agree to our Privacy Policy.');
          valid = false;
          if (!firstInvalid) firstInvalid = field;
          return;
        }
        const msg = validateField(field);
        setFieldError(field, msg);
        if (msg) {
          valid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!valid) {
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please check the highlighted fields above and try again.';
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.textContent =
          'Thank you for your enquiry. Your details have been validated and received. For urgent enquiries, please call 07884379728 or email naveenuk1947@gmail.com.';
      }
      quoteForm.reset();
    });
  }

  /* 9. UK GDPR Cookie Consent Banner & Granular Preferences */
  const COOKIE_KEY = 'naveq_cookie_consent_v2';
  const cookieBanner = document.getElementById('cookie-banner');

  const showCookieBanner = () => {
    if (cookieBanner) cookieBanner.classList.add('is-visible');
  };

  const hideCookieBanner = () => {
    if (cookieBanner) cookieBanner.classList.remove('is-visible');
  };

  const saveCookiePrefs = (prefs) => {
    try {
      localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
      document.cookie = 'naveq_cookie_consent=' + encodeURIComponent(JSON.stringify(prefs)) + '; max-age=15552000; path=/; SameSite=Lax';
    } catch (_) {}
    hideCookieBanner();
  };

  if (cookieBanner) {
    let saved = null;
    try {
      saved = localStorage.getItem(COOKIE_KEY);
    } catch (_) {
      saved = null;
    }

    if (!saved) {
      showCookieBanner();
    }

    const acceptBtn = cookieBanner.querySelector('[data-cookie-accept]');
    const essentialBtn = cookieBanner.querySelector('[data-cookie-essential]');
    const manageBtn = cookieBanner.querySelector('[data-cookie-manage]');
    const savePrefsBtn = cookieBanner.querySelector('[data-cookie-save]');
    const prefsPanel = cookieBanner.querySelector('[data-cookie-prefs]');
    const analyticsCheck = cookieBanner.querySelector('[data-cookie-analytics]');
    const mapsCheck = cookieBanner.querySelector('[data-cookie-maps]');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        saveCookiePrefs({ essential: true, analytics: true, maps: true, ts: Date.now() });
      });
    }

    if (essentialBtn) {
      essentialBtn.addEventListener('click', () => {
        saveCookiePrefs({ essential: true, analytics: false, maps: false, ts: Date.now() });
      });
    }

    if (manageBtn && prefsPanel) {
      manageBtn.addEventListener('click', () => {
        const open = prefsPanel.classList.toggle('is-open');
        manageBtn.setAttribute('aria-expanded', String(open));
      });
    }

    if (savePrefsBtn) {
      savePrefsBtn.addEventListener('click', () => {
        saveCookiePrefs({
          essential: true,
          analytics: Boolean(analyticsCheck && analyticsCheck.checked),
          maps: Boolean(mapsCheck && mapsCheck.checked),
          ts: Date.now(),
        });
      });
    }
  }

  document.querySelectorAll('[data-cookie-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      try {
        localStorage.removeItem(COOKIE_KEY);
      } catch (_) {}
      showCookieBanner();
    });
  });

  /* 10. Hero 4-Image Auto-Slideshow */
  const heroSlides = document.querySelectorAll('[data-hero-slide]');
  const heroDots = document.querySelectorAll('[data-hero-dot]');
  if (heroSlides.length > 1) {
    let activeIdx = 0;
    let timerId = null;

    const showSlide = (idx) => {
      activeIdx = (idx + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((img, i) => img.classList.toggle('is-active', i === activeIdx));
      heroDots.forEach((dot, i) => {
        const active = i === activeIdx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    };

    const startAuto = () => {
      if (prefersReducedMotion || timerId) return;
      timerId = window.setInterval(() => showSlide(activeIdx + 1), 4500);
    };

    const stopAuto = () => {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    heroDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopAuto();
        showSlide(i);
        startAuto();
      });
    });

    const heroEl = document.querySelector('.hero');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', stopAuto);
      heroEl.addEventListener('mouseleave', startAuto);
    }

    startAuto();
  }

  /* 11. Current Year in Footer */
  const yearEls = document.querySelectorAll('[data-year]');
  const currentYear = String(new Date().getFullYear());
  yearEls.forEach((el) => {
    el.textContent = currentYear;
  });
})();
