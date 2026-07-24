/* ═══════════════════════════════════════════
   Balance Gym — Main JS v2.1
   Loading · Navigation · Animations · WhatsApp
═══════════════════════════════════════════ */

/* ── WhatsApp Config ── */
const WA_NUMBER = '201023611198';

/* ── Loading Screen ── */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const hide = () => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 500);
  };

  if (document.readyState === 'complete') {
    setTimeout(hide, 600);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 600));
  }
}

/* ── Header Scroll Behavior ── */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTop');
  if (!header) return;

  let ticking = false;

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 10;
        header.classList.toggle('is-scrolled', scrolled);
        if (scrollTopBtn) scrollTopBtn.classList.toggle('is-visible', window.scrollY > 400);
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile Navigation ── */
function initMobileNav() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('siteNav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on nav link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ── Active Nav on Scroll ── */
function initNavHighlight() {
  const sections = document.querySelectorAll('[data-section]');
  const navLinks = document.querySelectorAll('.site-nav a[data-nav]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'is-active',
            link.dataset.nav === entry.target.dataset.section
          );
        });
      }
    });
  }, { threshold: 0.2, rootMargin: '-64px 0px 0px 0px' });

  sections.forEach(section => observer.observe(section));
}

/* ── Scroll-To-Top Button ── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  // Scroll is handled in initHeader for performance (single scroll listener)
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Reveal on Scroll (Intersection Observer) ── */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
}

/* ── Animated Count-Up for Stats ── */
function initCountUp() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent.trim();
      const numMatch = text.match(/[\d.]+/);
      if (!numMatch) return;

      const target = parseFloat(numMatch[0]);
      const suffix = text.replace(/[\d.]+/, '');
      const isDecimal = text.includes('.');
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = (isDecimal ? current.toFixed(0) : Math.round(current)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

/* ── Toast Notification ── */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="#22C55E" style="flex-shrink:0" aria-hidden="true">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* ── Format Price (English locale) ── */
function formatPrice(value) {
  return Number(value).toLocaleString('en-US');
}

/* ── Build WhatsApp Order URL ── */
function buildWaOrderUrl(productName, size, price) {
  const msg = `أهلا، مهتم بتوريد:%0A%0Aالمنتج: ${encodeURIComponent(productName)}%0Aالحجم: ${size} حصة%0Aالسعر: ${formatPrice(price)} ج.م%0A%0Aمن فضلك أسعدني ببيانات التوصيل ❤️`;
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

/* ── Quick View Modal Logic ── */
let currentQuickViewSize = 40;

function openQuickView(id) {
  const overlay = document.getElementById('quickViewOverlay');
  const body = document.getElementById('quickViewBody');
  const p = typeof PRODUCTS !== 'undefined' ? PRODUCTS[id] : null;
  if (!overlay || !body || !p) return;

  currentQuickViewSize = 40;

  function renderModalContent() {
    const price = p.prices[currentQuickViewSize];
    const oldPrice = Math.round(price * 1.18);
    const waUrl = buildWaOrderUrl(p.name, currentQuickViewSize, price);

    body.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="quickview-details">
          <span class="quickview-brand">${p.brand}</span>
          <h2 class="quickview-title">${p.name}</h2>
          <div class="quickview-flavor">🍫 Flavor: <span>${p.flavor}</span></div>
          <p class="quickview-desc">${p.desc}</p>
          <div class="quickview-specs">
            ${p.specs.map(s => `<span class="quickview-spec-chip">${s}</span>`).join('')}
          </div>
          <div class="quickview-sizes">
            <span style="font-size:0.85rem;font-weight:700;color:var(--text-white)">Size:</span>
            <button type="button" class="quickview-size-btn ${currentQuickViewSize === 40 ? 'is-active' : ''}" onclick="updateQuickViewSize('${id}', 40)">40 Servings</button>
            <button type="button" class="quickview-size-btn ${currentQuickViewSize === 80 ? 'is-active' : ''}" onclick="updateQuickViewSize('${id}', 80)">80 Servings</button>
          </div>
          <div class="quickview-pricing">
            <span class="quickview-price-current">${formatPrice(price)} <small style="font-size:0.8rem">EGP</small></span>
            <span class="quickview-price-old">${formatPrice(oldPrice)} EGP</span>
          </div>
          <div class="quickview-actions">
            <button type="button" class="btn btn-primary" onclick="addToCart('${p.id}', ${currentQuickViewSize}); showToast('Added to cart! 🛒'); closeQuickView();" style="flex:1">
              Add to Cart 🛒
            </button>
            <a href="${waUrl}" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer" style="flex:1">
              WhatsApp Order
            </a>
          </div>
        </div>
      </div>
    `;
  }

  window.updateQuickViewSize = (pid, size) => {
    currentQuickViewSize = size;
    renderModalContent();
  };

  renderModalContent();
  overlay.classList.add('is-active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const overlay = document.getElementById('quickViewOverlay');
  if (overlay) overlay.classList.remove('is-active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeQuickView();
});

/* ── Render Product Card (Clean Name + Price Only with Quick View) ── */
function renderProductCard(id, index = 0) {
  const p = PRODUCTS[id];
  if (!p) return '';

  const currentPrice = p.prices[40];
  const oldPrice = Math.round(currentPrice * 1.18); // ~15% discount display
  const discountPct = 15;
  const delayMs = (index % 4) * 80; // Fast staggered delay

  const catName = p.category === 'protein' ? 'Protein' : 'Creatine';
  const waUrl = buildWaOrderUrl(p.name, 40, currentPrice);

  return `
    <div class="product-card reveal" data-id="${p.id}" style="transition-delay: ${delayMs}ms;" onclick="window.location.href='product.html?id=${p.id}'">
      <div class="product-card-top-badges">
        <span class="badge-sale">Sale -${discountPct}%</span>
        <button type="button" class="badge-cat" onclick="event.stopPropagation(); openQuickView('${p.id}')" title="Quick View" style="cursor:pointer;pointer-events:auto">👁️ Quick View</button>
      </div>

      <div class="product-card-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" />
      </div>

      <div class="product-card-body">
        <h3 class="product-card-title">${p.name}</h3>

        <div class="product-card-pricing">
          <div class="price-row">
            <span class="price-current">${formatPrice(currentPrice)} <small>EGP</small></span>
            <span class="price-old">${formatPrice(oldPrice)} EGP</span>
          </div>
        </div>

        <div class="product-card-actions" onclick="event.stopPropagation()">
          <button type="button" class="btn-card-quickview" onclick="event.stopPropagation(); openQuickView('${p.id}');" title="Quick View">
            👁️
          </button>
          <button type="button" class="btn-card-cart" onclick="addToCart('${p.id}', 40); showToast('Added to cart! 🛒');">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            Add to Cart
          </button>
          <a href="${waUrl}" class="btn-card-wa" target="_blank" rel="noopener noreferrer" title="Order on WhatsApp">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>`;
}

/* ── Live Search & Category Filter ── */
function initStoreSearchAndFilter() {
  const searchInput = document.getElementById('searchInput');
  const filterPills = document.querySelectorAll('.filter-pill');
  if (!searchInput && !filterPills.length) return;

  let currentCategory = 'all';

  const applyFilters = () => {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    const allCards = document.querySelectorAll('.product-card');

    allCards.forEach(card => {
      const id = card.dataset.id;
      const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS[id] : null;
      if (!product) return;

      const matchesCategory =
        currentCategory === 'all' ||
        (currentCategory === 'bestsellers' && (id === 'scitec-whey' || id === 'on-gold-chocolate' || id === 'crea-power' || id === 'on-creatine')) ||
        product.category === currentCategory;

      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.flavor.toLowerCase().includes(query);

      if (matchesCategory && matchesQuery) {
        card.style.display = '';
        card.classList.add('is-visible');
      } else {
        card.style.display = 'none';
      }
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      currentCategory = pill.dataset.filter || 'all';
      applyFilters();
    });
  });
}

/* ── Calories & TDEE Calculator ── */
function initCaloriesCalculator() {
  const container = document.getElementById('calculator');
  if (!container) return;

  const ageInput = document.getElementById('calcAge');
  const weightInput = document.getElementById('calcWeight');
  const heightInput = document.getElementById('calcHeight');
  const genderBtns = container.querySelectorAll('.gender-btn');
  const goalBtns = container.querySelectorAll('.goal-btn');
  const activityBtns = container.querySelectorAll('.activity-btn');
  const submitBtn = document.getElementById('calcSubmitBtn');

  let selectedGender = 'male';
  let selectedGoal = 'gain';
  let selectedAct = 1.375;

  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedGender = btn.dataset.gender || 'male';
      calculateTDEE();
    });
  });

  goalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goalBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedGoal = btn.dataset.goal || 'gain';
      calculateTDEE();
    });
  });

  activityBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activityBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedAct = parseFloat(btn.dataset.act) || 1.375;
      calculateTDEE();
    });
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', calculateTDEE);
  }

  function calculateTDEE() {
    const age = parseInt(ageInput ? ageInput.value : 25, 10) || 25;
    const weight = parseFloat(weightInput ? weightInput.value : 78) || 78;
    const height = parseFloat(heightInput ? heightInput.value : 175) || 175;

    // Mifflin-St Jeor Equation
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr += (selectedGender === 'male') ? 5 : -161;

    let tdee = Math.round(bmr * selectedAct);

    // Goal Adjustments
    let targetCalories = tdee;
    if (selectedGoal === 'gain') {
      targetCalories = tdee + 450; // Surplus for weight & muscle gain
    } else if (selectedGoal === 'loss') {
      targetCalories = tdee - 500; // Deficit for fat loss
    }

    // Macro splits
    const proteinGrams = Math.round(weight * 2.2); // ~2.2g per kg
    const proteinCals = proteinGrams * 4;
    
    const fatCals = Math.round(targetCalories * 0.25); // 25% fats
    const fatGrams = Math.round(fatCals / 9);

    const carbsCals = Math.max(0, targetCalories - proteinCals - fatCals);
    const carbsGrams = Math.round(carbsCals / 4);

    // Percentages
    const pPct = Math.round((proteinCals / targetCalories) * 100);
    const cPct = Math.round((carbsCals / targetCalories) * 100);
    const fPct = Math.round((fatCals / targetCalories) * 100);

    // Update UI elements
    const resTdeeNum = document.getElementById('resTdeeNum');
    const resBmrNum = document.getElementById('resBmrNum');
    const resProteinVal = document.getElementById('resProteinVal');
    const resCarbsVal = document.getElementById('resCarbsVal');
    const resFatsVal = document.getElementById('resFatsVal');
    const barProtein = document.getElementById('barProtein');
    const barCarbs = document.getElementById('barCarbs');
    const barFats = document.getElementById('barFats');

    if (resTdeeNum) resTdeeNum.textContent = Number(targetCalories).toLocaleString('en-US');
    if (resBmrNum) resBmrNum.textContent = Number(Math.round(bmr)).toLocaleString('en-US');

    if (resProteinVal) resProteinVal.textContent = `${proteinGrams}g (${pPct}%)`;
    if (resCarbsVal) resCarbsVal.textContent = `${carbsGrams}g (${cPct}%)`;
    if (resFatsVal) resFatsVal.textContent = `${fatGrams}g (${fPct}%)`;

    if (barProtein) barProtein.style.width = `${Math.min(100, pPct)}%`;
    if (barCarbs) barCarbs.style.width = `${Math.min(100, cPct)}%`;
    if (barFats) barFats.style.width = `${Math.min(100, fPct)}%`;

    // Render Recommended Stack
    renderRecommendedStack(selectedGoal);
  }

  function renderRecommendedStack(goal) {
    const grid = document.getElementById('recommendedProductsGrid');
    if (!grid) return;

    let recIds = [];
    if (goal === 'gain') {
      // Weight & Muscle gain: Whey Protein + Creatine
      recIds = ['scitec-whey', 'prot3in-fusion', 'crea-power', 'red-rex'];
    } else if (goal === 'loss') {
      // Fat loss / Cutting: Clear Whey Isolate + NutraBio Isolate + Pure Creatine
      recIds = ['stance-clear', 'nutrabio-isolate', 'on-creatine', 'notion-creatine'];
    } else {
      // Maintain: Gold Standard Whey + Creapure
      recIds = ['on-gold-chocolate', 'sandhus-creatine'];
    }

    grid.innerHTML = recIds.map((id, idx) => renderProductCard(id, idx)).join('');
    
    // Ensure recommended cards reveal smoothly
    setTimeout(() => {
      grid.querySelectorAll('.product-card').forEach(card => {
        card.classList.add('is-visible');
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
    }, 50);
  }

  // Initial calculation
  calculateTDEE();
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initHeader();
  initMobileNav();
  initNavHighlight();
  initScrollTop();
  initReveal();
  initCountUp();
  initStoreSearchAndFilter();
  initCaloriesCalculator();

  // Prefetch product pages for snappier navigation
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      const productIds = [...(typeof PROTEIN_IDS !== 'undefined' ? PROTEIN_IDS : []),
                          ...(typeof CREATINE_IDS !== 'undefined' ? CREATINE_IDS : [])];
      productIds.slice(0, 4).forEach(id => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = `product.html?id=${id}`;
        document.head.appendChild(link);
      });
    });
  }
});
