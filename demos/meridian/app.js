/** ==========================================================================
   MERIDIAN Advisory — Interactive Bilingual Experience (AR RTL / EN LTR)
   ========================================================================== */

(function () {
  'use strict';

  const html = document.documentElement;
  const siteHeader = document.getElementById('siteHeader');
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const capabilitiesGrid = document.getElementById('capabilitiesGrid');
  const industryTabs = document.getElementById('industryTabs');
  const industryPanel = document.getElementById('industryPanel');
  const insightsGrid = document.getElementById('insightsGrid');

  let lang = localStorage.getItem('nexora_lang') || 'ar';
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  let activeIndustryId = 'energy';
  let activeArticleId = null;

  /* ---------------- Practice Areas (6 Capabilities) ---------------- */
  const capabilities = [
    {
      num: '01',
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l8 4v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      title_ar: 'التحول الوطني ورؤية ٢٠٣٠',
      title_en: 'Vision 2030 & National Transformation',
      desc_ar: 'تصميم برامج التحول القطاعية، ومكاتب تحقيق الرؤية، وأطر الحوكمة التي تسرّع الإنجاز الوطني.',
      desc_en: 'Designing sector transformation mandates, realization offices, and governance models aligned with Vision 2030.',
      tags_ar: ['مكاتب تحقيق الرؤية', 'السياسات القطاعية', 'الشراكة مع القطاع الخاص'],
      tags_en: ['Realization Offices', 'Sector Policy', 'PPP Frameworks']
    },
    {
      num: '02',
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 19h16M6 16l4-5 4 3 5-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      title_ar: 'استراتيجية الشركات والنمو',
      title_en: 'Corporate & Growth Strategy',
      desc_ar: 'رسم استراتيجيات المجموعات والشركات العائلية، وتخصيص رأس المال، وتنويع مصادر الإيرادات.',
      desc_en: 'Shaping group-level strategies, capital allocation, and sustainable revenue diversification for regional leaders.',
      tags_ar: ['استراتيجية المحفظة', 'تخصيص رأس المال', 'نماذج الأعمال'],
      tags_en: ['Portfolio Strategy', 'Capital Allocation', 'Business Models']
    },
    {
      num: '03',
      icon: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 12h17M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9Z" stroke="currentColor" stroke-width="1.4"/></svg>',
      title_ar: 'دخول أسواق الخليج والتوسع',
      title_en: 'GCC Market Entry & Expansion',
      desc_ar: 'دراسات الجدوى التجارية، والهيكلة التنظيمية، وبناء خطط الإطلاق للمستثمرين الإقليميين والدوليين.',
      desc_en: 'Commercial feasibility, regulatory readiness, and go-to-market execution for regional and international entrants.',
      tags_ar: ['تقييم السوق', 'الهيكلة التنظيمية', 'خطط الإطلاق'],
      tags_en: ['Market Sizing', 'Regulatory Setup', 'Go-to-Market']
    },
    {
      num: '04',
      icon: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="4" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6"/><path d="M14 17.5h7M17.5 14v7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      title_ar: 'التميز التشغيلي وسلاسل الإمداد',
      title_en: 'Operational Excellence & Supply Chain',
      desc_ar: 'رفع كفاءة العمليات، وتحسين هياكل التكلفة، وبناء سلاسل إمداد مرنة عالية الاعتمادية.',
      desc_en: 'Elevating operating margins, streamlining cost structures, and engineering resilient regional supply networks.',
      tags_ar: ['كفاءة التكلفة', 'سلاسل الإمداد', 'النموذج التشغيلي'],
      tags_en: ['Cost Transformation', 'Supply Chain', 'Operating Models']
    },
    {
      num: '05',
      icon: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 10l2 2 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      title_ar: 'التحول الرقمي والذكاء الاصطناعي',
      title_en: 'Digital & AI Transformation',
      desc_ar: 'ربط الاستثمارات التقنية بأهداف الأعمال، وحوكمة البيانات، وتبني تطبيقات الذكاء الاصطناعي المؤسسي.',
      desc_en: 'Aligning technology roadmaps to enterprise value, data governance, and pragmatic AI deployment at scale.',
      tags_ar: ['حوكمة البيانات', 'الذكاء الاصطناعي', 'تحديث الأنظمة'],
      tags_en: ['Data Governance', 'Enterprise AI', 'Core Modernization']
    },
    {
      num: '06',
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="17" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>',
      title_ar: 'الاندماج والاستحواذ والاستشارات المالية',
      title_en: 'M&A & Transaction Advisory',
      desc_ar: 'العناية الواجبة التجارية، وتحديد أوجه التآزر، وقيادة خطط الاندماج الفعّال بعد إتمام الصفقات.',
      desc_en: 'Commercial due diligence, synergy validation, and disciplined post-merger integration for strategic deals.',
      tags_ar: ['العناية الواجبة', 'تكامل ما بعد الاستحواذ', 'تقييم الصفقات'],
      tags_en: ['Commercial DD', 'Post-Merger Integration', 'Synergy Capture']
    }
  ];

  /* ---------------- Industries Served (6 Interactive Tabs) ---------------- */
  const industries = [
    {
      id: 'energy',
      img: 'assets/ind-energy.webp',
      tab_ar: 'الطاقة والاستدامة',
      tab_en: 'Energy & Sustainability',
      eyebrow_ar: 'قطاع الطاقة والتحول الصناعي',
      eyebrow_en: 'ENERGY & INDUSTRIAL TRANSITION',
      title_ar: 'موازنة أمن الطاقة مع مسارات الاستدامة والابتكار.',
      title_en: 'Balancing energy reliability with pragmatic decarbonization.',
      desc_ar: 'نساند شركات الطاقة والبتروكيماويات والمرافق في تطوير استراتيجيات كفاءة الأصول، وسلاسل الإمداد الصناعية، وخرائط طريق الطاقة النظيفة في الخليج.',
      desc_en: 'We advise energy producers, petrochemicals, and utilities on capital efficiency, industrial localization, and balanced clean-energy transition roadmaps.',
      points_ar: [
        'استراتيجيات رفع كفاءة الأصول وتوطين سلاسل القيمة الصناعية.',
        'تحليل الجدوى الاقتصادية لمشاريع الطاقة المتجددة والهيدروجين.',
        'حوكمة معايير الاستدامة وخفض الانبعاثات التشغيلية.'
      ],
      points_en: [
        'Asset productivity and industrial value-chain localization.',
        'Commercial viability modeling for renewables and clean fuels.',
        'Operational decarbonization and ESG governance frameworks.'
      ]
    },
    {
      id: 'realestate',
      img: 'assets/ind-realestate.webp',
      tab_ar: 'العقار والمشاريع الكبرى',
      tab_en: 'Real Estate & Giga-Projects',
      eyebrow_ar: 'التطوير العقاري والبنية التحتية',
      eyebrow_en: 'REAL ESTATE & URBAN DEVELOPMENT',
      title_ar: 'تعظيم العائد التنموي والتجاري للمشاريع الحضرية الكبرى.',
      title_en: 'Structuring commercial viability for landmark urban developments.',
      desc_ar: 'نعمل مع المطورين وصناديق الاستثمار العقاري على دراسات الطلب، ومزيج الاستخدامات، ونماذج التشغيل طويل الأمد للوجهات السكنية والتجارية.',
      desc_en: 'We support developers and real estate funds with demand forecasting, mixed-use optimization, and long-term destination operating models.',
      points_ar: [
        'تخطيط مزيج الاستخدامات وتعظيم العائد على المتر المربع.',
        'هيكلة الشراكات التطويرية ونماذج التمويل المشترك.',
        'إدارة جاهزية التشغيل وتجربة المستأجرين والزوار.'
      ],
      points_en: [
        'Highest-and-best-use planning and yield optimization.',
        'Joint-venture structuring and co-investment models.',
        'Operational readiness and destination asset management.'
      ]
    },
    {
      id: 'healthcare',
      img: 'assets/ind-healthcare.webp',
      tab_ar: 'الرعاية الصحية',
      tab_en: 'Healthcare',
      eyebrow_ar: 'الرعاية الصحية وعلوم الحياة',
      eyebrow_en: 'HEALTHCARE & LIFE SCIENCES',
      title_ar: 'توسيع نطاق الرعاية عالية الجودة بكفاءة تشغيلية مستدامة.',
      title_en: 'Scaling high-quality care with sustainable clinical operations.',
      desc_ar: 'نرافق مجموعات المستشفيات ومزودي الخدمات الصحية في تصميم نماذج الرعاية المتكاملة، والتحول الصحي الرقمي، والتوسع الإقليمي.',
      desc_en: 'We work with hospital networks and healthcare operators on integrated care models, digital health enablement, and regional network expansion.',
      points_ar: [
        'رفع كفاءة الطاقة السريرية وتجربة المريض عبر الشبكات الصحية.',
        'تطوير استراتيجيات الرعاية الرقمية والتطبيب عن بُعد.',
        'الاستعداد لنماذج الرعاية المبنية على القيمة والخصخصة.'
      ],
      points_en: [
        'Clinical capacity optimization and patient journey redesign.',
        'Digital health, telehealth, and interoperability roadmaps.',
        'Value-based care readiness and private-sector participation.'
      ]
    },
    {
      id: 'retail',
      img: 'assets/ind-retail.webp',
      tab_ar: 'التجزئة والمستهلك',
      tab_en: 'Retail & Consumer',
      eyebrow_ar: 'التجزئة والسلع الاستهلاكية',
      eyebrow_en: 'RETAIL & CONSUMER GOODS',
      title_ar: 'مواكبة تحولات المستهلك الخليجي عبر القنوات المتكاملة.',
      title_en: 'Capturing GCC consumer shifts through omnichannel discipline.',
      desc_ar: 'نساعد مجموعات التجزئة والضيافة على دمج التجارة الإلكترونية بالفروع الفعلية، وتحسين التسعير والمخزون، وبناء برامج ولاء مربحة.',
      desc_en: 'We help retail groups harmonize physical and digital channels, sharpen pricing and assortment analytics, and strengthen supply chain agility.',
      points_ar: [
        'تطوير استراتيجيات التجارة الموحدة (Omnichannel) والربحية الرقمية.',
        'تحليلات التسعير وتخطيط المخزون وتقليل الهدر.',
        'خطط التوسع الإقليمي للعلامات التجارية في مدن المملكة والخليج.'
      ],
      points_en: [
        'Omnichannel operating models and profitable e-commerce growth.',
        'Pricing architecture, assortment analytics, and inventory turns.',
        'Regional footprint expansion across Saudi and GCC tier-1 cities.'
      ]
    },
    {
      id: 'government',
      img: 'assets/ind-government.webp',
      tab_ar: 'القطاع العام والحكومي',
      tab_en: 'Public Sector & Government',
      eyebrow_ar: 'الجهات الحكومية والتنظيمية',
      eyebrow_en: 'PUBLIC SECTOR & INSTITUTIONS',
      title_ar: 'تحويل الأولويات الوطنية إلى خدمات ومؤشرات أداء ملموسة.',
      title_en: 'Translating national priorities into measurable institutional outcomes.',
      desc_ar: 'ندعم الهيئات والجهات العامة في تصميم الاستراتيجيات القطاعية، وتبسيط الإجراءات، وتطوير مؤشرات الأداء، وتمكين الكفاءات الوطنية.',
      desc_en: 'We advise ministries, authorities, and regulators on sector strategy, service digitization, KPI governance, and institutional capability building.',
      points_ar: [
        'تصميم الاستراتيجيات القطاعية ومواءمتها مع مستهدفات رؤية ٢٠٣٠.',
        'تأسيس مكاتب إدارة البرامج ومؤشرات قياس الأثر.',
        'تطوير تجربة المستفيد ورقمنة الخدمات الحكومية.'
      ],
      points_en: [
        'Sector strategy formulation aligned with Vision 2030 targets.',
        'Program management offices and impact tracking dashboards.',
        'Citizen and investor journey simplification.'
      ]
    },
    {
      id: 'finance',
      img: 'assets/ind-finance.webp',
      tab_ar: 'الخدمات المالية',
      tab_en: 'Financial Services',
      eyebrow_ar: 'المصارف والتقنية المالية والاستثمار',
      eyebrow_en: 'BANKING, FINTECH & CAPITAL MARKETS',
      title_ar: 'تعزيز التنافسية في قطاع مالي سريع التطور والتنظيم.',
      title_en: 'Competing in a rapidly modernizing regional financial landscape.',
      desc_ar: 'نقدم الاستشارات للمصارف وشركات الاستثمار والتقنية المالية في استراتيجيات النمو، وتحديث الأنظمة الأساسية، وتطوير منتجات الشركات والأفراد.',
      desc_en: 'We partner with banks, asset managers, and fintechs on growth strategy, core modernization, risk governance, and corporate banking propositions.',
      points_ar: [
        'استراتيجيات المصرفية الرقمية وتمويل المنشآت الصغيرة والمتوسطة.',
        'تطوير نماذج تشغيل إدارة الثروات والأصول.',
        'التكامل مع منظومات المصرفية المفتوحة والامتثال التنظيمي.'
      ],
      points_en: [
        'Digital banking growth and SME financing propositions.',
        'Wealth and asset management operating model design.',
        'Open-banking readiness and regulatory compliance workflows.'
      ]
    }
  ];

  /* ---------------- Insights / Articles (3 Cards + Modal Body) ---------------- */
  const articles = [
    {
      id: 'capital-allocation',
      img: 'assets/insight-1.webp',
      cat_ar: 'رؤية ٢٠٣٠ والاستراتيجية',
      cat_en: 'Vision 2030 & Strategy',
      read_ar: '٥ دقائق قراءة',
      read_en: '5 min read',
      title_ar: 'إعادة ضبط تخصيص رأس المال في مرحلة التنفيذ المكثّف لمشاريع المملكة',
      title_en: 'Recalibrating Capital Allocation in Saudi Arabia’s Next Delivery Phase',
      excerpt_ar: 'كيف توازن مجالس الإدارات بين سرعة التوسع وانضباط العائد على رأس المال مع نضج الأسواق القطاعية.',
      excerpt_en: 'How GCC boards are balancing expansion speed with return-on-capital discipline as flagship sectors mature.',
      body_ar: [
        'مع انتقال العديد من البرامج والمشاريع الكبرى في المملكة من مرحلة التأسيس إلى مرحلة التشغيل والتوسع التجاري، تواجه مجالس الإدارات سؤالاً محورياً: أين يحقق كل ريال إضافي أعلى أثر استراتيجي وعائد مستدام؟',
        'تُظهر الممارسات الرائدة أن المؤسسات الأكثر مرونة تعتمد مراجعة ربع سنوية لمحافظها الاستثمارية، بحيث تُعاد توجيه الموارد سريعاً نحو المبادرات ذات الجاهزية التنفيذية والطلب الحقيقي في السوق، مع وضع معايير خروج واضحة للمشاريع منخفضة الجدوى.',
        'كما يبرز دور الشراكات الذكية مع المستثمرين المتخصصين والمشغلين العالميين كأداة لتقاسم المخاطر وتسريع نقل المعرفة، بدلاً من الاعتماد الحصري على التمويل الذاتي في كل حلقة من سلسلة القيمة.'
      ],
      body_en: [
        'As flagship initiatives across Saudi Arabia transition from foundational build-out into commercial operations, boards face a defining discipline: directing every incremental riyal toward the highest strategic and financial return.',
        'High-performing groups are moving away from static five-year capital plans toward dynamic quarterly portfolio reviews. This allows leadership to double down on initiatives demonstrating real market pull while pausing or restructuring lower-conviction bets early.',
        'Equally important is selective partnering. Rather than self-funding every layer of the value chain, leading regional institutions are structuring targeted co-investments that bring specialized operating expertise alongside shared risk.'
      ],
      takeaways_ar: [
        'ربط صرف الميزانيات الرأسمالية بمعالم تحقق تجاري وتشغيلي واضحة.',
        'تحديد القدرات الجوهرية للاحتفاظ بها داخلياً مقابل الأنشطة القابلة للشراكة.',
        'بناء لوحات متابعة تنفيذية تدمج التدفقات النقدية بمؤشرات الأثر الاستراتيجي.'
      ],
      takeaways_en: [
        'Tie capital releases to validated commercial and operational stage-gates.',
        'Separate core differentiating capabilities from layers best executed via partnerships.',
        'Unify cash-flow discipline and strategic KPIs in a single board dashboard.'
      ]
    },
    {
      id: 'enterprise-ai',
      img: 'assets/insight-2.webp',
      cat_ar: 'التحول الرقمي والذكاء الاصطناعي',
      cat_en: 'Digital & AI',
      read_ar: '٤ دقائق قراءة',
      read_en: '4 min read',
      title_ar: 'من التجارب المحدودة إلى الأثر التشغيلي: خارطة تبنّي الذكاء الاصطناعي في المؤسسات',
      title_en: 'From Pilots to Operating Impact: Pragmatic AI Adoption for GCC Enterprises',
      excerpt_ar: 'لماذا تفشل معظم المبادرات التقنية عند مرحلة التجربة، وكيف تبني القيادات حالات استخدام ذات عائد ملموس.',
      excerpt_en: 'Why most enterprise AI initiatives stall in pilot mode—and how executive teams scale measurable use cases.',
      body_ar: [
        'تستثمر المؤسسات الخليجية بوتيرة متسارعة في تقنيات البيانات والذكاء الاصطناعي، غير أن الفجوة بين التجارب المحدودة والأثر المالي الفعلي لا تزال واسعة في كثير من القطاعات.',
        'يكمن الفارق الجوهري في نقطة البداية: فالمؤسسات الناجحة تبدأ بإعادة تصميم عمليات تشغيلية عالية القيمة — مثل التنبؤ بالطلب، وإدارة سلاسل الإمداد، وخدمة العملاء — ثم توظف التقنية لخدمة تلك العمليات، لا العكس.',
        'إلى جانب البنية التقنية وحوكمة البيانات، يمثل تمكين الموظفين وإعادة صياغة سياسات اتخاذ القرار العنصر الحاسم الذي يحوّل الأدوات الذكية إلى ميزة تنافسية يومية.'
      ],
      body_en: [
        'Enterprises across the GCC are accelerating investments in analytics and artificial intelligence, yet the gap between promising proofs-of-concept and bottom-line impact remains wide.',
        'The differentiating factor is where leadership starts. Organizations capturing real value begin by redesigning high-leverage workflows—demand forecasting, procurement, and customer operations—and deploy AI in service of those workflows rather than as standalone labs.',
        'Alongside clean data governance and security compliance, workforce enablement and clear decision accountability determine whether new tools become everyday competitive advantages.'
      ],
      takeaways_ar: [
        'التركيز على ٣ إلى ٥ حالات استخدام عالية الأثر بدلاً من تشتيت الجهود.',
        'معالجة جودة البيانات وحوكمتها بالتوازي مع التنفيذ لا بعده.',
        'تعيين ملاك أعمال واضحين لكل مبادرة رقمية مع مستهدفات قابلة للقياس.'
      ],
      takeaways_en: [
        'Prioritize 3–5 high-value workflows instead of fragmented experimentation.',
        'Address data quality and governance in parallel with deployment.',
        'Assign business-line owners accountable for measurable adoption KPIs.'
      ]
    },
    {
      id: 'gcc-ma',
      img: 'assets/insight-3.webp',
      cat_ar: 'الاندماج والاستحواذ',
      cat_en: 'M&A & Expansion',
      read_ar: '٦ دقائق قراءة',
      read_en: '6 min read',
      title_ar: 'حماية القيمة بعد الاستحواذ: أول ١٠٠ يوم في صفقات التوسع العابرة للحدود',
      title_en: 'Protecting Value After the Deal: The First 100 Days in Cross-Border GCC M&A',
      excerpt_ar: 'العوامل التنظيمية والثقافية والتشغيلية التي تحسم نجاح صفقات الاندماج بين أسواق الخليج.',
      excerpt_en: 'The operational, governance, and cultural priorities that determine whether cross-border acquisitions deliver promised synergies.',
      body_ar: [
        'تشهد أسواق المنطقة نشاطاً متنامياً في صفقات الاندماج والاستحواذ كمسار سريع لدخول أسواق جديدة أو اكتساب قدرات تخصصية. ومع ذلك، فإن القيمة الحقيقية للصفقة تُصنع — أو تُفقد — بعد توقيع العقود.',
        'تتطلب الأيام المئة الأولى توازناً دقيقاً بين الحفاظ على استمرارية الأعمال والعملاء، وتفعيل خطط التآزر التجاري والتشغيلي، ومواءمة أنظمة التقارير المالية والحوكمة دون إرباك الكفاءات الأساسية.',
        'إن تأسيس مكتب تكامل مخصص قبل إغلاق الصفقة يتيح للقيادة التحرك بثقة منذ اليوم الأول، ومعالجة الفجوات الثقافية والتنظيمية بشفافية وسرعة.'
      ],
      body_en: [
        'Cross-border M&A is increasingly used by GCC groups to enter adjacent markets and acquire specialized capabilities. Yet deal value is consistently won—or eroded—after closing.',
        'The first 100 days demand a disciplined balance: protecting commercial continuity and key talent while activating validated cost and revenue synergies and harmonizing financial reporting.',
        'Standing up an integration management office ahead of day one equips leadership to move decisively, communicate clearly with stakeholders, and track synergy capture against the original deal thesis.'
      ],
      takeaways_ar: [
        'البدء بتخطيط التكامل بالتوازي مع مرحلة العناية الواجبة التجارية.',
        'حماية العلاقات مع كبار العملاء والكفاءات القيادية خلال الأشهر الأولى.',
        'متابعة تحقق أوجه التآزر أسبوعياً مقارنة بافتراضات الصفقة.'
      ],
      takeaways_en: [
        'Begin integration planning alongside commercial due diligence.',
        'Safeguard key customer relationships and leadership talent from day one.',
        'Track realized synergies weekly against the original investment thesis.'
      ]
    }
  ];

  /* ---------------- Render Capabilities ---------------- */
  function renderCapabilities() {
    if (!capabilitiesGrid) return;
    const ar = lang === 'ar';
    capabilitiesGrid.innerHTML = capabilities
      .map((c) => {
        const tags = ar ? c.tags_ar : c.tags_en;
        return `
          <article class="cap-card">
            <div class="cap-top">
              <span class="cap-num">${c.num}</span>
              <span class="cap-icon" aria-hidden="true">${c.icon}</span>
            </div>
            <h3>${ar ? c.title_ar : c.title_en}</h3>
            <p>${ar ? c.desc_ar : c.desc_en}</p>
            <div class="cap-detail">
              ${tags.map((t) => `<span class="cap-tag">${t}</span>`).join('')}
            </div>
          </article>`;
      })
      .join('');
  }

  /* ---------------- Render Industries Tabs & Panel ---------------- */
  function renderIndustries() {
    if (!industryTabs || !industryPanel) return;
    const ar = lang === 'ar';
    industryTabs.innerHTML = industries
      .map(
        (ind) => `
        <button
          type="button"
          role="tab"
          class="ind-tab${ind.id === activeIndustryId ? ' active' : ''}"
          aria-selected="${ind.id === activeIndustryId ? 'true' : 'false'}"
          data-ind="${ind.id}"
        >${ar ? ind.tab_ar : ind.tab_en}</button>`
      )
      .join('');

    const cur = industries.find((i) => i.id === activeIndustryId) || industries[0];
    const points = ar ? cur.points_ar : cur.points_en;
    industryPanel.innerHTML = `
      <div class="ind-copy">
        <span class="ind-eyebrow">${ar ? cur.eyebrow_ar : cur.eyebrow_en}</span>
        <h3>${ar ? cur.title_ar : cur.title_en}</h3>
        <p>${ar ? cur.desc_ar : cur.desc_en}</p>
        <ul class="ind-list">
          ${points.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
        <div>
          <a href="#consultation" class="btn btn-gold btn-sm">${ar ? 'ناقش تحديات هذا القطاع' : 'Discuss This Sector'}</a>
        </div>
      </div>
      <div class="ind-media">
        <img src="${cur.img}" alt="${ar ? cur.tab_ar : cur.tab_en}" loading="lazy">
      </div>`;
  }

  if (industryTabs) {
    industryTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.ind-tab');
      if (!btn) return;
      activeIndustryId = btn.dataset.ind;
      renderIndustries();
    });
  }

  /* ---------------- Render Insights & Modal ---------------- */
  const articleModal = document.getElementById('articleModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCat');
  const modalRead = document.getElementById('modalRead');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalTakeaways = document.getElementById('modalTakeaways');

  function renderInsights() {
    if (!insightsGrid) return;
    const ar = lang === 'ar';
    insightsGrid.innerHTML = articles
      .map(
        (a) => `
        <article class="insight-card">
          <div class="insight-media">
            <img src="${a.img}" alt="${ar ? a.title_ar : a.title_en}" loading="lazy">
          </div>
          <div class="insight-body">
            <div class="insight-meta">
              <span class="insight-cat">${ar ? a.cat_ar : a.cat_en}</span>
              <span class="insight-read">${ar ? a.read_ar : a.read_en}</span>
            </div>
            <h3>${ar ? a.title_ar : a.title_en}</h3>
            <p>${ar ? a.excerpt_ar : a.excerpt_en}</p>
            <button type="button" class="insight-btn" data-article="${a.id}">
              <span>${ar ? 'اقرأ الموجز التنفيذي' : 'Read Executive Brief'}</span>
              <span aria-hidden="true">${ar ? '←' : '→'}</span>
            </button>
          </div>
        </article>`
      )
      .join('');
  }

  function populateModal(articleId) {
    const a = articles.find((item) => item.id === articleId);
    if (!a || !articleModal) return;
    const ar = lang === 'ar';
    modalImg.src = a.img;
    modalImg.alt = ar ? a.title_ar : a.title_en;
    modalCat.textContent = ar ? a.cat_ar : a.cat_en;
    modalRead.textContent = ar ? a.read_ar : a.read_en;
    modalTitle.textContent = ar ? a.title_ar : a.title_en;
    const paras = ar ? a.body_ar : a.body_en;
    modalContent.innerHTML = paras.map((p) => `<p>${p}</p>`).join('');
    const takes = ar ? a.takeaways_ar : a.takeaways_en;
    modalTakeaways.innerHTML = `
      <h4>${ar ? 'أبرز الخلاصات التنفيذية' : 'Key Executive Takeaways'}</h4>
      <ul>${takes.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  }

  function openArticle(articleId) {
    activeArticleId = articleId;
    populateModal(articleId);
    articleModal.classList.add('open');
    articleModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeArticle() {
    if (!articleModal) return;
    articleModal.classList.remove('open');
    articleModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeArticleId = null;
  }

  if (insightsGrid) {
    insightsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-article]');
      if (!btn) return;
      openArticle(btn.dataset.article);
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeArticle);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeArticle);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeArticleId) closeArticle();
  });

  /* ---------------- Consultation Booking Form ---------------- */
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');
  const slotChips = document.getElementById('slotChips');
  const bkDate = document.getElementById('bkDate');
  let selectedSlot = '11:00';

  // Set default min date to today
  if (bkDate) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    bkDate.min = `${yyyy}-${mm}-${dd}`;
  }

  if (slotChips) {
    slotChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.slot-chip');
      if (!chip) return;
      selectedSlot = chip.dataset.slot;
      slotChips.querySelectorAll('.slot-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ar = lang === 'ar';
      const nameEl = document.getElementById('bkName');
      const emailEl = document.getElementById('bkEmail');
      const orgEl = document.getElementById('bkOrg');
      const serviceEl = document.getElementById('bkService');
      const dateEl = document.getElementById('bkDate');

      [nameEl, emailEl, orgEl, serviceEl, dateEl].forEach((el) => el.classList.remove('invalid'));

      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const org = orgEl.value.trim();
      const service = serviceEl.value;
      const dateVal = dateEl.value;

      let firstInvalid = null;
      if (!name) { nameEl.classList.add('invalid'); firstInvalid = firstInvalid || nameEl; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailEl.classList.add('invalid');
        firstInvalid = firstInvalid || emailEl;
      }
      if (!org) { orgEl.classList.add('invalid'); firstInvalid = firstInvalid || orgEl; }
      if (!service) { serviceEl.classList.add('invalid'); firstInvalid = firstInvalid || serviceEl; }
      if (!dateVal) { dateEl.classList.add('invalid'); firstInvalid = firstInvalid || dateEl; }

      if (firstInvalid) {
        bookingStatus.className = 'form-status error';
        bookingStatus.textContent = ar
          ? 'يرجى استكمال الحقول المطلوبة وإدخال بريد إلكتروني صحيح وتاريخ مفضل.'
          : 'Please complete all required fields with a valid work email and preferred date.';
        firstInvalid.focus();
        return;
      }

      const refNum = `MRD-${Math.floor(1000 + Math.random() * 9000)}`;
      const selectedOpt = serviceEl.options[serviceEl.selectedIndex];
      const serviceLabel = selectedOpt ? selectedOpt.textContent : service;
      const activeChip = slotChips ? slotChips.querySelector('.slot-chip.active') : null;
      const slotLabel = activeChip ? activeChip.textContent : selectedSlot;

      bookingStatus.className = 'form-status success';
      bookingStatus.textContent = ar
        ? `تم تسجيل طلب الاستشارة التجريبي بنجاح (مرجع #${refNum}) باسم ${name} — ${serviceLabel} بتاريخ ${dateVal} الساعة ${slotLabel}. هذا تأكيد تجريبي للعرض فقط.`
        : `Demo consultation scheduled (Ref #${refNum}) for ${name} — ${serviceLabel} on ${dateVal} at ${slotLabel} AST. This is a demonstration confirmation only.`;

      bookingForm.reset();
    });
  }

  /* ---------------- Mobile Menu & Sticky Header ---------------- */
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  }

  function onScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 36);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Scroll Reveal & Count-Up ---------------- */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    items.forEach((el) => obs.observe(el));
  }

  function initCountUp() {
    const nums = document.querySelectorAll('.count-num');
    if (!nums.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nums.forEach((el) => {
        el.textContent = `${el.dataset.target}${el.dataset.suffix || ''}`;
      });
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = `${target}${suffix}`;
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    nums.forEach((el) => obs.observe(el));
  }

  /* ---------------- Bilingual Language Switcher ---------------- */
  function applyLang(nextLang) {
    lang = nextLang;
    localStorage.setItem('nexora_lang', nextLang);
    html.lang = nextLang;
    html.dir = nextLang === 'ar' ? 'rtl' : 'ltr';

    if (langToggle) langToggle.textContent = nextLang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll(`[data-${nextLang}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-${nextLang}`);
    });

    document.querySelectorAll(`[data-${nextLang}-ph]`).forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute(`data-${nextLang}-ph`));
    });

    document.title =
      nextLang === 'ar'
        ? 'ميريديان للاستشارات — استشارات الإدارة والاستراتيجية | الرياض والخليج'
        : 'MERIDIAN Advisory — Management & Strategy Consulting | Riyadh & GCC';

    renderCapabilities();
    renderIndustries();
    renderInsights();
    if (activeArticleId) populateModal(activeArticleId);
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLang(lang === 'ar' ? 'en' : 'ar');
    });
  }

  const meridianProgress = document.getElementById('meridianProgress');
  function updateMeridianProgress() {
    if (!meridianProgress) return;
    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    meridianProgress.style.width = `${ratio * 100}%`;
  }
  window.addEventListener('scroll', updateMeridianProgress, { passive: true });
  updateMeridianProgress();

  applyLang(lang);
  initReveal();
  initCountUp();
})();
