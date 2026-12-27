/** ==========================================================================
   PulseAI — Interactive Bilingual AI Operations SaaS Concept
   Simulated client-side data, inline SVG charts, scripted chat & workflows
   ========================================================================== */

(function () {
  'use strict';

  const html = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let lang = localStorage.getItem('nexora_lang') || 'ar';
  let theme = localStorage.getItem('pulseai_theme') || 'dark';
  let activeView = 'overview';
  let activeRange = '7d';
  let activeBilling = 'monthly';
  let feedEnabled = true;
  let feedTimer = null;
  let workflowRunning = false;
  let activeAgentId = 'sara';
  let inboxFilter = 'all';
  let activeThreadId = 't1';
  let wsNameAr = 'مجموعة النخبة التجارية';
  let wsNameEn = 'Al-Nukhbah Trading';

  const viewTitles = {
    overview: { ar: 'نظرة عامة على العمليات', en: 'Operations Overview' },
    agents: { ar: 'الوكلاء والمحادثة التجريبية', en: 'AI Agents & Scripted Chat' },
    workflows: { ar: 'مسارات العمل المرئية', en: 'Visual Workflows' },
    analytics: { ar: 'تحليلات الأداء', en: 'Performance Analytics' },
    inbox: { ar: 'صندوق الوارد الموحّد', en: 'Unified Operations Inbox' },
    settings: { ar: 'إعدادات مساحة العمل', en: 'Workspace Settings' }
  };

  /* ------------------------------------------------------------------------
     Sample Data (100% Simulated)
     ------------------------------------------------------------------------ */
  const defaultAgents = () => [
    {
      id: 'sara',
      avatar_ar: 'س',
      avatar_en: 'S',
      name_ar: 'سارة · وكيلة الدعم',
      name_en: 'Sara · Support Agent',
      role_ar: 'فرز التذاكر والرد الفوري',
      role_en: 'Ticket triage & instant replies',
      online: true,
      tasks: 642,
      accuracy: 97.2
    },
    {
      id: 'rashid',
      avatar_ar: 'ر',
      avatar_en: 'R',
      name_ar: 'راشد · متابعة المبيعات',
      name_en: 'Rashid · Sales Follow-up',
      role_ar: 'تأهيل الفرص وعروض الأسعار',
      role_en: 'Lead qualification & quotes',
      online: true,
      tasks: 384,
      accuracy: 95.8
    },
    {
      id: 'noura',
      avatar_ar: 'ن',
      avatar_en: 'N',
      name_ar: 'نورة · التقارير اليومية',
      name_en: 'Noura · Reporting Agent',
      role_ar: 'ملخصات KPI وتنبيهات SLA',
      role_en: 'KPI digests & SLA alerts',
      online: true,
      tasks: 291,
      accuracy: 98.4
    },
    {
      id: 'faisal',
      avatar_ar: 'ف',
      avatar_en: 'F',
      name_ar: 'فيصل · فرز الفوترة',
      name_en: 'Faisal · Billing Triage',
      role_ar: 'استفسارات الفواتير والاشتراكات',
      role_en: 'Invoice & renewal queries',
      online: false,
      tasks: 165,
      accuracy: 94.1
    }
  ];

  const defaultWorkflowSteps = () => [
    {
      id: 'trigger',
      type: 'trigger',
      type_ar: 'مشغّل',
      type_en: 'Trigger',
      title_ar: 'استلام رسالة عميل جديدة',
      title_en: 'New Inbound Message',
      desc_ar: 'قناة المراسلة أو البريد الإلكتروني',
      desc_en: 'Messaging channel or support email',
      enabled: true,
      log_ar: 'تم التقاط طلب تجريبي #4912 من عميل في الرياض (قناة المراسلة).',
      log_en: 'Captured sample inquiry #4912 from Riyadh customer (Messaging).'
    },
    {
      id: 'condition',
      type: 'condition',
      type_ar: 'شرط',
      type_en: 'Condition',
      title_ar: 'فحص النية وأولوية VIP',
      title_en: 'Intent & VIP Priority Check',
      desc_ar: 'ثقة التصنيف ≥ 85% أو حساب مؤسسي',
      desc_en: 'Confidence >= 85% or enterprise account',
      enabled: true,
      log_ar: 'التصنيف: استفسار عرض سعر (ثقة محاكاة 93%) · المسار: أولوية عالية.',
      log_en: 'Classified: Quote Inquiry (93% simulated confidence) · High Priority.'
    },
    {
      id: 'action1',
      type: 'action',
      type_ar: 'إجراء ١',
      type_en: 'Action 1',
      title_ar: 'رد فوري عبر الوكيل راشد',
      title_en: 'Instant Reply via Agent Rashid',
      desc_ar: 'إرسال ملخص الباقات بالريال السعودي',
      desc_en: 'Send structured SAR pricing summary',
      enabled: true,
      log_ar: 'أرسل الوكيل راشد رداً أولياً باللغة العربية خلال 1.2 ثانية.',
      log_en: 'Agent Rashid dispatched bilingual response in 1.2s (simulated).'
    },
    {
      id: 'action2',
      type: 'action',
      type_ar: 'إجراء ٢',
      type_en: 'Action 2',
      title_ar: 'تحديث CRM وإشعار المدير',
      title_en: 'Log to CRM & Notify Manager',
      desc_ar: 'تسجيل الفرصة في التقرير اليومي',
      desc_en: 'Record deal in daily KPI digest',
      enabled: true,
      log_ar: 'تم تحديث سجل CRM التجريبي وإضافة الحدث لتقرير نورة اليومي.',
      log_en: 'Updated sample CRM record and appended event to Noura daily digest.'
    }
  ];

  const defaultThreads = () => [
    {
      id: 't1',
      customer_ar: 'شركة المدار اللوجستية',
      customer_en: 'Al-Madar Logistics',
      channel_ar: 'قناة المراسلة',
      channel_en: 'Messaging',
      status: 'human',
      time_ar: 'منذ ٣ د',
      time_en: '3m ago',
      agent_ar: 'سارة',
      agent_en: 'Sara',
      snippet_ar: 'نحتاج تعديل صلاحيات المستخدمين لفرع جدة...',
      snippet_en: 'We need custom user permissions for our Jeddah branch...',
      messages: [
        {
          from: 'customer',
          ar: 'السلام عليكم، نحتاج تعديل صلاحيات 12 مستخدماً لفرع جدة قبل بداية الشهر.',
          en: 'Hello, we need custom role permissions for 12 users in our Jeddah branch before month start.'
        },
        {
          from: 'agent',
          ar: 'أهلاً بكم! قمت بتجهيز ملخص الصلاحيات المقترحة، وبما أن الطلب يتضمن صلاحيات مؤسسية تم تحويله لمختص الحسابات للموافقة.',
          en: 'Welcome! I drafted the recommended role matrix and flagged this enterprise permission change for a human specialist.'
        }
      ]
    },
    {
      id: 't2',
      customer_ar: 'متجر أفق للأجهزة',
      customer_en: 'Ofoq Electronics',
      channel_ar: 'البريد الإلكتروني',
      channel_en: 'Email',
      status: 'resolved',
      time_ar: 'منذ ١١ د',
      time_en: '11m ago',
      agent_ar: 'راشد',
      agent_en: 'Rashid',
      snippet_ar: 'كم تكلفة باقة النمو عند الدفع السنوي؟',
      snippet_en: 'What is the Growth plan rate with annual billing?',
      messages: [
        {
          from: 'customer',
          ar: 'مرحباً، كم تكلفة باقة النمو عند الاشتراك السنوي؟',
          en: 'Hi, what is the Growth plan price on annual billing?'
        },
        {
          from: 'agent',
          ar: 'باقة النمو التوضيحية تبلغ 1,752 ر.س شهرياً عند الفوترة السنوية (توفير 20%) وتشمل 6 وكلاء وتحليلات 90 يوماً.',
          en: 'The sample Growth plan is 1,752 SAR/month billed annually (20% savings), including 6 agents and 90-day analytics.'
        }
      ]
    },
    {
      id: 't3',
      customer_ar: 'عيادات رعاية الحديثة',
      customer_en: 'Modern Care Clinics',
      channel_ar: 'تذكرة دعم',
      channel_en: 'Support Ticket',
      status: 'human',
      time_ar: 'منذ ٢٤ د',
      time_en: '24m ago',
      agent_ar: 'فيصل',
      agent_en: 'Faisal',
      snippet_ar: 'استفسار حول الفاتورة الضريبية للربع الثاني...',
      snippet_en: 'Question regarding Q2 VAT invoice breakdown...',
      messages: [
        {
          from: 'customer',
          ar: 'نرجو تزويدنا بنسخة محدثة من الفاتورة الضريبية برقم المنشأة الجديد.',
          en: 'Please share an updated VAT invoice reflecting our new registration number.'
        },
        {
          from: 'agent',
          ar: 'تم التحقق من رقم الطلب وتحويله لفريق الفوترة لإصدار النسخة المحدثة (محاكاة).',
          en: 'Order reference verified and routed to billing staff for reissue (simulated).'
        }
      ]
    },
    {
      id: 't4',
      customer_ar: 'مجموعة روافد الغذائية',
      customer_en: 'Rawafid Foods Group',
      channel_ar: 'قناة المراسلة',
      channel_en: 'Messaging',
      status: 'resolved',
      time_ar: 'منذ ٤٢ د',
      time_en: '42m ago',
      agent_ar: 'نورة',
      agent_en: 'Noura',
      snippet_ar: 'تم إرسال التقرير الأسبوعي لفريق العمليات.',
      snippet_en: 'Weekly operations digest delivered to ops leads.',
      messages: [
        {
          from: 'customer',
          ar: 'هل يمكن إرسال ملخص أداء هذا الأسبوع للإدارة؟',
          en: 'Can you send this week’s performance digest to management?'
        },
        {
          from: 'agent',
          ar: 'بالتأكيد! تم تجهيز وإرسال الملخص الأسبوعي التجريبي بمعدل أتمتة 78.4% ومتوسط رد 1.4 ثانية.',
          en: 'Done! The simulated weekly digest (78.4% automation rate, 1.4s avg latency) has been dispatched.'
        }
      ]
    }
  ];

  const feedPool = [
    { cat: 'support', tag_ar: 'دعم', tag_en: 'Support', ar: 'الوكيلة سارة أغلقت تذكرة #4890 تلقائياً خلال 1.1 ثانية', en: 'Agent Sara auto-resolved ticket #4890 in 1.1s' },
    { cat: 'sales', tag_ar: 'مبيعات', tag_en: 'Sales', ar: 'الوكيل راشد أرسل متابعة عرض سعر لطلب #4821', en: 'Agent Rashid sent a quote follow-up for inquiry #4821' },
    { cat: 'report', tag_ar: 'تقارير', tag_en: 'Report', ar: 'الوكيلة نورة أنشأت ملخص SLA الصباحي لفرع الرياض', en: 'Agent Noura compiled the Riyadh morning SLA digest' },
    { cat: 'workflow', tag_ar: 'مسار', tag_en: 'Workflow', ar: 'مسار فرز VIP وجّه استفساراً مؤسسياً إلى الفريق البشري', en: 'VIP Triage flow escalated an enterprise query to a specialist' },
    { cat: 'support', tag_ar: 'دعم', tag_en: 'Support', ar: 'الوكيلة سارة أجابت على استفسار حالة الشحنة #9042', en: 'Agent Sara answered shipment tracking query #9042' },
    { cat: 'sales', tag_ar: 'مبيعات', tag_en: 'Sales', ar: 'الوكيل راشد أهّل فرصة جديدة من قطاع التجزئة (جدة)', en: 'Agent Rashid qualified a new retail lead (Jeddah)' }
  ];

  const analyticsDatasets = {
    '7d': {
      sub_ar: 'عينة آخر ٧ أيام',
      sub_en: 'Last 7 days sample',
      summary: [
        { label_ar: 'إجمالي المهام المؤتمتة', label_en: 'Total Automated Tasks', value: '9,420' },
        { label_ar: 'متوسط سرعة الاستجابة', label_en: 'Avg. Response Time', value_ar: '1.4 ث', value_en: '1.4s' },
        { label_ar: 'ساعات العمل الموفّرة (تقديري)', label_en: 'Est. Hours Saved (Sample)', value_ar: '312 ساعة', value_en: '312 hrs' }
      ],
      labels_ar: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      labels_en: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      values: [1120, 1480, 1390, 1610, 1520, 1340, 960],
      bars: [
        { name_ar: 'سارة', name_en: 'Sara', val: 4120, color: '#8b5cf6' },
        { name_ar: 'راشد', name_en: 'Rashid', val: 2540, color: '#22d3ee' },
        { name_ar: 'نورة', name_en: 'Noura', val: 1810, color: '#6366f1' },
        { name_ar: 'فيصل', name_en: 'Faisal', val: 950, color: '#34d399' }
      ]
    },
    '30d': {
      sub_ar: 'عينة آخر ٣٠ يوماً',
      sub_en: 'Last 30 days sample',
      summary: [
        { label_ar: 'إجمالي المهام المؤتمتة', label_en: 'Total Automated Tasks', value: '38,640' },
        { label_ar: 'متوسط سرعة الاستجابة', label_en: 'Avg. Response Time', value_ar: '1.5 ث', value_en: '1.5s' },
        { label_ar: 'ساعات العمل الموفّرة (تقديري)', label_en: 'Est. Hours Saved (Sample)', value_ar: '1,280 ساعة', value_en: '1,280 hrs' }
      ],
      labels_ar: ['أسبوع ١', 'أسبوع ٢', 'أسبوع ٣', 'أسبوع ٤'],
      labels_en: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      values: [8400, 9650, 10120, 10470],
      bars: [
        { name_ar: 'سارة', name_en: 'Sara', val: 16800, color: '#8b5cf6' },
        { name_ar: 'راشد', name_en: 'Rashid', val: 10200, color: '#22d3ee' },
        { name_ar: 'نورة', name_en: 'Noura', val: 7440, color: '#6366f1' },
        { name_ar: 'فيصل', name_en: 'Faisal', val: 4200, color: '#34d399' }
      ]
    },
    '90d': {
      sub_ar: 'عينة آخر ٩٠ يوماً',
      sub_en: 'Last 90 days sample',
      summary: [
        { label_ar: 'إجمالي المهام المؤتمتة', label_en: 'Total Automated Tasks', value: '112,890' },
        { label_ar: 'متوسط سرعة الاستجابة', label_en: 'Avg. Response Time', value_ar: '1.3 ث', value_en: '1.3s' },
        { label_ar: 'ساعات العمل الموفّرة (تقديري)', label_en: 'Est. Hours Saved (Sample)', value_ar: '3,740 ساعة', value_en: '3,740 hrs' }
      ],
      labels_ar: ['الشهر ١', 'الشهر ٢', 'الشهر ٣'],
      labels_en: ['Month 1', 'Month 2', 'Month 3'],
      values: [31400, 38900, 42590],
      bars: [
        { name_ar: 'سارة', name_en: 'Sara', val: 49200, color: '#8b5cf6' },
        { name_ar: 'راشد', name_en: 'Rashid', val: 29800, color: '#22d3ee' },
        { name_ar: 'نورة', name_en: 'Noura', val: 21500, color: '#6366f1' },
        { name_ar: 'فيصل', name_en: 'Faisal', val: 12390, color: '#34d399' }
      ]
    }
  };

  let agents = defaultAgents();
  let workflowSteps = defaultWorkflowSteps();
  let threads = defaultThreads();
  let feedItems = [];
  let feedPoolIndex = 0;
  let chatHistory = [];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function t(ar, en) {
    return lang === 'ar' ? ar : en;
  }

  function nowClock() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function showToast(arMsg, enMsg) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${t(arMsg, enMsg)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(nextTheme, silent) {
    theme = nextTheme;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('pulseai_theme', theme);
    const sw = document.getElementById('settingsThemeSwitch');
    if (sw) sw.checked = theme === 'light';
    if (!silent) {
      showToast(
        theme === 'light' ? 'تم التبديل إلى المظهر الفاتح' : 'تم التبديل إلى المظهر الداكن',
        theme === 'light' ? 'Switched to Light theme' : 'Switched to Dark midnight theme'
      );
    }
  }

  /* ------------------------------------------------------------------------
     Language Management (Bilingual AR/EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(nextLang, silent) {
    lang = nextLang === 'en' ? 'en' : 'ar';
    localStorage.setItem('nexora_lang', lang);
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.title = lang === 'ar'
      ? 'PulseAI — منصة عمليات الذكاء الاصطناعي للأعمال | نموذج تفاعلي'
      : 'PulseAI — AI Operations SaaS Concept | Interactive Demo';

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en');
    });

    document.querySelectorAll('[data-ar-ph][data-en-ph]').forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute(lang === 'ar' ? 'data-ar-ph' : 'data-en-ph'));
    });

    const wsInput = document.getElementById('wsNameInput');
    const wsSidebar = document.getElementById('sidebarWsName');
    if (wsInput && wsSidebar) {
      const currentName = lang === 'ar' ? wsNameAr : wsNameEn;
      wsInput.value = currentName;
      wsSidebar.textContent = currentName;
    }

    updateViewTitle();
    updateActiveAgentCounts();
    renderOverviewCharts();
    renderActivityFeed();
    renderAgents();
    renderChat();
    renderWorkflow();
    renderAnalytics();
    renderInbox();
    updatePricingUI();
    updateFeedToggleUI();

    if (!silent) {
      showToast('تم التبديل إلى العربية', 'Switched to English');
    }
  }

  function updateViewTitle() {
    const titleEl = document.getElementById('viewTitle');
    if (!titleEl || !viewTitles[activeView]) return;
    titleEl.textContent = t(viewTitles[activeView].ar, viewTitles[activeView].en);
  }

  /* ------------------------------------------------------------------------
     Animated KPI Counters
     ------------------------------------------------------------------------ */
  function animateCounters() {
    document.querySelectorAll('[data-counter]').forEach((el) => {
      const target = Number(el.getAttribute('data-counter'));
      if (reducedMotion) {
        el.textContent = target.toLocaleString('en-US');
        return;
      }
      const start = performance.now();
      const duration = 650;
      function frame(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });

    document.querySelectorAll('[data-counter-float]').forEach((el) => {
      const target = Number(el.getAttribute('data-counter-float'));
      const suffix = lang === 'ar' ? el.getAttribute('data-suffix-ar') : el.getAttribute('data-suffix-en');
      if (reducedMotion) {
        el.textContent = target.toFixed(1) + suffix;
        return;
      }
      const start = performance.now();
      const duration = 650;
      function frame(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(1) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function updateActiveAgentCounts() {
    const activeCount = agents.filter((a) => a.online).length;
    const text = `${activeCount} / ${agents.length}`;
    const navPill = document.getElementById('navAgentsCount');
    const kpiVal = document.getElementById('kpiActiveAgents');
    const heroVal = document.getElementById('heroActiveAgents');
    if (navPill) navPill.textContent = `${activeCount}/${agents.length}`;
    if (kpiVal) kpiVal.textContent = text;
    if (heroVal) heroVal.textContent = text;
  }

  /* ------------------------------------------------------------------------
     Inline SVG Charts (Overview + Analytics)
     ------------------------------------------------------------------------ */
  function renderOverviewCharts() {
    const areaWrap = document.getElementById('overviewAreaChart');
    const donutWrap = document.getElementById('overviewDonutChart');
    if (!areaWrap || !donutWrap) return;

    const labels = lang === 'ar'
      ? ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
      : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const autoData = [1120, 1480, 1390, 1610, 1520, 1340, 1482];
    const escData = [260, 310, 285, 290, 270, 240, 225];

    const W = 520, H = 205, padL = 40, padR = 16, padT = 16, padB = 30;
    const maxVal = 1800;
    const xStep = (W - padL - padR) / (autoData.length - 1);
    const yScale = (v) => padT + (H - padT - padB) * (1 - v / maxVal);

    const autoPts = autoData.map((v, i) => [padL + i * xStep, yScale(v)]);
    const escPts = escData.map((v, i) => [padL + i * xStep, yScale(v)]);

    const toLine = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const autoArea = `${toLine(autoPts)} L${autoPts[autoPts.length - 1][0]} ${H - padB} L${autoPts[0][0]} ${H - padB} Z`;

    const gridLines = [0, 600, 1200, 1800].map((v) => {
      const y = yScale(v).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,214,0.14)" stroke-dasharray="3 4"/>
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" class="chart-axis-text">${v}</text>
      `;
    }).join('');

    const xLabels = labels.map((lb, i) => {
      const x = (padL + i * xStep).toFixed(1);
      return `<text x="${x}" y="${H - 8}" text-anchor="middle" class="chart-label-ar">${lb}</text>`;
    }).join('');

    const dots = autoPts.map((p, i) => `
      <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#8b5cf6" stroke="#0b0f21" stroke-width="2">
        <title>${labels[i]}: ${autoData[i]}</title>
      </circle>
    `).join('');

    areaWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('مخطط حجم المهام المؤتمتة', 'Automated task volume chart')}">
        <defs>
          <linearGradient id="ovAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${autoArea}" fill="url(#ovAreaGrad)"/>
        <path d="${toLine(autoPts)}" fill="none" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toLine(escPts)}" fill="none" stroke="#22d3ee" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>
        ${dots}
        ${xLabels}
      </svg>
    `;

    // Donut Chart
    const slices = [
      { pct: 44, color: '#8b5cf6', ar: 'خدمة العملاء', en: 'Support' },
      { pct: 26, color: '#22d3ee', ar: 'متابعة المبيعات', en: 'Sales' },
      { pct: 18, color: '#6366f1', ar: 'التقارير الآلية', en: 'Reporting' },
      { pct: 12, color: '#34d399', ar: 'الفوترة والعمليات', en: 'Billing & Ops' }
    ];

    const r = 54;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const arcs = slices.map((s) => {
      const len = (s.pct / 100) * circ;
      const seg = `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 75 75)"/>`;
      offset += len;
      return seg;
    }).join('');

    const legend = slices.map((s) => `
      <div class="donut-legend-row">
        <span class="donut-legend-left"><i class="donut-swatch" style="background:${s.color}"></i>${t(s.ar, s.en)}</span>
        <strong class="mono">${s.pct}%</strong>
      </div>
    `).join('');

    donutWrap.innerHTML = `
      <svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="${t('توزيع العمليات حسب القسم', 'Department workload donut chart')}">
        <circle cx="75" cy="75" r="${r}" fill="none" stroke="rgba(148,163,214,0.12)" stroke-width="18"/>
        ${arcs}
        <text x="75" y="72" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700" class="mono">1,482</text>
        <text x="75" y="90" text-anchor="middle" class="chart-label-ar">${t('مهمة عينة', 'Sample')}</text>
      </svg>
      <div class="donut-legend">${legend}</div>
    `;
  }

  /* ------------------------------------------------------------------------
     Live Simulated Activity Feed
     ------------------------------------------------------------------------ */
  function seedFeed() {
    feedItems = [
      { ...feedPool[0], time: nowClock() },
      { ...feedPool[1], time: nowClock() },
      { ...feedPool[2], time: nowClock() },
      { ...feedPool[3], time: nowClock() }
    ];
    feedPoolIndex = 4;
  }

  function pushFeedEvent() {
    if (!feedEnabled) return;
    const next = { ...feedPool[feedPoolIndex % feedPool.length], time: nowClock() };
    feedPoolIndex += 1;
    feedItems.unshift(next);
    if (feedItems.length > 5) feedItems.pop();
    renderActivityFeed();

    const heroTicker = document.getElementById('heroTickerText');
    const heroMetric = document.getElementById('heroTickerMetric');
    if (heroTicker) heroTicker.textContent = t(next.ar, next.en);
    if (heroMetric) {
      const rate = 136 + (feedPoolIndex % 15);
      heroMetric.textContent = `${rate} req/hr`;
    }
  }

  function renderActivityFeed() {
    const list = document.getElementById('activityFeed');
    const counter = document.getElementById('feedCounter');
    if (!list) return;
    if (counter) counter.textContent = nowClock();

    list.innerHTML = feedItems.map((item) => `
      <li class="activity-item">
        <div class="activity-left">
          <span class="activity-badge ${item.cat}">${t(item.tag_ar, item.tag_en)}</span>
          <span>${t(item.ar, item.en)}</span>
        </div>
        <span class="activity-time mono">${item.time}</span>
      </li>
    `).join('');
  }

  function updateFeedToggleUI() {
    const btn = document.getElementById('feedToggleBtn');
    const dot = document.getElementById('feedLiveDot');
    const label = document.getElementById('feedToggleLabel');
    const sw = document.getElementById('settingsFeedSwitch');
    if (btn) btn.setAttribute('aria-pressed', String(feedEnabled));
    if (dot) dot.classList.toggle('paused', !feedEnabled);
    if (label) {
      label.textContent = feedEnabled
        ? t('البث المباشر: يعمل', 'Live feed: ON')
        : t('البث المباشر: متوقف', 'Live feed: PAUSED');
    }
    if (sw) sw.checked = feedEnabled;
  }

  function startFeedTimer() {
    if (feedTimer) clearInterval(feedTimer);
    feedTimer = setInterval(pushFeedEvent, 4800);
  }

  /* ------------------------------------------------------------------------
     Agents View + Scripted Chat
     ------------------------------------------------------------------------ */
  function renderAgents() {
    const grid = document.getElementById('agentsGrid');
    if (!grid) return;

    grid.innerHTML = agents.map((ag) => `
      <article class="agent-card ${ag.id === activeAgentId ? 'selected' : ''} ${ag.online ? '' : 'paused'}">
        <div class="agent-card-top">
          <div class="agent-id">
            <span class="agent-avatar">${t(ag.avatar_ar, ag.avatar_en)}</span>
            <div>
              <strong>${t(ag.name_ar, ag.name_en)}</strong>
              <small>${t(ag.role_ar, ag.role_en)}</small>
            </div>
          </div>
          <label class="switch" aria-label="${t('تبديل حالة الوكيل', 'Toggle agent status')}">
            <input type="checkbox" data-toggle-agent="${ag.id}" ${ag.online ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="agent-stats">
          <div>
            <small>${t('المهام المنجزة', 'Tasks Handled')}</small>
            <strong class="mono">${ag.tasks}</strong>
          </div>
          <div>
            <small>${t('الدقة المحاكاة', 'Sim. Accuracy')}</small>
            <strong class="mono">${ag.accuracy}%</strong>
          </div>
        </div>

        <div class="agent-card-foot">
          <span class="status-pill ${ag.online ? 'online' : 'paused'}">
            ${ag.online ? t('متصل', 'Online') : t('متوقف مؤقتاً', 'Paused')}
          </span>
          <button type="button" class="select-chat-btn" data-select-agent="${ag.id}">
            ${ag.id === activeAgentId ? t('نشط في المحادثة', 'Active in Chat') : t('تحدث معه', 'Chat')}
          </button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-toggle-agent]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.getAttribute('data-toggle-agent');
        const ag = agents.find((a) => a.id === id);
        if (!ag) return;
        ag.online = input.checked;
        updateActiveAgentCounts();
        renderAgents();
        renderChatHeader();
        showToast(
          ag.online ? `تم تفعيل ${ag.name_ar}` : `تم إيقاف ${ag.name_ar} مؤقتاً`,
          ag.online ? `${ag.name_en} is now Online` : `${ag.name_en} is now Paused`
        );
      });
    });

    grid.querySelectorAll('[data-select-agent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAgentId = btn.getAttribute('data-select-agent');
        renderAgents();
        renderChatHeader();
        const ag = agents.find((a) => a.id === activeAgentId);
        if (ag) {
          chatHistory.push({
            from: 'bot',
            ar: `مرحباً! أنا ${ag.name_ar}. هذه محادثة تجريبية محاكاة — اسألني عن حالة طلب، عرض سعر، تقرير يومي، أو باقات الاشتراك.`,
            en: `Hi! I'm ${ag.name_en}. This is a simulated chat — ask me about an order status, sales quote, daily report, or pricing.`
          });
          renderChatMessages();
        }
      });
    });
  }

  function initChatHistory() {
    chatHistory = [
      {
        from: 'bot',
        ar: 'مرحباً بك في PulseAI! أنا سارة (وكيلة دعم محاكاة). جرّب كتابة سؤال أو اختر أحد الأسئلة السريعة أدناه.',
        en: 'Welcome to PulseAI! I am Sara (simulated support agent). Type a message or tap a quick prompt below.'
      }
    ];
  }

  function renderChatHeader() {
    const ag = agents.find((a) => a.id === activeAgentId) || agents[0];
    const av = document.getElementById('chatAgentAvatar');
    const nm = document.getElementById('chatAgentName');
    const st = document.getElementById('chatAgentStatus');
    if (av) av.textContent = t(ag.avatar_ar, ag.avatar_en);
    if (nm) nm.textContent = t(ag.name_ar, ag.name_en);
    if (st) {
      st.textContent = ag.online
        ? t('محاكاة نصية · ردود مبرمجة (متصل)', 'Simulated Chat · Scripted Replies (Online)')
        : t('الوكيل متوقف مؤقتاً · سيعيد الرد بعد تفعيله', 'Agent Paused · Enable to receive replies');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderChatMessages() {
    const box = document.getElementById('chatMessages');
    if (!box) return;
    box.innerHTML = chatHistory.map((m) => `
      <div class="chat-bubble ${m.from}">
        <div>${m.raw ? escapeHtml(m.raw) : t(m.ar, m.en)}</div>
        <span class="chat-bubble-meta">${m.from === 'bot' ? t('رد محاكى', 'Simulated reply') : t('أنت', 'You')}</span>
      </div>
    `).join('');
    box.scrollTop = box.scrollHeight;
  }

  function renderQuickPrompts() {
    const wrap = document.getElementById('chatQuickPrompts');
    if (!wrap) return;
    const prompts = [
      { ar: 'ما حالة الطلب #4821؟', en: 'Status of order #4821?' },
      { ar: 'أرسل عرض سعر لباقة النمو', en: 'Send a Growth plan quote' },
      { ar: 'ملخص التقرير اليومي', en: 'Show daily KPI report' },
      { ar: 'ما هي ساعات الدعم؟', en: 'What are support SLA hours?' }
    ];
    wrap.innerHTML = prompts.map((p, idx) => `
      <button type="button" class="prompt-chip" data-prompt-idx="${idx}">${t(p.ar, p.en)}</button>
    `).join('');

    wrap.querySelectorAll('.prompt-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-prompt-idx'));
        handleChatSend(t(prompts[idx].ar, prompts[idx].en));
      });
    });
  }

  function renderChat() {
    renderChatHeader();
    renderChatMessages();
    renderQuickPrompts();
  }

  function getScriptedReply(text) {
    const q = text.toLowerCase();
    if (q.includes('طلب') || q.includes('شحن') || q.includes('4821') || q.includes('order') || q.includes('status') || q.includes('track')) {
      return {
        ar: 'تم فحص الطلب التجريبي #4821: الحالة «قيد التوصيل في الرياض» والمتوقع وصوله اليوم الساعة 5:30 مساءً (بيانات محاكاة).',
        en: 'Checked sample order #4821: Status is "Out for delivery in Riyadh", ETA today at 5:30 PM (simulated data).'
      };
    }
    if (q.includes('سعر') || q.includes('باقة') || q.includes('عرض') || q.includes('quote') || q.includes('price') || q.includes('pricing') || q.includes('plan')) {
      return {
        ar: 'باقة النمو التوضيحية تبدأ من 2,190 ر.س شهرياً (أو 1,752 ر.س شهرياً عند الدفع السنوي بخصم 20%) وتشمل 6 وكلاء وتحليلات 90 يوماً.',
        en: 'Our illustrative Growth plan is 2,190 SAR/mo (or 1,752 SAR/mo billed annually with 20% savings), including 6 agents and 90-day analytics.'
      };
    }
    if (q.includes('تقرير') || q.includes('أداء') || q.includes('ملخص') || q.includes('report') || q.includes('kpi') || q.includes('digest')) {
      return {
        ar: 'ملخص اليوم (عينة): 1,482 مهمة مؤتمتة، متوسط استجابة 1.4 ثانية، ودقة تصنيف محاكاة 96.4% مع تصعيد 22% فقط للفريق البشري.',
        en: 'Today’s sample digest: 1,482 automated tasks, 1.4s average response latency, 96.4% simulated accuracy, and 22% human escalation.'
      };
    }
    if (q.includes('ساعات') || q.includes('دعم') || q.includes('sla') || q.includes('hours') || q.includes('support')) {
      return {
        ar: 'وكلاء PulseAI يعملون على مدار الساعة 24/7 للاستجابة الفورية، بينما يتم تحويل الحالات الحساسة للفريق البشري حسب ساعات عمل منشأتك.',
        en: 'PulseAI agents operate 24/7 for instant first response, routing complex escalations to your human specialists during your configured hours.'
      };
    }
    return {
      ar: 'شكراً لتجربتك! هذا رد محاكى مبني على الكلمات المفتاحية — جرّب السؤال عن «حالة طلب» أو «عرض سعر» أو «تقرير يومي» لتجربة السيناريوهات.',
      en: 'Thanks for testing! This is a keyword-based simulated reply — try asking about an "order status", "quote", or "daily report".'
    };
  }

  function handleChatSend(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;

    const ag = agents.find((a) => a.id === activeAgentId) || agents[0];
    chatHistory.push({ from: 'user', raw: text });
    renderChatMessages();

    if (!ag.online) {
      chatHistory.push({
        from: 'bot',
        ar: `الوكيل (${ag.name_ar}) متوقف مؤقتاً حالياً. فعّل زر التشغيل في بطاقة الوكيل لاستقبال الردود المحاكاة.`,
        en: `${ag.name_en} is currently paused. Toggle the agent Online to receive simulated replies.`
      });
      renderChatMessages();
      return;
    }

    const box = document.getElementById('chatMessages');
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-bubble bot';
    typingEl.id = 'typingIndicator';
    typingEl.innerHTML = `<div class="typing-dots" aria-label="Typing"><span></span><span></span><span></span></div>`;
    if (box) {
      box.appendChild(typingEl);
      box.scrollTop = box.scrollHeight;
    }

    const delay = reducedMotion ? 120 : 650;
    setTimeout(() => {
      const ind = document.getElementById('typingIndicator');
      if (ind) ind.remove();
      const reply = getScriptedReply(text);
      chatHistory.push({ from: 'bot', ar: reply.ar, en: reply.en });
      ag.tasks += 1;
      renderAgents();
      renderChatMessages();
    }, delay);
  }

  /* ------------------------------------------------------------------------
     Workflows View (Visual Node Flow + Animated Run Test)
     ------------------------------------------------------------------------ */
  function renderWorkflow() {
    const canvas = document.getElementById('workflowCanvas');
    const logBox = document.getElementById('workflowLog');
    if (!canvas) return;

    canvas.innerHTML = workflowSteps.map((st, idx) => `
      <div class="wf-node ${st.enabled ? '' : 'disabled'}" data-wf-node="${st.id}">
        <div class="wf-node-head">
          <span class="wf-type ${st.type}">${t(st.type_ar, st.type_en)}</span>
          <label class="switch" aria-label="${t('تفعيل الخطوة', 'Toggle step')}">
            <input type="checkbox" data-wf-toggle="${st.id}" ${st.enabled ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>
        <h5>${t(st.title_ar, st.title_en)}</h5>
        <p>${t(st.desc_ar, st.desc_en)}</p>
      </div>
      ${idx < workflowSteps.length - 1 ? `
        <div class="wf-arrow" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      ` : ''}
    `).join('');

    canvas.querySelectorAll('[data-wf-toggle]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.getAttribute('data-wf-toggle');
        const st = workflowSteps.find((s) => s.id === id);
        if (!st) return;
        st.enabled = cb.checked;
        renderWorkflow();
      });
    });

    if (logBox && !logBox.innerHTML.trim()) {
      logBox.innerHTML = `<div class="log-line info">[${nowClock()}] ${t('اضغط «تشغيل تجريبي» لمحاكاة تنفيذ خطوات المسار.', 'Click "Run Test" to simulate step-by-step execution.')}</div>`;
    }
  }

  function runWorkflowTest() {
    if (workflowRunning) return;
    workflowRunning = true;

    const logBox = document.getElementById('workflowLog');
    const statusBadge = document.getElementById('workflowStatusBadge');
    const runBtn = document.getElementById('runWorkflowBtn');
    if (runBtn) runBtn.disabled = true;
    if (statusBadge) statusBadge.textContent = t('جاري التشغيل...', 'Running...');

    document.querySelectorAll('[data-wf-node]').forEach((n) => n.classList.remove('running', 'done'));
    if (logBox) {
      logBox.innerHTML = `<div class="log-line info">[${nowClock()}] ${t('بدء التشغيل التجريبي للمسار (محاكاة)...', 'Starting simulated workflow run...')}</div>`;
    }

    const stepDelay = reducedMotion ? 120 : 520;
    let i = 0;

    function executeNext() {
      if (i >= workflowSteps.length) {
        workflowRunning = false;
        if (runBtn) runBtn.disabled = false;
        if (statusBadge) statusBadge.textContent = t('اكتمل الاختبار ✓', 'Completed ✓');
        if (logBox) {
          const doneLine = document.createElement('div');
          doneLine.className = 'log-line ok';
          doneLine.textContent = `[${nowClock()}] ${t('اكتمل التشغيل التجريبي بنجاح.', 'Simulated workflow run completed successfully.')}`;
          logBox.appendChild(doneLine);
          logBox.scrollTop = logBox.scrollHeight;
        }
        showToast('اكتمل اختبار مسار العمل التجريبي', 'Workflow test run completed');
        return;
      }

      const st = workflowSteps[i];
      const nodeEl = document.querySelector(`[data-wf-node="${st.id}"]`);
      if (st.enabled) {
        if (nodeEl) nodeEl.classList.add('running');
        setTimeout(() => {
          if (nodeEl) {
            nodeEl.classList.remove('running');
            nodeEl.classList.add('done');
          }
          if (logBox) {
            const line = document.createElement('div');
            line.className = 'log-line ok';
            line.textContent = `[${nowClock()}] ✓ ${t(st.log_ar, st.log_en)}`;
            logBox.appendChild(line);
            logBox.scrollTop = logBox.scrollHeight;
          }
          i += 1;
          executeNext();
        }, stepDelay);
      } else {
        if (logBox) {
          const line = document.createElement('div');
          line.className = 'log-line skip';
          line.textContent = `[${nowClock()}] ↷ ${t(`تم تخطي «${st.title_ar}» (معطّل)`, `Skipped "${st.title_en}" (disabled)`)}`;
          logBox.appendChild(line);
          logBox.scrollTop = logBox.scrollHeight;
        }
        i += 1;
        setTimeout(executeNext, Math.round(stepDelay * 0.55));
      }
    }

    executeNext();
  }

  /* ------------------------------------------------------------------------
     Analytics View (7d / 30d / 90d)
     ------------------------------------------------------------------------ */
  function renderAnalytics() {
    const data = analyticsDatasets[activeRange];
    const sumWrap = document.getElementById('analyticsSummary');
    const lineWrap = document.getElementById('analyticsLineChart');
    const barWrap = document.getElementById('analyticsBarChart');
    const lineSub = document.getElementById('analyticsLineSub');
    if (!data || !sumWrap || !lineWrap || !barWrap) return;

    if (lineSub) lineSub.textContent = t(data.sub_ar, data.sub_en);

    sumWrap.innerHTML = data.summary.map((item) => `
      <div class="asum-card">
        <small>${t(item.label_ar, item.label_en)}</small>
        <strong class="mono">${item.value || t(item.value_ar, item.value_en)}</strong>
      </div>
    `).join('');

    // Line / Area Chart
    const labels = lang === 'ar' ? data.labels_ar : data.labels_en;
    const vals = data.values;
    const W = 440, H = 200, padL = 46, padR = 18, padT = 18, padB = 30;
    const maxV = Math.max(...vals) * 1.15;
    const xStep = (W - padL - padR) / Math.max(vals.length - 1, 1);
    const yScale = (v) => padT + (H - padT - padB) * (1 - v / maxV);

    const pts = vals.map((v, i) => [padL + i * xStep, yScale(v)]);
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1][0]} ${H - padB} L${pts[0][0]} ${H - padB} Z`;

    const yTicks = [0, 0.5, 1].map((f) => {
      const v = Math.round(maxV * f);
      const y = yScale(v).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,214,0.14)" stroke-dasharray="3 4"/>
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" class="chart-axis-text">${v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v}</text>
      `;
    }).join('');

    const xText = labels.map((lb, i) => `
      <text x="${(padL + i * xStep).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="chart-label-ar">${lb}</text>
    `).join('');

    const circles = pts.map((p, i) => `
      <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="#22d3ee" stroke="#0b0f21" stroke-width="2">
        <title>${labels[i]}: ${vals[i].toLocaleString('en-US')}</title>
      </circle>
    `).join('');

    lineWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('مخطط اتجاه الأتمتة', 'Automation trend chart')}">
        <defs>
          <linearGradient id="anAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${yTicks}
        <path d="${areaPath}" fill="url(#anAreaGrad)"/>
        <path d="${linePath}" fill="none" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${circles}
        ${xText}
      </svg>
    `;

    // Bar Chart
    const bMax = Math.max(...data.bars.map((b) => b.val)) * 1.15;
    const barW = 48;
    const slotW = (W - padL - padR) / data.bars.length;
    const barsSvg = data.bars.map((b, i) => {
      const cx = padL + slotW * i + slotW / 2;
      const x = cx - barW / 2;
      const h = (H - padT - padB) * (b.val / bMax);
      const y = H - padB - h;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="8" fill="${b.color}" opacity="0.9"/>
        <text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="chart-axis-text">${b.val >= 1000 ? (b.val / 1000).toFixed(1) + 'k' : b.val}</text>
        <text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" class="chart-label-ar">${t(b.name_ar, b.name_en)}</text>
      `;
    }).join('');

    barWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('مخطط المهام حسب الوكيل', 'Tasks by agent bar chart')}">
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="rgba(148,163,214,0.2)"/>
        ${barsSvg}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Inbox View
     ------------------------------------------------------------------------ */
  function renderInbox() {
    const listWrap = document.getElementById('inboxThreads');
    const detailWrap = document.getElementById('inboxDetail');
    const badge = document.getElementById('navInboxCount');
    if (!listWrap || !detailWrap) return;

    const needsHumanCount = threads.filter((th) => th.status === 'human').length;
    if (badge) badge.textContent = String(needsHumanCount);

    const filtered = threads.filter((th) => inboxFilter === 'all' || th.status === inboxFilter);
    if (!filtered.some((th) => th.id === activeThreadId) && filtered.length) {
      activeThreadId = filtered[0].id;
    }

    listWrap.innerHTML = filtered.map((th) => `
      <button type="button" class="thread-item ${th.id === activeThreadId ? 'active' : ''}" data-thread-id="${th.id}">
        <div class="thread-top">
          <strong>${t(th.customer_ar, th.customer_en)}</strong>
          <span class="activity-badge ${th.status === 'human' ? 'workflow' : 'report'}">
            ${th.status === 'human' ? t('يحتاج موظف', 'Needs Human') : t('مؤتمت', 'Auto-Resolved')}
          </span>
        </div>
        <p class="thread-snippet">${t(th.snippet_ar, th.snippet_en)}</p>
        <div class="thread-meta">
          <span>${t(th.channel_ar, th.channel_en)} · ${t(th.agent_ar, th.agent_en)}</span>
          <span>${t(th.time_ar, th.time_en)}</span>
        </div>
      </button>
    `).join('');

    listWrap.querySelectorAll('[data-thread-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeThreadId = btn.getAttribute('data-thread-id');
        renderInbox();
      });
    });

    const active = threads.find((th) => th.id === activeThreadId) || threads[0];
    if (!active) return;

    detailWrap.innerHTML = `
      <div class="inbox-detail-head">
        <div>
          <h4 style="margin:0 0 2px">${t(active.customer_ar, active.customer_en)}</h4>
          <small class="muted-text">${t(active.channel_ar, active.channel_en)} · ${t('الوكيل:', 'Agent:')} ${t(active.agent_ar, active.agent_en)}</small>
        </div>
        <span class="sim-pill">${t('محادثة عينة', 'SAMPLE THREAD')}</span>
      </div>
      <div class="inbox-transcript">
        ${active.messages.map((m) => `
          <div class="chat-bubble ${m.from === 'customer' ? 'bot' : 'user'}">
            <div>${t(m.ar, m.en)}</div>
            <span class="chat-bubble-meta">${m.from === 'customer' ? t('العميل', 'Customer') : t('وكيل PulseAI', 'PulseAI Agent')}</span>
          </div>
        `).join('')}
      </div>
      <div class="inbox-actions">
        <button type="button" class="btn btn-primary btn-sm" id="resolveThreadBtn">
          ${active.status === 'resolved' ? t('إعادة فتح للمراجعة', 'Reopen for Review') : t('اعتماد وإغلاق التذكرة', 'Mark Resolved')}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" id="takeoverThreadBtn">
          ${t('استلام المحادثة بشرياً', 'Human Takeover')}
        </button>
      </div>
    `;

    const resBtn = document.getElementById('resolveThreadBtn');
    const takeBtn = document.getElementById('takeoverThreadBtn');
    if (resBtn) {
      resBtn.addEventListener('click', () => {
        active.status = active.status === 'resolved' ? 'human' : 'resolved';
        renderInbox();
        showToast(
          active.status === 'resolved' ? 'تم إغلاق التذكرة التجريبية' : 'تمت إعادة فتح التذكرة للمراجعة',
          active.status === 'resolved' ? 'Sample ticket marked resolved' : 'Sample ticket reopened for human review'
        );
      });
    }
    if (takeBtn) {
      takeBtn.addEventListener('click', () => {
        active.status = 'human';
        renderInbox();
        showToast('تم تعيين المحادثة لمختص بشري (محاكاة)', 'Assigned conversation to human specialist (simulated)');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Pricing Toggle
     ------------------------------------------------------------------------ */
  function updatePricingUI() {
    document.querySelectorAll('.price-num').forEach((el) => {
      el.textContent = el.getAttribute(activeBilling === 'annual' ? 'data-annual' : 'data-monthly');
    });
  }

  /* ------------------------------------------------------------------------
     Bind All Events
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Language toggle
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => applyLanguage(lang === 'ar' ? 'en' : 'ar', false));
    }

    // Theme toggles
    const themeBtn = document.getElementById('themeToggle');
    const dashThemeBtn = document.getElementById('dashThemeBtn');
    const settingsThemeSw = document.getElementById('settingsThemeSwitch');
    [themeBtn, dashThemeBtn].forEach((b) => {
      if (b) b.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', false));
    });
    if (settingsThemeSw) {
      settingsThemeSw.addEventListener('change', () => applyTheme(settingsThemeSw.checked ? 'light' : 'dark', false));
    }

    // Sidebar view navigation
    document.querySelectorAll('#sidebarNav [data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextView = btn.getAttribute('data-view');
        if (!nextView || nextView === activeView) return;
        activeView = nextView;
        document.querySelectorAll('#sidebarNav [data-view]').forEach((b) => {
          const isAct = b.getAttribute('data-view') === activeView;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        document.querySelectorAll('.app-view').forEach((panel) => {
          const match = panel.id === `view-${activeView}`;
          panel.classList.toggle('active', match);
          panel.hidden = !match;
        });
        updateViewTitle();
      });
    });

    // Live feed toggle
    const feedBtn = document.getElementById('feedToggleBtn');
    const settingsFeedSw = document.getElementById('settingsFeedSwitch');
    if (feedBtn) {
      feedBtn.addEventListener('click', () => {
        feedEnabled = !feedEnabled;
        updateFeedToggleUI();
        showToast(
          feedEnabled ? 'تم تشغيل البث المباشر التجريبي' : 'تم إيقاف البث المباشر مؤقتاً',
          feedEnabled ? 'Simulated live feed resumed' : 'Simulated live feed paused'
        );
      });
    }
    if (settingsFeedSw) {
      settingsFeedSw.addEventListener('change', () => {
        feedEnabled = settingsFeedSw.checked;
        updateFeedToggleUI();
      });
    }

    // Chat form
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = chatInput.value;
        chatInput.value = '';
        handleChatSend(val);
      });
    }

    // Workflow Run Test
    const runWfBtn = document.getElementById('runWorkflowBtn');
    if (runWfBtn) runWfBtn.addEventListener('click', runWorkflowTest);

    // Analytics range chips
    document.querySelectorAll('#analyticsRangeChips [data-range]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeRange = chip.getAttribute('data-range');
        document.querySelectorAll('#analyticsRangeChips [data-range]').forEach((c) => {
          c.classList.toggle('active', c === chip);
        });
        renderAnalytics();
      });
    });

    // Inbox filters
    document.querySelectorAll('#inboxFilters [data-filter]').forEach((pill) => {
      pill.addEventListener('click', () => {
        inboxFilter = pill.getAttribute('data-filter');
        document.querySelectorAll('#inboxFilters [data-filter]').forEach((p) => {
          p.classList.toggle('active', p === pill);
        });
        renderInbox();
      });
    });

    // Settings form
    const settingsForm = document.getElementById('settingsForm');
    const thresholdRange = document.getElementById('thresholdRange');
    const thresholdVal = document.getElementById('thresholdVal');
    const resetBtn = document.getElementById('resetDemoBtn');

    if (thresholdRange && thresholdVal) {
      thresholdRange.addEventListener('input', () => {
        thresholdVal.textContent = `${thresholdRange.value}%`;
      });
    }
    if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const wsInput = document.getElementById('wsNameInput');
        const wsSidebar = document.getElementById('sidebarWsName');
        if (wsInput && wsInput.value.trim()) {
          if (lang === 'ar') wsNameAr = wsInput.value.trim();
          else wsNameEn = wsInput.value.trim();
          if (wsSidebar) wsSidebar.textContent = wsInput.value.trim();
        }
        showToast('تم حفظ تفضيلات النموذج محلياً', 'Demo preferences saved locally');
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        agents = defaultAgents();
        workflowSteps = defaultWorkflowSteps();
        threads = defaultThreads();
        activeAgentId = 'sara';
        inboxFilter = 'all';
        activeRange = '7d';
        wsNameAr = 'مجموعة النخبة التجارية';
        wsNameEn = 'Al-Nukhbah Trading';
        initChatHistory();
        seedFeed();
        applyLanguage(lang, true);
        showToast('تمت إعادة ضبط بيانات النموذج', 'Demo state has been reset');
      });
    }

    // Pricing billing toggle
    document.querySelectorAll('#billingToggle [data-billing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBilling = btn.getAttribute('data-billing');
        document.querySelectorAll('#billingToggle [data-billing]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        updatePricingUI();
      });
    });

    // FAQ accordion
    document.querySelectorAll('#faqList .faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('open');
        document.querySelectorAll('#faqList .faq-item').forEach((it) => {
          it.classList.remove('open');
          const q = it.querySelector('.faq-q');
          if (q) q.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  initChatHistory();
  seedFeed();
  applyTheme(theme, true);
  bindEvents();
  applyLanguage(lang, true);
  animateCounters();
  startFeedTimer();
})();
