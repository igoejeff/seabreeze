/* ==========================================================
   GALLERY.JS — Seabreeze on the Dock Photo Gallery
   Filter system + Lightbox + Keyboard nav
   ========================================================== */

(function () {
  'use strict';

  /* ─────────────────── FILTER ─────────────────── */
  const filterBtns = document.querySelectorAll('.gfilter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide items with smooth animation
      galleryItems.forEach(item => {
        const cat = item.dataset.category;
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'galleryFadeIn 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ─────────────────── LIGHTBOX ─────────────────── */
  const overlay    = document.getElementById('lightboxOverlay');
  const lightImg   = document.getElementById('lightboxImg');
  const caption    = document.getElementById('lightboxCaption');
  const closeBtn   = document.getElementById('lightboxClose');
  const prevBtn    = document.getElementById('lightboxPrev');
  const nextBtn    = document.getElementById('lightboxNext');

  // Build index of visible images
  let visibleImgs = [];
  let currentIdx  = 0;

  function buildIndex() {
    visibleImgs = [];
    document.querySelectorAll('.gallery-item:not(.hidden)').forEach(item => {
      const img  = item.querySelector('.gallery-img-wrap img');
      const info = item.querySelector('.gallery-info p');
      if (img) {
        visibleImgs.push({
          src: img.src,
          alt: img.alt,
          caption: info ? info.textContent : ''
        });
      }
    });
  }

  function openLightbox(idx) {
    buildIndex();
    if (!visibleImgs.length) return;
    currentIdx = idx;
    showImage(currentIdx);
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function showImage(idx) {
    const data = visibleImgs[idx];
    if (!data) return;
    lightImg.style.opacity = '0';
    setTimeout(() => {
      lightImg.src = data.src;
      lightImg.alt = data.alt;
      caption.textContent = data.caption;
      lightImg.style.opacity = '1';
    }, 150);
  }

  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightImg.src = '';
    }, 300);
  }

  function prevImage() {
    currentIdx = (currentIdx - 1 + visibleImgs.length) % visibleImgs.length;
    showImage(currentIdx);
  }

  function nextImage() {
    currentIdx = (currentIdx + 1) % visibleImgs.length;
    showImage(currentIdx);
  }

  // Attach zoom button clicks
  document.querySelectorAll('.gallery-zoom').forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      buildIndex();
      // Find index in visible list by position
      const item = btn.closest('.gallery-item');
      const visibleList = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
      const idx = visibleList.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  // Also allow clicking on the image card itself
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.gallery-zoom')) return; // Already handled above
      buildIndex();
      const visibleList = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
      const idx = visibleList.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  // Controls
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', prevImage);
  nextBtn.addEventListener('click', nextImage);

  // Close on overlay background click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   prevImage();
    if (e.key === 'ArrowRight')  nextImage();
  });

  // Touch/swipe support
  let touchStartX = 0;
  overlay.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  });
  overlay.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextImage() : prevImage();
    }
  });

  /* ─────────────────── CSS ANIMATION ─────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes galleryFadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to   { opacity: 1; transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

})();
