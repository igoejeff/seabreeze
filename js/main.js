/* ===================================================
   SEABREEZE ON THE DOCK — Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. NAVBAR ───────────────────────────────────────
  const navbar   = document.getElementById('navbar');
  const hamburger= document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll-based styling
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load

  // Mobile menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Close menu on link click
  document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      hamburger && hamburger.classList.remove('open');
      navLinks && navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── 2. HERO PARALLAX + LOAD ANIMATION ───────────────
  const hero = document.querySelector('.hero');
  if (hero) {
    setTimeout(() => hero.classList.add('loaded'), 100);

    window.addEventListener('scroll', () => {
      const heroBg = hero.querySelector('.hero-bg');
      if (!heroBg) return;
      const scrolled = window.scrollY;
      heroBg.style.transform = `scale(1) translateY(${scrolled * 0.35}px)`;
    }, { passive: true });
  }

  // Smooth scroll for hero scroll indicator
  const scrollDown = document.getElementById('scrollDown');
  if (scrollDown) {
    scrollDown.addEventListener('click', () => {
      const target = document.querySelector('.marquee-strip') ||
                     document.querySelector('.intro') ||
                     document.querySelector('.section');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── 3. SCROLL REVEAL ────────────────────────────────
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(() => el.classList.add('revealed'), parseInt(delay));
          revealObserver.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ── 4. ANIMATED COUNTERS ────────────────────────────
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const step = 16;
        const increment = target / (duration / step);
        let current = 0;

        const update = () => {
          current += increment;
          if (current >= target) {
            el.textContent = target.toLocaleString();
            return;
          }
          el.textContent = Math.floor(current).toLocaleString();
          requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // ── 5. MENU PAGE TABS ───────────────────────────────
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuSections = document.querySelectorAll('.menu-section-block');

  if (menuTabs.length) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.dataset.target;
        if (target === 'all') {
          menuSections.forEach(s => s.style.display = '');
        } else {
          menuSections.forEach(s => {
            s.style.display = s.dataset.category === target ? '' : 'none';
          });
        }
        // Scroll to menu section smoothly
        const menuContent = document.getElementById('menuContent');
        if (menuContent) {
          menuContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ── 6. BOIL BUILDER INTERACTION ─────────────────────
  const builderOptions = document.querySelectorAll('.builder-option');
  builderOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      const group = opt.closest('.builder-group');
      if (!group) return;
      group.querySelectorAll('.builder-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  // ── 7. CONTACT FORM ─────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const success = document.getElementById('formSuccess');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = '#28a745';
        contactForm.reset();
        if (success) success.style.display = 'block';
        setTimeout(() => {
          btn.textContent = 'Send Message';
          btn.style.background = '';
          btn.disabled = false;
          if (success) success.style.display = 'none';
        }, 4000);
      }, 900);
    });
  }

  // ── 8. ACTIVE NAV LINK (on load) ────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ── 9. SMOOTH ANCHOR SCROLL ─────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href').substring(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  // ── 10. MENU CARD HOVER EFFECT ──────────────────────
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = '5';
    });
    card.addEventListener('mouseleave', function() {
      this.style.zIndex = '';
    });
  });

  // ── 11. IMAGE LAZY LOADING ──────────────────────────
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imgObserver.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
  }

  // ── 12. FADE IN PAGE ───────────────────────────────
  // Use CSS animation instead of JS opacity for faster perceived load
  document.body.classList.add('page-loaded');

  // ── 13. FLOATING ORDER STICKY BAR ──────────────────
  const orderSticky      = document.getElementById('orderSticky');
  const orderStickyClose = document.getElementById('orderStickyClose');

  if (orderSticky) {
    let stickyDismissed = false;

    // Show bar after scrolling 400px
    const handleOrderSticky = () => {
      if (stickyDismissed) return;
      if (window.scrollY > 400) {
        orderSticky.classList.add('visible');
      } else {
        orderSticky.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', handleOrderSticky, { passive: true });

    // Dismiss button
    if (orderStickyClose) {
      orderStickyClose.addEventListener('click', () => {
        stickyDismissed = true;
        orderSticky.classList.remove('visible');
        orderSticky.style.display = 'none';
      });
    }
  }

});
