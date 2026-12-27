/* ==========================================================================
   NEXORA CODE — Interactive Layer
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '966505639904';
  const FORM_SUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/nxoracode@gmail.com';
  const html = document.documentElement;
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  const langToggle = document.getElementById('langToggle');
  const scrollProgress = document.getElementById('scrollProgress');
  const cursorGlow = document.getElementById('cursorGlow');

  let currentLang = localStorage.getItem('nexora_lang') || 'en';

  /* ---------------- Demo Stage Data (100% EN & 100% AR) ---------------- */
  const stageConcepts = [
    {
      key: 'business',
      liveUrl: 'demos/meridian/index.html',
      title_en: 'Meridian Advisory',
      title_ar: 'ميريديان للاستشارات',
      tag_en: 'Business Website',
      tag_ar: 'موقع شركات'
    },
    {
      key: 'restaurant',
      liveUrl: 'demos/sora-cafe/index.html',
      title_en: 'SORA Roastery & Bistro',
      title_ar: 'محمصة ومقهى سورا',
      tag_en: 'Restaurant & Booking',
      tag_ar: 'مطعم وحجوزات'
    },
    {
      key: 'ecommerce',
      liveUrl: 'demos/veyra/index.html',
      title_en: 'VEYRA Essentials',
      title_ar: 'متجر فيرا للأزياء',
      tag_en: 'E-Commerce',
      tag_ar: 'متجر إلكتروني'
    },
    {
      key: 'ai',
      liveUrl: 'demos/pulseai/index.html',
      title_en: 'PulseAI Ops',
      title_ar: 'منصة بالس للعمليات الذكية',
      tag_en: 'AI Web Application',
      tag_ar: 'تطبيق ويب ذكي'
    }
  ];

  /* ---------------- Live Color-Synced & Bilingual Demo Mockup Renderer ---------------- */
  function buildMockupHTML(key, lang) {
    const ar = lang === 'ar';

    if (key === 'business') {
      const url = ar ? 'نموذج-شركات.تجريبي' : 'meridian-advisory.demo';
      const brand = ar ? 'ميريديان' : 'MERIDIAN';
      const nav = ar ? ['الحلول', 'الأسواق', 'تواصل'] : ['Solutions', 'Markets', 'Contact'];
      const h1a = ar ? 'نمو استراتيجي' : 'Strategic Growth';
      const h1b = ar ? 'مصمّم للتوسع.' : 'Engineered for Scale.';
      const sub = ar ? 'منصة استشارات تنفيذية وتطوير أعمال عابرة للأسواق.' : 'Executive consulting & cross-border expansion platform.';
      const cta = ar ? 'احجز استشارة' : 'Book Consultation';
      const stats = ar
        ? [['٩٤٪', 'مؤشر النمو'], ['١٤', 'مركزاً عالمياً'], ['٢٤/٧', 'دعم استشاري']]
        : [['Q4', 'Growth Index'], ['14', 'Global Hubs'], ['24/7', 'Advisory Desk']];

      return `
        <div class="mk-shell"><div class="mk-win">
          <div class="mk-bar"><div class="mk-dots"><i></i><i></i><i></i></div><div class="mk-url">${url}</div></div>
          <div class="mk-body">
            <div class="mk-nav"><span class="mk-brand">${brand}</span><div class="mk-links">${nav.map((n) => `<span>${n}</span>`).join('')}</div></div>
            <div><div class="mk-h1">${h1a}<span>${h1b}</span></div><div class="mk-sub" style="margin-top:1.4cqw">${sub}</div></div>
            <div class="mk-pill-btn">${cta}</div>
            <div class="mk-metrics">${stats.map(([v, l]) => `<div class="mk-box"><strong>${v}</strong><small>${l}</small></div>`).join('')}</div>
          </div>
        </div></div>`;
    }

    if (key === 'restaurant') {
      const url = ar ? 'نموذج-ضيافة.تجريبي' : 'sora-roastery.demo';
      const brand = ar ? 'سورا.' : 'SORA.';
      const resv = ar ? 'احجز طاولة' : 'Reserve Table';
      const h1a = ar ? 'قهوة مختصة.' : 'Crafted Coffee.';
      const h1b = ar ? 'أجواء هادئة.' : 'Quiet Spaces.';
      const sub = ar ? 'قائمة رقمية تفاعلية وحجز طاولات فوري.' : 'Specialty menu, QR ordering & live booking.';
      const slots = ar ? ['٦:٣٠', '٧:٣٠', '٨:٣٠', '٩:٣٠'] : ['18:30', '19:30', '20:30', '21:30'];
      const items = ar
        ? [['كولد برو كيوتو', 'اختيار خاص', '٢٤ ر.س'], ['كورتادو بالهيل', 'تحميص يومي', '١٩ ر.س'], ['تارت الفستق', 'حلى طازج', '٣٢ ر.س']]
        : [['Kyoto Cold Brew', 'Signature', '24 SAR'], ['Cardamom Cortado', 'House Roast', '19 SAR'], ['Pistachio Tart', 'Fresh Pastry', '32 SAR']];

      return `
        <div class="mk-shell"><div class="mk-win">
          <div class="mk-bar"><div class="mk-dots"><i></i><i></i><i></i></div><div class="mk-url">${url}</div></div>
          <div class="mk-body">
            <div class="mk-nav"><span class="mk-brand">${brand}</span><span class="mk-pill-outline">${resv}</span></div>
            <div class="mk-hosp-grid">
              <div>
                <div class="mk-h1">${h1a}<span>${h1b}</span></div>
                <div class="mk-sub" style="margin-top:1.2cqw">${sub}</div>
                <div class="mk-slots">${slots.map((s, i) => `<div class="mk-slot${i === 2 ? ' on' : ''}">${s}</div>`).join('')}</div>
              </div>
              <div class="mk-menu-list">${items.map(([t, d, p]) => `<div class="mk-menu-item"><div><strong>${t}</strong><small>${d}</small></div><span class="mk-price">${p}</span></div>`).join('')}</div>
            </div>
          </div>
        </div></div>`;
    }

    if (key === 'ecommerce') {
      const url = ar ? 'نموذج-متجر.تجريبي' : 'veyra-store.demo';
      const brand = ar ? 'فيرا' : 'VEYRA';
      const cart = ar ? 'السلة (٢)' : 'Cart (2)';
      const prods = ar
        ? [['جاكيت داكن', '٤٩٠ ر.س'], ['ساعة بسيطة', '٦٨٠ ر.س'], ['حقيبة يومية', '٣٦٠ ر.س']]
        : [['Obsidian Jacket', '490 SAR'], ['Minimal Chrono', '680 SAR'], ['Carbon Pack', '360 SAR']];
      const svgs = [
        '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="4" width="14" height="16" rx="3" stroke="currentColor" stroke-width="1.6"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v4l2.5 1.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="5" width="12" height="14" rx="2.5" stroke="currentColor" stroke-width="1.6"/><path d="M8 10h8" stroke="currentColor" stroke-width="1.6"/></svg>'
      ];

      return `
        <div class="mk-shell"><div class="mk-win">
          <div class="mk-bar"><div class="mk-dots"><i></i><i></i><i></i></div><div class="mk-url">${url}</div></div>
          <div class="mk-body">
            <div class="mk-nav"><span class="mk-brand">${brand}</span><span class="mk-pill-outline">${cart}</span></div>
            <div class="mk-prods">${prods.map(([n, p], i) => `
              <div class="mk-prod">
                <div class="mk-prod-art">${svgs[i]}</div>
                <h4>${n}</h4>
                <div class="mk-prod-foot"><span>${p}</span><div class="mk-plus">+</div></div>
              </div>`).join('')}
            </div>
          </div>
        </div></div>`;
    }

    // ai
    const url = ar ? 'نموذج-ذكاء.تجريبي' : 'pulseai-studio.demo';
    const brand = ar ? 'بالس الذكي' : 'PULSE AI';
    const menu = ar ? ['نظرة عامة', 'الوكلاء', 'المسارات', 'التحليلات'] : ['Overview', 'AI Agents', 'Workflows', 'Analytics'];
    const kpis = ar
      ? [['٩٨.٤٪', 'الأتمتة'], ['١.٢ث', 'الاستجابة'], ['٤٢٠', 'مهام اليوم']]
      : [['98.4%', 'Automated'], ['1.2s', 'Latency'], ['420', 'Daily Tasks']];
    const chartLbl = ar ? 'معدل تدفق العمليات الذكية · مباشر' : 'AI WORKFLOW THROUGHPUT · LIVE';
    const cmdText = ar ? '> لخّص طلبات اليوم وجدول المتابعة...' : '> Summarize leads & schedule follow-ups...';
    const runBtn = ar ? 'تشغيل' : 'Run';
    const heights = [40, 56, 48, 72, 64, 84, 74, 92, 86, 98];

    return `
      <div class="mk-shell"><div class="mk-win">
        <div class="mk-bar"><div class="mk-dots"><i></i><i></i><i></i></div><div class="mk-url">${url}</div></div>
        <div class="mk-body">
          <div class="mk-ai-wrap">
            <div class="mk-side">
              <span class="mk-brand">${brand}</span>
              ${menu.map((m, i) => `<div class="mk-side-item${i === 1 ? ' on' : ''}">${m}</div>`).join('')}
            </div>
            <div class="mk-main">
              <div class="mk-metrics">${kpis.map(([v, l]) => `<div class="mk-box"><strong>${v}</strong><small>${l}</small></div>`).join('')}</div>
              <div class="mk-chart">
                <div class="mk-chart-lbl">${chartLbl}</div>
                <div class="mk-bars">${heights.map((h, i) => `<i style="height:${h}%" class="${i >= 7 ? 'hi' : ''}"></i>`).join('')}</div>
              </div>
              <div class="mk-cmd"><span>${cmdText}</span><span class="mk-pill-btn">${runBtn}</span></div>
            </div>
          </div>
        </div>
      </div></div>`;
  }

  let activeSlide = 0;
  const stageMockup = document.getElementById('stageMockup');
  const stageTag = document.getElementById('stageTag');
  const stageTitle = document.getElementById('stageTitle');
  const stageLiveLink = document.getElementById('stageLiveLink');
  const stageBar = document.getElementById('stageBar');
  const stageTabs = document.querySelectorAll('.stage-tab');
  const heroStage = document.getElementById('heroStage');

  function renderAllMockups() {
    document.querySelectorAll('[data-mockup]').forEach((el) => {
      el.innerHTML = buildMockupHTML(el.dataset.mockup, currentLang);
    });
    const item = stageConcepts[activeSlide];
    if (item && stageMockup) {
      stageMockup.innerHTML = buildMockupHTML(item.key, currentLang);
    }
    const modal = document.getElementById('projectModal');
    const modalMockup = document.getElementById('modalMockup');
    if (modal && modal.classList.contains('open') && modalMockup && modal.dataset.activeConcept) {
      modalMockup.innerHTML = buildMockupHTML(modal.dataset.activeConcept, currentLang);
    }
  }

  function updateStageCaption(idx) {
    const item = stageConcepts[idx];
    if (!item || !stageTitle || !stageTag) return;
    stageTitle.textContent = currentLang === 'ar' ? item.title_ar : item.title_en;
    stageTag.textContent = currentLang === 'ar' ? item.tag_ar : item.tag_en;
    if (stageLiveLink) {
      if (item.liveUrl) {
        stageLiveLink.href = item.liveUrl;
        stageLiveLink.hidden = false;
      } else {
        stageLiveLink.hidden = true;
      }
    }
  }

  function setStageSlide(idx) {
    activeSlide = idx;
    const item = stageConcepts[idx];
    if (!item || !stageMockup) return;

    stageMockup.classList.add('swapping');
    setTimeout(() => {
      stageMockup.innerHTML = buildMockupHTML(item.key, currentLang);
      updateStageCaption(idx);
      stageMockup.classList.remove('swapping');
    }, 150);

    stageTabs.forEach((t, i) => t.classList.toggle('active', i === idx));

    if (stageBar) {
      stageBar.style.transition = 'none';
      stageBar.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          stageBar.style.transition = 'width 4.5s linear';
          stageBar.style.width = '100%';
        });
      });
    }
  }

  let stageTimer = null;
  function startStageAutoplay() {
    clearInterval(stageTimer);
    stageTimer = setInterval(() => {
      setStageSlide((activeSlide + 1) % stageConcepts.length);
    }, 4500);
  }

  if (stageTabs.length) {
    stageTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.idx || 0);
        setStageSlide(idx);
        startStageAutoplay();
      });
    });
    setStageSlide(0);
    startStageAutoplay();
  }

  // Subtle 3D tilt on Hero Stage
  if (heroStage) {
    heroStage.addEventListener('mousemove', (e) => {
      const r = heroStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      heroStage.style.setProperty('--sx', `${x * 100}%`);
      heroStage.style.setProperty('--sy', `${y * 100}%`);
      heroStage.style.transform = `rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 7}deg)`;
    });
    heroStage.addEventListener('mouseleave', () => {
      heroStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ---------------- Render Portfolio Grid from Shared Data ---------------- */
  const projectsGrid = document.getElementById('projectsGrid');

  function renderPortfolioCards() {
    if (!projectsGrid || !window.NEXORA_PROJECTS) return;
    const lang = currentLang;
    const t = (obj) => (obj ? obj[lang] || obj.en : '');

    projectsGrid.innerHTML = window.NEXORA_PROJECTS.filter((p) => !p.hiddenFromHome).map((p) => {
      const caseLabel = lang === 'ar' ? 'دراسة الحالة' : 'View Case Study';
      const liveLabel = lang === 'ar' ? 'معاينة حية ↗' : 'Live Demo ↗';

      if (p.featured) {
        const featuredLiveLabel = lang === 'ar' ? 'تجربة الموقع الحي ↗' : 'Launch Live Demo ↗';
        const featuredCaseLabel = lang === 'ar' ? 'استعراض دراسة الحالة' : 'Explore Case Study';
        const gallery = Array.isArray(p.featuredGallery) && p.featuredGallery.length
          ? p.featuredGallery
          : [{ src: p.images.desktop, label: { en: 'Desktop', ar: 'الكمبيوتر' }, isMobile: false }];
        const highlights = (p.featuredHighlights && p.featuredHighlights[lang]) || [];

        return `
          <article class="portfolio-card is-featured" data-featured-project="${p.id}">
            <div class="featured-visual-col">
              <a href="${p.liveUrl || `case-study.html?project=${p.id}`}" class="portfolio-media featured-main-media" ${p.liveUrl ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${t(p.name)}">
                <img src="${gallery[0].src}" alt="${t(p.name)} preview" class="featured-main-img" loading="eager">
              </a>
              ${gallery.length > 1 ? `
                <div class="featured-thumbs" role="tablist" aria-label="${lang === 'ar' ? 'معاينة شاشات المشروع' : 'Project screens preview'}">
                  ${gallery.map((g, idx) => `
                    <button type="button" class="featured-thumb${idx === 0 ? ' active' : ''}" data-src="${g.src}" data-mobile="${g.isMobile ? '1' : '0'}" aria-selected="${idx === 0 ? 'true' : 'false'}">
                      <span class="ft-img-wrap${g.isMobile ? ' is-mobile' : ''}">
                        <img src="${g.src}" alt="${t(g.label)}" loading="lazy">
                      </span>
                      <span class="ft-label">${t(g.label)}</span>
                    </button>
                  `).join('')}
                </div>` : ''}
            </div>

            <div class="portfolio-body">
              <div class="featured-title-group">
                <span class="project-cat">${t(p.category)}</span>
                <h3>${t(p.name)}</h3>
                <p class="featured-subtitle">${t(p.subtitle)}</p>
              </div>
              <p class="portfolio-desc">${t(p.shortDesc)}</p>
              ${highlights.length ? `
                <ul class="featured-highlights">
                  ${highlights.map((h) => `<li><span class="fh-check" aria-hidden="true">✓</span><span>${h}</span></li>`).join('')}
                </ul>` : ''}
              <div class="portfolio-tech">
                ${p.tech.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
              </div>
              <div class="portfolio-actions featured-actions">
                ${p.liveUrl ? `<a href="${p.liveUrl}" class="btn btn-primary magnetic" target="_blank" rel="noopener noreferrer">${featuredLiveLabel}</a>` : ''}
                <a href="case-study.html?project=${p.id}" class="btn btn-ghost magnetic">${featuredCaseLabel}</a>
              </div>
            </div>
          </article>`;
      }

      return `
        <article class="portfolio-card">
          <a href="case-study.html?project=${p.id}" class="portfolio-media" aria-label="${t(p.name)}">
            <img src="${p.images.desktop}" alt="${t(p.name)} preview" loading="lazy">
          </a>
          <div class="portfolio-body">
            <div class="portfolio-meta">
              <span class="project-cat">${t(p.category)}</span>
            </div>
            <h3>${t(p.name)}</h3>
            <p class="portfolio-desc">${t(p.shortDesc)}</p>
            <div class="portfolio-tech">
              ${p.tech.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
            </div>
            <div class="portfolio-actions">
              <a href="case-study.html?project=${p.id}" class="btn btn-sm btn-primary magnetic">${caseLabel}</a>
              ${p.liveUrl ? `<a href="${p.liveUrl}" class="btn btn-sm btn-ghost magnetic" target="_blank" rel="noopener noreferrer">${liveLabel}</a>` : ''}
            </div>
          </div>
        </article>`;
    }).join('');

    // Wire interactive screenshot thumbnails inside Featured Project card
    projectsGrid.querySelectorAll('.featured-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.portfolio-card.is-featured');
        const mainImg = card && card.querySelector('.featured-main-img');
        const mainWrap = card && card.querySelector('.featured-main-media');
        if (!mainImg || !mainWrap) return;
        const nextSrc = btn.dataset.src;
        const isMobileShot = btn.dataset.mobile === '1';
        mainImg.src = nextSrc;
        mainWrap.classList.toggle('is-mobile-preview', isMobileShot);
        card.querySelectorAll('.featured-thumb').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', String(on));
        });
      });
    });
  }

  /* ---------------- Pure Bilingual Switching (EN <-> AR) ---------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('nexora_lang', lang);
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langToggle) langToggle.textContent = lang === 'en' ? 'عربي' : 'EN';

    document.querySelectorAll(`[data-${lang}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    document.querySelectorAll(`[data-${lang}-ph]`).forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute(`data-${lang}-ph`));
    });

    document.querySelectorAll(`[data-aria-${lang}]`).forEach((el) => {
      el.setAttribute('aria-label', el.getAttribute(`data-aria-${lang}`));
    });

    updateStageCaption(activeSlide);
    renderAllMockups();
    renderPortfolioCards();

    document.title =
      lang === 'ar'
        ? 'نيكسورا — استوديو رقمي | نصنع الجيل الرقمي القادم'
        : 'NEXORA CODE — Digital Studio | Building the Next Digital Era';
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const savedScrollY = window.scrollY;
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      window.scrollTo({ top: savedScrollY, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedScrollY, behavior: 'auto' });
      });
    });
  }

  /* ---------------- Mobile Menu ---------------- */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- Living Color Spectrum Engine (Perceptually Calibrated) ---------------- */
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollRatio = 0;

  if (!reducedMotion) {
    const startTime = performance.now();
    function tickColors(now) {
      const elapsedSec = (now - startTime) / 1000;
      const phase = (elapsedSec / 22 + scrollRatio * 0.65) % 1;
      const wave = (1 - Math.cos(phase * Math.PI * 2)) * 0.5;
      // Smooth wave: 154° (Emerald) -> 188° (Cyan) -> 216° (Electric Blue) -> 262° (Violet)
      const hue = 154 + wave * 108;

      // Boost lightness in blue/violet range (190°–275°) & switch to crisp white text on blue/violet
      const blueFactor = Math.max(0, Math.min(1, (hue - 188) / 65));
      const baseL = 44 + blueFactor * 14;      // 44% (emerald) -> 58% (vivid blue/violet)
      const brightL = 58 + blueFactor * 16;    // 58% -> 74% (always crisp on obsidian)
      const onEm = hue > 188 ? '#ffffff' : '#03120c';

      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--accent-h', hue.toFixed(1));
      rootStyle.setProperty('--accent-l', `${baseL.toFixed(1)}%`);
      rootStyle.setProperty('--accent-l-bright', `${brightL.toFixed(1)}%`);
      rootStyle.setProperty('--on-em', onEm);

      requestAnimationFrame(tickColors);
    }
    requestAnimationFrame(tickColors);
  }

  /* ---------------- Scroll Progress, Navbar & Active Section ---------------- */
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 40);

    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    scrollRatio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${scrollRatio * 100}%`;
    }

    const backToTop = document.getElementById('backToTop');
    if (backToTop) backToTop.classList.toggle('visible', y > 480);

    const offset = y + 180;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (!link) return;
      const active = offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight;
      link.classList.toggle('active', active);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Cursor Glow, Card Spotlight & Magnetic Buttons ---------------- */
  document.addEventListener(
    'mousemove',
    (e) => {
      if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
      document.querySelectorAll('.card').forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    },
    { passive: true }
  );

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.14;
      const dy = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ---------------- Scroll Reveal Choreography ---------------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
      io.observe(el);
    });
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* ---------------- Project Concept Modal ---------------- */
  const modal = document.getElementById('projectModal');
  const modalMockup = document.getElementById('modalMockup');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function openModal(card) {
    if (!modal) return;
    const concept = card.dataset.concept || 'business';
    const liveUrl = card.dataset.liveUrl || '';
    modal.dataset.activeConcept = concept;
    if (modalMockup) modalMockup.innerHTML = buildMockupHTML(concept, currentLang);
    modalTitle.textContent = card.getAttribute(`data-modal-title-${currentLang}`) || '';
    modalDesc.textContent = card.getAttribute(`data-modal-desc-${currentLang}`) || '';
    if (modalLiveLink) {
      if (liveUrl) {
        modalLiveLink.href = liveUrl;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();
    modal.addEventListener('keydown', trapFocus);
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modal.removeEventListener('keydown', trapFocus);
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', card.getAttribute('data-modal-title-en') || 'Preview concept');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------------- Inquiry Form & WhatsApp Composer ---------------- */
  const form = document.getElementById('projectForm');
  const formStatus = document.getElementById('formStatus');
  const sendWaBtn = document.getElementById('sendWhatsAppBtn');

  function getBriefValues() {
    const serviceSelect = document.getElementById('serviceType');
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const budgetSelect = document.getElementById('clientBudget');
    const budgetOpt = budgetSelect && budgetSelect.options[budgetSelect.selectedIndex];
    const timelineSelect = document.getElementById('clientTimeline');
    const timelineOpt = timelineSelect && timelineSelect.options[timelineSelect.selectedIndex];
    return {
      name: document.getElementById('clientName').value.trim(),
      email: document.getElementById('clientEmail').value.trim(),
      service: selectedOption ? selectedOption.textContent.trim() : serviceSelect.value,
      company: document.getElementById('companyName').value.trim(),
      budget: budgetSelect && budgetSelect.value ? (budgetOpt ? budgetOpt.textContent.trim() : budgetSelect.value) : '',
      timeline: timelineSelect && timelineSelect.value ? (timelineOpt ? timelineOpt.textContent.trim() : timelineSelect.value) : '',
      brief: document.getElementById('projectBrief').value.trim()
    };
  }

  function clearInvalidFields() {
    if (!form) return;
    form.querySelectorAll('.field.is-invalid').forEach((f) => f.classList.remove('is-invalid'));
  }

  function markInvalid(id) {
    const el = document.getElementById(id);
    const field = el && el.closest('.field');
    if (field) field.classList.add('is-invalid');
  }

  if (form) {
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => {
        const field = el.closest('.field');
        if (field) field.classList.remove('is-invalid');
      });
    });
  }

  function setStatus(message, state = 'info') {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle('error', state === true || state === 'error');
    formStatus.classList.toggle('success', state === 'success');
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearInvalidFields();

      // Anti-bot Honeypot check
      const honey = document.getElementById('formHoney');
      if (honey && honey.value.trim() !== '') {
        form.reset();
        return;
      }

      // Client-side rate limit (45s cooldown between successful submissions)
      const nowMs = Date.now();
      const lastSubmit = Number(localStorage.getItem('nexora_last_submit') || 0);
      if (lastSubmit && nowMs - lastSubmit < 45000) {
        const waitSec = Math.ceil((45000 - (nowMs - lastSubmit)) / 1000);
        setStatus(
          currentLang === 'ar'
            ? `يرجى الانتظار ${waitSec} ثانية قبل إرسال طلب جديد.`
            : `Please wait ${waitSec}s before sending another inquiry.`,
          'error'
        );
        return;
      }

      const vals = getBriefValues();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!vals.name || !vals.email || !vals.brief) {
        if (!vals.name) markInvalid('clientName');
        if (!vals.email) markInvalid('clientEmail');
        if (!vals.brief) markInvalid('projectBrief');
        setStatus(
          currentLang === 'ar'
            ? 'يرجى تعبئة الحقول المطلوبة: الاسم، البريد الإلكتروني، وتفاصيل المشروع.'
            : 'Please complete the required fields: name, email address, and project brief.',
          'error'
        );
        return;
      }
      if (!emailPattern.test(vals.email)) {
        markInvalid('clientEmail');
        setStatus(
          currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.',
          'error'
        );
        return;
      }

      const submitBtn = form.querySelector('.form-submit');
      const submitSpan = submitBtn && submitBtn.querySelector('span');
      const prevBtnText = submitSpan ? submitSpan.textContent : '';
      if (submitBtn) submitBtn.disabled = true;
      if (submitSpan) {
        submitSpan.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
      }
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(FORM_SUBMIT_ENDPOINT, {
          method: 'POST',
          signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: vals.name,
            email: vals.email,
            _replyto: vals.email,
            _subject: `NEXORA CODE — New Inquiry: ${vals.service} (${vals.name})`,
            _template: 'table',
            _captcha: 'false',
            _honey: '',
            service: vals.service,
            company: vals.company || '—',
            budget: vals.budget || (currentLang === 'ar' ? 'لم تتحدد بعد' : 'Not decided yet'),
            timeline: vals.timeline || (currentLang === 'ar' ? 'مرن' : 'Flexible'),
            message: vals.brief
          })
        });
        clearTimeout(timer);
        const data = await res.json().catch(() => ({}));
        const ok = res.ok && (data.success === true || data.success === 'true' || Object.keys(data).length === 0);
        if (!ok) throw new Error(data.message || 'Form submission failed');
        localStorage.setItem('nexora_last_submit', String(Date.now()));
        setStatus(
          currentLang === 'ar'
            ? 'تم استلام طلب مشروعك بنجاح! سنراجع التفاصيل ونرد عليك قريباً.'
            : 'Your project inquiry was sent successfully! We will review and reply shortly.',
          'success'
        );
        form.reset();
      } catch (err) {
        // Graceful fallback: never leave the visitor at a dead end — open a prefilled email draft
        const mailSubject = encodeURIComponent(`NEXORA CODE — ${vals.service} (${vals.name})`);
        const mailBody = encodeURIComponent(
          [
            `${currentLang === 'ar' ? 'الاسم' : 'Name'}: ${vals.name}`,
            `${currentLang === 'ar' ? 'البريد' : 'Email'}: ${vals.email}`,
            vals.company ? `${currentLang === 'ar' ? 'العلامة/الشركة' : 'Company'}: ${vals.company}` : null,
            `${currentLang === 'ar' ? 'الخدمة' : 'Service'}: ${vals.service}`,
            vals.budget ? `${currentLang === 'ar' ? 'الميزانية' : 'Budget'}: ${vals.budget}` : null,
            vals.timeline ? `${currentLang === 'ar' ? 'موعد البدء' : 'Start'}: ${vals.timeline}` : null,
            '',
            vals.brief
          ].filter((l) => l !== null).join('\n')
        );
        window.location.href = `mailto:nxoracode@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        setStatus(
          currentLang === 'ar'
            ? 'تعذر الإرسال المباشر، فتحنا لك رسالة بريد جاهزة بالتفاصيل — أو أرسلها عبر واتساب.'
            : 'Direct send was unavailable — we opened a ready email draft with your details, or use WhatsApp.',
          'error'
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitSpan) {
          submitSpan.textContent = prevBtnText || (currentLang === 'ar' ? 'إرسال طلب المشروع' : 'Submit Inquiry');
        }
      }
    });
  }

  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      clearInvalidFields();
      const vals = getBriefValues();

      if (!vals.name || !vals.brief) {
        if (!vals.name) markInvalid('clientName');
        if (!vals.brief) markInvalid('projectBrief');
        setStatus(
          currentLang === 'ar'
            ? 'يرجى كتابة الاسم وتفاصيل المشروع لإرسال الطلب عبر واتساب.'
            : 'Please enter your name and project details to send via WhatsApp.',
          'error'
        );
        return;
      }

      const lines =
        currentLang === 'ar'
          ? [
              'مرحباً نيكسورا، أود بدء مشروع رقمي جديد:',
              `الاسم: ${vals.name}`,
              vals.company ? `العلامة/الشركة: ${vals.company}` : null,
              vals.email ? `البريد: ${vals.email}` : null,
              `الخدمة: ${vals.service}`,
              vals.budget ? `الميزانية التقديرية: ${vals.budget}` : null,
              vals.timeline ? `موعد البدء المتوقع: ${vals.timeline}` : null,
              `التفاصيل: ${vals.brief}`
            ]
          : [
              'Hello NEXORA, I would like to start a new digital project:',
              `Name: ${vals.name}`,
              vals.company ? `Brand/Company: ${vals.company}` : null,
              vals.email ? `Email: ${vals.email}` : null,
              `Service: ${vals.service}`,
              vals.budget ? `Estimated Budget: ${vals.budget}` : null,
              vals.timeline ? `Expected Start: ${vals.timeline}` : null,
              `Brief: ${vals.brief}`
            ];

      const waUrl = `https://wa.me/966505639904?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setStatus(
        currentLang === 'ar'
          ? 'تم تجهيز رسالتك وفتح واتساب — أرسل الرسالة هناك وسنرد عليك فوراً.'
          : 'Your message is ready in WhatsApp — hit send there and we will reply shortly.',
        'success'
      );
    });
  }
})();
