export const BODA_IMAGES = {
  heroSoftServe: '/images/heroSoftServe.png', // Images for the Bubble Tea items
  menuSoftServeDuo: '/images/menuSoftServeDuo.png', // Images for the Bubble Tea items
  caramelLatteBoba: '/images/caramelLatteBoba.jpg', // Images for the Bubble Tea items
  taCreationMenu: '/images/taCreationMenu.png',
  creationPistacheCup: '/images/creationPistacheCup.png', // Images for the Bubble Tea items
  brownSugarBoba: '/images/brownSugarBoba.jpg', // Images for the Bubble Tea items
  hibiscusBerryBoba: '/images/hibiscusBerryBoba.jpg', // Images for the Bubble Tea items
  agrumesTheVertBoba: '/images/agrumesTheVertBoba.jpg', // Images for the Bubble Tea items
  shopPrepEssaouira: '/images/shopPrepEssaouira.png',
  storefrontEssaouira: '/images/storefrontEssaouira.jpg',
  menuToppingsBar: '/images/menuToppingsBar.jpg',
  essaouiraCoastalVibe: '/images/essaouiraCoastalVibe.png', // Images for the Bubble Tea items
  bodalogo: '/images/bodalogo.png', // Images for the Bubble Tea items
} as const;

export const BODA_LOCATION = {
  address: "29 Avenue de l'Istiqlal",
  city: 'Essaouira 44000, Morocco',
  cityFr: 'Essaouira 44000, Maroc',
  mapsUrl: "https://maps.google.com/?q=29+Avenue+de+l'Istiqlal,+Essaouira+44000,+Morocco",
  instagramUrl: 'https://www.instagram.com/boda.essaouira/',
  instagramHandle: '@boda.essaouira',
  // To add phone / WhatsApp contact later, add real fields here (e.g. whatsappUrl)
  // and render them in BodaFooter + app/nous-trouver. Never ship placeholder numbers.
  hours: {
    fr: 'Lun-Dim · 12h00 - 22h00',
    en: 'Mon-Sun · 12:00 PM - 10:00 PM',
    ar: 'الإثنين-الأحد · 12:00 - 22:00',
  },
  hoursNote: {
    fr: 'Horaires variables selon la saison. Suivez @boda.essaouira pour les horaires du jour.',
    en: 'Hours vary by season. Follow @boda.essaouira for daily updates.',
    ar: 'الأوقات تتغير حسب الموسم. تابع @boda.essaouira للتحديثات اليومية.',
  },
};

export interface BaseOption {
  id: string;
  label: { fr: string; en: string; ar: string };
  sub: { fr: string; en: string; ar: string };
  tag: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
  previewImage: string;
}

export type ToppingCategory = 'Fruit' | 'Crispy' | 'Sweet' | 'Salty';

export interface ToppingOption {
  id: string;
  label: { fr: string; en: string; ar: string };
  shortLabel: { fr: string; en: string; ar: string };
  category: ToppingCategory;
}

export interface SauceOption {
  id: string;
  label: { fr: string; en: string; ar: string };
  sub: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
}

export const SOFT_SERVE_BASES: BaseOption[] = [
  {
    id: 'Fleur de lait',
    label: { fr: 'Fleur de lait', en: 'Fleur de lait', ar: 'زهر الحليب' },
    sub: { fr: 'Douceur lactée', en: 'Silky milk cream', ar: 'نعومة الحليب' },
    tag: { fr: 'Classique', en: 'Classic', ar: 'كلاسيكي' },
    description: {
      fr: 'Douceur lactée pure, texture aérienne et fraîcheur légère.',
      en: 'Pure milky sweetness, airy texture and light freshness.',
      ar: 'حلاوة الحليب الصافية، قوام خفيف وانتعاش فوري.',
    },
    previewImage: BODA_IMAGES.heroSoftServe,
  },
  {
    id: 'Chocolat',
    label: { fr: 'Chocolat', en: 'Chocolate', ar: 'شوكولاتة' },
    sub: { fr: 'Cacao gourmand', en: 'Rich cocoa', ar: 'كاكاو غني' },
    tag: { fr: 'Intense', en: 'Intense', ar: 'غني' },
    description: {
      fr: "Cacao riche et velouté pour les amateurs d'intensité.",
      en: 'Rich and velvety cocoa for chocolate purists.',
      ar: 'كاكاو غني ومخملي لعشاق الطعم القوي.',
    },
    previewImage: BODA_IMAGES.menuSoftServeDuo,
  },
  {
    id: '50/50',
    label: { fr: '50/50', en: '50/50', ar: '50/50' },
    sub: { fr: 'Le duo signature', en: 'Signature swirl', ar: 'المزيج المميز' },
    tag: { fr: 'Signature', en: 'Signature', ar: 'توقيع الدار' },
    description: {
      fr: 'Le tourbillon bicolore signature : fleur de lait & chocolat.',
      en: 'Our signature two-tone swirl: fleur de lait & chocolate.',
      ar: 'الدوامة الثنائية المميزة: زهر الحليب والشوكولاتة.',
    },
    previewImage: BODA_IMAGES.creationPistacheCup,
  },
];

export const TOPPINGS_DATA: ToppingOption[] = [
  {
    id: 'Mangue fraîche',
    label: { fr: 'Mangue fraîche', en: 'Fresh mango', ar: 'مانغو طازج' },
    shortLabel: { fr: 'Mangue', en: 'Mango', ar: 'مانغو' },
    category: 'Fruit',
  },
  {
    id: 'Fraises de saison',
    label: { fr: 'Fraises de saison', en: 'Seasonal strawberries', ar: 'فراولة موسمية' },
    shortLabel: { fr: 'Fraises', en: 'Strawberries', ar: 'فراولة' },
    category: 'Fruit',
  },
  {
    id: 'Perles croustillantes',
    label: { fr: 'Perles croustillantes', en: 'Crispy pearls', ar: 'لؤلؤ مقرمش' },
    shortLabel: { fr: 'Perles', en: 'Pearls', ar: 'لؤلؤ' },
    category: 'Crispy',
  },
  {
    id: 'Éclats de biscuit',
    label: { fr: 'Éclats de biscuit', en: 'Crushed biscuit', ar: 'بسكويت مفتت' },
    shortLabel: { fr: 'Biscuit', en: 'Biscuit', ar: 'بسكويت' },
    category: 'Crispy',
  },
  {
    id: 'Vermicelles colorés',
    label: { fr: 'Vermicelles colorés', en: 'Rainbow sprinkles', ar: 'حبيبات ملونة' },
    shortLabel: { fr: 'Vermicelles', en: 'Sprinkles', ar: 'حبيبات' },
    category: 'Sweet',
  },
  {
    id: 'Copeaux de coco',
    label: { fr: 'Copeaux de coco', en: 'Coconut flakes', ar: 'رقائق جوز الهند' },
    shortLabel: { fr: 'Coco', en: 'Coconut', ar: 'جوز الهند' },
    category: 'Sweet',
  },
  {
    id: 'Cacahuètes grillées',
    label: { fr: 'Cacahuètes grillées', en: 'Roasted peanuts', ar: 'فول سوداني محمص' },
    shortLabel: { fr: 'Cacahuètes', en: 'Peanuts', ar: 'فول سوداني' },
    category: 'Salty',
  },
  {
    id: 'Bretzel croquant',
    label: { fr: 'Bretzel croquant', en: 'Crunchy pretzel', ar: 'بريتزل مقرمش' },
    shortLabel: { fr: 'Bretzel', en: 'Pretzel', ar: 'بريتزل' },
    category: 'Salty',
  },
];

export const SAUCES_DATA: SauceOption[] = [
  {
    id: 'Caramel beurre salé',
    label: { fr: 'Caramel beurre salé', en: 'Salted butter caramel', ar: 'كراميل بالزبدة المملحة' },
    sub: { fr: 'Doux-salé fondant', en: 'Silky sweet & salty', ar: 'حلو ومالح كريمي' },
    description: {
      fr: 'Nappage onctueux à la pointe de sel, star du comptoir.',
      en: 'Smooth caramel drizzle with sea salt, counter favorite.',
      ar: 'صلصة كراميل ناعمة بلمسة ملح البحر، نجمة المحل.',
    },
  },
  {
    id: 'Pistache crispy',
    label: { fr: 'Pistache crispy', en: 'Crispy pistachio', ar: 'فستق مقرمش' },
    sub: { fr: 'Praliné croquant', en: 'Crunchy praline', ar: 'براليني مقرمش' },
    description: {
      fr: 'Crème de pistache gourmande avec éclats croustillants.',
      en: 'Rich pistachio cream with crisp wafer bits.',
      ar: 'كريمة الفستق الغنية مع قطع مقرمشة.',
    },
  },
  {
    id: 'Chocolat noir',
    label: { fr: 'Chocolat noir', en: 'Dark chocolate', ar: 'شوكولاتة داكنة' },
    sub: { fr: 'Coulis intense', en: 'Deep fudge drizzle', ar: 'صوص كاكاو مركز' },
    description: {
      fr: "Coulis fondant et intense pour les puristes.",
      en: 'Rich, velvety dark chocolate pour for purists.',
      ar: 'صوص شوكولاتة داكنة لمحبي الطعم الأصيل.',
    },
  },
  {
    id: 'Coulis fruits rouges',
    label: { fr: 'Coulis fruits rouges', en: 'Red berry coulis', ar: 'كولي الفواكه الحمراء' },
    sub: { fr: 'Touche acidulée', en: 'Tangy berry finish', ar: 'لمسة منعشة وحامضة' },
    description: {
      fr: 'Fraise et framboise acidulées pour équilibrer la douceur.',
      en: 'Tangy strawberry and raspberry to balance the cream.',
      ar: 'مزيج الفراولة والتوت لموازنة الحلاوة.',
    },
  },
];

export interface BubbleTeaItem {
  id: string;
  name: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
  shortDesc: { fr: string; en: string; ar: string };
  sticker: string;
  image: string;
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  stickerTextColor: string;
  roundedClass: 'rounded-t-full' | 'rounded-b-full';
}

export const BUBBLE_TEAS: BubbleTeaItem[] = [
  {
    id: 'brown-sugar',
    name: { fr: 'Brown Sugar Boba', en: 'Brown Sugar Boba', ar: 'براون شوغر بوبا' },
    description: {
      fr: 'Perles caramélisées, lait frais et tourbillon sucre brun.',
      en: 'Caramelized pearls, fresh milk and brown sugar swirl.',
      ar: 'لؤلؤ التابيوكا بالكراميل، حليب طازج وسكر بني.',
    },
    shortDesc: {
      fr: 'Lait frais, sirop de sucre brun et perles de tapioca.',
      en: 'Fresh milk, brown sugar syrup and tapioca pearls.',
      ar: 'حليب طازج، شراب السكر البني ولؤلؤ التابيوكا.',
    },
    sticker: 'بصحتك!',
    image: BODA_IMAGES.brownSugarBoba,
    borderColor: 'border-turquoise',
    badgeBg: 'bg-turquoise',
    badgeText: 'text-on-turquoise',
    stickerTextColor: 'text-turquoise',
    roundedClass: 'rounded-t-full',
  },
  {
    id: 'hibiscus-baies',
    name: { fr: 'Hibiscus & Baies', en: 'Hibiscus & Berries', ar: 'كركديه وتوت' },
    description: {
      fr: 'Infusion rubis glacée, fruits rouges et perles éclatantes.',
      en: 'Iced ruby infusion, red berries and popping pearls.',
      ar: 'نقيع الكركديه المثلج مع التوت الأحمر واللؤلؤ المنعش.',
    },
    shortDesc: {
      fr: 'Infusion rubis glacée aux fruits rouges et perles.',
      en: 'Iced ruby infusion with red berries and pearls.',
      ar: 'نقيع مثلج بالفواكه الحمراء ولؤلؤ الفواكه.',
    },
    sticker: 'هادشي بنين',
    image: BODA_IMAGES.hibiscusBerryBoba,
    borderColor: 'border-pink',
    badgeBg: 'bg-pink',
    badgeText: 'text-on-pink',
    stickerTextColor: 'text-pink',
    roundedClass: 'rounded-b-full',
  },
  {
    id: 'agrumes-the-vert',
    name: { fr: 'Agrumes & Thé Vert', en: 'Citrus & Green Tea', ar: 'حوامض وشاي أخضر' },
    description: {
      fr: "Fraîcheur d'agrumes pressés et perles cristallines.",
      en: 'Freshly pressed citrus zest and crystal boba pearls.',
      ar: 'انتعاش الحمضيات الطازجة مع لؤلؤ الكريستال.',
    },
    shortDesc: {
      fr: 'Thé vert infusé à froid, agrumes frais et perles.',
      en: 'Cold-brewed green tea, fresh citrus and pearls.',
      ar: 'شاي أخضر منقوع بارد، حمضيات طازجة ولؤلؤ.',
    },
    sticker: 'بوظة',
    image: BODA_IMAGES.agrumesTheVertBoba,
    borderColor: 'border-mango',
    badgeBg: 'bg-mango',
    badgeText: 'text-on-mango',
    stickerTextColor: 'text-mango',
    roundedClass: 'rounded-t-full',
  },
  {
    id: 'caramel-latte',
    name: { fr: 'Caramel Latte Boba', en: 'Caramel Latte Boba', ar: 'كراميل لاتيه بوبا' },
    description: {
      fr: 'Onctuosité lactée, caramel ambré et tapioca fondant.',
      en: 'Silky milk, amber caramel and chewy tapioca.',
      ar: 'حليب مخملي، كراميل ذهبي ولؤلؤ التابيوكا.',
    },
    shortDesc: {
      fr: 'Onctuosité lactée, caramel ambré et tapioca fondant.',
      en: 'Silky milk, amber caramel and chewy tapioca.',
      ar: 'حليب مخملي، كراميل ذهبي وتابيوكا طرية.',
    },
    sticker: 'و صافي',
    image: BODA_IMAGES.caramelLatteBoba,
    borderColor: 'border-lavender',
    badgeBg: 'bg-lavender',
    badgeText: 'text-on-lavender',
    stickerTextColor: 'text-lavender',
    roundedClass: 'rounded-b-full',
  },
];

export const TOPPING_FAMILIES = [
  {
    key: 'Fruit' as ToppingCategory,
    badge: 'FRUIT',
    title: { fr: 'Fruité & Frais', en: 'Fruity & Fresh', ar: 'فواكه طازجة' },
    mobileTitle: { fr: 'Fruit', en: 'Fruit', ar: 'فواكه' },
    mobileSummary: {
      fr: 'Mangue, Fraises, Banane, Ananas',
      en: 'Mango, Strawberries, Banana, Pineapple',
      ar: 'مانغو، فراولة، موز، أناناس',
    },
    items: {
      fr: ['Mangue fraîche', 'Fraises de saison', 'Rondelles de banane', 'Ananas doré'],
      en: ['Fresh mango', 'Seasonal strawberries', 'Sliced banana', 'Golden pineapple'],
      ar: ['مانغو طازج', 'فراولة موسمية', 'شرائح موز', 'أناناس ذهبي'],
    },
    bgClass: 'bg-mango-soft/60',
    mobileBgClass: 'bg-mango-soft',
    badgeClass: 'bg-mango text-on-mango',
    subTextClass: 'text-on-mango-soft',
  },
  {
    key: 'Crispy' as ToppingCategory,
    badge: 'CRISPY',
    title: { fr: 'Croquant', en: 'Crispy Crunch', ar: 'مقرمش' },
    mobileTitle: { fr: 'Crispy', en: 'Crispy', ar: 'مقرمش' },
    mobileSummary: {
      fr: 'Perles, Biscuit, Feuilletine',
      en: 'Pearls, Biscuit, Feuilletine',
      ar: 'لؤلؤ، بسكويت، فويتين',
    },
    items: {
      fr: ['Perles croustillantes', 'Éclats de biscuit', 'Feuilletine dorée', 'Cornflakes caramélisés'],
      en: ['Crispy pearls', 'Crushed biscuit', 'Golden feuilletine', 'Caramelized cornflakes'],
      ar: ['لؤلؤ مقرمش', 'بسكويت مفتت', 'فويتين ذهبي', 'رقائق ذرة بالكراميل'],
    },
    bgClass: 'bg-turquoise-soft/60',
    mobileBgClass: 'bg-turquoise-soft',
    badgeClass: 'bg-turquoise text-on-turquoise',
    subTextClass: 'text-on-turquoise-soft',
  },
  {
    key: 'Sweet' as ToppingCategory,
    badge: 'SWEET',
    title: { fr: 'Gourmand', en: 'Sweet Treats', ar: 'حلويات' },
    mobileTitle: { fr: 'Sweet', en: 'Sweet', ar: 'حلو' },
    mobileSummary: {
      fr: 'Vermicelles, Coco, Guimauve',
      en: 'Sprinkles, Coconut, Marshmallow',
      ar: 'حبيبات، جوز الهند، مارشميلو',
    },
    items: {
      fr: ['Vermicelles colorés', 'Copeaux de coco', 'Mini guimauves', 'Pépites de chocolat'],
      en: ['Rainbow sprinkles', 'Coconut flakes', 'Mini marshmallows', 'Chocolate chips'],
      ar: ['حبيبات ملونة', 'رقائق جوز الهند', 'مارشميلو صغير', 'رقائق شوكولاتة'],
    },
    bgClass: 'bg-pink-soft/60',
    mobileBgClass: 'bg-pink-soft',
    badgeClass: 'bg-pink text-on-pink',
    subTextClass: 'text-on-pink-soft',
  },
  {
    key: 'Salty' as ToppingCategory,
    badge: 'SALTY',
    title: { fr: 'Doux-Salé', en: 'Sweet & Salty', ar: 'مالح وحلو' },
    mobileTitle: { fr: 'Salty', en: 'Salty', ar: 'مالح' },
    mobileSummary: {
      fr: 'Cacahuètes, Bretzel, Amandes',
      en: 'Peanuts, Pretzel, Almonds',
      ar: 'فول سوداني، بريتزل، لوز',
    },
    items: {
      fr: ['Cacahuètes grillées', 'Bretzel croquant', 'Amandes torréfiées', 'Noix de cajou'],
      en: ['Roasted peanuts', 'Crunchy pretzel', 'Toasted almonds', 'Cashew nuts'],
      ar: ['فول سوداني محمص', 'بريتزل مقرمش', 'لوز محمص', 'كاجو'],
    },
    bgClass: 'bg-lavender-soft/70',
    mobileBgClass: 'bg-lavender-soft',
    badgeClass: 'bg-lavender text-on-lavender',
    subTextClass: 'text-on-lavender-soft',
  },
];
