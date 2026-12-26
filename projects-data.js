/* ==========================================================================
   NEXORA CODE — Shared Portfolio & Case Study Data
   Accurate, honest project metadata (EN & AR)
   ========================================================================== */

window.NEXORA_PROJECTS = [
  {
    id: 'goalgetter',
    slug: 'goalgetter',
    conceptKey: 'volunteer',
    featured: true,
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
    id: 'sora-cafe',
    slug: 'sora-cafe',
    conceptKey: 'restaurant',
    featured: false,
    isActualProject: false,
    liveUrl: 'demos/sora-cafe/index.html',
    githubUrl: null,
    images: {
      desktop: 'assets/portfolio/sora-cafe/desktop.webp',
      mobile: 'assets/portfolio/sora-cafe/mobile.webp',
      screen: 'assets/portfolio/sora-cafe/screen.webp'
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
      en: 'DEMO CONCEPT',
      ar: 'نموذج تجريبي'
    },
    shortDesc: {
      en: 'Warm espresso-toned specialty cafe concept featuring floating bean animations, interactive S/M/L menu pricing & calories, an order tray, and table booking.',
      ar: 'تصميم دافئ لمقهى قهوة مختصة بحبوب بن متحركة، منيو تفاعلي بالأسعار والسعرات والأحجام، سلة طلبات، ونموذج حجز طاولات.'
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
  }
];
