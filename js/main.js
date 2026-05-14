/* DnD Solutions — interactions */

(function () {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('is-open'));
    });
  }

  // Nav background reactivity on scroll
  const nav = document.querySelector('.nav');
  if (nav) {
    const updateNav = () => {
      if (window.scrollY > 24) {
        nav.style.background = 'rgba(14, 14, 18, 0.85)';
        nav.style.borderColor = 'rgba(255, 255, 255, 0.12)';
      } else {
        nav.style.background = '';
        nav.style.borderColor = '';
      }
    };
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  // Scroll-triggered fade-ins
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    document
      .querySelectorAll(
        '.section-head, .bento-card, .solution-card, .portfolio-card, .process-step, .cap-card, .contact-step, .solution-feature'
      )
      .forEach((el) => {
        el.classList.add('fade-in');
        io.observe(el);
      });

    // Animated counters
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          if (isNaN(target)) return;
          const duration = 1800;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const value = Math.round(target * eased);
            el.textContent = value + suffix;
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target + suffix;
          };
          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
  }

  // Contact form — local demo submission
  const contactForm = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Minimal validation
      const fullName = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const details = contactForm.details.value.trim();
      if (!fullName || !email || !details) {
        contactForm.querySelectorAll('input[required], textarea[required]').forEach((field) => {
          if (!field.value.trim()) {
            field.style.borderColor = 'var(--accent)';
            field.addEventListener(
              'input',
              () => {
                field.style.borderColor = '';
              },
              { once: true }
            );
          }
        });
        return;
      }

      // Demo: hide the form, show the success block
      contactForm.style.display = 'none';
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // Tilt-on-hover for bento cards (subtle)
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
      card.style.transform = `translateY(-2px) perspective(1200px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Smooth-scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
