/* =============================================
   MOHIT RAJ — PORTFOLIO JAVASCRIPT
   Features:
   - Custom cursor
   - Dark/Light theme toggle
   - Hamburger / mobile menu
   - Typing animation
   - Scroll animations (via AOS)
   - Skill bar animation on scroll
   - Active nav link highlight
   - Navbar scroll shrink
   - Contact form handler
   - Back to top button
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- AOS Init ---- */
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
  });

  /* ---- Custom Cursor ---- */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Scale on hoverable elements
  document.querySelectorAll('a, button, .project-card, .achieve-card, .skill-pill')
    .forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width  = '50px';
        ring.style.height = '50px';
        ring.style.borderColor = 'rgba(79,140,255,0.8)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width  = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'rgba(79,140,255,0.5)';
      });
    });

  /* ---- Theme Toggle ---- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const html        = document.documentElement;
  let isDark = true;

  // Persist theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
    isDark = savedTheme === 'dark';
    themeIcon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  }

  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeIcon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  /* ---- Hamburger / Mobile Menu ---- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ---- Navbar Scroll Effect ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ---- Active Nav Highlight ---- */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* ---- Typing Animation ---- */
  const words   = ['Software Developer', 'Data Analyst', 'Java Backend Dev', 'Problem Solver', 'Tech Enthusiast'];
  const target  = document.getElementById('typed-text');
  let wordIdx   = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  function typeLoop() {
    if (!target) return;
    const currentWord = words[wordIdx];

    if (!deleting) {
      // Typing
      target.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === currentWord.length) {
        paused = true;
        setTimeout(() => { paused = false; deleting = true; typeLoop(); }, 1800);
        return;
      }
    } else {
      // Deleting
      target.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        wordIdx  = (wordIdx + 1) % words.length;
      }
    }

    const speed = deleting ? 55 : 100;
    setTimeout(typeLoop, speed);
  }
  typeLoop();

  /* ---- Skill Bar Animation ---- */
  const bars = document.querySelectorAll('.bar-fill');

  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => barObserver.observe(bar));

  /* ---- Back To Top Button ---- */
  const backBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (backBtn) {
      backBtn.classList.toggle('visible', window.scrollY > 400);
    }
  });

  /* ---- Contact Form Handler ---- */
  const form        = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled    = true;

      // Simulate async (replace with EmailJS / Formspree in production)
      setTimeout(() => {
        formSuccess.style.display = 'block';
        form.reset();
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        btn.disabled  = false;
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
      }, 1500);
    });
  }

  /* ---- Smooth scroll for all anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Staggered project card reveal (extra flair) ---- */
  const projectCards = document.querySelectorAll('.project-card');
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i * 0.07) + 's';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  projectCards.forEach(card => cardObserver.observe(card));

});
