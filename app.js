/**
 * Doctor Comb - Interactive App Logic
 * Designed for immediate usability, touch-friendly interactions, and direct conversion.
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
  initSmoothScroll();
  initInstantPageNavigation();
  renderHomepageBlogCards();
  initBlogSystem();
  initSingleBlogPostPage();
  initGuideTocScrollSpy();
  initInstagramSection();
  initFaqAccordion();
  initMobileCarousels();
  loadSanityBlogs();
});

/* --------------------------------------------------------------------------
   0. Full Screen Hero Auto Carousel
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
  const slideInterval = 4000; // 4.0 seconds auto interval

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    if (dots && dots.length > currentIndex && dots[currentIndex]) {
      dots[currentIndex].classList.remove('active');
    }

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add('active');
    if (dots && dots.length > currentIndex && dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
    }
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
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

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
      startAutoPlay();
    }, { passive: true });
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      startAutoPlay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      startAutoPlay();
    }
  });

  // Start rotation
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

  links.forEach(link => {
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

    const percentage = (x / rect.width) * 100;
    sliderHandle.style.left = `${percentage}%`;
  };

  // Mouse Events
  sliderHandle.addEventListener('mousedown', () => {
    isDragging = true;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });

  // Touch Events (Mobile friendly)
  sliderHandle.addEventListener('touchstart', () => {
    isDragging = true;
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || !e.touches[0]) return;
    updateSlider(e.touches[0].clientX);
  }, { passive: true });

  // Direct Click on Container to Jump
  sliderContainer.addEventListener('click', (e) => {
    updateSlider(e.clientX);
  });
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

  // Click on any transformation image opens consultation modal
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

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'flex';
        } else {
          const category = card.getAttribute('data-category');
          if (category === filterValue) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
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

// Global modal triggers
window.openConsultationModal = openConsultationModal;
window.closeConsultationModal = closeConsultationModal;

function initModalTriggers() {
  const modal = document.getElementById('consultModal');
  if (!modal) return;

  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeConsultationModal();
    }
  });

  // ESC key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeConsultationModal();
    }
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const source = document.getElementById('formSource') ? document.getElementById('formSource').value : 'Website';

  // Build clean WhatsApp message
  const message = `Hello Doctor Comb!%0A%0AI would like to book a Free VIP Consultation.%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Clinic Location:* 48, First Floor, Gurudwara Road, Opp. Radhu Palace, West Guru Angad Nagar, Nearest Metro Nirman Vihar, Delhi – 110092%0A*Interested In:* ${encodeURIComponent(source)}%0A%0APlease confirm my appointment time.`;

  // Open WhatsApp in new tab
  const waUrl = `https://wa.me/919717114138?text=${message}`;
  window.open(waUrl, '_blank');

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

  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeReviewModal();
    }
  });

  // ESC key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeReviewModal();
    }
  });

  // Interactive Star Selector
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
        if (sRating <= rating) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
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
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'VK';

  // Prepend dynamically to reviews slider track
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

  // Show success message inside modal
  const formContainer = document.getElementById('reviewFormContainer');
  const successState = document.getElementById('reviewSuccessState');
  if (formContainer && successState) {
    formContainer.style.display = 'none';
    successState.style.display = 'block';
  }

  // Reset input form
  const form = document.getElementById('reviewForm');
  if (form) form.reset();
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

window.handleReviewSubmit = handleReviewSubmit;

/* --------------------------------------------------------------------------
   7. Smooth Scrolling & Active State
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  // Sticky scroll listeners removed per user specification
}

/**
 * FAQ Accordion Toggle
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.services-faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const q = item.querySelector('.services-faq-question');
    if (!q) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close sibling items in the same container
      const container = item.closest('.services-faq-accordion');
      if (container) {
        container.querySelectorAll('.services-faq-item').forEach(i => i.classList.remove('open'));
      }
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/**
 * Instant Page Navigation: Prefetches HTML so changing pages from menu is 0ms
 */
function initInstantPageNavigation() {
  const prefetched = new Set();
  function prefetch(url) {
    if (!url || prefetched.has(url) || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('http') || url.startsWith('#')) return;
    prefetched.add(url);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  }

  // Prefetch main nav targets after initial page is idle
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      ['services.html', 'products.html', 'blogs.html', 'contact.html', 'index.html'].forEach(prefetch);
    });
  } else {
    setTimeout(() => {
      ['services.html', 'products.html', 'blogs.html', 'contact.html', 'index.html'].forEach(prefetch);
    }, 1200);
  }

  // On hover/touch of any link, immediately prefetch
  document.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') && !a.getAttribute('href').startsWith('#') && !a.getAttribute('href').startsWith('http')) {
      prefetch(a.getAttribute('href'));
    }
  }, { passive: true });

  document.addEventListener('touchstart', (e) => {
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') && !a.getAttribute('href').startsWith('#') && !a.getAttribute('href').startsWith('http')) {
      prefetch(a.getAttribute('href'));
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   8. Sanity.io Headless CMS Client & Blog Engine (Project: x7c5k7yy)
   -------------------------------------------------------------------------- */
const SANITY_CONFIG = {
  projectId: 'x7c5k7yy',
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: true,
};

// Built-in Default Articles (Fallback & Instant Display)
let BLOG_ARTICLES = {
  "hair-bonding-vs-hair-taping": {
    "slug": "hair-bonding-vs-hair-taping",
    "title": "Hair Bonding vs Hair Taping: Which Hair Patch Attachment Method Is Best for You?",
    "seoTitle": "Hair Bonding vs Hair Taping: Best Hair Patch Method | Doctor Comb Delhi",
    "category": "HAIR SOLUTIONS",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "6 min read",
    "img": "assets/images/blog_card_1.jpg",
    "author": "Amit Kapoor",
    "authorRole": "Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "AK",
    "keywords": [
      "hair bonding vs hair taping",
      "hair patch attachment methods",
      "non-surgical hair replacement Delhi",
      "waterproof hair bonding glue",
      "hair patch tape for sensitive skin",
      "Doctor Comb Nirman Vihar"
    ],
    "excerpt": "Confused between hair bonding and hair taping? Compare hold time, sweat resistance, cost, and scalp comfort for Delhi weather to pick the right hair patch method.",
    "takeaway": "Hair bonding uses medical-grade liquid adhesive for a 4 to 6 week waterproof hold—ideal for gym-goers and swimmers. Hair taping uses gentle hypoallergenic double-sided strips lasting 2 to 4 weeks—ideal for sensitive scalps and quick at-home removal.",
    "proTip": "In humid Delhi summers, pairing a breathable French lace front with perimeter medical tape and a thin liquid seal at the hairline gives you maximum airflow and a rock-solid hold.",
    "sidebarImg": "assets/images/service_bonding.jpg",
    "sidebarCaption": "Precision perimeter bonding and tape alignment ensure an undetectable hairline in any light.",
    "content": "\n      <h2>Hair Bonding vs Hair Taping: The Simple Difference</h2>\n      <p>When you choose a <a href=\"products.html\">non-surgical hair patch</a>, the hair quality is only half the story—how it stays on your head matters just as much. The two most popular attachment methods in India are <strong>hair bonding</strong> (liquid adhesive) and <strong>hair taping</strong> (double-sided medical tape).</p>\n      <p>Both methods look completely natural and keep your hair system secure through daily life. However, they differ in hold duration, sweat resistance, and how you clean them. Choosing the right one depends on your scalp type, workout routine, and how often you want to visit a clinic.</p>\n\n      <div class=\"guide-pullquote\">\n        <span class=\"guide-quote-icon\">&ldquo;</span>\n        <p class=\"guide-quote-text\">The best attachment method isn't about strength alone — it's about matching your scalp chemistry, sweat levels, and maintenance schedule.</p>\n        <span class=\"guide-quote-attribution\">DOCTOR COMB</span>\n      </div>\n\n      <h2>Quick Comparison: Hair Bonding vs Hair Taping</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>FEATURE</th>\n              <th>HAIR BONDING</th>\n              <th>HAIR TAPING</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Hold Duration</strong></td>\n              <td>4 to 6 weeks</td>\n              <td>2 to 4 weeks</td>\n            </tr>\n            <tr>\n              <td><strong>Water &amp; Sweat Proof</strong></td>\n              <td>100% waterproof (swim &amp; gym safe)</td>\n              <td>Sweat &amp; shower resistant</td>\n            </tr>\n            <tr>\n              <td><strong>At-Home Removal</strong></td>\n              <td>Clinic visit recommended</td>\n              <td>Easy 2-minute DIY release</td>\n            </tr>\n            <tr>\n              <td><strong>Scalp Sensitivity</strong></td>\n              <td>Best for normal/oily scalps</td>\n              <td>Best for sensitive or dry scalps</td>\n            </tr>\n            <tr>\n              <td><strong>Best Base Match</strong></td>\n              <td>Mirage Thin Skin &amp; French Lace</td>\n              <td>Poly Perimeter &amp; Monofilament</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>1. What Is Hair Bonding? (Medical Liquid Adhesive)</h2>\n      <p>In <strong>hair bonding</strong>, a trained stylist applies a thin layer of medical-grade, skin-safe liquid adhesive (such as Ghost Bond or Ultra Hold) around the bald area of your scalp. Once the adhesive turns clear, your hair patch is pressed down firmly for a seamless, zero-gap seal.</p>\n      <ul>\n        <li><strong>How long it lasts:</strong> 4 to 6 weeks of uninterrupted hold before your next <a href=\"how-often-does-a-hair-patch-need-maintenance.html\">hair patch maintenance</a> visit.</li>\n        <li><strong>Who should choose it:</strong> Active men, gym enthusiasts, swimmers, and anyone who sweats heavily in Delhi's summer heat.</li>\n        <li><strong>Natural feel:</strong> Once cured, it feels like your own scalp with zero edge lift, even if someone runs their fingers through your hair.</li>\n      </ul>\n\n      <h2>2. What Is Hair Taping? (Medical Double-Sided Strips)</h2>\n      <p><strong>Hair taping</strong> uses pre-cut, hypoallergenic double-sided strips (such as Walker No-Shine or Supertape) placed neatly along the outer border of the hair system base.</p>\n      <ul>\n        <li><strong>How long it lasts:</strong> 2 to 4 weeks, depending on scalp oiliness and humidity.</li>\n        <li><strong>Who should choose it:</strong> First-time wearers, people with sensitive skin, and clients who prefer removing and cleaning their system at home.</li>\n        <li><strong>Quick cleanup:</strong> Releases cleanly in under 2 minutes using a gentle citrus-based solvent without leaving stubborn glue residue.</li>\n      </ul>\n\n      <h2>Can You Combine Bonding and Taping?</h2>\n      <p>Yes! Many clients at our <a href=\"contact.html\">Nirman Vihar, Delhi clinic</a> use a hybrid approach: medical tape along the sides and back for easy cleanup, and a thin, matte liquid bond at the front hairline for an invisible, camera-ready finish. You can also explore chemical-free options like <a href=\"services.html\">hair clipping and hair weaving</a> if you prefer zero adhesives.</p>\n\n      <h2>Which One Should You Choose?</h2>\n      <p>If you want a \"fix it and forget it\" routine where you visit our clinic once a month for a full wash, trim, and re-bonding, go with <strong>Hair Bonding</strong>. If you want maximum breathability, gentle skin contact, and the freedom to remove your patch at home, <strong>Hair Taping</strong> is the smarter choice.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Is hair bonding glue safe for my scalp?</h3>\n      <p>Yes. At Doctor Comb, we only use FDA-compliant, medical-grade, latex-free adhesives designed specifically for prolonged skin contact. We also perform a quick patch test if you have sensitive skin.</p>\n      <h3>Can I sleep and shower normally with hair tape?</h3>\n      <p>Yes, medical-grade hair tapes are water-resistant and hold securely during daily showers and sleep. Just avoid very hot water directly on the tape line for the first 24 hours after application.</p>\n      <h3>Which lasts longer in Delhi humidity—bonding or taping?</h3>\n      <p>Liquid hair bonding typically lasts 1 to 2 weeks longer than tape during peak monsoon and summer humidity in Delhi NCR because it forms a continuous waterproof seal.</p>\n    "
  },
  "how-to-care-for-your-hair-system": {
    "slug": "how-to-care-for-your-hair-system",
    "title": "How to Care for Your Hair System: Daily Washing, Brushing & Longevity Guide",
    "seoTitle": "How to Care for Your Hair System & Hair Patch | Doctor Comb Delhi",
    "category": "CARE TIPS",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "6 min read",
    "img": "assets/images/blog_card_2.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "how to care for hair system",
      "hair patch washing guide",
      "extend hair patch lifespan",
      "sulfate free shampoo for hair patch",
      "Remy human hair system care",
      "Doctor Comb Delhi"
    ],
    "excerpt": "Learn how to wash, brush, condition, and sleep with your human hair system so it stays soft, tangle-free, and natural for 10 to 14 months.",
    "takeaway": "Use cool or lukewarm water, sulfate-free moisturizing shampoo, downward gliding strokes, and a silk pillowcase. Proper care keeps 100% Remy human hair systems soft and tangle-free for 10 to 14 months.",
    "proTip": "Never brush your hair system while it is soaking wet. Pat dry with a microfiber towel, apply a pea-sized drop of argan leave-in serum, and detangle gently from ends to roots.",
    "sidebarImg": "assets/images/blog_styling_care.jpg",
    "sidebarCaption": "Gentle downward washing and sulfate-free hydration keep 100% Remy human hair soft for months.",
    "content": "\n      <h2>Why Hair System Care Is Different From Natural Hair</h2>\n      <p>A premium <a href=\"products.html\">100% Remy human hair system</a> looks and moves just like growing hair, but there is one key difference: it does not receive natural oils (sebum) from your scalp. Because of this, harsh shampoos, hot water, and rough towel drying can dry out the strands faster than normal hair.</p>\n      <p>The good news? Following a simple 5-minute care routine keeps your hair patch silky, shiny, and shedding-free for up to a full year.</p>\n\n      <h2>1. How to Wash Your Hair Patch Without Tangling</h2>\n      <p>Wash your hair system 2 to 3 times a week—never every day—unless you work out heavily. Follow these steps in the shower:</p>\n      <ul>\n        <li><strong>Use cool or lukewarm water:</strong> Hot water softens medical adhesives and can loosen hand-tied knots on <a href=\"base-materials-guide.html\">French lace bases</a>.</li>\n        <li><strong>Switch to sulfate-free &amp; paraben-free shampoo:</strong> Regular drugstore shampoos strip moisture. Use a gentle moisturizing cleanser.</li>\n        <li><strong>Wash in one downward direction:</strong> Never scrub your head in circles. Smooth the lather gently from crown to tips to prevent matting.</li>\n        <li><strong>Condition mid-lengths to ends only:</strong> Keep heavy conditioner half an inch away from the base mesh so it doesn't weaken the knots or adhesive.</li>\n      </ul>\n\n      <h2>2. Brushing &amp; Detangling the Right Way</h2>\n      <p>Rough brushing is the number-one cause of premature hair shedding in hair patches.</p>\n      <ul>\n        <li>Always use a <strong>wide-tooth comb</strong> or a <strong>loop brush</strong> made for hair systems.</li>\n        <li>Support the base gently with one hand while combing from the bottom tips upward toward the roots.</li>\n        <li>Never tug through a knot when the hair is dripping wet; wait until it is 80% dry and lightly misted with leave-in conditioner.</li>\n      </ul>\n\n      <h2>3. Heat Styling &amp; Sun Protection</h2>\n      <p>Because Doctor Comb systems use real human hair, you can blow-dry and style them. Just keep your dryer on a <strong>cool or medium setting</strong> and apply a heat-protectant spray first. If you spend long hours outdoors in Delhi sunlight, use a UV-protectant leave-in serum to prevent colour fading or dryness.</p>\n\n      <h2>4. Nighttime Care: Protect Your Hairline While You Sleep</h2>\n      <p>Cotton pillowcases absorb moisture and create friction as you toss and turn, leading to frizz and split ends. Switching to a <strong>mulberry silk or satin pillowcase</strong> reduces friction by over 50%, keeping your hairline smooth and extending your system's lifespan.</p>\n\n      <h2>Quick Care Do's &amp; Don'ts</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>DO THIS</th>\n              <th>AVOID THIS</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td>Wash 2–3 times a week with cool water</td>\n              <td>Using hot water or harsh anti-dandruff shampoos</td>\n            </tr>\n            <tr>\n              <td>Pat dry gently with a microfiber towel</td>\n              <td>Rubbing vigorously with a rough cotton towel</td>\n            </tr>\n            <tr>\n              <td>Use argan or silicone-based leave-in serum</td>\n              <td>Applying heavy coconut/mustard oil near the base</td>\n            </tr>\n            <tr>\n              <td>Book clinic servicing every 3–4 weeks</td>\n              <td>Letting adhesive break down for 2+ months</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <p>Need a deep keratin wash or re-bonding? Visit our <a href=\"contact.html\">Nirman Vihar clinic</a> or read our guide on <a href=\"daily-styling-care.html\">daily styling in Indian weather</a>.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Can I oil my hair patch?</h3>\n      <p>Avoid heavy traditional oils like coconut or almond oil near the base, as oil can dissolve hair bonding adhesives. Instead, apply 2–3 drops of lightweight argan serum to the mid-lengths and ends.</p>\n      <h3>How long does a good human hair system last?</h3>\n      <p>With proper washing, sulfate-free products, and regular 3–4 week clinic servicing, a quality Remy human hair patch lasts 8 to 14 months depending on the base thickness.</p>\n      <h3>Can I use hair wax or gel on a hair system?</h3>\n      <p>Yes, choose alcohol-free, water-soluble styling creams or matte clays so they rinse out easily without leaving buildup on the hair strands.</p>\n    "
  },
  "choosing-the-right-hair-replacement-method": {
    "slug": "choosing-the-right-hair-replacement-method",
    "title": "Choosing the Right Hair Replacement Method: Bonding, Taping, Clipping or Weaving?",
    "seoTitle": "Choosing the Right Hair Replacement Method | Doctor Comb Delhi",
    "category": "GUIDES",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "7 min read",
    "img": "assets/images/blog_card_3.jpg",
    "author": "Amit Kapoor",
    "authorRole": "Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "AK",
    "keywords": [
      "choosing hair replacement method",
      "hair bonding vs clipping vs weaving",
      "best hair patch method in India",
      "non-surgical hair replacement methods",
      "hair weaving vs hair bonding Delhi"
    ],
    "excerpt": "Compare hair bonding, taping, clipping, and weaving in simple terms. Find the safest, most natural non-surgical hair replacement method for your lifestyle.",
    "takeaway": "Choose Hair Bonding for 24/7 sports and swimming security, Hair Taping for easy home care and sensitive skin, Hair Clipping for zero shaving and night-time removal, and Hair Weaving for a 100% glue-free fixed option.",
    "proTip": "Bring a photo of your preferred hairstyle to your consultation—our stylists match the hair density, wave pattern, and attachment method to that exact look.",
    "sidebarImg": "assets/images/clinic_interior.jpg",
    "sidebarCaption": "Private VIP consultation suites at Doctor Comb Nirman Vihar for 1-on-1 method matching.",
    "content": "\n      <h2>Why One Method Doesn't Fit Everyone</h2>\n      <p>Every person's hair loss pattern, scalp oiliness, and daily routine are unique. A corporate executive travelling every week needs something different from a college athlete or someone who prefers removing their hair system before bed.</p>\n      <p>At <a href=\"services.html\">Doctor Comb</a>, we offer four proven non-surgical hair replacement methods—all completed in under 60 minutes with zero pain and zero surgery. Here is how to pick the one that fits your life.</p>\n\n      <h2>Side-by-Side Comparison of the 4 Hair Replacement Methods</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>METHOD</th>\n              <th>HOLD TYPE</th>\n              <th>SHAVING NEEDED?</th>\n              <th>BEST FOR</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Hair Bonding</strong></td>\n              <td>Fixed 4–6 weeks (liquid)</td>\n              <td>Yes (top bald area)</td>\n              <td>Gym, swimming, 24/7 natural feel</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Taping</strong></td>\n              <td>2–4 weeks (medical tape)</td>\n              <td>Yes (top bald area)</td>\n              <td>Sensitive skin, easy DIY cleaning</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Clipping</strong></td>\n              <td>Daily snap-on clips</td>\n              <td>No shaving required</td>\n              <td>Night-time removal, thinning hair</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Weaving</strong></td>\n              <td>Fixed 4–6 weeks (braided)</td>\n              <td>No shaving required</td>\n              <td>100% chemical-free &amp; glue-free</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>1. Hair Bonding (Best for Active Lifestyles)</h2>\n      <p>Hair bonding uses skin-safe liquid adhesive to lock the hair patch onto the scalp for 4 to 6 weeks. It is 100% waterproof, meaning you can hit the gym, swim, ride a bike with a helmet, and sleep without ever worrying about movement.</p>\n\n      <h2>2. Hair Taping (Best for Sensitive Scalps &amp; DIY Care)</h2>\n      <p>Medical-grade double-sided tape strips hold the perimeter firmly for 2 to 4 weeks. Many clients love taping because it releases cleanly at home in minutes with a gentle solvent, giving you full control over your hygiene schedule. Read our detailed <a href=\"hair-bonding-vs-hair-taping.html\">Hair Bonding vs Hair Taping comparison</a> to learn more.</p>\n\n      <h2>3. Hair Clipping (Best for Zero Shaving &amp; Flexible Wear)</h2>\n      <p>If you don't want to shave your existing thinning hair or want the freedom to take your hair system off every night like a cap, <strong>hair clipping</strong> is ideal. Tiny silicone-coated micro-clips snap securely onto your natural side and back hair in 30 seconds.</p>\n\n      <h2>4. Hair Weaving (100% Glue-Free &amp; Chemical-Free)</h2>\n      <p>In <strong>hair weaving</strong>, your existing perimeter hair is braided into a flat, comfortable micro-track, and the hair patch is stitched neatly onto that track. There is zero glue, zero tape, and zero shaving—making it popular among clients with adhesive allergies.</p>\n\n      <h2>How We Match Your Method at Doctor Comb</h2>\n      <p>During your free, private consultation at our <a href=\"contact.html\">Nirman Vihar, Delhi clinic</a>, we inspect your scalp moisture, existing hair strength, and desired hairstyle. You can touch and compare bases in person before making any decision.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Which hair replacement method looks the most natural?</h3>\n      <p>Hair bonding and hair taping with a French lace or Mirage thin-skin base offer the most undetectable front hairline, as the base sits flush against the skin.</p>\n      <h3>Does hair clipping damage existing hair?</h3>\n      <p>No, when fitted properly with silicone-padded micro-clips and rotated slightly during wear, clipping does not pull or damage healthy side hair.</p>\n      <h3>Can I switch methods later?</h3>\n      <p>Yes! Many clients start with taping or clipping and later switch to bonding—or vice versa—using the same custom-fitted hair system.</p>\n    "
  },
  "how-often-does-a-hair-patch-need-maintenance": {
    "slug": "how-often-does-a-hair-patch-need-maintenance",
    "title": "How Often Does a Hair Patch Need Maintenance? Complete Service Schedule & Cost",
    "seoTitle": "Hair Patch Maintenance Schedule & Service Guide | Doctor Comb Delhi",
    "category": "CARE TIPS",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "5 min read",
    "img": "assets/images/blog_card_4.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "hair patch maintenance",
      "how often hair patch service",
      "hair patch servicing cost Delhi",
      "hair system re-bonding",
      "hair patch cleaning clinic Delhi"
    ],
    "excerpt": "Find out exactly how often a hair patch needs servicing, what happens during a 45-minute clinic maintenance session, and how to keep your scalp healthy.",
    "takeaway": "Most bonded or taped hair patches need clinic servicing every 3 to 4 weeks. A 45-minute session includes painless removal, scalp exfoliation, natural hair trimming, base sanitization, and fresh re-attachment.",
    "proTip": "Never delay servicing beyond 5 weeks—your natural hair grows underneath and can cause adhesive breakdown, itchiness, or uneven perimeter lifting.",
    "sidebarImg": "assets/images/service_taping.jpg",
    "sidebarCaption": "Routine 45-minute servicing keeps your scalp fresh, itch-free, and seamlessly blended.",
    "content": "\n      <h2>Why Regular Hair Patch Maintenance Matters</h2>\n      <p>Even though the hair on your patch doesn't grow, your natural hair underneath and on the sides continues growing at roughly half an inch per month. Over 3 to 4 weeks, this growth—combined with natural scalp oils, sweat, and Delhi dust—gradually softens the perimeter adhesive.</p>\n      <p>Regular servicing keeps your hairline crisp, prevents scalp odour or dandruff, and dramatically extends the life of your <a href=\"products.html\">hair system</a>.</p>\n\n      <h2>Ideal Maintenance Schedule by Method</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>ATTACHMENT TYPE</th>\n              <th>RECOMMENDED INTERVAL</th>\n              <th>SESSION TIME</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Hair Bonding (Liquid)</strong></td>\n              <td>Every 3 to 4 weeks</td>\n              <td>45–60 minutes</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Taping (Strips)</strong></td>\n              <td>Every 2 to 3 weeks (or DIY at home)</td>\n              <td>30–45 minutes</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Weaving (Braided)</strong></td>\n              <td>Every 4 to 6 weeks (tightening)</td>\n              <td>45–60 minutes</td>\n            </tr>\n            <tr>\n              <td><strong>Hair Clipping (Snap-on)</strong></td>\n              <td>Wash every 10–14 days at home</td>\n              <td>15 minutes</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>What Happens During a 45-Minute Servicing Session?</h2>\n      <p>At <a href=\"contact.html\">Doctor Comb Nirman Vihar</a>, every maintenance visit takes place in a private cabin and follows a 5-step clinical hygiene protocol:</p>\n      <ol>\n        <li><strong>Painless Adhesive Release:</strong> We mist medical-grade citrus solvent around the edges so the patch lifts off effortlessly without pulling a single strand.</li>\n        <li><strong>Deep Scalp Cleansing &amp; Exfoliation:</strong> Your scalp is shampooed, exfoliated, and massaged with soothing botanical tonics to keep pores clean and healthy.</li>\n        <li><strong>Side &amp; Back Haircut:</strong> Your growing biological hair is neatly faded and blended to match your hair patch's exact length and style.</li>\n        <li><strong>Base Sanitization &amp; Keratin Wash:</strong> Old glue or tape is completely cleared from the base mesh, and the human hair receives a nourishing moisture mask.</li>\n        <li><strong>Fresh Re-Attachment &amp; Styling:</strong> New medical adhesive or tape is applied, aligned to your natural hairline, and blow-dried to perfection.</li>\n      </ol>\n\n      <h2>Can You Do Hair Patch Maintenance at Home?</h2>\n      <p>If you use <strong>hair taping</strong> or <strong>hair clipping</strong>, yes! Many clients learn our simple 15-minute home cleanup routine and only visit the clinic once every 2 months for a haircut and deep conditioning. For full-head liquid bonding, clinic servicing is recommended for the cleanest hairline finish.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>How much does hair patch servicing cost in Delhi?</h3>\n      <p>Routine hair patch servicing at reputable Delhi clinics typically ranges from ₹800 to ₹1,800 per visit, depending on whether you need tape/glue re-attachment, a haircut, and deep conditioning.</p>\n      <h3>What happens if I skip maintenance for 2 months?</h3>\n      <p>Skipping service for too long allows sweat and sebum to degrade the glue, which can cause edge lifting, itching, and harder glue cleanup on the lace or skin base.</p>\n      <h3>Does the servicing process hurt?</h3>\n      <p>Not at all. Medical release solvents dissolve adhesives in under 60 seconds, making detachment completely painless.</p>\n    "
  },
  "can-you-remove-a-hair-system": {
    "slug": "can-you-remove-a-hair-system",
    "title": "Can You Remove a Hair System? Safe Step-by-Step Removal & Reversibility Guide",
    "seoTitle": "Can You Remove a Hair System Safely? | Doctor Comb Delhi",
    "category": "HAIR SOLUTIONS",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "5 min read",
    "img": "assets/images/blog_card_5.jpg",
    "author": "Rohan Sethi",
    "authorRole": "Client Consultant • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "RS",
    "keywords": [
      "can you remove a hair system",
      "how to remove hair patch at home",
      "hair patch adhesive remover",
      "is hair patch permanent",
      "safe hair system removal"
    ],
    "excerpt": "Yes, you can remove a hair system anytime with zero pain or scarring. Learn the safe 3-step removal process and what mistakes to avoid at home.",
    "takeaway": "Yes! A hair system is 100% reversible and can be safely removed in under 60 seconds using medical citrus release solvent—with zero scalp pain and zero damage to your natural hair follicles.",
    "proTip": "Never pull a bonded or taped hair patch off dry. Always spray adhesive remover along the perimeter and wait 60 seconds for it to dissolve cleanly.",
    "sidebarImg": "assets/images/blog_card_remove_system.jpg",
    "sidebarCaption": "Medical-grade citrus solvents release adhesives smoothly in seconds with zero skin irritation.",
    "content": "\n      <h2>100% Reversibility: Zero Commitment, Zero Scarring</h2>\n      <p>One of the biggest reasons men prefer <a href=\"patch-vs-transplant.html\">non-surgical hair replacement over a hair transplant</a> is complete freedom. A hair system is never permanent—you can remove it whenever you want, take a break, switch hairstyles, or stop wearing it altogether without any scars or medical side effects.</p>\n\n      <h2>How to Safely Remove a Hair Patch in 3 Simple Steps</h2>\n      <p>Whether you are removing a taped system at home or visiting our <a href=\"contact.html\">Nirman Vihar clinic</a>, safe removal always follows these three steps:</p>\n      <ol>\n        <li><strong>Step 1 — Apply Medical Release Solvent:</strong> Spray a skin-safe citrus or alcohol-based adhesive remover (such as C-22) gently along the front hairline and perimeter edges. Wait 45 to 60 seconds so the solvent breaks down the bond.</li>\n        <li><strong>Step 2 — Peel Gently From Back to Front:</strong> Using the flat pads of your fingers (never sharp fingernails), slowly lift and roll the base from the back crown toward the forehead. It should release smoothly with zero tugging.</li>\n        <li><strong>Step 3 — Cleanse Scalp &amp; Base:</strong> Wipe away any leftover residue on your scalp with a soft cotton pad and wash with a mild clarifying shampoo. Soak or wipe the base clean before storing or re-applying.</li>\n      </ol>\n\n      <h2>3 Common Removal Mistakes to Avoid</h2>\n      <ul>\n        <li><strong>Never yank a dry patch:</strong> Pulling without solvent can stretch ultra-thin Mirage skin bases or tear delicate <a href=\"base-materials-guide.html\">French lace mesh</a>.</li>\n        <li><strong>Don't use household chemicals:</strong> Never use acetone, nail polish remover, or petrol-based thinners on your scalp—they irritate skin and ruin human hair cuticles.</li>\n        <li><strong>Don't scrub lace with hard brushes:</strong> Use a soft cloth or gentle mirror-slide technique to roll glue off lace bases.</li>\n      </ul>\n\n      <h2>Want Daily On-and-Off Convenience?</h2>\n      <p>If you want to remove your hair system every night before bed without using solvents, ask our stylists about <a href=\"choosing-the-right-hair-replacement-method.html\">clip-on hair systems</a>—they snap off in under 10 seconds.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Will removing a hair patch damage my existing hair?</h3>\n      <p>No. When removed with proper adhesive release solvent, your natural hair follicles and scalp remain completely healthy and undamaged.</p>\n      <h3>How long does it take to remove a hair system?</h3>\n      <p>A taped or bonded hair system takes 1 to 3 minutes to release safely once the solvent has soaked in.</p>\n      <h3>Can I re-apply the same hair patch after removing it?</h3>\n      <p>Yes! Once the base is cleaned and dried, the exact same hair patch can be re-taped or re-bonded immediately.</p>\n    "
  },
  "what-to-ask-before-getting-a-hair-patch": {
    "slug": "what-to-ask-before-getting-a-hair-patch",
    "title": "What to Ask Before Getting a Hair Patch: 7 Essential Questions for Delhi Clinics",
    "seoTitle": "What to Ask Before Getting a Hair Patch in Delhi | Doctor Comb",
    "category": "GUIDES",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "6 min read",
    "img": "assets/images/blog_card_6.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "what to ask before getting a hair patch",
      "best hair patch clinic in Delhi",
      "avoid fake synthetic hair patch",
      "Remy human hair patch check",
      "hair patch consultation questions"
    ],
    "excerpt": "Protect yourself from synthetic hair scams and hidden fees. Ask these 7 essential questions before booking a hair patch in Delhi NCR.",
    "takeaway": "Before buying a hair patch, always verify 5 things: 100% Remy human hair quality, breathable base suited for Indian summers, bleached front knots, private consultation cabins, and transparent monthly servicing costs.",
    "proTip": "Ask the clinic to show you the underside of the base in natural light before paying—real hand-tied French lace and thin skin bases look fine and translucent, never thick or plastic-like.",
    "sidebarImg": "assets/images/blog_card_what_to_ask.jpg",
    "sidebarCaption": "Always inspect hair texture, base breathability, and knot bleaching in person before booking.",
    "content": "\n      <h2>How to Choose a Trustworthy Hair Patch Clinic in Delhi NCR</h2>\n      <p>With dozens of salons across Delhi advertising \"miracle hair patches\" at suspiciously low prices, it is easy for first-time buyers to end up with stiff synthetic fibers, itchy plastic bases, or unexpected monthly fees.</p>\n      <p>Asking the right questions during your consultation instantly separates clinical specialists like <a href=\"index.html\">Doctor Comb</a> from ordinary barber shops.</p>\n\n      <h2>The 7 Vital Questions to Ask Before You Buy</h2>\n      <ol>\n        <li><strong>Is it 100% Remy Virgin Human Hair?</strong><br>Many budget clinics mix 30% to 50% synthetic fiber into their patches. Synthetic hair tangles, frizzes, and shines unnaturally under sunlight after just two washes. Always confirm 100% cuticle-aligned human hair.</li>\n        <li><strong>Which base material suits Delhi's 45°C summers?</strong><br>Thick, cheap polyurethane bases trap sweat and cause itching. Ask for breathable <a href=\"base-materials-guide.html\">French lace, Swiss lace, or hybrid bases</a> tailored for warm Indian weather.</li>\n        <li><strong>Are the front hairline knots bleached?</strong><br>Unbleached knots look like tiny black dots on the forehead. Bleached single-knot hairlines make each strand look like it is growing directly from your scalp.</li>\n        <li><strong>Do you offer 100% private VIP cabins?</strong><br>Hair replacement is personal. Make sure your scalp measurement, fitting, and haircut happen in a private, soundproof room—never an open salon floor.</li>\n        <li><strong>What are the exact maintenance &amp; servicing charges?</strong><br>Some clinics sell a cheap patch and overcharge for monthly servicing. Get the full <a href=\"how-often-does-a-hair-patch-need-maintenance.html\">maintenance cost</a> in writing upfront.</li>\n        <li><strong>Can I inspect and touch the hair system before paying?</strong><br>Reputable clinics let you feel the hair softness, check colour matching against your side hair, and see real client transformations.</li>\n        <li><strong>What kind of adhesives do you use?</strong><br>Insist on internationally tested, medical-grade, skin-safe adhesives and tapes—never cheap industrial glues.</li>\n      </ol>\n\n      <h2>Red Flags to Walk Away From</h2>\n      <ul>\n        <li>Prices that sound too good to be true (e.g., ₹3,000–₹4,000 for a \"imported human hair patch\").</li>\n        <li>Refusal to tell you the exact base type or hair origin.</li>\n        <li>High-pressure sales tactics forcing you to pay before seeing a sample.</li>\n      </ul>\n\n      <p>Ready for an honest, zero-pressure assessment? Book a free consultation at our <a href=\"contact.html\">Nirman Vihar, Delhi clinic</a>.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>How can I test if a hair patch is real human hair?</h3>\n      <p>Real human hair feels soft, moves naturally when blown, and smells like burnt protein (not melted plastic) in a single-strand burn test.</p>\n      <h3>Should I get a custom-made patch or a ready stock patch?</h3>\n      <p>Ready stock patches are cut to fit your exact head template the same day in 45 minutes. Custom-made patches are ideal if you have an unusual grey hair percentage or specific curl pattern.</p>\n      <h3>Is the consultation at Doctor Comb confidential?</h3>\n      <p>Yes, 100%. All consultations and fittings at our Nirman Vihar studio are conducted in private one-on-one rooms.</p>\n    "
  },
  "hair-patch-delhi-guide": {
    "slug": "hair-patch-delhi-guide",
    "title": "Non-Surgical Hair Patch in Delhi: Complete 2026 Price, Types & Clinic Guide",
    "seoTitle": "Hair Patch Price in Delhi (2026 Guide) & Best Types | Doctor Comb",
    "category": "Buying Guide",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "7 min read",
    "img": "assets/images/blog_consultation.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "hair patch in Delhi",
      "hair patch price in Delhi",
      "non-surgical hair replacement Delhi NCR",
      "best hair patch clinic Nirman Vihar",
      "French lace hair patch price",
      "mirage hair patch Delhi"
    ],
    "excerpt": "Complete 2026 guide to non-surgical hair patch prices in Delhi NCR (₹12,000–₹35,000), base types (French lace, Mirage, Silk), and how to avoid fake synthetic hair.",
    "takeaway": "Non-surgical hair patches deliver instant, full-density natural hair in 45 minutes with zero surgery or scars. In Delhi NCR, authentic 100% Remy human hair systems range from ₹12,000 to ₹35,000 depending on base technology.",
    "proTip": "Never judge a hair patch by price alone—compare base breathability, front knot bleaching, and 100% human hair quality before choosing.",
    "sidebarImg": "assets/images/why_choose_us_consultation.jpg",
    "sidebarCaption": "One-on-one scalp evaluation and hairline design at Doctor Comb, Nirman Vihar.",
    "content": "\n      <h2>Why Non-Surgical Hair Patching Is Booming in Delhi NCR</h2>\n      <p>Over the last five years, <strong>non-surgical hair replacement</strong> (commonly called a hair patch or hair system) has become the fastest-growing hair restoration choice across Delhi, Noida, and Gurgaon. Unlike painful surgeries that take a year to show thin results, a modern <a href=\"products.html\">100% human hair patch</a> gives you instant volume in a single 45-minute appointment.</p>\n      <p>Whether you are preparing for a wedding, stepping into a leadership role, or simply tired of hiding thinning hair under caps, this guide breaks down everything you need to know about types, prices, and clinics in Delhi.</p>\n\n      <h2>Hair Patch Price in Delhi NCR (2026 Breakdown)</h2>\n      <p>Prices vary based on the base material, hair length, and density. Here is the realistic price range for authentic 100% Remy human hair systems in Delhi:</p>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>HAIR PATCH TYPE</th>\n              <th>PRICE RANGE (DELHI NCR)</th>\n              <th>LIFESPAN</th>\n              <th>BEST FOR</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Monofilament / Border Base</strong></td>\n              <td>₹12,000 – ₹16,000</td>\n              <td>10–14 months</td>\n              <td>First-time wearers, high durability</td>\n            </tr>\n            <tr>\n              <td><strong>French Lace System</strong></td>\n              <td>₹16,000 – ₹24,000</td>\n              <td>8–12 months</td>\n              <td>Hot Delhi summers, active gym wearers</td>\n            </tr>\n            <tr>\n              <td><strong>Mirage Ultra-Thin Skin</strong></td>\n              <td>₹18,000 – ₹28,000</td>\n              <td>6–9 months</td>\n              <td>Exposed &amp; slicked-back hairlines</td>\n            </tr>\n            <tr>\n              <td><strong>Silk Base / Custom Hybrid</strong></td>\n              <td>₹24,000 – ₹35,000</td>\n              <td>10–14 months</td>\n              <td>Realistic scalp parting, HD camera look</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>Which Hair Patch Type Is Right for You?</h2>\n      <ul>\n        <li><strong>French Lace:</strong> Feather-light mesh with thousands of micro-pores that let heat and sweat escape—ideal for Delhi's 45°C summer.</li>\n        <li><strong>Mirage (Thin Skin):</strong> A transparent 0.03mm–0.06mm polyurethane membrane that disappears completely against your skin for an invisible front hairline.</li>\n        <li><strong>Silk Base:</strong> Uses a multi-layer silk top that hides knots entirely, creating the illusion of hair growing straight out of your scalp when parted.</li>\n      </ul>\n      <p>Compare all base options in our <a href=\"base-materials-guide.html\">French Lace vs Mirage Skin vs Silk Base guide</a>.</p>\n\n      <h2>What Happens at Your First Appointment?</h2>\n      <p>At <a href=\"contact.html\">Doctor Comb (Nirman Vihar, East Delhi)</a>, your transformation happens in four stress-free steps:</p>\n      <ol>\n        <li><strong>Private Consultation:</strong> We measure your hair loss area and match your exact natural hair colour, grey percentage, and wave texture.</li>\n        <li><strong>Base &amp; Method Selection:</strong> Pick your ideal base and <a href=\"services.html\">attachment method</a> (bonding, taping, clipping, or weaving).</li>\n        <li><strong>Precision Fitting:</strong> Your scalp is prepped and the system is secured cleanly in under 20 minutes.</li>\n        <li><strong>Custom Haircut &amp; Blending:</strong> Our master stylist cuts and blends the hair patch seamlessly into your natural sides.</li>\n      </ol>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Is a hair patch noticeable to others?</h3>\n      <p>No. When matched to your natural hair density and fitted with a bleached-knot or thin-skin hairline, even friends and family standing inches away cannot tell.</p>\n      <h3>How long does the whole process take?</h3>\n      <p>From consultation to final haircut, your first hair patch fitting takes just 45 to 60 minutes.</p>\n      <h3>Where is Doctor Comb located in Delhi?</h3>\n      <p>Our clinic is at 48, First Floor, Gurudwara Road, Opp. Radhu Palace, West Guru Angad Nagar, Nearest Metro Nirman Vihar, Delhi – 110092.</p>\n    "
  },
  "daily-styling-care": {
    "slug": "daily-styling-care",
    "title": "Daily Styling & Washing Your Hair System: Pro Tips for Indian Climate",
    "seoTitle": "Daily Styling & Washing Hair Patch in Indian Climate | Doctor Comb",
    "category": "Care & Styling",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "5 min read",
    "img": "assets/images/blog_styling_care.jpg",
    "author": "Amit Kapoor",
    "authorRole": "Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "AK",
    "keywords": [
      "daily styling hair system",
      "hair patch care in Indian climate",
      "helmet wear with hair patch",
      "hard water hair patch care",
      "best shampoo for hair patch India"
    ],
    "excerpt": "Master daily styling, hard-water washing, humidity control, and helmet wear in Delhi NCR. Keep your hair system soft, fresh, and frizz-free every day.",
    "takeaway": "Protect your hair patch from Delhi hard water, dust, and humidity by washing twice a week with sulfate-free shampoo, using a lightweight leave-in serum, and wearing a breathable cotton liner under bike helmets.",
    "proTip": "Keep a travel-size leave-in mist and wide-tooth comb in your bag—a 10-second mist after riding a bike or commuting restores natural bounce instantly.",
    "sidebarImg": "assets/images/blog_card_care_wash.jpg",
    "sidebarCaption": "Simple daily hydration keeps your hair system looking freshly styled even in Delhi humidity.",
    "content": "\n      <h2>Dealing With Delhi Dust, Hard Water &amp; Humidity</h2>\n      <p>Living in Delhi NCR puts unique stress on any hairstyle—scorching summers, monsoon humidity, pollution, and hard tap water. Without the right routine, hard water minerals can make a <a href=\"products.html\">human hair patch</a> feel dry or dull within weeks.</p>\n      <p>With a few smart adjustments, you can keep your hair system looking salon-fresh every single morning in under 3 minutes.</p>\n\n      <h2>The 3 Golden Rules for Washing in Indian Weather</h2>\n      <ul>\n        <li><strong>Filter or Soften Your Rinse Water:</strong> If your home has high-TDS hard water, do your final rinse with filtered/RO water to prevent mineral buildup and dryness.</li>\n        <li><strong>Use Sulfate-Free Moisture Shampoo:</strong> Cleanse only 2 to 3 times a week using cool water and smooth downward strokes—never scrub in circles.</li>\n        <li><strong>Lock In Hydration With Serum:</strong> Apply 2–3 drops of argan or moroccan leave-in serum to damp hair to block humidity frizz all day.</li>\n      </ul>\n\n      <h2>How to Style Your Hair Patch Every Morning</h2>\n      <ol>\n        <li><strong>Lightly Dampen:</strong> Mist the hair with water or a leave-in conditioning spray to remove sleep creases.</li>\n        <li><strong>Detangle Gently:</strong> Comb from ends to roots with a wide-tooth comb.</li>\n        <li><strong>Style &amp; Set:</strong> Use a blow dryer on cool/medium air to lift the front hairline, then finish with a pea-sized amount of matte, water-based hair clay.</li>\n      </ol>\n\n      <h2>Riding a Bike With a Helmet: Zero Frizz Tips</h2>\n      <p>Wearing a helmet with a hair patch is completely safe! Just follow two simple habits:</p>\n      <ul>\n        <li>Wear a thin, breathable <strong>cotton skull cap or bandana</strong> inside your helmet to absorb sweat and prevent rough helmet foam from rubbing the hair strands.</li>\n        <li>Never put on a tight helmet immediately after applying heavy wax, as heat will flatten the style.</li>\n      </ul>\n\n      <p>Want to know how active workouts and swimming work? Read our <a href=\"gym-swim-lifestyle.html\">Gym, Swim &amp; Bike Lifestyle Guide</a> or book a styling session at <a href=\"contact.html\">Doctor Comb Nirman Vihar</a>.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Can I comb my hair patch back or change my parting?</h3>\n      <p>Yes! French lace, Silk base, and Mirage systems allow multi-directional styling, so you can switch from a side part to a textured quiff anytime.</p>\n      <h3>Why does my hair patch feel dry after a month?</h3>\n      <p>Dryness is usually caused by hard water, daily shampooing, or skipping leave-in conditioner. A 20-minute keratin conditioning spa at our clinic restores softness immediately.</p>\n      <h3>Can I colour or dye my hair patch?</h3>\n      <p>Yes, 100% human hair systems can be toned or coloured darker by a specialist, though we recommend letting a clinic stylist handle it to protect the base knots.</p>\n    "
  },
  "gym-swim-lifestyle": {
    "slug": "gym-swim-lifestyle",
    "title": "Can You Gym, Swim & Ride Bikes With a Hair Patch? The Honest Truth",
    "seoTitle": "Gym, Swim & Bike Riding With a Hair Patch | Doctor Comb Delhi",
    "category": "Active Lifestyle",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "6 min read",
    "img": "assets/images/blog_lifestyle.jpg",
    "author": "Rohan Sethi",
    "authorRole": "Fitness Coach & Hair System Specialist • Doctor Comb Delhi",
    "authorAvatar": "RS",
    "keywords": [
      "gym with hair patch",
      "swimming with hair patch",
      "waterproof hair patch bonding",
      "bike helmet hair patch",
      "active lifestyle hair system India"
    ],
    "excerpt": "Worried about intense workouts, swimming pools, or bike helmets with a hair patch? Discover how waterproof medical adhesives and breathable lace bases hold up.",
    "takeaway": "Yes! With medical-grade waterproof bonding and a breathable French lace base, you can lift weights, run, swim in chlorinated pools, and wear tight bike helmets with zero lifting or slippage.",
    "proTip": "Wait 24 hours after a fresh hair bonding session before hitting a steam room or swimming pool so the medical adhesive cures to 100% waterproof strength.",
    "sidebarImg": "assets/images/lifestyle_water.jpg",
    "sidebarCaption": "Waterproof medical bonding lets you swim, sweat, and train with complete confidence.",
    "content": "\n      <h2>Sweat, Humidity &amp; Intensive Workouts: Will It Slip?</h2>\n      <p>The number-one fear young men have before getting a <a href=\"products.html\">hair patch</a> is simple: <em>\"What happens when I sweat heavily at the gym, play cricket, or swim?\"</em></p>\n      <p>The honest truth is that modern non-surgical hair systems are engineered specifically for active lifestyles. When paired with the right base and medical-grade adhesive, your hair patch stays locked in place through intense cardio, heavy lifting, and monsoon rain.</p>\n\n      <h2>1. Hitting the Gym &amp; Heavy Sweating</h2>\n      <p>If you work out 4 to 6 days a week, two things matter most: <strong>breathability</strong> and <strong>sweat-proof bonding</strong>.</p>\n      <ul>\n        <li><strong>Choose French Lace or Hybrid Bases:</strong> Lace bases feature thousands of tiny ventilated pores that allow scalp heat and sweat to evaporate naturally instead of pooling underneath.</li>\n        <li><strong>Use Waterproof Liquid Bonding:</strong> Medical acrylic/silicone adhesives like Ultra Hold or Ghost Bond Platinum are formulated to resist sweat and body heat.</li>\n        <li><strong>Post-Workout Rinse:</strong> Rinse your hair with cool water after a heavy sweat session to wash away salt buildup, and pat dry gently.</li>\n      </ul>\n\n      <h2>2. Swimming in Pools &amp; Beaches</h2>\n      <p>Can you dive into a swimming pool wearing a hair patch? <strong>Yes.</strong> Once your <a href=\"hair-bonding-vs-hair-taping.html\">hair bonding</a> has cured for 24 hours, it is completely waterproof.</p>\n      <ul>\n        <li>Wet your hair with clean tap water and apply a little leave-in conditioner <em>before</em> entering a chlorinated pool—this prevents the hair strands from absorbing chlorine.</li>\n        <li>Rinse thoroughly with fresh water right after swimming.</li>\n      </ul>\n\n      <h2>3. Riding Motorcycles With Tight Helmets</h2>\n      <p>Thousands of our Delhi NCR clients commute daily on two-wheelers. A snug helmet will not pull off a properly bonded or taped hair system. Simply wear a soft cotton bandana or helmet liner underneath to reduce friction and absorb sweat.</p>\n\n      <h2>Activity Safety Checklist</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>ACTIVITY</th>\n              <th>SAFE WITH HAIR PATCH?</th>\n              <th>PRO RECOMMENDATION</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Gym &amp; Cardio</strong></td>\n              <td>Yes (100% safe)</td>\n              <td>French lace base + waterproof bond</td>\n            </tr>\n            <tr>\n              <td><strong>Swimming</strong></td>\n              <td>Yes (wait 24h post-service)</td>\n              <td>Pre-wet hair &amp; apply leave-in serum</td>\n            </tr>\n            <tr>\n              <td><strong>Bike / Helmet</strong></td>\n              <td>Yes (100% safe)</td>\n              <td>Wear a thin cotton skull cap inside</td>\n            </tr>\n            <tr>\n              <td><strong>Football / Cricket</strong></td>\n              <td>Yes (100% safe)</td>\n              <td>Perimeter bonding or strong sports tape</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <p>Want to test our breathable French lace systems in person? Book a private trial at <a href=\"contact.html\">Doctor Comb Nirman Vihar</a>.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Can someone pull my hair patch off during sports?</h3>\n      <p>No. Properly cured medical hair bonding holds firmly against tugging, wind, and water pressure.</p>\n      <h3>Will frequent gym sweating reduce my adhesive hold time?</h3>\n      <p>Heavy daily sweating may shorten a 5-week hold to around 3–4 weeks, which is why athletes prefer French lace bases for faster sweat evaporation.</p>\n      <h3>Is swimming in saltwater safe for a hair system?</h3>\n      <p>Yes, just rinse out the salt water immediately afterward and apply a moisturizing conditioner to keep the human hair soft.</p>\n    "
  },
  "patch-vs-transplant": {
    "slug": "patch-vs-transplant",
    "title": "Hair Patch vs Hair Transplant in India: Cost, Results, Pain & Density Compared",
    "seoTitle": "Hair Patch vs Hair Transplant in India (2026 Comparison) | Doctor Comb",
    "category": "Comparison",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "7 min read",
    "img": "assets/images/blog_hero.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "hair patch vs hair transplant",
      "hair patch vs FUE transplant India",
      "cost of hair patch vs transplant Delhi",
      "non-surgical vs surgical hair restoration",
      "best option for grade 4 baldness"
    ],
    "excerpt": "Honest comparison of hair patch vs hair transplant in India: total cost, pain, healing time, donor limits, and final hair density so you can choose wisely.",
    "takeaway": "Hair transplants involve surgery, donor area limits, and 9 to 12 months of waiting with unpredictable density. A non-surgical hair patch delivers guaranteed full density in 45 minutes with zero pain, zero scars, and 100% reversibility.",
    "proTip": "If you have Grade 4+ baldness or a weak donor area at the back of your head, a custom non-surgical hair system achieves 2x–3x higher visual density than a transplant.",
    "sidebarImg": "assets/images/before_after.jpg",
    "sidebarCaption": "Instant, high-density transformation in a single 45-minute non-surgical session.",
    "content": "\n      <h2>Hair Patch vs Hair Transplant: Making the Right Choice</h2>\n      <p>If you are experiencing noticeable hair loss or baldness, you have probably weighed two major solutions: a <strong>surgical hair transplant (FUE/FUT)</strong> or a <strong>non-surgical hair patch</strong>. Both aim to restore your hairline and confidence, but they work in completely different ways.</p>\n      <p>Here is an honest, side-by-side breakdown of results, risks, and costs in India so you can decide what fits your goals.</p>\n\n      <h2>Side-by-Side Comparison: Hair Patch vs Hair Transplant</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>FACTOR</th>\n              <th>HAIR PATCH (NON-SURGICAL)</th>\n              <th>HAIR TRANSPLANT (FUE/FUT)</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>Time to Full Results</strong></td>\n              <td>45 minutes (Instant)</td>\n              <td>9 to 12 months</td>\n            </tr>\n            <tr>\n              <td><strong>Pain &amp; Scarring</strong></td>\n              <td>Zero pain, zero scars</td>\n              <td>Local anesthesia, donor area scarring</td>\n            </tr>\n            <tr>\n              <td><strong>Density Guarantee</strong></td>\n              <td>100% customizable full density</td>\n              <td>Limited by donor hair follicles</td>\n            </tr>\n            <tr>\n              <td><strong>Upfront Cost (Delhi)</strong></td>\n              <td>₹12,000 – ₹35,000</td>\n              <td>₹60,000 – ₹2,50,000+</td>\n            </tr>\n            <tr>\n              <td><strong>Reversibility</strong></td>\n              <td>100% reversible anytime</td>\n              <td>Permanent &amp; irreversible</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>The Reality of Hair Transplants (FUE/FUT)</h2>\n      <p>A hair transplant moves hair follicles from the back of your head (the donor area) to the bald top. While it can work well for minor receding hairlines, it comes with real limitations:</p>\n      <ul>\n        <li><strong>Donor limitations:</strong> If you have Grade 4, 5, or 6 baldness, you often don't have enough donor grafts to achieve thick coverage.</li>\n        <li><strong>Long waiting period:</strong> Transplanted hair sheds first (shock loss) and takes 9 to 12 months to grow fully.</li>\n        <li><strong>Ongoing medication:</strong> Many surgeons still prescribe lifelong finasteride or minoxidil to protect surrounding native hair.</li>\n      </ul>\n\n      <h2>Why Most Delhi Clients Choose Non-Surgical Hair Systems</h2>\n      <p>With a custom <a href=\"products.html\">100% Remy human hair patch</a>, you don't gamble on graft survival. You walk into our <a href=\"contact.html\">Nirman Vihar clinic</a> before a wedding, job interview, or family celebration and walk out the same hour with natural, thick, breathable hair.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Which is better for advanced baldness (Grade 5 or 6)?</h3>\n      <p>A non-surgical hair patch is far better for advanced baldness because it does not depend on your donor area and delivers full, even density across the entire crown.</p>\n      <h3>Is a hair patch cheaper than a hair transplant?</h3>\n      <p>Upfront, yes—a hair patch costs ₹12,000 to ₹35,000 compared to ₹60,000–₹2,50,000+ for surgery, with predictable low-cost monthly servicing.</p>\n      <h3>Can I get a hair patch if I had a failed hair transplant?</h3>\n      <p>Yes! Many clients visit Doctor Comb after an unsatisfactory transplant to achieve the thick, natural hairline they originally wanted.</p>\n    "
  },
  "base-materials-guide": {
    "slug": "base-materials-guide",
    "title": "French Lace vs Mirage Skin vs Silk Base: Which Hair Patch Base Suits Indian Skin?",
    "seoTitle": "French Lace vs Mirage Skin vs Silk Base Hair Patch | Doctor Comb",
    "category": "Buying Guide",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "6 min read",
    "img": "assets/images/product_lace.jpg",
    "author": "Amit Kapoor",
    "authorRole": "Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "AK",
    "keywords": [
      "French lace vs mirage skin",
      "silk base hair patch",
      "best hair patch base for Indian weather",
      "monofilament hair patch",
      "most natural hair patch base"
    ],
    "excerpt": "Understand the difference between French Lace, Mirage Thin Skin, Silk Base, and Monofilament hair patches—and which one suits Indian skin tones and heat best.",
    "takeaway": "French Lace is best for airflow in hot Indian summers; Mirage Thin Skin is best for invisible slicked-back hairlines; Silk Base is best for natural scalp parting; and Monofilament is best for long-term durability.",
    "proTip": "For Indian skin tones, a bleached-knot French lace front combined with a durable poly perimeter gives you both an invisible hairline and effortless tape cleanup.",
    "sidebarImg": "assets/images/product_lace.jpg",
    "sidebarCaption": "Ultra-breathable French Lace and Mirage Skin bases tailored to warm Indian scalp undertones.",
    "content": "\n      <h2>Why the Base Material Matters More Than You Think</h2>\n      <p>The \"base\" is the thin cap material that holds the human hair strands and rests against your scalp. Choosing the right base determines how cool your head feels in 45°C Delhi summers, how invisible your front hairline looks, and how easy it is to clean.</p>\n\n      <h2>Base Material Comparison</h2>\n      <div class=\"guide-table-wrap\">\n        <table class=\"guide-table\">\n          <thead>\n            <tr>\n              <th>BASE TYPE</th>\n              <th>BREATHABILITY</th>\n              <th>HAIRLINE REALISM</th>\n              <th>IDEAL FOR</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td><strong>French Lace</strong></td>\n              <td>Maximum airflow</td>\n              <td>Natural bleached knots</td>\n              <td>Hot summers, active gym wearers</td>\n            </tr>\n            <tr>\n              <td><strong>Mirage (Thin Skin)</strong></td>\n              <td>Low–Medium</td>\n              <td>Ultra-invisible V-loop</td>\n              <td>Slicked-back &amp; exposed hairlines</td>\n            </tr>\n            <tr>\n              <td><strong>Silk Base</strong></td>\n              <td>Medium</td>\n              <td>Scalp-like parting</td>\n              <td>Side/middle parts, higher density</td>\n            </tr>\n            <tr>\n              <td><strong>Monofilament</strong></td>\n              <td>High</td>\n              <td>Natural crown</td>\n              <td>Long-term durability (12+ months)</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h2>1. French Lace (Best for Indian Summers &amp; Gym)</h2>\n      <p>French lace is a soft, breathable woven mesh that lets air circulate freely and allows sweat to evaporate. When the front knots are professionally bleached, the mesh disappears into warm Indian skin tones.</p>\n\n      <h2>2. Mirage / Ultra-Thin Skin (Best for Exposed Hairlines)</h2>\n      <p>Mirage uses a razor-thin, transparent polyurethane membrane (0.03mm–0.06mm) with V-looped hair—meaning there are zero knots. It blends seamlessly like a second skin, making it ideal if you comb your hair straight back.</p>\n\n      <h2>3. Silk Base (Best for Realistic Scalp Parting)</h2>\n      <p>Silk base systems feature a hidden layer of silk underneath the top mesh so knots are 100% concealed. When you part your hair down the middle or side, observers see what looks like real scalp skin.</p>\n\n      <h2>4. Monofilament (Best for Everyday Durability)</h2>\n      <p>Monofilament bases are slightly stronger than delicate lace and often feature a smooth poly perimeter for easy <a href=\"hair-bonding-vs-hair-taping.html\">hair taping</a>. They routinely last 12 months or more with proper <a href=\"how-to-care-for-your-hair-system.html\">care</a>.</p>\n\n      <p>Explore all four base styles on our <a href=\"products.html\">Hair Systems &amp; Products page</a> or visit <a href=\"contact.html\">Doctor Comb Nirman Vihar</a> to compare them side by side.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Which hair patch base is best for Indian hot weather?</h3>\n      <p>French Lace or a Lace-Center Hybrid is the best choice for hot and humid Indian cities like Delhi because of its superior ventilation.</p>\n      <h3>Which base looks the most natural up close?</h3>\n      <p>Mirage Thin Skin (V-looped) and Silk Base offer the highest close-up realism—even under bright sunlight or HD cameras.</p>\n      <h3>How long does a Mirage thin skin hair patch last?</h3>\n      <p>Because the membrane is ultra-thin for realism, Mirage bases typically last 6 to 9 months, whereas French lace and Monofilament last 8 to 14 months.</p>\n    "
  },
  "undetectable-hairline": {
    "slug": "undetectable-hairline",
    "title": "How to Make Your Hair System 100% Undetectable Under Sunlight & HD Cameras",
    "seoTitle": "How to Make a Hair System Undetectable | Doctor Comb Delhi",
    "category": "Care & Styling",
    "date": "Nov 2026",
    "isoDate": "2026-11-29T10:00:00+05:30",
    "readTime": "5 min read",
    "img": "assets/images/what_is_hair_patching.jpg",
    "author": "Dr. Meera Sharma",
    "authorRole": "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi",
    "authorAvatar": "Dr",
    "keywords": [
      "undetectable hair system",
      "natural hairline hair patch",
      "bleached knots hair patch",
      "graduated hairline density",
      "invisible hair patch Delhi"
    ],
    "excerpt": "Discover the 4 secrets master stylists use—graduated density, bleached knots, undertone matching, and matte adhesives—for a 100% invisible hairline.",
    "takeaway": "An undetectable hairline depends on 4 things: graduated front density, bleached micro-knots, exact colour undertone matching, and zero-shine matte adhesives.",
    "proTip": "Avoid ordering overly thick 130%+ density all the way to the forehead—natural hairlines always start slightly softer and irregular in the first half-inch.",
    "sidebarImg": "assets/images/what_is_hair_patching.jpg",
    "sidebarCaption": "Graduated density and matte bonding create a hairline that passes even 4K close-up inspection.",
    "content": "\n      <h2>Why Some Hair Patches Look Fake—And How We Prevent It</h2>\n      <p>We have all seen poorly fitted wigs with a thick, straight \"wall of hair\" across the forehead or an unnatural plastic shine. At <a href=\"index.html\">Doctor Comb</a>, we fit systems for grooms, executives, and media professionals filmed on 4K cameras—where even a millimeter of error shows.</p>\n      <p>Making a hair system 100% undetectable comes down to four precise techniques.</p>\n\n      <h2>The 4 Golden Rules of an Undetectable Hairline</h2>\n      <ol>\n        <li><strong>Graduated Front Density:</strong> Natural hairlines are never a dense, straight line. We use 80%–90% lighter density in the first centimeter of the front rim, gradually building to full density behind it.</li>\n        <li><strong>Bleached Micro-Knots or V-Looping:</strong> On <a href=\"base-materials-guide.html\">French lace bases</a>, bleaching the tiny front knots removes dark dots so hairs appear to sprout directly from your skin pores.</li>\n        <li><strong>Exact Colour &amp; Grey Undertone Matching:</strong> Natural Indian hair is rarely jet-black (#1)—it is usually a soft off-black (#1B) or dark espresso (#2) with subtle warm undertones. Matching your exact shade prevents any colour mismatch against your sideburns.</li>\n        <li><strong>Matte, Zero-Shine Adhesives:</strong> Glossy glue reflects sunlight. We seal the front edge using matte-finish medical bonds and no-shine tapes so there is zero glare outdoors.</li>\n      </ol>\n\n      <h2>The Secret Final Step: Precision Temple Blending</h2>\n      <p>Even the best hair patch will look disconnected if the haircut isn't blended into your natural side and back hair. Our master stylists feather and texturize the transition zone so the system flows seamlessly into your own hair.</p>\n\n      <p>Want to see our natural hairline results in person? Book a private fitting at <a href=\"contact.html\">Doctor Comb Nirman Vihar, Delhi</a>.</p>\n\n      <h2>Frequently Asked Questions</h2>\n      <h3>Can people tell I'm wearing a hair patch in bright sunlight?</h3>\n      <p>No—when fitted with bleached knots, matte adhesive, and graduated density, the hairline blends naturally even in direct afternoon sunlight.</p>\n      <h3>What density should I choose for a natural look?</h3>\n      <p>For most men aged 25–45, a medium-light to medium density (95%–110%) looks the most realistic and age-appropriate.</p>\n      <h3>Can I style my hair upward or spiked at the front?</h3>\n      <p>Yes! With a Mirage thin-skin or bleached-knot French lace front, you can wear exposed, spiked, or swept-back hairstyles confidently.</p>\n    "
  }
};

/**
 * Fetch Live Articles from Sanity CMS
 */
async function loadSanityBlogs() {
  const query = encodeURIComponent(`*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    "img": mainImage.asset->url,
    "category": coalesce(categories[0]->title, "Guide"),
    "date": publishedAt,
    readTime,
    excerpt,
    takeaway,
    proTip,
    "sidebarImg": sidebarImage.asset->url,
    sidebarCaption,
    ctaKicker,
    ctaTitle,
    "author": coalesce(author->name, "Dr. Meera Sharma"),
    "authorRole": coalesce(author->role, "Hair Specialist"),
    body[]{
      ...,
      _type == "image" => {
        ...,
        "url": asset->url
      }
    }
  }`);

  const url = `https://${SANITY_CONFIG.projectId}.api.sanity.io/v${SANITY_CONFIG.apiVersion}/data/query/${SANITY_CONFIG.dataset}?query=${query}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.result && data.result.length > 0) {
      console.log(`[Sanity CMS] Loaded ${data.result.length} live articles from project ${SANITY_CONFIG.projectId}`);

      // Transform live Sanity posts into BLOG_ARTICLES
      const liveArticles = {};
      data.result.forEach(post => {
        const slug = post.slug || post._id;
        const formattedDate = post.date ? new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recent';

        liveArticles[slug] = {
          slug: slug,
          title: post.title,
          category: post.category || 'Guide',
          date: formattedDate,
          readTime: post.readTime || '5 min read',
          img: post.img || 'assets/images/blog_hero.jpg',
          author: post.author || 'Dr. Meera Sharma',
          authorRole: post.authorRole || 'Hair Specialist',
          authorAvatar: (post.author || 'Dr').slice(0, 2),
          excerpt: post.excerpt || (post.title + ' - Read the full guide.'),
          takeaway: post.takeaway || 'Instant, natural non-surgical hair restoration at Doctor Comb.',
          proTip: post.proTip || '',
          sidebarImg: post.sidebarImg || '',
          sidebarCaption: post.sidebarCaption || '',
          ctaKicker: post.ctaKicker || '',
          ctaTitle: post.ctaTitle || '',
          content: portableTextToHtml(post.body)
        };
      });

      // Update in-memory articles with live database articles
      BLOG_ARTICLES = liveArticles;

      // Refresh UI with live Sanity data
      renderDynamicBlogCards();
      renderHomepageBlogCards();
      initSingleBlogPostPage();
      if (typeof window.refreshMobileCarousels === 'function') {
        window.refreshMobileCarousels();
      }
    }
  } catch (err) {
    console.warn('[Sanity CMS] Fetch skipped (offline/CORS/no posts yet). Showing default curated articles.', err);
  }
}

/**
 * Converts Sanity's Portable Text block array to clean HTML
 */
function portableTextToHtml(blocks) {
  if (!blocks || !Array.isArray(blocks)) return '<p>Full story coming soon.</p>';
  let html = '';
  let listType = null;

  const closeList = () => {
    if (listType) {
      html += listType === 'number' ? '</ol>' : '</ul>';
      listType = null;
    }
  };

  blocks.forEach(block => {
    if (block._type === 'block') {
      const markDefs = Array.isArray(block.markDefs) ? block.markDefs : [];
      const text = (block.children || []).map(child => {
        let content = child.text || '';
        const marks = Array.isArray(child.marks) ? child.marks : [];
        if (marks.includes('strong')) content = `<strong>${content}</strong>`;
        if (marks.includes('em')) content = `<em>${content}</em>`;
        marks.forEach(markKey => {
          const def = markDefs.find(d => d._key === markKey);
          if (def && def._type === 'link' && def.href) {
            const isExternal = /^https?:\/\//i.test(def.href) && !def.href.includes('doctorcombwebsite.vercel.app');
            const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            content = `<a href="${def.href.replace(/"/g, '&quot;')}"${attrs}>${content}</a>`;
          }
        });
        return content;
      }).join('');

      if (block.listItem) {
        const nextList = block.listItem === 'number' ? 'number' : 'bullet';
        if (listType !== nextList) {
          closeList();
          listType = nextList;
          html += nextList === 'number' ? '<ol>' : '<ul>';
        }
        html += `<li>${text}</li>`;
        return;
      }

      closeList();
      if (block.style === 'h2') html += `<h2>${text}</h2>`;
      else if (block.style === 'h3') html += `<h3>${text}</h3>`;
      else if (block.style === 'blockquote') {
        html += `<div class="guide-pullquote"><span class="guide-quote-icon">&ldquo;</span><p class="guide-quote-text">${text}</p><span class="guide-quote-attribution">DOCTOR COMB</span></div>`;
      } else {
        html += `<p>${text}</p>`;
      }
      return;
    }

    closeList();
    if (block._type === 'pullQuote' && block.quote) {
      html += `<div class="guide-pullquote"><span class="guide-quote-icon">&ldquo;</span><p class="guide-quote-text">${block.quote}</p><span class="guide-quote-attribution">${block.attribution || 'DOCTOR COMB'}</span></div>`;
    } else if (block._type === 'comparisonTable' && Array.isArray(block.headers)) {
      const ths = block.headers.map(h => `<th>${h}</th>`).join('');
      const trs = (block.rows || []).map(r => {
        const tds = (r.cells || []).map((c, idx) => idx === 0 ? `<td><strong>${c}</strong></td>` : `<td>${c}</td>`).join('');
        return `<tr>${tds}</tr>`;
      }).join('');
      html += `<div class="guide-table-wrap"><table class="guide-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    } else if (block._type === 'image' && block.url) {
      const caption = block.caption ? `<figcaption>${block.caption}</figcaption>` : '';
      html += `<figure class="guide-inline-figure"><img src="${block.url}" alt="${block.alt || ''}" loading="lazy">${caption}</figure>`;
    }
  });

  closeList();
  return html;
}

/**
 * Re-render blog grid on blogs.html or index.html with live Sanity articles
 */
function renderDynamicBlogCards() {
  const container = document.getElementById('blogGridContainer');
  if (!container) return;

  const articleKeys = Object.keys(BLOG_ARTICLES);
  if (!articleKeys.length) return;
  container.innerHTML = articleKeys.map(key => {
    const item = BLOG_ARTICLES[key];
    const rawCat = (item.category || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    let normCat = 'guides';
    if (rawCat.includes('solut') || rawCat.includes('bond') || rawCat.includes('patch')) normCat = 'hair-solutions';
    else if (rawCat.includes('care') || rawCat.includes('style') || rawCat.includes('mainten')) normCat = 'care-tips';
    else normCat = 'guides';

    return `
      <a href="${item.slug}.html" class="editorial-blog-card" data-category="${normCat}">
        <div class="editorial-card-media">
          <img src="${item.img}" alt="${item.title}" class="editorial-card-img" loading="lazy">
        </div>
        <div class="editorial-card-body">
          <span class="editorial-card-tag">${item.category}</span>
          <h2 class="editorial-card-title">${item.title}</h2>
          <p class="editorial-card-excerpt">${item.excerpt}</p>
          <span class="editorial-card-link">READ MORE →</span>
        </div>
      </a>
    `;
  }).join('');

  // Re-bind filters
  initBlogSystem();
}

/**
 * Render top 3 latest articles on homepage (index.html)
 */
function renderHomepageBlogCards() {
  const container = document.getElementById('homeBlogGrid');
  if (!container) return;

  const articleKeys = Object.keys(BLOG_ARTICLES).slice(0, 3);
  if (!articleKeys.length) return;

  container.innerHTML = articleKeys.map(key => {
    const item = BLOG_ARTICLES[key];
    const linkHref = `${item.slug}.html`;
    return `
      <a href="${linkHref}" class="blog-card">
        <div class="blog-card-media">
          <img src="${item.img || 'assets/images/blog_hero.jpg'}" alt="${item.title}" class="blog-card-img" loading="lazy">
        </div>
        <div class="blog-card-body">
          <h3 class="blog-card-title">${item.title}</h3>
          <p class="blog-card-excerpt">${item.excerpt || ''}</p>
          <div class="blog-card-footer">
            <span class="blog-read-btn">Read Article →</span>
          </div>
        </div>
      </a>
    `;
  }).join('');
}


function initBlogSystem() {
  const filterPills = document.querySelectorAll('#categoryFilterPills .blog-tab-btn, #categoryFilterPills .category-pill');
  if (!filterPills.length) return;

  filterPills.forEach(pill => {
    // Avoid double-binding listeners
    if (pill._filterBound) return;
    pill._filterBound = true;

    pill.addEventListener('click', (e) => {
      e.preventDefault();
      filterPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      const selectedCat = pill.getAttribute('data-category');
      applyBlogFilters(selectedCat);
    });
  });

  const searchInput = document.getElementById('blogSearchInput');
  if (searchInput && !searchInput._searchBound) {
    searchInput._searchBound = true;
    searchInput.addEventListener('input', (e) => {
      const activePill = document.querySelector('#categoryFilterPills .active');
      const activeCat = activePill ? activePill.getAttribute('data-category') : 'all';
      applyBlogFilters(activeCat, e.target.value);
    });
  }

  function applyBlogFilters(category, searchQuery) {
    const cards = document.querySelectorAll('#blogGridContainer .editorial-blog-card, #blogGridContainer .blog-card');
    const query = searchQuery ? searchQuery.trim().toLowerCase() : (searchInput ? searchInput.value.trim().toLowerCase() : '');
    const normSelected = (category || 'all').toLowerCase().replace(/[^a-z0-9]/g, '');

    cards.forEach(card => {
      const cardCat = card.getAttribute('data-category') || '';
      const normCardCat = cardCat.toLowerCase().replace(/[^a-z0-9]/g, '');
      const title = (card.querySelector('.editorial-card-title, .blog-card-title')?.textContent || '').toLowerCase();
      const excerpt = (card.querySelector('.editorial-card-excerpt, .blog-card-excerpt')?.textContent || '').toLowerCase();

      let matchesCat = (normSelected === 'all');
      if (!matchesCat) {
        if (normSelected.includes('solut')) {
          matchesCat = normCardCat.includes('solut');
        } else if (normSelected.includes('care')) {
          matchesCat = normCardCat.includes('care');
        } else if (normSelected.includes('guide')) {
          matchesCat = normCardCat.includes('guide');
        } else {
          matchesCat = (normCardCat === normSelected);
        }
      }

      const matchesSearch = !query || title.includes(query) || excerpt.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBlogModal();
    }
  });
}

/* --------------------------------------------------------------------------
   9. Single Blog Post Inner Page Renderer (blog-post.html?slug=...)
   -------------------------------------------------------------------------- */
function initSingleBlogPostPage() {
  const mainTitleEl = document.getElementById('postMainTitle');
  if (!mainTitleEl) return; // Not on the inner post page

  const params = new URLSearchParams(window.location.search);
  let requestedSlug = params.get('slug');

  if (!requestedSlug) {
    const pathSlug = window.location.pathname
      .split('/')
      .pop()
      .replace(/\.html$/, '')
      .trim();
    if (pathSlug && !['blog-post', 'blogs', 'index', ''].includes(pathSlug)) {
      requestedSlug = pathSlug;
    }
  }

  if (!requestedSlug) requestedSlug = 'hair-patch-delhi-guide';

  const article = BLOG_ARTICLES[requestedSlug] || BLOG_ARTICLES['hair-patch-delhi-guide'];
  if (!article) return;

  // Update Page Metadata & Headings
  document.title = `${article.title} | Doctor Comb Hair Journal`;
  const metaDesc = document.getElementById('postMetaDesc');
  if (metaDesc) metaDesc.setAttribute('content', article.excerpt);

  const breadcrumbEl = document.getElementById('breadcrumbPostTitle');
  if (breadcrumbEl) breadcrumbEl.textContent = article.title;

  mainTitleEl.textContent = article.title;

  const categoryBadge = document.getElementById('postCategoryBadge');
  if (categoryBadge) categoryBadge.textContent = article.category;

  const dateEl = document.getElementById('postDate');
  if (dateEl) dateEl.textContent = article.date;

  const readTimeEl = document.getElementById('postReadTime');
  if (readTimeEl) readTimeEl.textContent = '• ' + article.readTime;

  // Author details
  const authorName = document.getElementById('authorName');
  if (authorName) authorName.textContent = article.author;

  const authorRole = document.getElementById('authorRole');
  if (authorRole) authorRole.textContent = article.authorRole;

  const authorAvatar = document.getElementById('authorAvatar');
  if (authorAvatar) authorAvatar.textContent = article.authorAvatar;

  const bioAvatar = document.getElementById('bioAvatar');
  if (bioAvatar) bioAvatar.textContent = article.authorAvatar;

  const bioName = document.getElementById('bioName');
  if (bioName) bioName.textContent = article.author;

  // Hero Image
  const featuredImg = document.getElementById('postFeaturedImg');
  if (featuredImg) {
    featuredImg.src = article.img;
    featuredImg.alt = article.title;
    // 227px card thumbnails look blurry stretched to hero size; hide until a real hero exists.
    if (/blog_card_/.test(article.img)) featuredImg.closest('.blog-featured-media')?.remove();
  }

  // Key Takeaway & Prose Body
  const takeawayText = document.getElementById('postTakeawayText');
  if (takeawayText) takeawayText.textContent = article.takeaway;

  const proseBody = document.getElementById('postBodyProse');
  if (proseBody) {
    proseBody.innerHTML = article.content;
    buildGuideTableOfContents(proseBody);
  }

  // Optional Right Sidebar Media Card
  const mediaCard = document.getElementById('guideMediaCard');
  const mediaImg = document.getElementById('guideMediaImg');
  const mediaCaption = document.getElementById('guideMediaCaption');
  if (mediaCard && mediaImg) {
    if (article.sidebarImg) {
      mediaImg.src = article.sidebarImg;
      mediaImg.alt = article.sidebarCaption || article.title;
      if (mediaCaption) mediaCaption.textContent = article.sidebarCaption || '';
      mediaCard.style.display = 'block';
    } else {
      mediaCard.style.display = 'none';
    }
  }

  // Right Sidebar Pro Tip Card
  const proTipCard = document.getElementById('guideProTipCard');
  const proTipBody = document.getElementById('guideProTipBody');
  if (proTipCard && proTipBody) {
    proTipBody.textContent = article.proTip || 'Always choose 100% Remy human hair with a breathable base matched to your scalp type and daily activity.';
    proTipCard.style.display = 'block';
  }

  // Optional Pre-Footer CTA Overrides
  const ctaKicker = document.getElementById('guideCtaKicker');
  if (ctaKicker && article.ctaKicker) ctaKicker.textContent = article.ctaKicker;
  const ctaTitle = document.getElementById('guideCtaTitle');
  if (ctaTitle && article.ctaTitle) ctaTitle.textContent = article.ctaTitle;

  // Populate Related Articles Grid (3-Card Showcase)
  const relatedGrid = document.getElementById('relatedPostsGrid');
  if (relatedGrid) {
    const relatedKeys = Object.keys(BLOG_ARTICLES)
      .filter(key => key !== requestedSlug)
      .slice(0, 3);

    relatedGrid.innerHTML = relatedKeys.map(key => {
      const item = BLOG_ARTICLES[key];
      return `
        <a href="blog-post.html?slug=${item.slug}" class="guide-related-card">
          <div class="guide-related-thumb-wrap">
            <img src="${item.img}" alt="${item.title}" class="guide-related-thumb" loading="lazy" decoding="async">
          </div>
          <div class="guide-related-body">
            <div>
              <span class="guide-related-category">${item.category}</span>
              <h4 class="guide-related-heading">${item.title}</h4>
            </div>
            <div class="guide-related-footer">
              <span>${item.readTime || '5 MIN READ'}</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }
}

function buildGuideTableOfContents(proseEl) {
  const tocBox = document.getElementById('guideTocBox');
  const tocNav = document.getElementById('guideTocNav');
  if (!tocNav || !proseEl) return;

  const headings = Array.from(proseEl.querySelectorAll('h2'));
  if (!headings.length) {
    if (tocBox) tocBox.style.display = 'none';
    return;
  }
  if (tocBox) tocBox.style.display = 'block';

  tocNav.innerHTML = headings.map((h2, i) => {
    const id = h2.id || `sec-${i + 1}`;
    h2.id = id;
    const num = String(i + 1).padStart(2, '0');
    return `
      <a href="#${id}" class="guide-toc-link${i === 0 ? ' active' : ''}" data-toc-target="${id}">
        <span class="guide-toc-num">${num}</span>
        <span>${h2.textContent}</span>
      </a>
    `;
  }).join('');

  const links = Array.from(tocNav.querySelectorAll('.guide-toc-link'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.dataset.tocTarget === entry.target.id));
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });

    headings.forEach(h2 => observer.observe(h2));
  }
}

function initGuideTocScrollSpy() {
  const tocNav = document.getElementById('guideTocNav');
  const proseEl = document.querySelector('.guide-prose');
  if (!tocNav || !proseEl) return;
  const links = Array.from(tocNav.querySelectorAll('.guide-toc-link'));
  const headings = Array.from(proseEl.querySelectorAll('h2[id]'));
  if (!links.length || !headings.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.tocTarget === entry.target.id));
      }
    });
  }, { rootMargin: '-20% 0px -65% 0px' });

  headings.forEach(h2 => observer.observe(h2));
}

function handleSharePost(type) {
  const currentUrl = window.location.href;
  const currentTitle = document.title;

  if (type === 'whatsapp') {
    const text = encodeURIComponent(`Read this helpful guide on hair replacement: "${currentTitle}" - ${currentUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  } else if (type === 'copy') {
    navigator.clipboard.writeText(currentUrl).then(() => {
      const copyTextSpan = document.getElementById('copyLinkText');
      if (copyTextSpan) {
        copyTextSpan.textContent = 'Link Copied! ✓';
        setTimeout(() => {
          copyTextSpan.textContent = 'Copy Link';
        }, 2500);
      }
    }).catch(() => {
      prompt('Copy this link:', currentUrl);
    });
  }
}

function openBlogArticle(key) {
  // Direct navigation to the dedicated inner page
  window.location.href = `blog-post.html?slug=${encodeURIComponent(key)}`;
}

function closeBlogModal() {
  const modal = document.getElementById('blogReaderModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

window.openBlogArticle = openBlogArticle;
window.closeBlogModal = closeBlogModal;
window.handleSharePost = handleSharePost;

/* --------------------------------------------------------------------------
   Instagram Reels Showcase Logic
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
      img: 'assets/images/insta_reel_main.jpg',
      caption: 'Real hair. Real confidence. 100% natural undetectable hairline in under 60 mins. 💈✨',
      audio: 'Original Audio • Doctor Comb',
      likes: 1842,
      comments: 128
    },
    {
      img: 'assets/images/insta_reel_consult.jpg',
      caption: 'Behind the scenes: Finding the perfect base match for every client with our senior specialist. ✂️🔥',
      audio: 'Original Audio • Behind The Chairs',
      likes: 2410,
      comments: 215
    },
    {
      img: 'assets/images/insta_reel_after.jpg',
      caption: 'Crown covered, look natural. 60-minute non-surgical transformation in Delhi NCR. Walk in bald, walk out confident. 💈',
      audio: 'Original Audio • Transformation Day',
      likes: 3195,
      comments: 342
    }
  ];

  let currentReelIndex = 0;
  let isLiked = false;
  let autoTimer = null;

  function setReel(index) {
    if (index < 0 || index >= reelsData.length) return;
    currentReelIndex = index;
    const data = reelsData[index];

    // Reset like state for new reel
    isLiked = false;
    if (reelLikeBtn) reelLikeBtn.classList.remove('liked');

    // Smooth image transition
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

    // Reset and replay progress animation
    if (reelProgressFill) {
      reelProgressFill.style.animation = 'none';
      void reelProgressFill.offsetWidth; // trigger reflow
      reelProgressFill.style.animation = 'reelProgressRun 7s linear infinite';
    }

    // Update active pill
    selectorPills.forEach((pill, idx) => {
      const active = idx === index;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  // Handle Selector Pills
  selectorPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = parseInt(pill.getAttribute('data-reel'), 10);
      if (!isNaN(idx)) {
        setReel(idx);
        startAutoRotation();
      }
    });
  });

  // Handle Like Interaction
  function triggerLike() {
    isLiked = !isLiked;
    const baseLikes = reelsData[currentReelIndex].likes;
    const displayLikes = isLiked ? baseLikes + 1 : baseLikes;

    if (reelLikeCount) reelLikeCount.textContent = displayLikes.toLocaleString();
    if (reelLikeBtn) reelLikeBtn.classList.toggle('liked', isLiked);

    if (isLiked && reelHeartPop) {
      reelHeartPop.classList.remove('active');
      void reelHeartPop.offsetWidth;
      reelHeartPop.classList.add('active');
      setTimeout(() => {
        reelHeartPop.classList.remove('active');
      }, 700);
    }
  }

  if (reelLikeBtn) {
    reelLikeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLike();
    });
  }

  // Double tap or click on media to like
  let lastTap = 0;
  if (reelMedia) {
    reelMedia.addEventListener('click', () => {
      const now = Date.now();
      if (now - lastTap < 350) {
        if (!isLiked) triggerLike();
      }
      lastTap = now;
    });
  }

  // Auto rotation
  function startAutoRotation() {
    stopAutoRotation();
    autoTimer = setInterval(() => {
      const nextIdx = (currentReelIndex + 1) % reelsData.length;
      setReel(nextIdx);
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

  startAutoRotation();
}

/* --------------------------------------------------------------------------
   Mobile Scroll-Snap Carousel Dots & Touch Sync
   -------------------------------------------------------------------------- */
function initMobileCarousels() {
  const carouselSpecs = [
    { selector: '.what-is-grid', itemSelector: '.what-is-card', label: 'Hair options' },
    { selector: '.how-it-works-grid', itemSelector: '.how-it-works-card', label: 'How it works steps' },
    { selector: '.everyday-life-grid', itemSelector: '.everyday-life-card', label: 'Everyday life features' },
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

    const dotsNav = existingDots || document.createElement('div');
    dotsNav.className = 'mobile-carousel-dots';
    dotsNav.setAttribute('role', 'tablist');
    dotsNav.setAttribute('aria-label', label);
    dotsNav.innerHTML = '';

    const dots = items.map((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-carousel-dot' + (index === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `${label} slide ${index + 1} of ${items.length}`);
      btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const targetLeft = item.offsetLeft - padLeft;
        track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      });
      dotsNav.appendChild(btn);
      return btn;
    });

    if (!existingDots) {
      track.insertAdjacentElement('afterend', dotsNav);
    }

    function updateActiveDot() {
      const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const maxScroll = track.scrollWidth - track.clientWidth;
      let activeIdx = 0;

      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
        activeIdx = items.length - 1;
      } else {
        let bestDist = Infinity;
        const currentPos = track.scrollLeft + padLeft;
        items.forEach((item, idx) => {
          const dist = Math.abs(item.offsetLeft - currentPos);
          if (dist < bestDist) {
            bestDist = dist;
            activeIdx = idx;
          }
        });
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

    track._updateCarouselDots = updateActiveDot;
    updateActiveDot();
  }

  function refreshAll() {
    carouselSpecs.forEach((spec) => {
      document.querySelectorAll(spec.selector).forEach((track) => {
        setupCarousel(track, spec.itemSelector, spec.label);
      });
    });
  }

  window.refreshMobileCarousels = refreshAll;
  refreshAll();

  // Keep dots synced on orientation/viewport resize
  if (!window._carouselResizeBound) {
    window._carouselResizeBound = true;
    window.addEventListener('resize', () => {
      document.querySelectorAll('.mobile-carousel-dots').forEach((nav) => {
        const prev = nav.previousElementSibling;
        if (prev && typeof prev._updateCarouselDots === 'function') {
          prev._updateCarouselDots();
        }
      });
    }, { passive: true });
  }
}



