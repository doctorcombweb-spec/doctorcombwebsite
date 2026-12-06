/**
 * Doctor Comb - Interactive App Logic
 * Optimized for zero main-thread bloat, minimal reflows, and instant interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof initGlobalLayout === 'function') {
    initGlobalLayout();
  }
  initHeroCarousel();
  initMobileMenu();
  initComparisonSlider();
  initRealResultsSection();
  initProductFilter();
  initModalTriggers();
  initReviewModal();
  initInstantPageNavigation();
  initInstagramSection();
  initFaqAccordion();
  initMobileCarousels();
  initLazyMapEmbeds();
});

/* --------------------------------------------------------------------------
   0. Full Screen Hero Auto Carousel (with Lazy Slide Hydration)
   -------------------------------------------------------------------------- */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroNavPrev');
  const nextBtn = document.getElementById('heroNavNext');
  const carousel = document.getElementById('hero');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoTimer = null;
  let isVisible = true;
  const slideInterval = 4000;

  function hydrateSlide(idx) {
    const slide = slides[idx];
    if (!slide || slide.dataset.hydrated === 'true') return;
    slide.querySelectorAll('source[data-srcset]').forEach((src) => {
      src.setAttribute('srcset', src.getAttribute('data-srcset'));
      src.removeAttribute('data-srcset');
    });
    const img = slide.querySelector('img[data-src]');
    if (img) {
      if (img.hasAttribute('data-srcset')) {
        img.setAttribute('srcset', img.getAttribute('data-srcset'));
        img.removeAttribute('data-srcset');
      }
      img.setAttribute('src', img.getAttribute('data-src'));
      img.removeAttribute('data-src');
    }
    slide.dataset.hydrated = 'true';
  }

  function goToSlide(index) {
    const nextIdx = (index + slides.length) % slides.length;
    hydrateSlide(nextIdx);
    hydrateSlide((nextIdx + 1) % slides.length);

    slides[currentIndex].classList.remove('active');
    if (dots && dots[currentIndex]) dots[currentIndex].classList.remove('active');

    currentIndex = nextIdx;

    slides[currentIndex].classList.add('active');
    if (dots && dots[currentIndex]) dots[currentIndex].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (!isVisible || document.hidden) return;
    autoTimer = setInterval(nextSlide, slideInterval);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevSlide();
      startAutoPlay();
    });
  }

  if (dots && dots.length) {
    dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetIndex = parseInt(dot.getAttribute('data-go'), 10);
        if (!isNaN(targetIndex)) {
          goToSlide(targetIndex);
          startAutoPlay();
        }
      });
    });
  }

  if (carousel) {
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
      startAutoPlay();
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startAutoPlay();
        else stopAutoPlay();
      }, { threshold: 0.1 });
      obs.observe(carousel);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoPlay();
    else startAutoPlay();
  });

  window.addEventListener('keydown', (e) => {
    if (!isVisible) return;
    if (e.key === 'ArrowLeft') {
      prevSlide();
      startAutoPlay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      startAutoPlay();
    }
  });

  // Pre-hydrate slide 1 right before the 4s auto-advance so initial load stays focused on LCP
  if (!(navigator.connection && navigator.connection.saveData)) setTimeout(() => hydrateSlide(1), 3000);

  startAutoPlay();
}

/* --------------------------------------------------------------------------
   1. Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navPanel = document.getElementById('mobileNavPanel');
  const links = document.querySelectorAll('.mobile-link');

  if (!toggleBtn || !navPanel) return;

  toggleBtn.addEventListener('click', () => {
    navPanel.classList.toggle('active');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navPanel.classList.remove('active');
    });
  });
}

/* --------------------------------------------------------------------------
   2. Interactive Draggable Before / After Comparison Slider
   -------------------------------------------------------------------------- */
function initComparisonSlider() {
  const sliderContainer = document.getElementById('comparisonSlider');
  const sliderHandle = document.getElementById('sliderHandle');
  if (!sliderContainer || !sliderHandle) return;

  let isDragging = false;

  const updateSlider = (clientX) => {
    const rect = sliderContainer.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 20) x = 20;
    if (x > rect.width - 20) x = rect.width - 20;
    sliderHandle.style.left = `${(x / rect.width) * 100}%`;
  };

  sliderHandle.addEventListener('mousedown', () => { isDragging = true; });
  window.addEventListener('mouseup', () => { isDragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (isDragging) updateSlider(e.clientX);
  });

  sliderHandle.addEventListener('touchstart', () => { isDragging = true; }, { passive: true });
  window.addEventListener('touchend', () => { isDragging = false; });
  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches[0]) updateSlider(e.touches[0].clientX);
  }, { passive: true });

  sliderContainer.addEventListener('click', (e) => updateSlider(e.clientX));
}

/* --------------------------------------------------------------------------
   2B. Real People Real Results Section (Navigation & Touch Interactions)
   -------------------------------------------------------------------------- */
function initRealResultsSection() {
  const prevBtn = document.getElementById('realResultsPrev');
  const nextBtn = document.getElementById('realResultsNext');
  const wrapper = document.querySelector('.real-results-ribbon-strip');
  const track = document.getElementById('realResultsTrack');
  const ribbonImgs = document.querySelectorAll('.real-results-ribbon-img');

  if (!wrapper) return;

  function getScrollStep() {
    const firstImg = wrapper.querySelector('.real-results-ribbon-img');
    if (firstImg) {
      const w = firstImg.getBoundingClientRect().width;
      if (w > 0) return w + 14;
    }
    return 280;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (wrapper.scrollWidth > wrapper.clientWidth + 5) {
        wrapper.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      } else if (track) {
        track.style.transform = 'translateX(-12px)';
        setTimeout(() => { track.style.transform = 'translateX(0)'; }, 280);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (wrapper.scrollWidth > wrapper.clientWidth + 5) {
        wrapper.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      } else if (track) {
        track.style.transform = 'translateX(12px)';
        setTimeout(() => { track.style.transform = 'translateX(0)'; }, 280);
      }
    });
  }

  ribbonImgs.forEach((img) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      openConsultationModal('Real Results Transformation');
    });
  });
}

/* --------------------------------------------------------------------------
   3. Product Category Filter
   -------------------------------------------------------------------------- */
function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('.product-card');
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      productCards.forEach((card) => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Consultation Booking Modal & WhatsApp Integration
   -------------------------------------------------------------------------- */
function openConsultationModal(sourceTitle = 'General Inquiry') {
  const modal = document.getElementById('consultModal');
  const sourceInput = document.getElementById('formSource');
  if (modal) {
    if (sourceInput) sourceInput.value = sourceTitle;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeConsultationModal() {
  const modal = document.getElementById('consultModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
}

window.openConsultationModal = openConsultationModal;
window.closeConsultationModal = closeConsultationModal;

function initModalTriggers() {
  const modal = document.getElementById('consultModal');
  if (!modal) return;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeConsultationModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeConsultationModal();
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const source = document.getElementById('formSource') ? document.getElementById('formSource').value : 'Website';

  const message = `Hello Doctor Comb!%0A%0AI would like to book a Free VIP Consultation.%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Clinic Location:* 48, First Floor, Gurudwara Road, Opp. Radhu Palace, West Guru Angad Nagar, Nearest Metro Nirman Vihar, Delhi – 110092%0A*Interested In:* ${encodeURIComponent(source)}%0A%0APlease confirm my appointment time.`;
  window.open(`https://wa.me/919717114138?text=${message}`, '_blank');
  closeConsultationModal();
}

window.handleFormSubmit = handleFormSubmit;

/* --------------------------------------------------------------------------
   6. Write a Review Modal & Star Rating System
   -------------------------------------------------------------------------- */
function openReviewModal() {
  const modal = document.getElementById('reviewModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const formContainer = document.getElementById('reviewFormContainer');
    const successState = document.getElementById('reviewSuccessState');
    if (formContainer && successState) {
      formContainer.style.display = 'block';
      successState.style.display = 'none';
    }
  }
}

function closeReviewModal() {
  const modal = document.getElementById('reviewModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

window.openReviewModal = openReviewModal;
window.closeReviewModal = closeReviewModal;

function initReviewModal() {
  const modal = document.getElementById('reviewModal');
  if (!modal) return;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeReviewModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeReviewModal();
  });

  const starBtns = document.querySelectorAll('#starRatingGroup .star-btn');
  const ratingInput = document.getElementById('reviewRatingInput');
  const scoreText = document.getElementById('ratingScoreText');
  const scoreLabels = {
    1: '1.0 / 5.0 (Needs Improvement)',
    2: '2.0 / 5.0 (Fair)',
    3: '3.0 / 5.0 (Good)',
    4: '4.0 / 5.0 (Very Good)',
    5: '5.0 / 5.0 (Excellent)'
  };

  starBtns.forEach((star) => {
    star.addEventListener('click', (e) => {
      e.preventDefault();
      const rating = parseInt(star.getAttribute('data-rating'), 10) || 5;
      if (ratingInput) ratingInput.value = rating;
      if (scoreText) scoreText.textContent = scoreLabels[rating] || `${rating}.0 / 5.0`;

      starBtns.forEach((s) => {
        const sRating = parseInt(s.getAttribute('data-rating'), 10) || 0;
        s.classList.toggle('active', sRating <= rating);
      });
    });
  });
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('reviewName').value.trim();
  const location = document.getElementById('reviewLocation').value.trim();
  const product = document.getElementById('reviewProduct').value;
  const comment = document.getElementById('reviewComment').value.trim();
  const rating = parseInt(document.getElementById('reviewRatingInput').value, 10) || 5;

  const starsStr = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  const initials = name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() || 'VK';

  const track = document.getElementById('reviewsSliderTrack');
  if (track) {
    const newCard = document.createElement('div');
    newCard.className = 'review-card';
    newCard.innerHTML = `
      <div class="review-stars" style="color: #E1AA72;">${starsStr}</div>
      <p class="review-quote">"${escapeHtml(comment)}"</p>
      <div class="review-author">
        <div class="author-avatar">${escapeHtml(initials)}</div>
        <div>
          <div class="author-name">${escapeHtml(name)}</div>
          <div class="author-city">${escapeHtml(location)} • ${escapeHtml(product)}</div>
        </div>
      </div>
    `;
    const cloneCard = newCard.cloneNode(true);
    cloneCard.setAttribute('data-review-clone', 'true');
    cloneCard.setAttribute('aria-hidden', 'true');
    const existingCards = track.querySelectorAll('.review-card');
    const mid = Math.floor(existingCards.length / 2);
    track.insertBefore(newCard, existingCards[0] || null);
    if (existingCards[mid]) {
      track.insertBefore(cloneCard, existingCards[mid]);
    } else {
      track.appendChild(cloneCard);
    }
    if (typeof window.refreshMobileCarousels === 'function') {
      window.refreshMobileCarousels();
    }
  }

  const formContainer = document.getElementById('reviewFormContainer');
  const successState = document.getElementById('reviewSuccessState');
  if (formContainer && successState) {
    formContainer.style.display = 'none';
    successState.style.display = 'block';
  }

  const form = document.getElementById('reviewForm');
  if (form) form.reset();
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, (tag) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

window.handleReviewSubmit = handleReviewSubmit;

/* --------------------------------------------------------------------------
   7. FAQ Accordion & Intent-Based Page Prefetch
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.services-faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    if (item._faqBound) return;
    item._faqBound = true;
    const q = item.querySelector('.services-faq-question');
    if (!q) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      const container = item.closest('.services-faq-accordion');
      if (container) {
        container.querySelectorAll('.services-faq-item').forEach((i) => i.classList.remove('open'));
      }
      if (!isOpen) item.classList.add('open');
    });
  });
}

function initInstantPageNavigation() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')) {
    return;
  }

  const prefetched = new Set();
  function prefetch(url) {
    if (!url || prefetched.has(url) || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('http') || url.startsWith('#')) return;
    prefetched.add(url);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  }

  document.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http')) prefetch(href);
  }, { passive: true });

  document.addEventListener('touchstart', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http')) prefetch(href);
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   Instagram Reels Showcase Logic (Viewport-Aware)
   -------------------------------------------------------------------------- */
function initInstagramSection() {
  const section = document.getElementById('instagram');
  if (!section) return;

  const reelImg = document.getElementById('instaReelImg');
  const reelCaption = document.getElementById('reelCaption');
  const reelAudioName = document.getElementById('reelAudioName');
  const reelAudioDiscImg = document.getElementById('reelAudioDiscImg');
  const reelLikeBtn = document.getElementById('reelLikeBtn');
  const reelLikeCount = document.getElementById('reelLikeCount');
  const reelCommentCount = document.getElementById('reelCommentCount');
  const reelHeartPop = document.getElementById('reelHeartPop');
  const reelProgressFill = document.getElementById('reelProgressFill');
  const selectorPills = document.querySelectorAll('.reel-select-pill');
  const reelMedia = document.getElementById('instaReelMedia');

  const reelsData = [
    {
      img: 'assets/images/opt/insta_reel_main-360w.webp',
      caption: 'Real hair. Real confidence. 100% natural undetectable hairline in under 60 mins. 💈✨',
      audio: 'Original Audio • Doctor Comb',
      likes: 1842,
      comments: 128
    },
    {
      img: 'assets/images/opt/insta_reel_consult-360w.webp',
      caption: 'Behind the scenes: Finding the perfect base match for every client with our senior specialist. ✂️🔥',
      audio: 'Original Audio • Behind The Chairs',
      likes: 2410,
      comments: 215
    },
    {
      img: 'assets/images/opt/insta_reel_after-360w.webp',
      caption: 'Crown covered, look natural. 60-minute non-surgical transformation in Delhi NCR. Walk in bald, walk out confident. 💈',
      audio: 'Original Audio • Transformation Day',
      likes: 3195,
      comments: 342
    }
  ];

  let currentReelIndex = 0;
  let isLiked = false;
  let autoTimer = null;
  let inView = false;

  function setReel(index) {
    if (index < 0 || index >= reelsData.length) return;
    currentReelIndex = index;
    const data = reelsData[index];

    isLiked = false;
    if (reelLikeBtn) reelLikeBtn.classList.remove('liked');

    if (reelImg) {
      reelImg.style.opacity = '0.3';
      setTimeout(() => {
        reelImg.src = data.img;
        reelImg.style.opacity = '1';
      }, 180);
    }

    if (reelAudioDiscImg) reelAudioDiscImg.src = data.img;
    if (reelCaption) reelCaption.textContent = data.caption;
    if (reelAudioName) reelAudioName.textContent = data.audio;
    if (reelLikeCount) reelLikeCount.textContent = data.likes.toLocaleString();
    if (reelCommentCount) reelCommentCount.textContent = data.comments.toLocaleString();

    if (reelProgressFill) {
      reelProgressFill.style.animation = 'none';
      requestAnimationFrame(() => {
        reelProgressFill.style.animation = 'reelProgressRun 7s linear infinite';
      });
    }

    selectorPills.forEach((pill, idx) => {
      const active = idx === index;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  selectorPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = parseInt(pill.getAttribute('data-reel'), 10);
      if (!isNaN(idx)) {
        setReel(idx);
        startAutoRotation();
      }
    });
  });

  function triggerLike() {
    isLiked = !isLiked;
    const baseLikes = reelsData[currentReelIndex].likes;
    if (reelLikeCount) reelLikeCount.textContent = (isLiked ? baseLikes + 1 : baseLikes).toLocaleString();
    if (reelLikeBtn) reelLikeBtn.classList.toggle('liked', isLiked);

    if (isLiked && reelHeartPop) {
      reelHeartPop.classList.remove('active');
      requestAnimationFrame(() => {
        reelHeartPop.classList.add('active');
        setTimeout(() => reelHeartPop.classList.remove('active'), 700);
      });
    }
  }

  if (reelLikeBtn) {
    reelLikeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLike();
    });
  }

  let lastTap = 0;
  if (reelMedia) {
    reelMedia.addEventListener('click', () => {
      const now = Date.now();
      if (now - lastTap < 350 && !isLiked) triggerLike();
      lastTap = now;
    });
  }

  function startAutoRotation() {
    stopAutoRotation();
    if (!inView || document.hidden) return;
    autoTimer = setInterval(() => {
      setReel((currentReelIndex + 1) % reelsData.length);
    }, 7000);
  }

  function stopAutoRotation() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  const phoneWrap = document.querySelector('.insta-phone-wrap');
  if (phoneWrap) {
    phoneWrap.addEventListener('mouseenter', stopAutoRotation);
    phoneWrap.addEventListener('mouseleave', startAutoRotation);
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) startAutoRotation();
      else stopAutoRotation();
    }, { threshold: 0.1 });
    obs.observe(section);
  } else {
    inView = true;
    startAutoRotation();
  }
}

/* --------------------------------------------------------------------------
   Mobile Scroll-Snap Carousel Dots & Touch Sync (Zero Desktop Reflow)
   -------------------------------------------------------------------------- */
function initMobileCarousels() {
  const carouselSpecs = [
    { selector: '.what-is-grid', itemSelector: '.what-is-card', label: 'Hair options' },
    { selector: '.how-it-works-grid', itemSelector: '.how-it-works-card', label: 'How it works steps' },
    { selector: '.real-results-ribbon-strip', itemSelector: '.real-results-ribbon-img', label: 'Client transformations' },
    { selector: '#reviewsSliderTrack', itemSelector: '.review-card:not([data-review-clone="true"])', label: 'Client reviews' },
    { selector: '.blog-grid', itemSelector: '.blog-card', label: 'Latest articles' },
    { selector: '.category-products-grid', itemSelector: '.product-tile-card', label: 'Products' },
    { selector: '.services-tabs-container', itemSelector: '.service-tab-card', label: 'Hair fixing methods' },
    { selector: '.guide-related-grid', itemSelector: '.guide-related-card', label: 'Related articles' }
  ];

  function setupCarousel(track, itemSelector, label) {
    const items = Array.from(track.querySelectorAll(itemSelector));
    const existingDots = track.nextElementSibling && track.nextElementSibling.classList.contains('mobile-carousel-dots')
      ? track.nextElementSibling
      : null;

    if (items.length <= 1) {
      if (existingDots) existingDots.remove();
      return;
    }

    // Batch layout reads before DOM writes
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    let offsets = items.map((item) => item.offsetLeft);

    const dotsNav = existingDots || document.createElement('div');
    dotsNav.className = 'mobile-carousel-dots';
    dotsNav.setAttribute('role', 'tablist');
    dotsNav.setAttribute('aria-label', label);
    dotsNav.innerHTML = '';

    const frag = document.createDocumentFragment();
    const dots = items.map((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-carousel-dot' + (index === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `${label} slide ${index + 1} of ${items.length}`);
      btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        track.scrollTo({ left: Math.max(0, offsets[index] - padLeft), behavior: 'smooth' });
      });
      frag.appendChild(btn);
      return btn;
    });
    dotsNav.appendChild(frag);

    if (!existingDots) {
      track.insertAdjacentElement('afterend', dotsNav);
    }

    function updateActiveDot() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      let activeIdx = 0;

      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
        activeIdx = items.length - 1;
      } else {
        let bestDist = Infinity;
        const currentPos = track.scrollLeft + padLeft;
        for (let idx = 0; idx < offsets.length; idx++) {
          const dist = Math.abs(offsets[idx] - currentPos);
          if (dist < bestDist) {
            bestDist = dist;
            activeIdx = idx;
          }
        }
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === activeIdx;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    if (!track._carouselScrollBound) {
      track._carouselScrollBound = true;
      let ticking = false;
      track.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          if (typeof track._updateCarouselDots === 'function') {
            track._updateCarouselDots();
          }
        });
      }, { passive: true });
    }

    track._recalcOffsets = () => { offsets = items.map((it) => it.offsetLeft); };
    track._updateCarouselDots = updateActiveDot;
    updateActiveDot();
  }

  function refreshAll() {
    if (window.innerWidth > 991) return;
    carouselSpecs.forEach((spec) => {
      document.querySelectorAll(spec.selector).forEach((track) => {
        setupCarousel(track, spec.itemSelector, spec.label);
      });
    });
  }

  window.refreshMobileCarousels = refreshAll;
  // Below-the-fold dots: wait for idle so their layout reads never block the first paint.
  (window.requestIdleCallback || ((fn) => setTimeout(fn, 200)))(refreshAll);

  if (!window._carouselResizeBound) {
    window._carouselResizeBound = true;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth <= 991) {
          const existing = document.querySelectorAll('.mobile-carousel-dots');
          if (!existing.length) {
            refreshAll();
          } else {
            existing.forEach((nav) => {
              const prev = nav.previousElementSibling;
              if (prev && typeof prev._recalcOffsets === 'function') prev._recalcOffsets();
              if (prev && typeof prev._updateCarouselDots === 'function') prev._updateCarouselDots();
            });
          }
        }
      }, 150);
    }, { passive: true });
  }
}

/* --------------------------------------------------------------------------
   Lazy Google Maps Embed (Avoids 400KB+ 3rd-party JS on initial page load)
   -------------------------------------------------------------------------- */
function initLazyMapEmbeds() {
  const frames = document.querySelectorAll('iframe.lazy-map-iframe[data-src]');

  frames.forEach((iframe) => {
    const holder = iframe.parentElement;
    const src = iframe.getAttribute('data-src');
    if (!holder || !src) return;

    // Facade: the 3rd-party map (and the back/forward-cache block it causes) only loads on a tap.
    const placeholder = document.createElement('div');
    placeholder.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:#fff;background:#281E1E';
    const load = document.createElement('button');
    load.type = 'button';
    load.textContent = 'Load interactive map';
    load.style.cssText = 'font:inherit;font-weight:800;padding:12px 22px;border-radius:999px;border:0;cursor:pointer;background:#fff;color:#281E1E';
    const open = document.createElement('a');
    open.href = 'https://maps.google.com/maps?q=' + new URL(src).searchParams.get('q');
    open.target = '_blank';
    open.rel = 'noopener';
    open.textContent = 'Open in Google Maps';
    open.style.cssText = 'color:#fff;text-decoration:underline;font-size:.9rem';
    placeholder.append(load, open);

    holder.style.position = 'relative';
    holder.appendChild(placeholder);

    load.addEventListener('click', () => {
      iframe.setAttribute('src', src);
      iframe.removeAttribute('data-src');
      placeholder.remove();
    });
  });
}
