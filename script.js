/* ============================================================
   GENIKA CAFÉ — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sticky navbar scroll effect ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Mobile hamburger menu ── */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  /* Close mobile menu on link click */
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });

  /* ── Intersection Observer: fade-in on scroll ── */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  /* Add fade-up class to elements we want to animate */
  const animTargets = [
    '.take-home-text',
    '.take-home-img',
    '.sourcing-text',
    '.brew-card',
    '.place-section h2',
    '.place-sub',
    '.place-card',
    '.btn-outline-dark'
  ];

  animTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`;
      observer.observe(el);
    });
  });

  /* Apply visible state */
  document.querySelectorAll('.in-view').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });

  /* Override IntersectionObserver to apply styles */
  const realObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        realObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      realObserver.observe(el);
    });
  });

  /* ── Smooth anchor scrolling ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
