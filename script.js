/* ═══════════════════════════════════════════
   UDIT — PORTFOLIO JAVASCRIPT
   Animations, Interactions & Dynamic Effects
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Preloader ───
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1000);
  });

  // Fallback: hide preloader after 3.5s max
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3500);

  // ─── Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Active nav link on scroll
  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavScroll();
    updateActiveLink();
  });

  // ─── Mobile Nav Toggle ───
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });

  // ─── Hero Role Rotation ───
  const roleItems = document.querySelectorAll('.hero-role-item');
  let currentRoleIndex = 0;

  function rotateRoles() {
    roleItems.forEach(item => item.classList.remove('active'));
    currentRoleIndex = (currentRoleIndex + 1) % roleItems.length;
    roleItems[currentRoleIndex].classList.add('active');
  }

  if (roleItems.length > 0) {
    setInterval(rotateRoles, 3000);
  }

  // ─── Scroll Reveal Animations ───
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Skill Bar Animations ───
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width');
          bar.style.width = targetWidth + '%';
          bar.classList.add('animated');
          skillObserver.unobserve(bar);
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ─── Counter Animation ───
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target'));
          animateCounter(counter, target);
          counterObserver.unobserve(counter);
        }
      });
    },
    {
      threshold: 0.5
    }
  );

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1800;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.round(current);
    }, stepTime);
  }

  counters.forEach(counter => counterObserver.observe(counter));

  // ─── Back to Top Button ───
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Smooth Scroll for All Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ─── Parallax Effect on Hero ───
  const heroImage = document.querySelector('.hero-image-container');
  const heroContent = document.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const parallaxAmount = scrolled * 0.15;
      if (heroImage) {
        heroImage.style.transform = `translateY(${parallaxAmount}px)`;
      }
      if (heroContent) {
        heroContent.style.transform = `translateY(${parallaxAmount * 0.5}px)`;
      }
    }
  });

  // ─── Hero Badge Entrance ───
  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    heroBadge.style.opacity = '0';
    heroBadge.style.transform = 'translateY(10px)';
    setTimeout(() => {
      heroBadge.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      heroBadge.style.opacity = '1';
      heroBadge.style.transform = 'translateY(0)';
    }, 500);
  }

  // ─── Cursor Glow Effect ───
  const cursorGlow = document.getElementById('cursorGlow');

  if (cursorGlow && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  } else if (cursorGlow) {
    cursorGlow.style.display = 'none';
  }

  // ─── Form Submission Feedback ───
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const submitBtn = contactForm.querySelector('.form-submit');
      submitBtn.textContent = 'Sending...';
      submitBtn.style.opacity = '0.7';
      submitBtn.style.pointerEvents = 'none';

      // FormSubmit will handle the actual submission via its action attribute
      // After submission, the page will redirect to FormSubmit's thank you page
    });
  }

  // ─── Project Card Tilt Effect ───
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 35;
      const rotateY = (centerX - x) / 35;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ─── Glass Card Hover Shimmer ───
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Check if the card is in a dark or light section
      const section = card.closest('.experience-bg, .projects-bg, .certs-bg, .contact-bg');
      if (section) {
        card.style.background = `
          radial-gradient(circle at ${x}% ${y}%, rgba(217, 164, 65, 0.06) 0%, transparent 50%),
          rgba(31, 31, 31, 0.55)
        `;
      } else {
        card.style.background = `
          radial-gradient(circle at ${x}% ${y}%, rgba(217, 164, 65, 0.08) 0%, transparent 50%),
          var(--cream-50)
        `;
      }
    });

    card.addEventListener('mouseleave', () => {
      const section = card.closest('.experience-bg, .projects-bg, .certs-bg, .contact-bg');
      if (section) {
        card.style.background = 'rgba(31, 31, 31, 0.55)';
      } else {
        card.style.background = '';
      }
    });
  });

  // ─── Initialize ───
  handleNavScroll();
  updateActiveLink();
});
