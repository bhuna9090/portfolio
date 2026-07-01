/* ============================================
   PORTFOLIO WEBSITE — Interactive Engine
   Apple-inspired interactions & animations
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // LOADING SCREEN
  // ============================================
  window.addEventListener('load', () => {
    const loader = document.getElementById('loadingScreen');
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 800);
  });

  // ============================================
  // NAVIGATION
  // ============================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll behavior
  let lastScrollY = 0;
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = currentScrollY;
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 60;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // HERO PARTICLES
  // ============================================
  const particlesContainer = document.getElementById('heroParticles');
  function createParticles() {
    const count = window.innerWidth < 768 ? 20 : 40;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      particlesContainer.appendChild(particle);
    }
  }
  createParticles();

  // ============================================
  // TYPING EFFECT
  // ============================================
  const typedTextEl = document.getElementById('typedText');
  const phrases = [
    'enterprise AI platforms',
    'cloud-native architectures',
    'intelligent automation systems',
    'production-grade RAG pipelines',
    'high-performance UIs',
    'distributed microservices',
    'multi-agent AI systems'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 60;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause before deleting
      } else {
        typingSpeed = 50 + Math.random() * 40;
      }
    } else {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 300;
      } else {
        typingSpeed = 25;
      }
    }

    setTimeout(typeEffect, typingSpeed);
  }

  setTimeout(typeEffect, 1500);

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .timeline-item, .skill-category, .project-card, .stat-item');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve — keeps the class persistent
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================
  // COUNTER ANIMATION
  // ============================================
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  if (statNumbers.length > 0) {
    counterObserver.observe(statNumbers[0].closest('.stats-grid'));
  }

  function animateCounters() {
    statNumbers.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000;
      const start = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        counter.textContent = current + '+';

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    });
  }

  // ============================================
  // PHOTO UPLOAD
  // ============================================
  const photoPlaceholder = document.getElementById('photoPlaceholder');
  const photoInput = document.getElementById('photo-upload-input');

  photoPlaceholder.addEventListener('click', () => {
    photoInput.click();
  });

  // Drag and drop
  photoPlaceholder.addEventListener('dragover', (e) => {
    e.preventDefault();
    photoPlaceholder.style.borderColor = 'var(--color-accent-blue)';
    photoPlaceholder.style.background = 'rgba(41, 151, 255, 0.05)';
  });

  photoPlaceholder.addEventListener('dragleave', () => {
    photoPlaceholder.style.borderColor = '';
    photoPlaceholder.style.background = '';
  });

  photoPlaceholder.addEventListener('drop', (e) => {
    e.preventDefault();
    photoPlaceholder.style.borderColor = '';
    photoPlaceholder.style.background = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handlePhotoUpload(file);
    }
  });

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      handlePhotoUpload(file);
    }
  });

  function handlePhotoUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target.result;
      displayPhoto(imageData);
      // Save to localStorage
      try {
        localStorage.setItem('portfolio_photo', imageData);
      } catch (err) {
        console.warn('Photo too large for localStorage, displaying only');
      }
      showToast('Photo uploaded successfully!', 'success');
    };
    reader.readAsDataURL(file);
  }

  function displayPhoto(src) {
    photoPlaceholder.innerHTML = `<img src="${src}" alt="Bhuvaneshwari" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-xl);">`;
    photoPlaceholder.style.cursor = 'pointer';
    photoPlaceholder.title = 'Click to change photo';
  }

  // Load saved photo
  const savedPhoto = localStorage.getItem('portfolio_photo');
  if (savedPhoto) {
    displayPhoto(savedPhoto);
  }

  // ============================================
  // EDIT MODE SYSTEM
  // ============================================
  const editToggle = document.getElementById('editModeToggle');
  const editLabel = document.getElementById('editModeLabel');
  const saveBar = document.getElementById('saveBar');
  const saveBtn = document.getElementById('saveBtn');
  const resetBtn = document.getElementById('resetBtn');
  const editableElements = document.querySelectorAll('.editable');
  let editMode = false;
  let originalContent = {};

  // Store original content
  editableElements.forEach(el => {
    const field = el.getAttribute('data-field');
    if (field) {
      originalContent[field] = el.innerHTML;
    }
  });

  // Load saved edits
  const savedEdits = JSON.parse(localStorage.getItem('portfolio_edits') || '{}');
  Object.entries(savedEdits).forEach(([field, content]) => {
    const el = document.querySelector(`[data-field="${field}"]`);
    if (el) {
      el.innerHTML = content;
    }
  });

  editToggle.addEventListener('click', () => {
    editMode = !editMode;
    editToggle.classList.toggle('active', editMode);
    editLabel.textContent = editMode ? 'Editing' : 'Edit Mode';
    saveBar.classList.toggle('visible', editMode);

    editableElements.forEach(el => {
      el.contentEditable = editMode ? 'true' : 'false';
    });

    if (editMode) {
      showToast('Edit mode enabled — click any highlighted text to edit', 'info');
    }
  });

  saveBtn.addEventListener('click', () => {
    const edits = {};
    editableElements.forEach(el => {
      const field = el.getAttribute('data-field');
      if (field) {
        edits[field] = el.innerHTML;
      }
    });
    localStorage.setItem('portfolio_edits', JSON.stringify(edits));
    showToast('All changes saved locally!', 'success');
  });

  resetBtn.addEventListener('click', () => {
    if (confirm('Reset all content to default? This cannot be undone.')) {
      localStorage.removeItem('portfolio_edits');
      Object.entries(originalContent).forEach(([field, content]) => {
        const el = document.querySelector(`[data-field="${field}"]`);
        if (el) {
          el.innerHTML = content;
        }
      });
      showToast('Content reset to default', 'info');
    }
  });

  // ============================================
  // TOAST NOTIFICATIONS
  // ============================================
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message, type = 'success') {
    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.className = `toast toast-${type} visible`;
    toastTimeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 3000);
  }

  // ============================================
  // STAGGERED SKILL CATEGORY ANIMATIONS
  // ============================================
  const skillCategories = document.querySelectorAll('.skill-category');
  skillCategories.forEach((cat, index) => {
    cat.style.transitionDelay = `${index * 0.1}s`;
  });

  // ============================================
  // STAGGERED PROJECT CARD ANIMATIONS
  // ============================================
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });

  // ============================================
  // TIMELINE STAGGER
  // ============================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.15}s`;
  });

  // ============================================
  // ACTIVE NAV LINK ON SCROLL
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--color-text-primary)';
      }
    });
  });

  // ============================================
  // PARALLAX EFFECT ON HERO
  // ============================================
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
    }
  });

  // ============================================
  // KEYBOARD SHORTCUTS
  // ============================================
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + E = Toggle Edit Mode
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
      e.preventDefault();
      editToggle.click();
    }
    // Ctrl/Cmd + S in edit mode = Save
    if ((e.ctrlKey || e.metaKey) && e.key === 's' && editMode) {
      e.preventDefault();
      saveBtn.click();
    }
    // Escape = Exit edit mode
    if (e.key === 'Escape' && editMode) {
      editToggle.click();
    }
  });

  // ============================================
  // SMOOTH SECTION TRANSITIONS WITH INTERSECTIONOBSERVER
  // ============================================
  const sectionHeaders = document.querySelectorAll('.section-header');
  sectionHeaders.forEach(header => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          header.style.opacity = '1';
          header.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.2 });
    observer.observe(header);
  });

})();
