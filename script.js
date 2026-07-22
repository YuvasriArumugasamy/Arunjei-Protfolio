// -------------------------------------------------------------
// ARUNJEI BABU - EXECUTIVE PORTFOLIO INTERACTIVE LOGIC
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

  // 1. Ensure Hero Video Plays Seamlessly Across All Browsers/Devices
  const heroVideo = document.querySelector('.hero-video-bg');
  if (heroVideo) {
    heroVideo.play().catch(err => {
      console.log('Autoplay deferred by browser policy:', err);
    });
  }

  // 1.5 Typewriter Animation for "Project Leader" Title
  const typewriterEl = document.getElementById('typewriterText');
  if (typewriterEl) {
    const textArray = ['Project Leader', 'Substation Specialist', 'EHV Grid Leader', 'Project Leader'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentText = textArray[textIndex];

      if (isDeleting) {
        typewriterEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2200; // Pause when full word is displayed
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 400; // Brief pause before typing next word
      }

      setTimeout(type, typeSpeed);
    };

    type();
  }

  // 2. Sticky Navigation & Back to Top Button
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
      backToTop?.style.setProperty('opacity', '1');
    } else {
      navbar?.classList.remove('scrolled');
      backToTop?.style.setProperty('opacity', '0');
    }
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. Mobile Menu Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  mobileToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('mobile-open');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.className = navLinks?.classList.contains('mobile-open') ? 'fas fa-times' : 'fas fa-bars';
    }
  });

  // Close mobile nav when clicking any nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('mobile-open');
      const icon = mobileToggle?.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    });
  });

  // 4. Section Active Observer for Navbar Links
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => navObserver.observe(section));

  // 5. Scroll Reveal Animations for Elements Across Entire Site
  const sectionHeaders = document.querySelectorAll('.section-tag, .section-title, .section-subtitle');
  sectionHeaders.forEach(el => el.classList.add('animate-on-scroll'));

  const leftElements = document.querySelectorAll('.about-content, .timeline-item:nth-child(odd)');
  leftElements.forEach(el => el.classList.add('animate-on-scroll', 'animate-left'));

  const rightElements = document.querySelectorAll('.about-image-wrapper, .timeline-item:nth-child(even)');
  rightElements.forEach(el => el.classList.add('animate-on-scroll', 'animate-right'));

  const zoomElements = document.querySelectorAll('.stat-card, .comp-card, .project-card, .edu-card, .contact-card, .contact-form, .pillar-card, .personal-box');
  zoomElements.forEach(el => el.classList.add('animate-on-scroll', 'animate-zoom'));

  const allAnimatable = document.querySelectorAll('.animate-on-scroll');

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  allAnimatable.forEach(el => scrollObserver.observe(el));

  // 6. Animated Stats Counter Logic
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-target') || '0', 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800; // ms
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = `${prefix}${Math.floor(current)}${suffix}`;
    }, stepTime);
  };

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animatedStats) {
        animatedStats = true;
        statNumbers.forEach(el => countUp(el));
      }
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }

  // 7. Regional Projects Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 8. Direct Message / WhatsApp Inquiry Form Handler
  const inquiryForm = document.getElementById('inquiryForm');
  const toast = document.getElementById('toast');

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName')?.value.trim();
    const email = document.getElementById('senderEmail')?.value.trim();
    const msg = document.getElementById('senderMsg')?.value.trim();

    if (!name || !email || !msg) return;

    // Show Toast Notification
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // Format WhatsApp message text
    const text = encodeURIComponent(
      `Hello Arunjei Babu,\n\nName: ${name}\nContact: ${email}\n\nMessage:\n${msg}`
    );

    // Open WhatsApp after brief delay
    setTimeout(() => {
      window.open(`https://wa.me/919442471234?text=${text}`, '_blank');
      inquiryForm.reset();
    }, 1200);
  });

});
