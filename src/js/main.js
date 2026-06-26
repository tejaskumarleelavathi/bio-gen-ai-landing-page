/* BioGenAI Solutions — main.js */
(function () {
  'use strict';

  /* ══════════════════════════════
     THEME TOGGLE
  ══════════════════════════════ */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('biogenai-theme', next);
    });
  }


  /* ══════════════════════════════
     MOBILE NAV
  ══════════════════════════════ */
  const navToggle = document.querySelector('.nav-toggle');
  const navItems  = document.querySelector('.nav-items');

  if (navToggle && navItems) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navItems.classList.toggle('is-open', !open);
      document.body.style.overflow = open ? '' : 'hidden';
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navItems.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navItems.classList.remove('is-open');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }


  /* ══════════════════════════════
     MEGA MENU
  ══════════════════════════════ */
  let megaTimer = null;
  let activeMega = null;

  function openMega(panelId) {
    if (activeMega && activeMega.id !== panelId) {
      activeMega.classList.remove('is-open');
    }
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.classList.add('is-open');
      activeMega = panel;
    }
  }

  function closeMega() {
    if (activeMega) {
      activeMega.classList.remove('is-open');
      activeMega = null;
    }
  }

  document.querySelectorAll('.nav-item--mega').forEach(item => {
    const key = item.dataset.mega;
    if (!key) return;
    const panelId = 'mega-' + key;

    item.addEventListener('mouseenter', () => {
      clearTimeout(megaTimer);
      openMega(panelId);
    });
    item.addEventListener('mouseleave', () => {
      megaTimer = setTimeout(closeMega, 180);
    });
  });

  // Keep panel open when cursor is inside it
  document.querySelectorAll('.mega-panel').forEach(panel => {
    panel.addEventListener('mouseenter', () => clearTimeout(megaTimer));
    panel.addEventListener('mouseleave', () => {
      megaTimer = setTimeout(closeMega, 180);
    });
  });

  // Close on outside click or Escape
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item--mega') && !e.target.closest('.mega-panel')) {
      closeMega();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMega();
  });


  /* ══════════════════════════════
     LANGUAGE SWITCHER
  ══════════════════════════════ */
  const langBtn      = document.querySelector('.lang-btn');
  const langDropdown = document.querySelector('.lang-dropdown');

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = langDropdown.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      langDropdown.classList.remove('is-open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        langDropdown.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }


  /* ══════════════════════════════
     HERO CAROUSEL
  ══════════════════════════════ */
  const heroCarousel = document.querySelector('.hero-carousel');
  if (heroCarousel) {
    const slides = heroCarousel.querySelectorAll('.hero-slide');
    const dots   = heroCarousel.querySelectorAll('.hero-dot');
    let current  = 0;
    let timer    = null;

    function heroGo(n) {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      dots[current].setAttribute('aria-selected', 'false');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      dots[current].setAttribute('aria-selected', 'true');
    }

    function heroStart() {
      timer = setInterval(() => heroGo(current + 1), 5500);
    }
    function heroReset() {
      clearInterval(timer);
      heroStart();
    }

    heroStart();

    heroCarousel.querySelector('.hero-arrow--prev')?.addEventListener('click', () => { heroGo(current - 1); heroReset(); });
    heroCarousel.querySelector('.hero-arrow--next')?.addEventListener('click', () => { heroGo(current + 1); heroReset(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { heroGo(i); heroReset(); }));

    heroCarousel.addEventListener('mouseenter', () => clearInterval(timer));
    heroCarousel.addEventListener('mouseleave', heroStart);

    // Touch/swipe
    let touchX = 0;
    heroCarousel.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    heroCarousel.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) { heroGo(dx < 0 ? current + 1 : current - 1); heroReset(); }
    }, { passive: true });
  }


  /* ══════════════════════════════
     CAPABILITIES CAROUSEL
  ══════════════════════════════ */
  const capCarousel = document.querySelector('.cap-carousel');
  if (capCarousel) {
    const slides = capCarousel.querySelectorAll('.cap-slide');
    const dots   = capCarousel.querySelectorAll('.cap-dot');
    let current  = 0;
    let timer    = null;

    function capGo(n) {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      dots[current].setAttribute('aria-selected', 'false');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      dots[current].setAttribute('aria-selected', 'true');
    }

    function capStart() { timer = setInterval(() => capGo(current + 1), 6000); }
    function capReset() { clearInterval(timer); capStart(); }

    capStart();

    document.querySelector('.cap-prev')?.addEventListener('click', () => { capGo(current - 1); capReset(); });
    document.querySelector('.cap-next')?.addEventListener('click', () => { capGo(current + 1); capReset(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { capGo(i); capReset(); }));

    capCarousel.addEventListener('mouseenter', () => clearInterval(timer));
    capCarousel.addEventListener('mouseleave', capStart);
  }


  /* ══════════════════════════════
     DOMAIN CARD CAROUSEL
  ══════════════════════════════ */
  const domainTrack = document.getElementById('domain-track');
  if (domainTrack) {
    const cards    = domainTrack.querySelectorAll('.domain-card');
    const visCount = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    let pos = 0;
    const maxPos = cards.length - visCount;

    function domainGo(n) {
      pos = Math.max(0, Math.min(n, maxPos));
      const cardW = cards[0].offsetWidth + 20; // gap
      domainTrack.style.transform = `translateX(-${pos * cardW}px)`;
      document.querySelector('.domain-prev').disabled = pos <= 0;
      document.querySelector('.domain-next').disabled = pos >= maxPos;
    }

    document.querySelector('.domain-prev')?.addEventListener('click', () => domainGo(pos - 1));
    document.querySelector('.domain-next')?.addEventListener('click', () => domainGo(pos + 1));

    // Init button states
    domainGo(0);

    // Touch
    let touchX = 0;
    domainTrack.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    domainTrack.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) domainGo(dx < 0 ? pos + 1 : pos - 1);
    }, { passive: true });
  }


  /* ══════════════════════════════
     CONTACT FORM
  ══════════════════════════════ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const fields = contactForm.querySelectorAll('[data-required]');

    function validateField(f) {
      const val = f.value.trim();
      const err = f.closest('.form-group')?.querySelector('.form-error');
      if (!val) {
        f.classList.add('has-error');
        if (err) { err.textContent = 'This field is required.'; err.classList.add('visible'); }
        return false;
      }
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        f.classList.add('has-error');
        if (err) { err.textContent = 'Enter a valid email address.'; err.classList.add('visible'); }
        return false;
      }
      f.classList.remove('has-error');
      if (err) err.classList.remove('visible');
      return true;
    }

    fields.forEach(f => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => { if (f.classList.contains('has-error')) validateField(f); });
    });

    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      let valid = true;
      fields.forEach(f => { if (!validateField(f)) valid = false; });
      if (!valid) return;

      const btn = contactForm.querySelector('[type="submit"]');
      const success = contactForm.querySelector('.form-success');
      const failure = contactForm.querySelector('.form-failure');

      btn.disabled = true;
      btn.textContent = 'Sending…';

      try {
        const resp = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });
        if (resp.ok) {
          contactForm.reset();
          success?.classList.add('visible');
          failure?.classList.remove('visible');
        } else throw new Error();
      } catch {
        failure?.classList.add('visible');
        success?.classList.remove('visible');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    });
  }

})();
