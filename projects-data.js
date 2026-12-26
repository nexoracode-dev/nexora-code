/* ==========================================================================
   NEXORA CODE — Shared Portfolio & Case Study Data
   Accurate, honest project metadata (EN & AR)
   ========================================================================== */

window.NEXORA_PROJECTS = [
  {
    id: 'sora-cafe',
    slug: 'sora-cafe',
    conceptKey: 'restaurant',
    featured: true,
    isActualProject: false,
    liveUrl: 'demos/sora-cafe/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/sora-cafe/desktop.webp',
      mobile: 'assets/portfolio/sora-cafe/mobile.webp',
      screen: 'assets/portfolio/sora-cafe/screen.webp'
    },
    featuredGallery: [
      {
        src: 'assets/portfolio/sora-cafe/desktop.webp',
        label: { en: 'Hero & Espresso', ar: 'الواجهة والإسبريسو' },
        isMobile: false
      },
      {
        src: 'assets/portfolio/sora-cafe/screen.webp',
        label: { en: 'Roastery Beans', ar: 'متجر محاصيل البن' },
        isMobile: false
      },
      {
        src: 'assets/portfolio/sora-cafe/mobile.webp',
        label: { en: 'Mobile View', ar: 'نسخة الجوال' },
        isMobile: true
      }
    ],
    featuredHighlights: {
      en: [
        'Interactive S/M/L Menu, Pricing & Calories',
        'Specialty Beans Store with Grind & Weight',
        'Slide-Out Order Tray & Table Booking'
      ],
      ar: [
        'منيو تفاعلي بالأحجام والأسعار والسعرات',
        'متجر محاصيل بن باختيار الوزن والطحنة',
        'سلة طلبات فورية ونموذج حجز طاولات'
      ]
    },
    name: {
      en: 'SORA Cafe',
      ar: 'مقهى ومحمصة سورا (SORA)'
    },
    subtitle: {
      en: 'Specialty Coffee Website & Interactive Menu',
      ar: 'موقع مقهى مختص ومنيو تفاعلي'
    },
    category: {
      en: 'Hospitality & F&B',
      ar: 'ضيافة ومقاهي'
    },
    status: {
      en: 'Live Interactive Demo Concept',
      ar: 'نموذج حي تفاعلي'
    },
    badge: {
      en: 'FEATURED DEMO',
      ar: 'نموذج استعراضي رئيسي'
    },
    shortDesc: {
      en: 'Warm espresso-toned specialty cafe concept featuring floating bean animations, interactive S/M/L menu pricing & calories, a roastery beans catalog, order tray, and table booking.',
      ar: 'تصميم دافئ لمقهى ومحمصة قهوة مختصة بحبوب بن متحركة، منيو تفاعلي بالأسعار والسعرات والأحجام، متجر محاصيل بن، سلة طلبات، ونموذج حجز طاولات.'
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Grid', 'AR / EN'],
    overview: {
      what: {
        en: 'SORA Cafe is an interactive hospitality website concept crafted for a specialty coffee roastery.',
        ar: 'سورا هو نموذج موقع تفاعلي مصمم لمحمصة ومقهى قهوة مختصة.'
      },
      purpose: {
        en: 'To replace static PDF menus with a mobile-friendly, atmospheric browsing experience showing drink sizes, prices, and calories clearly.',
        ar: 'استبدال قوائم الـ PDF الجامدة بتجربة تصفح جذابة على الجوال توضّح الأحجام والأسعار والسعرات الحرارية بوضوح.'
      },
      audience: {
        en: 'Specialty coffee shops, roasteries, and boutique cafes looking for a dedicated brand presence and menu experience.',
        ar: 'المقاهي المختصة والمحامص التي تبحث عن موقع يعكس هويتها ويبرز قائمة مشروباتها.'
      }
    },
    challenge: {
      en: 'Most local cafe websites rely on heavy static menu images or external PDFs where customers cannot filter drinks, compare cup sizes, or check calories quickly.',
      ar: 'معظم مواقع المقاهي تعتمد على ملفات PDF أو صور ثابتة يصعب تصفحها على الجوال ولا تسمح بفرز المشروبات أو مقارنة الأحجام والسعرات.'
    },
    solution: {
      en: 'We designed a dedicated warm espresso and caramel palette with subtle animated coffee beans, category filters, instant S/M/L price and calorie updates, a slide-out order tray, and a quick table reservation form.',
      ar: 'صمّمنا هوية دافئة بألوان الإسبريسو والكراميل مع حركات بن وبخار لطيفة، تصفية حسب الفئة، تحديث فوري للسعر والسعرات عند تغيير الحجم، وسلة طلبات جانبية ونموذج حجز طاولة.'
    },
    honestyNote: {
      en: 'Concept Scope: SORA Cafe is a demonstration concept. Its order tray and table reservation form run locally in the browser without a connected POS, payment gateway, or WhatsApp dispatch.',
      ar: 'نطاق النموذج: هذا مشروع عرض تجريبي؛ سلة الطلبات ونموذج حجز الطاولة يعملان محلياً في المتصفح بدون ربط فعلي بنظام نقاط بيع أو بوابة دفع.'
    },
    features: [
      {
        title: { en: 'Dedicated Coffee Brand Aesthetic', ar: 'هوية بصرية دافئة للقهوة' },
        desc: {
          en: 'Custom espresso-and-caramel color system with floating coffee bean and steam animations.',
          ar: 'ألوان إسبريسو وكراميل مخصصة للمقاهي مع حركة حبوب البن والبخار في الواجهة.'
        }
      },
      {
        title: { en: 'Interactive Category Menu', ar: 'منيو تفاعلي بالتصنيفات' },
        desc: {
          en: 'Filter across Hot Coffee, Iced & Cold, Pour-Over, and Desserts with dedicated photography.',
          ar: 'تصفية فورية بين القهوة الساخنة، الباردة، المقطّرة، والحلى مع صور مخصصة.'
        }
      },
      {
        title: { en: 'Live Size, Price & Calorie Switcher', ar: 'تبديل الحجم والسعر والسعرات' },
        desc: {
          en: 'Selecting S, M, or L dynamically updates both SAR pricing and calorie counts on each card.',
          ar: 'اختيار الحجم (صغير، وسط، كبير) يحدّث السعر بالريال والسعرات الحرارية مباشرة.'
        }
      },
      {
        title: { en: 'Slide-Out Order Tray', ar: 'سلة طلبات جانبية' },
        desc: {
          en: 'Add items by size, adjust quantities, and view combined order price and total calories.',
          ar: 'إضافة المشروبات بالحجم المختار، تعديل الكمية، وعرض إجمالي السعر والسعرات.'
        }
      },
      {
        title: { en: 'Table Reservation & Bilingual UI', ar: 'حجز الطاولات ودعم اللغتين' },
        desc: {
          en: 'Quick table booking form and instant Arabic/English switching with RTL/LTR support.',
          ar: 'نموذج حجز طاولة سريع مع تبديل فوري بين العربية والإنجليزية.'
        }
      }
    ],
    stack: {
      frontend: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      backend: ['Client-side State (Static Demo)'],
      database: ['In-memory Menu & Tray Data'],
      integrations: ['Bilingual RTL / LTR Switcher']
    }
  },
  {
    id: 'goalgetter',
    slug: 'goalgetter',
    conceptKey: 'volunteer',
    featured: false,
    isActualProject: true,
    liveUrl: null,
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/goalgetter/desktop.webp',
      mobile: 'assets/portfolio/goalgetter/mobile.webp',
      screen: 'assets/portfolio/goalgetter/screen.webp'
    },
    extraScreens: [
      {
        src: 'assets/portfolio/goalgetter/admin-create.webp',
        caption: {
          en: 'Admin Portal — Create & Publish Volunteer Opportunities',
          ar: 'حساب الإدارة — إضافة ونشر الفرص التطوعية'
        }
      },
      {
        src: 'assets/portfolio/goalgetter/student-cert.webp',
        caption: {
          en: 'Student Portal — Volunteer Certificates & Achievements',
          ar: 'حساب الطالب — استعراض وتوثيق الشهادات التطوعية'
        }
      }
    ],
    name: {
      en: 'GoalGetter',
      ar: 'هدف جيتر (GoalGetter)'
    },
    subtitle: {
      en: 'Bilingual Volunteer Management Platform',
      ar: 'منصة متكاملة لإدارة العمل التطوعي'
    },
    category: {
      en: 'Web Application',
      ar: 'تطبيق ويب'
    },
    status: {
      en: 'Graduation Project · Case Study',
      ar: 'مشروع تخرج فعلي · دراسة حالة'
    },
    badge: {
      en: 'GRADUATION PROJECT',
      ar: 'مشروع تخرج فعلي'
    },
    shortDesc: {
      en: 'Role-based volunteer management platform connecting volunteers and organizations with hour tracking, applications, certificates, and admin analytics.',
      ar: 'منصة لإدارة التطوع تربط المتطوعين بالجهات مع تتبع الساعات، التقديم على الفرص، الشهادات، ولوحة تحليلات للإدارة.'
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Drizzle ORM'],
    overview: {
      what: {
        en: 'GoalGetter is a bilingual (Arabic and English) volunteer management web application built originally as a university graduation project.',
        ar: 'هدف جيتر هو تطبيق ويب ثنائي اللغة (عربي وإنجليزي) لإدارة العمل التطوعي، تم تطويره في الأصل كمشروع تخرج جامعي.'
      },
      purpose: {
        en: 'To centralize volunteer registration, opportunity publishing, application review, hour verification, and certificate issuance in one structured workflow.',
        ar: 'توحيد تسجيل المتطوعين، نشر الفرص التطوعية، مراجعة الطلبات، توثيق الساعات، وإصدار الشهادات في مسار عمل واحد منظم.'
      },
      audience: {
        en: 'Volunteers seeking verified opportunities, and non-profit organizations or university coordinators managing volunteer programs.',
        ar: 'المتطوعون الباحثون عن فرص موثقة، والجهات غير الربحية أو منسقو البرامج التطوعية لإدارة فرقهم.'
      }
    },
    challenge: {
      en: 'Coordinating volunteer programs often breaks down across spreadsheets, chat messages, and manual attendance sheets — making it difficult to verify completed hours or generate reliable certificates.',
      ar: 'إدارة البرامج التطوعية تتشتت غالباً بين جداول البيانات والرسائل والمتابعة اليدوية، مما يصعّب مراجعة الطلبات وتوثيق الساعات التطوعية وإصدار الشهادات بدقة.'
    },
    solution: {
      en: 'GoalGetter separates Volunteer and Organization/Admin roles into dedicated views with structured opportunity listings, application status tracking, hour logging, achievement milestones, and analytical charts.',
      ar: 'يفصل النظام بين واجهة المتطوع وواجهة الجهة/الإدارة عبر صلاحيات واضحة، مع عرض منظم للفرص، تتبع حالة الطلبات، سجل الساعات، الشهادات، ورسوم بيانية للمتابعة.'
    },
    honestyNote: {
      en: 'Implementation Distinction: The original graduation project was architected with a PostgreSQL database schema (Drizzle ORM) and full backend API. Because internal role-based portals depend on live database data, GoalGetter is presented here as a full Case Study with real interface screenshots rather than a public live demo.',
      ar: 'توضيح التنفيذ: المشروع الأصلي بُني مع قاعدة بيانات PostgreSQL عبر Drizzle ORM وواجهة برمجية متكاملة. ونظراً لأن البوابات الداخلية تعتمد على بيانات قاعدة حية، نعرض هنا دراسة الحالة الكاملة مع لقطات شاشة حقيقية للمنصة بدلاً من رابط معاينة عام.'
    },
    features: [
      {
        title: { en: 'Role Selection & Registration', ar: 'تسجيل المتطوعين وتحديد الدور' },
        desc: {
          en: 'Dedicated onboarding flow separating Volunteer and Organization/Admin roles with bilingual form support.',
          ar: 'مسار دخول مخصص يفصل بين حساب المتطوع وحساب الجهة/الإدارة مع دعم كامل للغتين.'
        }
      },
      {
        title: { en: 'Opportunities & Applications', ar: 'الفرص التطوعية والطلبات' },
        desc: {
          en: 'Browse published volunteer opportunities, inspect requirements, and submit or review applications.',
          ar: 'استعراض الفرص التطوعية المنشورة، الاطلاع على تفاصيلها، وتقديم الطلبات ومراجعتها.'
        }
      },
      {
        title: { en: 'Volunteer Hours Tracking', ar: 'توثيق وتتبع الساعات التطوعية' },
        desc: {
          en: 'Structured tracking of logged and verified volunteer hours per opportunity.',
          ar: 'سجل منظم لحساب ومتابعة الساعات التطوعية المنجزة والمعتمدة لكل فرصة.'
        }
      },
      {
        title: { en: 'Certificates & Achievements', ar: 'الشهادات والإنجازات' },
        desc: {
          en: 'Dedicated certificates view and progress indicators tied to completed volunteer hours.',
          ar: 'صفحة مخصصة لعرض الشهادات والإنجازات المرتبطة بإتمام الساعات التطوعية.'
        }
      },
      {
        title: { en: 'Organization Dashboard', ar: 'لوحة تحكم الجهة' },
        desc: {
          en: 'Manage volunteer listings, create new opportunities, and oversee incoming applications.',
          ar: 'إدارة الفرص التطوعية، إنشاء فرص جديدة، ومتابعة المتقدمين من لوحة واحدة.'
        }
      },
      {
        title: { en: 'Admin Analytics', ar: 'تحليلات الإدارة' },
        desc: {
          en: 'Visual breakdown of volunteer activity and program metrics built with Recharts.',
          ar: 'رسوم بيانية ومؤشرات لمتابعة نشاط المتطوعين والأداء العام باستخدام Recharts.'
        }
      }
    ],
    stack: {
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Wouter', 'Framer Motion', 'Recharts'],
      backend: ['TanStack React Query', 'Vite Build'],
      database: ['PostgreSQL Schema (Drizzle ORM — original build)'],
      integrations: ['Bilingual i18n (AR / EN)', 'Static Client Demo Mode']
    }
  },
  {
    id: 'meridian',
    slug: 'meridian',
    conceptKey: 'business',
    featured: false,
    isActualProject: false,
    liveUrl: 'demos/meridian/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/meridian/desktop.webp',
      mobile: 'assets/portfolio/meridian/mobile.webp',
      screen: 'assets/portfolio/meridian/screen.webp'
    },
    name: {
      en: 'Meridian Advisory',
      ar: 'ميريديان للاستشارات'
    },
    subtitle: {
      en: 'Corporate Business Website Concept',
      ar: 'نموذج موقع شركات واستشارات'
    },
    category: {
      en: 'Corporate Website',
      ar: 'موقع شركات'
    },
    status: {
      en: 'Live Demo Concept',
      ar: 'نموذج حي تجريبي'
    },
    badge: {
      en: 'DEMO CONCEPT',
      ar: 'نموذج تجريبي'
    },
    shortDesc: {
      en: 'High-trust corporate advisory website concept presenting core services, selected engagements, and direct consultation inquiries.',
      ar: 'نموذج موقع شركات استشاري يعرض الخدمات والأعمال بوضوح مع تجربة تواصل سريعة لحجز الاستشارات.'
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp Link'],
    overview: {
      what: {
        en: 'Meridian Advisory is a corporate website concept built for consulting and B2B service firms.',
        ar: 'ميريديان هو نموذج موقع شركات مصمم لشركات الاستشارات والخدمات التجارية.'
      },
      purpose: {
        en: 'To establish executive credibility above the fold and guide prospective clients cleanly toward consultation inquiries.',
        ar: 'تقديم صورة احترافية موثوقة من اللحظة الأولى وتوجيه الزائر بسلاسة لطلب استشارة.'
      },
      audience: {
        en: 'Advisory firms, B2B service providers, and corporate brands.',
        ar: 'شركات الاستشارات ومزودو الخدمات للشركات والعلامات المؤسسية.'
      }
    },
    challenge: {
      en: 'Corporate websites often overwhelm visitors with dense text blocks and buried contact paths, hurting inquiry conversion.',
      ar: 'مواقع الشركات غالباً ما تزدحم بالنصوص الطويلة وتُخفي طرق التواصل، مما يقلل تفاعل العملاء.'
    },
    solution: {
      en: 'A focused hierarchy with a sharp hero proposition, three structured service cards, concise work previews, and a dual Email + WhatsApp contact section.',
      ar: 'تسلسل بصري واضح يبدأ برسالة قوية، ثم بطاقات خدمات منظمة ونماذج أعمال مختصرة وقسم تواصل مباشر عبر البريد والواتساب.'
    },
    honestyNote: {
      en: 'Concept Scope: Meridian Advisory is a fictional corporate demo created to showcase NEXORA CODE’s B2B website structure.',
      ar: 'نطاق النموذج: ميريديان هو نموذج شركات تجريبي لعرض أسلوب نيكسورا كود في مواقع الأعمال.'
    },
    features: [
      {
        title: { en: 'Executive Hero & Hierarchy', ar: 'واجهة رئيسية واضحة' },
        desc: {
          en: 'Clear value proposition with primary consultation CTA and supporting visual preview.',
          ar: 'عنوان مباشر وزر واضح لحجز الاستشارة مع معاينة بصرية متوازنة.'
        }
      },
      {
        title: { en: 'Structured Services Grid', ar: 'عرض منظم للخدمات' },
        desc: {
          en: 'Three dedicated service cards highlighting Corporate Sites, Landing Pages, and Integrations.',
          ar: 'ثلاث بطاقات خدمات مرتبة تغطي مواقع الشركات وصفحات الهبوط والتكاملات.'
        }
      },
      {
        title: { en: 'Email & WhatsApp Contact Flow', ar: 'تجربة تواصل مزدوجة' },
        desc: {
          en: 'Validated inquiry form preparing email drafts alongside a direct WhatsApp consultation link.',
          ar: 'نموذج تواصل يتحقق من البيانات ويجهّز الرسالة للبريد مع رابط واتساب مباشر.'
        }
      },
      {
        title: { en: 'Responsive & Bilingual UI', ar: 'تجاوب كامل ودعم للغتين' },
        desc: {
          en: 'Adapts cleanly across desktop and mobile with full Arabic RTL and English LTR switching.',
          ar: 'توافق تام مع الجوال والكمبيوتر مع تبديل سلس بين العربية والإنجليزية.'
        }
      }
    ],
    stack: {
      frontend: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      backend: ['None (Static Demo)'],
      database: ['None'],
      integrations: ['Mailto Form Handler', 'WhatsApp Direct Link', 'Bilingual RTL / LTR']
    }
  },
  {
    id: 'veyra',
    slug: 'veyra',
    conceptKey: 'ecommerce',
    featured: false,
    isActualProject: false,
    liveUrl: 'demos/veyra/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/veyra/desktop.webp',
      mobile: 'assets/portfolio/veyra/mobile.webp',
      screen: 'assets/portfolio/veyra/screen.webp'
    },
    name: {
      en: 'VEYRA Essentials',
      ar: 'متجر فيرا (VEYRA)'
    },
    subtitle: {
      en: 'Minimalist E-Commerce Store Concept',
      ar: 'نموذج متجر إلكتروني حديث'
    },
    category: {
      en: 'E-Commerce',
      ar: 'تجارة إلكترونية'
    },
    status: {
      en: 'Live Demo Concept',
      ar: 'نموذج حي تجريبي'
    },
    badge: {
      en: 'DEMO CONCEPT',
      ar: 'نموذج تجريبي'
    },
    shortDesc: {
      en: 'Clean online storefront concept featuring product catalog presentation, interactive shopping cart drawer, and direct WhatsApp order checkout.',
      ar: 'نموذج متجر إلكتروني أنيق يضم عرض المنتجات، سلة تسوق تفاعلية، وإتمام الطلب مباشرة عبر واتساب.'
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp Checkout'],
    overview: {
      what: {
        en: 'VEYRA Essentials is an e-commerce storefront concept built for modern retail and lifestyle brands.',
        ar: 'فيرا هو نموذج متجر إلكتروني مصمم للعلامات التجارية العصرية.'
      },
      purpose: {
        en: 'To deliver fast product browsing, clear SAR pricing, and a low-friction WhatsApp checkout experience.',
        ar: 'تقديم تجربة تصفح سريعة للمنتجات مع أسعار واضحة وإتمام طلب مباشر عبر واتساب.'
      },
      audience: {
        en: 'Boutique retail brands, fashion labels, and direct-to-consumer stores.',
        ar: 'متاجر التجزئة، العلامات الشبابية، والمتاجر المباشرة للعملاء.'
      }
    },
    challenge: {
      en: 'Many small-to-medium stores lose mobile shoppers due to cluttered product grids and multi-step checkout friction.',
      ar: 'كثير من المتاجر تفقد العملاء على الجوال بسبب ازدحام العرض وتعقيد خطوات الشراء.'
    },
    solution: {
      en: 'A minimalist catalog grid with search/sort controls, an instant slide-in cart drawer, and formatted WhatsApp order checkout.',
      ar: 'كتالوج منتجات مرتب مع أدوات بحث وترتيب، سلة تسوق جانبية سريعة، وإرسال تفاصيل الطلب منسّقة مباشرة إلى واتساب.'
    },
    honestyNote: {
      en: 'Concept Scope: VEYRA is a demonstration storefront. Cart state runs in the browser and checkout composes a pre-filled WhatsApp message rather than processing online card payments.',
      ar: 'نطاق النموذج: متجر فيرا هو نموذج عرض تجريبي؛ السلة تعمل على المتصفح والدفع يفتح رسالة واتساب منسّقة بالطلب بدلاً من بوابة دفع بنكية.'
    },
    features: [
      {
        title: { en: 'Product Catalog & Visual Cards', ar: 'كتالوج منتجات واضح' },
        desc: {
          en: 'Six curated products with dedicated product photography, SAR pricing, and quick add-to-cart.',
          ar: 'عرض منظم للمنتجات مع صور مخصصة وأسعار واضحة بالريال وإضافة فورية للسلة.'
        }
      },
      {
        title: { en: 'Slide-Out Shopping Cart', ar: 'سلة تسوق تفاعلية' },
        desc: {
          en: 'Live item counter, item removal, and automatic SAR subtotal calculation.',
          ar: 'عداد منتجات مباشر، إمكانية إزالة العناصر، وحساب تلقائي لإجمالي السلة.'
        }
      },
      {
        title: { en: 'WhatsApp Order Checkout', ar: 'إتمام الطلب عبر واتساب' },
        desc: {
          en: 'Generates a clean itemized order summary with total SAR and opens WhatsApp directly.',
          ar: 'يجمع المنتجات والكميات والإجمالي في رسالة مرتبة ويفتح واتساب لإرسال الطلب.'
        }
      },
      {
        title: { en: 'Bilingual & Store Inquiry Form', ar: 'دعم اللغتين ونموذج تواصل' },
        desc: {
          en: 'Full Arabic/English support with a merchant inquiry form and direct WhatsApp contact.',
          ar: 'تبديل كامل بين العربية والإنجليزية مع نموذج استفسار وتواصل مباشر.'
        }
      }
    ],
    stack: {
      frontend: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      backend: ['None (Static Demo)'],
      database: ['Client-side Product & Cart Array'],
      integrations: ['WhatsApp Checkout Composer', 'Mailto Form', 'Bilingual RTL / LTR']
    }
  },
  {
    id: 'pulseai',
    slug: 'pulseai',
    conceptKey: 'ai',
    featured: false,
    isActualProject: false,
    liveUrl: 'demos/pulseai/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/pulseai/desktop.webp',
      mobile: 'assets/portfolio/pulseai/mobile.webp',
      screen: 'assets/portfolio/pulseai/screen.webp'
    },
    name: {
      en: 'PulseAI Ops',
      ar: 'منصة بالس (PulseAI)'
    },
    subtitle: {
      en: 'AI SaaS Dashboard Concept',
      ar: 'نموذج واجهة تطبيق ذكاء اصطناعي'
    },
    category: {
      en: 'AI Product Concept',
      ar: 'نموذج ذكاء اصطناعي'
    },
    status: {
      en: 'UI / UX Concept Demo',
      ar: 'نموذج واجهة تجريبي'
    },
    badge: {
      en: 'CONCEPT DEMO',
      ar: 'نموذج تصميمي'
    },
    shortDesc: {
      en: 'AI SaaS dashboard UI concept showcasing multi-agent cards, workflow automation views, analytics visuals, and a simulated command bar.',
      ar: 'نموذج واجهة لوحة تحكم للذكاء الاصطناعي تعرض بطاقات الوكلاء، مسارات الأتمتة، الرسوم التحليلية، وشريط أوامر تفاعلي تجريبي.'
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'UI Concept'],
    overview: {
      what: {
        en: 'PulseAI Ops is a visual and interactive UI concept for an AI operations and workflow SaaS dashboard.',
        ar: 'بالس هو نموذج تصميمي وتفاعلي للوحة عمليات وإدارة تدفقات عمل بالذكاء الاصطناعي.'
      },
      purpose: {
        en: 'To demonstrate how NEXORA CODE structures dark-mode SaaS interfaces, agent overviews, and command experiences.',
        ar: 'استعراض قدرة نيكسورا كود على تصميم واجهات الأنظمة السحابية الداكنة ولوحات الوكلاء والأوامر.'
      },
      audience: {
        en: 'SaaS founders, AI startups, and internal operations teams planning product interfaces.',
        ar: 'مؤسسو المشاريع التقنية والشركات الناشئة التي تخطط لبناء واجهات أنظمة ذكية.'
      }
    },
    challenge: {
      en: 'AI tools often feel overwhelming when analytics, agent statuses, and prompt controls are scattered across disconnected screens.',
      ar: 'واجهات أدوات الذكاء الاصطناعي تصبح معقدة عندما تتبعثر التحليلات وحالة الوكلاء ومربع الأوامر في صفحات متفرقة.'
    },
    solution: {
      en: 'A unified dark dashboard layout pairing a clear sidebar, KPI cards, workflow throughput visualization, multi-agent cards, and a clean command bar.',
      ar: 'تخطيط موحّد يجمع القائمة الجانبية، بطاقات المؤشرات، رسم تدفق العمليات، بطاقات الوكلاء، وشريط أوامر واضح في واجهة واحدة.'
    },
    honestyNote: {
      en: 'Important Disclosure: PulseAI Ops is strictly a UI/UX concept demo. Displayed KPIs, analytics graphics, and command-bar replies are simulated client-side — there is no live LLM or external AI API connected.',
      ar: 'توضيح مهم: منصة بالس هي نموذج واجهة تصميمي فقط؛ الأرقام المعروضة والردود في شريط الأوامر هي محاكاة تجريبية في المتصفح ولا يوجد ربط فعلي بنموذج ذكاء اصطناعي خارجي.'
    },
    features: [
      {
        title: { en: 'SaaS Operations Dashboard UI', ar: 'تصميم لوحة عمليات سحابية' },
        desc: {
          en: 'Sidebar navigation, KPI summary cards, and dark-mode hierarchy tailored for clarity.',
          ar: 'قائمة جانبية وبطاقات مؤشرات أداء بتصميم داكن مريح وواضح.'
        }
      },
      {
        title: { en: 'Multi-Agent Interface Cards', ar: 'واجهات الوكلاء المتخصصين' },
        desc: {
          en: 'Visual representation of Research, Writer, and Analyzer agent roles.',
          ar: 'عرض مرئي لأدوار الوكلاء (البحث، الكتابة، والتحليل) ضمن نظام منظم.'
        }
      },
      {
        title: { en: 'Workflow & Analytics Visuals', ar: 'تصور مسارات العمل والتحليلات' },
        desc: {
          en: 'Dedicated visual screens illustrating overview, agent orchestration, and workflow automation.',
          ar: 'شاشات بصرية توضّح النظرة العامة وتنسيق الوكلاء وأتمتة العمليات.'
        }
      },
      {
        title: { en: 'Simulated Command Bar', ar: 'شريط أوامر تجريبي' },
        desc: {
          en: 'Interactive input demonstrating prompt submission flow with simulated status responses.',
          ar: 'حقل أوامر تفاعلي يحاكي تجربة إرسال الأوامر وظهور الردود التجريبية.'
        }
      }
    ],
    stack: {
      frontend: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
      backend: ['None (UI Concept Only)'],
      database: ['None (Simulated Demo Data)'],
      integrations: ['Simulated Command Bar', 'Bilingual RTL / LTR']
    }
  },
  {
    id: 'nova-finance',
    slug: 'nova-finance',
    conceptKey: 'fintech',
    featured: false,
    hiddenFromHome: true,
    isActualProject: false,
    prominentHero: true,
    useDeviceFrames: true,
    liveUrl: 'demos/nova-finance/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/nova-finance/desktop.webp',
      mobile: 'assets/portfolio/nova-finance/mobile.webp',
      screen: 'assets/portfolio/nova-finance/screen.webp'
    },
    videoShowcase: {
      src: 'assets/portfolio/nova-finance/demo-showcase.mp4',
      hasEmbeddedAudio: true,
      poster: 'assets/portfolio/nova-finance/video-poster.webp',
      title: {
        en: 'Real Application Showcase (1080p · 60 FPS)',
        ar: 'عرض حي للتطبيق الفعلي (1080p · 60 إطار/ث)'
      },
      subtitle: {
        en: 'A true 60 FPS Full HD (1920×1080) H.264 recording captured directly from the live NOVA Finance app — smooth receipt laser scan, simulated auto-parse sheet, synced budget & analytics, ambient audio, and NOVA outro.',
        ar: 'تسجيل حقيقي بدقة Full HD (1920×1080) وبمعدل 60 إطاراً في الثانية (H.264) ملتقط مباشرة من تطبيق NOVA Finance — يعرض مسح الفاتورة بالليزر، التحليل التلقائي المحاكى، تحديث الرصيد والتحليلات، مع موسيقى هادئة ونهاية سينمائية.'
      },
      note: {
        en: 'Recorded directly from the client-side prototype at 60 FPS. Receipt detection and parsing are simulated locally with no external OCR or banking APIs.',
        ar: 'تم التسجيل مباشرة من النموذج التفاعلي بمعدل 60 إطار/ث. عملية قراءة الفاتورة وتحليلها هي محاكاة محلية ولا تستخدم OCR أو ربط بنكي حقيقي.'
      }
    },
    journeySteps: [
      {
        num: '01',
        title: { en: 'Open Scanner', ar: 'فتح الماسح' },
        desc: { en: 'Tap the center violet Scan action from the bottom navigation bar.', ar: 'الضغط على زر المسح البنفسجي في منتصف شريط التنقل السفلي.' }
      },
      {
        num: '02',
        title: { en: 'Pick & Scan (0%–100%)', ar: 'اختيار الفاتورة والمسح' },
        desc: { en: 'Select a sample receipt and watch the live laser sweep highlight merchant, items, and total.', ar: 'اختيار عينة فاتورة ومشاهدة شعاع الليزر يظلل المتجر والأصناف والإجمالي.' }
      },
      {
        num: '03',
        title: { en: 'Auto Parse (Simulated)', ar: 'تحليل تلقائي (محاكاة)' },
        desc: { en: 'Receipt shrinks while a crisp white card transitions from shimmer skeletons to parsed fields.', ar: 'تصغّر الفاتورة وتنزلق بطاقة بيضاء تستبدل وميض التحميل بالبيانات المستخرجة.' }
      },
      {
        num: '04',
        title: { en: 'Confirm & Budget Sync', ar: 'التأكيد وتحديث الميزانية' },
        desc: { en: 'Tap Save Expense to reveal the confirmation card with an animated monthly budget progress bar.', ar: 'عند حفظ المصروف تظهر بطاقة التأكيد مع شريط الميزانية الشهري المتحرك.' }
      },
      {
        num: '05',
        title: { en: 'Dashboard & Analytics', ar: 'مزامنة الرئيسية والتحليلات' },
        desc: { en: 'Auto-returns to the Dashboard with a glowing new entry, updated balance, and live SVG charts.', ar: 'عودة تلقائية للرئيسية مع إبراز العملية الجديدة وتحديث الرصيد والرسوم البيانية.' }
      }
    ],
    extraScreens: [
      {
        src: 'assets/portfolio/nova-finance/analytics.webp',
        device: 'desktop',
        caption: {
          en: 'Animated Cashflow Line & Expense Category Donut Charts (SVG)',
          ar: 'رسوم SVG متحركة للتدفق النقدي وتوزيع المصاريف حسب الفئة'
        }
      },
      {
        src: 'assets/portfolio/nova-finance/overbudget.webp',
        device: 'desktop',
        caption: {
          en: 'Smart Over-Budget Alert State (111% Warning Indicator)',
          ar: 'تنبيه تجاوز الميزانية الشهرية الذكي (مؤشر تحذير 111%)'
        }
      },
      {
        src: 'assets/portfolio/nova-finance/scanner-mobile.webp',
        device: 'mobile',
        caption: {
          en: 'Mobile Receipt Scanner — Simulated Auto-Parse Sheet (390px)',
          ar: 'ماسح الفواتير على الجوال — بطاقة التحليل التلقائي المحاكاة'
        }
      }
    ],
    name: {
      en: 'NOVA Finance',
      ar: 'نوفا فاينانس (NOVA Finance)'
    },
    subtitle: {
      en: 'Interactive Mobile-First Fintech Concept Prototype',
      ar: 'نموذج تفاعلي لتطبيق مالي شخصي للهواتف الذكية'
    },
    category: {
      en: 'Interactive Fintech Concept',
      ar: 'مفهوم تفاعلي لتطبيق مالي'
    },
    status: {
      en: 'Interactive Concept / Prototype',
      ar: 'نموذج تفاعلي تجريبي'
    },
    badge: {
      en: 'FINTECH CONCEPT',
      ar: 'مفهوم مالي تفاعلي'
    },
    shortDesc: {
      en: 'Mobile-first purple & violet fintech concept with eased balance counters, floating virtual cards, animated SVG analytics, full CRUD transactions, smart budget alerts, and a simulated receipt scanner.',
      ar: 'نموذج تطبيق مالي تفاعلي بالهوية البنفسجية يضم عدّاد رصيد متحرك، بطاقات افتراضية عائمة، تحليلات SVG متحركة، إدارة كاملة للعمليات، تنبيهات الميزانية، ومحاكاة لمسح الفواتير.'
    },
    tech: ['HTML5', 'CSS3 Animations', 'Vanilla JavaScript', 'Inline SVG Charts', 'LocalStorage'],
    overview: {
      what: {
        en: 'NOVA Finance is a 7-screen interactive mobile-first fintech concept prototype designed with a deep violet and purple visual identity and zero heavy frameworks.',
        ar: 'نوفا فاينانس هو نموذج تفاعلي من ٧ شاشات لتطبيق إدارة مالية شخصية مصمّم بأسلوب الهواتف الذكية وهوية بنفسجية داكنة بدون مكتبات خارجية ثقيلة.'
      },
      purpose: {
        en: 'To demonstrate fluid fintech motion design, real-time client-side balance and budget syncing, inline validation, bilingual RTL/LTR parity, and a simulated receipt-to-expense workflow.',
        ar: 'استعراض مستوى تصميم وتطوير التطبيقات المالية الحديثة من حيث جودة الحركة، المزامنة الفورية للرصيد والميزانية، التحقق من النماذج، وتجربة استخدام ثنائية اللغة.'
      },
      audience: {
        en: 'Fintech startups, product founders, and teams exploring mobile banking UI/UX concepts or interactive product prototypes.',
        ar: 'الشركات الناشئة في التقنية المالية ومؤسسو المنتجات الباحثون عن واجهات وتجارب مستخدم عالية الجودة ونماذج أولية تفاعلية.'
      }
    },
    challenge: {
      en: 'Static fintech mockups rarely communicate how balance counters, card interactions, filters, budget alerts, and receipt-to-expense flows actually feel on a mobile screen.',
      ar: 'التصاميم الثابتة للتطبيقات المالية لا تنقل للعميل الإحساس الفعلي بحركة العدادات، الفلترة، تنبيهات الميزانية، أو رحلة مسح الفاتورة حتى تحديث الرصيد.'
    },
    solution: {
      en: 'Seven streamlined, animated screens backed by a unified localStorage state engine — every add, edit, delete, currency toggle (SAR ↔ USD), or simulated receipt scan updates the balance, budget bar, history, and SVG analytics simultaneously.',
      ar: 'سبع شاشات متسلسلة مدعومة بمحرك حالة موحّد داخل localStorage؛ كل عملية إضافة أو تعديل أو حذف أو تبديل عملة (SAR ↔ USD) أو مسح فاتورة تجريبية ينعكس لحظياً على الرصيد والميزانية والسجل والرسوم البيانية.'
    },
    honestyNote: {
      en: 'Important Disclosure: NOVA Finance is an Interactive Fintech Concept / Prototype built solely for demonstration. It does NOT connect to real banks, payment gateways, or external AI/OCR APIs. All balances, card numbers, transactions, and receipt parsing are simulated locally in your browser.',
      ar: 'توضيح الشفافية: تطبيق نوفا فاينانس هو مفهوم تفاعلي وتجريبي (Prototype) لأغراض العرض فقط، وليس تطبيقاً بنكياً حقيقياً. لا يرتبط بأي بنوك أو بوابات دفع أو خدمات ذكاء اصطناعي/OCR خارجية؛ جميع الأرصدة والبطاقات ونتائج المسح محاكاة محفوظة محلياً في المتصفح.'
    },
    features: [
      {
        title: { en: '7 Connected App Screens', ar: '٧ شاشات مترابطة وسلسة' },
        desc: {
          en: 'Onboarding, Dashboard, Income & Expenses, History, Analytics, Receipt Scanner, and Profile & Settings.',
          ar: 'شاشة ترحيب، لوحة تحكم، دخل ومصاريف، سجل عمليات، تحليلات، ماسح فواتير، والملف والإعدادات.'
        }
      },
      {
        title: { en: 'Animated Balance & Smart Budget Alerts', ar: 'عدّاد رصيد متحرك وتنبيهات ميزانية ذكية' },
        desc: {
          en: 'Eased balance counter paired with a monthly budget bar that shifts to amber (≥80%) and coral rose (>100%) when spending exceeds limits.',
          ar: 'عدّاد رصيد متحرك بانسيابية مع شريط ميزانية يتحول إلى الكهرماني عند 80% والأحمر عند تجاوز الحد (100%).'
        }
      },
      {
        title: { en: 'Interactive Cashflow & Category Charts', ar: 'رسوم بيانية تفاعلية للتدفق النقدي' },
        desc: {
          en: 'Inline SVG area and donut charts animating across week, month, and quarter views with zero external chart libraries.',
          ar: 'رسوم SVG متحركة للدخل والمصروف وتوزيع الفئات عبر عرض أسبوعي وشهري وربع سنوي بدون مكتبات ثقيلة.'
        }
      },
      {
        title: { en: 'Simulated Receipt Scanner Flow', ar: 'محاكي متكامل لمسح الفواتير' },
        desc: {
          en: 'Progress sweep (0% → 100%), field highlights, skeleton shimmer auto-parse sheet (simulated), confirmation card, and highlighted entry on return to Dashboard.',
          ar: 'تسلسل حركة متكامل (شريط تقدم 0% ← 100%، تظليل الحقول، بطاقة تحليل تلقائي محاكاة، بطاقة تأكيد إضافة، ثم إبراز العملية الجديدة في الرئيسية).'
        }
      },
      {
        title: { en: 'Full CRUD, Inline Validation & Empty States', ar: 'إدارة كاملة للعمليات وحالات فارغة أنيقة' },
        desc: {
          en: 'Add, edit, delete, search, filter, and sort transactions with bilingual inline validation, SAR ↔ USD conversion, and one-tap filter clearing.',
          ar: 'إضافة وتعديل وحذف وبحث وفلترة وترتيب العمليات مع تحقق داخلي من النموذج، تحويل دقيق للعملة، وزر مسح الفلاتر بنقرة واحدة.'
        }
      },
      {
        title: { en: 'Bilingual AR/EN & Accent Moods', ar: 'ثنائي اللغة مع تبديل الإضاءة والخصوصية' },
        desc: {
          en: 'Full Arabic RTL and English LTR parity, privacy balance masking, keyboard accessibility, and Violet/Indigo lighting themes.',
          ar: 'دعم كامل للعربية RTL والإنجليزية LTR، إخفاء الأرصدة للخصوصية، دعم لوحة المفاتيح، وتبديل نغمة الإضاءة بين البنفسجي والنيلي.'
        }
      }
    ],
    stack: {
      frontend: ['HTML5', 'CSS3 Animations', 'Vanilla JavaScript', 'Inline SVG Charts'],
      backend: ['None (Client-Side Prototype)'],
      database: ['Browser localStorage (Demo Data)'],
      integrations: ['Simulated Receipt Parser (No External OCR/AI)', 'Bilingual RTL / LTR']
    }
  },
  {
    id: 'apex-motors',
    slug: 'apex-motors',
    conceptKey: 'automotive',
    featured: true,
    hiddenFromHome: true,
    isActualProject: false,
    prominentHero: true,
    useDeviceFrames: true,
    liveUrl: 'demos/apex-motors/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/apex-motors/desktop.webp',
      mobile: 'assets/portfolio/apex-motors/mobile.webp',
      screen: 'assets/portfolio/apex-motors/screen.webp'
    },
    videoShowcase: {
      src: 'assets/portfolio/apex-motors/demo-showcase.mp4',
      hasEmbeddedAudio: true,
      poster: 'assets/portfolio/apex-motors/video-poster.webp',
      title: {
        en: 'Flagship Real-Time 3D Showcase (1080p · 60 FPS)',
        ar: 'عرض ثلاثي الأبعاد حي بدقة 1080p · 60 إطار/ث'
      },
      subtitle: {
        en: 'Captured directly from the live Three.js WebGL showroom — demonstrating 360° camera choreography, real-time paint/wheel/caliper customization, rolling wheels, bespoke cockpit interior, and ambient lighting.',
        ar: 'تسجيل حقيقي مباشر من صالة العرض ثلاثية الأبعاد بـ Three.js — يعرض حركة الكاميرا السلسة، تخصيص الطلاء والجنوط والكليبرات، دوران العجلات، المقصورة الداخلية، والإضاءة المحيطية.'
      },
      note: {
        en: 'Interactive 3D Automotive Concept rendered in real-time WebGL. 3D asset based on Ferrari 458 Italia by vicent091036 (CC BY 4.0).',
        ar: 'مفهوم سيارات تفاعلي ثلاثي الأبعاد يعمل بـ WebGL حي. المجسّم مبني على Ferrari 458 Italia بواسطة vicent091036 تحت رخصة CC BY 4.0.'
      }
    },
    journeySteps: [
      {
        num: '01',
        title: { en: '360° Live Showroom', ar: 'صالة عرض 360° حية' },
        desc: { en: 'Explore the Draco-compressed PBR sports car with damped mouse & touch orbit controls.', ar: 'تدوير حر وسلس حول السيارة ثلاثية الأبعاد بالماوس أو اللمس مع إضاءة استوديو واقعية.' }
      },
      {
        num: '02',
        title: { en: 'GSAP Camera Scroll', ar: 'حركة كاميرا مع التمرير' },
        desc: { en: 'ScrollTrigger glides the camera across hero, aerodynamics, configurator, and cockpit perspectives.', ar: 'انتقالات كاميرا سينمائية عبر GSAP ScrollTrigger بين الهيرو والديناميكية والمُخصّص والمقصورة.' }
      },
      {
        num: '03',
        title: { en: 'Exterior Configurator', ar: 'تخصيص الهيكل الخارجي' },
        desc: { en: 'Switch 6 metallic clearcoat paints, 4 forged wheel finishes, 5 brake caliper colors, LEDs, and wheel spin.', ar: 'تبديل 6 ألوان طلاء معدني لامع، 4 تشطيبات جنوط، 5 ألوان كليبرات، إضاءة LED ودوران العجلات.' }
      },
      {
        num: '04',
        title: { en: 'Bespoke 3D Cockpit', ar: 'مقصورة قيادة 3D مخصصة' },
        desc: { en: 'Step inside the open-top cockpit to customize leather/Alcantara trims and real-time cabin ambient lighting.', ar: 'الدخول إلى المقصورة المفتوحة لتخصيص خامات المقاعد والألكانتارا وتغيير الإضاءة المحيطية.' }
      },
      {
        num: '05',
        title: { en: 'WebGL Performance & Fallback', ar: 'أداء محسن وتوافق ذكي' },
        desc: { en: 'Adaptive pixel ratio for mobile devices plus a clean fallback experience when WebGL is unavailable.', ar: 'تحسين دقة التصيير تلقائياً للجوال مع واجهة بديلة متوافقة للأجهزة التي لا تدعم WebGL.' }
      }
    ],
    extraScreens: [
      {
        src: 'assets/portfolio/apex-motors/interior.webp',
        device: 'desktop',
        caption: {
          en: 'Interactive 3D Cockpit Interior — Saddle Cognac Leather & Cabin Ambient Lighting',
          ar: 'المقصورة الداخلية ثلاثية الأبعاد — جلد كونياك فاخر وإضاءة محيطية قابلة للتخصيص'
        }
      }
    ],
    name: {
      en: 'APEX MOTORS',
      ar: 'أبيكس موتورز (APEX MOTORS)'
    },
    subtitle: {
      en: 'Flagship Interactive 3D Automotive Showroom & Configurator',
      ar: 'المشروع الرائد — تجربة سيارات تفاعلية ثلاثية الأبعاد'
    },
    category: {
      en: 'Flagship Interactive Automotive Concept',
      ar: 'مشروع رائد · مفهوم سيارات 3D تفاعلي'
    },
    status: {
      en: 'Flagship Concept · Real-Time WebGL',
      ar: 'مشروع رائد · WebGL ثلاثي الأبعاد'
    },
    badge: {
      en: 'FLAGSHIP 3D CONCEPT',
      ar: 'المشروع الرائد 3D'
    },
    shortDesc: {
      en: 'NEXORA CODE’s flagship interactive 3D automotive experience built with Three.js, Draco-compressed GLB, and GSAP ScrollTrigger — featuring real-time paint, wheel, caliper, interior, and ambient lighting customization.',
      ar: 'المشروع الرائد لاستوديو نيكسورا كود: صالة عرض سيارات ثلاثية الأبعاد بـ Three.js وGSAP ScrollTrigger مع تخصيص حي للطلاء والجنوط والكليبرات والمقصورة الداخلية والإضاءة المحيطية.'
    },
    tech: ['Three.js', 'WebGL / PBR', 'Draco GLB', 'GSAP ScrollTrigger', 'Bilingual RTL/LTR'],
    overview: {
      what: {
        en: 'APEX MOTORS is NEXORA CODE’s flagship interactive 3D automotive concept built to demonstrate real-time WebGL rendering, physical clearcoat materials, and bespoke product customization.',
        ar: 'أبيكس موتورز هو المشروع الرائد لاستوديو نيكسورا كود لاستعراض قدرات تطوير الويب المتقدمة، التصيير ثلاثي الأبعاد بالوقت الحقيقي، وتخصيص المنتجات الفاخرة داخل المتصفح.'
      },
      purpose: {
        en: 'To prove that luxury brand websites can deliver smooth, responsive 3D product exploration and cinematic scroll storytelling without sacrificing loading speed or mobile usability.',
        ar: 'إثبات قدرة مواقع العلامات الفاخرة على تقديم استكشاف ثلاثي الأبعاد سلس وتجربة تمرير سينمائية دون التضحية بسرعة التحميل أو سهولة الاستخدام على الجوال.'
      },
      audience: {
        en: 'Automotive dealerships, luxury product brands, and enterprise clients seeking high-impact interactive 3D web experiences.',
        ar: 'وكالات السيارات، العلامات التجارية الفاخرة، والشركات الباحثة عن تجارب ويب تفاعلية ثلاثية الأبعاد عالية التأثير.'
      }
    },
    challenge: {
      en: 'Real-time 3D configurators often struggle with heavy asset sizes, washed-out lighting, clunky camera conflicts during page scrolling, and poor mobile responsiveness.',
      ar: 'تواجه مواقع التخصيص ثلاثية الأبعاد عادةً بطء التحميل، ضعف واقعية الإضاءة والانعكاسات، تعارض التمرير مع تدوير الكاميرا، وتراجع الأداء على الهواتف الذكية.'
    },
    solution: {
      en: 'We paired a Draco-compressed 1.6 MB GLB sports car with a custom Three.js PMREM obsidian studio, GSAP ScrollTrigger camera choreography that yields gracefully to manual 360° dragging, and an adaptive mobile renderer with WebGL fallback.',
      ar: 'دمجنا مجسماً مضغوطاً بـ Draco (1.6 MB) داخل استوديو إضاءة PBR داكن، مع حركة كاميرا متناغمة عبر GSAP ScrollTrigger تفسح المجال للتدوير اليدوي 360°، وتحسين تلقائي للأداء على الجوال مع وضع بديل لعدم توفر WebGL.'
    },
    honestyNote: {
      en: 'Attribution & Concept Notice: APEX MOTORS is an interactive automotive showcase concept built by NEXORA CODE, not an official manufacturer site. The 3D model is adapted from "Ferrari 458 Italia" by vicent091036 (Three.js official repository), licensed under Creative Commons Attribution 4.0 (CC BY 4.0).',
      ar: 'تنويه ونسبة المصدر: أبيكس موتورز هو مفهوم عرض سيارات تفاعلي من تطوير نيكسورا كود وليس موقعاً رسمياً لأي شركة سيارات. المجسّم ثلاثي الأبعاد مقتبس من نموذج "Ferrari 458 Italia" بواسطة vicent091036 تحت رخصة CC BY 4.0.'
    },
    features: [
      {
        title: { en: 'Real-Time 360° PBR Showroom', ar: 'صالة عرض 360° بإضاءة PBR واقعية' },
        desc: {
          en: 'Draco-compressed GLB sports car with ACES Filmic tone mapping, RoomEnvironment studio reflections, and grounded contact AO shadows.',
          ar: 'مجسّم رياضي مضغوط بـ Draco مع معايرة لونية سينمائية ACES Filmic، انعكاسات استوديو واقعية، وظل تلامس أرضي.'
        }
      },
      {
        title: { en: 'Exterior 3D Configurator', ar: 'مُخصّص خارجي ثلاثي الأبعاد' },
        desc: {
          en: 'Customize 6 clearcoat metallic paints, 4 forged wheel finishes, 5 brake caliper colors, LED headlights/taillights, and live rolling wheels.',
          ar: 'تخصيص 6 ألوان طلاء معدني لامع، 4 تشطيبات جنوط، 5 ألوان كليبرات فرامل، إضاءة LED، ودوران العجلات في الوقت الحقيقي.'
        }
      },
      {
        title: { en: 'Interactive 3D Cockpit Interior', ar: 'تجربة مقصورة قيادة ثلاثية الأبعاد' },
        desc: {
          en: 'Step inside the sculpted open-top interior with 4 leather/Alcantara trim themes, 4 cabin ambient lighting colors, and 3 interior camera angles.',
          ar: 'استكشاف المقصورة المفتوحة مع 4 خامات جلد وألكانتارا، 4 ألوان للإضاءة المحيطية، و3 زوايا كاميرا داخلية.'
        }
      },
      {
        title: { en: 'GSAP ScrollTrigger Choreography', ar: 'حركة تمرير سينمائية بـ GSAP' },
        desc: {
          en: 'Smooth scroll-linked camera transitions across Showroom, Aerodynamics, Configurator, and Cockpit sections with one-click reset.',
          ar: 'انتقالات كاميرا سلسة مترابطة مع التمرير عبر أقسام المعرض والديناميكية والمُخصّص والمقصورة مع زر إعادة تعيين فوري.'
        }
      },
      {
        title: { en: 'Mobile Performance & WebGL Fallback', ar: 'أداء محسن للجوال ووضع بديل' },
        desc: {
          en: 'Adaptive pixel ratio capping on mobile devices, touch-friendly layout, and a clean fallback screen if WebGL is disabled.',
          ar: 'ضبط تلقائي لدقة التصيير على الهواتف الذكية لتسريع الأداء، مع شاشة بديلة أنيقة في حال تعطيل WebGL.'
        }
      },
      {
        title: { en: 'Full Bilingual AR / EN Support', ar: 'دعم كامل للعربية والإنجليزية' },
        desc: {
          en: 'Complete Arabic RTL and English LTR parity across navigation, configurator controls, technical specs, and telemetry bars.',
          ar: 'دعم متكامل للعربية RTL والإنجليزية LTR في القوائم، أدوات التخصيص، المواصفات الهندسية، والأرقام التقنية.'
        }
      }
    ],
    stack: {
      frontend: ['Three.js (WebGL)', 'GSAP + ScrollTrigger', 'HTML5 / CSS3', 'ES Modules'],
      backend: ['Static Client-Side Architecture'],
      database: ['Draco-Compressed GLB (1.6 MB)'],
      integrations: ['PMREM RoomEnvironment PBR', 'CC BY 4.0 3D Model', 'Bilingual RTL / LTR']
    }
  },
  {
    id: 'forge',
    slug: 'forge',
    conceptKey: 'pc-builder',
    featured: true,
    hiddenFromHome: true,
    isActualProject: false,
    prominentHero: true,
    useDeviceFrames: true,
    liveUrl: 'demos/forge/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/forge/desktop.webp',
      mobile: 'assets/portfolio/forge/mobile.webp',
      screen: 'assets/portfolio/forge/screen.webp'
    },
    videoShowcase: {
      src: 'assets/portfolio/forge/demo-showcase.mp4',
      hasEmbeddedAudio: true,
      poster: 'assets/portfolio/forge/video-poster.webp',
      title: {
        en: 'Live 3D Hardware Studio Showcase (1080p · 60 FPS)',
        ar: 'عرض الاستوديو ثلاثي الأبعاد والتركيب الحي (1080p · 60 إطار/ث)'
      },
      subtitle: {
        en: 'Captured directly from the upgraded FORGE v2 studio — obsidian reflective floor, Ryzen 7 9800X3D · RTX 5080 showcase, RTX 5090 zoom focus, Exploded 3D View, 8-step assembly, and Arctic White RGB.',
        ar: 'تسجيل حي مباشر من نسخة FORGE v2 المطوّرة — أرضية استوديو عاكسة، تجميعة Ryzen 7 9800X3D وRTX 5080، تقريب سينمائي عند تركيب RTX 5090، تفكيك 3D، تركيب تلقائي من 8 خطوات، وإضاءة RGB.'
      },
      note: {
        en: 'Illustrative showcase build (Ryzen 7 9800X3D · RTX 5080 · DDR5 RGB · 360mm AIO · O11 Dynamic EVO) — not products offered for sale. Prices and wattage are estimates.',
        ar: 'تجميعة استعراضية توضيحية (Ryzen 7 9800X3D · RTX 5080 · DDR5 RGB · تبريد مائي 360mm · O11 Dynamic EVO) وليست منتجات معروضة للبيع. الأسعار والطاقة قيم تقديرية.'
      }
    },
    journeySteps: [
      {
        num: '01',
        title: { en: 'Select Chassis & Core', ar: 'اختيار الصندوق والمنصة' },
        desc: { en: 'Pick between panoramic glass, airflow mesh, or compact mATX cases plus matching ATX/mATX motherboards.', ar: 'اختر بين الصندوق البانورامي الزجاجي أو الشبكي أو المدمج مع اللوحة الأم المناسبة.' }
      },
      {
        num: '02',
        title: { en: 'Swap All 9 Hardware Parts', ar: 'تبديل الـ 9 قطع بالوقت الحقيقي' },
        desc: { en: 'Every CPU, GPU, RAM kit, cooler, fan set, NVMe SSD, and PSU updates the actual 3D rig immediately.', ar: 'تغيير المعالج وكرت الشاشة والرام والتبريد والمراوح والتخزين والمزود يحدّث المجسّم ثلاثي الأبعاد فوراً.' }
      },
      {
        num: '03',
        title: { en: 'Live Compatibility Engine', ar: 'محرك فحص التوافق الفوري' },
        desc: { en: 'Validates CPU socket, DDR4/DDR5 RAM, GPU length, radiator clearance, form factor, and PSU wattage.', ar: 'يتحقق لحظياً من المقبس وجيل الرام وطول الكرت والراديتر ومقاس الصندوق وكفاية الطاقة.' }
      },
      {
        num: '04',
        title: { en: 'Explode & Auto-Assemble', ar: 'تفكيك 3D وتركيب تلقائي' },
        desc: { en: 'Inspect floating hardware in Exploded View or watch all 8 internal components click into place step by step.', ar: 'افحص القطع منفصلة في وضع التفكيك أو شاهد جميع المكونات تتركّب في أماكنها خطوة بخطوة.' }
      },
      {
        num: '05',
        title: { en: 'RGB Studio & Saved Builds', ar: 'استوديو RGB وحفظ التجميعة' },
        desc: { en: 'Customize RGB colors, spectrum effects, brightness, fan RPM, chassis finish, and save builds locally.', ar: 'خصّص ألوان وتأثيرات RGB وسطوعها وسرعة المراوح ولون الهيكل واحفظ التجميعة محلياً.' }
      }
    ],
    extraScreens: [
      {
        src: 'assets/portfolio/forge/rgb-studio.webp',
        device: 'desktop',
        caption: {
          en: 'RGB & Chassis Studio — Arctic White Finish, Electric Violet Glow & Dual-Tower Air Cooler',
          ar: 'استوديو الإضاءة والهيكل — لون أبيض ثلجي، إضاءة بنفسجية، ومبرد هوائي مزدوج الأبراج'
        }
      }
    ],
    name: {
      en: 'FORGE',
      ar: 'فورج (FORGE)'
    },
    subtitle: {
      en: 'Flagship Immersive 3D PC Building Studio',
      ar: 'المشروع الرائد — استوديو تجميع الكمبيوتر ثلاثي الأبعاد'
    },
    category: {
      en: 'Flagship Interactive 3D Hardware Studio',
      ar: 'مشروع رائد · استوديو عتاد 3D تفاعلي'
    },
    status: {
      en: 'Flagship Concept · Real-Time WebGL',
      ar: 'مشروع رائد · WebGL ثلاثي الأبعاد'
    },
    badge: {
      en: 'FLAGSHIP 3D STUDIO',
      ar: 'استوديو 3D رائد'
    },
    shortDesc: {
      en: 'An interactive 3D PC building studio built with Three.js and GSAP — featuring 9 live-swappable modular 3D components, a real 6-rule compatibility engine, exploded view, auto-assembly choreography, and RGB customization.',
      ar: 'استوديو تفاعلي لبناء أجهزة الكمبيوتر ثلاثي الأبعاد بـ Three.js وGSAP — يضم 9 مكونات حية قابلة للتبديل في المشهد، محرك توافق حقيقي من 6 قواعد، وضع التفكيك والتركيب التلقائي، واستوديو RGB كامل.'
    },
    tech: ['Three.js', 'Procedural PBR 3D', 'GSAP', 'Compatibility Engine', 'LocalStorage'],
    overview: {
      what: {
        en: 'FORGE is NEXORA CODE’s flagship interactive 3D PC building studio allowing visitors to assemble, inspect, validate, and illuminate custom gaming PCs directly in the browser.',
        ar: 'فورج هو استوديو تجميع كمبيوتر ثلاثي الأبعاد من تطوير نيكسورا كود، يتيح للزائر اختيار القطع، تركيبها أمامه، التحقق من توافقها، وتخصيص إضاءة RGB مباشرة داخل المتصفح.'
      },
      purpose: {
        en: 'To go beyond passive 3D viewers by combining real-time modular 3D assembly, functional engineering rules, live wattage calculations, and tactile studio aesthetics.',
        ar: 'تجاوز مجرد عرض مجسم ثابت عبر الجمع بين التركيب ثلاثي الأبعاد التفاعلي، قواعد التوافق الهندسية الحقيقية، حساب الطاقة والتكلفة، وتجربة بصرية فاخرة.'
      },
      audience: {
        en: 'PC hardware brands, custom rig builders, gaming e-commerce stores, and clients seeking interactive 3D product configurators.',
        ar: 'متاجر العتاد وتجميعات الألعاب، شركات التقنية، والعملاء الباحثون عن منصات تخصيص منتجات ثلاثية الأبعاد.'
      }
    },
    challenge: {
      en: 'Most online PC builders are plain text dropdown tables that never let buyers see how a 358mm flagship GPU, 360mm radiator, or compact mATX chassis actually looks and fits together.',
      ar: 'معظم مواقع تجميع الكمبيوتر عبارة عن قوائم نصية جامدة لا تتيح للعميل رؤية شكل الكرت أو التبريد أو تناسق الألوان والإضاءة داخل الصندوق قبل الشراء.'
    },
    solution: {
      en: 'We engineered a 9-module procedural PBR Three.js assembly with live canvas textures (including an OLED AIO display updating with the chosen CPU), GSAP exploded & assembly choreography, and a 6-rule compatibility validator.',
      ar: 'طوّرنا مجسماً معيارياً من 9 وحدات PBR مترابطة بخامات حية (بما فيها شاشة OLED على التبريد تتحدث باسم المعالج وحرارته)، مع حركات تفكيك وتركيب بـ GSAP ومحرك توافق لحظي من 6 قواعد.'
    },
    honestyNote: {
      en: 'Concept Disclosure: FORGE is an interactive 3D PC building concept created by NEXORA CODE using custom procedural Three.js hardware models. Component prices (SAR/USD) and power load figures are illustrative estimates for demonstration.',
      ar: 'تنويه المفهوم: فورج هو نموذج تفاعلي لاستوديو تجميع كمبيوتر من تطوير نيكسورا كود باستخدام مجسمات PBR برمجية مخصصة. الأسعار (ريال/دولار) واستهلاك الطاقة قيم تقديرية للعرض فقط.'
    },
    features: [
      {
        title: { en: '9 Real-Time Swappable 3D Components', ar: '9 مكونات ثلاثية الأبعاد تتغير لحظياً' },
        desc: {
          en: 'Case, Motherboard, CPU, GPU, RAM, Cooler, Fans, NVMe SSD, and PSU — every selection visibly transforms the 3D PC.',
          ar: 'الصندوق، اللوحة الأم، المعالج، كرت الشاشة، الرام، التبريد، المراوح، التخزين، ومزود الطاقة — كل اختيار يغيّر المجسّم فوراً.'
        }
      },
      {
        title: { en: '6-Rule Hardware Compatibility Engine', ar: 'محرك توافق هندسي من 6 قواعد' },
        desc: {
          en: 'Detects CPU socket mismatches, DDR4/DDR5 conflicts, mATX/ATX case limits, GPU length, radiator clearance, and PSU wattage.',
          ar: 'يكتشف فوراً تعارض المقبس، جيل الرام، مقاس اللوحة والصندوق، طول كرت الشاشة، مقاس الراديتر، وكفاية مزود الطاقة.'
        }
      },
      {
        title: { en: 'Exploded 3D View & Auto-Assemble', ar: 'وضع التفكيك 3D والتركيب التلقائي' },
        desc: {
          en: 'GSAP-choreographed animations pull all components apart for inspection or assemble the entire PC step by step.',
          ar: 'أنميشن سينمائي بـ GSAP يفكّك جميع القطع للفحص أو يركّب الجهاز كاملاً خطوة بخطوة مع تحريك الكاميرا.'
        }
      },
      {
        title: { en: 'Live RGB, Fan RPM & Chassis Studio', ar: 'استوديو RGB وسرعة المراوح والهيكل' },
        desc: {
          en: 'Customize RGB presets or custom colors, breathing/spectrum/pulse effects, brightness, spinning fan RPM, and 3 case finishes.',
          ar: 'تخصيص ألوان RGB وتأثيرات التنفس والموجة والنبض، السطوع، سرعة دوران المراوح، و3 ألوان للهيكل.'
        }
      },
      {
        title: { en: 'Live Build Summary & Persistence', ar: 'ملخص التجميعة والحفظ المحلي' },
        desc: {
          en: 'Real-time SAR/USD cost breakdown, wattage load gauge, and localStorage save/reset functionality.',
          ar: 'حساب فوري للتكلفة التقديرية بالريال والدولار، مؤشر حمل الطاقة، وحفظ أو إعادة تعيين التجميعة محلياً.'
        }
      },
      {
        title: { en: 'Bilingual AR/EN & Mobile Optimization', ar: 'ثنائي اللغة ومحسّن للجوال' },
        desc: {
          en: 'Full Arabic RTL & English LTR UI, adaptive mobile viewport & touch orbiting, plus a WebGL fallback mode.',
          ar: 'واجهة عربية RTL وإنجليزية LTR كاملة، كاميرا ولمس محسّنان للجوال، ووضع توافق عند تعطيل WebGL.'
        }
      }
    ],
    stack: {
      frontend: ['Three.js (WebGL)', 'GSAP Choreography', 'HTML5 / CSS3', 'ES Modules'],
      backend: ['Client-Side Compatibility Engine'],
      database: ['Browser localStorage (Saved Builds)'],
      integrations: ['Procedural PBR Canvas Textures', 'PMREM Studio Lighting', 'Bilingual RTL / LTR']
    }
  }
];
