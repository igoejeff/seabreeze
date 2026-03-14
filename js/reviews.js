/* ================================================
   SEABREEZE — Reviews Page JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. SHOW ALL CARDS ON LOAD ─────────────────────
  const allCards = document.querySelectorAll('.review-card');
  allCards.forEach(card => card.classList.add('visible'));

  // ── 2. REVIEW FILTER TABS ─────────────────────────
  const filterBtns = document.querySelectorAll('.rfil');
  const reviewCards = document.querySelectorAll('.review-card[data-tags]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      reviewCards.forEach(card => {
        const tags = (card.dataset.tags || '').split(' ');
        const show = filter === 'all' || tags.includes(filter);

        if (show) {
          card.style.display = 'block';
          card.classList.add('visible');
          visibleCount++;
          // stagger animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, Math.min(visibleCount * 60, 400));
        } else {
          card.style.display = 'none';
          card.classList.remove('visible');
        }
      });
    });
  });

  // ── 3. LOAD MORE BUTTON (simulated) ───────────────
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadMoreBtnAdditional = [
    {
      tags: 'boil shrimp',
      name: 'Tammy G.',
      location: 'Richmond, CA',
      platform: 'Google',
      avatarColor: '#F06292',
      date: 'March 2025',
      text: '"The <strong>hot shrimp boil</strong> is everything. I got a 1lb with extra corn and it was pure happiness. The Cajun sauce is addicting — I kept dipping my bread in it long after the shrimp were gone. Seabreeze never disappoints!"',
      dish: '🍤 Shrimp Boil · Hot'
    },
    {
      tags: 'crab vibe',
      name: 'Andre M.',
      location: 'Oakland, CA',
      platform: 'Google',
      avatarColor: '#26A69A',
      date: 'February 2025 · Local Guide',
      text: '"Came here for the first time and honestly felt like a regular after 10 minutes. The staff welcomed us like family. Whole Dungeness crab was impeccably fresh — you could taste the bay in every bite. <em>This is what Oakland is all about.</em>"',
      dish: '🦀 Whole Dungeness Crab'
    },
    {
      tags: 'family vibe',
      name: 'Monica S.',
      location: 'Hayward, CA',
      platform: 'Google',
      avatarColor: '#AB47BC',
      date: 'January 2025',
      text: '"Brought a group of 10 for a birthday dinner and the team handled us perfectly. The food came out fast and hot, the bibs were ready, and everyone was laughing and loving it. <strong>Best group dining experience</strong> in the East Bay by far."',
      dish: '🎉 Group Birthday Dinner'
    },
    {
      tags: 'boil crab shrimp',
      name: 'Kevin J.',
      location: 'San Francisco, CA',
      platform: 'Google',
      avatarColor: '#EF5350',
      date: 'December 2024 · 44 reviews',
      text: '"My partner and I ordered the combo boil and it fed us for two days — that\'s how much food they give you. The flavor on the crab was incredible, seasoned perfectly through to the meat. <strong>Worth every penny.</strong> Already booked our return visit."',
      dish: '🦞🦀 Combo Boil for Two'
    }
  ];

  let loadCount = 0;
  const reviewsGrid = document.getElementById('reviewsGrid');

  if (loadMoreBtn && reviewsGrid) {
    loadMoreBtn.addEventListener('click', () => {
      if (loadCount >= loadMoreBtnAdditional.length) {
        loadMoreBtn.textContent = 'No more reviews to load';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.5';
        return;
      }

      // Add next 2 reviews
      const toAdd = loadMoreBtnAdditional.slice(loadCount, loadCount + 2);
      loadCount += 2;

      toAdd.forEach((r, i) => {
        const div = document.createElement('div');
        div.className = 'review-card visible';
        div.dataset.tags = r.tags;
        div.style.opacity = '0';
        div.style.transform = 'translateY(30px)';
        div.innerHTML = `
          <div class="rc-header">
            <div class="rc-avatar" style="background:${r.avatarColor};">${r.name.charAt(0)}</div>
            <div class="rc-meta">
              <span class="rc-name">${r.name}</span>
              <span class="rc-location">${r.location}</span>
              <div class="rc-platform"><i class="fab fa-google"></i> ${r.platform}</div>
            </div>
            <div class="rc-stars">★★★★★</div>
          </div>
          <div class="rc-date">${r.date}</div>
          <blockquote class="rc-text">${r.text}</blockquote>
          <div class="rc-dish-tag">${r.dish}</div>
          <div class="rc-helpful"><i class="fas fa-thumbs-up"></i> Marked as helpful</div>
        `;
        reviewsGrid.appendChild(div);

        setTimeout(() => {
          div.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          div.style.opacity = '1';
          div.style.transform = 'translateY(0)';
        }, i * 150);
      });

      if (loadCount >= loadMoreBtnAdditional.length) {
        loadMoreBtn.innerHTML = '<i class="fas fa-external-link-alt"></i> Read More on Google';
        loadMoreBtn.onclick = () => {
          window.open('https://www.google.com/search?q=seabreeze+on+the+dock+oakland+reviews', '_blank');
        };
      }
    });
  }

  // ── 4. PHOTO GALLERY LIGHTBOX ─────────────────────
  const pgItems = document.querySelectorAll('.pg-item');
  
  // Create lightbox DOM
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox-overlay';
  lightbox.innerHTML = `
    <span class="lightbox-close" id="lbClose">&times;</span>
    <img class="lightbox-img" id="lbImg" src="" alt="" />
    <div class="lightbox-caption" id="lbCaption"></div>
  `;
  document.body.appendChild(lightbox);

  const lbImg     = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose   = document.getElementById('lbClose');

  pgItems.forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const dish    = item.querySelector('.pg-dish');
      const reviewer= item.querySelector('.pg-reviewer');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = `${dish ? dish.textContent : ''} — ${reviewer ? reviewer.textContent : ''}`;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ── 5. ANIMATE RATING BARS ON SCROLL ──────────────
  const rbFills = document.querySelectorAll('.rb-fill');
  if (rbFills.length) {
    const rbObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.rb-fill');
          fills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => { fill.style.width = targetWidth; }, 200);
          });
          rbObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    const barsContainer = document.querySelector('.rating-bars');
    if (barsContainer) rbObserver.observe(barsContainer);
  }

  // ── 6. HERO SCORE COUNTER ANIMATION ───────────────
  const heroScoreNums = document.querySelectorAll('.score-num');
  heroScoreNums.forEach(el => {
    const text = el.textContent.replace('+', '').trim();
    const target = parseFloat(text);
    if (isNaN(target)) return;
    const isDecimal = text.includes('.');
    const hasPlus   = el.innerHTML.includes('span');
    const duration  = 1400;
    const steps     = 60;
    const increment = target / steps;
    let current = 0;
    let step    = 0;
    el.textContent = isDecimal ? '0.0' : '0';
    if (hasPlus) el.innerHTML = (isDecimal ? '0.0' : '0') + '<span class="score-plus">+</span>';

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) { current = target; clearInterval(timer); }
      const display = isDecimal ? current.toFixed(1) : Math.floor(current);
      if (hasPlus) {
        el.innerHTML = display + '<span class="score-plus">+</span>';
      } else {
        el.textContent = display;
      }
    }, duration / steps);
  });

});
