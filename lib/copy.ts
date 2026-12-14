/**
 * Centralized, trilingual copy for the BODA website.
 *
 * Every user-facing string lives here, keyed by language. Pages and components
 * select their slice with `COPY[lang]` and never define inline translation
 * objects.
 */

export type Lang = 'fr' | 'en' | 'ar';

export type CopyFor<T> = Record<Lang, T>;

/** Identity helper that keeps literal typing of the translation object. */
function copy<T>(value: CopyFor<T>): CopyFor<T> {
  return value;
}

export type MenuCategoryId = 'soft-serve' | 'toppings' | 'sauces' | 'bubble-tea';

export interface MenuNavLabel {
  id: MenuCategoryId;
  desktop: string;
  mobile: string;
}

export interface FaqEntry {
  q: string;
  a: string;
  defaultOpen: boolean;
}

export interface ConceptStat {
  title: string;
  sub: string;
  mobileSub: string;
}

/* ------------------------------------------------------------------ */
/* Shared chrome                                                        */
/* ------------------------------------------------------------------ */

export const NAV_LABELS: CopyFor<{
  home: string;
  menu: string;
  create: string;
  universe: string;
  visit: string;
}> = copy({
  fr: {
    home: 'Accueil',
    menu: 'Menu',
    create: 'Ta Création',
    universe: 'Notre Univers',
    visit: 'Nous Trouver',
  },
  en: {
    home: 'Home',
    menu: 'Menu',
    create: 'Create Yours',
    universe: 'Our World',
    visit: 'Visit Us',
  },
  ar: {
    home: 'الرئيسية',
    menu: 'القائمة',
    create: 'اختار(ي) بوظتك',
    universe: 'عالمنا',
    visit: 'موقعنا',
  },
});

export const FOOTER_COPY: CopyFor<{
  addressLabel: string;
  hoursLabel: string;
  navLabel: string;
  instagramLabel: string;
  copyright: string;
}> = copy({
  fr: {
    addressLabel: 'Adresse',
    hoursLabel: 'Horaires',
    navLabel: 'Navigation',
    instagramLabel: 'Instagram',
    copyright: '© BODA Essaouira — Glaces & Bubble Tea',
  },
  en: {
    addressLabel: 'Address',
    hoursLabel: 'Hours',
    navLabel: 'Navigation',
    instagramLabel: 'Instagram',
    copyright: '© BODA Essaouira — Ice Cream & Bubble Tea',
  },
  ar: {
    addressLabel: 'العنوان',
    hoursLabel: 'أوقات العمل',
    navLabel: 'التصفح',
    instagramLabel: 'إنستغرام',
    copyright: '© بوظة الصويرة — مثلجات وبابل تي',
  },
});

/* ------------------------------------------------------------------ */
/* Home                                                                 */
/* ------------------------------------------------------------------ */

export const HOME_COPY = copy({
  fr: {
    locationTag: 'Essaouira, Maroc',
    locationMobile: 'Essaouira',
    tagline: 'Marchand de glaces & Bubble tea',
    heroTitleLine1: 'Le bonheur',
    heroTitleLine2: 'se déguste.',
    heroSub: "Glaces gourmandes, toppings et bubble tea au cœur d'Essaouira.",
    ctaMenu: 'Découvrir le menu',
    ctaVisit: 'Nous trouver',
    discoveryKicker: 'La Carte BODA',
    discoveryTitle: 'À chacun sa gourmandise.',
    discoverySub:
      "Trois univers signatures imaginés pour les après-midi ensoleillés d'Essaouira : glaces onctueuses, perles de tapioca et créations sur mesure.",
    band1Badge: '01 · GLACÉ',
    band1Title: 'Glaces Soft Serve',
    band1Body:
      'Fleur de lait veloutée, chocolat intense ou le tourbillon 50/50 signature, turbinés frais à la commande.',
    band1Cta: 'Voir les glaces',
    band2Badge: '02 · BOISSONS',
    band2Title: 'Bubble Tea',
    band2Body:
      'Recettes lactées au sucre brun ou infusions fruitées glacées avec perles fondantes et fraîcheur immédiate.',
    band2Cta: 'Explorer les saveurs',
    band3Badge: '03 · SUR MESURE',
    band3Title: 'Ta Création BODA',
    band3Body:
      "La règle d'or du comptoir : 1 base glacée, 2 toppings au choix et 1 sauce généreuse pour une coupe unique.",
    band3Cta: 'Créer ma BODA',
    bobaBadge: 'Bubble Tea Bar',
    bobaAccent: 'بصحتك!',
    bobaTitle: 'Des bulles et du bonheur.',
    bobaSub:
      'Thés glacés infusés, lait velouté au sucre brun et perles de tapioca préparées chaque jour à Essaouira.',
    expKicker: 'Notre Univers',
    expTitle: 'Une pause gourmande à Essaouira.',
    expBody:
      "Entre l'air salin de l'Atlantique et les ruelles animées de l'Avenue de l'Istiqlal, BODA réinvente le marchand de glaces avec des recettes généreuses, des stickers cultes et une énergie solaire.",
    expNote: 'Fait minute, avec le sourire.',
    values: ['Générosité', 'Créativité', 'Esprit Essaouira'],
    galTitle: 'La vie en BODA.',
    galCta: 'Suivre @boda.essaouira',
    visitBadge: 'Nous trouver',
    visitAccent: 'مرحبا بكم',
    visitTitle: 'On se retrouve chez BODA ?',
    directions: 'Itinéraire',
    mapCaption: "Médina d'Essaouira · Avenue de l'Istiqlal",
  },
  en: {
    locationTag: 'Essaouira, Morocco',
    locationMobile: 'Essaouira',
    tagline: 'Ice cream & Bubble tea bar',
    heroTitleLine1: 'Happiness,',
    heroTitleLine2: 'served cold.',
    heroSub: 'Artisanal soft serve, playful toppings and fresh bubble tea in the heart of Essaouira.',
    ctaMenu: 'Explore the menu',
    ctaVisit: 'Find us',
    discoveryKicker: 'The BODA Menu',
    discoveryTitle: 'A treat for every craving.',
    discoverySub:
      'Three signature worlds crafted for sunny Essaouira afternoons: velvety soft serve, tapioca pearls, and custom-built cups.',
    band1Badge: '01 · FROZEN',
    band1Title: 'Soft Serve Ice Cream',
    band1Body:
      'Silky fleur de lait, rich chocolate, or our signature 50/50 swirl, freshly churned to order.',
    band1Cta: 'View ice creams',
    band2Badge: '02 · DRINKS',
    band2Title: 'Bubble Tea',
    band2Body:
      'Velvety brown sugar milk teas and iced fruit infusions with tender pearls and instant refreshment.',
    band2Cta: 'Explore flavors',
    band3Badge: '03 · CUSTOM',
    band3Title: 'Your BODA Creation',
    band3Body:
      'Our golden counter formula: 1 ice cream base, 2 toppings of your choice, and 1 generous drizzle.',
    band3Cta: 'Build my BODA',
    bobaBadge: 'Bubble Tea Bar',
    bobaAccent: 'بصحتك!',
    bobaTitle: 'Bubbles & pure joy.',
    bobaSub:
      'Cold-brewed teas, velvety brown sugar milk, and tapioca pearls prepared fresh every day in Essaouira.',
    expKicker: 'Our World',
    expTitle: 'A sweet escape in Essaouira.',
    expBody:
      'Between the Atlantic ocean breeze and bustling Avenue de l’Istiqlal, BODA brings generous recipes, iconic Moroccan stickers, and sunny coastal energy.',
    expNote: 'Made fresh, served with a smile.',
    values: ['Generosity', 'Creativity', 'Essaouira Spirit'],
    galTitle: 'Life in BODA.',
    galCta: 'Follow @boda.essaouira',
    visitBadge: 'Find us',
    visitAccent: 'مرحبا بكم',
    visitTitle: 'Meet us at BODA?',
    directions: 'Directions',
    mapCaption: "Essaouira Medina · Avenue de l'Istiqlal",
  },
  ar: {
    locationTag: 'الصويرة، المغرب',
    locationMobile: 'الصويرة',
    tagline: 'محل مثلجات وبابل تي',
    heroTitleLine1: 'السعادة',
    heroTitleLine2: 'كتذوّق.',
    heroSub: 'بوظة كريمية، إضافات مقرمشة وبابل تي في قلب الصويرة.',
    ctaMenu: 'اكتشف القائمة',
    ctaVisit: 'تلقانا هنا',
    discoveryKicker: 'قائمة بوظة',
    discoveryTitle: 'لكل واحد ذوقو.',
    discoverySub:
      'ثلاث عوالم مميزة لأمسيات الصويرة المشمسة: بوظة طازجة، لؤلؤ التابيوكا وإبداعات على ذوقك.',
    band1Badge: '01 · مثلجات',
    band1Title: 'بوظة سوفت سيرف',
    band1Body: 'زهر الحليب الناعم، شوكولاتة غنية أو مزيج 50/50 المميز المحضّر طازجاً عند الطلب.',
    band1Cta: 'شوف المثلجات',
    band2Badge: '02 · مشروبات',
    band2Title: 'بابل تي',
    band2Body: 'حليب بالسكر البني أو شاي مثلج بالفواكه مع لؤلؤ طري وانتعاش فوري.',
    band2Cta: 'اكتشف النكهات',
    band3Badge: '03 · على ذوقك',
    band3Title: 'اختار(ي) بوظتك',
    band3Body: 'القاعدة الذهبية: 1 قاعدة بوظة، 2 إضافات من اختيارك و1 صلصة غنية.',
    band3Cta: 'ركّب بوظتي',
    bobaBadge: 'Bubble Tea Bar',
    bobaAccent: 'بصحتك!',
    bobaTitle: 'فقاعات وسعادة.',
    bobaSub: 'شاي مثلج منقوع، حليب بالسكر البني ولؤلؤ التابيوكا المحضر يومياً في الصويرة.',
    expKicker: 'عالمنا',
    expTitle: 'استراحة لذيذة في الصويرة.',
    expBody:
      'بين نسيم الأطلسي وشارع الاستقلال النابض بالحياة، بوظة كتجمع بين الوصفات السخية والملصقات المغربية والطاقة الشمسية.',
    expNote: 'محضر طازجاً بابتسامة.',
    values: ['السخاء', 'الإبداع', 'روح الصويرة'],
    galTitle: 'الحياة بألوان بوظة.',
    galCta: 'تابع @boda.essaouira',
    visitBadge: 'موقعنا',
    visitAccent: 'مرحبا بكم',
    visitTitle: 'نتلاقاو عند بوظة؟',
    directions: 'الاتجاهات',
    mapCaption: 'المدينة العتيقة الصويرة · شارع الاستقلال',
  },
});

/* ------------------------------------------------------------------ */
/* Menu                                                                 */
/* ------------------------------------------------------------------ */

export const MENU_COPY = copy({
  fr: {
    badge: 'La Carte BODA',
    title: 'Tout le bonheur à la carte.',
    subtitle:
      'Soft serve turbiné à la minute, quatre familles de toppings, sauces maison et bubble tea préparés chaque jour à Essaouira.',
    ctaCreate: 'Composer Ta Création',
    nav: [
      { id: 'soft-serve', desktop: '01 · Glaces Soft Serve', mobile: '01 · Glaces' },
      { id: 'toppings', desktop: '02 · Toppings', mobile: '02 · Toppings' },
      { id: 'sauces', desktop: '03 · Sauces', mobile: '03 · Sauces' },
      { id: 'bubble-tea', desktop: '04 · Bubble Tea', mobile: '04 · Bubble Tea' },
    ] as ReadonlyArray<MenuNavLabel>,
    s1Badge: '01 · GLACÉ',
    s1Title: 'Glaces Soft Serve',
    s1Sub:
      'Trois bases onctueuses servies en pot kraft signature, prêtes à accueillir vos toppings et sauces.',
    s1Formula: '1× Glace + 2× Toppings + 1× Sauce',
    s1Accent: 'بوظة',
    s2Badge: '02 · TOPPINGS',
    s2Title: 'Quatre univers à croquer.',
    s2Accent: 'إضافات',
    s3Badge: '03 · SAUCES',
    s3Title: 'La touche finale.',
    s3Accent: 'صلصة',
    s4Badge: '04 · BUBBLE TEA',
    s4Title: 'Des bulles & du soleil.',
    s4Sub: "Préparés frais à la commande avec nos stickers cultes d'Essaouira.",
    s4Accent: 'بصحتك!',
    heroAccent: 'BODA و صافي',
  },
  en: {
    badge: 'The BODA Menu',
    title: 'All the joy, à la carte.',
    subtitle:
      'Freshly churned soft serve, four topping families, house sauces, and bubble teas crafted daily in Essaouira.',
    ctaCreate: 'Build Your Creation',
    nav: [
      { id: 'soft-serve', desktop: '01 · Soft Serve Ice Cream', mobile: '01 · Soft Serve' },
      { id: 'toppings', desktop: '02 · Toppings', mobile: '02 · Toppings' },
      { id: 'sauces', desktop: '03 · Sauces', mobile: '03 · Sauces' },
      { id: 'bubble-tea', desktop: '04 · Bubble Tea', mobile: '04 · Bubble Tea' },
    ] as ReadonlyArray<MenuNavLabel>,
    s1Badge: '01 · FROZEN',
    s1Title: 'Soft Serve Ice Cream',
    s1Sub:
      'Three velvety bases served in our signature kraft cup, ready for your favorite toppings and sauces.',
    s1Formula: '1× Ice Cream + 2× Toppings + 1× Sauce',
    s1Accent: 'بوظة',
    s2Badge: '02 · TOPPINGS',
    s2Title: 'Four crunchy worlds.',
    s2Accent: 'إضافات',
    s3Badge: '03 · SAUCES',
    s3Title: 'The final drizzle.',
    s3Accent: 'صلصة',
    s4Badge: '04 · BUBBLE TEA',
    s4Title: 'Bubbles & sunshine.',
    s4Sub: 'Made fresh to order with our iconic Essaouira stickers.',
    s4Accent: 'بصحتك!',
    heroAccent: 'BODA و صافي',
  },
  ar: {
    badge: 'قائمة بوظة',
    title: 'كل السعادة في القائمة.',
    subtitle:
      'بوظة طازجة، أربع عائلات من الإضافات، صلصات منزلية وبابل تي يحضر يومياً في الصويرة.',
    ctaCreate: 'ركّب بوظتك',
    nav: [
      { id: 'soft-serve', desktop: '01 · بوظة سوفت سيرف', mobile: '01 · البوظة' },
      { id: 'toppings', desktop: '02 · الإضافات', mobile: '02 · الإضافات' },
      { id: 'sauces', desktop: '03 · الصلصات', mobile: '03 · الصلصات' },
      { id: 'bubble-tea', desktop: '04 · بابل تي', mobile: '04 · بابل تي' },
    ] as ReadonlyArray<MenuNavLabel>,
    s1Badge: '01 · مثلجات',
    s1Title: 'بوظة سوفت سيرف',
    s1Sub: 'ثلاث قواعد كريمية تقدم في كوب بوظة المميز، جاهزة للإضافات والصلصات.',
    s1Formula: '1× بوظة + 2× إضافات + 1× صلصة',
    s1Accent: 'بوظة',
    s2Badge: '02 · إضافات',
    s2Title: 'أربعة عوالم مقرمشة.',
    s2Accent: 'إضافات',
    s3Badge: '03 · صلصات',
    s3Title: 'اللمسة الأخيرة.',
    s3Accent: 'صلصة',
    s4Badge: '04 · بابل تي',
    s4Title: 'فقاعات وشمس.',
    s4Sub: 'محضرة طازجة عند الطلب مع ملصقات الصويرة المميزة.',
    s4Accent: 'بصحتك!',
    heroAccent: 'BODA و صافي',
  },
});

/* ------------------------------------------------------------------ */
/* Notre Univers                                                        */
/* ------------------------------------------------------------------ */

export const UNIVERS_COPY = copy({
  fr: {
    heroBadge: 'Notre Univers',
    heroAccent: 'BODA و صافي',
    heroTitle1: 'Bien plus',
    heroTitle2: "qu'une glace.",
    heroBody:
      "Chez BODA, chaque pot est une petite fête : de la crème onctueuse, des textures qui croquent, des perles fondantes et l'énergie solaire d'Essaouira.",
    conceptBadge: 'Le Concept',
    conceptTitle: 'Créativité, gourmandise et sur-mesure.',
    conceptBody:
      "Tout part d'une envie simple : te laisser composer la glace qui te ressemble. Une base soft serve — Fleur de lait, Chocolat ou 50/50 — deux toppings parmi nos quatre familles, et une sauce généreuse pour signer ta création.",
    conceptStats: [
      { title: '1× Glace', sub: 'Turbinée à la minute', mobileSub: 'Minute' },
      { title: '2× Toppings', sub: 'Fruit, Crispy, Sweet, Salty', mobileSub: '4 familles' },
      { title: '1× Sauce', sub: 'Caramel, Pistache & plus', mobileSub: 'Gourmande' },
    ] as ReadonlyArray<ConceptStat>,
    btsBadge: 'Dans les coulisses',
    btsTitle: 'Préparé devant toi, avec le sourire.',
    btsBody:
      "Au comptoir, chaque tourbillon et chaque bubble tea est assemblé à la main devant vos yeux : des perles croustillantes jusqu'au dernier filet de caramel beurre salé.",
    stickersBadge: 'Identité & Stickers',
    stickersTitle: 'Nos mots doux sur chaque gobelet.',
    stickersBody:
      'Nos stickers turquoise, rose et crème célèbrent la culture marocaine avec humour et spontanéité : « بصحتك! », « هادشي بنين », « بوظة » et « BODA و صافي ».',
    coastBadge: 'Esprit Essaouira',
    coastTitle: "Au rythme de l'océan et de la médina.",
    coastBody:
      "Entre les façades blanchies à la chaux, les volets bleus et les alizés de l'Atlantique, une pause BODA prolonge la magie de la ville.",
    galleryStickerSub: "Fraîcheur d'Essaouira",
    ctaTitle: "Viens vivre l'expérience BODA",
    ctaBtn: 'Nous trouver à Essaouira',
  },
  en: {
    heroBadge: 'Our World',
    heroAccent: 'BODA و صافي',
    heroTitle1: 'So much more',
    heroTitle2: 'than ice cream.',
    heroBody:
      'At BODA, every cup is a little celebration: velvety cream, crunchy textures, chewy pearls, and the sunny spirit of Essaouira.',
    conceptBadge: 'The Concept',
    conceptTitle: 'Creativity, indulgence & custom craft.',
    conceptBody:
      'It starts with a simple idea: letting you build the dessert that matches your mood. One soft serve base — Fleur de lait, Chocolate, or 50/50 — two toppings from four families, and one generous sauce.',
    conceptStats: [
      { title: '1× Ice Cream', sub: 'Churned to order', mobileSub: 'Fresh' },
      { title: '2× Toppings', sub: 'Fruit, Crispy, Sweet, Salty', mobileSub: '4 families' },
      { title: '1× Sauce', sub: 'Caramel, Pistachio & more', mobileSub: 'Rich' },
    ] as ReadonlyArray<ConceptStat>,
    btsBadge: 'Behind the Scenes',
    btsTitle: 'Crafted in front of you, with a smile.',
    btsBody:
      'At our counter, every swirl and bubble tea is assembled by hand right before your eyes — from crisp pearls down to the last salted caramel drizzle.',
    stickersBadge: 'Identity & Stickers',
    stickersTitle: 'Sweet words on every cup.',
    stickersBody:
      'Our turquoise, pink, and cream stickers celebrate Moroccan culture with playful warmth: « بصحتك! », « هادشي بنين », « بوظة » and « BODA و صافي ».',
    coastBadge: 'Essaouira Spirit',
    coastTitle: 'To the rhythm of ocean & medina.',
    coastBody:
      'Among whitewashed walls, blue shutters, and Atlantic trade winds, a BODA break stretches out the magic of the city.',
    galleryStickerSub: 'Essaouira Freshness',
    ctaTitle: 'Come live the BODA experience',
    ctaBtn: 'Find us in Essaouira',
  },
  ar: {
    heroBadge: 'عالمنا',
    heroAccent: 'BODA و صافي',
    heroTitle1: 'أكثر بكثير',
    heroTitle2: 'من مجرد بوظة.',
    heroBody:
      'عند بوظة، كل كوب هو احتفال صغير: كريمة ناعمة، قرمشة لذيذة، لؤلؤ التابيوكا وطاقة الصويرة المشمسة.',
    conceptBadge: 'الفكرة',
    conceptTitle: 'إبداع، لذة وتخصيص على ذوقك.',
    conceptBody:
      'الفكرة بسيطة: تركّب البوظة اللي كتشبهلك. قاعدة واحدة — زهر الحليب، شوكولاتة أو 50/50 — إضافتان من أربع عائلات، وصلصة غنية.',
    conceptStats: [
      { title: '1× بوظة', sub: 'تحضر عند الطلب', mobileSub: 'طازجة' },
      { title: '2× إضافات', sub: 'فواكه، مقرمش، حلو، مالح', mobileSub: '4 عائلات' },
      { title: '1× صلصة', sub: 'كراميل، فستق والمزيد', mobileSub: 'غنية' },
    ] as ReadonlyArray<ConceptStat>,
    btsBadge: 'في الكواليس',
    btsTitle: 'تحضر أمامك، بابتسامة.',
    btsBody:
      'في المحل، كل كوب بوظة وبابل تي يُجمع يدوياً أمام عينيك: من الحبيبات المقرمشة حتى آخر لمسة من الكراميل بالزبدة المملحة.',
    stickersBadge: 'الهوية والملصقات',
    stickersTitle: 'كلمات دافئة على كل كوب.',
    stickersBody:
      'ملصقاتنا الفيروزية والوردية والكريمية تحتفي بالثقافة المغربية بعفوية: « بصحتك! »، « هادشي بنين »، « بوظة » و« BODA و صافي ».',
    coastBadge: 'روح الصويرة',
    coastTitle: 'على إيقاع المحيط والمدينة.',
    coastBody:
      'بين الجدران البيضاء والنوافذ الزرقاء ورياح الأطلسي، استراحة بوظة تكمل سحر المدينة.',
    galleryStickerSub: 'انتعاش الصويرة',
    ctaTitle: 'عيش تجربة بوظة بنفسك',
    ctaBtn: 'تلقانا في الصويرة',
  },
});

/* ------------------------------------------------------------------ */
/* Nous Trouver                                                         */
/* ------------------------------------------------------------------ */

export const VISIT_COPY = copy({
  fr: {
    heroBadge: 'Essaouira · Médina',
    heroAccent: 'مرحبا بكم',
    heroTitle: 'On se retrouve chez BODA ?',
    heroSub:
      "Passe nous voir sur l'Avenue de l'Istiqlal pour un soft serve turbiné minute ou un bubble tea bien frais.",
    directions: "Obtenir l'itinéraire",
    mapTitle: "Carte · 29 Avenue de l'Istiqlal",
    mapTitleMobile: "29 Av. de l'Istiqlal",
    mapSideTitle: "En plein cœur d'Essaouira.",
    mapSideBody:
      "Repère notre auvent rayé turquoise et blanc et l'enseigne en relief BODA بوظة sur l'Avenue de l'Istiqlal.",
    hoursTitle: 'Horaires & actualités',
    hoursBodyPrefix:
      'Nos horaires du jour et nos nouveautés de saison sont publiés directement sur notre compte Instagram',
    mobileInstaBtn: 'Horaires & actus : @boda.essaouira',
    faqKicker: 'Infos Pratiques',
    faqTitle: 'Questions fréquentes.',
    faqs: [
      {
        q: 'Comment fonctionne « Ta Création BODA » ?',
        a: 'Tu choisis 1 base glacée (Fleur de lait, Chocolat ou 50/50), puis 2 toppings parmi nos catégories Fruit, Crispy, Sweet ou Salty, et enfin 1 sauce gourmande comme le caramel beurre salé ou la pistache crispy.',
        defaultOpen: true,
      },
      {
        q: 'Proposez-vous des boissons fraîches en plus des glaces ?',
        a: 'Oui ! Notre bar prépare des bubble teas glacés aux perles de tapioca, recettes lactées au sucre brun et infusions fruitées.',
        defaultOpen: false,
      },
      {
        q: 'Où trouver la boutique à Essaouira ?',
        a: "Nous sommes situés au 29 Avenue de l'Istiqlal, Essaouira 44000, Maroc. Clique sur « Obtenir l'itinéraire » pour ouvrir Google Maps directement.",
        defaultOpen: false,
      },
    ] as ReadonlyArray<FaqEntry>,
    closingTitle: 'À très vite chez BODA !',
  },
  en: {
    heroBadge: 'Essaouira · Medina',
    heroAccent: 'مرحبا بكم',
    heroTitle: 'Meet us at BODA?',
    heroSub:
      "Drop by Avenue de l'Istiqlal for a freshly churned soft serve or an ice-cold bubble tea.",
    directions: 'Get directions',
    mapTitle: "Map · 29 Avenue de l'Istiqlal",
    mapTitleMobile: "29 Av. de l'Istiqlal",
    mapSideTitle: 'Right in the heart of Essaouira.',
    mapSideBody:
      "Spot our turquoise-and-white striped awning and raised BODA بوظة sign along Avenue de l'Istiqlal.",
    hoursTitle: 'Hours & updates',
    hoursBodyPrefix:
      'Our daily opening hours and seasonal drops are posted directly on our Instagram account',
    mobileInstaBtn: 'Hours & updates: @boda.essaouira',
    faqKicker: 'Practical Info',
    faqTitle: 'Frequently asked questions.',
    faqs: [
      {
        q: 'How does "Your BODA Creation" work?',
        a: 'Pick 1 ice cream base (Fleur de lait, Chocolate, or 50/50), add 2 toppings from our Fruit, Crispy, Sweet, or Salty families, and finish with 1 signature drizzle like salted butter caramel or crispy pistachio.',
        defaultOpen: true,
      },
      {
        q: 'Do you serve cold drinks in addition to ice cream?',
        a: 'Yes! Our bar serves iced bubble teas with chewy tapioca pearls, brown sugar milk blends, and fruity infusions.',
        defaultOpen: false,
      },
      {
        q: 'Where is the shop in Essaouira?',
        a: "We are located at 29 Avenue de l'Istiqlal, Essaouira 44000, Morocco. Tap Get Directions to open Google Maps directly.",
        defaultOpen: false,
      },
    ] as ReadonlyArray<FaqEntry>,
    closingTitle: 'See you soon at BODA!',
  },
  ar: {
    heroBadge: 'الصويرة · المدينة',
    heroAccent: 'مرحبا بكم',
    heroTitle: 'نتلاقاو عند بوظة؟',
    heroSub: 'دوز عندنا في شارع الاستقلال لتجربة بوظة طازجة أو بابل تي منعش.',
    directions: 'الحصول على الاتجاهات',
    mapTitle: 'خريطة · 29 شارع الاستقلال',
    mapTitleMobile: '29 شارع الاستقلال',
    mapSideTitle: 'في قلب مدينة الصويرة.',
    mapSideBody: 'قلب على المظلة المخططة بالفيروزي والأبيض ولافتة BODA بوظة في شارع الاستقلال.',
    hoursTitle: 'أوقات العمل والمستجدات',
    hoursBodyPrefix: 'أوقات العمل اليومية ونكهات الموسم كتتنشر مباشرة على حسابنا في إنستغرام',
    mobileInstaBtn: 'أوقات العمل: @boda.essaouira',
    faqKicker: 'معلومات عملية',
    faqTitle: 'أسئلة متكررة.',
    faqs: [
      {
        q: 'كيفاش كتشتغل وصفة « اختار(ي) بوظتك »؟',
        a: 'كتختار 1 قاعدة بوظة (زهر الحليب، شوكولاتة أو 50/50)، ثم 2 إضافات من فئات الفواكه، المقرمش، الحلو أو المالح، وأخيراً 1 صلصة لذيذة مثل الكراميل بالزبدة المملحة أو الفستق المقرمش.',
        defaultOpen: true,
      },
      {
        q: 'واش عندكم مشروبات باردة مع البوظة؟',
        a: 'نعم! عندنا بابل تي مثلج بلؤلؤ التابيوكا، وصفات بالحليب والسكر البني ونقيع الفواكه.',
        defaultOpen: false,
      },
      {
        q: 'فين كاين المحل في الصويرة؟',
        a: 'حنا متواجدين في 29 شارع الاستقلال، الصويرة 44000، المغرب. اضغط على الحصول على الاتجاهات لفتح خرائط غوغل.',
        defaultOpen: false,
      },
    ] as ReadonlyArray<FaqEntry>,
    closingTitle: 'نشوفوك قريباً عند بوظة!',
  },
});

export const LANG_NAMES: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
};

export const SOCIAL_COPY = copy({
  fr: {
    badge: 'Ils en parlent',
    title: 'La page la plus douce d’Essaouira.',
    subtitle:
      'Photos, nouveautés et coulisses du comptoir, publiées chaque semaine par l’équipe BODA.',
    followCta: 'Suivre @boda.essaouira',
    reviewsBadge: 'Avis',
  },
  en: {
    badge: 'Word of mouth',
    title: 'The sweetest page in Essaouira.',
    subtitle:
      'Photos, seasonal drops and behind-the-counter moments, posted weekly by the BODA team.',
    followCta: 'Follow @boda.essaouira',
    reviewsBadge: 'Reviews',
  },
  ar: {
    badge: 'الناس كيهضرو',
    title: 'أحلى صفحة في الصويرة.',
    subtitle: 'صور، نكهات جديدة وكواليس المحل، كتنشر كل أسبوع من طرف فريق بوظة.',
    followCta: 'تابع @boda.essaouira',
    reviewsBadge: 'آراء',
  },
});

/* ------------------------------------------------------------------ */
/* Creation builder                                                     */
/* ------------------------------------------------------------------ */

export const BUILDER_COPY = copy({
  fr: {
    formulaBadge: '1 Glace + 2 Toppings + 1 Sauce',
    homeHeading: 'Une glace, mille possibilités.',
    studioTag: 'Atelier Sur Mesure',
    studioHeading: 'Ta Création BODA.',
    formulaLabel: 'Formule :',
    progressLabel: 'Progression :',
    resetLabel: 'Réinitialiser',
    resetShort: 'Reset',
    baseBadgePrefix: 'Base :',
    sauceBadgePrefix: 'Sauce :',
    toChoose: 'À choisir',
    summaryTitleHome: 'Ta Création BODA',
    summaryTitleStudio: 'Ton pot BODA',
    glaceLabel: '1× Glace',
    baseGlaceeLabel: '1× Base glacée',
    toppingsLabel: '2× Toppings',
    sauceLabel: '1× Sauce',
    chosenSuffix: 'choisis',
    emptyToppingsHome: "Sélectionne jusqu'à 2 toppings",
    emptyToppingsStudio: 'Choisis 2 toppings ci-contre',
    step1TitleHome: 'Choisis ta glace',
    step2TitleHome: 'Ajoute 2 toppings',
    step3TitleHome: 'Nappe avec 1 sauce',
    step1TitleStudio: '1× Glace',
    step2TitleStudio: '2× Toppings',
    step3TitleStudio: '1× Sauce',
    step1Accent: 'بوظة',
    step2Accent: 'إضافات',
    step3Accent: 'صلصة',
    allFilter: 'Tous',
    orderBtn: 'Commander au comptoir',
    ticketReady: 'Prêt à montrer au comptoir · 29 Av. de l’Istiqlal',
    mobileTab1: '1. Glace',
    mobileTab2: '2. Toppings',
    mobileTab3: '3. Sauce',
    mobileChooseBase: 'Choisis ta base (1×)',
    mobileTopLabel: 'Toppings :',
    mobileGlaceLabel: 'Glace :',
    mobileSauceLabel: 'Sauce :',
  },
  en: {
    formulaBadge: '1 Ice Cream + 2 Toppings + 1 Sauce',
    homeHeading: 'One ice cream, endless possibilities.',
    studioTag: 'Custom Studio',
    studioHeading: 'Your BODA Creation.',
    formulaLabel: 'Formula:',
    progressLabel: 'Progress:',
    resetLabel: 'Reset',
    resetShort: 'Reset',
    baseBadgePrefix: 'Base:',
    sauceBadgePrefix: 'Sauce:',
    toChoose: 'Pick one',
    summaryTitleHome: 'Your BODA Creation',
    summaryTitleStudio: 'Your BODA Cup',
    glaceLabel: '1× Ice Cream',
    baseGlaceeLabel: '1× Ice Cream Base',
    toppingsLabel: '2× Toppings',
    sauceLabel: '1× Sauce',
    chosenSuffix: 'picked',
    emptyToppingsHome: 'Select up to 2 toppings',
    emptyToppingsStudio: 'Pick 2 toppings on the right',
    step1TitleHome: 'Choose your ice cream',
    step2TitleHome: 'Add 2 toppings',
    step3TitleHome: 'Drizzle 1 sauce',
    step1TitleStudio: '1× Ice Cream',
    step2TitleStudio: '2× Toppings',
    step3TitleStudio: '1× Sauce',
    step1Accent: 'بوظة',
    step2Accent: 'إضافات',
    step3Accent: 'صلصة',
    allFilter: 'All',
    orderBtn: 'Order at the counter',
    ticketReady: 'Ready to show at our Essaouira counter · 29 Av. de l’Istiqlal',
    mobileTab1: '1. Ice Cream',
    mobileTab2: '2. Toppings',
    mobileTab3: '3. Sauce',
    mobileChooseBase: 'Choose your base (1×)',
    mobileTopLabel: 'Toppings:',
    mobileGlaceLabel: 'Ice Cream:',
    mobileSauceLabel: 'Sauce:',
  },
  ar: {
    formulaBadge: '1 بوظة + 2 إضافات + 1 صلصة',
    homeHeading: 'بوظة وحدة، ألف احتمال.',
    studioTag: 'ركّب بوظتك',
    studioHeading: 'اختار(ي) بوظتك.',
    formulaLabel: 'الوصفة:',
    progressLabel: 'التقدم:',
    resetLabel: 'إعادة الضبط',
    resetShort: 'إعادة',
    baseBadgePrefix: 'الأساس:',
    sauceBadgePrefix: 'الصلصة:',
    toChoose: 'اختار',
    summaryTitleHome: 'اختيارك من بوظة',
    summaryTitleStudio: 'كوب بوظة الخاص بك',
    glaceLabel: '1× بوظة',
    baseGlaceeLabel: '1× قاعدة بوظة',
    toppingsLabel: '2× إضافات',
    sauceLabel: '1× صلصة',
    chosenSuffix: 'مختارة',
    emptyToppingsHome: 'اختار حتى إضافتين',
    emptyToppingsStudio: 'اختار إضافتين من القائمة',
    step1TitleHome: 'اختار بوظتك',
    step2TitleHome: 'زيد 2 إضافات',
    step3TitleHome: 'زيد 1 صلصة',
    step1TitleStudio: '1× بوظة',
    step2TitleStudio: '2× إضافات',
    step3TitleStudio: '1× صلصة',
    step1Accent: 'بوظة',
    step2Accent: 'إضافات',
    step3Accent: 'صلصة',
    allFilter: 'الكل',
    orderBtn: 'اطلب في المحل',
    ticketReady: 'جاهز للعرض في المحل · 29 شارع الاستقلال، الصويرة',
    mobileTab1: '1. بوظة',
    mobileTab2: '2. إضافات',
    mobileTab3: '3. صلصة',
    mobileChooseBase: 'اختار القاعدة (1×)',
    mobileTopLabel: 'الإضافات:',
    mobileGlaceLabel: 'البوظة:',
    mobileSauceLabel: 'الصلصة:',
  },
});
