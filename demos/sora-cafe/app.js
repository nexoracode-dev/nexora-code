/** ==========================================================================
   SORA Roastery & Specialty Coffee — Interactive Menu, Beans & Order Tray
   ========================================================================== */

(function () {
  'use strict';

  const html = document.documentElement;
  const langBtn = document.getElementById('cafeLang');
  const menuGrid = document.getElementById('menuGrid');
  const filterBar = document.getElementById('filterBar');
  const beansLayer = document.getElementById('beansLayer');

  let lang = localStorage.getItem('sora_lang') || 'ar';
  let activeCat = 'all';

  /* Realistic Jeddah Specialty Coffee Menu */
  const menuItems = [
    {
      id: 'espresso',
      cat: 'hot',
      img: 'assets/hero-espresso.webp',
      name_ar: 'إسبريسو سنجل أوريجن',
      name_en: 'Single-Origin Espresso',
      desc_ar: 'جرعة غنية من بن إثيوبيا قوجي بكريمة ذهبية وإيحاءات الشوكولاتة الداكنة.',
      desc_en: 'Rich double shot of Ethiopia Guji with golden crema and dark cocoa notes.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Double Shot', price: 14, cal: 10 }
      ]
    },
    {
      id: 'cortado',
      cat: 'hot',
      img: 'assets/cortado.webp',
      name_ar: 'كورتادو كلاسيك',
      name_en: 'Classic Cortado',
      desc_ar: 'توازن مثالي بين الإسبريسو المركز والحليب المبخر بقوام مخملي ناعم.',
      desc_en: 'Equal parts rich espresso and silky steamed milk in a warm ceramic cup.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Standard', price: 18, cal: 110 }
      ]
    },
    {
      id: 'flatwhite',
      cat: 'hot',
      img: 'assets/flatwhite.webp',
      name_ar: 'فلات وايت / لاتيه',
      name_en: 'Flat White & Latte',
      desc_ar: 'جرعة إسبريسو مزدوجة مع حليب مبخر ناعم ورسمة روزيتا، مناسب للصباح والعمل.',
      desc_en: 'Double espresso folded into silky microfoam with signature rosette art.',
      sizes: [
        { key: 'S', label_ar: 'فلات وايت (صغير)', label_en: 'Flat White', price: 19, cal: 130 },
        { key: 'M', label_ar: 'لاتيه (وسط)', label_en: 'Latte M', price: 22, cal: 190 },
        { key: 'L', label_ar: 'لاتيه (كبير)', label_en: 'Latte L', price: 25, cal: 230 }
      ]
    },
    {
      id: 'matcha',
      cat: 'cold',
      img: 'assets/icedmatcha.webp',
      name_ar: 'آيس ماتشا لاتيه',
      name_en: 'Iced Ceremonial Matcha',
      desc_ar: 'الأكثر طلباً: ماتشا يابانية فاخرة مخفوقة يدوياً فوق الثلج والحليب البارد.',
      desc_en: 'Hand-whisked Japanese ceremonial matcha poured over chilled milk and ice.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 23, cal: 180 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 26, cal: 220 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 29, cal: 260 }
      ]
    },
    {
      id: 'v60',
      cat: 'filter',
      img: 'assets/v60-pourover.webp',
      name_ar: 'قهوة مقطّرة V60',
      name_en: 'V60 Pour-Over',
      desc_ar: 'تقطير يدوي بطيء من محاصيل إثيوبيا أو كولومبيا (ساخن أو بارد).',
      desc_en: 'Hand-poured filter brew highlighting floral and berry notes (hot or iced).',
      sizes: [
        { key: 'hot', label_ar: 'ساخن', label_en: 'Hot', price: 24, cal: 5 },
        { key: 'cold', label_ar: 'بارد', label_en: 'Iced', price: 25, cal: 5 }
      ]
    },
    {
      id: 'sansebastian',
      cat: 'dessert',
      img: 'assets/san-sebastian.webp',
      name_ar: 'تشيزكيك سان سباستيان',
      name_en: 'San Sebastian Cheesecake',
      desc_ar: 'قطعة مخبوزة بقشرة مكرملة وقلب كريمي، تُقدّم مع صوص الشوكولاتة البلجيكية.',
      desc_en: 'Caramelized Basque cheesecake with a molten center and dark chocolate drizzle.',
      sizes: [
        { key: 'slice', label_ar: 'قطعة', label_en: 'Slice', price: 30, cal: 420 }
      ]
    },
    {
      id: 'americano',
      cat: 'hot',
      img: 'assets/americano.webp',
      name_ar: 'أمريكانو',
      name_en: 'Americano',
      desc_ar: 'إسبريسو مزدوج مخفف بالماء الساخن لطعم قوي وخفيف.',
      desc_en: 'Double espresso diluted with hot water for a bold, light cup.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 16, cal: 15 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 19, cal: 20 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 22, cal: 25 }
      ]
    },
    {
      id: 'spanishlatte',
      cat: 'hot',
      img: 'assets/spanishlatte.webp',
      name_ar: 'سبانش لاتيه',
      name_en: 'Spanish Latte',
      desc_ar: 'إسبريسو مع حليب مكثف محلى وحليب مبخر، حلو ودسم.',
      desc_en: 'Espresso with sweetened condensed milk and steamed milk, sweet and creamy.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 22, cal: 210 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 26, cal: 280 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 30, cal: 340 }
      ]
    },
    {
      id: 'mocha',
      cat: 'hot',
      img: 'assets/mocha.webp',
      name_ar: 'موكا شوكولاتة',
      name_en: 'Chocolate Mocha',
      desc_ar: 'إسبريسو مع شوكولاتة بلجيكية وحليب مبخر، مثالي للحلو.',
      desc_en: 'Espresso with Belgian chocolate and steamed milk, perfect for sweet lovers.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 24, cal: 260 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 28, cal: 340 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 32, cal: 420 }
      ]
    },
    {
      id: 'icedamericano',
      cat: 'cold',
      img: 'assets/icedamericano.webp',
      name_ar: 'آيس أمريكانو',
      name_en: 'Iced Americano',
      desc_ar: 'إسبريسو مزدوج over الثلج، منعش وقوي.',
      desc_en: 'Double espresso over ice, refreshing and bold.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 17, cal: 15 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 20, cal: 20 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 23, cal: 25 }
      ]
    },
    {
      id: 'icedlatte',
      cat: 'cold',
      img: 'assets/icedlatte.webp',
      name_ar: 'آيس لاتيه',
      name_en: 'Iced Latte',
      desc_ar: 'إسبريسو مع حليب بارد over الثلج، ناعم ومنعش.',
      desc_en: 'Espresso with cold milk over ice, smooth and refreshing.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 21, cal: 150 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 24, cal: 200 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 27, cal: 260 }
      ]
    },
    {
      id: 'coldbrew',
      cat: 'cold',
      img: 'assets/coldbrew.webp',
      name_ar: 'كولد برو',
      name_en: 'Cold Brew',
      desc_ar: 'قهوة منقوعة 12 ساعة، طعم ناعم وتركيز عالٍ.',
      desc_en: '12-hour steeped coffee, smooth taste and high caffeine.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 20, cal: 5 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 23, cal: 10 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 26, cal: 15 }
      ]
    },
    {
      id: 'cappuccino',
      cat: 'hot',
      img: 'assets/cappuccino.webp',
      name_ar: 'كابتشينو',
      name_en: 'Cappuccino',
      desc_ar: 'إسبريسو مع رغوة حليب كثيفة، كلاسيكي إيطالي.',
      desc_en: 'Espresso with thick milk foam, classic Italian.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 20, cal: 120 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 23, cal: 160 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 26, cal: 200 }
      ]
    },
    {
      id: 'chai',
      cat: 'hot',
      img: 'assets/chai.webp',
      name_ar: 'شاي حليب (تشاي)',
      name_en: 'Chai Latte',
      desc_ar: 'شاي أسود مع بهارات وهيل وحليب، دافئ وعطري.',
      desc_en: 'Black tea with spices, cardamom and milk, warm and aromatic.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 18, cal: 140 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 21, cal: 190 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 24, cal: 240 }
      ]
    },
    {
      id: 'croissant',
      cat: 'dessert',
      img: 'assets/croissant.webp',
      name_ar: 'كرواسان زبدة',
      name_en: 'Butter Croissant',
      desc_ar: 'كرواسان فرنسي طازج، هش وذهبي.',
      desc_en: 'Fresh French croissant, flaky and golden.',
      sizes: [
        { key: 'single', label_ar: 'قطعة', label_en: 'Piece', price: 15, cal: 280 }
      ]
    },
    {
      id: 'brownie',
      cat: 'dessert',
      img: 'assets/brownie.webp',
      name_ar: 'براؤني شوكولاتة',
      name_en: 'Chocolate Brownie',
      desc_ar: 'قطعة براوني غنية بالشوكولاتة، تُقدّم دافئة.',
      desc_en: 'Rich chocolate brownie, served warm.',
      sizes: [
        { key: 'single', label_ar: 'قطعة', label_en: 'Piece', price: 22, cal: 380 }
      ]
    }

  ];
  const selectedSize = {};
  menuItems.forEach((m) => {
    selectedSize[m.id] = m.sizes.length > 1 ? 1 : 0; // default M where available
  });

  // Order tray state
  const tray = [];

  /* ---------------- Floating Animated Coffee Beans ---------------- */
  function spawnCoffeeBeans() {
    if (!beansLayer) return;
    const count = window.innerWidth < 640 ? 9 : 16;
    const beanSvg = `<svg viewBox="0 0 36 44" fill="none"><ellipse cx="18" cy="22" rx="13" ry="18" fill="currentColor" opacity="0.55"/><ellipse cx="18" cy="22" rx="13" ry="18" stroke="currentColor" stroke-width="1.5"/><path d="M16 5c4 8-3 17 2 34" stroke="#110b08" stroke-width="2.4" stroke-linecap="round"/></svg>`;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'coffee-bean';
      const size = 20 + Math.random() * 28;
      el.style.width = `${size}px`;
      el.style.left = `${Math.random() * 96}%`;
      el.style.top = `${Math.random() * 92}%`;
      el.style.setProperty('--dur', `${14 + Math.random() * 14}s`);
      el.style.setProperty('--delay', `${-Math.random() * 12}s`);
      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 70}px`);
      el.style.setProperty('--dy', `${(Math.random() - 0.5) * 70}px`);
      el.style.setProperty('--r0', `${Math.floor(Math.random() * 360)}deg`);
      el.style.setProperty('--r1', `${Math.floor(Math.random() * 360)}deg`);
      el.style.setProperty('--r2', `${Math.floor(Math.random() * 360)}deg`);
      el.innerHTML = beanSvg;
      beansLayer.appendChild(el);
    }
  }
  spawnCoffeeBeans();

  /* ---------------- Render Menu Cards ---------------- */
  function renderMenu() {
    if (!menuGrid) return;
    const ar = lang === 'ar';
    const currency = ar ? 'ريال' : 'SAR';
    const calUnit = ar ? 'سعرة' : 'kcal';
    const addLabel = ar ? '+ أضف للطلب' : '+ Add to Tray';

    const catLabels = {
      hot: { ar: 'المشروبات الحارة', en: 'Hot Drinks' },
      cold: { ar: 'المشروبات الباردة', en: 'Cold Drinks' },
      filter: { ar: 'القهوة المقطّرة', en: 'Pour-Over' },
      dessert: { ar: 'الحلى والمخبوزات', en: 'Desserts & Pastries' }
    };
    const catOrder = ['hot', 'cold', 'filter', 'dessert'];

    let items = activeCat === 'all' ? menuItems : menuItems.filter((m) => m.cat === activeCat);

    if (activeCat === 'all') {
      // Group items by category with separate full-width sections
      const sections = [];
      catOrder.forEach((cat) => {
        const catItems = menuItems.filter((m) => m.cat === cat);
        if (catItems.length === 0) return;
        const label = ar ? catLabels[cat].ar : catLabels[cat].en;
        const cards = catItems.map((item) => {
          const sIdx = selectedSize[item.id] || 0;
          const sizeObj = item.sizes[sIdx];
          const sizeControls =
            item.sizes.length > 1
              ? `<div class="size-pills">${item.sizes
                  .map(
                    (sz, idx) =>
                      `<button type="button" class="size-pill${idx === sIdx ? ' active' : ''}" data-item="${item.id}" data-sidx="${idx}">${ar ? sz.label_ar : sz.label_en}</button>`
                  )
                  .join('')}</div>`
              : `<span class="single-size">${ar ? sizeObj.label_ar : sizeObj.label_en}</span>`;

          return `
            <article class="drink-card">
              <div class="drink-media">
                <img src="${item.img}" alt="${ar ? item.name_ar : item.name_en}" loading="lazy">
                <span class="cal-badge">${sizeObj.cal} ${calUnit}</span>
              </div>
              <div class="drink-body">
                <div class="drink-top">
                  <h3>${ar ? item.name_ar : item.name_en}</h3>
                  <span class="drink-price">${sizeObj.price} ${currency}</span>
                </div>
                <p class="drink-desc">${ar ? item.desc_ar : item.desc_en}</p>
                <div class="size-row">
                  ${sizeControls}
                  <button type="button" class="add-btn" data-add="${item.id}">${addLabel}</button>
                </div>
              </div>
            </article>`;
        }).join('');

        sections.push(`
          <section class="menu-category">
            <h3 class="menu-section-title">${label}</h3>
            <div class="menu-category-grid">${cards}</div>
          </section>`);
      });
      menuGrid.innerHTML = sections.join('');
      return;
    }

    menuGrid.innerHTML = items
      .map((item) => {
        const sIdx = selectedSize[item.id] || 0;
        const sizeObj = item.sizes[sIdx];
        const sizeControls =
          item.sizes.length > 1
            ? `<div class="size-pills">${item.sizes
                .map(
                  (s, idx) =>
                    `<button type="button" class="size-pill${idx === sIdx ? ' active' : ''}" data-item="${item.id}" data-sidx="${idx}">${ar ? s.label_ar : s.label_en}</button>`
                )
                .join('')}</div>`
            : `<span class="single-size">${ar ? sizeObj.label_ar : sizeObj.label_en}</span>`;

        return `
          <article class="drink-card">
            <div class="drink-media">
              <img src="${item.img}" alt="${ar ? item.name_ar : item.name_en}" loading="lazy">
              <span class="cal-badge">${sizeObj.cal} ${calUnit}</span>
            </div>
            <div class="drink-body">
              <div class="drink-top">
                <h3>${ar ? item.name_ar : item.name_en}</h3>
                <span class="drink-price">${sizeObj.price} ${currency}</span>
              </div>
              <p class="drink-desc">${ar ? item.desc_ar : item.desc_en}</p>
              <div class="size-row">
                ${sizeControls}
                <button type="button" class="add-btn" data-add="${item.id}">${addLabel}</button>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  /* ---------------- Menu Interactions (Size Switch + Add to Tray) ---------------- */
  if (menuGrid) {
    menuGrid.addEventListener('click', (e) => {
      const pill = e.target.closest('.size-pill');
      if (pill) {
        selectedSize[pill.dataset.item] = Number(pill.dataset.sidx);
        renderMenu();
        return;
      }

      const addBtn = e.target.closest('.add-btn');
      if (addBtn) {
        const id = addBtn.dataset.add;
        const item = menuItems.find((m) => m.id === id);
        if (!item) return;
        const sIdx = selectedSize[id] || 0;
        const sizeObj = item.sizes[sIdx];
        const existing = tray.find((t) => t.id === id && t.sIdx === sIdx);
        if (existing) existing.qty += 1;
        else tray.push({ id, sIdx, item, sizeObj, qty: 1 });
        renderTray();
        openTray();
      }
    });
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeCat = chip.dataset.cat;
      filterBar.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderMenu();
    });
  }

  /* ---------------- Tray Drawer ---------------- */
  const trayDrawer = document.getElementById('trayDrawer');
  const openTrayBtn = document.getElementById('openTrayBtn');
  const closeTrayBtn = document.getElementById('closeTrayBtn');
  const trayBackdrop = document.getElementById('trayBackdrop');
  const trayItemsEl = document.getElementById('trayItems');
  const trayCountEl = document.getElementById('trayCount');
  const trayTotalEl = document.getElementById('trayTotal');
  const trayCalsEl = document.getElementById('trayCals');
  const submitTrayBtn = document.getElementById('submitTrayBtn');
  const trayMsgEl = document.getElementById('trayMsg');

  function openTray() {
    if (!trayDrawer) return;
    trayDrawer.classList.add('open');
    trayDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeTray() {
    if (!trayDrawer) return;
    trayDrawer.classList.remove('open');
    trayDrawer.setAttribute('aria-hidden', 'true');
  }

  function renderTray() {
    const ar = lang === 'ar';
    const currency = ar ? 'ريال' : 'SAR';
    const calUnit = ar ? 'سعرة' : 'kcal';
    const totalQty = tray.reduce((s, t) => s + t.qty, 0);
    const totalPrice = tray.reduce((s, t) => s + t.sizeObj.price * t.qty, 0);
    const totalCals = tray.reduce((s, t) => s + t.sizeObj.cal * t.qty, 0);

    if (trayCountEl) trayCountEl.textContent = String(totalQty);
    if (trayTotalEl) trayTotalEl.textContent = `${totalPrice} ${currency}`;
    if (trayCalsEl) trayCalsEl.textContent = `${totalCals} ${calUnit}`;

    if (!trayItemsEl) return;
    if (!tray.length) {
      trayItemsEl.innerHTML = `<p class="tray-empty">${ar ? 'سلتك فاضية — أضف مشروبك من المنيو.' : 'Your tray is empty — add a drink from the menu.'}</p>`;
      return;
    }

    trayItemsEl.innerHTML = tray
      .map(
        (t, idx) => `
      <div class="tray-item">
        <div>
          <strong>${ar ? t.item.name_ar : t.item.name_en}</strong>
          <small>${ar ? t.sizeObj.label_ar : t.sizeObj.label_en} · ${t.sizeObj.price} ${currency} · ${t.sizeObj.cal} ${calUnit}</small>
        </div>
        <div class="tray-qty">
          <button type="button" data-q="-1" data-idx="${idx}">-</button>
          <span>${t.qty}</span>
          <button type="button" data-q="1" data-idx="${idx}">+</button>
        </div>
      </div>`
      )
      .join('');
  }

  if (trayItemsEl) {
    trayItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const delta = Number(btn.dataset.q);
      if (!tray[idx]) return;
      tray[idx].qty += delta;
      if (tray[idx].qty <= 0) tray.splice(idx, 1);
      renderTray();
    });
  }

  if (openTrayBtn) openTrayBtn.addEventListener('click', openTray);
  if (closeTrayBtn) closeTrayBtn.addEventListener('click', closeTray);
  if (trayBackdrop) trayBackdrop.addEventListener('click', closeTray);

  if (submitTrayBtn) {
    submitTrayBtn.addEventListener('click', () => {
      if (!tray.length) return;
      if (trayMsgEl) {
        trayMsgEl.textContent =
          lang === 'ar'
            ? 'تم تسجيل طلبك التجريبي بنجاح — هذا نموذج حي من تصميم نيكسورا.'
            : 'Demo order received — this is a live interactive concept by NEXORA.';
      }
      tray.length = 0;
      renderTray();
      setTimeout(() => { if (trayMsgEl) trayMsgEl.textContent = ''; }, 4500);
    });
  }

  /* ---------------- Table Reservation Demo ---------------- */
  const reserveForm = document.getElementById('reserveForm');
  const resMsg = document.getElementById('resMsg');
  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resName').value.trim();
      const time = document.getElementById('resTime').value;
      if (!name) return;
      resMsg.textContent =
        lang === 'ar'
          ? `تم تأكيد الحجز التجريبي باسم ${name} الساعة ${time}.`
          : `Demo table reserved for ${name} at ${time}.`;
      reserveForm.reset();
    });
  }

  /* ---------------- Bilingual Switcher ---------------- */
  function applyLang(l) {
    lang = l;
    localStorage.setItem('sora_lang', l);
    html.lang = l;
    html.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (langBtn) langBtn.textContent = l === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll(`[data-${l}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-${l}`);
    });
    document.querySelectorAll(`[data-${l}-ph]`).forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute(`data-${l}-ph`));
    });
    document.title =
      l === 'ar'
        ? 'سورا للقهوة المختصة — جدة | نموذج حي من نيكسورا'
        : 'SORA Specialty Coffee — Jeddah | Live Demo by NEXORA';

    renderMenu();
    renderTray();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
  }

  applyLang(lang);
})();
