/* ================================================
   PORTFOLIO — JAVASCRIPT
   Smooth interactions, animations, filters
================================================ */

(function () {
  'use strict';

  /* ---- LOADER ---- */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger hero animations after loader
      document.querySelectorAll('.hero .fade-up').forEach(el => el.classList.add('visible'));
    }, 2200);
  });

  /* ---- NAVBAR: scroll effect + burger menu ---- */
  const navbar   = document.getElementById('navbar');
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---- ACTIVE NAV LINK on scroll ---- */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => sectionObserver.observe(s));

  /* ---- REVEAL ON SCROLL (IntersectionObserver) ---- */
  const revealEls = document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-up, .fade-up:not(.hero .fade-up)'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
          setTimeout(() => el.classList.add('visible'), delay);
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- ANIMATED COUNTERS ---- */
  const counters = document.querySelectorAll('.stat__num');
  let countersStarted = false;

  const countObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some(e => e.isIntersecting) && !countersStarted) {
        countersStarted = true;
        counters.forEach(counter => animateCounter(counter));
      }
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => countObserver.observe(c));

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step     = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, step);
  }

  /* ---- SKILL BARS ---- */
  const skillBars = document.querySelectorAll('.skill-bar__fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.dataset.width;
          setTimeout(() => { bar.style.width = width + '%'; }, 200);
          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---- PORTFOLIO FILTER ---- */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          card.classList.remove('hidden');
          // Subtle re-entrance
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* Card appear keyframes (injected) */
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes fadeInCard {
      from { opacity: 0; transform: translateY(20px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0)   scale(1);    }
    }
  `;
  document.head.appendChild(styleSheet);

  /* ---- CONTACT FORM ---- */
  const contactForm  = document.getElementById('contactForm');
  const formStatus   = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      showStatus('يرجى ملء جميع الحقول المطلوبة.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('يرجى إدخال بريد إلكتروني صحيح.', 'error');
      return;
    }

    // Simulate send (replace with your backend/Firebase/EmailJS call)
    const btn     = contactForm.querySelector('.btn');
    const btnText = btn.querySelector('.btn-text');
    btnText.textContent = 'جاري الإرسال...';
    btn.disabled = true;

    setTimeout(() => {
      showStatus('✓ تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.', 'success');
      contactForm.reset();
      btnText.textContent = 'إرسال الرسالة';
      btn.disabled = false;
    }, 1800);
  });

  function showStatus(message, type) {
    formStatus.textContent = message;
    formStatus.style.color = type === 'success' ? '#C9A84C' : '#e05555';
    setTimeout(() => { formStatus.textContent = ''; }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ---- FOOTER YEAR ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target   = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();

      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- PARALLAX: hero bg text ---- */
  const heroBgText = document.querySelector('.hero__bg-text');
  if (heroBgText && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${y * 0.25}px))`;
    }, { passive: true });
  }

})();
