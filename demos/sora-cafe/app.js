/** ==========================================================================
   SORA Roastery & Specialty Coffee — Interactive Menu, Beans & Order Tray
   ========================================================================== */

(function () {
  'use strict';

  const html = document.documentElement;
  const langBtn = document.getElementById('cafeLang');
  const menuGrid = document.getElementById('menuGrid');
  const beansGrid = document.getElementById('beansGrid');
  const filterBar = document.getElementById('filterBar');
  const beansLayer = document.getElementById('beansLayer');

  let lang = localStorage.getItem('nexora_lang') || localStorage.getItem('sora_lang') || 'ar';
  let activeCat = 'all';
  let activeOriginId = 'guji';

  /* Single-Origin Coffee Crops (Inspired by Saudi specialty roastery origins & tasting notes) */
  const beanOrigins = [
    {
      id: 'guji',
      name_ar: 'إثيوبيا قوجي',
      name_en: 'Ethiopia Guji',
      process_ar: 'مجففة',
      process_en: 'Natural',
      notes_ar: 'فراولة، توت، شوكولاتة',
      notes_en: 'Strawberry, Berry, Chocolate',
      bag250: 58,
      bag500: 105,
      extra: 0
    },
    {
      id: 'lamartina',
      name_ar: 'السلفادور لا مارتينا',
      name_en: 'El Salvador La Martina',
      process_ar: 'مجففة',
      process_en: 'Natural',
      notes_ar: 'فواكه استوائية، سكر بني، عنب أحمر',
      notes_en: 'Tropical Fruits, Brown Sugar, Red Grape',
      bag250: 64,
      bag500: 118,
      extra: 0
    },
    {
      id: 'harraz',
      name_ar: 'اليمن عقيق حراز',
      name_en: 'Yemen Aqiq Harraz',
      process_ar: 'مجففة لاهوائية',
      process_en: 'Anaerobic Natural',
      notes_ar: 'ياسمين، زبيب، فراولة',
      notes_en: 'Jasmine, Raisin, Strawberry',
      bag250: 88,
      bag500: 162,
      extra: 4
    },
    {
      id: 'mananasi',
      name_ar: 'أوغندا ماناناسي',
      name_en: 'Uganda Mananasi',
      process_ar: 'مجففة',
      process_en: 'Natural',
      notes_ar: 'فواكه مجففة، أناناس، شوكولاتة',
      notes_en: 'Dried Fruits, Pineapple, Chocolate',
      bag250: 56,
      bag500: 102,
      extra: 0
    },
    {
      id: 'fazenda',
      name_ar: 'البرازيل فازيندا',
      name_en: 'Brazil Fazenda',
      process_ar: 'مجففة',
      process_en: 'Natural',
      notes_ar: 'شوكولاتة، توفي، مكسرات',
      notes_en: 'Chocolate, Toffee, Nuts',
      bag250: 52,
      bag500: 95,
      extra: 0
    },
    {
      id: 'alba',
      name_ar: 'كولومبيا ألبا',
      name_en: 'Colombia Alba',
      process_ar: 'مجففة',
      process_en: 'Natural',
      notes_ar: 'رمان، خوخ، فراولة، حلاوة',
      notes_en: 'Pomegranate, Peach, Strawberry, Sweet',
      bag250: 68,
      bag500: 124,
      extra: 2
    }
  ];

  const beanGrindState = {};
  const beanWeightState = {};
  beanOrigins.forEach((b) => {
    beanGrindState[b.id] = 'whole'; // 'whole' | 'ground_filter' | 'ground_espresso'
    beanWeightState[b.id] = '250';  // '250' | '500'
  });

  /* Realistic Jeddah Specialty Coffee Menu */
  const menuItems = [
    {
      id: 'espresso',
      cat: 'hot',
      supportsBean: true,
      img: 'assets/espresso-cup.webp',
      name_ar: 'إسبريسو سنجل أوريجن',
      name_en: 'Single-Origin Espresso',
      desc_ar: 'جرعة غنية من بن إثيوبيا قوجي بكريمة ذهبية وإيحاءات الشوكولاتة الداكنة.',
      desc_en: 'Rich double shot of Ethiopia Guji with golden crema and dark cocoa notes.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Double Shot', price: 11, cal: 10 }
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
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Standard', price: 14, cal: 110 }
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
        { key: 'S', label_ar: 'فلات وايت (صغير)', label_en: 'Flat White', price: 15, cal: 130 },
        { key: 'M', label_ar: 'لاتيه (وسط)', label_en: 'Latte M', price: 16, cal: 190 },
        { key: 'L', label_ar: 'لاتيه (كبير)', label_en: 'Latte L', price: 19, cal: 230 }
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
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 21, cal: 180 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 24, cal: 220 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 27, cal: 260 }
      ]
    },
    {
      id: 'v60',
      cat: 'filter',
      supportsBean: true,
      img: 'assets/v60-pourover.webp',
      name_ar: 'قهوة مقطّرة V60',
      name_en: 'V60 Pour-Over',
      desc_ar: 'تقطير يدوي بطيء من محاصيل إثيوبيا أو كولومبيا (ساخن أو بارد).',
      desc_en: 'Hand-poured filter brew highlighting floral and berry notes (hot or iced).',
      sizes: [
        { key: 'hot', label_ar: 'ساخن', label_en: 'Hot', price: 17, cal: 5 },
        { key: 'cold', label_ar: 'بارد', label_en: 'Iced', price: 18, cal: 5 }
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
        { key: 'slice', label_ar: 'قطعة', label_en: 'Slice', price: 27, cal: 420 }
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
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 13, cal: 15 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 15, cal: 20 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 18, cal: 25 }
      ]
    },
    {
      id: 'spanishlatte',
      cat: 'hot',
      img: 'assets/spanishlatte-cup.webp',
      name_ar: 'سبانش لاتيه',
      name_en: 'Spanish Latte',
      desc_ar: 'إسبريسو مع حليب مكثف محلى وحليب مبخر، حلو ودسم.',
      desc_en: 'Espresso with sweetened condensed milk and steamed milk, sweet and creamy.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 18, cal: 210 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 21, cal: 280 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 24, cal: 340 }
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
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 18, cal: 260 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 21, cal: 340 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 24, cal: 420 }
      ]
    },
    {
      id: 'icedamericano',
      cat: 'cold',
      img: 'assets/icedamericano.webp',
      name_ar: 'آيس أمريكانو',
      name_en: 'Iced Americano',
      desc_ar: 'إسبريسو مزدوج فوق الثلج، منعش وقوي.',
      desc_en: 'Double espresso over ice, refreshing and bold.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 14, cal: 15 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 16, cal: 20 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 19, cal: 25 }
      ]
    },
    {
      id: 'icedlatte',
      cat: 'cold',
      img: 'assets/icedlatte.webp',
      name_ar: 'آيس لاتيه',
      name_en: 'Iced Latte',
      desc_ar: 'إسبريسو مع حليب بارد فوق الثلج، ناعم ومنعش.',
      desc_en: 'Espresso with cold milk over ice, smooth and refreshing.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 17, cal: 150 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 19, cal: 200 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 22, cal: 260 }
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
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 17, cal: 5 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 20, cal: 10 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 23, cal: 15 }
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
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 15, cal: 120 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 17, cal: 160 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 20, cal: 200 }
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
        { key: 'single', label_ar: 'قطعة', label_en: 'Piece', price: 14, cal: 280 }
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
        { key: 'single', label_ar: 'قطعة', label_en: 'Piece', price: 21, cal: 380 }
      ]
    },
    {
      id: 'tiramisu',
      cat: 'dessert',
      img: 'assets/tiramisu.jpg?v=2',
      name_ar: 'تيراميسو كلاسيك',
      name_en: 'Classic Tiramisu',
      desc_ar: 'طبقات بسكويت مغمور بالإسبريسو المختص وكريمة المسكربوني والكاكاو.',
      desc_en: 'Specialty espresso-soaked ladyfingers layered with mascarpone cream and cocoa.',
      sizes: [
        { key: 'single', label_ar: 'قطعة', label_en: 'Serving', price: 26, cal: 360 }
      ]
    },
    {
      id: 'frenchtoast',
      cat: 'dessert',
      img: 'assets/frenchtoast.jpg?v=2',
      name_ar: 'فرنش توست بالكاراميل',
      name_en: 'Caramel Brioche French Toast',
      desc_ar: 'خبز بريوش محمص بالزبدة مع صوص الكاراميل المملح والبيكان.',
      desc_en: 'Warm butter-toasted brioche drizzled with salted caramel and toasted pecans.',
      sizes: [
        { key: 'single', label_ar: 'طبق', label_en: 'Plate', price: 29, cal: 490 }
      ]
    },
    {
      id: 'datepudding',
      cat: 'dessert',
      img: 'assets/datepudding.jpg',
      name_ar: 'بودينغ التمر الدافئ',
      name_en: 'Warm Date Pudding',
      desc_ar: 'كيك التمر الطري مع كريمة الجبن وصوص التوفي والمكسرات المحمصة.',
      desc_en: 'Soft sticky date cake topped with cream cheese glaze, toffee sauce, and nuts.',
      sizes: [
        { key: 'single', label_ar: 'قطعة دافئة', label_en: 'Warm Bowl', price: 25, cal: 440 }
      ]
    },
    {
      id: 'crunchycake',
      cat: 'dessert',
      img: 'assets/crunchycake.jpg?v=2',
      name_ar: 'كرانشي شوكلت كيك',
      name_en: 'Crunchy Chocolate Cake',
      desc_ar: 'طبقات كيك الشوكولاتة مع الفيوتين المقرمش وجاناش الشوكولاتة البلجيكية.',
      desc_en: 'Layered chocolate sponge, crispy feuilletine crunch, and Belgian chocolate ganache.',
      sizes: [
        { key: 'single', label_ar: 'قطعة', label_en: 'Slice', price: 28, cal: 460 }
      ]
    },
    {
      id: 'piccolo',
      cat: 'hot',
      img: 'assets/cortado.webp',
      name_ar: 'بيكولو لاتيه',
      name_en: 'Piccolo Latte',
      desc_ar: 'ريستريتو مركز مع حليب مبخر بقوام مخملي في كوب صغير.',
      desc_en: 'Concentrated ristretto topped with silky steamed milk in a small glass.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Standard', price: 14, cal: 95 }
      ]
    },
    {
      id: 'macchiato',
      cat: 'hot',
      img: 'assets/macchiato-cup.webp',
      name_ar: 'إسبريسو ماكياتو',
      name_en: 'Espresso Macchiato',
      desc_ar: 'جرعة إسبريسو مركزة مع لمسة رغوة حليب ناعمة.',
      desc_en: 'Double espresso marked with a dollop of velvety milk foam.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Double', price: 13, cal: 35 }
      ]
    },
    {
      id: 'caramelmacchiato',
      cat: 'hot',
      img: 'assets/caramelmacchiato-cup.webp',
      name_ar: 'كاراميل ماكياتو ساخن',
      name_en: 'Hot Caramel Macchiato',
      desc_ar: 'إسبريسو مع حليب مبخر وفانيليا وصوص كاراميل محضّر يومياً.',
      desc_en: 'Espresso layered with steamed milk, vanilla, and house-made caramel drizzle.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 18, cal: 210 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 21, cal: 270 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 24, cal: 330 }
      ]
    },
    {
      id: 'icedspanish',
      cat: 'cold',
      img: 'assets/spanishlatte.webp',
      name_ar: 'آيس سبانش لاتيه',
      name_en: 'Iced Spanish Latte',
      desc_ar: 'إسبريسو طازج مع حليب بارد وحليب مكثف محلى فوق الثلج.',
      desc_en: 'Fresh espresso over chilled milk, sweetened condensed milk, and ice.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 19, cal: 230 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 22, cal: 290 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 25, cal: 360 }
      ]
    },
    {
      id: 'icedcaramel',
      cat: 'cold',
      img: 'assets/icedcaramel-cup.webp',
      name_ar: 'آيس كاراميل ماكياتو',
      name_en: 'Iced Caramel Macchiato',
      desc_ar: 'طبقات حليب بارد وثلج وإسبريسو مع صوص كاراميل غني.',
      desc_en: 'Layered cold milk, ice, espresso, and rich house caramel.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 19, cal: 220 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 22, cal: 280 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 25, cal: 340 }
      ]
    },
    {
      id: 'icedmocha',
      cat: 'cold',
      img: 'assets/icedmocha-cup.webp',
      name_ar: 'آيس موكا شوكولاتة',
      name_en: 'Iced Chocolate Mocha',
      desc_ar: 'إسبريسو مع شوكولاتة بلجيكية وحليب بارد فوق الثلج.',
      desc_en: 'Espresso blended with Belgian chocolate and chilled milk over ice.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 19, cal: 250 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 22, cal: 320 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 25, cal: 390 }
      ]
    },
    {
      id: 'icedshaken',
      cat: 'cold',
      img: 'assets/icedshaken-cup.webp',
      name_ar: 'آيس شيكن إسبريسو',
      name_en: 'Iced Shaken Espresso',
      desc_ar: 'دبل شوت إسبريسو مخفوق بالثلج والسكر البني مع رشة حليب.',
      desc_en: 'Double espresso shaken vigorously with ice, brown sugar, and a splash of milk.',
      sizes: [
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 18, cal: 130 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 21, cal: 170 }
      ]
    },
    {
      id: 'espressotonic',
      cat: 'cold',
      img: 'assets/espressotonic-cup.webp',
      name_ar: 'إسبريسو تونيك',
      name_en: 'Espresso Tonic',
      desc_ar: 'إسبريسو فاكهي مع مياه تونيك فوارة وشريحة برتقال منعشة.',
      desc_en: 'Bright single-origin espresso layered over chilled tonic water and citrus.',
      sizes: [
        { key: 'single', label_ar: 'كوب قياسي', label_en: 'Standard', price: 19, cal: 85 }
      ]
    },
    {
      id: 'water',
      cat: 'cold',
      img: 'assets/water.jpg',
      name_ar: 'مياه معدنية',
      name_en: 'Mineral Water',
      desc_ar: 'مياه نقية مبردة (عادية أو فوارة) في عبوة زجاجية.',
      desc_en: 'Chilled pure mineral water (Still or Sparkling) in a glass bottle.',
      sizes: [
        { key: 'still', label_ar: 'ماء عادي', label_en: 'Still', price: 4, cal: 0 },
        { key: 'sparkling', label_ar: 'ماء فوار', label_en: 'Sparkling', price: 7, cal: 0 }
      ]
    },
    {
      id: 'chemex',
      cat: 'filter',
      supportsBean: true,
      img: 'assets/chemex.jpg',
      name_ar: 'كيمكس مقطرة',
      name_en: 'Chemex Pour-Over',
      desc_ar: 'استخلاص نقي وواضح النكهات عبر فلتر كيمكس الورقي (ساخن أو بارد).',
      desc_en: 'Crisp, tea-like body brewed through thick Chemex paper filters (hot or iced).',
      sizes: [
        { key: 'hot', label_ar: 'ساخن', label_en: 'Hot', price: 18, cal: 5 },
        { key: 'cold', label_ar: 'بارد', label_en: 'Iced', price: 19, cal: 5 }
      ]
    },
    {
      id: 'kalita',
      cat: 'filter',
      supportsBean: true,
      img: 'assets/kalita.jpg',
      name_ar: 'كاليتا ويف مقطرة',
      name_en: 'Kalita Wave Brew',
      desc_ar: 'تقطير متوازن القوام والحلاوة بقمع كاليتا المسطح.',
      desc_en: 'Balanced, sweet extraction using a flat-bottom Kalita Wave dripper.',
      sizes: [
        { key: 'hot', label_ar: 'ساخن', label_en: 'Hot', price: 18, cal: 5 },
        { key: 'cold', label_ar: 'بارد', label_en: 'Iced', price: 19, cal: 5 }
      ]
    },
    {
      id: 'aeropress',
      cat: 'filter',
      supportsBean: true,
      img: 'assets/aeropress.jpg',
      name_ar: 'أيروبريس',
      name_en: 'AeroPress Craft Brew',
      desc_ar: 'تحضير بالضغط اليدوي يبرز حلاوة المحصول وقوامه النظيف.',
      desc_en: 'Pressure-brewed filter coffee highlighting rich sweetness and clean finish.',
      sizes: [
        { key: 'hot', label_ar: 'ساخن', label_en: 'Hot', price: 17, cal: 5 },
        { key: 'cold', label_ar: 'بارد', label_en: 'Iced', price: 18, cal: 5 }
      ]
    },
    {
      id: 'coffeeoftheday',
      cat: 'filter',
      supportsBean: true,
      img: 'assets/coffeeoftheday.jpg?v=4',
      name_ar: 'قهوة اليوم المقطّرة',
      name_en: 'Coffee of the Day',
      desc_ar: 'قهوة مقطرة جاهزة يومياً من محصول مختار للباحثين عن التحضير السريع.',
      desc_en: 'Freshly batch-brewed filter coffee from our daily rotating origin.',
      sizes: [
        { key: 'S', label_ar: 'صغير', label_en: 'S', price: 13, cal: 5 },
        { key: 'M', label_ar: 'وسط', label_en: 'M', price: 15, cal: 5 },
        { key: 'L', label_ar: 'كبير', label_en: 'L', price: 16, cal: 5 }
      ]
    }

  ];
  const selectedSize = {};
  const selectedBean = {};
  menuItems.forEach((m) => {
    selectedSize[m.id] = m.sizes.length > 1 ? 1 : 0; // default M where available
    if (m.supportsBean) selectedBean[m.id] = activeOriginId;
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

  /* ---------------- Render Coffee Beans Store ---------------- */
  function getBeanById(id) {
    return beanOrigins.find((b) => b.id === id) || beanOrigins[0];
  }

  function renderBeans() {
    if (!beansGrid) return;
    const ar = lang === 'ar';
    const currency = ar ? 'ريال' : 'SAR';
    const grindOpts = [
      { key: 'whole', ar: 'غير مطحون (حبوب كاملة)', en: 'Whole Bean' },
      { key: 'ground_filter', ar: 'مطحون (تقطير)', en: 'Ground (Filter)' },
      { key: 'ground_espresso', ar: 'مطحون (إسبريسو)', en: 'Ground (Espresso)' }
    ];

    beansGrid.innerHTML = beanOrigins
      .map((b) => {
        const w = beanWeightState[b.id] || '250';
        const g = beanGrindState[b.id] || 'whole';
        const price = w === '500' ? b.bag500 : b.bag250;
        return `
          <article class="bean-card">
            <div class="bean-media">
              <img src="assets/sora-beans.jpg" alt="${ar ? b.name_ar : b.name_en}" loading="lazy">
              <span class="bean-process">${ar ? b.process_ar : b.process_en}</span>
            </div>
            <div class="bean-body">
              <div class="bean-head-row">
                <h3>${ar ? b.name_ar : b.name_en}</h3>
                <span class="bean-price">${price} ${currency}</span>
              </div>
              <p class="bean-notes"><strong>${ar ? 'الإيحاءات:' : 'Notes:'}</strong> ${ar ? b.notes_ar : b.notes_en}</p>
              <div class="bean-options">
                <div class="grind-row">
                  <button type="button" class="grind-pill${w === '250' ? ' active' : ''}" data-bweight="250" data-bid="${b.id}">${ar ? '٢٥٠ جم' : '250g'}</button>
                  <button type="button" class="grind-pill${w === '500' ? ' active' : ''}" data-bweight="500" data-bid="${b.id}">${ar ? '٥٠٠ جم' : '500g'}</button>
                </div>
                <div class="grind-row">
                  ${grindOpts
                    .map(
                      (opt) =>
                        `<button type="button" class="grind-pill${g === opt.key ? ' active' : ''}" data-bgrind="${opt.key}" data-bid="${b.id}">${ar ? opt.ar : opt.en}</button>`
                    )
                    .join('')}
                </div>
                <div class="bean-footer">
                  <button type="button" class="add-btn" data-add-bean="${b.id}">${ar ? '+ أضف للسلة' : '+ Add Bag'}</button>
                </div>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  if (beansGrid) {
    beansGrid.addEventListener('click', (e) => {
      const wBtn = e.target.closest('[data-bweight]');
      if (wBtn) {
        beanWeightState[wBtn.dataset.bid] = wBtn.dataset.bweight;
        renderBeans();
        return;
      }
      const gBtn = e.target.closest('[data-bgrind]');
      if (gBtn) {
        beanGrindState[gBtn.dataset.bid] = gBtn.dataset.bgrind;
        renderBeans();
        return;
      }
      const addBagBtn = e.target.closest('[data-add-bean]');
      if (addBagBtn) {
        const b = getBeanById(addBagBtn.dataset.addBean);
        const w = beanWeightState[b.id] || '250';
        const g = beanGrindState[b.id] || 'whole';
        const price = w === '500' ? b.bag500 : b.bag250;
        const grindLabels = {
          whole: { ar: 'غير مطحون (حبوب كاملة)', en: 'Whole Bean' },
          ground_filter: { ar: 'مطحون (تقطير)', en: 'Ground (Filter)' },
          ground_espresso: { ar: 'مطحون (إسبريسو)', en: 'Ground (Espresso)' }
        };
        const bagId = `bag-${b.id}`;
        const key = `${w}-${g}`;
        const existing = tray.find((t) => t.id === bagId && t.sIdx === key);
        if (existing) {
          existing.qty += 1;
        } else {
          tray.push({
            id: bagId,
            sIdx: key,
            beanId: b.id,
            item: { name_ar: `كيس بن: ${b.name_ar}`, name_en: `Coffee Bag: ${b.name_en}` },
            sizeObj: {
              label_ar: `${w === '500' ? '٥٠٠ جم' : '٢٥٠ جم'} · ${grindLabels[g].ar}`,
              label_en: `${w}g · ${grindLabels[g].en}`,
              price,
              cal: 0
            },
            beanObj: null,
            unitPrice: price,
            qty: 1
          });
        }
        renderTray();
        openTray();
      }
    });
  }

  /* ---------------- Render Menu Cards ---------------- */
  function buildCardHtml(item) {
    const ar = lang === 'ar';
    const currency = ar ? 'ريال' : 'SAR';
    const calUnit = ar ? 'سعرة' : 'kcal';
    const addLabel = ar ? '+ أضف للطلب' : '+ Add to Tray';
    const sIdx = selectedSize[item.id] || 0;
    const sizeObj = item.sizes[sIdx];
    const beanObj = item.supportsBean ? getBeanById(selectedBean[item.id] || activeOriginId) : null;
    const unitPrice = sizeObj.price + (beanObj ? beanObj.extra : 0);

    const sizeControls =
      item.sizes.length > 1
        ? `<div class="size-pills">${item.sizes
            .map(
              (sz, idx) =>
                `<button type="button" class="size-pill${idx === sIdx ? ' active' : ''}" data-item="${item.id}" data-sidx="${idx}">${ar ? sz.label_ar : sz.label_en}</button>`
            )
            .join('')}</div>`
        : `<span class="single-size">${ar ? sizeObj.label_ar : sizeObj.label_en}</span>`;

    const beanControls = item.supportsBean
      ? `<div class="bean-picker">
          <label for="bean-${item.id}">${ar ? 'نوع البن:' : 'Bean:'}</label>
          <select id="bean-${item.id}" class="bean-select" data-bean-item="${item.id}">
            ${beanOrigins
              .map((b) => {
                const extraLabel = b.extra > 0 ? ` (+${b.extra} ${currency})` : '';
                return `<option value="${b.id}"${b.id === beanObj.id ? ' selected' : ''}>${ar ? b.name_ar : b.name_en}${extraLabel}</option>`;
              })
              .join('')}
          </select>
        </div>`
      : '';

    return `
      <article class="drink-card">
        <div class="drink-media">
          <img src="${item.img}" alt="${ar ? item.name_ar : item.name_en}" loading="lazy">
          <span class="cal-badge">${sizeObj.cal} ${calUnit}</span>
        </div>
        <div class="drink-body">
          <div class="drink-top">
            <h3>${ar ? item.name_ar : item.name_en}</h3>
            <span class="drink-price">${unitPrice} ${currency}</span>
          </div>
          <p class="drink-desc">${ar ? item.desc_ar : item.desc_en}</p>
          ${beanControls}
          <div class="size-row">
            ${sizeControls}
            <button type="button" class="add-btn" data-add="${item.id}">${addLabel}</button>
          </div>
        </div>
      </article>`;
  }

  function renderMenu() {
    if (!menuGrid) return;
    const ar = lang === 'ar';

    const catLabels = {
      hot: { ar: 'المشروبات الحارة', en: 'Hot Drinks' },
      cold: { ar: 'المشروبات الباردة', en: 'Cold Drinks' },
      filter: { ar: 'القهوة المقطّرة', en: 'Pour-Over' },
      dessert: { ar: 'الحلى والمخبوزات', en: 'Desserts & Pastries' }
    };
    const catOrder = ['hot', 'cold', 'filter', 'dessert'];

    let items = activeCat === 'all' ? menuItems : menuItems.filter((m) => m.cat === activeCat);

    if (activeCat === 'all') {
      const sections = [];
      catOrder.forEach((cat) => {
        const catItems = menuItems.filter((m) => m.cat === cat);
        if (catItems.length === 0) return;
        const label = ar ? catLabels[cat].ar : catLabels[cat].en;
        sections.push(`
          <section class="menu-category">
            <h3 class="menu-section-title">${label}</h3>
            <div class="menu-category-grid">${catItems.map(buildCardHtml).join('')}</div>
          </section>`);
      });
      menuGrid.innerHTML = sections.join('');
      return;
    }

    menuGrid.innerHTML = items.map(buildCardHtml).join('');
  }

  /* ---------------- Menu Interactions (Size Switch + Bean Select + Add to Tray) ---------------- */
  if (menuGrid) {
    menuGrid.addEventListener('change', (e) => {
      const sel = e.target.closest('.bean-select');
      if (!sel) return;
      selectedBean[sel.dataset.beanItem] = sel.value;
      renderMenu();
    });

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
        const beanId = item.supportsBean ? (selectedBean[id] || activeOriginId) : null;
        const beanObj = beanId ? getBeanById(beanId) : null;
        const unitPrice = sizeObj.price + (beanObj ? beanObj.extra : 0);
        const existing = tray.find((t) => t.id === id && t.sIdx === sIdx && t.beanId === beanId);
        if (existing) existing.qty += 1;
        else tray.push({ id, sIdx, beanId, item, sizeObj, beanObj, unitPrice, qty: 1 });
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
    const totalPrice = tray.reduce((s, t) => s + (t.unitPrice || t.sizeObj.price) * t.qty, 0);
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
        (t, idx) => {
          const beanTxt = t.beanObj ? `${ar ? t.beanObj.name_ar : t.beanObj.name_en} · ` : '';
          const price = t.unitPrice || t.sizeObj.price;
          return `
      <div class="tray-item">
        <div>
          <strong>${ar ? t.item.name_ar : t.item.name_en}</strong>
          <small>${beanTxt}${ar ? t.sizeObj.label_ar : t.sizeObj.label_en} · ${price} ${currency} · ${t.sizeObj.cal} ${calUnit}</small>
        </div>
        <div class="tray-qty">
          <button type="button" data-q="-1" data-idx="${idx}">-</button>
          <span>${t.qty}</span>
          <button type="button" data-q="1" data-idx="${idx}">+</button>
        </div>
      </div>`;
        }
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
      const orderNum = `SORA-${Math.floor(100 + Math.random() * 899)}`;
      if (trayMsgEl) {
        trayMsgEl.textContent =
          lang === 'ar'
            ? `تم إرسال طلبك #${orderNum} إلى الكاشير بنجاح — يرجى التوجه للكاشير لإتمام الدفع والاستلام.`
            : `Order #${orderNum} sent to cashier — please pay at the counter upon pickup.`;
      }
      tray.length = 0;
      renderTray();
      setTimeout(() => { if (trayMsgEl) trayMsgEl.textContent = ''; }, 6500);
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
    localStorage.setItem('nexora_lang', l);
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

    renderBeans();
    renderMenu();
    renderTray();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
  }

  applyLang(lang);
})();
