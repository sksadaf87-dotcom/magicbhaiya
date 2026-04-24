/* ============================================================
   Magic Bhaiya — Portfolio JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Transition Intro ── */
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 800);

  /* ── Navbar: Sticky + Active Link ── */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ── Hamburger / Mobile Menu ── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Scroll to Top ── */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) scrollTopBtn.classList.add('show');
      else scrollTopBtn.classList.remove('show');
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Fade-up Animations (IntersectionObserver) ── */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger by index within parent
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, Number(delay));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach((el, i) => {
      if (!el.dataset.delay) el.dataset.delay = (i % 4) * 80;
      observer.observe(el);
    });
  }

  /* ── Portfolio Filters ── */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.display = '';
          setTimeout(() => item.style.opacity = '1', 10);
        } else {
          item.style.opacity = '0';
          setTimeout(() => item.style.display = 'none', 300);
        }
      });
    });
  });

  /* ── Portfolio Modal ── */
  const modal        = document.getElementById('portfolioModal');
  const modalClose   = document.getElementById('modalClose');
  const modalCat     = document.getElementById('modalCat');
  const modalTitle   = document.getElementById('modalTitle');
  const modalDesc    = document.getElementById('modalDesc');
  const modalMedia   = document.getElementById('modalMedia');

  function openModal(item) {
    if (!modal) return;
    const cat   = item.dataset.cat   || '';
    const title = item.dataset.title || '';
    const desc  = item.dataset.desc  || '';
    const media = item.dataset.media || '';
    const mediaType = item.dataset.mediaType || 'image';

    modalCat.textContent   = cat;
    modalTitle.textContent = title;
    modalDesc.textContent  = desc;

    // Clear previous
    modalMedia.innerHTML = '';
    if (media) {
      if (mediaType === 'video') {
        const vid = document.createElement('video');
        vid.src = media; vid.controls = true; vid.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        modalMedia.appendChild(vid);
      } else {
        const img = document.createElement('img');
        img.src = media; img.alt = title; img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        modalMedia.appendChild(img);
      }
    } else {
      modalMedia.innerHTML = `<span style="font-size:4rem">${item.dataset.emoji || '🃏'}</span>`;
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    // Pause any video
    const vid = modal.querySelector('video');
    if (vid) vid.pause();
  }

  portfolioItems.forEach(item => {
    item.addEventListener('click', () => openModal(item));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ── Contact Form Validation ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const formSuccess = document.getElementById('formSuccess');

    function showError(input, msg) {
      input.classList.add('error');
      const errorEl = input.nextElementSibling;
      if (errorEl && errorEl.classList.contains('form-error')) {
        errorEl.textContent = msg;
        errorEl.classList.add('show');
      }
    }

    function clearError(input) {
      input.classList.remove('error');
      const errorEl = input.nextElementSibling;
      if (errorEl && errorEl.classList.contains('form-error')) {
        errorEl.classList.remove('show');
      }
    }
contactForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(contactForm);

  const response = await fetch(contactForm.action, {
    method: "POST",
    body: formData,
    headers: { "Accept": "application/json" }
  });

  if (response.ok) {
    formSuccess.style.display = "block";
    contactForm.reset();
  } else {
    alert("Message failed!");
  }
})
    // Live validation
    contactForm.querySelectorAll('.form-input, .form-textarea').forEach(el => {
      el.addEventListener('input', () => clearError(el));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name    = document.getElementById('fname');
      const email   = document.getElementById('femail');
      const subject = document.getElementById('fsubject');
      const message = document.getElementById('fmessage');

      if (!name.value.trim()) {
        showError(name, 'Please enter your name.'); valid = false;
      }
      if (!email.value.trim()) {
        showError(email, 'Please enter your email.'); valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError(email, 'Please enter a valid email address.'); valid = false;
      }
      if (!message.value.trim()) {
        showError(message, 'Please enter your message.'); valid = false;
      } else if (message.value.trim().length < 20) {
        showError(message, 'Message should be at least 20 characters.'); valid = false;
      }

      if (valid) {
        // Simulate sending
        const submitBtn = contactForm.querySelector('[type="submit"]');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
          contactForm.reset();
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
          if (formSuccess) formSuccess.classList.add('show');
          setTimeout(() => formSuccess && formSuccess.classList.remove('show'), 5000);
        }, 1500);
      }
    });
  }

  /* ── Animated counter for hero stats ── */
  function animateCount(el, target) {
    let count = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count + (el.dataset.suffix || '');
      if (count >= target) clearInterval(timer);
    }, 20);
  }

  const statNums = document.querySelectorAll('.stat-num[data-target]');
  if (statNums.length) {
    const statsObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target, Number(entry.target.dataset.target));
          statsObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => statsObs.observe(el));
  }

  /* ── Smooth anchor scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── Skill bar animation ── */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length) {
    const barObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width || '0%';
          barObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    skillBars.forEach(bar => { bar.style.width = '0'; barObs.observe(bar); });
  }

}); // end DOMContentLoaded
