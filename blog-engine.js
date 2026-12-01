/**
 * Doctor Comb - Sanity CMS & Editorial Blog Engine
 * Loaded on index, blogs, and article pages to keep product/service/contact pages lean.
 */
function optimizeBlogImgUrl(url, width) {
  if (!url) return 'assets/images/opt/blog_hero-540w.webp';
  if (url.indexOf('cdn.sanity.io/images/') !== -1) {
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    return url + sep + 'auto=format&w=' + (width || 640) + '&q=75&fit=max';
  }
  var m = url.match(/^assets\/images\/(blog_card_[^.]+)\.(jpg|jpeg|png)$/i);
  if (m) return 'assets/images/opt/' + m[1] + '.webp';
  var m2 = url.match(/^assets\/images\/(blog_hero|blog_consultation|blog_lifestyle|blog_styling_care|before_after|clinic_interior|lifestyle_water|what_is_hair_patching)\.(jpg|jpeg|png)$/i);
  if (m2) return 'assets/images/opt/' + m2[1] + '-' + (width >= 720 ? '960w' : '540w') + '.webp';
  var m3 = url.match(/^assets\/images\/(product_lace|service_bonding|service_taping)\.(jpg|webp)$/i);
  if (m3) return 'assets/images/opt/' + m3[1] + '-' + (width >= 720 ? '720w' : '480w') + '.webp';
  return url;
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
let BLOG_ARTICLES = window.BLOG_ARTICLES || {};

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

      // Refresh UI only if live Sanity data differs from pre-rendered DOM
      const blogGrid = document.getElementById('blogGridContainer');
      if (blogGrid) {
        const renderedSlugs = Array.from(blogGrid.querySelectorAll('a[href]')).map(a => a.getAttribute('href').replace(/\.html$/, ''));
        const liveKeys = Object.keys(BLOG_ARTICLES);
        if (renderedSlugs.join('|') !== liveKeys.join('|')) {
          renderDynamicBlogCards();
        }
      }

      const homeGrid = document.getElementById('homeBlogGrid');
      if (homeGrid) {
        const renderedHome = Array.from(homeGrid.querySelectorAll('a[href]')).map(a => a.getAttribute('href').replace(/\.html$/, ''));
        const top3 = Object.keys(BLOG_ARTICLES).slice(0, 3);
        if (renderedHome.join('|') !== top3.join('|')) {
          renderHomepageBlogCards();
        }
      }

      if (document.getElementById('postMainTitle')) {
        initSingleBlogPostPage();
      }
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
      html += `<figure class="guide-inline-figure"><img src="${optimizeBlogImgUrl(block.url, 900)}" alt="${block.alt || ''}" loading="lazy" decoding="async">${caption}</figure>`;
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
          <img src="${optimizeBlogImgUrl(item.img, 600)}" alt="${item.title}" class="editorial-card-img" width="600" height="360" loading="lazy" decoding="async">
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
          <img src="${optimizeBlogImgUrl(item.img || 'assets/images/blog_hero.jpg', 540)}" alt="${item.title}" class="blog-card-img" width="540" height="338" loading="lazy" decoding="async">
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
    // 227px card thumbnails look blurry stretched to hero size; hide until a real hero exists.
    if (/blog_card_/.test(article.img)) {
      featuredImg.closest('.blog-featured-media')?.remove();
    } else {
      featuredImg.src = optimizeBlogImgUrl(article.img, 960);
      featuredImg.alt = article.title;
    }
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
      mediaImg.src = optimizeBlogImgUrl(article.sidebarImg, 480);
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
        <a href="${item.slug}.html" class="guide-related-card">
          <div class="guide-related-thumb-wrap">
            <img src="${optimizeBlogImgUrl(item.img, 480)}" alt="${item.title}" class="guide-related-thumb" width="480" height="270" loading="lazy" decoding="async">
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


document.addEventListener('DOMContentLoaded', () => {
  initBlogSystem();
  initSingleBlogPostPage();
  initGuideTocScrollSpy();

  const runSanity = () => {
    if (document.getElementById('homeBlogGrid') || document.getElementById('blogGridContainer') || document.getElementById('postMainTitle')) {
      loadSanityBlogs();
    }
  };

  if (document.getElementById('postMainTitle')) {
    runSanity();
  } else if ('requestIdleCallback' in window) {
    requestIdleCallback(runSanity, { timeout: 2500 });
  } else {
    setTimeout(runSanity, 1200);
  }
});
