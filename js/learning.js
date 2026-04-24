/* ============================================================
   Magic Bhaiya — Learning Page JavaScript (learning.js)
   Handles: tutorial modal, featured video modal, subscribe form,
            tutorial filters, progress bar animation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Tutorial Card → Modal ── */
  const tutModal      = document.getElementById('tutorialModal');
  const tutModalClose = document.getElementById('tutModalClose');
  const tutModalMedia = document.getElementById('tutModalMedia');
  const tutModalTitle = document.getElementById('tutModalTitle');
  const tutModalDesc  = document.getElementById('tutModalDesc');
  const tutModalLevel = document.getElementById('tutModalLevel');
  const tutModalDur   = document.getElementById('tutModalDuration');
  const tutModalViews = document.getElementById('tutModalViews');

  function openTutModal(card) {
    if (!tutModal) return;
    const title     = card.dataset.title     || '';
    const desc      = card.dataset.desc      || '';
    const level     = card.dataset.level     || '';
    const duration  = card.dataset.duration  || '';
    const views     = card.dataset.views     || '';
    const emoji     = card.dataset.emoji     || '🃏';
    const media     = card.dataset.media     || '';
    const videoSrc  = card.dataset.video     || '';
    const videoLink = card.dataset.videoLink || '';

    tutModalTitle.textContent = title;
    tutModalDesc.textContent  = desc;
    tutModalLevel.textContent = level;
    tutModalDur.textContent   = duration ? '⏱ ' + duration : '';
    tutModalViews.textContent = views    ? '👁 ' + views + ' views' : '';

    // Build media
    tutModalMedia.innerHTML = '';
    if (videoLink) {
      // External link (YouTube / Facebook)
      const link = document.createElement('a');
      link.href   = videoLink;
      link.target = '_blank';
      link.rel    = 'noopener';
      link.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;text-decoration:none;background:var(--bg-secondary);';
      link.textContent = emoji;
      tutModalMedia.appendChild(link);
    } else if (videoSrc) {
      const vid = document.createElement('video');
      vid.src      = videoSrc;
      vid.controls = true;
      vid.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      tutModalMedia.appendChild(vid);
    } else if (media) {
      const img = document.createElement('img');
      img.src   = media; img.alt = title;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      img.onerror = () => { img.style.display='none'; };
      tutModalMedia.appendChild(img);
    }

    // Fallback emoji background
    const emojiDiv = document.createElement('div');
    emojiDiv.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:4rem;pointer-events:none;';
    emojiDiv.textContent   = emoji;
    tutModalMedia.style.position = 'relative';
    tutModalMedia.appendChild(emojiDiv);

    tutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  window.closeTutModal = function() {
    if (!tutModal) return;
    tutModal.classList.remove('open');
    document.body.style.overflow = '';
    const vid = tutModal.querySelector('video');
    if (vid) vid.pause();
  };

  // Attach to all tutorial cards (click on card or watch button)
  document.querySelectorAll('.tut-card').forEach(card => {
    card.addEventListener('click', () => openTutModal(card));
  });

  if (tutModalClose) tutModalClose.addEventListener('click', closeTutModal);
  if (tutModal) {
    tutModal.addEventListener('click', (e) => { if (e.target === tutModal) closeTutModal(); });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeTutModal(); });

  /* ── Featured Video → Modal (reuse tutModal) ── */
  const featuredTrigger = document.getElementById('featuredVideoTrigger');
  if (featuredTrigger) {
    featuredTrigger.addEventListener('click', () => openTutModal(featuredTrigger));
    featuredTrigger.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openTutModal(featuredTrigger); });
  }

  /* ── Tutorial Category Filter ── */
  const filterBtns   = document.querySelectorAll('.tut-filters .filter-btn');
  const tutCards     = document.querySelectorAll('.tut-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      tutCards.forEach(card => {
        const cat = card.dataset.tcat || '';
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = ''; });
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  /* ── Subscribe Form ── */
  const subForm    = document.getElementById('subscribeForm');
  const subSuccess = document.getElementById('subSuccess');

  if (subForm) {
    subForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl  = document.getElementById('subName');
      const emailEl = document.getElementById('subEmail');

      if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
        emailEl.style.borderColor = 'var(--crimson)';
        emailEl.focus();
        setTimeout(() => { emailEl.style.borderColor = ''; }, 2000);
        return;
      }

      const btn = subForm.querySelector('.sub-btn');
      btn.textContent = 'Subscribing...';
      btn.disabled    = true;

      setTimeout(() => {
        subForm.reset();
        btn.textContent = '✨ Subscribe Free';
        btn.disabled    = false;
        if (subSuccess) {
          subSuccess.classList.add('show');
          // Update message with their name
          const name = nameEl ? nameEl.value : '';
          if (name) subSuccess.textContent = `✦ Welcome, ${name}! Check your inbox. ✦`;
          setTimeout(() => subSuccess.classList.remove('show'), 6000);
        }
      }, 1200);
    });
  }

  /* ── Mock card progress bar animation on load ── */
  const mockFill = document.querySelector('.mock-progress-fill');
  if (mockFill) {
    // Already set to 65% in HTML via inline style — just confirm it runs after paint
    requestAnimationFrame(() => { mockFill.style.width = '65%'; });
  }

  /* ── Future features status bars (scroll-triggered) ── */
  const statusFills = document.querySelectorAll('.fc-status-fill');
  if (statusFills.length) {
    const statusObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Width is already set inline — triggering transition by removing and re-adding
          const target = entry.target;
          const w = target.style.width;
          target.style.width = '0';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => { target.style.width = w; });
          });
          statusObs.unobserve(target);
        }
      });
    }, { threshold: 0.5 });
    statusFills.forEach(el => statusObs.observe(el));
  }

  /* ── Smooth scroll to anchor on "Start Learning" click ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
