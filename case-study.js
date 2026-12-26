/* ==========================================================================
   NEXORA CODE — Case Study Page Controller
   ========================================================================== */

(function () {
  'use strict';

  const projects = window.NEXORA_PROJECTS || [];
  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const scrollProgress = document.getElementById('scrollProgress');
  const cursorGlow = document.getElementById('cursorGlow');

  let currentLang = localStorage.getItem('nexora_lang') || 'en';

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('project') || 'goalgetter';
  const project = projects.find((p) => p.id === requestedId) || projects[0];

  function renderCaseStudy(lang) {
    if (!project) return;
    const t = (obj) => (obj ? obj[lang] || obj.en : '');

    document.title = `${t(project.name)} — ${lang === 'ar' ? 'دراسة حالة | نيكسورا كود' : 'Case Study | NEXORA CODE'}`;

    document.getElementById('csCategory').textContent = t(project.category);
    document.getElementById('csStatus').textContent = t(project.status);
    document.getElementById('csTitle').textContent = t(project.name);
    document.getElementById('csLead').textContent = t(project.shortDesc);

    const heroImg = document.getElementById('csHeroImg');
    heroImg.src = project.images.desktop;
    heroImg.alt = `${t(project.name)} desktop preview`;

    const heroPreview = document.getElementById('csHeroPreview');
    const heroChrome = document.getElementById('csHeroChrome');
    const heroUrl = document.getElementById('csHeroUrl');
    if (heroPreview) heroPreview.classList.toggle('is-prominent', Boolean(project.prominentHero));
    if (heroChrome) heroChrome.hidden = !project.prominentHero;
    if (heroUrl && project.liveUrl) heroUrl.textContent = `nexora.studio/${project.liveUrl.replace(/\/index\.html$/, '')}`;

    // Optional Live Video Showcase
    const vidSec = document.getElementById('csVideoSec');
    const vidEl = document.getElementById('csShowcaseVideo');
    const vidSrc = document.getElementById('csShowcaseSrc');
    if (vidSec && vidEl && vidSrc) {
      if (project.videoShowcase && project.videoShowcase.src) {
        vidSec.hidden = false;
        document.getElementById('csVideoTitle').textContent = t(project.videoShowcase.title);
        document.getElementById('csVideoSub').textContent = t(project.videoShowcase.subtitle);
        document.getElementById('csVideoNote').textContent = t(project.videoShowcase.note);
        const vidUrlEl = document.getElementById('csVideoUrl');
        if (vidUrlEl) vidUrlEl.textContent = `${project.id} · interactive recording`;
        vidEl.poster = project.videoShowcase.poster || '';
        if (vidSrc.getAttribute('src') !== project.videoShowcase.src) {
          vidSrc.src = project.videoShowcase.src;
          vidEl.load();
        }
        const audioBtn = document.getElementById('csAudioToggle');
        const audioIcon = document.getElementById('csAudioIcon');
        const audioLbl = document.getElementById('csAudioLabel');
        if (audioBtn) {
          if (project.videoShowcase.hasEmbeddedAudio) {
            audioBtn.hidden = false;
            const updateAudioUI = (unmuted) => {
              audioBtn.setAttribute('aria-pressed', String(unmuted));
              if (audioIcon) audioIcon.textContent = unmuted ? '🔊' : '🔇';
              if (audioLbl) {
                audioLbl.textContent = unmuted
                  ? (lang === 'ar' ? 'كتم الموسيقى' : 'Mute Ambient Audio')
                  : (lang === 'ar' ? 'تشغيل الموسيقى الهادئة' : 'Unmute Ambient Audio');
              }
            };
            updateAudioUI(!vidEl.muted);
            if (!audioBtn.dataset.bound) {
              audioBtn.dataset.bound = '1';
              audioBtn.addEventListener('click', () => {
                vidEl.muted = !vidEl.muted;
                if (!vidEl.muted && vidEl.paused) vidEl.play().catch(() => {});
                updateAudioUI(!vidEl.muted);
              });
              vidEl.addEventListener('volumechange', () => updateAudioUI(!vidEl.muted && vidEl.volume > 0));
            }
          } else {
            audioBtn.hidden = true;
          }
        }

        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced) {
          vidEl.muted = true;
          const p = vidEl.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          vidEl.removeAttribute('autoplay');
          vidEl.pause();
        }
      } else {
        vidSec.hidden = true;
        vidEl.pause();
      }
    }

    // Optional Visual User Journey
    const jSec = document.getElementById('csJourneySec');
    const jGrid = document.getElementById('csJourneyGrid');
    if (jSec && jGrid) {
      if (project.journeySteps && project.journeySteps.length) {
        jSec.hidden = false;
        jGrid.innerHTML = project.journeySteps
          .map(
            (st, idx) => `
          <article class="journey-step reveal visible">
            <span class="js-num">${st.num || `0${idx + 1}`}</span>
            <h3>${t(st.title)}</h3>
            <p>${t(st.desc)}</p>
          </article>`
          )
          .join('');
      } else {
        jSec.hidden = true;
        jGrid.innerHTML = '';
      }
    }

    const liveLinks = [document.getElementById('csHeroLive'), document.getElementById('csFinalLive')];
    liveLinks.forEach((a) => {
      if (!a) return;
      if (project.liveUrl) {
        a.href = project.liveUrl;
        a.hidden = false;
      } else {
        a.hidden = true;
      }
    });

    const ghLink = document.getElementById('csFinalGithub');
    if (ghLink) {
      if (project.githubUrl) {
        ghLink.href = project.githubUrl;
        ghLink.hidden = false;
      } else {
        ghLink.hidden = true;
      }
    }

    document.getElementById('csWhat').textContent = t(project.overview.what);
    document.getElementById('csPurpose').textContent = t(project.overview.purpose);
    document.getElementById('csAudience').textContent = t(project.overview.audience);
    document.getElementById('csHonesty').textContent = t(project.honestyNote);

    document.getElementById('csChallenge').textContent = t(project.challenge);
    document.getElementById('csSolution').textContent = t(project.solution);

    // Features
    const featWrap = document.getElementById('csFeatures');
    featWrap.classList.toggle('cols-2', project.features.length === 4);
    featWrap.innerHTML = project.features
      .map(
        (f, i) => `
      <article class="feature-item">
        <span class="feature-num">0${i + 1}</span>
        <h3>${t(f.title)}</h3>
        <p>${t(f.desc)}</p>
      </article>`
      )
      .join('');

    // Tech Stack
    const stackLabels = {
      frontend: lang === 'ar' ? 'الواجهة الأمامية' : 'Frontend',
      backend: lang === 'ar' ? 'الواجهة الخلفية / البناء' : 'Backend / Build',
      database: lang === 'ar' ? 'قاعدة البيانات' : 'Database',
      integrations: lang === 'ar' ? 'التكاملات' : 'Integrations'
    };
    const stackWrap = document.getElementById('csStack');
    stackWrap.innerHTML = Object.entries(project.stack)
      .map(
        ([k, items]) => `
      <div class="stack-card">
        <h3>${stackLabels[k] || k}</h3>
        <div class="stack-pills">${items.map((item) => `<span class="stack-pill">${item}</span>`).join('')}</div>
      </div>`
      )
      .join('');

    // Gallery
    const galSec = document.getElementById('csGallery');
    if (galSec) galSec.classList.toggle('use-device-frames', Boolean(project.useDeviceFrames));

    const galD = document.getElementById('csGalDesktop');
    const galM = document.getElementById('csGalMobile');
    const galS = document.getElementById('csGalScreen');
    galD.src = project.images.desktop;
    galD.alt = `${t(project.name)} desktop screenshot`;
    galM.src = project.images.mobile;
    galM.alt = `${t(project.name)} mobile screenshot`;
    galS.src = project.images.screen;
    galS.alt = `${t(project.name)} feature screen`;

    const galExtra = document.getElementById('csGalExtra');
    if (galExtra) {
      if (project.extraScreens && project.extraScreens.length) {
        galExtra.hidden = false;
        galExtra.innerHTML = project.extraScreens
          .map(
            (item) => {
              const isMob = item.device === 'mobile';
              return `
          <figure class="gallery-frame${isMob ? ' is-mobile-device' : ' is-desktop-device'} reveal visible">
            <div class="gallery-img-wrap${isMob ? ' mobile-wrap' : ''}">
              <img src="${item.src}" alt="${t(item.caption)}" loading="lazy">
            </div>
            <figcaption>${t(item.caption)}</figcaption>
          </figure>`;
            }
          )
          .join('');
      } else {
        galExtra.hidden = true;
        galExtra.innerHTML = '';
      }
    }

    document.getElementById('csFinalTitle').textContent =
      lang === 'ar' ? `جرّب ${t(project.name)} أو تصفّح باقي الأعمال` : `Explore ${t(project.name)} or browse more projects`;

    // Bottom project switcher
    const switcher = document.getElementById('csSwitcher');
    switcher.innerHTML = projects
      .map(
        (p) => `
      <a href="case-study.html?project=${p.id}" class="switch-link${p.id === project.id ? ' current' : ''}">
        <small>${t(p.category)}</small>
        <strong>${t(p.name)}</strong>
      </a>`
      )
      .join('');
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('nexora_lang', lang);
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langToggle) langToggle.textContent = lang === 'en' ? 'عربي' : 'EN';

    document.querySelectorAll(`[data-${lang}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
    document.querySelectorAll(`[data-aria-${lang}]`).forEach((el) => {
      el.setAttribute('aria-label', el.getAttribute(`data-aria-${lang}`));
    });

    renderCaseStudy(lang);
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }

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

  /* Living color + scroll progress */
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollRatio = 0;

  if (!reducedMotion) {
    const startTime = performance.now();
    function tickColors(now) {
      const elapsedSec = (now - startTime) / 1000;
      const phase = (elapsedSec / 22 + scrollRatio * 0.65) % 1;
      const wave = (1 - Math.cos(phase * Math.PI * 2)) * 0.5;
      const hue = 154 + wave * 108;
      const blueFactor = Math.max(0, Math.min(1, (hue - 195) / 65));
      const baseL = 42 + blueFactor * 20;
      const brightL = 58 + blueFactor * 16;
      const onEm = hue > 218 ? '#ffffff' : '#03120c';

      const rs = document.documentElement.style;
      rs.setProperty('--accent-h', hue.toFixed(1));
      rs.setProperty('--accent-l', `${baseL.toFixed(1)}%`);
      rs.setProperty('--accent-l-bright', `${brightL.toFixed(1)}%`);
      rs.setProperty('--on-em', onEm);
      requestAnimationFrame(tickColors);
    }
    requestAnimationFrame(tickColors);
  }

  window.addEventListener(
    'scroll',
    () => {
      const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      scrollRatio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
      if (scrollProgress) scrollProgress.style.width = `${scrollRatio * 100}%`;
    },
    { passive: true }
  );

  document.addEventListener(
    'mousemove',
    (e) => {
      if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
    },
    { passive: true }
  );

  /* Gallery Lightbox Modal */
  const lb = document.getElementById('csLightbox');
  const lbImg = document.getElementById('csLightboxImg');
  const lbCap = document.getElementById('csLightboxCap');
  const lbClose = document.getElementById('csLightboxClose');

  function openLightbox(src, caption) {
    if (!lb || !lbImg || !src) return;
    lbImg.src = src;
    lbImg.alt = caption || '';
    if (lbCap) lbCap.textContent = caption || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const img = e.target.closest('.gallery-img-wrap img, #csHeroImg');
    if (!img) return;
    const fig = img.closest('figure');
    const cap = fig?.querySelector('figcaption')?.textContent || img.alt || '';
    openLightbox(img.currentSrc || img.src, cap);
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox();
  });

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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
})();
