/** ==========================================================================
   VEYRA — Architectural Saudi Streetwear & Modern Essentials
   Bilingual Storefront (AR RTL / EN LTR), Filters, Quick View, Wishlist & Cart
   ========================================================================== */

(function () {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 300;
  const SHIPPING_FEE = 25;

  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const productGrid = document.getElementById('productGrid');
  const catalogSummary = document.getElementById('catalogSummary');
  const categoryFilters = document.getElementById('categoryFilters');
  const catalogSearch = document.getElementById('catalogSearch');
  const headerSearchInput = document.getElementById('headerSearchInput');
  const searchStrip = document.getElementById('searchStrip');
  const toggleSearchBtn = document.getElementById('toggleSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const sortSelect = document.getElementById('sortSelect');

  const cartDrawer = document.getElementById('cartDrawer');
  const wishlistDrawer = document.getElementById('wishlistDrawer');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const quickViewModal = document.getElementById('quickViewModal');
  const qvContent = document.getElementById('qvContent');

  const cartCountEl = document.getElementById('cartCount');
  const wishlistCountEl = document.getElementById('wishlistCount');
  const cartItemsEl = document.getElementById('cartItems');
  const wishlistItemsEl = document.getElementById('wishlistItems');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartShippingEl = document.getElementById('cartShipping');
  const cartTotalEl = document.getElementById('cartTotal');
  const shippingMeterText = document.getElementById('shippingMeterText');
  const shippingBarFill = document.getElementById('shippingBarFill');
  const toastEl = document.getElementById('toast');

  let lang = localStorage.getItem('nexora_lang') === 'en' ? 'en' : 'ar';
  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode = 'newest';
  let toastTimer = null;

  /* ---------------- Product Catalog (12 Realistic Saudi Essentials) ---------------- */
  const PRODUCTS = [
    {
      id: 'boxy-hoodie',
      cat: 'men',
      isNew: true,
      order: 12,
      price: 340,
      lowStock: 3,
      images: ['assets/prod-hoodie.webp', 'assets/prod-hoodie-2.webp'],
      name_ar: 'هودي أوفرسايز ثقيل',
      name_en: 'Heavyweight Boxy Hoodie',
      desc_ar: 'هودي بوزن ٤٢٠ جم من القطن الطبيعي الممشّط، بكتف منسدل وقبعة مزدوجة الطبقات لمظهر معماري متوازن.',
      desc_en: 'Crafted from 420 GSM combed cotton with dropped shoulders and a structured double-lined hood.',
      colors: [
        { key: 'bone', hex: '#d8cfc2', ar: 'عظمي', en: 'Bone' },
        { key: 'stone', hex: '#8e887f', ar: 'حجري', en: 'Stone' },
        { key: 'charcoal', hex: '#232322', ar: 'فحمي', en: 'Charcoal' }
      ],
      sizes: [
        { label: 'XS', inStock: false },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: false }
      ]
    },
    {
      id: 'structured-overshirt',
      cat: 'men',
      isNew: false,
      order: 11,
      price: 490,
      lowStock: null,
      images: ['assets/prod-overshirt.webp', 'assets/prod-overshirt-2.webp'],
      name_ar: 'جاكيت أوفرشيرت منسوج',
      name_en: 'Structured Overshirt Jacket',
      desc_ar: 'أوفرشيرت بقصّة مستقيمة وجيوب أمامية مخفية، مثالي كطبقة خارجية خفيفة لأمسيات جدة.',
      desc_en: 'Tailored overshirt with concealed chest pockets and brushed twill finish, built for evening layering.',
      colors: [
        { key: 'sand', hex: '#aba296', ar: 'رمادي رملي', en: 'Warm Taupe' },
        { key: 'obsidian', hex: '#1d1d1c', ar: 'أسود أوبسيديان', en: 'Obsidian' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: false },
        { label: 'XL', inStock: true }
      ]
    },
    {
      id: 'architectural-trench',
      cat: 'women',
      isNew: true,
      order: 10,
      price: 640,
      lowStock: 2,
      images: ['assets/prod-trench.webp', 'assets/prod-trench-2.webp'],
      name_ar: 'معطف ترنش معماري',
      name_en: 'Architectural Trench Coat',
      desc_ar: 'معطف ترنش طويل بانسيابية هادئة وحزام خصر قابل للتعديل، مصنوع من مزيج قطن مقاوم للرياح.',
      desc_en: 'Longline draped trench coat in water-repellent cotton gabardine with clean lapels and tonal belt.',
      colors: [
        { key: 'camel', hex: '#b69c82', ar: 'كامل دافئ', en: 'Warm Camel' },
        { key: 'stone', hex: '#d3cabd', ar: 'حجري فاتح', en: 'Light Stone' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: false }
      ]
    },
    {
      id: 'relaxed-blazer',
      cat: 'women',
      isNew: false,
      order: 9,
      price: 520,
      lowStock: null,
      images: ['assets/prod-blazer.webp', 'assets/prod-blazer-2.webp'],
      name_ar: 'بليزر واسع بقصّة عصرية',
      name_en: 'Relaxed Tailored Blazer',
      desc_ar: 'بليزر مريح بأكتاف ناعمة وبطانة كاملة من الفسكوز، يجمع بين الأناقة اليومية والبساطة الراقية.',
      desc_en: 'Single-breasted relaxed blazer with soft shoulder structure and smooth breathable lining.',
      colors: [
        { key: 'sand', hex: '#c8bcac', ar: 'رملي', en: 'Sand' },
        { key: 'ivory', hex: '#ece6dc', ar: 'عاجي', en: 'Ivory' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: false },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: true }
      ]
    },
    {
      id: 'heavy-tee',
      cat: 'men',
      isNew: true,
      order: 8,
      price: 165,
      lowStock: null,
      images: ['assets/prod-tee.webp', 'assets/prod-tee-2.webp'],
      name_ar: 'تيشيرت قطن ثقيل',
      name_en: 'Heavy Jersey Essential Tee',
      desc_ar: 'تيشيرت أساسي بوزن ٢٨٠ جم وياقة مضلعة ثابتة لا تتمدد، بقصّة واسعة مريحة للاستخدام اليومي.',
      desc_en: '280 GSM heavyweight cotton jersey tee with high-density ribbed collar and relaxed boxy cut.',
      colors: [
        { key: 'bone', hex: '#ded7cb', ar: 'عظمي', en: 'Bone' },
        { key: 'black', hex: '#181817', ar: 'أسود', en: 'Black' },
        { key: 'clay', hex: '#9c5a3c', ar: 'تراكوتا', en: 'Clay' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: true }
      ]
    },
    {
      id: 'minimal-knit',
      cat: 'women',
      isNew: false,
      order: 7,
      price: 360,
      lowStock: 4,
      images: ['assets/prod-sweater.webp', 'assets/prod-sweater-2.webp'],
      name_ar: 'كنزة محبوكة ناعمة',
      name_en: 'Minimalist Knit Sweater',
      desc_ar: 'كنزة صوف قطني محبوك بغرزة بارزة وملمس ناعم، مثالية للإطلالات الدافئة البسيطة.',
      desc_en: 'Textured cotton-blend fisherman knit sweater with dropped sleeves and ribbed hem.',
      colors: [
        { key: 'oat', hex: '#e5dfd5', ar: 'شوفان', en: 'Oat' },
        { key: 'camel', hex: '#b59276', ar: 'كراميل رملي', en: 'Warm Sand' }
      ],
      sizes: [
        { label: 'XS', inStock: false },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: false }
      ]
    },
    {
      id: 'wide-cargo',
      cat: 'men',
      isNew: false,
      order: 6,
      price: 320,
      lowStock: null,
      images: ['assets/prod-trousers.webp', 'assets/prod-trousers-2.webp'],
      name_ar: 'بنطال كارجو واسع',
      name_en: 'Wide-Leg Cargo Trousers',
      desc_ar: 'بنطال بقصّة واسعة ومريحة من قماش قطني متين مع جيوب جانبية بتفاصيل نظيفة.',
      desc_en: 'Relaxed wide-leg utility trousers in structured cotton twill with architectural side pockets.',
      colors: [
        { key: 'black', hex: '#1c1c1b', ar: 'أسود فحمي', en: 'Charcoal Black' },
        { key: 'slate', hex: '#4f514b', ar: 'زيتي داكن', en: 'Olive Slate' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: false }
      ]
    },
    {
      id: 'draped-linen',
      cat: 'women',
      isNew: true,
      order: 5,
      price: 295,
      lowStock: 3,
      images: ['assets/prod-linen.webp', 'assets/prod-linen-2.webp'],
      name_ar: 'قميص كتان منسدل',
      name_en: 'Draped Linen Shirt',
      desc_ar: 'قميص من الكتان الطبيعي ١٠٠٪ المغسول مسبقاً لملمس بارد وناعم يناسب أجواء جدة الدافئة.',
      desc_en: '100% pre-washed European linen shirt with relaxed drape and mother-of-pearl buttons, ideal for warm climates.',
      colors: [
        { key: 'ivory', hex: '#f1ece2', ar: 'عاجي طبيعي', en: 'Natural Ivory' },
        { key: 'sand', hex: '#d8cebf', ar: 'رملي', en: 'Sand' }
      ],
      sizes: [
        { label: 'XS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: false },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: true }
      ]
    },
    {
      id: 'twill-cap',
      cat: 'accessories',
      isNew: false,
      order: 4,
      price: 145,
      lowStock: null,
      images: ['assets/prod-cap.webp', 'assets/prod-cap-2.webp'],
      name_ar: 'كاب قطني منسوج',
      name_en: 'Structured Twill Cap',
      desc_ar: 'كاب بست لوحات من القطن المنسوج بدون شعارات صارخة، مع مشبك معدني خلفي مطفي.',
      desc_en: 'Unbranded six-panel brushed cotton twill cap finished with a matte metal back clasp.',
      colors: [
        { key: 'black', hex: '#191918', ar: 'أسود مطفي', en: 'Matte Black' },
        { key: 'stone', hex: '#9e978d', ar: 'حجري', en: 'Stone' }
      ],
      sizes: [
        { label: 'One Size', inStock: true }
      ]
    },
    {
      id: 'canvas-tote',
      cat: 'accessories',
      isNew: true,
      order: 3,
      price: 240,
      lowStock: 5,
      images: ['assets/prod-tote.webp', 'assets/prod-tote-2.webp'],
      name_ar: 'حقيبة توت كانفس',
      name_en: 'Canvas Architectural Tote',
      desc_ar: 'حقيبة يومية من الكانفس الثقيل بقاعدة مقوّاة وجيب داخلي للحاسوب المحمول.',
      desc_en: 'Heavyweight 18oz structured canvas tote with reinforced base and internal 15-inch laptop sleeve.',
      colors: [
        { key: 'tan', hex: '#b8946d', ar: 'رملي طبيعي', en: 'Natural Tan' },
        { key: 'oat', hex: '#dfd7c8', ar: 'كتاني', en: 'Oat Linen' }
      ],
      sizes: [
        { label: 'One Size', inStock: true }
      ]
    },
    {
      id: 'leather-crossbody',
      cat: 'accessories',
      isNew: false,
      order: 2,
      price: 420,
      lowStock: 2,
      images: ['assets/prod-crossbody.webp', 'assets/prod-crossbody-2.webp'],
      name_ar: 'حقيبة كروس جلدية',
      name_en: 'Minimalist Leather Crossbody',
      desc_ar: 'حقيبة كروس بحجم عملي من الجلد الناعم وحزام كتف قابل للتعديل وتفاصيل معدنية بسيطة.',
      desc_en: 'Structured matte-grain leather crossbody bag with adjustable strap and minimal hardware.',
      colors: [
        { key: 'black', hex: '#151514', ar: 'أسود', en: 'Obsidian' },
        { key: 'espresso', hex: '#3d2c24', ar: 'إسبريسو', en: 'Espresso' }
      ],
      sizes: [
        { label: 'One Size', inStock: true }
      ]
    },
    {
      id: 'acetate-sunglasses',
      cat: 'accessories',
      isNew: false,
      order: 1,
      price: 380,
      lowStock: null,
      images: ['assets/prod-sunglasses.webp', 'assets/prod-sunglasses-2.webp'],
      name_ar: 'نظارة شمسية بإطار منحوت',
      name_en: 'Sculpted Acetate Sunglasses',
      desc_ar: 'إطار أسيتات هندسي منحوت وعدسات بحماية كاملة UV400 مع حافظة قماشية مرفقة.',
      desc_en: 'Hand-finished sculpted acetate frame with UV400 polarized lenses and protective linen case.',
      colors: [
        { key: 'black', hex: '#171716', ar: 'أسود لامع', en: 'Gloss Black' },
        { key: 'tortoise', hex: '#6c4932', ar: 'بني سلحفائي', en: 'Tortoise' }
      ],
      sizes: [
        { label: 'One Size', inStock: true }
      ]
    }
  ];

  /* ---------------- Persistent State ---------------- */
  const cardSelectedColor = {};
  PRODUCTS.forEach((p) => { cardSelectedColor[p.id] = 0; });

  let wishlist = loadJSON('veyra_wishlist', []);
  let cart = loadJSON('veyra_cart', []);

  // Quick-view local state
  let qvState = { productId: null, imgIdx: 0, colorIdx: 0, size: '', qty: 1 };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem('veyra_wishlist', JSON.stringify(wishlist));
      localStorage.setItem('veyra_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }

  /* ---------------- Helpers ---------------- */
  function isAr() {
    return lang === 'ar';
  }

  function formatPrice(amount) {
    return isAr() ? `${amount.toLocaleString('en-US')} ريال` : `${amount.toLocaleString('en-US')} SAR`;
  }

  function getCategoryLabel(cat) {
    const map = {
      men: { ar: 'الرجال', en: 'Men' },
      women: { ar: 'النساء', en: 'Women' },
      accessories: { ar: 'الإكسسوارات', en: 'Accessories' },
      new: { ar: 'وصل حديثاً', en: 'New In' }
    };
    const entry = map[cat] || { ar: cat, en: cat };
    return isAr() ? entry.ar : entry.en;
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastEl.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 2600);
  }

  function updateBodyLock() {
    const anyOpen = [cartDrawer, wishlistDrawer, mobileNavDrawer, quickViewModal].some(
      (el) => el && el.classList.contains('open')
    );
    document.body.classList.toggle('no-scroll', anyOpen);
  }

  /* ---------------- Language Switching ---------------- */
  function applyLanguage(newLang) {
    lang = newLang === 'en' ? 'en' : 'ar';
    localStorage.setItem('nexora_lang', lang);
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = isAr()
      ? 'فيرا — أساسيات معاصرة وأزياء شارع | جدة'
      : 'VEYRA — Modern Essentials & Streetwear | Jeddah';

    if (langToggle) {
      langToggle.textContent = isAr() ? 'EN' : 'عربي';
    }

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = isAr() ? el.dataset.ar : el.dataset.en;
    });

    document.querySelectorAll('[data-ar-ph][data-en-ph]').forEach((el) => {
      el.placeholder = isAr() ? el.dataset.arPh : el.dataset.enPh;
    });

    renderProducts();
    renderCart();
    renderWishlist();
    if (quickViewModal && quickViewModal.classList.contains('open') && qvState.productId) {
      renderQuickView();
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(isAr() ? 'en' : 'ar');
    });
  }

  /* ---------------- Catalog Rendering & Filtering ---------------- */
  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === 'all' ||
        (activeCategory === 'new' ? p.isNew : p.cat === activeCategory);
      if (!matchCat) return false;
      if (!q) return true;
      const hay = `${p.name_ar} ${p.name_en} ${p.desc_ar} ${p.desc_en} ${p.cat}`.toLowerCase();
      return hay.includes(q);
    });

    if (sortMode === 'price_asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price_desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => b.order - a.order);
    }
    return list;
  }

  function renderProducts() {
    if (!productGrid) return;
    const list = getFilteredProducts();

    if (catalogSummary) {
      catalogSummary.textContent = isAr()
        ? `عرض ${list.length} من ${PRODUCTS.length} قطعة`
        : `Showing ${list.length} of ${PRODUCTS.length} pieces`;
    }

    if (!list.length) {
      productGrid.innerHTML = `
        <div class="empty-catalog">
          <p>${isAr() ? 'لم يتم العثور على قطع مطابقة لبحثك.' : 'No pieces match your current filter.'}</p>
          <button type="button" class="btn btn-outline" id="resetFiltersBtn">${isAr() ? 'عرض كل المجموعة' : 'Reset Filters'}</button>
        </div>`;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          searchQuery = '';
          if (catalogSearch) catalogSearch.value = '';
          if (headerSearchInput) headerSearchInput.value = '';
          syncFilterPills();
          renderProducts();
        });
      }
      return;
    }

    productGrid.innerHTML = list
      .map((p) => {
        const saved = wishlist.includes(p.id);
        const activeColorIdx = cardSelectedColor[p.id] || 0;
        const title = isAr() ? p.name_ar : p.name_en;
        const catLabel = getCategoryLabel(p.cat);
        const badges = [];
        if (p.isNew) {
          badges.push(`<span class="p-badge">${isAr() ? 'جديد' : 'NEW'}</span>`);
        }
        if (p.lowStock && p.lowStock <= 3) {
          badges.push(
            `<span class="p-badge badge-low">${isAr() ? `تبقى ${p.lowStock} فقط` : `ONLY ${p.lowStock} LEFT`}</span>`
          );
        }

        const swatchesHtml = p.colors
          .map(
            (c, idx) => `
              <button type="button"
                class="swatch-dot${idx === activeColorIdx ? ' active' : ''}"
                style="background:${c.hex}"
                data-swatch-pid="${p.id}"
                data-swatch-idx="${idx}"
                title="${isAr() ? c.ar : c.en}"
                aria-label="${isAr() ? c.ar : c.en}"></button>`
          )
          .join('');

        return `
          <article class="product-card" data-pid="${p.id}">
            <div class="product-media">
              <img src="${p.images[0]}" alt="${title}" class="product-img-primary" loading="lazy">
              ${p.images[1] ? `<img src="${p.images[1]}" alt="${title}" class="product-img-hover" loading="lazy">` : ''}
              <div class="product-badges">${badges.join('')}</div>
              <button type="button" class="wishlist-btn${saved ? ' saved' : ''}" data-wish-toggle="${p.id}" aria-label="${isAr() ? 'حفظ في المفضلة' : 'Save to wishlist'}" aria-pressed="${saved}">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20.2s-7.5-4.7-9.2-9.2C1.6 7.8 3.9 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.5 0 5.8 3.3 4.6 6.5-1.7 4.5-9.2 9.2-9.2 9.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
              </button>
              <div class="product-hover-bar">
                <button type="button" class="qv-trigger-btn" data-open-qv="${p.id}">${isAr() ? 'نظرة سريعة' : 'Quick View'}</button>
                <button type="button" class="quick-add-btn" data-quick-add="${p.id}">${isAr() ? '+ أضف' : '+ Add'}</button>
              </div>
            </div>
            <div class="product-info">
              <div class="product-cat-row">
                <span class="product-cat-label">${catLabel}</span>
                <div class="swatches">${swatchesHtml}</div>
              </div>
              <button type="button" class="product-title-btn" data-open-qv="${p.id}">${title}</button>
              <span class="product-price">${formatPrice(p.price)}</span>
            </div>
          </article>`;
      })
      .join('');
  }

  function syncFilterPills() {
    if (!categoryFilters) return;
    categoryFilters.querySelectorAll('.filter-pill').forEach((btn) => {
      const isActive = btn.dataset.cat === activeCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function jumpToCategory(cat) {
    activeCategory = cat;
    syncFilterPills();
    renderProducts();
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------------- Quick View Modal ---------------- */
  function openQuickView(productId) {
    const p = getProductById(productId);
    if (!p || !quickViewModal) return;
    const firstAvailableSize = (p.sizes.find((s) => s.inStock) || p.sizes[0]).label;
    qvState = {
      productId: p.id,
      imgIdx: 0,
      colorIdx: cardSelectedColor[p.id] || 0,
      size: firstAvailableSize,
      qty: 1
    };
    renderQuickView();
    quickViewModal.classList.add('open');
    quickViewModal.setAttribute('aria-hidden', 'false');
    updateBodyLock();
  }

  function closeQuickView() {
    if (!quickViewModal) return;
    quickViewModal.classList.remove('open');
    quickViewModal.setAttribute('aria-hidden', 'true');
    updateBodyLock();
  }

  function renderQuickView() {
    const p = getProductById(qvState.productId);
    if (!p || !qvContent) return;
    const title = isAr() ? p.name_ar : p.name_en;
    const desc = isAr() ? p.desc_ar : p.desc_en;
    const colorObj = p.colors[qvState.colorIdx] || p.colors[0];
    const saved = wishlist.includes(p.id);

    const thumbsHtml = p.images
      .map(
        (img, idx) => `
          <button type="button" class="qv-thumb${idx === qvState.imgIdx ? ' active' : ''}" data-qv-img="${idx}">
            <img src="${img}" alt="${title}">
          </button>`
      )
      .join('');

    const swatchesHtml = p.colors
      .map(
        (c, idx) => `
          <button type="button" class="qv-swatch${idx === qvState.colorIdx ? ' active' : ''}"
            style="background:${c.hex}"
            data-qv-color="${idx}"
            aria-label="${isAr() ? c.ar : c.en}"></button>`
      )
      .join('');

    const sizesHtml = p.sizes
      .map((s) => {
        const sizeDisplay =
          s.label === 'One Size' ? (isAr() ? 'مقاس واحد' : 'One Size') : s.label;
        const outTitle = !s.inStock
          ? isAr()
            ? 'نفد هذا المقاس'
            : 'Out of stock'
          : '';
        return `
          <button type="button"
            class="size-btn${qvState.size === s.label ? ' active' : ''}"
            data-qv-size="${s.label}"
            ${!s.inStock ? 'disabled' : ''}
            title="${outTitle}">${sizeDisplay}</button>`;
      })
      .join('');

    const lowStockHtml = p.lowStock
      ? `<span class="low-stock-pill">${
          isAr() ? `كمية محدودة — تبقى ${p.lowStock} قطع فقط` : `Low stock — only ${p.lowStock} left`
        }</span>`
      : '';

    qvContent.innerHTML = `
      <div class="qv-gallery">
        <img src="${p.images[qvState.imgIdx] || p.images[0]}" alt="${title}" class="qv-main-img">
        <div class="qv-thumbs">${thumbsHtml}</div>
      </div>
      <div class="qv-details">
        <span class="qv-cat">${getCategoryLabel(p.cat)}</span>
        <h2 class="qv-title" id="qvTitle">${title}</h2>
        <div class="qv-price-row">
          <span class="qv-price">${formatPrice(p.price)}</span>
          ${lowStockHtml}
        </div>
        <p class="qv-desc">${desc}</p>

        <div class="qv-option-group">
          <span class="qv-option-label">${isAr() ? 'اللون:' : 'Color:'} <span>${isAr() ? colorObj.ar : colorObj.en}</span></span>
          <div class="qv-swatches">${swatchesHtml}</div>
        </div>

        <div class="qv-option-group">
          <span class="qv-option-label">${isAr() ? 'المقاس:' : 'Size:'} <span>${
            qvState.size === 'One Size' ? (isAr() ? 'مقاس واحد' : 'One Size') : qvState.size
          }</span></span>
          <div class="size-grid">${sizesHtml}</div>
        </div>

        <div class="qv-actions-row">
          <div class="qty-stepper" aria-label="${isAr() ? 'الكمية' : 'Quantity'}">
            <button type="button" data-qv-qty="-1" aria-label="${isAr() ? 'تقليل' : 'Decrease'}">−</button>
            <span>${qvState.qty}</span>
            <button type="button" data-qv-qty="1" aria-label="${isAr() ? 'زيادة' : 'Increase'}">+</button>
          </div>
          <button type="button" class="btn btn-dark qv-add-btn" id="qvAddCartBtn">${
            isAr() ? 'أضف إلى الحقيبة' : 'Add to Bag'
          }</button>
          <button type="button" class="qv-wish-btn${saved ? ' saved' : ''}" data-wish-toggle="${p.id}" aria-label="${
            isAr() ? 'حفظ في المفضلة' : 'Save to wishlist'
          }">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20.2s-7.5-4.7-9.2-9.2C1.6 7.8 3.9 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.5 0 5.8 3.3 4.6 6.5-1.7 4.5-9.2 9.2-9.2 9.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>`;
  }

  /* ---------------- Wishlist ---------------- */
  function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    const p = getProductById(productId);
    if (!p) return;
    if (idx >= 0) {
      wishlist.splice(idx, 1);
      showToast(isAr() ? 'تمت الإزالة من المفضلة' : 'Removed from saved pieces');
    } else {
      wishlist.push(productId);
      showToast(isAr() ? 'تم الحفظ في المفضلة' : 'Saved to wishlist');
    }
    saveState();
    renderProducts();
    renderWishlist();
    if (quickViewModal.classList.contains('open') && qvState.productId === productId) {
      renderQuickView();
    }
  }

  function renderWishlist() {
    if (wishlistCountEl) {
      wishlistCountEl.textContent = String(wishlist.length);
      wishlistCountEl.classList.toggle('is-zero', wishlist.length === 0);
    }
    if (!wishlistItemsEl) return;

    if (!wishlist.length) {
      wishlistItemsEl.innerHTML = `
        <div class="drawer-empty">
          <p>${isAr() ? 'لا توجد قطع محفوظة في المفضلة بعد.' : 'Your saved list is currently empty.'}</p>
          <button type="button" class="btn btn-outline" data-close-drawer="wishlistDrawer">${
            isAr() ? 'تصفّح المجموعة' : 'Browse Collection'
          }</button>
        </div>`;
      return;
    }

    wishlistItemsEl.innerHTML = wishlist
      .map((id) => {
        const p = getProductById(id);
        if (!p) return '';
        const title = isAr() ? p.name_ar : p.name_en;
        return `
          <div class="cart-item-row">
            <img src="${p.images[0]}" alt="${title}" class="cart-item-thumb">
            <div class="cart-item-info">
              <div class="cart-item-top">
                <span class="cart-item-title">${title}</span>
                <button type="button" class="cart-remove-btn" data-wish-toggle="${p.id}" aria-label="${
                  isAr() ? 'إزالة' : 'Remove'
                }">×</button>
              </div>
              <span class="cart-item-meta">${formatPrice(p.price)}</span>
              <div class="cart-item-bottom">
                <button type="button" class="qv-trigger-btn" data-wish-to-qv="${p.id}">${
                  isAr() ? 'اختر المقاس' : 'Select Size'
                }</button>
              </div>
            </div>
          </div>`;
      })
      .join('');
  }

  /* ---------------- Cart ---------------- */
  function addToCart(productId, colorIdx, size, qty) {
    const p = getProductById(productId);
    if (!p) return;
    const color = p.colors[colorIdx] || p.colors[0];
    const key = `${p.id}__${color.key}__${size}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        productId: p.id,
        colorKey: color.key,
        colorAr: color.ar,
        colorEn: color.en,
        size,
        qty
      });
    }
    saveState();
    renderCart();
    showToast(
      isAr()
        ? `تمت إضافة "${p.name_ar}" إلى الحقيبة`
        : `Added "${p.name_en}" to your bag`
    );
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx < 0) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveState();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveState();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    if (cartCountEl) {
      cartCountEl.textContent = String(totalCount);
      cartCountEl.classList.toggle('is-zero', totalCount === 0);
    }

    const subtotal = cart.reduce((sum, item) => {
      const p = getProductById(item.productId);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    // Free Shipping Meter
    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    if (shippingBarFill) {
      shippingBarFill.style.width = `${progress}%`;
      shippingBarFill.classList.toggle('full', remaining === 0 && subtotal > 0);
    }
    if (shippingMeterText) {
      if (subtotal === 0) {
        shippingMeterText.classList.remove('unlocked');
        shippingMeterText.textContent = isAr()
          ? `أضف منتجات بقيمة ${FREE_SHIPPING_THRESHOLD} ريال للحصول على شحن مجاني.`
          : `Add ${FREE_SHIPPING_THRESHOLD} SAR to unlock free shipping.`;
      } else if (remaining > 0) {
        shippingMeterText.classList.remove('unlocked');
        shippingMeterText.textContent = isAr()
          ? `تبقى ${formatPrice(remaining)} فقط للحصول على الشحن المجاني.`
          : `Add ${formatPrice(remaining)} more for free shipping.`;
      } else {
        shippingMeterText.classList.add('unlocked');
        shippingMeterText.textContent = isAr()
          ? 'تم تفعيل الشحن المجاني لطلبك!'
          : 'You have unlocked complimentary free shipping!';
      }
    }

    if (!cartItemsEl) return;

    if (!cart.length) {
      cartItemsEl.innerHTML = `
        <div class="drawer-empty">
          <p>${isAr() ? 'حقيبة التسوق فارغة حالياً.' : 'Your shopping bag is empty.'}</p>
          <button type="button" class="btn btn-outline" data-close-drawer="cartDrawer">${
            isAr() ? 'استمر بالتسوّق' : 'Continue Shopping'
          }</button>
        </div>`;
      if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(0);
      if (cartShippingEl) cartShippingEl.textContent = '—';
      if (cartTotalEl) cartTotalEl.textContent = formatPrice(0);
      return;
    }

    cartItemsEl.innerHTML = cart
      .map((item) => {
        const p = getProductById(item.productId);
        if (!p) return '';
        const title = isAr() ? p.name_ar : p.name_en;
        const colorName = isAr() ? item.colorAr : item.colorEn;
        const sizeName =
          item.size === 'One Size' ? (isAr() ? 'مقاس واحد' : 'One Size') : item.size;
        return `
          <div class="cart-item-row">
            <img src="${p.images[0]}" alt="${title}" class="cart-item-thumb">
            <div class="cart-item-info">
              <div class="cart-item-top">
                <span class="cart-item-title">${title}</span>
                <button type="button" class="cart-remove-btn" data-cart-remove="${item.key}" aria-label="${
                  isAr() ? 'حذف' : 'Remove'
                }">×</button>
              </div>
              <span class="cart-item-meta">${colorName} · ${sizeName}</span>
              <div class="cart-item-bottom">
                <div class="mini-stepper">
                  <button type="button" data-cart-qty="${item.key}" data-delta="-1" aria-label="${
                    isAr() ? 'تقليل' : 'Decrease'
                  }">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-qty="${item.key}" data-delta="1" aria-label="${
                    isAr() ? 'زيادة' : 'Increase'
                  }">+</button>
                </div>
                <span class="cart-item-price">${formatPrice(p.price * item.qty)}</span>
              </div>
            </div>
          </div>`;
      })
      .join('');

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotal);
    if (cartShippingEl) {
      cartShippingEl.textContent =
        shipping === 0 ? (isAr() ? 'مجاني' : 'Free') : formatPrice(shipping);
    }
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);
  }

  /* ---------------- Drawer Helpers ---------------- */
  function openDrawer(drawerEl) {
    if (!drawerEl) return;
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    updateBodyLock();
  }

  function closeDrawer(drawerEl) {
    if (!drawerEl) return;
    drawerEl.classList.remove('open');
    drawerEl.setAttribute('aria-hidden', 'true');
    updateBodyLock();
  }

  /* ---------------- Event Listeners ---------------- */
  // Header scroll elevation
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    () => {
      if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Category filter pills
  if (categoryFilters) {
    categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      syncFilterPills();
      renderProducts();
    });
  }

  // Category visual cards & nav links with data-nav-cat
  document.addEventListener('click', (e) => {
    const catCard = e.target.closest('[data-cat-jump]');
    if (catCard) {
      jumpToCategory(catCard.dataset.catJump);
      return;
    }

    const navCat = e.target.closest('[data-nav-cat]');
    if (navCat) {
      e.preventDefault();
      closeDrawer(mobileNavDrawer);
      jumpToCategory(navCat.dataset.navCat);
      return;
    }

    const closeTarget = e.target.closest('[data-close-drawer]');
    if (closeTarget) {
      const el = document.getElementById(closeTarget.dataset.closeDrawer);
      closeDrawer(el);
      return;
    }

    const wishBtn = e.target.closest('[data-wish-toggle]');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishToggle);
      return;
    }

    const wishToQv = e.target.closest('[data-wish-to-qv]');
    if (wishToQv) {
      closeDrawer(wishlistDrawer);
      openQuickView(wishToQv.dataset.wishToQv);
    }
  });

  // Product Grid delegated interactions
  if (productGrid) {
    productGrid.addEventListener('click', (e) => {
      const swatch = e.target.closest('[data-swatch-pid]');
      if (swatch) {
        cardSelectedColor[swatch.dataset.swatchPid] = Number(swatch.dataset.swatchIdx);
        renderProducts();
        return;
      }

      const qvTrigger = e.target.closest('[data-open-qv]');
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.openQv);
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        const p = getProductById(quickAdd.dataset.quickAdd);
        if (!p) return;
        const firstSize = (p.sizes.find((s) => s.inStock) || p.sizes[0]).label;
        addToCart(p.id, cardSelectedColor[p.id] || 0, firstSize, 1);
        openDrawer(cartDrawer);
      }
    });
  }

  // Quick View interactions
  if (qvContent) {
    qvContent.addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-qv-img]');
      if (thumb) {
        qvState.imgIdx = Number(thumb.dataset.qvImg);
        renderQuickView();
        return;
      }
      const colorBtn = e.target.closest('[data-qv-color]');
      if (colorBtn) {
        qvState.colorIdx = Number(colorBtn.dataset.qvColor);
        renderQuickView();
        return;
      }
      const sizeBtn = e.target.closest('[data-qv-size]');
      if (sizeBtn && !sizeBtn.disabled) {
        qvState.size = sizeBtn.dataset.qvSize;
        renderQuickView();
        return;
      }
      const qtyBtn = e.target.closest('[data-qv-qty]');
      if (qtyBtn) {
        qvState.qty = Math.max(1, Math.min(10, qvState.qty + Number(qtyBtn.dataset.qvQty)));
        renderQuickView();
        return;
      }
      if (e.target.closest('#qvAddCartBtn')) {
        addToCart(qvState.productId, qvState.colorIdx, qvState.size, qvState.qty);
        closeQuickView();
        openDrawer(cartDrawer);
      }
    });
  }

  const qvClose = document.getElementById('qvClose');
  const qvBackdrop = document.getElementById('qvBackdrop');
  if (qvClose) qvClose.addEventListener('click', closeQuickView);
  if (qvBackdrop) qvBackdrop.addEventListener('click', closeQuickView);

  // Cart item interactions
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-cart-qty]');
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.cartQty, Number(qtyBtn.dataset.delta));
        return;
      }
      const remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) {
        removeCartItem(remBtn.dataset.cartRemove);
      }
    });
  }

  // WhatsApp Checkout (no phone number — opens https://wa.me/?text=...)
  const whatsappCheckoutBtn = document.getElementById('whatsappCheckoutBtn');
  if (whatsappCheckoutBtn) {
    whatsappCheckoutBtn.addEventListener('click', () => {
      if (!cart.length) {
        showToast(isAr() ? 'حقيبة التسوق فارغة' : 'Your shopping bag is empty');
        return;
      }
      const subtotal = cart.reduce((sum, item) => {
        const p = getProductById(item.productId);
        return sum + (p ? p.price * item.qty : 0);
      }, 0);
      const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
      const total = subtotal + shipping;

      const lines = cart
        .map((item) => {
          const p = getProductById(item.productId);
          if (!p) return '';
          const title = isAr() ? p.name_ar : p.name_en;
          const color = isAr() ? item.colorAr : item.colorEn;
          const size = item.size === 'One Size' ? (isAr() ? 'مقاس واحد' : 'One Size') : item.size;
          return `• ${title} (${color} / ${size}) × ${item.qty} = ${formatPrice(p.price * item.qty)}`;
        })
        .join('\n');

      const summary = isAr()
        ? `طلب جديد من متجر فيرا (VEYRA):\n${lines}\n\nالمجموع الفرعي: ${formatPrice(subtotal)}\nالشحن: ${shipping === 0 ? 'مجاني' : formatPrice(shipping)}\nالإجمالي: ${formatPrice(total)}`
        : `New VEYRA Order:\n${lines}\n\nSubtotal: ${formatPrice(subtotal)}\nShipping: ${shipping === 0 ? 'Free' : formatPrice(shipping)}\nTotal: ${formatPrice(total)}`;

      window.open(`https://wa.me/?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer');
      showToast(isAr() ? 'تم تجهيز ملخص طلبك لواتساب' : 'Order summary prepared for WhatsApp');
    });
  }

  // Search & Sort
  function syncSearch(val) {
    searchQuery = val;
    if (catalogSearch && catalogSearch.value !== val) catalogSearch.value = val;
    if (headerSearchInput && headerSearchInput.value !== val) headerSearchInput.value = val;
    renderProducts();
  }

  if (catalogSearch) {
    catalogSearch.addEventListener('input', (e) => syncSearch(e.target.value));
  }
  if (headerSearchInput) {
    headerSearchInput.addEventListener('input', (e) => {
      syncSearch(e.target.value);
    });
    headerSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (toggleSearchBtn && searchStrip) {
    toggleSearchBtn.addEventListener('click', () => {
      const opening = searchStrip.hidden;
      searchStrip.hidden = !opening;
      toggleSearchBtn.setAttribute('aria-expanded', String(opening));
      if (opening && headerSearchInput) headerSearchInput.focus();
    });
  }
  if (closeSearchBtn && searchStrip) {
    closeSearchBtn.addEventListener('click', () => {
      searchStrip.hidden = true;
      if (toggleSearchBtn) toggleSearchBtn.setAttribute('aria-expanded', 'false');
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderProducts();
    });
  }

  // Header Drawer Triggers
  const openCartBtn = document.getElementById('openCartBtn');
  const openWishlistBtn = document.getElementById('openWishlistBtn');
  const openMobileNav = document.getElementById('openMobileNav');
  if (openCartBtn) openCartBtn.addEventListener('click', () => openDrawer(cartDrawer));
  if (openWishlistBtn) openWishlistBtn.addEventListener('click', () => openDrawer(wishlistDrawer));
  if (openMobileNav) openMobileNav.addEventListener('click', () => openDrawer(mobileNavDrawer));

  // Mobile nav anchor close
  if (mobileNavDrawer) {
    mobileNavDrawer.querySelectorAll('a:not([data-nav-cat])').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(mobileNavDrawer));
    });
  }

  // Escape key closes modal/drawers
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeQuickView();
    closeDrawer(cartDrawer);
    closeDrawer(wishlistDrawer);
    closeDrawer(mobileNavDrawer);
  });

  // FAQ Accordion
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        const panel = btn.nextElementSibling;
        if (panel) panel.classList.remove('open');
      });
      if (!expanded) {
        trigger.setAttribute('aria-expanded', 'true');
        const panel = trigger.nextElementSibling;
        if (panel) panel.classList.add('open');
      }
    });
  }

  // Newsletter Form (demo confirmation)
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterStatus = document.getElementById('newsletterStatus');
  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterStatus.classList.add('is-error');
        newsletterStatus.textContent = isAr()
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.';
        return;
      }
      newsletterStatus.classList.remove('is-error');
      newsletterStatus.textContent = isAr()
        ? 'تم تسجيلك بنجاح في قائمة الإصدارات الخاصة (عرض تجريبي).'
        : 'You are on the private drop list (demo confirmation).';
      newsletterForm.reset();
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Scroll Progress Hairline + Subtle Hero Parallax
  const veyraProgress = document.getElementById('veyraProgress');
  const heroImgEl = document.querySelector('.hero-img');
  const reducedMotionPref = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onVeyraScroll() {
    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    if (veyraProgress) veyraProgress.style.width = `${ratio * 100}%`;
    if (heroImgEl && !reducedMotionPref && window.scrollY < 900) {
      heroImgEl.style.transform = `scale(1.04) translateY(${(window.scrollY * 0.06).toFixed(1)}px)`;
    }
  }
  window.addEventListener('scroll', onVeyraScroll, { passive: true });
  onVeyraScroll();

  /* ---------------- Initial Render ---------------- */
  applyLanguage(lang);
})();
